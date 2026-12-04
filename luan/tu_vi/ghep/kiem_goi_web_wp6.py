#!/usr/bin/env python3
"""WP6: Kiểm tra và nạp kết quả 4 cung cuối từ Gemini Pro web vào checkpoint `_ckpt.json`."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import chay_api_viet_loi as api_mod  # noqa: E402
import cung_meta  # noqa: E402
import viet_va_soat_cung_api as vs  # noqa: E402

TARGET_SLUGS = ["tu_tuc", "phu_mau", "huynh_de", "no_boc"]
GOI_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet_wp6"
WP6_DIR = Path(r"D:\AI AGENTS\Daily chat\Gemini web\wp6_4_cung")
IN_DIR = WP6_DIR / "goi_dau_vao"
OUT_DIR = WP6_DIR / "ket_qua"


def strip_fence_json(raw: str):
    t = raw.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t).strip()
    return json.loads(t)


def find_out_file(slug: str, kind: str, idx: int) -> Path | None:
    candidates = [
        OUT_DIR / f"{slug}_{kind}_out_{idx}.json",
        OUT_DIR / f"{slug}_{kind}_{idx}_out.json",
        OUT_DIR / f"{slug}_{kind}_{idx}.json",
    ]
    for c in candidates:
        if c.exists():
            return c
    return None


def validate_chunk(in_path: Path, out_path: Path | None, is_core: bool, meta: dict, lc, t_chan, t_cb, nhay_cam) -> dict:
    src = json.loads(in_path.read_text(encoding="utf-8"))
    expected_ids = [x["id"] for x in src]
    src_by_id = {x["id"]: x for x in src}
    expect_n = 1 if is_core else 2

    if out_path is None:
        return {"status": "missing", "expected": len(expected_ids), "parsed": 0, "missing_ids": expected_ids, "lint_errs": [], "items": {}}

    try:
        arr = strip_fence_json(out_path.read_text(encoding="utf-8-sig"))
        if not isinstance(arr, list):
            return {"status": "bad_json", "error": "Root JSON không phải mảng", "expected": len(expected_ids), "parsed": 0, "missing_ids": expected_ids, "lint_errs": [], "items": {}}
    except Exception as exc:
        return {"status": "bad_json", "error": str(exc), "expected": len(expected_ids), "parsed": 0, "missing_ids": expected_ids, "lint_errs": [], "items": {}}

    by_id = {x["id"]: x for x in arr if isinstance(x, dict) and x.get("id")}
    missing_ids = [iid for iid in expected_ids if iid not in by_id]
    shape_errs = []
    lint_errs = []
    normalized = {}

    for iid in expected_ids:
        item = by_id.get(iid)
        if not item:
            continue
        p = src_by_id[iid]
        lois = [str(s).strip() for s in (item.get("loi") or []) if str(s).strip()]
        if is_core and len(lois) > 1:
            lois = [" ".join(lois)]
        if len(lois) != expect_n:
            shape_errs.append(f"{iid}: có {len(lois)} phần tử lời (cần {expect_n})")
            continue
        errs = vs.check_item_lint(lois, expect_n, lc, t_chan, t_cb, nhay_cam, iid)
        if errs:
            lint_errs.extend(f"{iid}: {e}" for e in errs)
        cd = item.get("chu_de") if item.get("chu_de") in vs.VALID_CHU_DE else (meta["chu_de_chinh"] if is_core else p["chu_de"])
        cuc = item.get("cuc") if item.get("cuc") in vs.VALID_CUC else (p.get("cuc") or "trung")
        normalized[iid] = {
            "id": iid,
            "chu_de": cd if is_core else p["chu_de"],
            "cuc": cuc if is_core else p["cuc"],
            "muc": max(1, min(3, int(item.get("muc", p.get("muc", 2))))),
            "loai": "doan_loi" if is_core else "cau_bo_sung",
            "loi": lois,
        }

    ok_struct = (not missing_ids) and (not shape_errs)
    return {
        "status": "ok" if (ok_struct and not lint_errs) else ("warn_lint" if ok_struct else "incomplete"),
        "out_file": out_path.name,
        "expected": len(expected_ids),
        "parsed": len(normalized),
        "missing_ids": missing_ids,
        "shape_errs": shape_errs,
        "lint_errs": lint_errs,
        "items": normalized,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--status", action="store_true", help="Xem trạng thái 28 tệp")
    ap.add_argument("--cung", help="Chỉ kiểm/nạp 1 cung")
    ap.add_argument("--import-ckpt", action="store_true", help="Nạp các cung/loại đã đủ hợp lệ vào _ckpt.json")
    args = ap.parse_args()

    slugs = [args.cung] if args.cung else TARGET_SLUGS
    lc = api_mod.load_lint_module()
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    done_files = 0
    total_files = 0
    imported = []

    for slug in slugs:
        meta = cung_meta.CUNG_BY_SLUG[slug]
        print(f"\n=== {meta['ten']} ({slug}) ===")
        ckpt_path = GOI_BASE / slug / "_ckpt.json"
        ckpt = vs.load_ckpt(ckpt_path)

        for kind, count, is_core, ck_key in (("core", 4, True, "core_draft"), ("sup", 3, False, "sup_draft")):
            all_ok_struct = True
            merged_items = {}
            for bi in range(1, count + 1):
                total_files += 1
                in_p = IN_DIR / f"{slug}_{kind}_{bi}.json"
                out_p = find_out_file(slug, kind, bi)
                res = validate_chunk(in_p, out_p, is_core, meta, lc, t_chan, t_cb, nhay_cam)
                st = res["status"]
                if st in ("ok", "warn_lint"):
                    done_files += 1
                    merged_items.update(res["items"])
                else:
                    all_ok_struct = False
                extra = ""
                if st == "bad_json":
                    extra = f" | LỖI JSON: {res['error']}"
                elif res["missing_ids"]:
                    extra = f" | THIẾU {len(res['missing_ids'])} ID: {res['missing_ids'][:3]}"
                elif res.get("shape_errs"):
                    extra = f" | SAI KHUÔN: {res['shape_errs'][:2]}"
                elif res["lint_errs"]:
                    extra = f" | {len(res['lint_errs'])} lỗi lint: {res['lint_errs'][:2]}"
                print(f"  {slug}_{kind}_{bi}.json -> {st:9s} ({res['parsed']}/{res['expected']}){extra}")

            if args.import_ckpt and all_ok_struct and len(merged_items) == (144 if is_core else 120):
                ckpt[ck_key] = merged_items
                vs.save_ckpt(ckpt_path, ckpt)
                imported.append(f"{slug}.{ck_key}={len(merged_items)}")

    print(f"\nTONG_TIEN_DO: {done_files}/{total_files} tệp hợp lệ cấu trúc.")
    if imported:
        print("IMPORTED_CKPT:", ", ".join(imported))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
