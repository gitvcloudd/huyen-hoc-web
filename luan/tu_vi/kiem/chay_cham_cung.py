#!/usr/bin/env python3
"""Chạy chấm 1 cung Tử Vi trên 50 lá số giả theo các cổng chất lượng cham.py (WP6)."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO_ROOT / "luan" / "tu_vi" / "ghep"))
sys.path.insert(0, str(REPO_ROOT / "luan" / "tu_vi" / "kiem"))

import bo_luan  # noqa: E402
import cham  # noqa: E402
import cung_meta  # noqa: E402

DAC_TRUNG_50 = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json"
OUT_DIR = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "ket_qua_tung_cung"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cung", required=True, help="Slug của cung (vd: quan_loc)")
    ap.add_argument("--min-words", type=int, default=45)
    ap.add_argument("--max-words", type=int, default=360)
    args = ap.parse_args()

    if args.cung not in cung_meta.CUNG_BY_SLUG:
        raise ValueError(f"Slug cung không hợp lệ: {args.cung}")

    bo = bo_luan.BoLuanTuVi([args.cung], include_tong_quan=False, refresh_cache=False)
    dt50 = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))["la_so"]
    ds_bai = [bo.luan_mot_la_so(x) for x in dt50]

    min_w = 90 if args.cung == "menh" else args.min_words
    max_w = 450 if args.cung == "menh" else args.max_words
    res = cham.cham_bo_bai(ds_bai, min_words=min_w, max_words=max_w, ham_sinh_lai=bo.luan_mot_la_so)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_p = OUT_DIR / f"{args.cung}.json"
    out_p.write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")

    print(
        f"CHAM_CUNG [{args.cung:10s}]: so_bai={res['so_bai']} | tn={res['truy_nguyen_dat']}/{res['so_bai']} | "
        f"soat={res['da_soat_dat']}/{res['so_bai']} | mt={res['mau_thuan_dat']}/{res['so_bai']} | "
        f"lap={res['lap_dat']}/{res['so_bai']} | len={res['do_dai_dat']}/{res['so_bai']} "
        f"({res.get('do_dai_min')}..{res.get('do_dai_tb')}..{res.get('do_dai_max')}) | "
        f"lint={res['lint_dat']}/{res['so_bai']} | det={res['tat_dinh_dat']}/{res['so_bai']}"
    )
    if (
        res["loi_chi_tiet"]
        or res["truy_nguyen_dat"] < res["so_bai"]
        or res["da_soat_dat"] < res["so_bai"]
        or res["mau_thuan_dat"] < res["so_bai"]
        or res["lap_dat"] < res["so_bai"]
        or res["do_dai_dat"] < res["so_bai"]
        or res["lint_dat"] < res["so_bai"]
        or res["tat_dinh_dat"] < res["so_bai"]
    ):
        print("LOI_CHI_TIET:", json.dumps(res["loi_chi_tiet"][:5], ensure_ascii=False))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
