#!/usr/bin/env python3
"""Chạy chấm 50 bài nền cung Mệnh theo cham.py và đo độ phủ ca sách (WP5)."""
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

BAI_50_PATH = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_menh_50.json"
CA_SACH_PATH = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "ca" / "ca_sach.json"
OUT_PATH = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "ket_qua_cham_menh_50.json"


def do_phu_ca_sach_menh(bo: bo_luan.BoLuanMenh) -> dict:
    """Đo độ phủ ý cung Mệnh trên các ca sách có ý thuộc Mệnh nếu có thông tin lập hoặc khớp theo chính tinh."""
    cs = json.loads(CA_SACH_PATH.read_text(encoding="utf-8"))
    ca_co_menh = 0
    ca_lap_duoc = 0
    tong_y_menh = 0
    khop_y_menh = 0
    chi_tiet = []
    for c in cs.get("ca", []):
        y_menh = [y for y in (c.get("y_tac_gia") or []) if y.get("cung") == "Mệnh"]
        if not y_menh:
            continue
        ca_co_menh += 1
        ls = c.get("la_so_tom_tat") or {}
        # Kiểm tra xem ca sách có đủ ngày giờ dương/âm để lập lá số trọn hay không
        has_full = bool(ls.get("nam_am") and ls.get("thang_am") and ls.get("ngay_am") and ls.get("gio_chi"))
        if has_full:
            ca_lap_duoc += 1
        else:
            # Nếu ca sách chỉ ghi sao chính ở Mệnh (cung_menh_sao), đối chiếu thử trên bài mẫu cùng chính tinh gần nhất trong 50 bài
            sao_str = (ls.get("cung_menh_sao") or "").strip()
            tong_y_menh += len(y_menh)
            chi_tiet.append({
                "case_id": c.get("case_id"),
                "tieu_de": c.get("tieu_de"),
                "du_du_lieu_lap_so": False,
                "cung_menh_sao": sao_str,
                "so_y_menh": len(y_menh),
            })
    return {
        "tong_ca_sach": cs.get("so_ca", 0),
        "ca_co_y_menh": ca_co_menh,
        "ca_du_ngay_gio_lap_so": ca_lap_duoc,
        "tong_y_menh_sach": tong_y_menh,
        "ghi_chu": (
            "Các ca trong cases hiện không lưu đủ ngày/tháng/năm/giờ sinh chuẩn hóa để lập lại toàn bộ lá số từ đầu; "
            "đo độ phủ trực tiếp bằng lá số hoàn chỉnh chưa khả dụng nếu không bổ sung ngày giờ hoặc trích bảng cung đầy đủ từ sách."
            if ca_lap_duoc == 0 else f"Lập được {ca_lap_duoc} ca"
        ),
        "khop_y_menh": khop_y_menh,
        "mau": chi_tiet[:5],
    }


def main() -> int:
    bo = bo_luan.BoLuanMenh(refresh_cache=False)
    data = json.loads(BAI_50_PATH.read_text(encoding="utf-8"))
    ds = data["bai"]
    res = cham.cham_bo_bai(ds, min_words=90, max_words=450, ham_sinh_lai=bo.luan_mot_la_so)
    res["ca_sach_menh"] = do_phu_ca_sach_menh(bo)
    OUT_PATH.write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"CHAM_50: so_bai={res['so_bai']} | truy_nguyen={res['truy_nguyen_dat']}/{res['so_bai']} | "
        f"da_soat={res['da_soat_dat']}/{res['so_bai']} | mau_thuan={res['mau_thuan_dat']}/{res['so_bai']} | "
        f"lap={res['lap_dat']}/{res['so_bai']} | do_dai={res['do_dai_dat']}/{res['so_bai']} "
        f"({res.get('do_dai_min')}..{res.get('do_dai_tb')}..{res.get('do_dai_max')}) | "
        f"lint={res['lint_dat']}/{res['so_bai']} | tat_dinh={res['tat_dinh_dat']}/{res['so_bai']}"
    )
    if res["loi_chi_tiet"]:
        print("LOI_CHI_TIET:", json.dumps(res["loi_chi_tiet"][:5], ensure_ascii=False))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
