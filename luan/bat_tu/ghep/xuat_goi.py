#!/usr/bin/env python3
"""Xuất gói dữ liệu luận Bát Tự nền chuẩn hóa tại luan/goi/bat_tu/v1/ (WP8.3a)."""
from __future__ import annotations

import hashlib
import importlib.util
import json
import sys
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO_ROOT / "luan" / "bat_tu" / "ghep"))

import bo_luan  # noqa: E402
import khop  # noqa: E402
import viet  # noqa: E402
import ngon_ngu  # noqa: E402

CHUYEN_DOI_PATH = REPO_ROOT / "luan" / "bat_tu" / "dac_trung" / "chuyen_doi.py"
CO_SO_THE_PATH = REPO_ROOT / "engine" / "bat_tu" / "knowledge" / "co_so_the.json"
LA_SO_GIA_50_PATH = REPO_ROOT / "luan" / "bat_tu" / "kiem" / "ca" / "la_so_gia_50.json"
OUT_DIR = REPO_ROOT / "luan" / "goi" / "bat_tu" / "v1"


def _load_chuyen_doi():
    spec = importlib.util.spec_from_file_location("chuyen_doi", CHUYEN_DOI_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _sha256_bytes(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def _write_json(path: Path, obj: Any) -> str:
    path.parent.mkdir(parents=True, exist_ok=True)
    raw = (json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    path.write_bytes(raw)
    return _sha256_bytes(raw)


def main() -> int:
    cd_mod = _load_chuyen_doi()
    bo = bo_luan.BoLuanBatTu()

    # 1. y_luan.json
    muc_y: dict[str, Any] = {}
    so_doan_loi = 0
    so_cau_bo_sung = 0
    for mid, m in bo.dl.kho.items():
        loai = str(m.get("loai") or "")
        if loai == "doan_loi":
            so_doan_loi += 1
        else:
            so_cau_bo_sung += 1
        rec: dict[str, Any] = {
            "id": mid,
            "loai": loai,
            "chuong": int(m.get("chuong") or 1),
            "muc_ten": str(m.get("muc_ten") or "Mệnh cục và Nhật chủ"),
            "chu_de": str(m.get("chu_de") or "tong_quan"),
            "cuc": str(m.get("cuc") or "trung"),
            "muc": int(m.get("muc") or 2),
            "do_chac": str(m.get("do_chac") or "nói kèm điều kiện"),
            "xung_ho": str(m.get("xung_ho") or "ban"),
            "nguon_can_cu": [str(x) for x in (m.get("nguon_can_cu") or [])],
            "soat": m.get("soat") or {},
        }
        if m.get("ma_the"):
            rec["ma_the"] = str(m["ma_the"])
        if m.get("ly"):
            rec["ly"] = str(m["ly"])
        if m.get("viec_nen_lam"):
            rec["viec_nen_lam"] = str(m["viec_nen_lam"])
        for key in ("net_rieng", "khong_phai"):
            if m.get(key): rec[key] = str(m[key])
        muc_y[mid] = rec

    # 2. loi.json
    loi_map: dict[str, list[str]] = {
        mid: [str(s) for s in (m.get("loi") or [])]
        for mid, m in bo.dl.kho.items()
    }
    hang_so = {
        "KHUYEN_CAO_7": viet.KHUYEN_CAO_7,
        "TEN_CHUONG_BT": {str(k): v for k, v in viet.TEN_CHUONG_BT.items()},
        "KHONG_DU_MAC_DINH": {str(k): v for k, v in viet.KHONG_DU_MAC_DINH.items()},
        "CANH_THEO_CHUONG": {str(k): v for k, v in khop.CANH_THEO_CHUONG.items()},
        "TEN_HANH_CO_QUAN": khop.TEN_HANH_CO_QUAN,
        "TEN_HANH_THOI_QUEN": khop.TEN_HANH_THOI_QUEN,
        "CONG_NOI_DOI_LAP": viet.CONG_NOI_DOI_LAP,
        "NHAC_QUAN_HE_NAM": viet.NHAC_QUAN_HE_NAM,
    }

    for key in (
        "GIONG_DO_MANH", "GIONG_THAP_THAN", "GIONG_CACH", "GIONG_QUAN_HE",
        "SAN_PHAM_THAP_THAN", "KHONG_PHAI_DU_PHONG", "NHAC_QUAN_HE_DAI_VAN",
        "NHAN_THAN_NGAN", "NET_HANH_DU_PHONG", "CACH_LAM_THAP_THAN",
        "MOI_TRUONG_THEO_NHOM", "NHAC_QUAN_HE_DAI_VAN_TRE",
        "DIEU_HAU_TOM_TAT", "DIEU_HAU_NHAN_NGAN", "DV_POLARITY_BANKS",
        "DV_POLARITY_BANKS_TRE", "DV_POLARITY_BANKS_CAO",
        "DV_CAO_TUOI_SUFFIX", "LN_TT_CAO_TUOI", "LN_TT_TRE",
        "LN_POLARITY_NOTES", "LN_POLARITY_NOTES_TRE", "LN_POLARITY_NOTES_CAO",
        "LN_DICH_MA_NOTES", "LN_KHONG_VONG_NOTES",
        "LN_MO_KHO_NOTES", "LN_MO_KHO_NOTES_TRE", "LN_MO_KHO_NOTES_CAO",
    ):
        hang_so[key] = getattr(ngon_ngu, key)
    hang_so["DIEU_HAU_120"] = bo.dl.dieu_hau_120

    # 3. can_cu.json (loại trừ tuyệt đối 5 thẻ TY-01..04, TY-09)
    co_so_raw = json.loads(CO_SO_THE_PATH.read_text(encoding="utf-8"))
    the_sach = [
        t for t in (co_so_raw.get("the") or [])
        if str(t.get("ma") or "") not in khop.THE_BI_LOAI
    ]

    # 4. kiem/vector.json (50 lá số giả)
    la_so_raw = json.loads(LA_SO_GIA_50_PATH.read_text(encoding="utf-8"))
    vectors: list[dict[str, Any]] = []
    for ca in la_so_raw["ca"]:
        nam_xem = ca["dau_vao"].get("nam_xem")
        dt = cd_mod.trich_dac_trung(ca["phieu"], ca["phieu_may"], ma=ca["ma"], nam_xem=nam_xem)
        kq = bo.luan_mot_la_so(dt)
        vectors.append({
            "ma": ca["ma"],
            "nam_xem": nam_xem,
            "phieu": ca["phieu"],
            "phieu_may": ca["phieu_may"],
            "ky_vong": {
                "phieu_luan": kq["phieu_luan"],
                "bai": kq["bai"],
                "nguon": "nen",
            },
        })

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sha_map = {
        "y_luan.json": _write_json(OUT_DIR / "y_luan.json", {"phien_ban": "v1", "muc_y": muc_y}),
        "loi.json": _write_json(OUT_DIR / "loi.json", {"phien_ban": "v1", "loi": loi_map, "hang_so": hang_so}),
        "can_cu.json": _write_json(
            OUT_DIR / "can_cu.json",
            {
                "phien_ban": co_so_raw.get("phien_ban", ""),
                "ngay": co_so_raw.get("ngay", ""),
                "the_loai_tru": sorted(khop.THE_BI_LOAI),
                "the": the_sach,
            },
        ),
        "kiem/vector.json": _write_json(
            OUT_DIR / "kiem" / "vector.json",
            {"phien_ban": "v1", "count": len(vectors), "vector": vectors},
        ),
    }

    mo_ta = {
        "mon": "bat_tu",
        "phien_ban": "v1",
        "hop_dong": "1.0",
        "ngay_xuat": "2026-12-14",
        "so_y_luan": len(muc_y),
        "so_doan_loi": so_doan_loi,
        "so_cau_bo_sung": so_cau_bo_sung,
        "so_the_can_cu": len(the_sach),
        "sha256": sha_map,
    }
    _write_json(OUT_DIR / "mo_ta.json", mo_ta)
    print(
        f"XUAT_GOI_BAT_TU_OK: {len(muc_y)} muc ({so_doan_loi} loi, {so_cau_bo_sung} bo sung), "
        f"{len(the_sach)} the can cu, {len(vectors)} vector -> {OUT_DIR}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
