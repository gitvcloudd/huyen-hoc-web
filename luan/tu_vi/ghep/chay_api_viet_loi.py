#!/usr/bin/env python3
"""Chạy Gemini API tại máy bằng GEMINI_API_KEYS để viết và kiểm sửa câu bổ sung WP5.

Tuyệt đối KHÔNG ghi hay in giá trị khóa API ra tệp hoặc stdout.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import os
import random
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
TU_DIEN_PATH = REPO_ROOT / "luan" / "chung" / "tu_dien_thay.yaml"
GOI_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet"
CKPT_SUP3 = GOI_DIR / "_sup3_ckpt.json"
USAGE_LOG = GOI_DIR / "_api_usage.jsonl"

API_BASE = "https://generativelanguage.googleapis.com/v1beta"


def load_lint_module():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_keys() -> list[str]:
    raw_list: list[str] = []
    for var in ("GEMINI_API_KEYS", "GEMINI_API_KEY"):
        val = os.environ.get(var, "")
        if val:
            for part in re.split(r"[,;\r\n]+", val):
                k = part.strip()
                if k and k not in raw_list:
                    raw_list.append(k)
    return raw_list


class KeyPool:
    def __init__(self, keys: list[str], rpm: float = 8.0):
        if not keys:
            raise RuntimeError("Không tìm thấy khóa nào trong GEMINI_API_KEY / GEMINI_API_KEYS.")
        self.keys = keys
        self.min_interval = 60.0 / max(1.0, rpm)
        self.last_used: dict[tuple[int, str], float] = {}
        self.exhausted: set[tuple[int, str]] = set()
        self.rr = 0

    def remaining(self, model: str) -> int:
        return sum(1 for i in range(len(self.keys)) if (i, model) not in self.exhausted)

    def mark_exhausted(self, idx: int, model: str) -> int:
        self.exhausted.add((idx, model))
        return self.remaining(model)

    def acquire(self, model: str) -> tuple[int, str]:
        n = len(self.keys)
        for off in range(n):
            idx = (self.rr + off) % n
            if (idx, model) in self.exhausted:
                continue
            self.rr = (idx + 1) % n
            now = time.monotonic()
            prev = self.last_used.get((idx, model), 0.0)
            wait = self.min_interval - (now - prev)
            if wait > 0:
                time.sleep(wait)
            self.last_used[(idx, model)] = time.monotonic()
            return idx, self.keys[idx]
        raise QuotaExhausted(f"Tất cả {n} khóa đã hết hạn mức cho {model}")


class QuotaExhausted(RuntimeError):
    pass


def http_post_json(url: str, payload: dict, timeout: int = 120) -> dict:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


RESPONSE_SCHEMA = {
    "type": "ARRAY",
    "items": {
        "type": "OBJECT",
        "properties": {
            "id": {"type": "STRING"},
            "chu_de": {"type": "STRING"},
            "cuc": {"type": "STRING", "enum": ["tot", "xau", "trung", "hai_mat"]},
            "muc": {"type": "INTEGER"},
            "loai": {"type": "STRING"},
            "loi": {"type": "ARRAY", "items": {"type": "STRING"}},
        },
        "required": ["id", "chu_de", "cuc", "muc", "loai", "loi"],
        "propertyOrdering": ["id", "chu_de", "cuc", "muc", "loai", "loi"],
    },
}


def build_system_prompt(lc) -> str:
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    tu_chan = [str(m.get("tranh", "")).strip() for m in muc_thay if m.get("muc", "chan") == "chan" and m.get("tranh")]
    return (
        "Bạn là biên tập viên tiếng Việt của bộ luận Tử Vi hiện đại (Vấn Thiên Các, hệ Nam phái).\n"
        "Nhiệm vụ: từ mỗi ý luận (`tom_y`, `quotes`, `dieu_kien`), viết ĐÚNG 2 phương án diễn đạt khác nhau trong mảng `loi`.\n\n"
        "QUY TẮC BẮT BUỘC:\n"
        "1. Bám sát nghĩa của `tom_y` và `quotes`, KHÔNG bịa thêm ý ngoài sách gốc.\n"
        "2. Xưng 'bạn', giọng hiện đại, điềm đạm, nói khuynh hướng, KHÔNG phán định mệnh.\n"
        "3. Mỗi phương án trong `loi` dài 1–2 câu ngắn gọn; MỖI CÂU TỐI ĐA 32 CHỮ; không lặp 2 chữ 'nên' hoặc 'vì' trong cùng 1 câu.\n"
        "4. Hai phương án phải khác nhau rõ về cấu trúc câu và cách mở đầu.\n"
        "5. TUYỆT ĐỐI KHÔNG nhắc tên sao (Tử Vi, Tham Lang, Lộc Tồn, Hóa Lộc, Hóa Kỵ, Tuần, Triệt, Không, Kiếp, Kình, Đà, Xương, Khúc, Khôi, Việt, Đào Hoa, Hồng Loan, Cô Thần, Quả Tú...), "
        "KHÔNG nhắc tên cung (Mệnh, Thân, Phu Thê, Quan Lộc, Tài Bạch, Thiên Di, Phúc Đức, Tử Tức, Tật Ách, Nô Bộc, Điền Trạch, Phụ Mẫu, Huynh Đệ), KHÔNG nhắc tên địa chi (Tý, Sửu, Dần...).\n"
        "   - Nếu ý gốc có điều kiện giới tính (nam/nữ), tuổi, hay gia đình, diễn đạt tự nhiên bằng lời thường (ví dụ 'nếu bạn là nữ', 'khi bước vào đời sống gia đình') mà KHÔNG dùng từ 'nữ mệnh', 'nam mệnh', 'mệnh chủ', 'đương số'.\n"
        "   - Nếu ý gốc là Vô Chính Diệu hoặc mượn sao đối cung, nói bằng lời thường như 'bạn dễ chịu ảnh hưởng từ môi trường bên ngoài và cần điểm tựa từ hoàn cảnh xung quanh'.\n"
        "6. KHÔNG viết câu nước đôi 'hai đầu' (như 'nếu mạnh thì... nếu yếu thì...').\n"
        "7. TUYỆT ĐỐI TRÁNH các từ/cụm từ Hán-Việt và từ nhạy cảm sau:\n"
        f"   - Cụm từ cấm: {', '.join(tu_chan)}\n"
        f"   - Cụm nhạy cảm cấm: {', '.join(nhay_cam)}\n"
        "8. Giữ nguyên `id`, `chu_de`, `cuc`, `muc`; đặt `loai` là `cau_bo_sung`. Chỉ trả về JSON mảng hợp lệ."
    )


def call_gemini(
    model: str,
    system_prompt: str,
    user_text: str,
    key_pool: KeyPool,
    tag: str,
    max_output_tokens: int = 16384,
) -> tuple[str, str]:
    gen_cfg: dict[str, Any] = {
        "temperature": 0.4,
        "responseMimeType": "application/json",
        "responseSchema": RESPONSE_SCHEMA,
        "maxOutputTokens": max_output_tokens,
    }
    if model.startswith("gemini-2.5"):
        gen_cfg["thinkingConfig"] = {"thinkingBudget": 1024}
    else:
        gen_cfg["thinkingConfig"] = {"thinkingLevel": "low"}

    payload = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": [{"role": "user", "parts": [{"text": user_text}]}],
        "generationConfig": gen_cfg,
    }

    key_429: dict[int, int] = {}
    max_tries = len(key_pool.keys) * 3 + 6
    for attempt in range(max_tries):
        key_idx, api_key = key_pool.acquire(model)
        url = f"{API_BASE}/models/{model}:generateContent?key={api_key}"
        try:
            data = http_post_json(url, payload)
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")
            if e.code == 429:
                key_429[key_idx] = key_429.get(key_idx, 0) + 1
                m = re.search(r'"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"', body)
                delay = float(m.group(1)) if m else min(25.0, 4.0 * (1.7 ** min(attempt, 3)))
                daily = ("PerDay" in body) or ("per day" in body.lower()) or ("limit: 0" in body)
                if daily or key_429[key_idx] >= 3 or delay > 300:
                    rem = key_pool.mark_exhausted(key_idx, model)
                    print(f"  [429] {tag} (key#{key_idx}): hết hạn mức {model}, còn {rem} khóa")
                    if rem == 0:
                        raise QuotaExhausted(f"Tất cả khóa đã cạn hạn mức cho {model}")
                    continue
                wait_s = min(15.0, delay) + random.uniform(0.2, 1.2)
                print(f"  [429] {tag} (key#{key_idx}): chờ {wait_s:.1f}s")
                time.sleep(wait_s)
                continue
            if e.code in (500, 502, 503, 504):
                wait_s = min(25.0, 2.5 * (1.8 ** min(attempt, 4)))
                print(f"  [{e.code}] {tag} (key#{key_idx}): thử lại sau {wait_s:.1f}s")
                time.sleep(wait_s)
                continue
            if e.code in (403, 404):
                rem = key_pool.mark_exhausted(key_idx, model)
                print(f"  [{e.code}] {tag} (key#{key_idx}): không hỗ trợ {model}, còn {rem} khóa")
                if rem == 0:
                    raise QuotaExhausted(f"HTTP {e.code}: không còn khóa nào hỗ trợ {model}")
                continue
            raise RuntimeError(f"HTTP {e.code} (key#{key_idx}): {body[:400]}")
        except (urllib.error.URLError, TimeoutError) as e:
            wait_s = min(20.0, 2.5 * (1.8 ** min(attempt, 3)))
            print(f"  [net] {tag} (key#{key_idx}): {e}, thử lại sau {wait_s:.1f}s")
            time.sleep(wait_s)
            continue

        usage = data.get("usageMetadata", {})
        with USAGE_LOG.open("a", encoding="utf-8") as f:
            f.write(json.dumps({
                "t": datetime.now(timezone.utc).isoformat(),
                "tag": tag,
                "model": model,
                "key_idx": key_idx,
                **usage,
            }, ensure_ascii=False) + "\n")

        cands = data.get("candidates") or []
        if not cands:
            raise RuntimeError(f"Không có candidates cho {tag}: {json.dumps(data, ensure_ascii=False)[:300]}")
        parts = cands[0].get("content", {}).get("parts", [])
        text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
        if cands[0].get("finishReason") == "MAX_TOKENS":
            raise RuntimeError(f"MAX_TOKENS ở {tag}")
        return text, model

    raise RuntimeError(f"Gọi API thất bại sau nhiều lần thử ({tag})")


def call_with_fallback(
    models: list[str],
    system_prompt: str,
    user_text: str,
    key_pool: KeyPool,
    tag: str,
) -> tuple[str, str]:
    last_err: Exception | None = None
    for m in models:
        if key_pool.remaining(m) == 0:
            continue
        try:
            return call_gemini(m, system_prompt, user_text, key_pool, tag)
        except QuotaExhausted as e:
            last_err = e
            print(f"  -> Chuyển sang model dự phòng nếu có ({e})")
            continue
    raise QuotaExhausted(str(last_err or "Hết tất cả model/khóa"))


def lint_sup_item(lc, item: dict, t_chan: list[dict], t_cb: list[dict], nhay_cam: list[str]) -> tuple[list[str], list[str]]:
    chan_msgs: list[str] = []
    cb_msgs: list[str] = []
    lois = item.get("loi") or []
    if not isinstance(lois, list) or len(lois) < 2:
        chan_msgs.append("Phải có ít nhất 2 phương án câu trong `loi`.")
    for idx, txt in enumerate(lois):
        if not isinstance(txt, str) or len(txt.strip()) < 10:
            chan_msgs.append(f"loi[{idx}] quá ngắn hoặc rỗng.")
            continue
        res = lc.lint_text(
            txt,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=f"{item.get('id')}[{idx}]",
        )
        for e in res["chan"]:
            chan_msgs.append(f"loi[{idx}] [{e['loai']}]: {e['chi_tiet']}")
        for w in res["canh_bao"]:
            cb_msgs.append(f"loi[{idx}] [{w['loai']}]: {w['chi_tiet']}")
    return chan_msgs, cb_msgs


def parse_json_array(raw: str) -> list[dict]:
    t = raw.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t).strip()
    obj = json.loads(t)
    if not isinstance(obj, list):
        raise ValueError("JSON trả về không phải mảng")
    return obj


def generate_batch_clean(
    items: list[dict],
    models: list[str],
    sys_prompt: str,
    key_pool: KeyPool,
    lc,
    t_chan: list[dict],
    t_cb: list[dict],
    nhay_cam: list[str],
    tag_prefix: str,
    prev_errors: dict[str, list[str]] | None = None,
    max_rounds: int = 3,
) -> dict[str, dict]:
    """Sinh/sửa theo từng lô, tự kiểm lint_chu và chỉ retry các mục còn lỗi."""
    results: dict[str, dict] = {}
    pending = list(items)
    feedback_map: dict[str, list[str]] = dict(prev_errors or {})

    for rnd in range(1, max_rounds + 1):
        if not pending:
            break
        payload_in = []
        for src in pending:
            entry = {
                "id": src["id"],
                "chu_de": src["chu_de"],
                "cuc": src["cuc"],
                "muc": src["muc"],
                "tom_y": src.get("tom_y", ""),
                "quotes": src.get("quotes", []),
            }
            if src["id"] in feedback_map:
                entry["loi_can_sua"] = feedback_map[src["id"]]
            payload_in.append(entry)

        prompt = (
            "Hãy viết (hoặc viết lại sạch lỗi nêu ở `loi_can_sua`) mảng `loi` gồm 2 phương án cho từng mục JSON sau. "
            "Giữ nguyên `id`, `chu_de`, `cuc`, `muc`, đặt `loai`=\"cau_bo_sung\":\n\n"
            + json.dumps(payload_in, ensure_ascii=False, indent=2)
        )
        raw, used_model = call_with_fallback(models, sys_prompt, prompt, key_pool, f"{tag_prefix}:r{rnd}")
        arr = parse_json_array(raw)
        by_id = {str(x.get("id")): x for x in arr if isinstance(x, dict) and x.get("id")}

        next_pending: list[dict] = []
        next_fb: dict[str, list[str]] = {}
        for src in pending:
            iid = src["id"]
            got = by_id.get(iid)
            if not got:
                next_pending.append(src)
                next_fb[iid] = ["Bị sót ID này ở lần trả lời trước."]
                continue
            cand = {
                "id": iid,
                "phai": "nam_phai",
                "chu_de": src["chu_de"],
                "cuc": src["cuc"],
                "muc": int(src["muc"]),
                "loai": "cau_bo_sung",
                "loi": [str(s).strip() for s in (got.get("loi") or [])[:2]],
            }
            chans, _ = lint_sup_item(lc, cand, t_chan, t_cb, nhay_cam)
            if chans:
                results[iid] = cand  # giữ tạm bản tốt nhất nếu vòng cuối vẫn lỗi
                next_pending.append(src)
                next_fb[iid] = chans
            else:
                results[iid] = cand
        print(f"  [{tag_prefix} r{rnd} | {used_model}] xong {len(pending) - len(next_pending)}/{len(pending)}, còn lỗi={len(next_pending)}")
        pending = next_pending
        feedback_map = next_fb

    return results


def run_mode_sup(args, models: list[str], key_pool: KeyPool, lc) -> int:
    src_path = GOI_DIR / "sup_batch_3.json"
    out_path = GOI_DIR / "sup_out_3.json"
    src_items = json.loads(src_path.read_text(encoding="utf-8"))

    ckpt: dict[str, dict] = {}
    if CKPT_SUP3.exists() and not args.force:
        ckpt = json.loads(CKPT_SUP3.read_text(encoding="utf-8"))
    elif out_path.exists() and not args.force:
        for it in json.loads(out_path.read_text(encoding="utf-8")):
            ckpt[it["id"]] = it

    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    sys_prompt = build_system_prompt(lc)

    todo = [x for x in src_items if x["id"] not in ckpt]
    print(f"SUP_BATCH_3: đã có checkpoint {len(ckpt)}/{len(src_items)}, cần chạy {len(todo)} mục.")

    for i in range(0, len(todo), args.batch_size):
        chunk = todo[i : i + args.batch_size]
        tag = f"sup3_b{i // args.batch_size + 1}"
        try:
            got = generate_batch_clean(
                chunk, models, sys_prompt, key_pool, lc, t_chan, t_cb, nhay_cam, tag
            )
            ckpt.update(got)
            CKPT_SUP3.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
        except QuotaExhausted as e:
            CKPT_SUP3.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"STOP_QUOTA: đã lưu {len(ckpt)}/{len(src_items)} vào {CKPT_SUP3.name}. Lý do: {e}")
            return 2

    ordered = []
    for src in src_items:
        it = ckpt[src["id"]]
        it["phai"] = "nam_phai"
        ordered.append(it)
    out_path.write_text(json.dumps(ordered, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"SUP3_DONE: ghi {len(ordered)} mục -> {out_path}")
    return 0


def run_mode_lint_fix_sup(args, models: list[str], key_pool: KeyPool, lc) -> int:
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    sys_prompt = build_system_prompt(lc)

    total_fixed = 0
    total_chan_after = 0
    for k in (1, 2, 3, 4):
        b_path = GOI_DIR / f"sup_batch_{k}.json"
        o_path = GOI_DIR / f"sup_out_{k}.json"
        if not o_path.exists():
            print(f"MISSING {o_path.name}")
            return 1
        b_items = {x["id"]: x for x in json.loads(b_path.read_text(encoding="utf-8"))}
        o_items = json.loads(o_path.read_text(encoding="utf-8"))

        dirty_src: list[dict] = []
        dirty_errs: dict[str, list[str]] = {}
        changed_meta = False
        for it in o_items:
            if it.get("phai") != "nam_phai":
                it["phai"] = "nam_phai"
                changed_meta = True
            chans, _ = lint_sup_item(lc, it, t_chan, t_cb, nhay_cam)
            if chans:
                dirty_src.append(b_items[it["id"]])
                dirty_errs[it["id"]] = chans

        if dirty_src:
            print(f"sup_out_{k}.json: cần sửa {len(dirty_src)} mục có lỗi chặn...")
            fixed_map: dict[str, dict] = {}
            for i in range(0, len(dirty_src), args.batch_size):
                sub = dirty_src[i : i + args.batch_size]
                try:
                    got = generate_batch_clean(
                        sub, models, sys_prompt, key_pool, lc, t_chan, t_cb, nhay_cam,
                        f"fix_sup{k}_{i // args.batch_size + 1}", prev_errors=dirty_errs, max_rounds=2
                    )
                    fixed_map.update(got)
                except QuotaExhausted as e:
                    print(f"STOP_QUOTA khi sửa sup_out_{k}: {e}")
                    return 2
            new_list = []
            for it in o_items:
                if it["id"] in fixed_map:
                    new_list.append(fixed_map[it["id"]])
                    total_fixed += 1
                else:
                    new_list.append(it)
            o_items = new_list
            changed_meta = True

        if changed_meta:
            # Sắp xếp trường chuẩn, giữ phai: nam_phai
            cleaned = [
                {
                    "id": it["id"],
                    "phai": "nam_phai",
                    "chu_de": it["chu_de"],
                    "cuc": it["cuc"],
                    "muc": int(it["muc"]),
                    "loai": it.get("loai", "cau_bo_sung"),
                    "loi": it["loi"],
                }
                for it in o_items
            ]
            o_path.write_text(json.dumps(cleaned, ensure_ascii=False, indent=2), encoding="utf-8")

        rem_chan = sum(1 for it in o_items if lint_sup_item(lc, it, t_chan, t_cb, nhay_cam)[0])
        rem_cb = sum(1 for it in o_items if lint_sup_item(lc, it, t_chan, t_cb, nhay_cam)[1])
        total_chan_after += rem_chan
        print(f"sup_out_{k}.json: {len(o_items)} mục | chan_items={rem_chan} | cb_items={rem_cb}")

    print(f"LINT_FIX_SUP_DONE: da_sua={total_fixed}, con_chan={total_chan_after}")
    return 1 if total_chan_after > 0 else 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["sup", "lint-fix-sup"], required=True)
    ap.add_argument("--model", default="gemini-3-flash-preview")
    ap.add_argument("--fallback-model", default="gemini-2.5-flash")
    ap.add_argument("--batch-size", type=int, default=10)
    ap.add_argument("--rpm", type=float, default=8.0)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    lc = load_lint_module()
    keys = load_keys()
    print(f"Loaded {len(keys)} Gemini API key(s) from environment.")
    key_pool = KeyPool(keys, rpm=args.rpm)
    models = [args.model]
    if args.fallback_model and args.fallback_model != args.model:
        models.append(args.fallback_model)

    if args.mode == "sup":
        return run_mode_sup(args, models, key_pool, lc)
    if args.mode == "lint-fix-sup":
        return run_mode_lint_fix_sup(args, models, key_pool, lc)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
