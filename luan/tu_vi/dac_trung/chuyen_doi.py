#!/usr/bin/env python3
"""Chuyển đặc trưng chuẩn từ @nhatnguyet/ziwei sang đối tượng tvdsl.Chart."""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
TVDSL_PATH = REPO_ROOT / "nghien_cuu" / "tu_vi" / "tvdsl.py"

# Ánh xạ tên sao từ @nhatnguyet/ziwei sang tên chuẩn của tvdsl.py
ZIWEI_TO_TVDSL_STAR = {
    "Tả Phụ": "Tả Phù",
    "Thiên Riêu": "Thiên Diêu",
    "Tràng Sinh": "Tràng Sinh",
    "Trường Sinh": "Tràng Sinh",
    "Bác Sỹ": "Bác Sỹ",
    "Bác Sĩ": "Bác Sỹ",
}


def load_tvdsl():
    spec = importlib.util.spec_from_file_location("tvdsl", TVDSL_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def sang_raw_tvdsl(dac_trung: dict) -> dict:
    tt = dac_trung["thong_tin"]
    cung_raw = []
    for c in dac_trung["cung"]:
        sao_raw = []
        for s in c["sao"]:
            ten = ZIWEI_TO_TVDSL_STAR.get(s["ten"], s["ten"])
            sao_raw.append(
                {
                    "ten": ten,
                    "mieuVuong": s.get("trang_thai"),
                    "tuHoa": s.get("tu_hoa"),
                }
            )
        cung_raw.append(
            {
                "viTri": c["vi_tri"],
                "tuanTrung": bool(c.get("tuan")),
                "trietLo": bool(c.get("triet")),
                "sao": sao_raw,
            }
        )
    return {
        "cung": cung_raw,
        "cungMenh": tt["cung_menh"],
        "cungThan": tt["cung_than"],
        "gioiTinh": tt["gioi_tinh"],
        "canChiNam": tt["can_chi_nam"],
        "amDuongMenh": tt["am_duong_menh"],
        "banMenhNapAm": tt["ban_menh_nap_am"],
        "tenCuc": tt["ten_cuc"],
        "gioSinh": tt["gio_sinh"],
    }


def tao_chart(dac_trung: dict, tvdsl=None):
    if tvdsl is None:
        tvdsl = load_tvdsl()
    return tvdsl.Chart(sang_raw_tvdsl(dac_trung))


def main() -> int:
    dt_path = Path(__file__).resolve().parent / "dac_trung_50.json"
    data = json.loads(dt_path.read_text(encoding="utf-8"))
    tvdsl = load_tvdsl()
    ok = 0
    for item in data["la_so"]:
        ch = tao_chart(item, tvdsl)
        assert ch.palace_index("Mệnh") == item["thong_tin"]["cung_menh"]
        ok += 1
    print(f"CHUYEN_DOI_OK: {ok}/{len(data['la_so'])} lá số chuyển sang tvdsl.Chart thành công")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
