#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Chuyển đổi (phieu.json, phieu_may.json) R12.4 sang đặc trưng phẳng tất định (không chốt Dụng/Hỉ/Kỵ)."""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Any

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

HANH_THU_TU = ("Mộc", "Hỏa", "Thổ", "Kim", "Thủy")
NAC_THAN_NHAN = ("cực nhược", "nhược", "trung hòa", "cường", "cực cường")
MA_TRU = ("nam", "thang", "ngay", "gio")

# 5 thẻ kiểm chứng ngoài mẫu KHÔNG được ủng hộ (HOP_DONG_PHIEU.md §3.3 & 12_BANG_KIEM_NGOAI_MAU.md)
THE_KHONG_UNG_HO = frozenset({"TY-01", "TY-02", "TY-03", "TY-04", "TY-09"})
# Thẻ cấu trúc lục thân thuần không đòi hỏi suy diễn Dụng/Hỉ/Kỵ
THE_LUC_THAN_AN_TOAN = frozenset({"HN-01", "HN-05", "HN-07", "HN-08", "HN-09", "TY-05", "TY-06", "TY-08"})

KHONG_DAU_MAP = {
    "Giáp": "GIAP", "Ất": "AT", "Bính": "BINH", "Đinh": "DINH", "Mậu": "MAU",
    "Kỷ": "KY", "Canh": "CANH", "Tân": "TAN", "Nhâm": "NHAM", "Quý": "QUY",
    "Tý": "TY", "Sửu": "SUU", "Dần": "DAN", "Mão": "MAO", "Thìn": "THIN", "Tỵ": "TY_RAN",
    "Ngọ": "NGO", "Mùi": "MUI", "Thân": "THAN", "Dậu": "DAU", "Tuất": "TUAT", "Hợi": "HOI",
}
# Khớp chuẩn mã Chi (lưu ý Tỵ -> TY_RAN hay TY2 tránh trùng Tý: dùng TY_RAN hoặc TY_TI? Dùng TỴ -> TI để gọn & không trùng TY!)
CHI_MA = {
    "Tý": "TY", "Sửu": "SUU", "Dần": "DAN", "Mão": "MAO", "Thìn": "THIN", "Tỵ": "TI",
    "Ngọ": "NGO", "Mùi": "MUI", "Thân": "THAN", "Dậu": "DAU", "Tuất": "TUAT", "Hợi": "HOI",
}


def nac_than(nhan_than: str) -> int:
    """Ánh xạ chuỗi 'thân ...' thành 5 nấc 0..4 (khớp web/src/lib/bat-tu/phieu.ts)."""
    t = (nhan_than or "").lower()
    if re.search(r"(cực|rất) (nhược|yếu)|tòng", t):
        return 0
    if re.search(r"nhược|yếu", t):
        return 1
    if re.search(r"(cực|rất) (cường|vượng)|chuyên vượng", t):
        return 4
    if re.search(r"cường|vượng|mạnh", t):
        return 3
    return 2


def ma_loi_nhat_chu_nguyet_lenh(can: str, chi: str) -> str:
    """Sinh mã chuẩn BT.LOI.<CAN>.<CHI> cho cặp Nhật chủ × Nguyệt lệnh."""
    c_ma = KHONG_DAU_MAP[can]
    z_ma = CHI_MA[chi]
    return f"BT.LOI.{c_ma}.{z_ma}"


def tim_dai_van_hien_tai(phieu: dict[str, Any], nam_xem: int) -> dict[str, Any] | None:
    """Tìm đại vận đang hiệu lực tại năm xem (từ danh sách 10 đại vận)."""
    dvs = phieu.get("dai_van") or []
    for dv in dvs:
        try:
            y_tu = int(str(dv["tu"])[-4:])
            y_den = int(str(dv["den"])[-4:])
            if y_tu <= nam_xem < y_den:
                return {
                    "can_chi": dv["can_chi"],
                    "tuoi": dv["tuoi"],
                    "tu": dv["tu"],
                    "den": dv["den"],
                    "thap_than_can": dv["thap_than_can"],
                }
        except (KeyError, TypeError, ValueError):
            continue
    return None


def _so_thuc_chuan(val: Any) -> float | int:
    v = round(float(val or 0), 4)
    return 0 if v == 0.0 else v


def _trich_goi_y_luc_than(goi_y: list[Any]) -> list[str]:
    """Chỉ giữ mã thẻ cấu trúc lục thân thuần (loại 5 thẻ TY không ủng hộ và thẻ cần hỉ kỵ)."""
    out: list[str] = []
    seen: set[str] = set()
    for dong in goi_y or []:
        m = re.match(r"^\s*([A-Z]{2,3}-\d{2})\b", str(dong))
        if not m:
            continue
        ma = m.group(1)
        if ma in THE_KHONG_UNG_HO or ma not in THE_LUC_THAN_AN_TOAN or ma in seen:
            continue
        seen.add(ma)
        out.append(ma)
    return out


def trich_dac_trung(phieu: dict[str, Any], phieu_may: dict[str, Any], ma: str = "", nam_xem: int | None = None) -> dict[str, Any]:
    """Trích bộ đặc trưng phẳng tất định từ (phieu, phieu_may). Không suy diễn Dụng/Hỉ/Kỵ."""
    nc = phieu["nhat_chu"]
    nl = phieu["nguyet_lenh"]
    dv = phieu.get("dau_vao") or {}
    gioi = "nu" if dv.get("gioi_tinh") in ("nu", "nữ") else "nam"
    ln_ds = phieu.get("luu_nien") or []
    nam_hien_hanh = nam_xem or (ln_ds[0]["nam"] if ln_ds else 2026)

    tu_tru = []
    for idx, t in enumerate(phieu["tu_tru"]):
        tu_tru.append({
            "vi_tri": MA_TRU[idx],
            "ten": t["tru"],
            "can_chi": t["can_chi"],
            "can": t["can"],
            "chi": t["chi"],
            "hanh_can": t["hanh_can"],
            "hanh_chi": t["hanh_chi"],
            "thap_than_can": t["thap_than_can"],
            "tang_can": t.get("tang_can") or [],
        })

    khoa_bam = "|".join(t["can_chi"] for t in tu_tru) + "|" + gioi
    bam_id = hashlib.sha256(khoa_bam.encode("utf-8")).hexdigest()[:16]

    luc_goc = phieu_may.get("luc_ngu_hanh") or {}
    luc = {h: _so_thuc_chuan(luc_goc.get(h, 0)) for h in HANH_THU_TU}
    hanh_troi = max(HANH_THU_TU, key=lambda h: (luc[h], -HANH_THU_TU.index(h)))
    hanh_yeu_khuyet = [h for h, v in sorted(((h, luc[h]) for h in HANH_THU_TU), key=lambda kv: (kv[1], HANH_THU_TU.index(kv[0]))) if v < 0.10]

    cach_may = phieu_may.get("cach_may") or {}
    nhan_than = str(cach_may.get("than") or "")
    nac = nac_than(nhan_than)

    the_loc = sorted(t for t in (phieu_may.get("the_tinh_cach_may") or []) if t not in THE_KHONG_UNG_HO)
    lt = phieu_may.get("luc_than") or {}
    dm_tb = phieu.get("dich_ma") or {}
    kv = phieu.get("khong_vong") or {}
    tiet = phieu.get("tiet") or {}
    ranh = phieu.get("ranh_gio") or {}
    kvan = phieu.get("khoi_van") or {}
    am_lich = phieu.get("am_lich") or {}

    ln0 = next((y for y in ln_ds if y.get("nam") == nam_hien_hanh), ln_ds[0] if ln_ds else None)
    tuoi_hien_tai = int(ln0.get("tuoi_duong_lich") or 30) if ln0 else 30
    nhom_tuoi = "tre" if tuoi_hien_tai < 25 else ("trung_nien" if tuoi_hien_tai < 60 else "cao_tuoi")
    script_info = phieu.get("script") or {}

    dai_van_diem: dict[str, dict[str, Any]] = {}
    for dm_row in (phieu_may.get("dai_van") or []):
        cc_dv = str(dm_row.get("can_chi") or "")
        if not cc_dv:
            continue
        bang_clean: dict[str, int] = {}
        for k_b, v_b in (dm_row.get("bang") or {}).items():
            if isinstance(v_b, dict) and "diem" in v_b:
                bang_clean[str(k_b)] = int(v_b["diem"])
        dai_van_diem[cc_dv] = {
            "phu_uc": int(dm_row.get("phu_uc") or 0),
            "bang": bang_clean,
        }

    luu_nien_may: dict[str, dict[str, list[str]]] = {}
    for lm_row in (phieu_may.get("luu_nien") or []):
        nam_s = str(lm_row.get("nam") or "")
        if not nam_s:
            continue
        luu_nien_may[nam_s] = {
            "cham_sao": [str(x) for x in (lm_row.get("cham_sao") or [])],
            "cham_cung": [str(x) for x in (lm_row.get("cham_cung") or [])],
        }

    ds_dai_van = [
        {
            "thu_tu": int(d["thu_tu"]),
            "can_chi": str(d["can_chi"]),
            "tuoi": str(d["tuoi"]),
            "tu": str(d["tu"]),
            "den": str(d["den"]),
            "thap_than_can": str(d["thap_than_can"]),
            "tang_can_chi": [str(x) for x in (d.get("tang_can_chi") or [])],
            "quan_he_voi_nguyen_cuc": [str(x) for x in (d.get("quan_he_voi_nguyen_cuc") or [])],
        }
        for d in (phieu.get("dai_van") or [])
    ]

    ds_luu_nien = [
        {
            "nam": int(y["nam"]),
            "can_chi": str(y["can_chi"]),
            "tuoi_duong_lich": int(y["tuoi_duong_lich"]),
            "tuoi_mu": int(y["tuoi_mu"]),
            "thap_than_can": str(y["thap_than_can"]),
            "tang_can_chi": [str(x) for x in (y.get("tang_can_chi") or [])],
            "giao_van_trong_nam": [str(x) for x in (y.get("giao_van_trong_nam") or [])],
            "theo_dai_van": [
                {
                    "dai_van": str(td["dai_van"]),
                    "quan_he": [str(q) for q in (td.get("quan_he") or [])],
                }
                for td in (y.get("theo_dai_van") or [])
            ],
            "ghi_chu": [str(x) for x in (y.get("ghi_chu") or [])],
            "luu_nguyet": [
                {
                    "thang": int(m["thang"]),
                    "tiet": str(m["tiet"]),
                    "can_chi": str(m["can_chi"]),
                    "tu": str(m["tu"]),
                    "den": str(m["den"]),
                    "thap_than_can": str(m["thap_than_can"]),
                    "dai_van": str(m.get("dai_van") or ""),
                    "quan_he": [str(q) for q in (m.get("quan_he") or [])],
                    "ghi_chu": [str(g) for g in (m.get("ghi_chu") or [])],
                }
                for m in (y.get("luu_nguyet") or [])
            ],
        }
        for y in ln_ds
    ]

    return {
        "ma": ma or bam_id,
        "bam_id": bam_id,
        "hop_dong": script_info.get("hop_dong", "1.0") if isinstance(script_info, dict) else "1.0",
        "gioi_tinh": gioi,
        "nam_xem": int(nam_hien_hanh),
        "tuoi_hien_tai": tuoi_hien_tai,
        "nhom_tuoi": nhom_tuoi,
        "nhat_chu": {"can": nc["can"], "hanh": nc["hanh"], "am_duong": nc["am_duong"]},
        "nguyet_lenh": {"chi": nl["chi"], "mua": nl["mua"], "ban_khi": nl["ban_khi"], "hanh_ban_khi": nl["hanh_ban_khi"]},
        "ma_nhom_loi": ma_loi_nhat_chu_nguyet_lenh(nc["can"], nl["chi"]),
        "o_dieu_hau": (phieu.get("dieu_hau") or {}).get("id"),
        "tu_tru": tu_tru,
        "ngu_hanh": {
            "luc": luc,
            "hanh_troi": hanh_troi,
            "hanh_yeu_khuyet": hanh_yeu_khuyet,
            "nhan_than_may": nhan_than,
            "nac_than": nac,
            "nhan_nac_than": NAC_THAN_NHAN[nac],
            "f14": phieu_may.get("f14"),
            "the_tinh_cach_may": the_loc,
        },
        "cach_may_ung_vien": {
            "cach": str(cach_may.get("cach") or ""),
            "chu": str(cach_may.get("chu") or ""),
            "cach_lay": str(cach_may.get("cach_lay") or ""),
            "ma_van": [str(x) for x in (cach_may.get("ma_van") or [])],
        },
        "thap_than_lo": {
            "nam": tu_tru[0]["thap_than_can"],
            "thang": tu_tru[1]["thap_than_can"],
            "gio": tu_tru[3]["thap_than_can"],
        },
        "thong_can": [
            {
                "can": x["can"],
                "so_goc": sum(1 for g in (x.get("goc") or []) if "không có gốc" not in str(g).lower()),
            }
            for x in (phieu.get("thong_can") or [])
        ],
        "quan_he_nguyen_cuc": [{"giua": q["giua"], "chi_tiet": list(q.get("quan_he") or [])} for q in (phieu.get("quan_he_nguyen_cuc") or [])],
        "to_hop_ba_chu": list(phieu.get("to_hop_ba_chu") or []),
        "luc_than": {
            "sao_phoi_ngau": list(lt.get("sao") or []),
            "cung_phoi_ngau": lt.get("cung"),
            "cung_thap_than": lt.get("cung_thap_than"),
            "sao_vi_tri": [[str(x[0]), str(x[1]), str(x[2])] for x in (lt.get("sao_vi_tri") or [])],
            "goi_y_ma": _trich_goi_y_luc_than(lt.get("goi_y") or []),
        },
        "dich_ma": {
            "tu_binh": list(dm_tb.get("co_trong_nguyen_cuc") or []),
            "manh_phai": [d["vi_tri"] for d in (phieu_may.get("dich_ma_manh_phai") or [])],
        },
        "khong_vong": {
            "theo_ngay": [
                (kv.get("theo_tru_ngay") or {}).get("tuan"),
                (kv.get("theo_tru_ngay") or {}).get("chi") or [],
                (kv.get("theo_tru_ngay") or {}).get("chi_nguyen_cuc_roi_vao") or [],
            ],
            "theo_nam": [
                (kv.get("theo_tru_nam") or {}).get("tuan"),
                (kv.get("theo_tru_nam") or {}).get("chi") or [],
                (kv.get("theo_tru_nam") or {}).get("chi_nguyen_cuc_roi_vao") or [],
            ],
        },
        "dai_van_hien_tai": tim_dai_van_hien_tai(phieu, nam_hien_hanh),
        "luu_nien_hien_tai": {
            "nam": ln0["nam"],
            "can_chi": ln0["can_chi"],
            "thap_than_can": ln0["thap_than_can"],
        } if ln0 else None,
        "ds_dai_van": ds_dai_van,
        "ds_luu_nien": ds_luu_nien,
        "dai_van_diem": dai_van_diem,
        "luu_nien_may": luu_nien_may,
        "du_kien_khoa": {
            "gio_dia_phuong": str(dv.get("gio_dia_phuong") or ""),
            "mui_gio": str(dv.get("mui_gio") or ""),
            "quy_uoc_doi_ngay": str(dv.get("quy_uoc_doi_ngay") or ""),
            "am_lich_chuoi": str(am_lich.get("chuoi") or ""),
            "tiet_truoc": str(tiet.get("tiet_truoc") or ""),
            "luc_tiet_truoc": str(tiet.get("luc_tiet_truoc") or ""),
            "tiet_sau": str(tiet.get("tiet_sau") or ""),
            "luc_tiet_sau": str(tiet.get("luc_tiet_sau") or ""),
            "canh_gio": str(ranh.get("canh") or ""),
            "khoi_van_chieu": str(kvan.get("chieu") or ""),
            "khoi_van_quy_doi": str(kvan.get("quy_doi") or ""),
            "ngay_khoi_van": str(kvan.get("ngay_khoi_van") or ""),
        },
    }


def main() -> int:
    root = Path(__file__).resolve().parents[3]
    in_path = root / "luan/bat_tu/kiem/ca/la_so_gia_50.json"
    out_path = root / "luan/bat_tu/dac_trung/dac_trung_50.json"
    raw = json.loads(in_path.read_text(encoding="utf-8"))
    ds = [
        trich_dac_trung(ca["phieu"], ca["phieu_may"], ma=ca["ma"], nam_xem=ca["dau_vao"].get("nam_xem"))
        for ca in raw["ca"]
    ]
    out_path.write_text(json.dumps({"seed": raw.get("seed"), "count": len(ds), "dac_trung": ds}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"DAC_TRUNG_50_OK: {len(ds)}/{raw['count']} -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
