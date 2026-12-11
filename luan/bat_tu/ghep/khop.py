#!/usr/bin/env python3
"""Tầng khớp (1 & 2) cho Bát Tự nền: nạp 7 kho YAML và khớp toàn bộ đặc trưng lá số."""
from __future__ import annotations

from ngon_ngu import (GIONG_DO_MANH, GIONG_THAP_THAN, GIONG_CACH, SAN_PHAM_THAP_THAN,
                      KHONG_PHAI_DU_PHONG, NET_HANH_DU_PHONG, CACH_LAM_THAP_THAN, MOI_TRUONG_THEO_NHOM)
import re
import importlib.util
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
LOI_DIR = REPO_ROOT / "luan" / "bat_tu" / "loi"

YAML_FILES = [
    "nhat_chu_nguyet_lenh.yaml",
    "do_manh.yaml",
    "thap_than.yaml",
    "quan_he.yaml",
    "luc_than.yaml",
    "than_sat.yaml",
    "van_trinh.yaml",
]

THE_BI_LOAI = {"TY-01", "TY-02", "TY-03", "TY-04", "TY-09"}

TT_SLUG = {
    "Tỷ Kiên": "TY_KIEN",
    "Kiếp Tài": "KIEP_TAI",
    "Thực Thần": "THUC_THAN",
    "Thương Quan": "THUONG_QUAN",
    "Thiên Tài": "THIEN_TAI",
    "Chính Tài": "CHINH_TAI",
    "Thất Sát": "THAT_SAT",
    "Chính Quan": "CHINH_QUAN",
    "Thiên Ấn": "THIEN_AN",
    "Chính Ấn": "CHINH_AN",
}

HANH_SLUG = {
    "Mộc": "MOC",
    "Hỏa": "HOA",
    "Thổ": "THO",
    "Kim": "KIM",
    "Thủy": "THUY",
}

CAP_TRU_MAP = {
    "Năm - Tháng": "NAM_THANG",
    "Năm - Ngày": "NAM_NGAY",
    "Năm - Giờ": "NAM_GIO",
    "Tháng - Ngày": "THANG_NGAY",
    "Tháng - Giờ": "THANG_GIO",
    "Ngày - Giờ": "NGAY_GIO",
}

CAP_TRU_PILLARS = {
    "NAM_THANG": (0, 1, "năm", "tháng"),
    "NAM_NGAY": (0, 2, "năm", "ngày"),
    "NAM_GIO": (0, 3, "năm", "giờ"),
    "THANG_NGAY": (1, 2, "tháng", "ngày"),
    "THANG_GIO": (1, 3, "tháng", "giờ"),
    "NGAY_GIO": (2, 3, "ngày", "giờ"),
}

SAO_VI_TRI_TRU = {"năm": 0, "tháng": 1, "ngày": 2, "giờ": 3}

CANH_THEO_CHUONG = {
    1: "Nếp suy nghĩ và nhịp sống hằng ngày",
    2: "Gia đình, cha mẹ và anh chị em",
    3: "Công việc và cách tạo giá trị",
    4: "Tiền bạc và tích lũy",
    5: "Tình cảm và đời sống gia đình riêng",
    6: "Con cái và chặng tuổi về sau",
    7: "Sức khỏe và nhịp sinh hoạt",
    8: "Chỗ ở, di chuyển và môi trường sống",
    9: "Giấy tờ, cam kết và trách nhiệm",
    10: "Nhịp chuyển qua các đại vận và từng năm",
}

NHOM_SAO_CHUC_MANG = {
    "Tỷ Kiên": "ty_kiep",
    "Kiếp Tài": "ty_kiep",
    "Thực Thần": "thuc_thuong",
    "Thương Quan": "thuc_thuong",
    "Thiên Tài": "tai",
    "Chính Tài": "tai",
    "Thất Sát": "quan_sat",
    "Chính Quan": "quan_sat",
    "Thiên Ấn": "an",
    "Chính Ấn": "an",
}

TEN_HANH_CO_QUAN = {
    "Mộc": "Gan mật, hệ gân cơ vùng vai gáy và thị lực",
    "Hỏa": "Tim mạch, tuần hoàn, huyết áp và nhịp ngủ nghỉ",
    "Thổ": "Dạ dày, lá lách, hệ tiêu hóa và nhịp ăn uống",
    "Kim": "Hô hấp, mũi họng, phế quản và bề mặt da",
    "Thủy": "Thận, tiết niệu, xương khớp vùng lưng và sức bền",
}

TEN_HANH_THOI_QUEN = {
    "Mộc": "Vận động giãn cơ nhẹ, đi bộ dưới cây xanh và giữ giờ ngủ ổn định",
    "Hỏa": "Giữ nhịp thở đều, tránh thức khuya kéo dài và hạn chế chất kích thích",
    "Thổ": "Ăn đúng bữa, nhai chậm, ưu tiên đồ ấm dễ tiêu và giữ bụng ấm",
    "Kim": "Tập hít thở sâu ngoài trời thoáng khí và giữ ấm cổ họng khi trở gió",
    "Thủy": "Giữ giờ ngủ đều, giữ ấm lưng chân và nghỉ đủ sau những ngày phải gắng sức",
}


def _load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class DuLieuBatTu:
    def __init__(self) -> None:
        self.lint_mod = _load_lint()
        self.kho: dict[str, dict[str, Any]] = {}
        self.nguon_tep: dict[str, str] = {}
        for fn in YAML_FILES:
            path = LOI_DIR / fn
            parsed = self.lint_mod.parse_simple_yaml(path.read_text(encoding="utf-8"))
            for muc in parsed.get("muc_loi") or []:
                mid = str(muc["id"])
                self.kho[mid] = muc
                self.nguon_tep[mid] = fn


def _dem_nhom_thap_than(dac_trung: dict[str, Any]) -> dict[str, dict[str, int]]:
    lo: dict[str, int] = {k: 0 for k in ("ty_kiep", "thuc_thuong", "tai", "quan_sat", "an")}
    tang: dict[str, int] = {k: 0 for k in ("ty_kiep", "thuc_thuong", "tai", "quan_sat", "an")}
    tong: dict[str, int] = {k: 0 for k in ("ty_kiep", "thuc_thuong", "tai", "quan_sat", "an")}
    ct: dict[str, int] = {k: 0 for k in TT_SLUG.values()}

    for tru in dac_trung.get("tu_tru") or []:
        tt_can = str(tru.get("thap_than_can") or "")
        nhom = NHOM_SAO_CHUC_MANG.get(tt_can)
        if nhom:
            lo[nhom] += 1
            tong[nhom] += 1
        if tt_can in TT_SLUG:
            ct[TT_SLUG[tt_can]] += 1
        for tc in tru.get("tang_can") or []:
            tt_tc = str(tc.get("thap_than") or "")
            nhom_tc = NHOM_SAO_CHUC_MANG.get(tt_tc)
            if nhom_tc:
                tang[nhom_tc] += 1
                tong[nhom_tc] += 1
            if tt_tc in TT_SLUG:
                ct[TT_SLUG[tt_tc]] += 1

    return {"lo": lo, "tang": tang, "tong": tong, "chi_tiet": ct}


def _can_cu_nhom(dac_trung: dict[str, Any], nhom_muc_tieu: set[str]) -> str:
    chips: list[str] = []
    for tru in dac_trung.get("tu_tru") or []:
        vi = tru["ten"].lower()
        tt_can = str(tru.get("thap_than_can") or "")
        if NHOM_SAO_CHUC_MANG.get(tt_can) in nhom_muc_tieu:
            chips.append(f"{tru['can']} {vi}")
        for tc in tru.get("tang_can") or []:
            tt_tc = str(tc.get("thap_than") or "")
            if NHOM_SAO_CHUC_MANG.get(tt_tc) in nhom_muc_tieu:
                chips.append(f"{tc['can']} trong {tru['chi']} {vi}")
                break
    dedup = list(dict.fromkeys(chips))
    if not dedup:
        nc = dac_trung["nhat_chu"]
        nl = dac_trung["nguyet_lenh"]
        return f"{nc['can']} ngày; {nl['chi']} tháng"
    return "; ".join(dedup[:4])


def _tao_ung_vien(
    dl: DuLieuBatTu,
    item_id: str,
    can_cu: str,
    dieu_kien: str,
    *,
    diem: float,
    chuong_override: int | None = None,
    muc_override: str | None = None,
    ma_the: str | None = None,
    bat_buoc: bool = False,
) -> dict[str, Any] | None:
    item = dl.kho.get(item_id)
    if not item:
        return None
    soat = item.get("soat") or {}
    if soat.get("trung_thanh") != "dat":
        return None
    chuong = int(chuong_override if chuong_override is not None else item.get("chuong") or 1)
    muc_ten = str(muc_override if muc_override is not None else item.get("muc_ten") or "Mệnh cục và Nhật chủ")
    return {
        "id": item_id,
        "item": item,
        "chuong": chuong,
        "muc_ten": muc_ten,
        "chu_de": str(item.get("chu_de") or "tong_quan"),
        "cuc": str(item.get("cuc") or "trung"),
        "muc": int(item.get("muc") or 2),
        "xung_ho": str(item.get("xung_ho") or "ban"),
        "do_chac": str(item.get("do_chac") or "nói kèm điều kiện"),
        "can_cu": can_cu,
        "dieu_kien": dieu_kien,
        "canh": CANH_THEO_CHUONG.get(chuong, "Nếp sống hằng ngày"),
        "diem": diem,
        "ma_the": ma_the if ma_the is not None else item.get("ma_the"),
        "bat_buoc": bat_buoc,
    }


def khop_la_so(dac_trung: dict[str, Any], dl: DuLieuBatTu) -> dict[str, Any]:
    tu_tru = dac_trung["tu_tru"]
    nc = dac_trung["nhat_chu"]
    nl = dac_trung["nguyet_lenh"]
    nh = dac_trung["ngu_hanh"]
    luc = nh["luc"]
    dem = _dem_nhom_thap_than(dac_trung)
    lo = dem["lo"]
    tong = dem["tong"]
    ct = dem["chi_tiet"]

    cc_co_ban = f"{nc['can']} ngày; {nl['chi']} tháng"
    cc_tu_tru = f"{tu_tru[0]['can']} năm; {tu_tru[1]['chi']} tháng; {tu_tru[2]['can']} ngày; {tu_tru[3]['can']} giờ"

    ung_vien: list[dict[str, Any]] = []

    def them(
        item_id: str,
        can_cu: str,
        dieu_kien: str,
        *,
        diem: float,
        chuong_override: int | None = None,
        muc_override: str | None = None,
        ma_the: str | None = None,
        bat_buoc: bool = False,
    ) -> None:
        uv = _tao_ung_vien(
            dl,
            item_id,
            can_cu,
            dieu_kien,
            diem=diem,
            chuong_override=chuong_override,
            muc_override=muc_override,
            ma_the=ma_the,
            bat_buoc=bat_buoc,
        )
        if uv is not None:
            ung_vien.append(uv)

    # 1. Đoạn lõi Nhật chủ × Nguyệt lệnh (bắt buộc Chương 1)
    core_id = dac_trung["ma_nhom_loi"]
    them(
        core_id,
        cc_co_ban,
        f"Nhật chủ {nc['can']} ({nc['hanh']}), tháng {nl['chi']} ({nl['mua']})",
        diem=100.0,
        chuong_override=1,
        muc_override="Mệnh cục và Nhật chủ",
        bat_buoc=True,
    )

    # 2. Độ mạnh thân & Ngũ hành (Chương 1 + Chương 7)
    nac_than = int(nh.get("nac_than", 2))
    them(
        f"BT.MANH.THAN.{nac_than}",
        cc_co_ban,
        f"Cân bằng Nhật chủ và lực tháng ({nh.get('nhan_than_may', 'cân bằng')})",
        diem=22.0,
        bat_buoc=True,
    )
    hanh_troi = str(nh.get("hanh_troi") or "")
    if hanh_troi in HANH_SLUG:
        them(
            f"BT.MANH.TROI.{HANH_SLUG[hanh_troi]}",
            cc_tu_tru,
            f"Hành {hanh_troi} chiếm tỷ trọng cao nhất ({round(float(luc.get(hanh_troi, 0)) * 100)}%)",
            diem=18.0,
        )
    yeu_khuyet = list(nh.get("hanh_yeu_khuyet") or [])
    for idx_yk, h_yk in enumerate(yeu_khuyet[:2]):
        if h_yk in HANH_SLUG:
            them(
                f"BT.MANH.KHUYET.{HANH_SLUG[h_yk]}",
                cc_tu_tru,
                f"Hành {h_yk} trong cục ít ({round(float(luc.get(h_yk, 0)) * 100)}%)",
                diem=16.0 - idx_yk,
            )

    # Chương 7: Sức khỏe
    gia_tri_luc = [float(luc.get(h, 0.0)) for h in ("Mộc", "Hỏa", "Thổ", "Kim", "Thủy")]
    can_bang_sk = max(gia_tri_luc) < 0.28 and min(gia_tri_luc) >= 0.12
    if can_bang_sk:
        them("BT.SK.CAN_BANG", cc_tu_tru, "Ngũ hành phân bổ tương đối đều trong nguyên cục (SK-01)", diem=24.0, bat_buoc=True)
    else:
        if hanh_troi in HANH_SLUG and float(luc.get(hanh_troi, 0.0)) >= 0.27:
            them(
                f"BT.SK.VUONG.{HANH_SLUG[hanh_troi]}",
                cc_tu_tru,
                f"Hành {hanh_troi} tập trung mạnh ({round(float(luc.get(hanh_troi, 0)) * 100)}%)",
                diem=22.0,
                bat_buoc=True,
            )
        for idx_sk, h_yk in enumerate(yeu_khuyet[:2]):
            if h_yk in HANH_SLUG and float(luc.get(h_yk, 0.0)) <= 0.12:
                them(
                    f"BT.SK.YEU.{HANH_SLUG[h_yk]}",
                    cc_tu_tru,
                    f"Hành {h_yk} mỏng ({round(float(luc.get(h_yk, 0)) * 100)}%)",
                    diem=20.0 - idx_sk,
                    bat_buoc=(idx_sk == 0),
                )
    if (float(luc.get("Kim", 0)) >= 0.24 and float(luc.get("Mộc", 0)) >= 0.24) or (
        float(luc.get("Thủy", 0)) >= 0.24 and float(luc.get("Hỏa", 0)) >= 0.24
    ):
        them("BT.SK.CHIEN", cc_tu_tru, "Hai hành đối lập cùng có lực mạnh trong cục (SK-02)", diem=18.0)
    if float(luc.get("Thổ", 0)) >= 0.34:
        them("BT.SK.THO_LECH", cc_tu_tru, f"Tỷ trọng Thổ chênh lệch ({round(float(luc.get('Thổ', 0)) * 100)}%, SK-06)", diem=17.0)

    # 3. Thập thần lộ can (Năm, Tháng, Giờ)
    tt_lo = dac_trung.get("thap_than_lo") or {}
    if tt_lo.get("nam") in TT_SLUG:
        them(
            f"BT.TT.LO.NAM.{TT_SLUG[tt_lo['nam']]}",
            f"{tu_tru[0]['can']} năm",
            f"Can Năm {tu_tru[0]['can']} là {tt_lo['nam']}",
            diem=19.0,
            bat_buoc=True,
        )
    if tt_lo.get("thang") in TT_SLUG:
        them(
            f"BT.TT.LO.THANG.{TT_SLUG[tt_lo['thang']]}",
            f"{tu_tru[1]['can']} tháng",
            f"Can Tháng {tu_tru[1]['can']} là {tt_lo['thang']}",
            diem=21.0,
            bat_buoc=True,
        )
    if tt_lo.get("gio") in TT_SLUG:
        them(
            f"BT.TT.LO.GIO.{TT_SLUG[tt_lo['gio']]}",
            f"{tu_tru[3]['can']} giờ",
            f"Can Giờ {tu_tru[3]['can']} là {tt_lo['gio']}",
            diem=17.0,
        )

    # 4. 12 mã thẻ tính cách máy (TT-01..TT-11, TT-04?)
    for ma_raw in nh.get("the_tinh_cach_may") or []:
        if ma_raw in THE_BI_LOAI:
            continue
        ma_id = "BT.TT.THE.TT-04Q" if ma_raw == "TT-04?" else f"BT.TT.THE.{ma_raw}"
        nhan_hien_thi = "TT-04" if ma_raw == "TT-04?" else ma_raw
        them(
            ma_id,
            f"{nc['can']} ngày; {tu_tru[1]['can']} tháng ({nhan_hien_thi})",
            f"Tổ hợp tính cách {ma_raw}",
            diem=20.0,
            ma_the=nhan_hien_thi,
            bat_buoc=True,
        )

    # 5. Tổ hợp Học tập (Ch 1), Nghề nghiệp (Ch 3), Tài chính (Ch 4), Nguyên tắc (Ch 9)
    if tong["quan_sat"] >= 1 and tong["an"] >= 1:
        them("BT.TT.HV.QUAN_AN", _can_cu_nhom(dac_trung, {"quan_sat", "an"}), "Có Quan Sát và Ấn trong nguyên cục (HV-01)", diem=14.0)
    if tong["thuc_thuong"] >= 2 or lo["thuc_thuong"] >= 1:
        them("BT.TT.HV.THUC_THUONG", _can_cu_nhom(dac_trung, {"thuc_thuong"}), "Thực Thương hiện rõ trong cục (HV-07)", diem=13.5)
    if tong["an"] >= 1 and tong["thuc_thuong"] >= 1:
        them("BT.TT.HV.AN_THUONG", _can_cu_nhom(dac_trung, {"an", "thuc_thuong"}), "Ấn và Thực Thương cùng có lực (HV-06)", diem=13.0)
    if lo["tai"] >= 1 and lo["an"] >= 1:
        them("BT.TT.HV.TAI_PHA_AN", _can_cu_nhom(dac_trung, {"tai", "an"}), "Tài và Ấn cùng lộ trên thiên can (HV-08)", diem=12.5)
    if tong["ty_kiep"] >= 3:
        them("BT.TT.HV.TY_KIEP", _can_cu_nhom(dac_trung, {"ty_kiep"}), "Tỷ Kiếp nhiều trong nguyên cục (HV-09)", diem=12.0)
    if float(luc.get("Kim", 0)) + float(luc.get("Thủy", 0)) >= 0.48:
        them("BT.TT.HV.LY_KY", cc_tu_tru, "Tỷ trọng Kim Thủy cao trong cục (HV-10)", diem=11.0)
    elif float(luc.get("Mộc", 0)) + float(luc.get("Hỏa", 0)) >= 0.48:
        them("BT.TT.HV.VAN_NGON", cc_tu_tru, "Tỷ trọng Mộc Hỏa cao trong cục (HV-10)", diem=11.0)

    # Nghề nghiệp (Ch 3)
    if tong["thuc_thuong"] >= 2:
        them("BT.TT.NG.CHUYEN_MON", _can_cu_nhom(dac_trung, {"thuc_thuong"}), "Thực Thương có lực tạo hướng chuyên môn (NG-05)", diem=18.0)
    if tong["tai"] >= 1 and (tong["thuc_thuong"] >= 1 or tong["an"] >= 1):
        them("BT.TT.NG.KINH_DOANH", _can_cu_nhom(dac_trung, {"tai", "thuc_thuong"}), "Tài phối Thực Thương hoặc Ấn (NG-02)", diem=17.0)
    if tong["quan_sat"] >= 1 and tong["an"] >= 1:
        them("BT.TT.NG.TO_CHUC", _can_cu_nhom(dac_trung, {"quan_sat", "an"}), "Quan Sát kết hợp Ấn (NG-07)", diem=17.5)
    if ct["THUC_THAN"] >= 1 and tong["an"] >= 1:
        them("BT.TT.NG.GIANG_DAY", _can_cu_nhom(dac_trung, {"thuc_thuong", "an"}), "Thực Thần phối Ấn (NG-10)", diem=15.0)
    if tong["quan_sat"] >= 2 and (tong["thuc_thuong"] >= 1 or tong["ty_kiep"] >= 2):
        them("BT.TT.NG.KY_LUAT", _can_cu_nhom(dac_trung, {"quan_sat", "ty_kiep"}), "Quan Sát đi cùng chế hóa hoặc Tỷ Kiếp (NG-09)", diem=15.5)
    if tong["ty_kiep"] >= 3:
        them("BT.TT.NG.TU_DO", _can_cu_nhom(dac_trung, {"ty_kiep"}), "Tỷ Kiếp nhiều chuộng tự chủ (NG-04)", diem=14.5)

    # Tài chính (Ch 4)
    if tong["tai"] == 0:
        them("BT.TT.TI.KHONG_TAI", cc_tu_tru, "Nguyên cục không có Tài lộ rõ hay tàng rõ", diem=21.0, bat_buoc=True)
    else:
        if tong["thuc_thuong"] >= 1:
            them("BT.TT.TI.THUC_SINH_TAI", _can_cu_nhom(dac_trung, {"thuc_thuong", "tai"}), "Thực Thương và Tài cùng hiện diện (TI-04)", diem=19.0)
        if tong["quan_sat"] >= 1:
            them("BT.TT.TI.TAI_QUAN", _can_cu_nhom(dac_trung, {"tai", "quan_sat"}), "Tài và Quan Sát cùng có trong cục (TI-01)", diem=18.5)
        if lo["tai"] == 0 and tong["tai"] >= 1:
            them("BT.TT.TI.TAI_AN", _can_cu_nhom(dac_trung, {"tai"}), "Tài tàng trong địa chi, không lộ thiên can (TI-06)", diem=19.5)
        if tong["ty_kiep"] >= 2:
            them("BT.TT.TI.TY_KIEP_TRANH", _can_cu_nhom(dac_trung, {"ty_kiep", "tai"}), "Tỷ Kiếp nhiều cùng gặp Tài (TI-13)", diem=17.5)
        if tong["tai"] >= 2 and tong["an"] >= 1:
            them("BT.TT.TI.TAI_PHA_AN_CHI", _can_cu_nhom(dac_trung, {"tai", "an"}), "Tài nhiều gặp Ấn (TI-15)", diem=16.5)

    # Nguyên tắc (Ch 9)
    if tong["quan_sat"] >= 1 and (tong["an"] >= 1 or tong["thuc_thuong"] >= 1):
        them("BT.TT.NT.QUAN_AN_GIAY_TO", _can_cu_nhom(dac_trung, {"quan_sat", "an"}), "Quan Sát có Ấn hoặc Thực kèm theo (PL-03)", diem=16.0)
    if tong["quan_sat"] >= 3 or (tong["quan_sat"] >= 1 and tong["an"] == 0):
        them("BT.TT.NT.CANH_BAO_QUAN_SAT", _can_cu_nhom(dac_trung, {"quan_sat"}), "Quan Sát mạnh hoặc thiếu lớp Ấn đệm (PL-01)", diem=15.0)
    if tong["ty_kiep"] >= 2 and tong["tai"] >= 1:
        them("BT.TT.NT.THOA_THUAN_TIEN", _can_cu_nhom(dac_trung, {"ty_kiep", "tai"}), "Tỷ Kiếp đối diện Tài (PL-02)", diem=15.5)
    if tong["thuc_thuong"] >= 2:
        them("BT.TT.NT.THUC_THUONG_TRACH_NHIEM", _can_cu_nhom(dac_trung, {"thuc_thuong"}), "Thực Thương nổi bật đề cao chất lượng tay nghề", diem=13.5)

    # 6. Quan hệ nguyên cục
    co_xung_phan_ngam_hinh = False
    qh_noi_bat: list[tuple[str, str, str]] = []  # (pair_label, raw_detail, can_cu)
    for nhom_qh in dac_trung.get("quan_he_nguyen_cuc") or []:
        cap = CAP_TRU_MAP.get(str(nhom_qh.get("giua") or ""))
        if not cap:
            continue
        p1, p2, v1, v2 = CAP_TRU_PILLARS[cap]
        chi_tiets = [str(s) for s in (nhom_qh.get("chi_tiet") or [])]
        for detail in chi_tiets:
            dl_low = detail.lower()
            is_can_qh = ("thiên can" in dl_low) or ("ngũ hợp" in dl_low)
            cc_qh = (
                f"{detail}; {tu_tru[p1]['can']} {v1}; {tu_tru[p2]['can']} {v2}"
                if is_can_qh
                else f"{detail}; {tu_tru[p1]['chi']} {v1}; {tu_tru[p2]['chi']} {v2}"
            )
            qh_noi_bat.append((nhom_qh["giua"], detail, cc_qh))
            if is_can_qh and "hợp" in dl_low:
                them(f"BT.QH.CAN.HOP.{cap}", cc_qh, detail, diem=18.0)
            elif is_can_qh and "xung" in dl_low:
                them(f"BT.QH.CAN.XUNG.{cap}", cc_qh, detail, diem=18.5)
                co_xung_phan_ngam_hinh = True
            elif "phản ngâm" in dl_low:
                them("BT.QH.PHAN_NGAM", cc_qh, detail, diem=20.0)
                co_xung_phan_ngam_hinh = True
            elif "lục xung" in dl_low or ("xung" in dl_low and "thiên can" not in dl_low):
                them(f"BT.QH.CHI.XUNG.{cap}", cc_qh, detail, diem=19.0)
                co_xung_phan_ngam_hinh = True
            elif "tự hình" in dl_low:
                them("BT.QH.TU_HINH", cc_qh, detail, diem=16.5)
                co_xung_phan_ngam_hinh = True
            elif "tam hình" in dl_low or "tương hình" in dl_low or "lục hại" in dl_low or "tương hại" in dl_low or "phá" in dl_low:
                them(f"BT.QH.CHI.HHP.{cap}", cc_qh, detail, diem=16.0)
                if "tý" in dl_low and "mão" in dl_low and "hình" in dl_low:
                    them("BT.QH.TAM_HINH", cc_qh, detail, diem=17.5)
                co_xung_phan_ngam_hinh = True
            elif "phục ngâm" in dl_low:
                them("BT.QH.PHUC_NGAM", cc_qh, detail, diem=17.0)
            elif "hợp" in dl_low:
                them(f"BT.QH.CHI.HOP.{cap}", cc_qh, detail, diem=17.0)

    for to_hop in dac_trung.get("to_hop_ba_chu") or []:
        th_str = str(to_hop)
        if "tam hợp" in th_str.lower() or "tam hội" in th_str.lower():
            them("BT.QH.TAM_HOP", f"{th_str}; {cc_co_ban}", th_str, diem=18.0)
        if "tam hình" in th_str.lower():
            them("BT.QH.TAM_HINH", f"{th_str}; {cc_co_ban}", th_str, diem=17.5)
            co_xung_phan_ngam_hinh = True

    if not co_xung_phan_ngam_hinh:
        them("BT.QH.AN_TINH", cc_tu_tru, "Bốn trụ không có xung mạnh hay tam hình", diem=13.0)

    # 7. Lục thân: Hôn nhân (Ch 5), Gia đình cha mẹ anh chị em (Ch 2), Con cái (Ch 6)
    lt = dac_trung.get("luc_than") or {}
    ngay_chi = tu_tru[2]["chi"]
    cung_pn_tt = str((tu_tru[2].get("tang_can") or [{}])[0].get("thap_than") or "")
    if cung_pn_tt in TT_SLUG:
        them(
            f"BT.LT.CUNG.{TT_SLUG[cung_pn_tt]}",
            f"{ngay_chi} ngày",
            f"Bản khí chi Ngày ({ngay_chi}) là {cung_pn_tt}",
            diem=21.0,
            bat_buoc=True,
        )

    sao_vt = lt.get("sao_vi_tri") or []
    if not sao_vt:
        them("BT.LT.SAO.AN", cc_co_ban, "Sao phối ngẫu ẩn hoặc thưa trong nguyên cục", diem=18.0)
    else:
        co_trong_ngay = any(v[0] == "ngày" for v in sao_vt if v)
        co_nam_thang = [v for v in sao_vt if v and v[0] in ("năm", "tháng") and v[1] in ("can", "chi")]
        co_gio = [v for v in sao_vt if v and v[0] == "giờ"]
        if co_trong_ngay:
            them("BT.LT.SAO.TRONG_CUNG", f"{ngay_chi} ngày", "Sao phối ngẫu có mặt ngay tại trụ Ngày", diem=19.0)
        if co_nam_thang:
            tru_ten = co_nam_thang[0][0]
            p_idx = SAO_VI_TRI_TRU[tru_ten]
            chu_chip = tu_tru[p_idx]["can"] if co_nam_thang[0][1] == "can" else tu_tru[p_idx]["chi"]
            them("BT.LT.SAO.LO_NAM_THANG", f"{chu_chip} {tru_ten}", "Sao phối ngẫu lộ ở trụ Năm hoặc Tháng (TY-10)", diem=17.5)
        if co_gio and not co_trong_ngay and not co_nam_thang:
            them("BT.LT.SAO.LO_GIO", f"{tu_tru[3]['can']} giờ", "Sao phối ngẫu tập trung ở trụ Giờ (TY-10)", diem=17.0)

    for ma_hn in lt.get("goi_y_ma") or []:
        if ma_hn in THE_BI_LOAI:
            continue
        them(
            f"BT.LT.THE.{ma_hn}",
            f"{ngay_chi} ngày; {cc_co_ban} ({ma_hn})",
            f"Tổ hợp quan hệ phối ngẫu {ma_hn}",
            diem=20.0,
            ma_the=ma_hn,
            bat_buoc=True,
        )

    # Gia đình cha mẹ / anh chị em (Ch 2)
    nam_tt = tt_lo.get("nam", "")
    if nam_tt in ("Chính Quan", "Chính Ấn", "Thiên Ấn", "Thất Sát"):
        them("BT.LT.GD.AN_QUAN", f"{tu_tru[0]['can']} năm; {tu_tru[1]['can']} tháng", "Trụ Năm có Quan hoặc Ấn (GD-01)", diem=14.0)
    if (nam_tt in ("Chính Tài", "Thiên Tài") and tt_lo.get("thang") in ("Tỷ Kiên", "Kiếp Tài")) or (
        nam_tt in ("Tỷ Kiên", "Kiếp Tài") and tt_lo.get("thang") in ("Chính Tài", "Thiên Tài")
    ):
        them("BT.LT.GD.TAI_PHA", f"{tu_tru[0]['can']} năm; {tu_tru[1]['can']} tháng", "Trụ Năm - Tháng có Tài và Tỷ Kiếp đối nhau (AE-02)", diem=14.5)
    if lo["ty_kiep"] >= 1 or tt_lo.get("nam") == "Kiếp Tài":
        them("BT.LT.GD.TU_LAP", f"{tu_tru[0]['can']} năm", "Xu hướng tự lập sớm (GD-03)", diem=12.5)
    them("BT.LT.GD.AN_TINH", f"{tu_tru[0]['can']} năm; {tu_tru[1]['chi']} tháng", "Quan hệ gia đình giữ chừng mực", diem=11.0)

    # Con cái & tuổi sau (Ch 6)
    gio_can_tt = tt_lo.get("gio", "")
    gio_chi_tt = str((tu_tru[3].get("tang_can") or [{}])[0].get("thap_than") or "")
    gio_nhoms = {NHOM_SAO_CHUC_MANG.get(gio_can_tt), NHOM_SAO_CHUC_MANG.get(gio_chi_tt)} - {None}
    if "thuc_thuong" in gio_nhoms:
        them("BT.LT.CC.THUC_THUONG", f"{tu_tru[3]['can']} giờ; {tu_tru[3]['chi']} giờ", "Trụ Giờ mang Thực Thương (CC2-03)", diem=18.0)
    if "quan_sat" in gio_nhoms:
        them("BT.LT.CC.QUAN_SAT", f"{tu_tru[3]['can']} giờ; {tu_tru[3]['chi']} giờ", "Trụ Giờ mang Quan Sát (CC2-02)", diem=17.5)
    if "an" in gio_nhoms:
        them("BT.LT.CC.AN", f"{tu_tru[3]['can']} giờ; {tu_tru[3]['chi']} giờ", "Trụ Giờ mang Ấn (CC2-01)", diem=17.0)
    if "tai" in gio_nhoms:
        them("BT.LT.CC.TAI", f"{tu_tru[3]['can']} giờ; {tu_tru[3]['chi']} giờ", "Trụ Giờ mang Tài (CC2-01)", diem=16.5)
    if "ty_kiep" in gio_nhoms or not gio_nhoms:
        them("BT.LT.CC.TY_KIEP", f"{tu_tru[3]['can']} giờ; {tu_tru[3]['chi']} giờ", "Trụ Giờ mang Tỷ Kiếp hoặc thế tự chủ", diem=15.0)

    # 8. Thần sát & Môi trường (Ch 8, Ch 9)
    dm = dac_trung.get("dich_ma") or {}
    dm_tb = dm.get("tu_binh") or []
    dm_mp = dm.get("manh_phai") or []
    dm_map = {"Năm": "BT.TS.DM.NAM", "Tháng": "BT.TS.DM.THANG", "Ngày": "BT.TS.DM.NGAY", "Giờ": "BT.TS.DM.GIO"}
    tru_idx_map = {"Năm": (0, "năm"), "Tháng": (1, "tháng"), "Ngày": (2, "ngày"), "Giờ": (3, "giờ")}
    if dm_tb:
        for t_dm in dm_tb[:2]:
            mid_dm = dm_map.get(t_dm)
            if mid_dm:
                p_i, v_s = tru_idx_map[t_dm]
                them(mid_dm, f"{tu_tru[p_i]['chi']} {v_s}", f"Dịch Mã đóng tại trụ {t_dm} (DC-01)", diem=18.5)
    elif dm_mp:
        them("BT.TS.DM.MANH_PHAI", cc_tu_tru, "Dấu hiệu di chuyển theo nhóm vận động Manh Phái (DC-01)", diem=16.0)
    else:
        them("BT.TS.DM.AN_TINH", cc_tu_tru, "Không thấy Dịch Mã nổi rõ ở bốn trụ", diem=15.0)

    chi_thang = nl["chi"]
    hoa, thuy = float(luc.get("Hỏa", 0)), float(luc.get("Thủy", 0))
    if chi_thang in ("Tỵ", "Ngọ", "Mùi"):
        mt, ly_mt = ("CAN", "Mùa hạ có Thủy điều hòa") if thuy >= 0.28 else ("NONG", "Mùa hạ thiên ấm nóng")
    elif chi_thang in ("Hợi", "Tý", "Sửu"):
        mt, ly_mt = ("CAN", "Mùa đông có Hỏa sưởi ấm") if hoa >= 0.28 else ("LANH", "Mùa đông thiên mát lạnh")
    else:
        mt, ly_mt = ("NONG", "Cục thế thiên ấm nóng do Hỏa nhiều, Thủy ít") if hoa >= 0.34 and thuy < 0.15 else ("LANH", "Cục thế thiên mát lạnh do Thủy nhiều, Hỏa ít") if thuy >= 0.34 and hoa < 0.15 else ("CAN", "Mùa sinh và cục thế tương đối ôn hòa")
    them(f"BT.TS.MT.{mt}", cc_tu_tru, ly_mt, diem=15.5 if mt == "CAN" else 17.0)

    kv = dac_trung.get("khong_vong") or {}
    kv_ngay = (kv.get("theo_ngay") or [None, None, []])[2] or []
    kv_nam = (kv.get("theo_nam") or [None, None, []])[2] or []
    kv_tru = list(dict.fromkeys(list(kv_ngay) + list(kv_nam)))
    kv_map = {"Năm": "BT.TS.KV.NAM", "Tháng": "BT.TS.KV.THANG", "Ngày": "BT.TS.KV.NGAY", "Giờ": "BT.TS.KV.GIO"}
    if kv_tru:
        for t_kv in kv_tru[:2]:
            mid_kv = kv_map.get(t_kv)
            if mid_kv:
                p_i, v_s = tru_idx_map[t_kv]
                them(mid_kv, f"{tu_tru[p_i]['chi']} {v_s}", f"Không Vong tại trụ {t_kv}", diem=16.5)
    else:
        them("BT.TS.KV.KHONG", cc_tu_tru, "Bốn trụ không rơi Không Vong", diem=14.0)

    # 9. Phân tích cơ cấu bộ máy & cơ chế nền cho Phiếu luận
    can_str = " ".join(f"{t['can']} ({t['thap_than_can']})" for t in tu_tru)
    chi_str = " ".join(f"{t['chi']} ({t['hanh_chi']})" for t in tu_tru)
    cach_uv = dac_trung.get("cach_may_ung_vien") or {}
    bo_may = {
        "nen": {
            "loi": f"Nhật chủ {nc['can']} ({nc['hanh']}) sinh tháng {nl['chi']} ({nl['mua']}); {nh.get('nhan_than_may', 'cân bằng trung bình')}.",
            "canCu": cc_co_ban,
        },
        "can": {
            "loi": f"Hàng Thiên can gồm: {can_str}.",
            "canCu": f"{tu_tru[0]['can']} năm; {tu_tru[1]['can']} tháng; {nc['can']} ngày; {tu_tru[3]['can']} giờ",
        },
        "chi": {
            "loi": f"Hàng Địa chi gồm: {chi_str}.",
            "canCu": f"{tu_tru[0]['chi']} năm; {tu_tru[1]['chi']} tháng; {tu_tru[2]['chi']} ngày; {tu_tru[3]['chi']} giờ",
        },
    }

    co_che: list[dict[str, Any]] = []
    if cach_uv.get("cach"):
        co_che.append({
            "ma": "C1",
            "kyThuat": f"{cc_co_ban} · Định hướng cách cục sơ bộ: {cach_uv['cach']} ({cach_uv.get('cach_lay', 'chờ xét')})",
            "doiThuong": "Nền khí tháng sinh gợi ra cách làm việc và hướng tạo giá trị phù hợp nhất với bạn",
            "chuongChu": 3,
            "bieuHien": "Học đúng hướng sở trường, tránh ôm đồm việc trái tính",
        })
    co_che.append({
        "ma": "C2",
        "kyThuat": f"{cc_tu_tru} · Ngũ hành trội {hanh_troi} ({round(float(luc.get(hanh_troi, 0)) * 100)}%)"
        + (f", ít {', '.join(yeu_khuyet)}" if yeu_khuyet else ""),
        "doiThuong": "Sự phân bố năm hành gợi những lưu ý về nếp ăn ngủ và cách giữ sức bền hằng ngày",
        "chuongChu": 7,
        "bieuHien": "Điều chỉnh nhịp nghỉ ngơi và thói quen ăn uống để giữ sức bền",
    })
    if qh_noi_bat:
        cap_lbl, dt_str, cc_qh = qh_noi_bat[0]
        co_che.append({
            "ma": "C3",
            "kyThuat": f"Tương tác {cap_lbl}: {cc_qh}",
            "doiThuong": "Các mối liên hệ trong lá số gợi những bước chuyển về hoàn cảnh sống và quan hệ gần gũi",
            "chuongChu": 5 if "Ngày" in cap_lbl else 2,
            "bieuHien": "Cần thỏa thuận rõ ràng và giữ khoảng đệm bình tĩnh khi xảy ra bất đồng",
        })
    if dm_tb:
        dm_chips = "; ".join(
            f"{tu_tru[tru_idx_map[t][0]]['chi']} {tru_idx_map[t][1]}"
            for t in dm_tb if t in tru_idx_map
        ) or cc_tu_tru
        co_che.append({
            "ma": "C4",
            "kyThuat": f"{dm_chips} · Dịch Mã tại trụ {', '.join(dm_tb)}",
            "doiThuong": "Công việc hoặc chỗ ở thường gắn với việc đi lại, công tác xa hoặc thay đổi môi trường",
            "chuongChu": 8,
            "bieuHien": "Chủ động chuẩn bị sức khỏe và lịch trình cho những đợt thay đổi nơi làm việc",
        })

    # Chân dung từ thẻ tính cách đã khớp (gán chuỗi chip A5 trong truong 'tu', mỗi thẻ một câu đối chứng riêng)
    chan_dung: list[dict[str, Any]] = []
    for uv in ung_vien:
        if uv["id"].startswith("BT.TT.THE.") and len(chan_dung) < 3:
            item = uv["item"]
            cd_str = str(item.get("net_rieng") or item["loi"][0].split(". ")[0]).strip()
            idx_cd = len(chan_dung)
            chan_dung.append({
                "ma": f"CD{idx_cd + 1}",
                "net": cd_str,
                "khongPhai": str(item.get("khong_phai") or KHONG_PHAI_DU_PHONG.get(nc["hanh"], "không có chính kiến riêng")),
                "tu": uv["can_cu"],
            })
    if not chan_dung:
        cau_loi = re.split(r"(?<=[.!?])\s+", str(dl.kho[core_id]["loi"][0]).strip())
        net_du_phong = cau_loi[1] if len(cau_loi) > 1 else f"{cau_loi[0]} {NET_HANH_DU_PHONG[nc['hanh']]}"
        chan_dung.append({
            "ma": "CD1",
            "net": net_du_phong,
            "khongPhai": KHONG_PHAI_DU_PHONG.get(nc["hanh"], "không có chính kiến riêng"),
            "tu": cc_co_ban,
        })

    # Tóm tắt 2 đoạn đầy đặn cho mở bài Tổng quan (mỗi câu <= 25 chữ qua cổng lint_chu, không lộ thuật ngữ máy)
    cach_txt = cach_uv.get("cach") or ""
    do_manh = GIONG_DO_MANH.get(str(nh.get("nac_than", 2)), GIONG_DO_MANH["2"])
    giong_viec = GIONG_THAP_THAN.get(tt_lo.get("thang")) or GIONG_CACH.get(cach_txt) or "Bạn cần thử sức thực tế để nhận ra cách làm phù hợp với mình."
    phan_yeu = f"Hành {hanh_troi} nổi trội; {', '.join(yeu_khuyet)} có mặt ít hơn trong bốn trụ." if yeu_khuyet else f"Hành {hanh_troi} nổi trội, các hành còn lại không quá chênh lệch."
    from ngon_ngu import GIONG_QUAN_HE
    qh_dau = qh_noi_bat[0][1].lower() if qh_noi_bat else ""
    nhom_qh_tom_tat = "it" if not qh_dau else "xung" if "xung" in qh_dau else "khac" if any(s in qh_dau for s in ("hình", "hại", "phá")) else "hop"
    phan_qh = GIONG_QUAN_HE[nhom_qh_tom_tat]
    so_y = [
        f"Nhật chủ {nc['can']}, sinh tháng {nl['chi']} ({nl['mua']}). {do_manh} {phan_yeu}",
        f"{giong_viec} {phan_qh}",
    ]

    # d3 & h7 đúng khóa KhungLuan.tsx
    yeu_chinh = hanh_troi
    nhom_thang = NHOM_SAO_CHUC_MANG.get(tt_lo.get("thang"))
    nhom_ban_khi = NHOM_SAO_CHUC_MANG.get((tu_tru[1].get("tang_can") or [{}])[0].get("thap_than"))
    nhom_nghe = nhom_thang or nhom_ban_khi or "ty_kiep"
    if nhom_nghe in ("quan_sat", "an") and not (lo["quan_sat"] or lo["an"] or nhom_ban_khi in ("quan_sat", "an")):
        nhom_nghe = "ty_kiep"
    d3 = {
        "môi trường hợp": MOI_TRUONG_THEO_NHOM[nhom_nghe],
        "sản phẩm": SAN_PHAM_THAP_THAN.get(tt_lo.get("thang"), "Thành quả từ việc học hỏi và thực hành đều đặn"),
        "cách làm": CACH_LAM_THAP_THAN.get(tt_lo.get("thang"), "Làm vừa sức, hỏi rõ điều chưa hiểu và giữ chữ tín"),
        "môi trường khó": "Nơi gò ép cách làm, ít lắng nghe và không ghi nhận công sức" if nhom_nghe in ("ty_kiep", "thuc_thuong") else "Nơi phân công không rõ trách nhiệm hoặc thường xuyên thay đổi yêu cầu đánh giá",
        "trục": f"Trụ tháng {tu_tru[1]['can']} {nl['chi']} · can tháng {tt_lo.get('thang') or 'chưa rõ'}, nguyệt lệnh {nl['ban_khi']}",
    }
    h7 = {
        "hướng chính": TEN_HANH_THOI_QUEN.get(yeu_chinh, "Giữ giờ ăn ngủ ổn định"),
        "hệ": TEN_HANH_CO_QUAN.get(yeu_chinh, "Hệ tiêu hóa và giấc ngủ"),
        "thiên lệch": f"Trội {hanh_troi}" + (f", mỏng {', '.join(yeu_khuyet)}" if yeu_khuyet else ""),
    }

    return {
        "core_id": core_id,
        "ung_vien": ung_vien,
        "bo_may": bo_may,
        "co_che": co_che,
        "chan_dung": chan_dung,
        "so_y": so_y,
        "d3": d3,
        "h7": h7,
        "qh_noi_bat": qh_noi_bat,
    }
