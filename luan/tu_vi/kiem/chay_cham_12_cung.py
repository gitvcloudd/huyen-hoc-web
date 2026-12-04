#!/usr/bin/env python3
"""Chạy sinh và chấm toàn bộ bài luận 12 cung + Chương Tổng quan trên 50 lá số giả (WP6 Bước 5)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO_ROOT / "luan" / "tu_vi" / "ghep"))
sys.path.insert(0, str(REPO_ROOT / "luan" / "tu_vi" / "kiem"))

import bo_luan  # noqa: E402
import cham  # noqa: E402

DAC_TRUNG_50 = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json"
BAI_12C_OUT = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_12_cung_50.json"
KET_QUA_OUT = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "ket_qua_cham_12_cung_50.json"


def main() -> int:
    bo = bo_luan.BoLuanTuVi(include_tong_quan=True, refresh_cache=True)
    dt50 = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))["la_so"]
    ds_bai = [bo.luan_mot_la_so(x) for x in dt50]

    BAI_12C_OUT.write_text(
        json.dumps({"phai": "nam_phai", "phien_ban": "0.2-12cung", "so_bai": len(ds_bai), "bai": ds_bai}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    res = cham.cham_bo_bai(ds_bai, min_words=2500, max_words=4500, ham_sinh_lai=bo.luan_mot_la_so)
    KET_QUA_OUT.write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")

    print(
        f"CHAM_12_CUNG: so_bai={res['so_bai']} | tn={res['truy_nguyen_dat']}/{res['so_bai']} | "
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
