#!/usr/bin/env python3
"""WP6 Bước 2b: Viết nháp (Lượt 1) và soát độc lập (Lượt 2) qua Gemini API cho 1 cung Tử Vi.

An toàn & hạn mức:
  - Dùng GEMINI_API_KEYS từ biến môi trường Windows; KHÔNG bao giờ in/ghi khóa API.
  - Ưu tiên gemini-3-flash-preview, dự phòng gemini-2.5-flash (không hạ xuống flash-lite).
  - Chạy song song an toàn theo luồng (mặc định 4 luồng trên 7 khóa, khóa luồng khi ghi log/ckpt).
  - Lưu checkpoint sau từng lô vào _goi_viet_wp6/<slug>/_ckpt.json để chạy tiếp an toàn.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import random
import re
import sys
import threading
import time
import urllib.error
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

THIS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(THIS_DIR))
import chay_api_viet_loi as api_mod  # noqa: E402
import cung_meta  # noqa: E402
import soat_luot_2_api as audit_mod  # noqa: E402

REPO_ROOT = api_mod.REPO_ROOT
GOI_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet_wp6"
CORE_YAML_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi"
SUP_YAML_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung"

DEFAULT_MODELS = ["gemini-3-flash-preview", "gemini-2.5-flash"]
VALID_CHU_DE = {
    "tinh_cach", "ngoai_hinh", "tai_nang", "cong_viec", "tien_bac", "tinh_cam",
    "gia_dinh", "con_cai", "ban_be", "suc_khoe", "nha_cua", "di_xa", "phuc_duc", "thoi_van",
}
VALID_CUC = {"tot", "xau", "trung", "hai_mat"}

WRITE_SCHEMA = api_mod.RESPONSE_SCHEMA
AUDIT_SCHEMA = audit_mod.AUDIT_SCHEMA

_STATE_LOCK = threading.Lock()


class ThreadSafeKeyPool:
    def __init__(self, keys: list[str], rpm: float = 8.0):
        if not keys:
            raise RuntimeError("Không tìm thấy khóa nào trong GEMINI_API_KEY / GEMINI_API_KEYS.")
        self.keys = keys
        self.min_interval = 60.0 / max(1.0, rpm)
        self.next_ready: dict[tuple[int, str], float] = {}
        self.exhausted: set[tuple[int, str]] = set()
        self.rr = 0
        self._lock = threading.Lock()

    def remaining(self, model: str) -> int:
        with self._lock:
            return sum(1 for i in range(len(self.keys)) if (i, model) not in self.exhausted)

    def mark_exhausted(self, idx: int, model: str) -> int:
        with self._lock:
            self.exhausted.add((idx, model))
            return sum(1 for i in range(len(self.keys)) if (i, model) not in self.exhausted)

    def acquire(self, model: str) -> tuple[int, str]:
        while True:
            wait = 0.0
            with self._lock:
                n = len(self.keys)
                avail = [i for off in range(n) if ((i := (self.rr + off) % n), model) not in self.exhausted]
                if not avail:
                    raise api_mod.QuotaExhausted(f"Tất cả {n} khóa đã hết hạn mức cho {model}")
                now = time.monotonic()
                best_idx = min(avail, key=lambda i: max(0.0, self.next_ready.get((i, model), 0.0) - now))
                ready_at = self.next_ready.get((best_idx, model), 0.0)
                if ready_at <= now:
                    self.next_ready[(best_idx, model)] = now + self.min_interval
                    self.rr = (best_idx + 1) % n
                    return best_idx, self.keys[best_idx]
                wait = min(2.0, ready_at - now)
            time.sleep(wait)


def today_iso() -> str:
    return date.today().isoformat()


def jstr(val: Any) -> str:
    return json.dumps(val, ensure_ascii=False)


def load_ckpt(path: Path) -> dict:
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return {"core_draft": {}, "sup_draft": {}, "core_audit": {}, "sup_audit": {}}


def save_ckpt(path: Path, ckpt: dict) -> None:
    tmp = path.with_name(f"_ckpt.{threading.get_ident()}.tmp")
    tmp.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def call_json_array(
    models: list[str],
    schema: dict,
    sys_prompt: str,
    user_text: str,
    key_pool: ThreadSafeKeyPool,
    tag: str,
    temperature: float = 0.3,
) -> tuple[list[dict], str]:
    last_err: Exception | None = None
    for model in models:
        if key_pool.remaining(model) == 0:
            continue
        gen_cfg: dict[str, Any] = {
            "temperature": temperature,
            "responseMimeType": "application/json",
            "responseSchema": schema,
            "maxOutputTokens": 16384,
        }
        if model.startswith("gemini-2.5"):
            gen_cfg["thinkingConfig"] = {"thinkingBudget": 1024}
        else:
            gen_cfg["thinkingConfig"] = {"thinkingLevel": "low"}
        payload = {
            "systemInstruction": {"parts": [{"text": sys_prompt}]},
            "contents": [{"role": "user", "parts": [{"text": user_text}]}],
            "generationConfig": gen_cfg,
        }
        key_429: dict[int, int] = {}
        try:
            for attempt in range(len(key_pool.keys) * 3 + 6):
                key_idx, api_key = key_pool.acquire(model)
                url = f"{api_mod.API_BASE}/models/{model}:generateContent?key={api_key}"
                try:
                    data = api_mod.http_post_json(url, payload, timeout=65)
                except urllib.error.HTTPError as e:
                    body = e.read().decode("utf-8", errors="replace")
                    if e.code == 429:
                        key_429[key_idx] = key_429.get(key_idx, 0) + 1
                        m = re.search(r'"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"', body)
                        delay = float(m.group(1)) if m else min(20.0, 4.0 * (1.7 ** min(attempt, 3)))
                        daily = ("PerDay" in body) or ("per day" in body.lower()) or ("limit: 0" in body)
                        if daily or key_429[key_idx] >= 3 or delay > 300:
                            rem = key_pool.mark_exhausted(key_idx, model)
                            print(f"  [429] {tag} (key#{key_idx}): hết hạn mức {model}, còn {rem} khóa", flush=True)
                            if rem == 0:
                                raise api_mod.QuotaExhausted(f"Hết khóa cho {model}")
                            continue
                        wait_s = min(12.0, delay) + random.uniform(0.2, 0.8)
                        print(f"  [429] {tag} (key#{key_idx}): chờ {wait_s:.1f}s", flush=True)
                        time.sleep(wait_s)
                        continue
                    if e.code in (500, 502, 503, 504):
                        wait_s = min(15.0, 2.5 * (1.7 ** min(attempt, 3)))
                        print(f"  [{e.code}] {tag} (key#{key_idx}): chờ {wait_s:.1f}s", flush=True)
                        time.sleep(wait_s)
                        continue
                    if e.code in (403, 404):
                        rem = key_pool.mark_exhausted(key_idx, model)
                        print(f"  [{e.code}] {tag} (key#{key_idx}): không hỗ trợ {model}, còn {rem} khóa", flush=True)
                        if rem == 0:
                            raise api_mod.QuotaExhausted(f"HTTP {e.code}: hết khóa hỗ trợ {model}")
                        continue
                    raise RuntimeError(f"HTTP {e.code} (key#{key_idx}): {body[:350]}")
                except (urllib.error.URLError, TimeoutError) as e:
                    print(f"  [net/timeout] {tag} (key#{key_idx}): {e}", flush=True)
                    time.sleep(2.0)
                    continue

                usage = data.get("usageMetadata", {})
                with _STATE_LOCK:
                    with api_mod.USAGE_LOG.open("a", encoding="utf-8") as f:
                        f.write(json.dumps({
                            "t": datetime.now(timezone.utc).isoformat(),
                            "tag": tag,
                            "model": model,
                            "key_idx": key_idx,
                            **usage,
                        }, ensure_ascii=False) + "\n")

                cands = data.get("candidates") or []
                if not cands:
                    raise RuntimeError(f"Không có candidates cho {tag}")
                parts = cands[0].get("content", {}).get("parts", [])
                text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
                arr = audit_mod.strip_fence_json(text)
                if not isinstance(arr, list):
                    raise ValueError(f"Output không phải mảng JSON ở {tag}")
                return arr, model
        except api_mod.QuotaExhausted as e:
            last_err = e
            continue
        except Exception as e:
            last_err = e
            print(f"  [warn] {tag} ({model}): {e}", flush=True)
            continue
    if isinstance(last_err, api_mod.QuotaExhausted):
        raise last_err
    raise RuntimeError(f"Thất bại ở {tag}: {last_err}")


def build_core_prompt(meta: dict, tu_chan: list[str], nhay_cam: list[str]) -> str:
    return (
        f"Bạn là biên tập viên tiếng Việt của bộ luận Tử Vi hiện đại (Vấn Thiên Các, hệ Nam phái).\n"
        f"Nhiệm vụ: viết cho mảng **{meta['ten']}** ({meta['vai_tro_ngan']}).\n"
        f"Với mỗi mục đầu vào, viết ĐÚNG 1 đoạn văn xuôi liền mạch (3–4 câu, tổng ~65–105 chữ) nằm gọn trong mảng `loi` (chỉ 1 phần tử chuỗi duy nhất).\n\n"
        "QUY TẮC BẮT BUỘC (CHỐNG SUY DIỄN & SẠCH LINT):\n"
        "1. Bám sát 100% ý nghĩa trong `y_luan_khop` & `quotes` của đúng mục đó; KHÔNG thêm ý ngoài sách, KHÔNG tự bịa câu kết 'lời khuyên đạo lý chung chung' nếu sách gốc không nói.\n"
        "2. Nếu `vo_chinh_dieu = true`: câu đầu phải nói rõ bằng lời thường xu hướng tương ứng theo gợi ý này: "
        f"\"{meta['mo_ta_vcd']}\" — rồi mới diễn giải nét của bộ sao mượn trong `y_luan_khop`.\n"
        "3. Luôn lấy 'bạn' làm trục người đọc (ví dụ: 'trong công việc bạn...', 'bạn đời của bạn...', 'chuyện con cái của bạn...', 'quan hệ với cha mẹ của bạn...', 'bạn bè quanh bạn...'), giọng điềm đạm, hiện đại, nói xu hướng (D1).\n"
        "4. Mỗi câu TỐI ĐA 28–30 chữ; KHÔNG lặp 2 chữ 'nên' hoặc 'vì' trong cùng 1 câu; KHÔNG câu nước đôi ('nếu mạnh thì... nếu yếu thì...'); KHÔNG dùng dấu gạch dài '—'/'–'.\n"
        "5. TUYỆT ĐỐI KHÔNG nhắc tên sao Tử Vi (Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh, Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân, Lộc Tồn, Hóa Lộc, Hóa Kỵ, Tuần, Triệt, Không, Kiếp, Kình, Đà, Xương, Khúc, Đào Hoa, Hồng Loan, Cô Thần, Quả Tú...) và KHÔNG nhắc địa chi (Tý, Sửu, Dần...).\n"
        "6. TUYỆT ĐỐI KHÔNG nhắc tên cung Hán-Việt (Mệnh, Thân, Quan Lộc, Tài Bạch, Phu Thê, Thiên Di, Phúc Đức, Điền Trạch, Tật Ách, Tử Tức, Phụ Mẫu, Huynh Đệ, Nô Bộc) — kể cả viết thường! Thay bằng từ đời thường (công việc, tiền bạc, chuyện tình cảm/vợ chồng, khi ra ngoài, đời sống tinh thần, nhà cửa/đất đai, sức khỏe, con cái, cha mẹ, anh chị em, bạn bè/cộng sự).\n"
        f"7. Cụm từ CẤM tuyệt đối: {', '.join(tu_chan)}\n"
        f"8. Cụm nhạy cảm CẤM (không phán bệnh nặng, tai nạn chết chóc, hình ngục, phá sản tuyệt đối — diễn đạt nhẹ sang giữ gìn sức khỏe, thận trọng chi tiêu/giấy tờ, giữ hòa khí): {', '.join(nhay_cam)}\n"
        f"9. Đặt `chu_de`: '{meta['chu_de_chinh']}', `loai`: 'doan_loi', `cuc` thuộc tot|xau|trung|hai_mat, `muc` = 2. Trả về JSON mảng."
    )


def build_sup_prompt(meta: dict, tu_chan: list[str], nhay_cam: list[str]) -> str:
    return (
        f"Bạn là biên tập viên tiếng Việt của bộ luận Tử Vi hiện đại (Vấn Thiên Các, hệ Nam phái).\n"
        f"Nhiệm vụ: viết các câu bổ sung cho mảng **{meta['ten']}** ({meta['vai_tro_ngan']}).\n"
        "Với mỗi ý luận (`tom_y`, `quotes`, `dieu_kien`), viết ĐÚNG 2 phương án diễn đạt KHÁC CẤU TRÚC NHAU trong mảng `loi`.\n\n"
        "QUY TẮC BẮT BUỘC:\n"
        "1. Bám sát 100% nghĩa của `tom_y` và `quotes`, KHÔNG bịa thêm ý ngoài sách.\n"
        "2. Giọng hiện đại, điềm đạm, nói xu hướng, hướng về 'bạn' hoặc người thân quanh bạn bằng tiếng Việt thường (KHÔNG dùng 'nữ mệnh', 'nam mệnh', 'mệnh chủ', 'đương số', 'phối ngẫu', 'quý tử', 'phụ mẫu', 'huynh đệ', 'nô bộc').\n"
        "3. Mỗi phương án 1–2 câu ngắn gọn; MỖI CÂU <= 28 CHỮ; KHÔNG lặp 2 chữ 'nên' hoặc 'vì' trong cùng 1 câu; KHÔNG gạch dài '—'/'–'; KHÔNG câu nước đôi.\n"
        "4. TUYỆT ĐỐI KHÔNG nhắc tên sao Tử Vi, tên địa chi, hay tên 12 cung (Mệnh, Thân, Quan Lộc, Tài Bạch, Phu Thê, Thiên Di, Phúc Đức, Điền Trạch, Tật Ách, Tử Tức, Phụ Mẫu, Huynh Đệ, Nô Bộc).\n"
        "   - Nếu điều kiện có giới tính (nam/nữ), diễn đạt tự nhiên như 'nếu bạn là nữ', 'với bạn nam'; nếu nói giai đoạn muộn, nói 'ở giai đoạn đầu chậm hơn rồi ổn định dần'.\n"
        f"5. Cụm từ CẤM: {', '.join(tu_chan)}\n"
        f"6. Cụm nhạy cảm CẤM: {', '.join(nhay_cam)}\n"
        "7. Giữ nguyên `id`, `chu_de`, `cuc`, `muc`; đặt `loai`: 'cau_bo_sung'. Trả về JSON mảng."
    )


def build_audit_prompt(meta: dict, tu_chan: list[str], nhay_cam: list[str]) -> str:
    return (
        f"Bạn là người soát độc lập chuẩn tiếng Việt & độ trung thành sách cho mảng **{meta['ten']}** (Vấn Thiên Các, hệ Nam phái).\n"
        "Đối chiếu từng mục `loi_hien_tai` với `quotes_goc` và `dieu_kien`:\n"
        "- `trung_thanh`: 'dat' nếu bám sát sách, không suy diễn ngoài căn cứ, không lộ tên sao/tên cung/địa chi, không vi phạm D1 (bệnh nặng, chẩn bệnh, tử vong, hình ngục); 'sua' nếu hơi gượng, còn từ Hán-Việt nặng, hơi thiếu điều kiện, hoặc lỡ có từ cấm; 'loai' nếu sai nghĩa nặng với sách hoặc không thể viết an toàn.\n"
        "- `tu_nhien`: chấm 1..5 (5 = trôi chảy tự nhiên như văn biên tập; 4 = tốt, sạch; <=3 = khô/lặp/gượng).\n"
        "- Nếu `trung_thanh != 'dat'` HOẶC `tu_nhien < 4`, BẮT BUỘC điền `ban_sua` cùng số phần tử với `loi_hien_tai` (1 đoạn cho doan_loi; 2 phương án cho cau_bo_sung), câu <= 28 chữ, sạch tuyệt đối các từ sau:\n"
        f"  Cụm cấm: {', '.join(tu_chan)}\n"
        f"  Nhạy cảm cấm: {', '.join(nhay_cam)}\n"
        "  và KHÔNG tên sao / KHÔNG tên 12 cung / KHÔNG địa chi / KHÔNG lặp 'nên' hoặc 'vì' trong 1 câu.\n"
        "Trả về JSON mảng đúng schema."
    )


def check_item_lint(lois: list[str], expect_count: int, lc, t_chan, t_cb, nhay_cam, label: str) -> list[str]:
    errs = []
    if not isinstance(lois, list) or len(lois) != expect_count:
        errs.append(f"Số phần tử lời={len(lois) if isinstance(lois, list) else -1}, cần {expect_count}")
        return errs
    for j, txt in enumerate(lois):
        s = str(txt or "").strip()
        if len(s) < 12:
            errs.append(f"[{j}] Quá ngắn")
            continue
        res = lc.lint_text(
            s,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=f"{label}[{j}]",
        )
        for c in res["chan"]:
            errs.append(f"[{j}] {c['loai']}: {c['chi_tiet']}")
        for p_low in ("quan lộc", "tài bạch", "phu thê", "thiên di", "điền trạch", "tật ách", "tử tức", "phụ mẫu", "huynh đệ", "nô bộc"):
            if re.search(rf"(?<!\w){re.escape(p_low)}(?!\w)", s, re.IGNORECASE):
                errs.append(f"[{j}] ten_cung_thuong: Có cụm '{p_low}'")
        if expect_count == 1:
            wc = res["so_chu"]
            if wc < 35 or wc > 135:
                errs.append(f"[{j}] do_dai_core={wc} chữ (cần 35..135)")
    return errs


def run_draft_batches(
    packets: list[dict],
    draft_map: dict[str, dict],
    is_core: bool,
    meta: dict,
    sys_prompt: str,
    models: list[str],
    key_pool: ThreadSafeKeyPool,
    ckpt: dict,
    ckpt_path: Path,
    batch_size: int,
    workers: int,
) -> None:
    pending = [p for p in packets if p["id"] not in draft_map]
    if not pending:
        return
    kind_label = "CORE" if is_core else "SUP"
    batches = [pending[s : s + batch_size] for s in range(0, len(pending), batch_size)]

    def worker(bi_batch: tuple[int, list[dict]]) -> tuple[int, int, str]:
        bi, batch = bi_batch
        payload_items = []
        for p in batch:
            if is_core:
                payload_items.append({
                    "id": p["id"],
                    "vo_chinh_dieu": p["vo_chinh_dieu"],
                    "chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["chinh_tinh"]],
                    "doi_cung_chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["doi_cung_chinh_tinh"]],
                    "y_luan_khop": [
                        {"chu_de": y["chu_de"], "cuc": y["cuc"], "tom_y": y["tom_y"], "quotes": y["quotes"]}
                        for y in p["y_luan_khop"]
                    ],
                })
            else:
                payload_items.append({
                    "id": p["id"],
                    "chu_de": p["chu_de"],
                    "cuc": p["cuc"],
                    "muc": p["muc"],
                    "loai": p["loai"],
                    "dieu_kien": p["dieu_kien"]["all"],
                    "tom_y": p["tom_y"],
                    "quotes": p["quotes"],
                })
        user_txt = json.dumps(payload_items, ensure_ascii=False, indent=2)
        tag = f"wp6_{meta['slug']}_{kind_label}_b{bi+1}"
        arr, used_model = call_json_array(
            models, WRITE_SCHEMA, sys_prompt, user_txt, key_pool, tag, temperature=0.3 if is_core else 0.4
        )
        by_id = {x["id"]: x for x in arr if isinstance(x, dict) and x.get("id")}
        missing_ids = [p["id"] for p in batch if p["id"] not in by_id]
        if missing_ids:
            sub_items = [x for x in payload_items if x["id"] in set(missing_ids)]
            arr2, _ = call_json_array(
                models, WRITE_SCHEMA, sys_prompt, json.dumps(sub_items, ensure_ascii=False, indent=2),
                key_pool, f"{tag}_retry", temperature=0.3,
            )
            for x in arr2:
                if isinstance(x, dict) and x.get("id"):
                    by_id[x["id"]] = x

        with _STATE_LOCK:
            for p in batch:
                item = by_id.get(p["id"])
                if not item:
                    raise RuntimeError(f"Thiếu đầu ra cho {p['id']} ở {tag}")
                cd = item.get("chu_de") if item.get("chu_de") in VALID_CHU_DE else (meta["chu_de_chinh"] if is_core else p["chu_de"])
                cuc = item.get("cuc") if item.get("cuc") in VALID_CUC else (p.get("cuc") or "trung")
                lois = [str(s).strip() for s in (item.get("loi") or []) if str(s).strip()]
                if is_core and len(lois) > 1:
                    lois = [" ".join(lois)]
                draft_map[p["id"]] = {
                    "id": p["id"],
                    "chu_de": cd if is_core else p["chu_de"],
                    "cuc": cuc if is_core else p["cuc"],
                    "muc": max(1, min(3, int(item.get("muc", p.get("muc", 2))))),
                    "loai": "doan_loi" if is_core else "cau_bo_sung",
                    "loi": lois,
                }
            save_ckpt(ckpt_path, ckpt)
        return bi + 1, len(batch), used_model

    done_items = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        futs = [ex.submit(worker, (i, b)) for i, b in enumerate(batches)]
        for fut in concurrent.futures.as_completed(futs):
            b_idx, cnt, used_model = fut.result()
            done_items += cnt
            print(f"  [DRAFT {kind_label}] {meta['slug']} +lô {b_idx} ({done_items}/{len(pending)}, {used_model})", flush=True)


def fix_lint_failures(
    packets_by_id: dict[str, dict],
    draft_map: dict[str, dict],
    is_core: bool,
    meta: dict,
    models: list[str],
    key_pool: ThreadSafeKeyPool,
    ckpt: dict,
    ckpt_path: Path,
    lc, t_chan, t_cb, nhay_cam,
    workers: int,
) -> None:
    expect_n = 1 if is_core else 2
    fix_sys = (
        f"Bạn là biên tập viên tiếng Việt cho mảng {meta['ten']}. Sửa các mục bị lỗi kiểm định theo đúng `loi_can_sua`.\n"
        "Giữ nguyên `id`, `chu_de`, `cuc`, `muc`, `loai`. "
        + ("`loi` là mảng ĐÚNG 1 đoạn 3–4 câu (~65–105 chữ)." if is_core else "`loi` là mảng ĐÚNG 2 phương án diễn đạt (mỗi phương án 1–2 câu <= 28 chữ).")
        + " Tuyệt đối không dùng tên sao, tên 12 cung (kể cả viết thường), địa chi, từ cấm hay lặp chữ 'nên'/'vì' trong 1 câu."
    )
    for rnd in (1, 2):
        bad = []
        for iid, d in draft_map.items():
            errs = check_item_lint(d.get("loi") or [], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
            if errs:
                bad.append((iid, errs))
        if not bad:
            return
        print(f"  [LINT_FIX r{rnd}] {meta['slug']} {'CORE' if is_core else 'SUP'}: {len(bad)} mục cần sửa", flush=True)
        chunks = [bad[i : i + 12] for i in range(0, len(bad), 12)]

        def fix_worker(ci_chunk: tuple[int, list]) -> None:
            ci, chunk = ci_chunk
            reqs = []
            for iid, errs in chunk:
                p = packets_by_id[iid]
                d = draft_map[iid]
                reqs.append({
                    "id": iid,
                    "chu_de": d["chu_de"],
                    "cuc": d["cuc"],
                    "muc": d["muc"],
                    "loai": d["loai"],
                    "loi_hien_tai": d["loi"],
                    "loi_can_sua": errs,
                    "can_cu": p.get("y_luan_khop") if is_core else {"tom_y": p.get("tom_y"), "quotes": p.get("quotes")},
                })
            arr, _ = call_json_array(
                models, WRITE_SCHEMA, fix_sys, json.dumps(reqs, ensure_ascii=False, indent=2),
                key_pool, f"wp6_{meta['slug']}_lintfix_r{rnd}_{ci}", temperature=0.25,
            )
            with _STATE_LOCK:
                for x in arr:
                    iid = x.get("id")
                    if iid in draft_map:
                        lois = [str(s).strip() for s in (x.get("loi") or []) if str(s).strip()]
                        if is_core and len(lois) > 1:
                            lois = [" ".join(lois)]
                        if len(lois) == expect_n:
                            draft_map[iid]["loi"] = lois
                save_ckpt(ckpt_path, ckpt)

        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
            for fut in concurrent.futures.as_completed([ex.submit(fix_worker, (i, c)) for i, c in enumerate(chunks)]):
                fut.result()


def run_audit_batches(
    packets_by_id: dict[str, dict],
    draft_map: dict[str, dict],
    audit_map: dict[str, dict],
    is_core: bool,
    meta: dict,
    audit_sys: str,
    models: list[str],
    key_pool: ThreadSafeKeyPool,
    ckpt: dict,
    ckpt_path: Path,
    lc, t_chan, t_cb, nhay_cam,
    batch_size: int,
    workers: int,
) -> None:
    expect_n = 1 if is_core else 2
    kind_label = "CORE" if is_core else "SUP"
    pending_ids = [iid for iid in draft_map if iid not in audit_map]
    if pending_ids:
        batches = [pending_ids[s : s + batch_size] for s in range(0, len(pending_ids), batch_size)]

        def aud_worker(bi_ids: tuple[int, list[str]]) -> tuple[int, int, str]:
            bi, b_ids = bi_ids
            req_items = []
            for iid in b_ids:
                p = packets_by_id[iid]
                d = draft_map[iid]
                if is_core:
                    req_items.append({
                        "id": iid,
                        "vo_chinh_dieu": p["vo_chinh_dieu"],
                        "quotes_goc": [y for y in p["y_luan_khop"]],
                        "loi_hien_tai": d["loi"],
                    })
                else:
                    req_items.append({
                        "id": iid,
                        "dieu_kien": p["dieu_kien"]["all"],
                        "tom_y": p["tom_y"],
                        "quotes_goc": p["quotes"],
                        "loi_hien_tai": d["loi"],
                    })
            tag = f"wp6_{meta['slug']}_AUDIT_{kind_label}_b{bi+1}"
            arr, used_model = call_json_array(
                models, AUDIT_SCHEMA, audit_sys, json.dumps(req_items, ensure_ascii=False, indent=2),
                key_pool, tag, temperature=0.2,
            )
            by_id = {x["id"]: x for x in arr if isinstance(x, dict) and x.get("id")}
            with _STATE_LOCK:
                for iid in b_ids:
                    r = by_id.get(iid) or {"id": iid, "trung_thanh": "sua", "tu_nhien": 3, "ghi_chu": "Thiếu kết quả soát"}
                    lois = list(draft_map[iid]["loi"])
                    tt = r.get("trung_thanh", "sua")
                    tn = int(r.get("tu_nhien", 3))
                    bs = r.get("ban_sua")
                    if isinstance(bs, list) and len(bs) == expect_n and all(isinstance(x, str) and len(x.strip()) >= 12 for x in bs):
                        bs_clean = [x.strip() for x in bs]
                        errs = check_item_lint(bs_clean, expect_n, lc, t_chan, t_cb, nhay_cam, f"{iid}_sua")
                        if not errs:
                            lois = bs_clean
                            tt = "dat"
                            tn = max(4, tn)
                    audit_map[iid] = {
                        "trung_thanh": tt,
                        "tu_nhien": tn,
                        "ghi_chu": r.get("ghi_chu", ""),
                        "loi": lois,
                    }
                save_ckpt(ckpt_path, ckpt)
            return bi + 1, len(b_ids), used_model

        done = 0
        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
            futs = [ex.submit(aud_worker, (i, b)) for i, b in enumerate(batches)]
            for fut in concurrent.futures.as_completed(futs):
                bi_num, cnt, used_model = fut.result()
                done += cnt
                print(f"  [AUDIT {kind_label}] {meta['slug']} +lô {bi_num} ({done}/{len(pending_ids)}, {used_model})", flush=True)

    for rnd in (1, 2):
        need_fix = []
        for iid, aud in audit_map.items():
            errs = check_item_lint(aud["loi"], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
            bad_aud = (aud["trung_thanh"] != "dat") or (int(aud["tu_nhien"]) < 4)
            if errs or (bad_aud and (is_core or aud["trung_thanh"] == "sua" or int(aud["tu_nhien"]) < 4)):
                if not is_core and aud["trung_thanh"] == "loai" and rnd == 2:
                    continue
                need_fix.append((iid, errs, aud.get("ghi_chu", "")))
        if not need_fix:
            break
        print(f"  [AUDIT_FIX r{rnd}] {meta['slug']} {kind_label}: {len(need_fix)} mục cần viết lại", flush=True)
        fix_sys = (
            f"Bạn là biên tập viên tiếng Việt cho mảng {meta['ten']}. Hãy viết lại chuẩn xác và tự nhiên hơn dựa theo `ghi_chu_soat` và `loi_lint`.\n"
            + ("`loi` gồm ĐÚNG 1 đoạn 3–4 câu (~65–105 chữ)." if is_core else "`loi` gồm ĐÚNG 2 phương án câu ngắn <= 28 chữ/câu.")
            + " TUYỆT ĐỐI bám sát `can_cu`, KHÔNG tên sao, KHÔNG tên 12 cung, KHÔNG địa chi, KHÔNG từ cấm."
        )
        chunks = [need_fix[i : i + 12] for i in range(0, len(need_fix), 12)]

        def audfix_worker(ci_chunk: tuple[int, list]) -> None:
            ci, chunk = ci_chunk
            reqs = []
            for iid, errs, note in chunk:
                p = packets_by_id[iid]
                d = draft_map[iid]
                reqs.append({
                    "id": iid,
                    "chu_de": d["chu_de"],
                    "cuc": d["cuc"],
                    "muc": d["muc"],
                    "loai": d["loai"],
                    "loi_cu": audit_map[iid]["loi"],
                    "ghi_chu_soat": note,
                    "loi_lint": errs,
                    "can_cu": p.get("y_luan_khop") if is_core else {"dieu_kien": p.get("dieu_kien", {}).get("all"), "tom_y": p.get("tom_y"), "quotes": p.get("quotes")},
                })
            arr, _ = call_json_array(
                models, WRITE_SCHEMA, fix_sys, json.dumps(reqs, ensure_ascii=False, indent=2),
                key_pool, f"wp6_{meta['slug']}_audfix_{kind_label}_r{rnd}_{ci}", temperature=0.25,
            )
            re_check_items = []
            lois_pending = {}
            for x in arr:
                iid = x.get("id")
                if iid not in audit_map:
                    continue
                lois = [str(s).strip() for s in (x.get("loi") or []) if str(s).strip()]
                if is_core and len(lois) > 1:
                    lois = [" ".join(lois)]
                if len(lois) == expect_n:
                    lois_pending[iid] = lois
                    p = packets_by_id[iid]
                    re_check_items.append({
                        "id": iid,
                        "quotes_goc": p.get("y_luan_khop") if is_core else p.get("quotes"),
                        "loi_hien_tai": lois,
                    })
            if re_check_items:
                aud_arr, _ = call_json_array(
                    models, AUDIT_SCHEMA, audit_sys, json.dumps(re_check_items, ensure_ascii=False, indent=2),
                    key_pool, f"wp6_{meta['slug']}_reaud_{kind_label}_r{rnd}_{ci}", temperature=0.2,
                )
                with _STATE_LOCK:
                    for iid, lois_now in lois_pending.items():
                        audit_map[iid]["loi"] = lois_now
                    for ar in aud_arr:
                        iid = ar.get("id")
                        if iid not in audit_map:
                            continue
                        errs_now = check_item_lint(audit_map[iid]["loi"], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
                        if not errs_now:
                            audit_map[iid]["trung_thanh"] = ar.get("trung_thanh", "sua")
                            audit_map[iid]["tu_nhien"] = int(ar.get("tu_nhien", 4))
                            audit_map[iid]["ghi_chu"] = ar.get("ghi_chu", "")
                    save_ckpt(ckpt_path, ckpt)

        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
            for fut in concurrent.futures.as_completed([ex.submit(audfix_worker, (i, c)) for i, c in enumerate(chunks)]):
                fut.result()


def write_palace_yamls(
    meta: dict,
    core_packets: list[dict],
    sup_packets: list[dict],
    ckpt: dict,
    lc, t_chan, t_cb, nhay_cam,
    nguoi_soat: str = "gemini-3-flash-audit",
) -> dict:
    slug = meta["slug"]
    ten = meta["ten"]
    day_str = today_iso()

    core_lines = [
        f"# Thư viện 144 đoạn lõi cung {ten} (WP6, Nam phái — 120 có chính tinh + 24 Vô Chính Diệu)",
        "muc_loi:",
    ]
    core_bad = []
    core_tn = []
    for p in core_packets:
        iid = p["id"]
        d = ckpt["core_draft"][iid]
        aud = ckpt["core_audit"][iid]
        lois = aud["loi"]
        errs = check_item_lint(lois, 1, lc, t_chan, t_cb, nhay_cam, iid)
        if errs or aud["trung_thanh"] != "dat" or int(aud["tu_nhien"]) < 4:
            core_bad.append({"id": iid, "tt": aud["trung_thanh"], "tn": aud["tu_nhien"], "errs": errs})
        y_ids = list(dict.fromkeys(y["y_luan_id"] for y in p["y_luan_khop"] if y.get("y_luan_id")))
        r_ids = list(dict.fromkeys(int(r) for y in p["y_luan_khop"] for r in (y.get("rule_ids") or [])))
        core_tn.append(int(aud["tu_nhien"]))

        core_lines.append(f"  - id: {jstr(iid)}")
        core_lines.append('    phai: "nam_phai"')
        core_lines.append('    loai: "doan_loi"')
        core_lines.append(f"    chu_de: {jstr(d['chu_de'])}")
        core_lines.append(f"    cuc: {jstr(d['cuc'])}")
        core_lines.append(f"    muc: {int(d['muc'])}")
        core_lines.append(f"    xung_ho: {jstr(meta['xung_ho'])}")
        core_lines.append(f"    y_luan_ids: {json.dumps(y_ids, ensure_ascii=False)}")
        core_lines.append(f"    rule_ids: {json.dumps(r_ids)}")
        core_lines.append("    soat:")
        core_lines.append(f"      trung_thanh: {jstr(aud['trung_thanh'])}")
        core_lines.append(f"      tu_nhien: {int(aud['tu_nhien'])}")
        core_lines.append(f"      nguoi_soat: {jstr(nguoi_soat)}")
        core_lines.append(f"      ngay: {jstr(day_str)}")
        core_lines.append("    loi:")
        core_lines.append(f"      - {jstr(lois[0].strip())}")

    if core_bad:
        raise RuntimeError(f"Cung {slug} còn {len(core_bad)} đoạn lõi chưa đạt: {core_bad[:3]}")

    core_path = CORE_YAML_DIR / f"{slug}.yaml"
    core_path.parent.mkdir(parents=True, exist_ok=True)
    core_path.write_text("\n".join(core_lines) + "\n", encoding="utf-8")

    sup_lines = [
        f"# Thư viện câu bổ sung cung {ten} (WP6, Nam phái)",
        "muc_loi:",
    ]
    sup_kept = 0
    sup_dropped = 0
    sup_tn = []
    for p in sup_packets:
        iid = p["id"]
        d = ckpt["sup_draft"].get(iid)
        aud = ckpt["sup_audit"].get(iid)
        if not d or not aud:
            sup_dropped += 1
            continue
        lois = aud["loi"]
        errs = check_item_lint(lois, 2, lc, t_chan, t_cb, nhay_cam, iid)
        if errs or aud["trung_thanh"] != "dat" or int(aud["tu_nhien"]) < 4:
            sup_dropped += 1
            continue
        r_ids = list(dict.fromkeys(int(r) for r in (p.get("rule_ids") or [])))
        sup_tn.append(int(aud["tu_nhien"]))
        sup_kept += 1

        sup_lines.append(f"  - id: {jstr(iid)}")
        sup_lines.append('    phai: "nam_phai"')
        sup_lines.append('    loai: "cau_bo_sung"')
        sup_lines.append(f"    chu_de: {jstr(p['chu_de'])}")
        sup_lines.append(f"    cuc: {jstr(p['cuc'])}")
        sup_lines.append(f"    muc: {int(p['muc'])}")
        sup_lines.append(f"    xung_ho: {jstr(meta['xung_ho'])}")
        sup_lines.append(f"    rule_ids: {json.dumps(r_ids)}")
        sup_lines.append("    soat:")
        sup_lines.append('      trung_thanh: "dat"')
        sup_lines.append(f"      tu_nhien: {int(aud['tu_nhien'])}")
        sup_lines.append(f"      nguoi_soat: {jstr(nguoi_soat)}")
        sup_lines.append(f"      ngay: {jstr(day_str)}")
        sup_lines.append("    loi:")
        for s in lois:
            sup_lines.append(f"      - {jstr(s.strip())}")

    sup_path = SUP_YAML_DIR / f"{slug}.yaml"
    sup_path.parent.mkdir(parents=True, exist_ok=True)
    sup_path.write_text("\n".join(sup_lines) + "\n", encoding="utf-8")

    rc = lc.lint_yaml_file(core_path, cho_phep_sao_cung=False)
    rs = lc.lint_yaml_file(sup_path, cho_phep_sao_cung=False)
    if len(rc["chan"]) > 0 or len(rs["chan"]) > 0:
        raise RuntimeError(f"YAML {slug} vẫn còn lỗi chặn lint_chu: core={rc['chan'][:3]}, sup={rs['chan'][:3]}")

    return {
        "slug": slug,
        "core_count": len(core_packets),
        "core_avg_tn": round(sum(core_tn) / max(1, len(core_tn)), 3),
        "sup_kept": sup_kept,
        "sup_dropped": sup_dropped,
        "sup_avg_tn": round(sum(sup_tn) / max(1, len(sup_tn)), 3),
        "core_lint_cb": len(rc["canh_bao"]),
        "sup_lint_cb": len(rs["canh_bao"]),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cung", required=True, help="Slug của cung (vd: quan_loc)")
    ap.add_argument("--models", nargs="+", default=DEFAULT_MODELS)
    ap.add_argument("--batch-core", type=int, default=12)
    ap.add_argument("--batch-sup", type=int, default=15)
    ap.add_argument("--batch-audit", type=int, default=18)
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()

    if args.cung == "menh" or args.cung not in cung_meta.CUNG_BY_SLUG:
        raise ValueError(f"Slug cung không hợp lệ cho WP6: {args.cung}")

    meta = cung_meta.CUNG_BY_SLUG[args.cung]
    pack_dir = GOI_BASE / args.cung
    core_packets = json.loads((pack_dir / "core_packets.json").read_text(encoding="utf-8"))
    sup_packets = json.loads((pack_dir / "sup_packets.json").read_text(encoding="utf-8"))
    core_by_id = {p["id"]: p for p in core_packets}
    sup_by_id = {p["id"]: p for p in sup_packets}

    lc = api_mod.load_lint_module()
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    tu_chan = [str(m.get("tranh", "")).strip() for m in t_chan if m.get("tranh")]

    keys = api_mod.load_keys()
    key_pool = ThreadSafeKeyPool(keys, rpm=9.0)
    ckpt_path = pack_dir / "_ckpt.json"
    ckpt = load_ckpt(ckpt_path)

    print(
        f"=== BAT DAU CUNG {meta['ten']} ({args.cung}) | keys={len(keys)} | workers={args.workers} | core={len(core_packets)} | sup={len(sup_packets)} ===",
        flush=True,
    )
    core_sys = build_core_prompt(meta, tu_chan, nhay_cam)
    sup_sys = build_sup_prompt(meta, tu_chan, nhay_cam)
    audit_sys = build_audit_prompt(meta, tu_chan, nhay_cam)

    run_draft_batches(core_packets, ckpt["core_draft"], True, meta, core_sys, args.models, key_pool, ckpt, ckpt_path, args.batch_core, args.workers)
    fix_lint_failures(core_by_id, ckpt["core_draft"], True, meta, args.models, key_pool, ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, args.workers)

    run_draft_batches(sup_packets, ckpt["sup_draft"], False, meta, sup_sys, args.models, key_pool, ckpt, ckpt_path, args.batch_sup, args.workers)
    fix_lint_failures(sup_by_id, ckpt["sup_draft"], False, meta, args.models, key_pool, ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, args.workers)

    run_audit_batches(core_by_id, ckpt["core_draft"], ckpt["core_audit"], True, meta, audit_sys, args.models, key_pool, ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, args.batch_audit, args.workers)
    run_audit_batches(sup_by_id, ckpt["sup_draft"], ckpt["sup_audit"], False, meta, audit_sys, args.models, key_pool, ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, args.batch_audit, args.workers)

    summary = write_palace_yamls(meta, core_packets, sup_packets, ckpt, lc, t_chan, t_cb, nhay_cam)
    (pack_dir / "_summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"HOAN_TAT_YAML {args.cung}:", json.dumps(summary, ensure_ascii=False), flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
