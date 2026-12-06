#!/usr/bin/env python3
"""Tầng viết (4) cho Bát Tự nền: sinh BaiLuan và PhieuLuan tất định, không chốt Dụng/Hỉ/Kỵ."""
from __future__ import annotations

import hashlib
import re
from collections import Counter
from typing import Any

import khop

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
    "Ở chiều cân bằng lại, ",
    "Dù vậy ở mặt ngược lại, ",
    "Song song với nét đó, ",
]

NHAC_QUAN_HE_NAM = {
    "xung": [
        "Trong năm dễ có chuyển dịch lịch trình hoặc đổi chỗ, nên chuẩn bị sẵn phương án dự phòng.",
        "Áp lực va chạm quan điểm có thể xuất hiện bất ngờ, phù hợp xử lý từng bước chậm rãi.",
        "Hoàn cảnh bên ngoài biến động mạnh hơn bình thường, nên giữ mức chi tiêu an toàn.",
        "Bạn nên sắp xếp gọn việc tồn đọng sớm trước khi nhận thêm cam kết dài hạn.",
        "Những đổi thay đột ngột đòi hỏi bạn giữ sự bình tĩnh khi trao đổi việc chung.",
        "Lịch di chuyển hoặc môi trường cộng tác có nhiều dịch chuyển rõ rệt hơn năm trước.",
    ],
    "hop": [
        "Không khí giao tiếp khá mở rộng, thuận cho việc tìm bạn đồng hành và bàn chuyện hợp tác.",
        "Sự phối hợp với đồng nghiệp hoặc người thân dễ bắt nhịp, chia sẻ bớt gánh nặng chung.",
        "Mạng lưới quen biết mang lại nhiều thông tin thiết thực cho các dự định đã ấp ủ.",
        "Những cuộc gặp gỡ trao đổi công việc diễn ra xuôi chèo, dễ thống nhất cách làm.",
        "Bạn dễ gặp người hỗ trợ đúng khâu chuyên môn mà mình đang cần bổ sung.",
        "Các mối liên kết cũ có dịp kết nối lại để triển khai chung một kế hoạch thực tế.",
    ],
    "khac": [
        "Những vướng mắc vụn vặt về giấy tờ hoặc quy trình đòi hỏi bạn rà soát cẩn thận từ đầu.",
        "Khác biệt kỳ vọng nhỏ có thể làm chậm tiến độ chung nếu bạn thiếu thỏa thuận bằng văn bản.",
        "Việc trao đổi thẳng thắn ngay lúc nhận việc giúp hạn chế hiểu lầm phát sinh về sau.",
        "Bạn nên chừa thêm thời gian đệm cho các thủ tục hành chính và khâu kiểm tra chéo.",
        "Bạn nên giữ lời ăn tiếng nói chừng mực khi bàn chuyện quyền lợi hay phân chia trách nhiệm.",
        "Bạn cần chú ý giữ kỹ giấy tờ quan trọng và kiểm tra lại mốc hẹn trước mỗi lần bàn giao.",
    ],
}


def _mo_ta_quan_he_nam(
    raw_qhs: list[str],
    seed_key: str,
    dem_4gram: Counter[tuple[str, str, str, str]] | None = None,
) -> str:
    if not raw_qhs:
        return ""
    blob = " ".join(str(x).lower() for x in raw_qhs)
    nhom = "xung" if "xung" in blob else ("khac" if ("hình" in blob or "hại" in blob or "phá" in blob) else "hop")
    ds = NHAC_QUAN_HE_NAM[nhom]
    if dem_4gram is not None:
        picked = _chon_phuong_an_khong_lap(ds, seed_key, dem_4gram)
        if any(dem_4gram[g] >= 2 for g in _trich_4gram(picked)):
            return ""
        return " " + picked
    return " " + ds[stable_index(seed_key, len(ds))]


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
        f"Mã nhóm lõi Nhật chủ - Nguyệt lệnh: {dac_trung.get('ma_nhom_loi', '')}; năm xem hiện tại: {dac_trung.get('nam_xem', 2026)}.",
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
    tu_tru = dac_trung["tu_tru"]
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

    # Chương 10: Đại vận & 10 năm tới
    k_c10: list[dict[str, Any]] = []
    dem_k_10 = 0
    dem_4gram_10: Counter[tuple[str, str, str, str]] = Counter()
    ds_dv = dac_trung.get("ds_dai_van") or []
    ds_ln = dac_trung.get("ds_luu_nien") or []
    dv_hien = dac_trung.get("dai_van_hien_tai") or {}

    # Đoạn mở Tổng quan vận trình
    dv_cc = str(dv_hien.get("can_chi") or (ds_dv[0]["can_chi"] if ds_dv else ""))
    dv_tuoi = str(dv_hien.get("tuoi") or (ds_dv[0]["tuoi"] if ds_dv else ""))
    dv_tt = str(dv_hien.get("thap_than_can") or (ds_dv[0].get("thap_than_can") if ds_dv else "Tỷ Kiên"))
    tt_slug_dv = khop.TT_SLUG.get(dv_tt, "TY_KIEN")
    dv_item_id = f"BT.VAN.DV.{tt_slug_dv}"
    dv_item = dl.kho.get(dv_item_id) or dl.kho["BT.VAN.DV.TY_KIEN"]

    dem_k_10 += 1
    mk_dv_mo = f"K10.{dem_k_10}"
    dv_loi_goc = str(dv_item["loi"][0]).strip()
    dv_loi_noi = dv_loi_goc[0].lower() + dv_loi_goc[1:] if len(dv_loi_goc) > 1 and not dv_loi_goc[:2].isupper() else dv_loi_goc
    mo_10_text = (
        f"Phần này phác họa nhịp thay đổi qua từng giai đoạn lớn, chưa ấn định tốt hay xấu ở mức chi tiết. "
        f"Trong chặng {dv_tuoi} tuổi hiện tại, {dv_loi_noi}"
    )
    _gan_them_4gram(dem_4gram_10, mo_10_text)
    k_c10.append({
        "ma": mk_dv_mo,
        "chuong": 10,
        "muc": "Tổng quan nhịp chuyển vận",
        "loi": mo_10_text,
        "canCu": f"đại vận {dv_cc}; {nc['can']} ngày; {nl['chi']} tháng",
        "canh": khop.CANH_THEO_CHUONG[10],
        "dieuKien": f"Đại vận hiện tại {dv_cc} mang thiên can {dv_tt}",
        "truong": {"y_luan_id": dv_item_id, "nguon": "; ".join(dv_item.get("nguon_can_cu") or []), "soat": "dat"},
        "viecNenLam": str(dv_item.get("viec_nen_lam") or ""),
        "ly": str(dv_item.get("ly") or ""),
        "doChac": "xu hướng",
    })

    # Bảng đại vận (cột 0 = chính xác can_chi để KhungLuan.tsx yChinh() tra khớp)
    hang_dv: list[list[str]] = []
    for dv in ds_dv:
        tt_dv_row = str(dv.get("thap_than_can") or "")
        slug_row = khop.TT_SLUG.get(tt_dv_row, "TY_KIEN")
        item_row = dl.kho.get(f"BT.VAN.DV.{slug_row}") or dl.kho["BT.VAN.DV.TY_KIEN"]
        tom_dv = str(item_row.get("ly") or item_row["loi"][0]).strip()
        qhs = [str(s) for s in (dv.get("quan_he_voi_nguyen_cuc") or [])]
        qh_ngan = _mo_ta_quan_he_nam(qhs, f"{bam_id}|dv|{dv.get('thu_tu', 0)}") if qhs else ""
        hang_dv.append([
            str(dv.get("can_chi", "")),
            f"{dv.get('tuoi', '')} tuổi",
            f"{dv.get('tu', '')} - {dv.get('den', '')}",
            f"{tt_dv_row}: {tom_dv}{qh_ngan}",
        ])

    # Điểm nhấn từng năm (mục con Năm YYYY cho KhungLuan.tsx)
    con_tung_nam: list[dict[str, Any]] = []
    nam_van_list: list[dict[str, Any]] = []
    for ln in ds_ln:
        nam_so = int(ln["nam"])
        can_chi_ln = str(ln.get("can_chi") or "")
        tuoi_ln = int(ln.get("tuoi_duong_lich") or 0)
        tt_ln = str(ln.get("thap_than_can") or "Tỷ Kiên")
        ln_id = f"BT.VAN.LN.{khop.TT_SLUG.get(tt_ln, 'TY_KIEN')}"
        ln_item = dl.kho.get(ln_id) or dl.kho["BT.VAN.LN.TY_KIEN"]
        cac_pa_ln = [str(s) for s in (ln_item.get("loi") or []) if str(s).strip()]
        loi_ln = _chon_phuong_an_khong_lap(cac_pa_ln, f"{bam_id}|{ln_id}|{nam_so}", dem_4gram_10)

        giao_van = [str(x) for x in (ln.get("giao_van_trong_nam") or [])]
        ghi_chu_gv = f" Trong năm có mốc chuyển sang chặng mới ({giao_van[0]})." if giao_van else ""
        theo_dv = ln.get("theo_dai_van") or []
        raw_qh_ln = list(theo_dv[0].get("quan_he") or []) if theo_dv else []
        qh_nam_txt = _mo_ta_quan_he_nam(raw_qh_ln, f"{bam_id}|qh|{nam_so}", dem_4gram_10)

        doan_nam = f"{loi_ln.strip()}{ghi_chu_gv}{qh_nam_txt}"
        _gan_them_4gram(dem_4gram_10, doan_nam)

        dem_k_10 += 1
        mk_ln = f"K10.{dem_k_10}"
        k_c10.append({
            "ma": mk_ln,
            "chuong": 10,
            "muc": "Điểm nhấn từng năm",
            "loi": doan_nam,
            "canCu": f"lưu niên {can_chi_ln} ({nam_so}); {nc['can']} ngày; {tu_tru[2]['chi']} ngày",
            "canh": khop.CANH_THEO_CHUONG[10],
            "dieuKien": f"Lưu niên {nam_so} ({can_chi_ln}) mang thiên can {tt_ln}",
            "truong": {"y_luan_id": ln_id, "nguon": "; ".join(ln_item.get("nguon_can_cu") or []), "soat": "dat"},
            "moc": str(nam_so),
            "viecNenLam": str(ln_item.get("viec_nen_lam") or ""),
            "ly": str(ln_item.get("ly") or ""),
            "doChac": "xu hướng",
        })
        con_tung_nam.append({
            "ten": f"Năm {nam_so} ({can_chi_ln})",
            "khoi": [{"kieu": "doan", "text": doan_nam, "maK": [mk_ln]}],
            "con": [],
        })

        # Rút 2-3 cửa sổ lưu nguyệt nổi bật cho NamVan (tu/den cắt 5 ký tự DD/MM)
        cua_so_ln: list[dict[str, str]] = []
        for lm in (ln.get("luu_nguyet") or []):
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
        if not cua_so_ln and (ln.get("luu_nguyet") or []):
            lm0 = ln["luu_nguyet"][0]
            cua_so_ln.append({
                "tu": str(lm0.get("tu") or "")[:5],
                "den": str(lm0.get("den") or "")[:5],
                "y": f"Tháng {lm0['thang']} ({lm0['tiet']}, {lm0['can_chi']} - {lm0['thap_than_can']})",
            })

        nam_van_list.append({
            "nam": nam_so,
            "chuDe": f"{can_chi_ln} ({tt_ln}): {str(ln_item.get('ly') or loi_ln)}",
            "cuaSo": cua_so_ln,
            "viecNenLam": str(ln_item.get("viec_nen_lam") or ""),
        })

    # Tổng kết Chương 10
    dem_k_10 += 1
    mk_tk = f"K10.{dem_k_10}"
    tk_text = (
        f"Nhìn chung qua các năm từ {ds_ln[0]['nam'] if ds_ln else dac_trung.get('nam_xem', 2026)} trở đi, "
        f"mỗi lưu niên thay đổi trọng tâm giữa công việc, tích lũy và gia đình theo thiên can đại vận {dv_cc}. "
        f"Chủ động đối chiếu kế hoạch thực tế của cá nhân với nhịp từng năm giúp phân bổ sức lực hợp lý hơn."
    )
    k_c10.append({
        "ma": mk_tk,
        "chuong": 10,
        "muc": "Tổng kết",
        "loi": tk_text,
        "canCu": f"đại vận {dv_cc}; {nc['can']} ngày; {nl['chi']} tháng",
        "canh": khop.CANH_THEO_CHUONG[10],
        "dieuKien": f"Tổng hợp nhịp lưu niên trên nền đại vận {dv_cc}",
        "truong": {"y_luan_id": dv_item_id, "nguon": "; ".join(dv_item.get("nguon_can_cu") or []), "soat": "dat"},
        "doChac": "xu hướng",
    })

    chuong_phieu.append({
        "so": 10,
        "k": k_c10,
        "khongDu": list(KHONG_DU_MAC_DINH[10]),
    })
    chuong_bai.append({
        "so": 10,
        "ten": TEN_CHUONG_BT[10],
        "khoi": [],
        "muc": [
            {
                "ten": "Tổng quan nhịp chuyển vận",
                "khoi": [{"kieu": "doan", "text": mo_10_text, "maK": [mk_dv_mo]}],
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
    })

    loi_mo_ch1 = ""
    if chuong_phieu and chuong_phieu[0].get("k"):
        loi_mo_ch1 = re.split(r"(?<=[.!?])\s+", str(chuong_phieu[0]["k"][0].get("loi") or "").strip())[0].strip()
    net_chinh = khop_res["chan_dung"][0]["net"] if khop_res["chan_dung"] else ""
    tt_thang = (dac_trung.get("thap_than_lo") or {}).get("thang") or str(cach_uv.get("cach") or "cân bằng")
    nc_phieu = {
        "nhật chủ": f"{nc['can']} ({nc['hanh']} {nc['am_duong']})",
        "thân": str(nh.get("nhan_than_may") or "trung bình"),
        "hướng sinh hóa": f"Trội {nh.get('hanh_troi', nc['hanh'])}, trục tháng {nl['chi']} nghiêng về {tt_thang}",
        "biểu hiện": str(cach_uv.get("cach") or tt_thang),
        "điểm vướng": f"Thiếu nhẹ {', '.join(nh.get('hanh_yeu_khuyet') or [])}" if nh.get("hanh_yeu_khuyet") else "Các hành tương đối đều",
        "điều hậu": f"Sinh tháng {nl['chi']} ({nl['mua']})",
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
        "tieuDe": f"Bài luận nền Bát Tự — Nhật chủ {nc['can']}, tháng {nl['chi']}",
        "mo": _tao_muc_gioi_thieu(dac_trung, khop_res["so_y"]),
        "chuong": chuong_bai,
    }

    return {
        "phieu_luan": phieu_luan,
        "bai": bai,
    }
