#!/usr/bin/env python3
"""Tầng tổ hợp động (Pattern-First) và Signal Bag tất định cho Bát Tự nền (Pha 3A).

Thiết kế song song 1:1 với web/src/lib/luan/bat-tu/to-hop.ts:
1. Phân tích Điều Hậu từ bảng 120/120 TEXT_VERIFIED (dieu_hau_120.json / hang_so.DIEU_HAU_120).
2. Nhận diện 40 tổ hợp động (BT.TH.*) trên 5 nhóm: Điều Hậu, Thập Thần chéo, Cung vị & Tố công, Lục thân, Dịch Mã.
3. Tổng hợp Tổng quan (soY, coChe, chanDung, nc['điều hậu']) bám đúng tổ hợp thật của lá số.
4. Xây Signal Bag đa cạnh cho Đại vận & Lưu niên kèm Polarity Override, Age Gate, Auto A5 Chips và xoay vòng mở câu.
"""
from __future__ import annotations

import hashlib
import re
from collections import Counter
from typing import Any

import ngon_ngu

CAN_LIST = ("Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý")
CHI_LIST = ("Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi")
TRU_IDX_MAP = {"Năm": (0, "năm"), "Tháng": (1, "tháng"), "Ngày": (2, "ngày"), "Giờ": (3, "giờ")}

NHOM_TT = {
    "Tỷ Kiên": "ty_kiep", "Kiếp Tài": "ty_kiep",
    "Thực Thần": "thuc_thuong", "Thương Quan": "thuc_thuong",
    "Thiên Tài": "tai", "Chính Tài": "tai",
    "Thất Sát": "quan_sat", "Chính Quan": "quan_sat",
    "Thiên Ấn": "an", "Chính Ấn": "an",
}

TT_SLUG = {
    "Tỷ Kiên": "TY_KIEN", "Kiếp Tài": "KIEP_TAI",
    "Thực Thần": "THUC_THAN", "Thương Quan": "THUONG_QUAN",
    "Thiên Tài": "THIEN_TAI", "Chính Tài": "CHINH_TAI",
    "Thất Sát": "THAT_SAT", "Chính Quan": "CHINH_QUAN",
    "Thiên Ấn": "THIEN_AN", "Chính Ấn": "CHINH_AN",
}


def stable_index(seed_key: str, n: int) -> int:
    if n <= 1:
        return 0
    digest = hashlib.sha256(seed_key.encode("utf-8")).digest()
    return int.from_bytes(digest[:4], "big") % n


def _trich_4gram(text: str) -> list[tuple[str, str, str, str]]:
    words = [w.lower() for w in re.findall(r"[^\W\d_]+", text or "", flags=re.UNICODE)]
    if len(words) < 4:
        return []
    return [(words[i], words[i + 1], words[i + 2], words[i + 3]) for i in range(len(words) - 3)]


def _mo_dau_2_tu(text: str) -> str:
    words = [w.lower() for w in re.findall(r"[^\W\d_]+", text or "", flags=re.UNICODE)]
    return " ".join(words[:2]) if len(words) >= 2 else (words[0] if words else "")


def _chon_khac_mo_dau(
    cac_pa: list[str],
    seed_key: str,
    dem_4gram: Counter[tuple[str, str, str, str]],
    prev_opener: str = "",
) -> str:
    if not cac_pa:
        return ""
    loc = [p.strip() for p in cac_pa if p.strip() and (not prev_opener or _mo_dau_2_tu(p) != prev_opener)]
    pool = loc if loc else [p.strip() for p in cac_pa if p.strip()]
    if len(pool) == 1:
        return pool[0]

    diem_pa: list[tuple[int, int, str]] = []
    for txt in pool:
        grams = _trich_4gram(txt)
        vuot = sum(1 for g in grams if dem_4gram[g] >= 2)
        tong_trung = sum(dem_4gram[g] for g in grams)
        diem_pa.append((vuot, tong_trung, txt))
    min_vuot = min(d[0] for d in diem_pa)
    tot_nhat = [d for d in diem_pa if d[0] == min_vuot]
    min_trung = min(d[1] for d in tot_nhat)
    ung_vien = [d[2] for d in tot_nhat if d[1] == min_trung]
    return ung_vien[stable_index(seed_key, len(ung_vien))]


def _gan_4gram(dem_4gram: Counter[tuple[str, str, str, str]], text: str) -> None:
    for g in _trich_4gram(text):
        dem_4gram[g] += 1


def _can_cu_nhom(dt: dict[str, Any], nhom_muc_tieu: set[str]) -> str:
    chips: list[str] = []
    for tru in dt.get("tu_tru") or []:
        vi = tru["ten"].lower()
        tt_can = str(tru.get("thap_than_can") or "")
        if NHOM_TT.get(tt_can) in nhom_muc_tieu:
            chips.append(f"{tru['can']} {vi}")
        for tc in tru.get("tang_can") or []:
            tt_tc = str(tc.get("thap_than") or "")
            if NHOM_TT.get(tt_tc) in nhom_muc_tieu:
                chips.append(f"{tc['can']} trong {tru['chi']} {vi}")
                break
    dedup = list(dict.fromkeys(chips))
    if not dedup:
        return f"{dt['nhat_chu']['can']} ngày; {dt['nguyet_lenh']['chi']} tháng"
    return "; ".join(dedup[:4])


def _can_cu_thap_than_cu_the(dt: dict[str, Any], ten_ds: set[str]) -> str:
    chips: list[str] = []
    for tru in dt.get("tu_tru") or []:
        vi = tru["ten"].lower()
        if tru.get("thap_than_can") in ten_ds:
            chips.append(f"{tru['can']} {vi}")
        for tc in tru.get("tang_can") or []:
            if tc.get("thap_than") in ten_ds:
                chips.append(f"{tc['can']} trong {tru['chi']} {vi}")
                break
    dedup = list(dict.fromkeys(chips))
    if not dedup:
        return f"{dt['nhat_chu']['can']} ngày; {dt['nguyet_lenh']['chi']} tháng"
    return "; ".join(dedup[:4])


# =========================================================================
# 1. PHÂN TÍCH ĐIỀU HẬU TỪ BẢNG 120/120 TEXT_VERIFIED
# =========================================================================
def phan_tich_dieu_hau(dt: dict[str, Any], dh_map: dict[str, Any]) -> dict[str, Any]:
    nc = dt["nhat_chu"]
    nl = dt["nguyet_lenh"]
    tu_tru = dt["tu_tru"]
    cach_uv = dt.get("cach_may_ung_vien") or {}
    ma_van = list(cach_uv.get("ma_van") or [])

    key = f"{nc['can']}|{nl['chi']}"
    entry = dh_map.get(key) or {
        "id": str(dt.get("o_dieu_hau") or "DH-000"),
        "can_chinh": "",
        "can_phu": [],
        "can_dong_hang": [],
        "can_ky": [],
        "khi_hau": "xuan_on_hoa",
        "co_nhanh_dieu_kien": False,
    }
    dh_id = str(entry.get("id") or dt.get("o_dieu_hau") or "DH-000")
    can_chinh = str(entry.get("can_chinh") or "")
    raw_dong_hang = list(entry.get("can_dong_hang") or ([can_chinh] if can_chinh else []))
    can_ky = list(entry.get("can_ky") or [])
    khi_hau = str(entry.get("khi_hau") or "xuan_on_hoa")

    # Lọc nhánh Điều Hậu đối nghịch nhiệt/hàn theo khí hậu thực tế của lá số (VD DH-018 Ất Mùi nóng khô chỉ tính Quý Thủy, không tính Bính Hỏa trừ khi cục nhiều Kim Thủy)
    luc_nh = (dt.get("ngu_hanh") or {}).get("luc") or {}
    hoa_nh = float(luc_nh.get("Hỏa", 0.0))
    tho_nh = float(luc_nh.get("Thổ", 0.0))
    thuy_nh = float(luc_nh.get("Thủy", 0.0))
    kim_nh = float(luc_nh.get("Kim", 0.0))
    can_hoa = {"Bính", "Đinh"}
    can_thuy = {"Nhâm", "Quý"}
    has_hoa_dh = any(c in can_hoa for c in raw_dong_hang)
    has_thuy_dh = any(c in can_thuy for c in raw_dong_hang)
    if has_hoa_dh and has_thuy_dh:
        if (khi_hau in ("ha_tao_nhiet", "ha_cuoi_tao", "thu_dau_tao") and (kim_nh + thuy_nh) < 0.45) or (hoa_nh >= 0.28 and thuy_nh < 0.16):
            can_dong_hang = [c for c in raw_dong_hang if c not in can_hoa] or raw_dong_hang
        elif (khi_hau in ("dong_han_lanh", "dong_cuoi_han", "xuan_am_dan", "thu_cuoi_lanh") and (hoa_nh + tho_nh) < 0.45) or (thuy_nh >= 0.28 and hoa_nh < 0.16):
            can_dong_hang = [c for c in raw_dong_hang if c not in can_thuy] or raw_dong_hang
        else:
            can_dong_hang = raw_dong_hang
    else:
        can_dong_hang = raw_dong_hang

    # Quét chữ điều hòa lộ can (Năm/Tháng/Giờ) và tàng chi (4 trụ)
    lo_chips: list[str] = []
    tang_chips: list[str] = []
    lo_stems: list[str] = []
    tang_stems: list[str] = []
    ky_lo_chips: list[str] = []

    for idx in (0, 1, 3):
        t = tu_tru[idx]
        vi = t["ten"].lower()
        c = t["can"]
        if c in can_dong_hang:
            lo_stems.append(c)
            lo_chips.append(f"{c} {vi}")
        if c in can_ky:
            ky_lo_chips.append(f"{c} {vi}")

    for t in tu_tru:
        vi = t["ten"].lower()
        for tc in t.get("tang_can") or []:
            c = tc["can"]
            if c in can_dong_hang:
                tang_stems.append(c)
                tang_chips.append(f"{c} trong {t['chi']} {vi}")

    if lo_stems:
        trang_thai = "THAU_DU"
    elif tang_stems:
        trang_thai = "TANG_CHI"
    elif khi_hau in ("dong_han_lanh", "dong_cuoi_han", "xuan_am_dan", "thu_cuoi_lanh"):
        trang_thai = "THIEU_LANH"
    elif khi_hau in ("ha_tao_nhiet", "ha_cuoi_tao", "thu_dau_tao"):
        trang_thai = "THIEU_NONG"
    else:
        trang_thai = "THIEU_CAN_BANG"

    co_xung_dot = bool(ky_lo_chips)

    chips = [f"{nc['can']} ngày", f"{nl['chi']} tháng ({dh_id})"]
    for ch in (lo_chips or tang_chips)[:2]:
        if ch not in chips:
            chips.append(ch)

    return {
        "id": dh_id,
        "can_chinh": can_chinh,
        "can_dong_hang": can_dong_hang,
        "can_ky": can_ky,
        "khi_hau": khi_hau,
        "trang_thai": trang_thai,
        "co_xung_dot": co_xung_dot,
        "ky_lo_chips": ky_lo_chips,
        "ma_van": ma_van,
        "can_cu": "; ".join(chips),
        "nhan_ngan": ngon_ngu.DIEU_HAU_NHAN_NGAN.get(trang_thai, "khí mùa cần theo dõi cân bằng"),
        "tom_tat": ngon_ngu.DIEU_HAU_TOM_TAT.get(trang_thai, ""),
    }


# =========================================================================
# 2. NHẬN DIỆN 40 TỔ HỢP ĐỘNG (BT.TH.*)
# =========================================================================
def _dem_khong_vong_giai(dt: dict[str, Any]) -> tuple[list[str], list[str]]:
    """Tách danh sách trụ rơi Không Vong thành (da_giai, chua_giai) từ quan hệ nguyên cục."""
    kv = dt.get("khong_vong") or {}
    kv_ngay = list((kv.get("theo_ngay") or [None, [], []])[2] or [])
    kv_nam = list((kv.get("theo_nam") or [None, [], []])[2] or [])
    kv_tru = list(dict.fromkeys(kv_ngay + kv_nam))
    if not kv_tru:
        return [], []

    da_giai: list[str] = []
    chua_giai: list[str] = []
    tu_tru = dt["tu_tru"]
    qhs = dt.get("quan_he_nguyen_cuc") or []
    ba_chu = " ".join(str(x).lower() for x in (dt.get("to_hop_ba_chu") or []))

    for ten_tru in kv_tru:
        if ten_tru not in TRU_IDX_MAP:
            continue
        p_idx, _ = TRU_IDX_MAP[ten_tru]
        chi_tru = tu_tru[p_idx]["chi"]
        giai = False
        for nhom in qhs:
            giua = str(nhom.get("giua") or "")
            if ten_tru not in giua:
                continue
            for ct in nhom.get("chi_tiet") or []:
                cl = str(ct).lower()
                if "thiên can" not in cl and ("xung" in cl or "lục hợp" in cl or "bán tam hợp" in cl):
                    giai = True
                    break
            if giai:
                break
        if not giai and chi_tru.lower() in ba_chu and ("tam hợp" in ba_chu or "tam hội" in ba_chu):
            giai = True
        if giai:
            da_giai.append(ten_tru)
        else:
            chua_giai.append(ten_tru)
    return da_giai, chua_giai


def _dem_thuc_luc_tt(dt: dict[str, Any]) -> dict[str, Any]:
    """Đếm Thập Thần có thực lực thật (lộ Thiên can hoặc là bản khí Địa chi — không tính dư khí mờ)."""
    manh_ct: dict[str, int] = {k: 0 for k in TT_SLUG.values()}
    manh_nhom: dict[str, int] = {k: 0 for k in ("ty_kiep", "thuc_thuong", "tai", "quan_sat", "an")}
    for idx_t, tru in enumerate(dt.get("tu_tru") or []):
        if idx_t != 2:
            tt_c = str(tru.get("thap_than_can") or "")
            if tt_c in TT_SLUG:
                manh_ct[TT_SLUG[tt_c]] += 1
            nh_c = NHOM_TT.get(tt_c)
            if nh_c:
                manh_nhom[nh_c] += 1
        tcs = tru.get("tang_can") or []
        if tcs:
            tt_bk = str(tcs[0].get("thap_than") or "")
            if tt_bk in TT_SLUG:
                manh_ct[TT_SLUG[tt_bk]] += 1
            nh_bk = NHOM_TT.get(tt_bk)
            if nh_bk:
                manh_nhom[nh_bk] += 1
    return {"ct": manh_ct, "nhom": manh_nhom}


def khop_to_hop_dong(
    dt: dict[str, Any],
    dem: dict[str, dict[str, int]],
    qh_noi_bat: list[tuple[str, str, str]],
    dh_info: dict[str, Any],
) -> list[dict[str, Any]]:
    """Trả danh sách spec ứng viên (item_id, can_cu, dieu_kien, diem, bat_buoc) cho tầng khop.py."""
    tu_tru = dt["tu_tru"]
    nc = dt["nhat_chu"]
    nl = dt["nguyet_lenh"]
    nh = dt["ngu_hanh"]
    luc = nh["luc"]
    nac_than = int(nh.get("nac_than", 2))
    lo = dem["lo"]
    tong = dem["tong"]
    thuc = _dem_thuc_luc_tt(dt)
    ct_m = thuc["ct"]
    nh_m = thuc["nhom"]

    cc_co_ban = f"{nc['can']} ngày; {nl['chi']} tháng"
    cc_tu_tru = f"{tu_tru[0]['can']} năm; {tu_tru[1]['chi']} tháng; {tu_tru[2]['can']} ngày; {tu_tru[3]['can']} giờ"

    out: list[dict[str, Any]] = []

    def add(item_id: str, can_cu: str, dieu_kien: str, diem: float, bat_buoc: bool = False) -> None:
        out.append({
            "id": item_id,
            "can_cu": can_cu,
            "dieu_kien": dieu_kien,
            "diem": diem,
            "bat_buoc": bat_buoc,
        })

    # --- NHÓM A: Điều Hậu & Khí hậu ---
    tt_dh = dh_info["trang_thai"]
    add(
        f"BT.TH.DH.{tt_dh}",
        dh_info["can_cu"],
        f"Điều hòa khí mùa {dh_info['id']} ({nl['mua']}): {dh_info['nhan_ngan']}",
        diem=34.0,
        bat_buoc=True,
    )
    if dh_info["co_xung_dot"]:
        cc_xd = "; ".join(list(dict.fromkeys([f"{nc['can']} ngày", f"{nl['chi']} tháng ({dh_info['id']})"] + dh_info["ky_lo_chips"][:2])))
        ly_xd = f"Xét song song Điều Hậu {dh_info['id']} với yếu tố lộ trên thiên can"
        add("BT.TH.DH.XUNG_DOT_CACH", cc_xd, ly_xd, diem=31.0, bat_buoc=False)

    hoa = float(luc.get("Hỏa", 0.0))
    tho = float(luc.get("Thổ", 0.0))
    thuy = float(luc.get("Thủy", 0.0))
    kim = float(luc.get("Kim", 0.0))
    hanh_an_map = {"Mộc": "Thủy", "Hỏa": "Mộc", "Thổ": "Hỏa", "Kim": "Thổ", "Thủy": "Kim"}
    hanh_an = hanh_an_map.get(nc["hanh"], "")
    luc_an = float(luc.get(hanh_an, 0.0))
    nl_tt = str((tu_tru[1].get("tang_can") or [{}])[0].get("thap_than") or "")
    if dh_info["khi_hau"] in ("ha_tao_nhiet", "ha_cuoi_tao") or (hoa >= 0.34 and thuy < 0.14):
        add("BT.TH.DH.NHIET_TAO_SK", f"{nl['chi']} tháng ({dh_info['id']}); {cc_tu_tru}", f"Khí mùa thiên nóng khô ({dh_info['id']})", diem=28.0, bat_buoc=True)
    elif dh_info["khi_hau"] in ("dong_han_lanh", "dong_cuoi_han") or (thuy >= 0.34 and hoa < 0.14):
        add("BT.TH.DH.HAN_THAP_SK", f"{nl['chi']} tháng ({dh_info['id']}); {cc_tu_tru}", f"Khí mùa thiên lạnh ẩm ({dh_info['id']})", diem=28.0, bat_buoc=True)

    # --- NHÓM B: 16 Tổ hợp Thập Thần chéo (Lộ Can / Nguyệt Lệnh vi trọng để tránh ảo giác dư khí mờ) ---
    co_thuc_tai_nhuoc = False
    if nh_m["thuc_thuong"] >= 1 and nh_m["tai"] >= 1:
        if nac_than >= 3 and (lo["thuc_thuong"] >= 1 or lo["tai"] >= 1 or nl_tt in ("Thực Thần", "Thương Quan", "Chính Tài", "Thiên Tài")):
            add("BT.TH.TT.THUC_SINH_TAI_VUONG", _can_cu_nhom(dt, {"thuc_thuong", "tai"}), "Thực Thương phối Tài (lộ/bản khí) trên nền thân cường", diem=33.0, bat_buoc=True)
        elif nac_than <= 1 and (lo["thuc_thuong"] >= 1 or nl_tt in ("Thực Thần", "Thương Quan")) and not (nh_m["tai"] >= 2 and lo["thuc_thuong"] == 0):
            add("BT.TH.TT.THUC_SINH_TAI_NHUOC", _can_cu_nhom(dt, {"thuc_thuong", "tai"}), "Thực Thương phối Tài (lộ/Nguyệt lệnh) trên nền thân nhược", diem=33.0, bat_buoc=True)
            co_thuc_tai_nhuoc = True

    if ct_m["THUONG_QUAN"] >= 1 and ct_m["THAT_SAT"] >= 1 and (lo["thuc_thuong"] >= 1 or nl_tt == "Thương Quan"):
        add("BT.TH.TT.THUONG_QUAN_CHE_SAT", _can_cu_thap_than_cu_the(dt, {"Thương Quan", "Thất Sát"}), "Thương Quan phối Thất Sát (lộ/Nguyệt lệnh) tạo thế chế hóa", diem=33.0, bat_buoc=True)
    elif ct_m["THUC_THAN"] >= 1 and ct_m["THAT_SAT"] >= 1 and (lo["thuc_thuong"] >= 1 or nl_tt == "Thực Thần"):
        add("BT.TH.TT.THUC_THAN_CHE_SAT", _can_cu_thap_than_cu_the(dt, {"Thực Thần", "Thất Sát"}), "Thực Thần phối Thất Sát (lộ/Nguyệt lệnh) điều tiết áp lực", diem=32.5, bat_buoc=True)

    if ct_m["THAT_SAT"] >= 1 and nh_m["an"] >= 1 and (lo["quan_sat"] >= 1 or lo["an"] >= 1) and luc_an >= 0.12:
        add("BT.TH.TT.SAT_AN_TUONG_SINH", _can_cu_nhom(dt, {"quan_sat", "an"}), "Thất Sát và Ấn cùng hiện rõ (Ấn có lực)", diem=32.0, bat_buoc=True)
    elif ct_m["CHINH_QUAN"] >= 1 and ct_m["CHINH_AN"] >= 1 and (lo["quan_sat"] >= 1 or lo["an"] >= 1) and luc_an >= 0.12:
        add("BT.TH.TT.QUAN_AN_TUONG_SINH", _can_cu_thap_than_cu_the(dt, {"Chính Quan", "Chính Ấn"}), "Chính Quan phối Chính Ấn (Ấn có lực) giữ nền quy củ", diem=31.5, bat_buoc=True)

    if ct_m["THUONG_QUAN"] >= 1 and nh_m["an"] >= 1 and (lo["thuc_thuong"] >= 1 or lo["an"] >= 1 or nl_tt == "Thương Quan") and luc_an >= 0.12:
        add("BT.TH.TT.THUONG_QUAN_PHOI_AN", _can_cu_nhom(dt, {"thuc_thuong", "an"}), "Thương Quan phối Ấn (lộ/Nguyệt lệnh, Ấn có lực) tạo chiều sâu tư duy", diem=30.0)

    if ct_m["THUONG_QUAN"] >= 1 and ct_m["CHINH_QUAN"] >= 1 and (lo["thuc_thuong"] >= 1 or lo["quan_sat"] >= 1):
        add("BT.TH.TT.THUONG_QUAN_KIEN_QUAN", _can_cu_thap_than_cu_the(dt, {"Thương Quan", "Chính Quan"}), "Thương Quan và Chính Quan cùng lộ rõ hoặc đắc bản khí", diem=30.5, bat_buoc=True)

    if nh_m["tai"] >= 2 and nac_than <= 1 and not co_thuc_tai_nhuoc:
        add("BT.TH.TT.TAI_VUONG_THAN_NHUOC", _can_cu_nhom(dt, {"tai"}), "Tài vượng trên nền thân nhược cần lượng sức", diem=32.5, bat_buoc=True)
    elif nh_m["tai"] >= 2 and nac_than >= 3:
        add("BT.TH.TT.TAI_VUONG_THAN_CUONG", _can_cu_nhom(dt, {"tai"}), "Tài có lực đi cùng thân cường đủ sức gánh", diem=32.0, bat_buoc=True)

    if (nh_m["ty_kiep"] >= 2 or lo["ty_kiep"] >= 2) and nh_m["tai"] >= 1:
        add("BT.TH.TT.TY_KIEP_DOAT_TAI", _can_cu_nhom(dt, {"ty_kiep", "tai"}), "Tỷ Kiếp mạnh đối diện Tài dễ chia phần", diem=31.0)

    if lo["tai"] >= 1 and lo["an"] >= 1:
        add("BT.TH.TT.TAI_PHA_AN", _can_cu_nhom(dt, {"tai", "an"}), "Tài và Ấn cùng lộ trên thiên can", diem=29.5)

    if ct_m["CHINH_QUAN"] >= 1 and ct_m["THAT_SAT"] >= 1 and nh_m["quan_sat"] >= 2:
        add("BT.TH.TT.QUAN_SAT_HON_TAP", _can_cu_nhom(dt, {"quan_sat"}), "Cả Chính Quan và Thất Sát cùng hiện rõ trên can/bản khí", diem=29.5)

    if ct_m["THIEN_AN"] >= 1 and ct_m["THUC_THAN"] >= 1 and lo["tai"] == 0:
        add("BT.TH.TT.KIEU_AN_DOAT_THUC", _can_cu_thap_than_cu_the(dt, {"Thiên Ấn", "Thực Thần"}), "Thiên Ấn đi cùng Thực Thần thiếu Tài đệm", diem=29.5)

    if nac_than >= 3 and ct_m["KIEP_TAI"] >= 1 and ct_m["THAT_SAT"] >= 1:
        add("BT.TH.TT.DUONG_NHAN_GIA_SAT", _can_cu_thap_than_cu_the(dt, {"Kiếp Tài", "Thất Sát"}), "Thân cường có Kiếp Tài phối Thất Sát", diem=31.0)

    if nh_m["thuc_thuong"] >= 2 and tong["tai"] == 0:
        add("BT.TH.TT.THUC_THUONG_VUONG_KHONG_TAI", _can_cu_nhom(dt, {"thuc_thuong"}), "Thực Thương vượng nhưng thiếu Tài dẫn rõ", diem=31.0, bat_buoc=True)

    # --- NHÓM C: 8 Tổ hợp Cung vị & Tố công ---
    co_phan_ngam = False
    co_thdx = False
    co_mo_kho = False
    cc_phan_ngam = ""
    cc_thdx = ""
    cc_mo_kho = ""
    ngay_chi_xung = ""
    ngay_chi_hop = ""
    nam_thang_xung = ""
    nam_thang_hop = ""

    for cap_lbl, det, cc_qh in qh_noi_bat:
        dl_low = det.lower()
        if "phản ngâm" in dl_low and not co_phan_ngam:
            co_phan_ngam = True
            cc_phan_ngam = cc_qh
        if "thiên hợp địa xung" in dl_low and not co_thdx:
            co_thdx = True
            cc_thdx = cc_qh
        if ("mở khố" in dl_low or ("thìn" in dl_low and "tuất" in dl_low and "xung" in dl_low) or ("sửu" in dl_low and "mùi" in dl_low and "xung" in dl_low)) and not co_mo_kho:
            co_mo_kho = True
            cc_mo_kho = cc_qh
        if "Ngày" in cap_lbl and "thiên can" not in dl_low:
            is_ke = cap_lbl in ("Tháng - Ngày", "Ngày - Giờ")
            if (any(w in dl_low for w in ("lục xung", "phản ngâm", "tự hình", "tam hình", "tương hình")) or (is_ke and any(w in dl_low for w in ("hại", "phá")))) and not ngay_chi_xung:
                ngay_chi_xung = cc_qh
            elif is_ke and any(w in dl_low for w in ("lục hợp", "bán tam hợp", "tam hợp")) and not ngay_chi_hop:
                ngay_chi_hop = cc_qh
        if cap_lbl == "Năm - Tháng" and "thiên can" not in dl_low:
            if any(w in dl_low for w in ("lục xung", "phản ngâm", "hình", "hại")) and not nam_thang_xung:
                nam_thang_xung = cc_qh
            elif any(w in dl_low for w in ("lục hợp", "bán tam hợp", "tam hợp")) and not nam_thang_hop:
                nam_thang_hop = cc_qh

    if co_phan_ngam:
        add("BT.TH.CV.PHAN_NGAM_TRU", cc_phan_ngam, "Có tương tác Phản ngâm giữa hai trụ trong nguyên cục", diem=32.0, bat_buoc=True)
    if co_thdx:
        add("BT.TH.CV.THIEN_HOP_DIA_XUNG", cc_thdx, "Có tương tác Thiên hợp Địa xung trong nguyên cục", diem=31.0, bat_buoc=True)
    if co_mo_kho:
        add("BT.TH.CV.XUNG_MO_KHO", cc_mo_kho, "Có thế tương xung tứ khố cần xét điều kiện mở khố", diem=31.5, bat_buoc=True)

    # Thông căn / Hư thấu
    tc_list = dt.get("thong_can") or []
    vo_can_chips: list[str] = []
    nc_so_goc = 0
    for idx_tc, item_tc in enumerate(tc_list):
        sg = int(item_tc.get("so_goc") or 0)
        if idx_tc == 2:
            nc_so_goc = sg
        elif sg == 0 and idx_tc < len(tu_tru):
            vo_can_chips.append(f"{tu_tru[idx_tc]['can']} {tu_tru[idx_tc]['ten'].lower()}")
    if vo_can_chips:
        add("BT.TH.CV.HU_THAU_VO_CAN", "; ".join(vo_can_chips[:3]), "Có thiên can lộ nhưng không có gốc ở địa chi", diem=28.0)
    if nc_so_goc >= 2 and nac_than >= 3:
        add("BT.TH.CV.THONG_CAN_VUNG", f"{nc['can']} ngày; {tu_tru[2]['chi']} ngày", f"Nhật chủ thông căn đắc địa trên nền thân cường ({nc_so_goc} gốc trong địa chi)", diem=28.5)

    da_giai_kv, chua_giai_kv = _dem_khong_vong_giai(dt)
    if da_giai_kv:
        kv_chips = "; ".join(f"{tu_tru[TRU_IDX_MAP[t][0]]['chi']} {TRU_IDX_MAP[t][1]}" for t in da_giai_kv[:2])
        add("BT.TH.CV.KHONG_VONG_DA_GIAI", kv_chips, f"Không Vong tại trụ {', '.join(da_giai_kv)} có quan hệ xung hoặc hợp tháo gỡ", diem=29.0)
    elif chua_giai_kv:
        kv_chips = "; ".join(f"{tu_tru[TRU_IDX_MAP[t][0]]['chi']} {TRU_IDX_MAP[t][1]}" for t in chua_giai_kv[:2])
        add("BT.TH.CV.KHONG_VONG_CHUA_GIAI", kv_chips, f"Không Vong tại trụ {', '.join(chua_giai_kv)} chưa có xung hợp giải trong cục", diem=28.5)

    ba_chu_list = [str(x) for x in (dt.get("to_hop_ba_chu") or [])]
    hop_hoi = [x for x in ba_chu_list if "tam hợp" in x.lower() or "tam hội" in x.lower()]
    if hop_hoi:
        add("BT.TH.CV.TAM_HOP_HOI_CUC", f"{hop_hoi[0]}; {cc_co_ban}", hop_hoi[0], diem=30.0)

    # --- NHÓM D: 6 Tổ hợp Lục thân & Phối ngẫu ---
    lt = dt.get("luc_than") or {}
    goi_y_ma = set(lt.get("goi_y_ma") or [])
    if ngay_chi_xung:
        add("BT.TH.LT.PHOI_NGAU_XUNG_CUNG", ngay_chi_xung, "Chi Ngày chịu tương tác xung hoặc hình hại trong nguyên cục", diem=31.5, bat_buoc=True)
    elif ngay_chi_hop:
        add("BT.TH.LT.PHOI_NGAU_HOP_CUNG", ngay_chi_hop, "Chi Ngày có quan hệ hợp thuận trong nguyên cục", diem=30.5, bat_buoc=True)

    if "HN-07" in goi_y_ma:
        add("BT.TH.LT.SAO_TRANH_HOP", f"{tu_tru[2]['chi']} ngày; {cc_co_ban} (HN-07)", "Sao phối ngẫu có dấu hiệu tranh hợp (HN-07)", diem=31.0, bat_buoc=True)
    if "HN-01" in goi_y_ma:
        add("BT.TH.LT.SAO_PHOI_NGAU_HON_TAP", f"{tu_tru[2]['chi']} ngày; {cc_co_ban} (HN-01)", "Sao phối ngẫu xuất hiện cả hai nhóm Chính và Thiên (HN-01)", diem=30.0)

    if nam_thang_xung:
        add("BT.TH.LT.NAM_THANG_XUNG_KHAC", nam_thang_xung, "Trụ Năm và Trụ Tháng có tương tác xung hoặc hình hại", diem=30.5, bat_buoc=True)
    elif nam_thang_hop:
        add("BT.TH.LT.NAM_THANG_HOA_THUAN", nam_thang_hop, "Trụ Năm và Trụ Tháng có tương tác hợp hòa thuận", diem=30.0, bat_buoc=True)

    # --- NHÓM E: Dịch Mã & Môi trường sống ---
    dm = dt.get("dich_ma") or {}
    dm_tb = list(dm.get("tu_binh") or [])
    if len(dm_tb) >= 2 or (len(dm_tb) == 1 and co_phan_ngam):
        dm_chips = "; ".join(f"{tu_tru[TRU_IDX_MAP[t][0]]['chi']} {TRU_IDX_MAP[t][1]}" for t in dm_tb[:2] if t in TRU_IDX_MAP) or cc_tu_tru
        add("BT.TH.TS.DICH_MA_KEP", dm_chips, f"Dịch Mã nổi bật tại trụ {', '.join(dm_tb)}", diem=31.0, bat_buoc=True)
    elif not dm_tb and not co_phan_ngam and not ngay_chi_xung:
        add("BT.TH.TS.TRAC_DIA_ON_DINH", cc_tu_tru, "Bốn trụ không Dịch Mã xung động và cung Ngày yên ổn", diem=28.0)

    return out


# =========================================================================
# 3. TỔNG HỢP TỔNG QUAN ĐỘNG (soY, coChe, chanDung, nc_dieu_hau)
# =========================================================================
def xay_tong_quan_dong(
    dt: dict[str, Any],
    kho: dict[str, dict[str, Any]],
    dh_info: dict[str, Any],
    th_specs: list[dict[str, Any]],
    ung_vien: list[dict[str, Any]],
    qh_noi_bat: list[tuple[str, str, str]],
) -> dict[str, Any]:
    nc = dt["nhat_chu"]
    nl = dt["nguyet_lenh"]
    nh = dt["ngu_hanh"]
    luc = nh["luc"]
    tu_tru = dt["tu_tru"]
    hanh_troi = str(nh.get("hanh_troi") or "")
    yeu_khuyet = list(nh.get("hanh_yeu_khuyet") or [])
    cc_co_ban = f"{nc['can']} ngày; {nl['chi']} tháng"
    cc_tu_tru = f"{tu_tru[0]['can']} năm; {tu_tru[1]['chi']} tháng; {tu_tru[2]['can']} ngày; {tu_tru[3]['can']} giờ"

    # Sắp xếp các tổ hợp động khớp theo điểm giảm dần (ưu tiên khác nhóm/chương)
    th_sorted = sorted(th_specs, key=lambda x: (-float(x["diem"]), x["id"]))

    # --- coChe (C1..C4) bám thẳng các tổ hợp động thật ---
    co_che: list[dict[str, Any]] = []
    seen_ch: set[int] = set()
    # C1 luôn là Điều Hậu đã đối chiếu 120/120
    dh_spec = th_sorted[0] if th_sorted else None
    if dh_spec and dh_spec["id"] in kho:
        it_dh = kho[dh_spec["id"]]
        co_che.append({
            "ma": "C1",
            "kyThuat": f"{dh_spec['can_cu']} · {dh_spec['dieu_kien']}",
            "doiThuong": str(it_dh.get("ly") or dh_info["tom_tat"]),
            "chuongChu": int(it_dh.get("chuong") or 1),
            "bieuHien": str(it_dh.get("viec_nen_lam") or "Giữ nhịp sinh hoạt hài hòa theo mùa sinh"),
        })
        seen_ch.add(int(it_dh.get("chuong") or 1))

    # C2..C4 lấy từ top tổ hợp động khác nhóm DH (ưu tiên chương khác nhau)
    non_dh = [s for s in th_sorted if not s["id"].startswith("BT.TH.DH.") and s["id"] in kho]
    picked_for_cc: list[dict[str, Any]] = []
    for pass_distinct in (True, False):
        for s in non_dh:
            if len(picked_for_cc) >= 3:
                break
            if s in picked_for_cc:
                continue
            ch_s = int(kho[s["id"]].get("chuong") or 1)
            if pass_distinct and ch_s in seen_ch:
                continue
            picked_for_cc.append(s)
            seen_ch.add(ch_s)

    for s in picked_for_cc:
        it = kho[s["id"]]
        co_che.append({
            "ma": f"C{len(co_che) + 1}",
            "kyThuat": f"{s['can_cu']} · {s['dieu_kien']}",
            "doiThuong": str(it.get("ly") or ""),
            "chuongChu": int(it.get("chuong") or 1),
            "bieuHien": str(it.get("viec_nen_lam") or ""),
        })

    # Dự phòng nếu lá số rất ít tổ hợp động (< 2 cơ chế)
    if len(co_che) < 2:
        co_che.append({
            "ma": f"C{len(co_che) + 1}",
            "kyThuat": f"{cc_tu_tru} · Ngũ hành trội {hanh_troi} ({round(float(luc.get(hanh_troi, 0)) * 100)}%)"
            + (f", mỏng {', '.join(yeu_khuyet)}" if yeu_khuyet else ""),
            "doiThuong": f"Tỷ trọng {hanh_troi} nổi trội tạo nét khí chất riêng và nhắc lưu ý nhịp nghỉ ngơi hằng ngày.",
            "chuongChu": 7,
            "bieuHien": "Điều chỉnh thói quen ăn ngủ vừa sức để giữ sức bền ổn định",
        })

    # --- chanDung (CD1..CD3) lấy từ tổ hợp động có net_rieng, bổ sung thẻ TT ---
    chan_dung: list[dict[str, Any]] = []
    seen_nets: set[str] = set()
    for s in th_sorted:
        if len(chan_dung) >= 3:
            break
        it = kho.get(s["id"]) or {}
        net = str(it.get("net_rieng") or "").strip()
        kp = str(it.get("khong_phai") or "").strip()
        if net and kp and net not in seen_nets:
            seen_nets.add(net)
            chan_dung.append({
                "ma": f"CD{len(chan_dung) + 1}",
                "net": net,
                "khongPhai": kp,
                "tu": s["can_cu"],
            })
    for uv in ung_vien:
        if len(chan_dung) >= 3:
            break
        if uv["id"].startswith("BT.TT.THE."):
            it = uv["item"]
            net = str(it.get("net_rieng") or (it.get("loi") or [""])[0].split(". ")[0]).strip()
            kp = str(it.get("khong_phai") or ngon_ngu.KHONG_PHAI_DU_PHONG.get(nc["hanh"], "người thiếu chính kiến riêng")).strip()
            if net and net not in seen_nets:
                seen_nets.add(net)
                chan_dung.append({
                    "ma": f"CD{len(chan_dung) + 1}",
                    "net": net,
                    "khongPhai": kp,
                    "tu": uv["can_cu"],
                })
    if not chan_dung:
        core_item = kho.get(dt["ma_nhom_loi"]) or {}
        cau_loi = re.split(r"(?<=[.!?])\s+", str((core_item.get("loi") or [""])[0]).strip())
        net_dp = cau_loi[1] if len(cau_loi) > 1 else f"{cau_loi[0]} {ngon_ngu.NET_HANH_DU_PHONG[nc['hanh']]}"
        chan_dung.append({
            "ma": "CD1",
            "net": net_dp,
            "khongPhai": ngon_ngu.KHONG_PHAI_DU_PHONG.get(nc["hanh"], "người thiếu chính kiến riêng"),
            "tu": cc_co_ban,
        })

    # --- soY (2 đoạn Tổng quan sắc nét, riêng biệt theo từng lá số, 0 ngoặc đơn) ---
    do_manh = ngon_ngu.GIONG_DO_MANH.get(str(nh.get("nac_than", 2)), ngon_ngu.GIONG_DO_MANH["2"])
    phan_yeu = (
        f"Hành {hanh_troi} chiếm tỷ trọng cao nhất, trong khi {', '.join(yeu_khuyet)} xuất hiện ít hơn."
        if yeu_khuyet
        else f"Hành {hanh_troi} nổi trội hơn đôi chút nhưng năm hành nhìn chung khá cân đối."
    )
    doan_1 = f"Nhật chủ {nc['can']} sinh vào mùa {nl['mua']}, tháng {nl['chi']}. {dh_info['tom_tat']} {do_manh} {phan_yeu}"

    ly_noi_bat: list[str] = []
    for s in picked_for_cc[:2]:
        ly_s = str((kho.get(s["id"]) or {}).get("ly") or "").strip()
        if ly_s and ly_s not in ly_noi_bat:
            ly_noi_bat.append(ly_s if ly_s.endswith(".") else ly_s + ".")
    if len(ly_noi_bat) < 2:
        tt_thang = (dt.get("thap_than_lo") or {}).get("thang") or ""
        cach_txt = (dt.get("cach_may_ung_vien") or {}).get("cach") or ""
        g_viec = ngon_ngu.GIONG_THAP_THAN.get(tt_thang) or ngon_ngu.GIONG_CACH.get(cach_txt) or ""
        if g_viec:
            ly_noi_bat.append(g_viec)
        qh_dau = qh_noi_bat[0][1].lower() if qh_noi_bat else ""
        nhom_qh = "it" if not qh_dau else ("xung" if "xung" in qh_dau else ("khac" if any(x in qh_dau for x in ("hình", "hại", "phá")) else "hop"))
        ly_noi_bat.append(ngon_ngu.GIONG_QUAN_HE[nhom_qh])
    doan_2 = " ".join(ly_noi_bat[:2])

    nc_dieu_hau = f"Tháng {nl['chi']}, mùa {nl['mua']} · {dh_info['id']}, {dh_info['nhan_ngan']}"

    return {
        "co_che": co_che,
        "chan_dung": chan_dung,
        "so_y": [doan_1, doan_2],
        "nc_dieu_hau": nc_dieu_hau,
    }


# =========================================================================
# 4. SIGNAL BAG ĐA CẠNH + POLARITY OVERRIDE + AGE GATE CHO CHƯƠNG 10
# =========================================================================
def _phan_loai_quan_he(qh_list: list[str], tu_tru: list[dict[str, Any]]) -> dict[str, Any]:
    """Bóc tách 100% cạnh quan hệ, KHÔNG drop multi-edge; sinh chip A5 sáng ô 100%."""
    tags: list[str] = []
    high_risk: list[str] = []
    supportive: list[str] = []
    a5_chips: list[str] = []

    for q in qh_list or []:
        qs = str(q).strip()
        if not qs:
            continue
        ql = qs.lower()
        if qs.startswith("Tam hợp") or qs.startswith("Tam hội") or qs.startswith("Đủ tam hình"):
            # Neo vào chi trụ nguyên cục đầu tiên xuất hiện trong chuỗi để chip sáng 100% trên bàn Tứ Trụ
            neo = f"{tu_tru[1]['chi']} tháng"
            for t in tu_tru:
                if t["chi"] in qs:
                    neo = f"{t['chi']} {t['ten'].lower()}"
                    break
            a5_chips.append(f"{neo} ({qs})")
            if "tam hình" in ql:
                tags.append("du_tam_hinh")
                high_risk.append(qs)
            elif "tam hội" in ql:
                tags.append("tam_hoi")
                high_risk.append(qs)
            else:
                tags.append("tam_hop")
                supportive.append(qs)
            continue

        target = qs.split(":", 1)[0].replace("với ", "").strip()
        detail = qs.split(":", 1)[1].strip() if ":" in qs else qs
        sub_edges = [s.strip() for s in detail.split(";") if s.strip()]
        kept: list[str] = []
        for s in sub_edges:
            sl = s.lower()
            s_clean = s.split("(")[0].strip()
            if "phản ngâm" in sl:
                tags.append("phan_ngam")
                high_risk.append(f"{target}: phản ngâm")
                kept.append("phản ngâm")
            elif "thiên hợp địa xung" in sl:
                tags.append("thien_hop_dia_xung")
                high_risk.append(f"{target}: thiên hợp địa xung")
                kept.append("thiên hợp địa xung")
            elif "phục ngâm" in sl:
                tags.append("phuc_ngam")
                high_risk.append(f"{target}: phục ngâm")
                kept.append("phục ngâm")
            elif "lục xung" in sl:
                tags.append("xung")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "mở khố" in sl:
                tags.append("mo_kho")
                kept.append("cần xét điều kiện mở khố")
            elif "thiên can" in sl and "xung" in sl:
                tags.append("can_xung")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "tự hình" in sl:
                tags.append("tu_hinh")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "hình" in sl:
                tags.append("hinh")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "phá" in sl:
                tags.append("pha")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "hại" in sl:
                tags.append("hai")
                high_risk.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "ngũ hợp" in sl:
                tags.append("can_hop")
                kept.append(s_clean)
            elif "lục hợp" in sl:
                tags.append("luc_hop")
                supportive.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "bán tam hợp" in sl:
                tags.append("ban_hop")
                supportive.append(f"{target}: {s_clean}")
                kept.append(s_clean)
            elif "củng hợp" in sl:
                tags.append("cung_hop")
                kept.append(s_clean)

        if kept:
            # Gắn neo trụ nguyên cục (<Chi/Can> <vị trí>) nếu chạm trụ Năm/Tháng/Ngày/Giờ
            m_tru = re.search(r"trụ\s+(Năm|Tháng|Ngày|Giờ)", target, re.IGNORECASE)
            if m_tru:
                ten_chuan = m_tru.group(1)[0].upper() + m_tru.group(1)[1:].lower()
                p_i, v_s = TRU_IDX_MAP[ten_chuan]
                is_only_can = all("thiên can" in k.lower() or "ngũ hợp" in k.lower() for k in kept)
                chu_neo = tu_tru[p_i]["can"] if is_only_can else tu_tru[p_i]["chi"]
                a5_chips.append(f"{chu_neo} {v_s} ({', '.join(kept)})")
            else:
                # Tương tác với Đại Vận -> neo thêm chi ngày để chip sáng ô
                a5_chips.append(f"{tu_tru[2]['chi']} ngày · {target} ({', '.join(kept)})")

    return {
        "tags": sorted(set(tags)),
        "high_risk": high_risk,
        "supportive": supportive,
        "a5_chips": list(dict.fromkeys(a5_chips)),
    }


def _tuoi_giua(tuoi_str: str) -> float:
    m = re.match(r"^(\d+)(?:\D+(\d+))?", str(tuoi_str or ""))
    if not m:
        return 30.0
    return (int(m.group(1)) + int(m.group(2))) / 2.0 if m.group(2) else float(m.group(1))


def xay_signal_bag_van(dt: dict[str, Any]) -> dict[str, Any]:
    """Xây Signal Bag Đại vận & Lưu niên kèm Polarity Override và Age Bucket."""
    tu_tru = dt["tu_tru"]
    kv = dt.get("khong_vong") or {}
    kv_ngay_chis = list((kv.get("theo_ngay") or [None, [], []])[1] or [])
    kv_ngay_roi = list((kv.get("theo_ngay") or [None, [], []])[2] or [])
    kv_nam_chis = list((kv.get("theo_nam") or [None, [], []])[1] or [])
    kv_nam_roi = list((kv.get("theo_nam") or [None, [], []])[2] or [])

    dv_diem_map = dt.get("dai_van_diem") or {}
    ln_may_map = dt.get("luu_nien_may") or {}

    dv_bags: list[dict[str, Any]] = []
    for d in dt.get("ds_dai_van") or []:
        cc = str(d.get("can_chi") or "")
        parts = cc.split()
        z_dv = parts[1] if len(parts) >= 2 else ""
        dm = dv_diem_map.get(cc) or {}
        pu = int(dm.get("phu_uc") or 0)
        bang_scores = {str(k): int(v) for k, v in (dm.get("bang") or {}).items()}
        rel = _phan_loai_quan_he(d.get("quan_he_voi_nguyen_cuc") or [], tu_tru)

        kv_hit: list[str] = []
        if z_dv in kv_ngay_chis and kv_ngay_roi:
            kv_hit.append("trùng Không Vong trụ ngày")
        if z_dv in kv_nam_chis and kv_nam_roi:
            kv_hit.append("trùng Không Vong trụ năm")

        tags = rel["tags"]
        all_neg = (pu <= -1) and bool(bang_scores) and all(v <= -1 for v in bang_scores.values())
        all_neg_strong = (pu <= -2) and bool(bang_scores) and any(v <= -2 for v in bang_scores.values())
        all_pos = (pu >= 1) and bool(bang_scores) and all(v >= 1 for v in bang_scores.values())
        has_severe = (
            any(t in tags for t in ("phan_ngam", "thien_hop_dia_xung", "xung", "du_tam_hinh", "tam_hoi"))
            or ("hinh" in tags and "pha" in tags)
        )

        if (all_neg and has_severe) or all_neg_strong:
            polarity = "NGHICH_BIEN_DONG_MANH"
        elif all_neg or pu <= -2:
            polarity = "NGHICH_AP_LUC"
        elif all_pos and pu >= 2 and has_severe:
            polarity = "HAI_MAT_CAN_THU_XEP"
        elif has_severe:
            polarity = "HAI_MAT_BIEN_DONG"
        elif all_pos and not rel["high_risk"]:
            polarity = "THUAN_ON_DINH"
        elif rel["high_risk"] or (bang_scores and len({v > 0 for v in bang_scores.values()}) > 1):
            polarity = "HAI_MAT_CAN_THU_XEP"
        else:
            polarity = "TRUNG_TINH"

        tg = _tuoi_giua(str(d.get("tuoi") or ""))
        nhom_tuoi = "tre" if tg < 22 else ("cao_tuoi" if tg >= 60 else "trung_nien")

        dv_bags.append({
            "thu_tu": int(d.get("thu_tu") or 0),
            "can_chi": cc,
            "tuoi": str(d.get("tuoi") or ""),
            "tu": str(d.get("tu") or ""),
            "den": str(d.get("den") or ""),
            "thap_than_can": str(d.get("thap_than_can") or "Tỷ Kiên"),
            "nhom_tuoi": nhom_tuoi,
            "phu_uc": pu,
            "bang_scores": bang_scores,
            "rel": rel,
            "kv_hit": kv_hit,
            "polarity": polarity,
        })

    ln_bags: list[dict[str, Any]] = []
    for y in dt.get("ds_luu_nien") or []:
        nam = int(y["nam"])
        cc = str(y.get("can_chi") or "")
        age = int(y.get("tuoi_duong_lich") or 30)
        nhom_tuoi = "tre" if age < 25 else ("cao_tuoi" if age >= 60 else "trung_nien")
        raw_qhs: list[str] = []
        for blk in y.get("theo_dai_van") or []:
            raw_qhs.extend(str(q) for q in (blk.get("quan_he") or []))
        rel = _phan_loai_quan_he(raw_qhs, tu_tru)
        ghi_chu = [str(g) for g in (y.get("ghi_chu") or [])]
        giao_van = [str(g) for g in (y.get("giao_van_trong_nam") or [])]
        ym = ln_may_map.get(str(nam)) or {}

        tags = rel["tags"]
        if (
            any(t in tags for t in ("phan_ngam", "thien_hop_dia_xung", "tam_hoi", "du_tam_hinh"))
            or ("hinh" in tags and "pha" in tags)
            or len(rel["high_risk"]) >= 3
        ):
            polarity = "BIEN_DONG_MANH_CAN_PHONG_BI"
        elif any(t in tags for t in ("xung", "can_xung", "tu_hinh", "hinh", "hai", "pha")):
            polarity = "HAI_MAT_CO_AP_LUC"
        else:
            polarity = "TUONG_DOI_ON_DINH"

        co_dich_ma = any("dịch mã" in g.lower() for g in ghi_chu)
        co_khong_vong = any("không vong" in g.lower() for g in ghi_chu)
        co_mo_kho = "mo_kho" in tags

        # Auto A5 chip giữ 100% cạnh quan hệ & sáng 100% trên bàn Tứ Trụ
        chip_parts = [f"lưu niên {cc} ({nam})", f"{tu_tru[2]['can']} ngày", f"{tu_tru[2]['chi']} ngày"]
        chip_parts.extend(rel["a5_chips"][:4])
        if co_dich_ma:
            chip_parts.append(f"{tu_tru[0]['chi']} năm (Dịch Mã)")
        if co_khong_vong:
            chip_parts.append(f"{tu_tru[2]['chi']} ngày (trùng Không Vong)")
        can_cu_ln = "; ".join(list(dict.fromkeys(chip_parts)))

        ln_bags.append({
            "nam": nam,
            "can_chi": cc,
            "tuoi": age,
            "nhom_tuoi": nhom_tuoi,
            "thap_than_can": str(y.get("thap_than_can") or "Tỷ Kiên"),
            "rel": rel,
            "ghi_chu": ghi_chu,
            "giao_van": giao_van,
            "cham_sao": list(ym.get("cham_sao") or []),
            "cham_cung": list(ym.get("cham_cung") or []),
            "co_dich_ma": co_dich_ma,
            "co_khong_vong": co_khong_vong,
            "co_mo_kho": co_mo_kho,
            "polarity": polarity,
            "can_cu": can_cu_ln,
            "luu_nguyet": y.get("luu_nguyet") or [],
        })

    return {"dai_van": dv_bags, "luu_nien": ln_bags}


def _id_dai_van_kho(slug: str, nhom_tuoi: str, kho: dict[str, Any]) -> str:
    duoi = ".TRE" if nhom_tuoi == "tre" else (".CAO" if nhom_tuoi == "cao_tuoi" else "")
    mid = f"BT.VAN.DV.{slug}{duoi}"
    return mid if mid in kho else f"BT.VAN.DV.TY_KIEN{duoi}"


def viet_chuong_10_dong(
    dt: dict[str, Any],
    kho: dict[str, dict[str, Any]],
    bam_id: str,
    canh_10: str,
    khong_du_10: list[str],
    ten_chuong_10: str,
) -> dict[str, Any]:
    """Sinh toàn bộ Chương 10 (k_c10, hang_dv, con_tung_nam, nam_van_list, chuong_phieu_10, chuong_bai_10)."""
    nc = dt["nhat_chu"]
    nl = dt["nguyet_lenh"]
    bag = xay_signal_bag_van(dt)
    dv_bags = bag["dai_van"]
    ln_bags = bag["luu_nien"]
    dv_hien = dt.get("dai_van_hien_tai") or {}

    dem_4gram_10: Counter[tuple[str, str, str, str]] = Counter()
    k_c10: list[dict[str, Any]] = []
    dem_k = 0

    # Tìm bag của đại vận hiện tại
    dv_cc = str(dv_hien.get("can_chi") or (dv_bags[0]["can_chi"] if dv_bags else ""))
    dv_bag_hien = next((b for b in dv_bags if b["can_chi"] == dv_cc), dv_bags[0] if dv_bags else None)
    dv_tuoi = dv_bag_hien["tuoi"] if dv_bag_hien else str(dv_hien.get("tuoi") or "")
    dv_tt = dv_bag_hien["thap_than_can"] if dv_bag_hien else str(dv_hien.get("thap_than_can") or "Tỷ Kiên")
    dv_nt = dv_bag_hien["nhom_tuoi"] if dv_bag_hien else dt.get("nhom_tuoi", "trung_nien")
    dv_pol = dv_bag_hien["polarity"] if dv_bag_hien else "TRUNG_TINH"

    dv_item_id = _id_dai_van_kho(TT_SLUG.get(dv_tt, "TY_KIEN"), dv_nt, kho)
    dv_item = kho.get(dv_item_id) or kho["BT.VAN.DV.TY_KIEN"]

    def _bank_dv_pol(nhom_tuoi: str, polarity: str) -> list[str]:
        if nhom_tuoi == "tre":
            return ngon_ngu.DV_POLARITY_BANKS_TRE[polarity]
        if nhom_tuoi == "cao_tuoi":
            return ngon_ngu.DV_POLARITY_BANKS_CAO[polarity]
        return ngon_ngu.DV_POLARITY_BANKS[polarity]

    # 1. Đoạn mở Tổng quan vận trình gắn đúng cực tính & độ tuổi Đại vận hiện tại
    dem_k += 1
    mk_mo = f"K10.{dem_k}"
    mo_pol = _chon_khac_mo_dau(_bank_dv_pol(dv_nt, dv_pol), f"{bam_id}|mo-dv-pol", dem_4gram_10)
    dv_loi_goc = _chon_khac_mo_dau([str(x) for x in (dv_item.get("loi") or [])], f"{bam_id}|mo-dv-goc", dem_4gram_10, _mo_dau_2_tu(mo_pol))
    mo_10_text = f"Ở khoảng {dv_tuoi} tuổi, {mo_pol[0].lower() + mo_pol[1:]} {dv_loi_goc}"
    _gan_4gram(dem_4gram_10, mo_10_text)

    can_cu_dv_hien = [f"đại vận {dv_cc}", f"{nc['can']} ngày", f"{nl['chi']} tháng"]
    if dv_bag_hien:
        can_cu_dv_hien.extend(dv_bag_hien["rel"]["a5_chips"][:3])
    k_c10.append({
        "ma": mk_mo,
        "chuong": 10,
        "muc": "Tổng quan nhịp chuyển vận",
        "loi": mo_10_text,
        "canCu": "; ".join(list(dict.fromkeys(can_cu_dv_hien))),
        "canh": canh_10,
        "dieuKien": f"Đại vận hiện tại {dv_cc} mang thiên can {dv_tt}",
        "truong": {"y_luan_id": dv_item_id, "nguon": "; ".join(dv_item.get("nguon_can_cu") or []), "soat": "dat"},
        "viecNenLam": str(dv_item.get("viec_nen_lam") or ""),
        "ly": str(dv_item.get("ly") or ""),
        "doChac": "xu hướng",
    })

    # 2. Bảng 10 Đại vận: Polarity Override + Age Gate (trẻ/trung/cao) + chống lặp câu & lặp 2 từ đầu liên tiếp
    hang_dv: list[list[str]] = []
    prev_dv_opener = ""
    used_dv_sents: set[str] = set()
    for idx_dv, b in enumerate(dv_bags):
        slug_row = TT_SLUG.get(b["thap_than_can"], "TY_KIEN")
        row_id = _id_dai_van_kho(slug_row, b["nhom_tuoi"], kho)
        item_row = kho[row_id]
        pool_pol_row = _bank_dv_pol(b["nhom_tuoi"], b["polarity"])
        fresh_pol = [p for p in pool_pol_row if p.strip() not in used_dv_sents] or pool_pol_row

        # Nếu polarity nặng/biến động -> mở đầu từ bank polarity đúng độ tuổi (khóa không tô hồng!)
        if b["polarity"] in ("NGHICH_BIEN_DONG_MANH", "NGHICH_AP_LUC", "HAI_MAT_BIEN_DONG"):
            cau_chinh = _chon_khac_mo_dau(
                fresh_pol,
                f"{bam_id}|dv-pol|{idx_dv}|{b['can_chi']}",
                dem_4gram_10,
                prev_dv_opener,
            )
            used_dv_sents.add(cau_chinh)
            _gan_4gram(dem_4gram_10, cau_chinh)
            if b["nhom_tuoi"] == "cao_tuoi":
                pool_cao = [p for p in ngon_ngu.DV_CAO_TUOI_SUFFIX if p.strip() not in used_dv_sents] or ngon_ngu.DV_CAO_TUOI_SUFFIX
                cau_phu = _chon_khac_mo_dau(pool_cao, f"{bam_id}|dv-cao|{idx_dv}", dem_4gram_10)
            elif b["nhom_tuoi"] == "tre":
                pool_tre = [p for p in ngon_ngu.NHAC_QUAN_HE_DAI_VAN_TRE["xung"] if p.strip() not in used_dv_sents] or ngon_ngu.NHAC_QUAN_HE_DAI_VAN_TRE["xung"]
                cau_phu = _chon_khac_mo_dau(pool_tre, f"{bam_id}|dv-tre|{idx_dv}", dem_4gram_10)
            else:
                picked_sub = _chon_khac_mo_dau([str(x) for x in (item_row.get("loi") or [])], f"{bam_id}|dv-sub|{idx_dv}", dem_4gram_10)
                sents_sub = [s.strip() for s in re.split(r"(?<=[.!?])\s+", picked_sub.strip()) if s.strip()]
                # Khi đại vận nghịch (cả NGHICH_BIEN_DONG_MANH và NGHICH_AP_LUC), ưu tiên câu nhắc thận trọng ở cuối thay vì câu mở sáng màu
                if b["polarity"] in ("NGHICH_BIEN_DONG_MANH", "NGHICH_AP_LUC") and len(sents_sub) >= 2:
                    cau_phu = sents_sub[-1]
                else:
                    cau_phu = sents_sub[0] if sents_sub else ""
            if cau_phu in used_dv_sents or any(dem_4gram_10[g] >= 2 for g in _trich_4gram(cau_phu)):
                cau_phu = ""
            else:
                used_dv_sents.add(cau_phu)
                _gan_4gram(dem_4gram_10, cau_phu)
            body_dv = f"{cau_chinh} {cau_phu}".strip()
        else:
            # Ưu tiên lời Thập Thần theo độ tuổi, nhưng nếu đã dùng hoặc trùng 2 từ đầu với dòng trước thì lấy từ bank polarity đúng độ tuổi!
            cac_pa_row = [str(x) for x in (item_row.get("loi") or [])]
            fresh_row = [p for p in cac_pa_row if p.strip() not in used_dv_sents]
            cand_row = _chon_khac_mo_dau(fresh_row or cac_pa_row, f"{bam_id}|{row_id}|{idx_dv}", dem_4gram_10, prev_dv_opener)
            if (cand_row in used_dv_sents) or (prev_dv_opener and _mo_dau_2_tu(cand_row) == prev_dv_opener):
                cau_chinh = _chon_khac_mo_dau(
                    fresh_pol,
                    f"{bam_id}|dv-alt|{idx_dv}",
                    dem_4gram_10,
                    prev_dv_opener,
                )
            else:
                cau_chinh = cand_row
            used_dv_sents.add(cau_chinh)
            _gan_4gram(dem_4gram_10, cau_chinh)

            cau_phu = ""
            if b["nhom_tuoi"] == "cao_tuoi":
                pool_cao = [p for p in ngon_ngu.DV_CAO_TUOI_SUFFIX if p.strip() not in used_dv_sents] or ngon_ngu.DV_CAO_TUOI_SUFFIX
                cand_cao = _chon_khac_mo_dau(pool_cao, f"{bam_id}|dv-cao|{idx_dv}", dem_4gram_10)
                if cand_cao not in used_dv_sents and not any(dem_4gram_10[g] >= 2 for g in _trich_4gram(cand_cao)):
                    cau_phu = cand_cao
            elif b["rel"]["tags"]:
                tags_dv = b["rel"]["tags"]
                nhom_qh = "xung" if any(t in tags_dv for t in ("xung", "phan_ngam", "thien_hop_dia_xung")) else (
                    "khac" if any(t in tags_dv for t in ("hình", "hinh", "hai", "pha", "tu_hinh", "du_tam_hinh")) else "hop"
                )
                raw_pool_qh = ngon_ngu.NHAC_QUAN_HE_DAI_VAN_TRE[nhom_qh] if b["nhom_tuoi"] == "tre" else ngon_ngu.NHAC_QUAN_HE_DAI_VAN[nhom_qh]
                pool_qh = [p for p in raw_pool_qh if p.strip() not in used_dv_sents] or raw_pool_qh
                cand_qh = _chon_khac_mo_dau(pool_qh, f"{bam_id}|dv-qh|{idx_dv}", dem_4gram_10)
                if cand_qh not in used_dv_sents and not any(dem_4gram_10[g] >= 2 for g in _trich_4gram(cand_qh)):
                    cau_phu = cand_qh
            if cau_phu:
                used_dv_sents.add(cau_phu)
                _gan_4gram(dem_4gram_10, cau_phu)
            body_dv = f"{cau_chinh} {cau_phu}".strip()

        prev_dv_opener = _mo_dau_2_tu(body_dv)
        hang_dv.append([
            b["can_chi"],
            f"{b['tuoi']} tuổi",
            f"{b['tu']} - {b['den']}",
            f"{b['thap_than_can']}: {body_dv}",
        ])

    # 3. Điểm nhấn từng năm (6 năm): Polarity Override + Age Gate + Dịch Mã/Không Vong/Mở khố + Auto A5 Chips
    con_tung_nam: list[dict[str, Any]] = []
    nam_van_list: list[dict[str, Any]] = []
    prev_ln_opener = ""

    for idx_ln, b in enumerate(ln_bags):
        nam_so = b["nam"]
        cc_ln = b["can_chi"]
        tt_ln = b["thap_than_can"]
        ln_id = f"BT.VAN.LN.{TT_SLUG.get(tt_ln, 'TY_KIEN')}"
        ln_item = kho.get(ln_id) or kho["BT.VAN.LN.TY_KIEN"]

        # Chọn kho chủ đề đúng độ tuổi
        if b["nhom_tuoi"] == "cao_tuoi":
            pool_chu_de = ngon_ngu.LN_TT_CAO_TUOI.get(tt_ln) or ngon_ngu.LN_TT_CAO_TUOI["Tỷ Kiên"]
        elif b["nhom_tuoi"] == "tre":
            pool_chu_de = ngon_ngu.LN_TT_TRE.get(tt_ln) or ngon_ngu.LN_TT_TRE["Tỷ Kiên"]
        else:
            pool_chu_de = [str(s) for s in (ln_item.get("loi") or []) if str(s).strip()]

        def _pool_ln_pol(nt_ln: str, pol_ln: str) -> list[str]:
            if nt_ln == "tre":
                return ngon_ngu.LN_POLARITY_NOTES_TRE[pol_ln]
            if nt_ln == "cao_tuoi":
                return ngon_ngu.LN_POLARITY_NOTES_CAO[pol_ln]
            return ngon_ngu.LN_POLARITY_NOTES[pol_ln]

        pol_pool_ln = _pool_ln_pol(b["nhom_tuoi"], b["polarity"])

        # Khi năm biến động mạnh -> mở thẳng bằng cảnh báo cực tính đúng độ tuổi & lọc bỏ câu chủ đề quá thư giãn gây đá sắc thái
        if b["polarity"] == "BIEN_DONG_MANH_CAN_PHONG_BI":
            cau_1 = _chon_khac_mo_dau(
                pol_pool_ln,
                f"{bam_id}|ln-pol|{nam_so}",
                dem_4gram_10,
                prev_ln_opener,
            )
            _gan_4gram(dem_4gram_10, cau_1)
            pool_an_toan = [p for p in pool_chu_de if not re.search(r"thoải mái|thư thái|nhẹ nhàng", p, re.IGNORECASE)]
            cau_2 = _chon_khac_mo_dau(pool_an_toan, f"{bam_id}|ln-tt|{nam_so}", dem_4gram_10, _mo_dau_2_tu(cau_1)) if pool_an_toan else ""
            if cau_2 and any(dem_4gram_10[g] >= 2 for g in _trich_4gram(cau_2)):
                cau_2 = ""
            elif cau_2:
                _gan_4gram(dem_4gram_10, cau_2)
        else:
            pool_loc_tt = (
                [p for p in pool_chu_de if not re.search(r"thư thái hơn|thoải mái", p, re.IGNORECASE)]
                if b["polarity"] == "HAI_MAT_CO_AP_LUC"
                else pool_chu_de
            ) or pool_chu_de
            cau_1 = _chon_khac_mo_dau(pool_loc_tt, f"{bam_id}|ln-tt|{nam_so}", dem_4gram_10, prev_ln_opener)
            if prev_ln_opener and _mo_dau_2_tu(cau_1) == prev_ln_opener:
                cau_1 = _chon_khac_mo_dau(
                    pol_pool_ln,
                    f"{bam_id}|ln-alt|{nam_so}",
                    dem_4gram_10,
                    prev_ln_opener,
                )
            _gan_4gram(dem_4gram_10, cau_1)
            cau_2 = _chon_khac_mo_dau(
                pol_pool_ln,
                f"{bam_id}|ln-pol|{nam_so}",
                dem_4gram_10,
                _mo_dau_2_tu(cau_1),
            )
            if any(dem_4gram_10[g] >= 2 for g in _trich_4gram(cau_2)):
                cau_2 = ""
            else:
                _gan_4gram(dem_4gram_10, cau_2)

        extras: list[str] = []
        if b["giao_van"]:
            gv_clean = re.sub(r"[()]", "", b["giao_van"][0]).strip()
            extras.append(f"Trong năm có mốc chuyển sang đại vận mới vào {gv_clean}.")
        if b["co_dich_ma"]:
            dm_txt = _chon_khac_mo_dau(ngon_ngu.LN_DICH_MA_NOTES, f"{bam_id}|ln-dm|{nam_so}", dem_4gram_10)
            if not any(dem_4gram_10[g] >= 2 for g in _trich_4gram(dm_txt)):
                _gan_4gram(dem_4gram_10, dm_txt)
                extras.append(dm_txt)
        elif b["co_mo_kho"]:
            mk_pool = (
                ngon_ngu.LN_MO_KHO_NOTES_TRE
                if b["nhom_tuoi"] == "tre"
                else (ngon_ngu.LN_MO_KHO_NOTES_CAO if b["nhom_tuoi"] == "cao_tuoi" else ngon_ngu.LN_MO_KHO_NOTES)
            )
            mk_txt = _chon_khac_mo_dau(mk_pool, f"{bam_id}|ln-mk|{nam_so}", dem_4gram_10)
            if not any(dem_4gram_10[g] >= 2 for g in _trich_4gram(mk_txt)):
                _gan_4gram(dem_4gram_10, mk_txt)
                extras.append(mk_txt)
        elif b["co_khong_vong"]:
            kv_txt = _chon_khac_mo_dau(ngon_ngu.LN_KHONG_VONG_NOTES, f"{bam_id}|ln-kv|{nam_so}", dem_4gram_10)
            if not any(dem_4gram_10[g] >= 2 for g in _trich_4gram(kv_txt)):
                _gan_4gram(dem_4gram_10, kv_txt)
                extras.append(kv_txt)

        parts_ln = [p for p in [cau_1, cau_2] + extras if p]
        doan_nam = " ".join(parts_ln)
        prev_ln_opener = _mo_dau_2_tu(doan_nam)

        dem_k += 1
        mk_ln = f"K10.{dem_k}"
        dieu_kien_ln = f"Lưu niên {nam_so} ({cc_ln}, {b['tuoi']} tuổi) mang thiên can {tt_ln}"
        viec_ln = (
            "Giữ nếp ăn ngủ điều độ, bảo vệ tài sản an toàn và chia sẻ việc lớn cùng người thân."
            if b["nhom_tuoi"] == "cao_tuoi"
            else (
                "Tập trung rèn kỹ năng nền tảng, quản lý thời gian học tập và giữ kỷ luật chi tiêu cá nhân."
                if b["nhom_tuoi"] == "tre"
                else str(ln_item.get("viec_nen_lam") or "")
            )
        )
        ly_ln = str(cau_1.split(".")[0].strip() + ".") if b["nhom_tuoi"] in ("cao_tuoi", "tre") else str(ln_item.get("ly") or cau_1)

        k_c10.append({
            "ma": mk_ln,
            "chuong": 10,
            "muc": "Điểm nhấn từng năm",
            "loi": doan_nam,
            "canCu": b["can_cu"],
            "canh": canh_10,
            "dieuKien": dieu_kien_ln,
            "truong": {"y_luan_id": ln_id, "nguon": "; ".join(ln_item.get("nguon_can_cu") or []), "soat": "dat"},
            "moc": str(nam_so),
            "viecNenLam": viec_ln,
            "ly": ly_ln,
            "doChac": "xu hướng",
        })
        con_tung_nam.append({
            "ten": f"Năm {nam_so} ({cc_ln})",
            "khoi": [{"kieu": "doan", "text": doan_nam, "maK": [mk_ln]}],
            "con": [],
        })

        # Rút 2-3 mốc lưu nguyệt nổi bật cho NamVan
        cua_so_ln: list[dict[str, str]] = []
        for lm in b["luu_nguyet"]:
            qh_lm = lm.get("quan_he") or []
            ghi_lm = lm.get("ghi_chu") or []
            if qh_lm or ghi_lm:
                y_cs = f"Tháng {lm['thang']} ({lm['tiet']}, {lm['can_chi']} - {lm['thap_than_can']})"
                if qh_lm:
                    y_cs += f": {qh_lm[0].split(';')[0]}"
                cua_so_ln.append({
                    "tu": str(lm.get("tu") or "")[:5],
                    "den": str(lm.get("den") or "")[:5],
                    "y": y_cs,
                })
            if len(cua_so_ln) >= 3:
                break
        if not cua_so_ln and b["luu_nguyet"]:
            lm0 = b["luu_nguyet"][0]
            cua_so_ln.append({
                "tu": str(lm0.get("tu") or "")[:5],
                "den": str(lm0.get("den") or "")[:5],
                "y": f"Tháng {lm0['thang']} ({lm0['tiet']}, {lm0['can_chi']} - {lm0['thap_than_can']})",
            })

        nam_van_list.append({
            "nam": nam_so,
            "chuDe": f"{cc_ln} ({tt_ln}): {ly_ln}",
            "cuaSo": cua_so_ln,
            "viecNenLam": viec_ln,
        })

    # 4. Tổng kết Chương 10
    dem_k += 1
    mk_tk = f"K10.{dem_k}"
    tk_text = [
        "Mỗi giai đoạn tuổi đặt ra những mối quan tâm khác nhau. Hãy đọc các năm trong hoàn cảnh sống thực tế của mình, tránh quyết định việc lớn chỉ từ vài dòng nhận định nhanh.",
        "Những mốc nêu ở đây giúp bạn nhìn trước nhịp chuyển của từng năm để chủ động chuẩn bị. Khi đưa ra lựa chọn, hoàn cảnh gia đình và ưu tiên thực tế của bạn vẫn là điều quan trọng nhất.",
        "Không có lời khuyên chung nào phù hợp với mọi lứa tuổi. Đối chiếu từng năm với những gì bạn đang trải qua sẽ giúp nhận ra đâu là việc cần giữ chắc và đâu là lúc cần chậm lại.",
    ][stable_index(f"{bam_id}|tong-ket", 3)]
    k_c10.append({
        "ma": mk_tk,
        "chuong": 10,
        "muc": "Tổng kết",
        "loi": tk_text,
        "canCu": f"đại vận {dv_cc}; {nc['can']} ngày; {nl['chi']} tháng",
        "canh": canh_10,
        "dieuKien": f"Tổng hợp nhịp lưu niên trên nền đại vận {dv_cc}",
        "truong": {"y_luan_id": dv_item_id, "nguon": "; ".join(dv_item.get("nguon_can_cu") or []), "soat": "dat"},
        "doChac": "xu hướng",
    })

    chuong_phieu_10 = {
        "so": 10,
        "k": k_c10,
        "khongDu": list(khong_du_10),
    }
    chuong_bai_10 = {
        "so": 10,
        "ten": ten_chuong_10,
        "khoi": [],
        "muc": [
            {
                "ten": "Tổng quan nhịp chuyển vận",
                "khoi": [{"kieu": "doan", "text": mo_10_text, "maK": [mk_mo]}],
                "con": [],
            },
            {
                "ten": "Bảng đại vận",
                "khoi": [
                    {
                        "kieu": "bang",
                        "dau": ["Đại vận", "Tuổi", "Thời gian", "Ý chính"],
                        "hang": hang_dv,
                    }
                ],
                "con": [],
            },
            {
                "ten": "Điểm nhấn từng năm",
                "khoi": [],
                "con": con_tung_nam,
            },
            {
                "ten": "Tổng kết",
                "khoi": [{"kieu": "doan", "text": tk_text, "maK": [mk_tk]}],
                "con": [],
            },
        ],
    }

    return {
        "dv_cc": dv_cc,
        "dv_tuoi": dv_tuoi,
        "chuong_phieu_10": chuong_phieu_10,
        "chuong_bai_10": chuong_bai_10,
        "nam_van_list": nam_van_list,
    }
