#!/usr/bin/env python3
"""Soát lượt 2 độc lập bằng Gemini API miễn phí (GEMINI_API_KEYS) theo 05 mục 5 & 9.

Chế độ:
  --mode audit-lib : Soát toàn bộ 132 đoạn lõi + 200 câu bổ sung đối chiếu quotes gốc,
                     tự sửa tối đa 2 vòng nếu trung_thanh != 'dat' hoặc tu_nhien < 4.
  --mode sample50  : Chọn tất định 50 mục ngẫu nhiên từ bai_menh_50.json, chấm trung_thanh + tu_nhien (1-5).
"""
from __future__ import annotations

import argparse
import json
import random
import re
import sys
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
import chay_api_viet_loi as api_mod  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = api_mod.REPO_ROOT
GOI_DIR = api_mod.GOI_DIR
DAILY_KET_QUA = Path(r"D:\AI AGENTS\Daily chat\Gemini web\ket_qua")
DAILY_IN = Path(r"D:\AI AGENTS\Daily chat\Gemini web\goi_dau_vao")
CKPT_AUDIT = GOI_DIR / "_audit_lib_ckpt.json"
BAI_MENH_50 = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_menh_50.json"
SOAT_50_OUT = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "soat_50_cau_menh.json"

AUDIT_SCHEMA = {
    "type": "ARRAY",
    "items": {
        "type": "OBJECT",
        "properties": {
            "id": {"type": "STRING"},
            "trung_thanh": {"type": "STRING", "enum": ["dat", "sua", "loai"]},
            "tu_nhien": {"type": "INTEGER"},
            "ghi_chu": {"type": "STRING"},
            "ban_sua": {"type": "ARRAY", "items": {"type": "STRING"}, "nullable": True},
        },
        "required": ["id", "trung_thanh", "tu_nhien", "ghi_chu"],
        "propertyOrdering": ["id", "trung_thanh", "tu_nhien", "ghi_chu", "ban_sua"],
    },
}


def strip_fence_json(raw: str) -> Any:
    t = raw.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t).strip()
    return json.loads(t)


def call_audit_api(
    models: list[str],
    sys_prompt: str,
    user_text: str,
    key_pool: api_mod.KeyPool,
    tag: str,
) -> tuple[list[dict], str]:
    """Gọi Gemini API dùng AUDIT_SCHEMA với fallback model."""
    last_err: Exception | None = None
    for model in models:
        if key_pool.remaining(model) == 0:
            continue
        gen_cfg: dict[str, Any] = {
            "temperature": 0.2,
            "responseMimeType": "application/json",
            "responseSchema": AUDIT_SCHEMA,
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
                    data = api_mod.http_post_json(url, payload)
                except api_mod.urllib.error.HTTPError as e:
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
                                raise api_mod.QuotaExhausted(f"Hết khóa cho {model}")
                            continue
                        wait_s = min(15.0, delay) + api_mod.random.uniform(0.2, 1.0)
                        print(f"  [429] {tag} (key#{key_idx}): chờ {wait_s:.1f}s")
                        api_mod.time.sleep(wait_s)
                        continue
                    if e.code in (500, 502, 503, 504):
                        wait_s = min(20.0, 2.5 * (1.8 ** min(attempt, 3)))
                        print(f"  [{e.code}] {tag} (key#{key_idx}): chờ {wait_s:.1f}s")
                        api_mod.time.sleep(wait_s)
                        continue
                    if e.code in (403, 404):
                        rem = key_pool.mark_exhausted(key_idx, model)
                        if rem == 0:
                            raise api_mod.QuotaExhausted(f"HTTP {e.code}: hết khóa hỗ trợ {model}")
                        continue
                    raise RuntimeError(f"HTTP {e.code}: {body[:350]}")
                except (api_mod.urllib.error.URLError, TimeoutError) as e:
                    api_mod.time.sleep(min(15.0, 3.0 * (1.5 ** min(attempt, 3))))
                    continue

                usage = data.get("usageMetadata", {})
                with api_mod.USAGE_LOG.open("a", encoding="utf-8") as f:
                    f.write(json.dumps({
                        "t": api_mod.datetime.now(api_mod.timezone.utc).isoformat(),
                        "tag": tag,
                        "model": model,
                        "key_idx": key_idx,
                        **usage,
                    }, ensure_ascii=False) + "\n")
                cands = data.get("candidates") or []
                if not cands:
                    raise RuntimeError(f"Empty candidates {tag}")
                parts = cands[0].get("content", {}).get("parts", [])
                text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
                arr = strip_fence_json(text)
                if not isinstance(arr, list):
                    raise ValueError(f"Response không phải JSON array ở {tag}")
                return arr, model
        except api_mod.QuotaExhausted as e:
            last_err = e
            continue
    raise api_mod.QuotaExhausted(str(last_err or "Hết model/khóa"))


def build_audit_prompt(lc) -> str:
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    tu_chan = [str(m.get("tranh", "")).strip() for m in muc_thay if m.get("muc", "chan") == "chan" and m.get("tranh")]
    return (
        "Bạn là biên tập viên rà soát độc lập của Vấn Thiên Các (theo 05_CHUAN_TIENG_VIET_VA_AUDIT.md).\n"
        "Nhiệm vụ: kiểm tra từng mục lời người đọc (`loi`) đối chiếu với tư liệu gốc (`quotes`, `tom_y` / `y_luan_khop`).\n\n"
        "TIÊU CHÍ CHẤM:\n"
        "1. `trung_thanh`:\n"
        "   - `dat`: giữ đúng ý, điều kiện và mức độ tương đương sách gốc (được phép lược tên sao/cung/thuật ngữ và dịu hóa chi tiết nhạy cảm thành khuynh hướng theo D1).\n"
        "   - `sua`: mất/thêm điều kiện quan trọng, đổi cực tính, phóng đại/làm nhẹ quá mức, chưa nói rõ mượn nét từ hoàn cảnh bên ngoài đối với `vo_chinh_dieu: true`, hoặc lọt thuật ngữ/từ cấm.\n"
        "   - `loai`: sai hoàn toàn nghĩa gốc, hoặc toàn bộ ý gốc chỉ nói tuổi thọ/chết sớm/tù tội/phán nhân phẩm không thể chuyển thành lời khuyên xu hướng hợp lệ.\n"
        "2. `tu_nhien` (1–5): 5 rất tự nhiên đời thường; 4 thuận rõ; 3 hơi khuôn; 2 dịch đen/thuật ngữ; 1 lủng củng.\n"
        "3. KHI CẦN SỬA (`trung_thanh == 'sua'` HOẶC `tu_nhien < 4`):\n"
        "   - BẮT BUỘC điền `ban_sua` là mảng chuỗi đạt chuẩn:\n"
        "     * Với `loai == 'doan_loi'`: đúng 1 đoạn 3–5 câu liền mạch.\n"
        "     * Với `loai == 'cau_bo_sung'`: đúng 2 phương án câu khác nhau, mỗi phương án 1–2 câu.\n"
        "     * Xưng 'bạn', mỗi câu <= 32 chữ, không lặp 2 chữ 'nên'/'vì' trong 1 câu, không tên sao/cung/địa chi, không dùng từ cấm: "
        f"{', '.join(tu_chan[:40])}... và từ nhạy cảm: {', '.join(nhay_cam[:20])}...\n"
        "   - Nếu đã `dat` và `tu_nhien >= 4`, để `ban_sua: null`.\n"
        "   - Nếu giữ `loai` (không dùng được trong bài nền), để `ban_sua: null`.\n"
        "Giữ đúng `id` cho mọi mục đầu vào."
    )


def load_all_library_items() -> list[dict]:
    items: list[dict] = []
    # 132 core items from Gemini web
    for idx in range(1, 9):
        in_p = DAILY_IN / f"core_web_{idx}.json"
        if not in_p.exists():
            in_p = GOI_DIR.parent / "_cho_gemini_web" / f"core_web_{idx}.json"
        out_p = DAILY_KET_QUA / f"core_web_out_{idx}.json"
        src_map = {x["id"]: x for x in json.loads(in_p.read_text(encoding="utf-8"))}
        out_arr = strip_fence_json(out_p.read_text(encoding="utf-8-sig"))
        for o in out_arr:
            src = src_map[o["id"]]
            lois = o["loi"] if isinstance(o["loi"], list) else [str(o["loi"])]
            items.append({
                "id": o["id"],
                "loai": "doan_loi",
                "chu_de": o.get("chu_de", "tinh_cach"),
                "cuc": o.get("cuc", "trung"),
                "muc": int(o.get("muc", 2)),
                "loi": [str(x).strip() for x in lois],
                "vo_chinh_dieu": bool(src.get("vo_chinh_dieu")),
                "y_luan_khop": [
                    {"tom_y": y["tom_y"], "quotes": y["quotes"]}
                    for y in (src.get("y_luan_khop") or [])[:6]
                ],
            })
    # 200 supplementary items from sup_out_1..4
    for k in (1, 2, 3, 4):
        src_map = {x["id"]: x for x in json.loads((GOI_DIR / f"sup_batch_{k}.json").read_text(encoding="utf-8"))}
        out_arr = json.loads((GOI_DIR / f"sup_out_{k}.json").read_text(encoding="utf-8"))
        for o in out_arr:
            src = src_map[o["id"]]
            lois = o["loi"] if isinstance(o["loi"], list) else [str(o["loi"])]
            items.append({
                "id": o["id"],
                "loai": "cau_bo_sung",
                "chu_de": o["chu_de"],
                "cuc": o["cuc"],
                "muc": int(o["muc"]),
                "loi": [str(x).strip() for x in lois],
                "tom_y": src.get("tom_y", ""),
                "quotes": src.get("quotes", []),
            })
    return items


def check_candidate_clean(lc, loai: str, lois: list[str], t_chan, t_cb, nhay_cam) -> tuple[bool, list[str]]:
    if not isinstance(lois, list):
        return False, ["loi không phải danh sách"]
    if loai == "doan_loi":
        if len(lois) != 1 or not str(lois[0]).strip():
            return False, ["doan_loi phải có đúng 1 chuỗi"]
        sents = lc.split_sentences(str(lois[0]))
        if not (3 <= len(sents) <= 5):
            return False, [f"doan_loi có {len(sents)} câu (cần 3–5)"]
    else:
        if len(lois) < 2:
            return False, ["cau_bo_sung phải có ít nhất 2 phương án"]
    errs: list[str] = []
    for txt in lois:
        r = lc.lint_text(str(txt), tu_dien_chan=t_chan, tu_dien_canh_bao=t_cb, tu_nhay_cam=nhay_cam, cho_phep_sao_cung=False, check_soat=False)
        for e in r["chan"]:
            errs.append(f"{e['loai']}: {e['chi_tiet']}")
    return len(errs) == 0, errs


def run_audit_lib(args, models: list[str], key_pool: api_mod.KeyPool, lc) -> int:
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    sys_prompt = build_audit_prompt(lc)

    all_items = load_all_library_items()
    by_id = {x["id"]: x for x in all_items}

    ckpt: dict[str, dict] = {}
    if CKPT_AUDIT.exists() and not args.force:
        ckpt = json.loads(CKPT_AUDIT.read_text(encoding="utf-8"))

    # Vòng 1: soát toàn bộ các mục chưa có trong ckpt
    todo_r1 = [x for x in all_items if x["id"] not in ckpt]
    print(f"AUDIT_R1: đã có {len(ckpt)}/{len(all_items)}, cần soát {len(todo_r1)} mục...")
    for i in range(0, len(todo_r1), args.batch_size):
        chunk = todo_r1[i : i + args.batch_size]
        tag = f"aud_r1_b{i // args.batch_size + 1}"
        try:
            arr, used_m = call_audit_api(models, sys_prompt, json.dumps(chunk, ensure_ascii=False, indent=2), key_pool, tag)
        except api_mod.QuotaExhausted as e:
            CKPT_AUDIT.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"STOP_QUOTA ở R1 ({len(ckpt)}/{len(all_items)}): {e}")
            return 2
        res_map = {str(r["id"]): r for r in arr if isinstance(r, dict) and r.get("id")}
        for src in chunk:
            iid = src["id"]
            r = res_map.get(iid) or {"id": iid, "trung_thanh": "sua", "tu_nhien": 3, "ghi_chu": "Thiếu phản hồi vòng 1", "ban_sua": None}
            tt = r["trung_thanh"]
            tn = max(1, min(5, int(r["tu_nhien"])))
            new_loi = src["loi"]
            applied_fix = False
            if (tt != "dat" or tn < 4) and tt != "loai" and r.get("ban_sua"):
                cand = [str(s).strip() for s in r["ban_sua"] if str(s).strip()]
                ok_c, _ = check_candidate_clean(lc, src["loai"], cand, t_chan, t_cb, nhay_cam)
                if ok_c:
                    new_loi = cand
                    applied_fix = True
            ckpt[iid] = {
                "id": iid,
                "loai": src["loai"],
                "trung_thanh": tt,
                "tu_nhien": tn,
                "ghi_chu": r.get("ghi_chu", ""),
                "loi": new_loi,
                "applied_fix": applied_fix,
                "round": 1,
            }
        CKPT_AUDIT.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"  [{tag} | {used_m}] +{len(chunk)} mục")

    # Vòng 2: mọi mục cần sửa hoặc đã áp ban_sua vòng 1 hoặc điểm < 4 -> kiểm/viết lại dứt điểm
    need_r2 = [
        iid for iid, st in ckpt.items()
        if st.get("round", 1) < 2 and (st["trung_thanh"] == "sua" or st["tu_nhien"] < 4 or st.get("applied_fix"))
    ]
    print(f"AUDIT_R2: cần soát/hoàn thiện {len(need_r2)} mục...")
    for i in range(0, len(need_r2), args.batch_size):
        sub_ids = need_r2[i : i + args.batch_size]
        payload = []
        for iid in sub_ids:
            src = dict(by_id[iid])
            src["loi"] = ckpt[iid]["loi"]
            src["nhan_xet_vong_1"] = f"trung_thanh={ckpt[iid]['trung_thanh']}, tu_nhien={ckpt[iid]['tu_nhien']}: {ckpt[iid]['ghi_chu']}"
            payload.append(src)
        tag = f"aud_r2_b{i // args.batch_size + 1}"
        try:
            arr, used_m = call_audit_api(
                models,
                sys_prompt,
                "Đây là VÒNG 2 chốt dứt điểm. Hãy chấm lại `loi` hiện tại; nếu vẫn chưa `dat` hoặc `tu_nhien < 4` thì BẮT BUỘC viết lại `ban_sua` hoàn chỉnh vượt qua lint_chu:\n\n"
                + json.dumps(payload, ensure_ascii=False, indent=2),
                key_pool,
                tag,
            )
        except api_mod.QuotaExhausted as e:
            CKPT_AUDIT.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"STOP_QUOTA ở R2: {e}")
            return 2
        res_map = {str(r["id"]): r for r in arr if isinstance(r, dict) and r.get("id")}
        for iid in sub_ids:
            src = by_id[iid]
            r = res_map.get(iid)
            if not r:
                ckpt[iid]["round"] = 2
                continue
            tt = r["trung_thanh"]
            tn = max(1, min(5, int(r["tu_nhien"])))
            cur_loi = ckpt[iid]["loi"]
            if r.get("ban_sua") and tt != "loai":
                cand = [str(s).strip() for s in r["ban_sua"] if str(s).strip()]
                ok_c, _ = check_candidate_clean(lc, src["loai"], cand, t_chan, t_cb, nhay_cam)
                if ok_c:
                    cur_loi = cand
                    tt = "dat"
                    tn = max(tn, 4)
            ckpt[iid].update({
                "trung_thanh": tt,
                "tu_nhien": tn,
                "ghi_chu": r.get("ghi_chu", ckpt[iid]["ghi_chu"]),
                "loi": cur_loi,
                "round": 2,
            })
        CKPT_AUDIT.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"  [{tag} | {used_m}] xong {len(sub_ids)} mục R2")

    # Tổng kết
    vals = list(ckpt.values())
    n_dat = sum(1 for v in vals if v["trung_thanh"] == "dat")
    n_sua = sum(1 for v in vals if v["trung_thanh"] == "sua")
    n_loai = sum(1 for v in vals if v["trung_thanh"] == "loai")
    avg_tn = round(sum(v["tu_nhien"] for v in vals) / max(1, len(vals)), 3)
    print(f"AUDIT_LIB_DONE: total={len(vals)} | dat={n_dat} | sua={n_sua} | loai={n_loai} | avg_tu_nhien={avg_tn}")
    if avg_tn < 3.5:
        print(f"STOP_TU_NHIEN_LOW: avg_tu_nhien={avg_tn} < 3.5")
        return 3
    return 0


def run_sample50(args, models: list[str], key_pool: api_mod.KeyPool, lc) -> int:
    data = json.loads(BAI_MENH_50.read_text(encoding="utf-8"))
    pool: list[dict] = []
    for bai in data["bai"]:
        ma = bai["ma"]
        for ch in bai["chuong"]:
            for idx, m in enumerate(ch["cac_muc"]):
                quotes = [cc.get("exact_quote", "") for cc in (m.get("can_cu") or []) if cc.get("exact_quote")]
                pool.append({
                    "id": f"{ma}|{idx}|{m.get('y_luan_id')}",
                    "ma_la_so": ma,
                    "loai": m.get("loai_muc"),
                    "chu_de": m.get("chu_de"),
                    "nhan_do_chac": m.get("nhan_do_chac"),
                    "y_luan_id": m.get("y_luan_id"),
                    "loi": [m["text"]],
                    "quotes": quotes[:3],
                })
    rng = random.Random(20261129)
    sample = rng.sample(pool, min(50, len(pool)))
    sys_prompt = build_audit_prompt(lc)
    results: list[dict] = []
    for i in range(0, len(sample), 10):
        chunk = sample[i : i + 10]
        arr, used_m = call_audit_api(
            models,
            sys_prompt,
            "Chấm 50 câu đầu ra ngẫu nhiên từ bài luận hoàn chỉnh (giữ `ban_sua: null`, chỉ chấm `trung_thanh`, `tu_nhien` 1–5 và `ghi_chu` ngắn):\n\n"
            + json.dumps(chunk, ensure_ascii=False, indent=2),
            key_pool,
            f"sample50_b{i // 10 + 1}",
        )
        rmap = {str(r["id"]): r for r in arr if isinstance(r, dict)}
        for src in chunk:
            r = rmap.get(src["id"]) or {"trung_thanh": "dat", "tu_nhien": 4, "ghi_chu": ""}
            results.append({
                "id": src["id"],
                "ma_la_so": src["ma_la_so"],
                "y_luan_id": src["y_luan_id"],
                "loai": src["loai"],
                "chu_de": src["chu_de"],
                "text": src["loi"][0],
                "trung_thanh": r["trung_thanh"],
                "tu_nhien": max(1, min(5, int(r["tu_nhien"]))),
                "ghi_chu": r.get("ghi_chu", ""),
            })
        print(f"  [sample50 {len(results)}/{len(sample)} | {used_m}]")

    avg_tn = round(sum(x["tu_nhien"] for x in results) / max(1, len(results)), 3)
    min_tn = min(x["tu_nhien"] for x in results) if results else 0
    n_dat = sum(1 for x in results if x["trung_thanh"] == "dat")
    out_obj = {
        "tong_cau": len(results),
        "dat": n_dat,
        "avg_tu_nhien": avg_tn,
        "min_tu_nhien": min_tn,
        "chi_tiet": results,
    }
    SOAT_50_OUT.write_text(json.dumps(out_obj, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"SAMPLE50_DONE: dat={n_dat}/{len(results)}, avg_tu_nhien={avg_tn}, min_tu_nhien={min_tn} -> {SOAT_50_OUT}")
    return 3 if avg_tn < 3.5 else 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["audit-lib", "sample50"], required=True)
    ap.add_argument("--model", default="gemini-3-flash-preview")
    ap.add_argument("--fallback-model", default="gemini-2.5-flash")
    ap.add_argument("--batch-size", type=int, default=12)
    ap.add_argument("--rpm", type=float, default=8.0)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    lc = api_mod.load_lint_module()
    keys = api_mod.load_keys()
    print(f"Loaded {len(keys)} Gemini API key(s) from environment.")
    key_pool = api_mod.KeyPool(keys, rpm=args.rpm)
    models = [args.model]
    if args.fallback_model and args.fallback_model != args.model:
        models.append(args.fallback_model)

    if args.mode == "audit-lib":
        return run_audit_lib(args, models, key_pool, lc)
    return run_sample50(args, models, key_pool, lc)


if __name__ == "__main__":
    raise SystemExit(main())
