#!/usr/bin/env python3
"""Tầng viết (4) cho Bát Tự nền: sinh BaiLuan và PhieuLuan tất định, không chốt Dụng/Hỉ/Kỵ."""
from __future__ import annotations

import hashlib
import re
from collections import Counter
from typing import Any

import khop
import to_hop
from ngon_ngu import NHAN_THAN_NGAN, GIONG_THAP_THAN, SAN_PHAM_THAP_THAN

KHUYEN_CAO_7 = (
    "Phần này nói về xu hướng thể trạng theo lá số, "
    "không thay cho việc khám và tư vấn của bác sĩ."
)

TEN_CHUONG_BT = {
    1: "Tổng quan & Tính cách",
    2: "Gia đình, Cha mẹ & Anh chị em",
    3: "Sự nghiệp & Cách tạo giá trị",
    4: "Tiền bạc & Tài sản",
    5: "Tình cảm, Hôn nhân & Gia đình riêng",
    6: "Con cái & Tuổi về sau",
    7: "Sức khỏe & Nhịp sinh hoạt",
    8: "Di chuyển & Môi trường sống",
    9: "Giấy tờ, Pháp lý & Cam kết",
    10: "Đại vận & 10 năm tới",
}

KHONG_DU_MAC_DINH = {
    3: ["con số hay chức danh cụ thể nếu chưa đối chiếu bối cảnh nghề nghiệp thực tế"],
    4: ["con số thu nhập hay ngưỡng tài sản cố định từng năm"],
    5: ["thời điểm kết hôn cố định khi chưa đối chiếu hoàn cảnh sống"],
    10: ["phân định cát hung chi tiết từng vận ở bước luận chuyên sâu"],
}

CAM_MO_DAU_NOI = [
    "Ở góc độ bổ sung, ",
    "Bên cạnh đó, ",
    "Đáng chú ý hơn, ",
]

CONG_NOI_DOI_LAP = [
    "Có điều, ",
    "Mặt khác, ",
    "Ở chiều ngược lại, ",
    "Tuy vậy, ",
]

NHAC_QUAN_HE_NAM = {
    "xung": [
        "Lịch sinh hoạt có thể thay đổi, nên chừa chỗ cho những việc chưa tính trước.",
        "Khác biệt quan điểm dễ rõ hơn; bình tĩnh nghe nhau sẽ bớt lời nói gây tổn thương.",
        "Nếu nơi ở hoặc việc thường ngày đổi khác, bạn nên thu xếp từng bước vừa sức.",
        "Điều đang dang dở cần được lo gọn trước khi bạn nhận thêm một việc lâu dài.",
        "Một thay đổi bất ngờ có thể khiến bạn phải chọn lại cách thu xếp việc chung.",
        "Bạn có thể muốn đổi hướng một dự định; nên tính cả cách xoay xở nếu chưa như ý.",
    ],
    "hop": [
        "Những cuộc gặp gỡ có thể mở ra việc cùng làm; điều kiện đôi bên vẫn cần được xem kỹ.",
        "Người quen có thể muốn gần gũi hơn, nhưng bạn không cần nhận lời chỉ vì cả nể.",
        "Một mối thân tình có dịp được vun đắp nếu đôi bên thực sự muốn dành thời gian.",
        "Bạn có thể gặp người cùng quan tâm một việc; nên tìm hiểu đủ trước khi đặt lòng tin.",
        "Việc chung dễ đưa mọi người tới gần nhau, đồng thời cần nói rõ điều mỗi bên mong đợi.",
        "Quan hệ cũ có thể được nối lại; cách gắn bó lần này còn tùy hoàn cảnh và lựa chọn.",
    ],
    "khac": [
        "Một chuyện nhỏ chưa nói rõ có thể thành hiểu lầm; nên hỏi lại ngay khi còn băn khoăn.",
        "Giấy tờ cần được cất kỹ và đọc đầy đủ trước khi bạn nhận trách nhiệm liên quan.",
        "Chuyện cũ có thể trở lại; nói thẳng điều còn vướng thường nhẹ hơn tiếp tục giữ trong lòng.",
        "Nếu phải làm giấy tờ, nên dành đủ thời gian và hỏi rõ điều mình chưa hiểu.",
        "Những điều đôi bên trông đợi cần được nói sớm, tránh để mỗi người tự hiểu một cách.",
        "Khi bàn quyền lợi hoặc trách nhiệm chung, lời nói chừng mực sẽ giữ được sự tôn trọng.",
    ],
}


def stable_index(seed_key: str, n: int) -> int:
    """Băm SHA-256 32-bit big-endian chia lấy dư để chọn phương án tất định (khớp JS)."""
    if n <= 1:
        return 0
    digest = hashlib.sha256(seed_key.encode("utf-8")).digest()
    val = int.from_bytes(digest[:4], "big")
    return val % n


def _trich_4gram(text: str) -> list[tuple[str, str, str, str]]:
    words = [w.lower() for w in re.findall(r"[^\W\d_]+", text or "", flags=re.UNICODE)]
    if len(words) < 4:
        return []
    return [(words[i], words[i + 1], words[i + 2], words[i + 3]) for i in range(len(words) - 3)]


def _chon_phuong_an_khong_lap(
    cac_pa: list[str],
    seed_key: str,
    dem_4gram_chuong: Counter[tuple[str, str, str, str]],
) -> str:
    if not cac_pa:
        return ""
    if len(cac_pa) == 1:
        return cac_pa[0].strip()

    diem_pa: list[tuple[int, int, str]] = []
    for idx, pa in enumerate(cac_pa):
        txt = pa.strip()
        grams = _trich_4gram(txt)
        vuot = sum(1 for g in grams if dem_4gram_chuong[g] >= 2)
        tong_trung = sum(dem_4gram_chuong[g] for g in grams)
        diem_pa.append((vuot, tong_trung, txt))

    min_vuot = min(d[0] for d in diem_pa)
    tot_nhat = [d for d in diem_pa if d[0] == min_vuot]
    min_trung = min(d[1] for d in tot_nhat)
    ung_vien = [d[2] for d in tot_nhat if d[1] == min_trung]
    pick = stable_index(seed_key, len(ung_vien))
    return ung_vien[pick]


def _gan_them_4gram(dem_4gram: Counter[tuple[str, str, str, str]], text: str) -> None:
    for g in _trich_4gram(text):
        dem_4gram[g] += 1


def _bo_sung_mau_doi_lap(text_chinh: str, item_phu: dict[str, Any], seed_key: str) -> str:
    pa_phu = (item_phu.get("item") or {}).get("loi") or []
    if not pa_phu:
        return text_chinh
    idx = stable_index(f"{seed_key}|dl", len(pa_phu))
    doan_phu = str(pa_phu[idx]).strip()
    noi = CONG_NOI_DOI_LAP[stable_index(f"{seed_key}|noi", len(CONG_NOI_DOI_LAP))]
    chu_dau = doan_phu[0].lower() + doan_phu[1:] if len(doan_phu) > 1 and not doan_phu[:2].isupper() else doan_phu
    return f"{text_chinh} {noi}{chu_dau}"


def _tao_muc_gioi_thieu(dac_trung: dict[str, Any], so_y: list[str]) -> list[dict[str, Any]]:
    nc = dac_trung["nhat_chu"]
    nl = dac_trung["nguyet_lenh"]
    tu_tru = dac_trung["tu_tru"]
    dk = dac_trung.get("du_kien_khoa") or {}
    gioi = "Nữ" if str(dac_trung.get("gioi_tinh", "")).lower().startswith("n") and "nam" not in str(dac_trung.get("gioi_tinh", "")).lower() else "Nam"
    if dac_trung.get("gioi_tinh") == "nu":
        gioi = "Nữ"

    bang_tru = [
        [
            t["ten"],
            t["can_chi"],
            f"{t['hanh_can']} / {t['hanh_chi']}",
            t["thap_than_can"],
        ]
        for t in tu_tru
    ]
    cac_muc_du_kien = [
        f"Ngày giờ sinh địa phương: {dk.get('gio_dia_phuong', '')} ({dk.get('mui_gio', 'UTC+7')}); giới tính {gioi}.",
        f"Âm lịch quy đổi: {dk.get('am_lich_chuoi', '')}; tiết khí liền trước: {dk.get('tiet_truoc', '')} ({dk.get('luc_tiet_truoc', '')}).",
        f"Nhật chủ: {nc['can']} ({nc['hanh']} {nc['am_duong']}); Nguyệt lệnh: tháng {nl['chi']} ({nl['mua']}, bản khí {nl['ban_khi']} - {nl['hanh_ban_khi']}).",
        f"Năm xem hiện tại: {dac_trung.get('nam_xem', 2026)} (mốc vận hạn tính từ tiết Lập Xuân).",
    ]
    return [
        {
            "ten": "Tóm tắt tổng quan",
            "khoi": [{"kieu": "doan", "text": s} for s in so_y],
            "con": [],
        },
        {
            "ten": "Dữ kiện đã khóa",
            "khoi": [
                {"kieu": "ds", "so": False, "muc": cac_muc_du_kien},
                {
                    "kieu": "bang",
                    "dau": ["Trụ", "Can Chi", "Ngũ hành", "Thập thần thiên can"],
                    "hang": bang_tru,
                },
            ],
            "con": [],
        },
    ]


def viet_bai_va_phieu(
    dac_trung: dict[str, Any],
    khop_res: dict[str, Any],
    da_chon_theo_chuong: dict[int, list[dict[str, Any]]],
    dl: khop.DuLieuBatTu,
) -> dict[str, Any]:
    """Tạo đối tượng hoàn chỉnh {phieu_luan, bai} khớp trực tiếp schema TypeScript doi.ts."""
    bam_id = str(dac_trung.get("bam_id") or dac_trung.get("ma") or "bt")
    nc = dac_trung["nhat_chu"]
    nl = dac_trung["nguyet_lenh"]
    nh = dac_trung["ngu_hanh"]
    cach_uv = dac_trung.get("cach_may_ung_vien") or {}

    chuong_phieu: list[dict[str, Any]] = []
    chuong_bai: list[dict[str, Any]] = []

    # Chương 1..9
    for c in range(1, 10):
        ds_muc_chon = da_chon_theo_chuong.get(c) or []
        dem_4gram: Counter[tuple[str, str, str, str]] = Counter()
        k_list: list[dict[str, Any]] = []
        muc_theo_ten: dict[str, list[dict[str, Any]]] = {}
        thu_tu_ten: list[str] = []
        dem_k_c = 0

        for uv in ds_muc_chon:
            item = uv["item"]
            cac_pa = [str(s) for s in (item.get("loi") or []) if str(s).strip()]
            text_chinh = _chon_phuong_an_khong_lap(cac_pa, f"{bam_id}|{uv['id']}", dem_4gram)
            if not text_chinh:
                continue

            if uv.get("doi_lap_kem") is not None:
                text_chinh = _bo_sung_mau_doi_lap(text_chinh, uv["doi_lap_kem"], f"{bam_id}|{uv['id']}")

            # Kiểm tra tránh lặp cụm 4 chữ quá 2 lần trong cùng chương
            grams_moi = _trich_4gram(text_chinh)
            if not uv.get("bat_buoc") and any(dem_4gram[g] >= 2 for g in grams_moi):
                continue

            _gan_them_4gram(dem_4gram, text_chinh)

            dem_k_c += 1
            mk = f"K{c}.{dem_k_c}"
            nguon_cc = [str(s) for s in (item.get("nguon_can_cu") or [])]
            truong_k: dict[str, str] = {
                "y_luan_id": uv["id"],
                "nguon": "; ".join(nguon_cc) if nguon_cc else "Tài liệu Bát Tự nền",
                "soat": "dat",
            }
            if uv.get("ma_the"):
                truong_k["ma_the"] = str(uv["ma_the"])

            do_chac_raw = str(uv.get("do_chac") or "nói kèm điều kiện")
            if do_chac_raw not in ("nói thẳng", "nói kèm điều kiện", "xu hướng"):
                do_chac_raw = "nói kèm điều kiện"

            k_obj: dict[str, Any] = {
                "ma": mk,
                "chuong": c,
                "muc": uv["muc_ten"],
                "loi": text_chinh,
                "canCu": uv["can_cu"],
                "canh": uv["canh"],
                "dieuKien": uv["dieu_kien"],
                "doChac": do_chac_raw,
                "truong": truong_k,
            }
            if item.get("viec_nen_lam"):
                k_obj["viecNenLam"] = str(item["viec_nen_lam"])
            if item.get("ly"):
                k_obj["ly"] = str(item["ly"])
            k_list.append(k_obj)

            ten_muc = uv["muc_ten"]
            if ten_muc not in muc_theo_ten:
                muc_theo_ten[ten_muc] = []
                thu_tu_ten.append(ten_muc)
            muc_theo_ten[ten_muc].append({"kieu": "doan", "text": text_chinh, "maK": [mk]})

        cac_muc_con = [{"ten": ten, "khoi": muc_theo_ten[ten], "con": []} for ten in thu_tu_ten]

        if c == 7:
            if cac_muc_con:
                cac_muc_con[-1]["khoi"].append({"kieu": "doan", "text": KHUYEN_CAO_7})
            else:
                cac_muc_con.append({"ten": "Vùng cơ thể và thói quen cần chăm sóc", "khoi": [{"kieu": "doan", "text": KHUYEN_CAO_7}], "con": []})

        khong_du_c = list(KHONG_DU_MAC_DINH.get(c, []))
        cp_obj: dict[str, Any] = {"so": c, "k": k_list, "khongDu": khong_du_c}
        if c == 3:
            cp_obj["d3"] = khop_res["d3"]
        if c == 7:
            cp_obj["h7"] = khop_res["h7"]
        chuong_phieu.append(cp_obj)

        chuong_bai.append({
            "so": c,
            "ten": TEN_CHUONG_BT[c],
            "khoi": [],
            "muc": cac_muc_con,
        })

    # Chương 10: Đại vận & 10 năm tới (Signal Bag đa cạnh + Polarity Override + Age Gate)
    c10 = to_hop.viet_chuong_10_dong(
        dac_trung,
        dl.kho,
        bam_id,
        khop.CANH_THEO_CHUONG[10],
        KHONG_DU_MAC_DINH[10],
        TEN_CHUONG_BT[10],
    )
    dv_cc = c10["dv_cc"]
    dv_tuoi = c10["dv_tuoi"]
    nam_van_list = c10["nam_van_list"]
    chuong_phieu.append(c10["chuong_phieu_10"])
    chuong_bai.append(c10["chuong_bai_10"])

    loi_mo_ch1 = ""
    if chuong_phieu and chuong_phieu[0].get("k"):
        loi_mo_ch1 = re.split(r"(?<=[.!?])\s+", str(chuong_phieu[0]["k"][0].get("loi") or "").strip())[0].strip()
    net_chinh = khop_res["chan_dung"][0]["net"] if khop_res["chan_dung"] else ""
    tt_thang = (dac_trung.get("thap_than_lo") or {}).get("thang") or str(cach_uv.get("cach") or "cân bằng")
    nc_phieu = {
        "nhật chủ": f"{nc['can']} ({nc['hanh']} {nc['am_duong']})",
        "thân": NHAN_THAN_NGAN.get(str(nh.get("nac_than", 2)), NHAN_THAN_NGAN["2"]),
        "hướng sinh hóa": GIONG_THAP_THAN.get(tt_thang, "Cách sống được định hình thêm qua học hỏi và trải nghiệm"),
        "biểu hiện": SAN_PHAM_THAP_THAN.get(tt_thang, "Thành quả từ việc học hỏi và thực hành đều đặn"),
        "điểm vướng": f"{', '.join(nh.get('hanh_yeu_khuyet') or [])} có mặt ít hơn" if nh.get("hanh_yeu_khuyet") else "Các hành tương đối đều",
        "điều hậu": str(khop_res.get("nc_dieu_hau") or f"Sinh tháng {nl['chi']} ({nl['mua']})"),
    }
    dinh_giong = (
        loi_mo_ch1
        if (loi_mo_ch1 and loi_mo_ch1 != net_chinh)
        else (
            net_chinh
            if net_chinh
            else f"Nhật chủ {nc['can']} sinh tháng {nl['chi']} mang bản sắc riêng theo mùa {nl['mua']}."
        )
    )

    phieu_luan = {
        "nc": nc_phieu,
        "dv": f"{dv_cc} ({dv_tuoi} tuổi)",
        "dinhGiong": dinh_giong,
        "boMay": khop_res["bo_may"],
        "coChe": khop_res["co_che"],
        "chanDung": khop_res["chan_dung"],
        "soY": khop_res["so_y"],
        "chuong": chuong_phieu,
        "nam": nam_van_list,
        "thieu": [],
    }

    bai = {
        "tieuDe": f"Bài luận nền Bát Tự · Nhật chủ {nc['can']}, tháng {nl['chi']}",
        "mo": _tao_muc_gioi_thieu(dac_trung, khop_res["so_y"]),
        "chuong": chuong_bai,
    }

    return {
        "phieu_luan": phieu_luan,
        "bai": bai,
    }
