#!/usr/bin/env python3
"""Tầng chọn (3) theo 04 mục 7: chấm điểm, xử mâu thuẫn, giới hạn tối đa 6 câu bổ sung cho Mệnh."""
from __future__ import annotations

import json
import math
from collections import Counter

CHINH_TINH = {
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
}
CAT_SAT_TRONG_YEU = {
    "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp",
    "Văn Xương", "Văn Khúc", "Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt",
}


def tinh_diem(y: dict) -> float:
    atoms = y.get("dieu_kien", {}).get("all") or []
    do_cu_the = max(1, len(atoms))
    do_ung_ho = 1.0 + math.log2(max(1, int(y.get("so_sach", 1))))
    ops = {a.get("op") for a in atoms}
    has_chinh = any(
        (a.get("op") == "toa_thu" and any(s in CHINH_TINH for s in a.get("stars", [])))
        or (a.get("op") in ("trang_thai", "don_thu") and a.get("star") in CHINH_TINH)
        for a in atoms
    )
    has_key = bool(ops & {"hoa", "gap_hoa", "tuan", "triet", "tuan_hoac_triet", "nhom"}) or any(
        a.get("op") in ("toa_thu", "chieu")
        and any(s in CAT_SAT_TRONG_YEU for s in (a.get("stars") or [a.get("star")]))
        for a in atoms
    )
    do_noi = 1.5 if has_chinh else (1.2 if has_key else 1.0)
    return round(do_cu_the * do_ung_ho * do_noi, 4)


def _atom_set(y: dict) -> set[str]:
    return {json.dumps(a, ensure_ascii=False, sort_keys=True) for a in (y.get("dieu_kien", {}).get("all") or [])}


_HEADCOUNT_HIGH = ("đông con", "nhiều con", "đông anh chị em", "nhiều anh chị em", "năm anh em", "nhiều thành viên")
_HEADCOUNT_LOW = ("ít con", "hiếm muộn", "không con", "ít anh chị em", "không có anh chị em", "thưa vắng")
_ACCUM_HIGH = (
    "dễ tích lũy", "tích lũy tài chính", "tích lũy tài sản", "tích lũy dần", "tích lũy được",
    "khéo tích lũy", "giỏi giữ", "khéo giữ", "giữ vững tiền", "giữ gìn tiền bạc", "giữ gìn tài sản",
    "cầm giữ tiền bạc", "tài sản bền lâu", "giữ được lâu bền", "dễ trở nên giàu có", "tạo dựng sự khá giả",
    "gây dựng khối tài sản lớn", "vừa ý về chuyện tiền bạc", "hài lòng suốt quãng đời",
    "từ trung niên trở đi sẽ như ý", "ổn định và vừa lòng", "tạo dựng nhà cửa khá dễ dàng",
    "sở hữu rất nhiều đất đai", "cơ ngơi đẹp đẽ, cao rộng",
)
_ACCUM_LOW = (
    "khó tích lũy", "khó tích tụ", "khó để tích góp", "khó giữ bền", "khó giữ được lâu", "khó lòng giữ lại",
    "không giữ được lâu", "không giữ nổi", "chẳng giữ nổi", "trắng tay", "túng thiếu", "nghèo túng",
    "nghèo khó", "cảnh túng quẫn", "hao hụt liên miên", "nguồn tiền tích lũy bị suy giảm",
    "vừa đủ trang trải ăn uống qua ngày", "vừa đủ ăn qua ngày", "buổi đầu dựng nhà gặp nhiều trắc trở",
)
_INHERIT_HIGH = ("thừa hưởng", "hưởng phần cơ ngơi", "di sản gia đình", "cha mẹ để lại", "tổ tiên truyền lại", "tổ tiên để lại")
_INHERIT_LOW = ("không truyền lại", "không truyền sang", "không được thừa hưởng", "khó hưởng tài sản", "không được hưởng cơ ngơi")
_CLASH_AXES = ((_HEADCOUNT_HIGH, _HEADCOUNT_LOW), (_ACCUM_HIGH, _ACCUM_LOW), (_INHERIT_HIGH, _INHERIT_LOW))


def _item_text_blob(item: dict) -> str:
    tom = str((item.get("y") or {}).get("tom_y") or "")
    lois = " ".join(str(x) for x in ((item.get("loi") or {}).get("loi") or []))
    return f"{tom} {lois}".lower()


def _is_direct_clash(a: dict, b: dict) -> bool:
    ta, tb = _item_text_blob(a), _item_text_blob(b)
    for hi_kw, lo_kw in _CLASH_AXES:
        a_hi = any(k in ta for k in hi_kw)
        a_lo = any(k in ta for k in lo_kw)
        b_hi = any(k in tb for k in hi_kw)
        b_lo = any(k in tb for k in lo_kw)
        if (a_hi and b_lo) or (a_lo and b_hi):
            return True
    return False


def _words(s: str) -> set[str]:
    return {w.lower() for w in s.split() if len(w) > 2}


def chon_cung(sup_matched: list[dict], *, max_cau: int = 4, max_moi_chu_de: int = 2) -> list[dict]:
    """Xử lý mâu thuẫn, loại trùng nghĩa và giới hạn số câu bổ sung cho một cung."""
    # Chỉ nhận mục đã soát dat (theo 04 mục 6 và 9.2)
    valid = []
    for item in sup_matched:
        soat = item["loi"].get("soat") or {}
        if soat.get("trung_thanh") != "dat":
            continue
        y = item["y_luan"]
        valid.append({
            "y": y,
            "loi": item["loi"],
            "diem": tinh_diem(y),
            "atoms": _atom_set(y),
            "chu_de": y["chu_de"],
            "cuc": y["cuc"],
            "loai": y["loai"],
            "caveats": [],
            "doi_lap_kem": None,
            "da_xu_ly_mau_thuan": False,
        })

    # 0. EXCEPTION chặn BASE toàn cục (xuyên chu_de) nếu cùng tập điều kiện con hoặc dùng chung rule_id gốc
    excs_all = [x for x in valid if x["loai"] == "EXCEPTION"]
    bases_all = [x for x in valid if x["loai"] == "BASE"]
    bo_global_ids = set()
    for e in excs_all:
        e_rids = set(e["y"].get("luat") or [])
        for b in bases_all:
            b_rids = set(b["y"].get("luat") or [])
            if b["atoms"].issubset(e["atoms"]) or (e_rids & b_rids):
                bo_global_ids.add(b["y"]["id"])
    valid = [x for x in valid if x["y"]["id"] not in bo_global_ids]

    # Nhóm theo chu_de để xử mâu thuẫn trong cùng (cung, chu_de)
    theo_cd: dict[str, list[dict]] = {}
    for x in valid:
        theo_cd.setdefault(x["chu_de"], []).append(x)

    ung_vien: list[dict] = []
    for cd, ds in theo_cd.items():
        # 1. EXCEPTION thắng BASE nếu atoms(BASE) subset atoms(EXCEPTION)
        excs = [x for x in ds if x["loai"] == "EXCEPTION"]
        bases = [x for x in ds if x["loai"] == "BASE"]
        cavs = [x for x in ds if x["loai"] == "CAVEAT"]

        bo_base_ids = set()
        for e in excs:
            for b in bases:
                if b["atoms"].issubset(e["atoms"]):
                    bo_base_ids.add(b["y"]["id"])
        giu = [x for x in (bases + excs) if x["y"]["id"] not in bo_base_ids]

        # 2. Khử trùng cùng nghĩa (tom_y gần giống nhau): giữ điểm cao hơn, gộp rule_ids
        giu.sort(key=lambda x: x["diem"], reverse=True)
        dedup: list[dict] = []
        for x in giu:
            w_x = _words(x["y"]["tom_y"])
            dup_target = None
            for d in dedup:
                if d["cuc"] == x["cuc"]:
                    w_d = _words(d["y"]["tom_y"])
                    inter = len(w_x & w_d)
                    if inter / max(1, min(len(w_x), len(w_d))) >= 0.72:
                        dup_target = d
                        break
            if dup_target is not None:
                merged_rids = list(dict.fromkeys(dup_target["y"]["luat"] + x["y"]["luat"]))
                dup_target["y"] = {**dup_target["y"], "luat": merged_rids, "so_sach": max(dup_target["y"]["so_sach"], x["y"]["so_sach"])}
            else:
                dedup.append(x)

        # 3. Gắn CAVEAT sau ý điểm cao nhất trong cùng chủ đề
        if cavs and dedup:
            dedup[0]["caveats"].extend(cavs[:1])
            dedup[0]["da_xu_ly_mau_thuan"] = True
        elif cavs and not dedup:
            dedup.extend(cavs[:1])

        # 4. Hai ý trái cực (tot vs xau) cùng chủ đề:
        #    4a. Loại xung đột trực diện về số lượng con/anh em (giữ bên điểm cao hơn)
        #    4b. Ghép cặp hai mặt 1-1 cho phần còn lại, bảo đảm không còn cặp (tot, xau) đứng rời
        tots = [x for x in dedup if x["cuc"] == "tot"]
        xaus = [x for x in dedup if x["cuc"] == "xau"]
        if tots and xaus:
            drop_ids: set[str] = set()
            for t_item in tots:
                if t_item["y"]["id"] in drop_ids:
                    continue
                for x_item in xaus:
                    if x_item["y"]["id"] in drop_ids:
                        continue
                    if _is_direct_clash(t_item, x_item):
                        if x_item["diem"] >= t_item["diem"]:
                            drop_ids.add(t_item["y"]["id"])
                            break
                        drop_ids.add(x_item["y"]["id"])

            rem_tots = [x for x in tots if x["y"]["id"] not in drop_ids and not x.get("da_xu_ly_mau_thuan")]
            rem_xaus = [x for x in xaus if x["y"]["id"] not in drop_ids and not x.get("da_xu_ly_mau_thuan")]
            if rem_tots and rem_xaus:
                for t_item, x_item in zip(rem_tots, rem_xaus):
                    t_item["doi_lap_kem"] = x_item
                    t_item["da_xu_ly_mau_thuan"] = True
                    drop_ids.add(x_item["y"]["id"])
                # Nếu vẫn còn xau đứng rời khi còn tot chưa ghép đôi, loại xau dư để tránh mâu thuẫn đứng rời
                if any(t["y"]["id"] not in drop_ids and not t.get("da_xu_ly_mau_thuan") for t in rem_tots):
                    for x_item in rem_xaus:
                        drop_ids.add(x_item["y"]["id"])
                elif len(rem_xaus) > len(rem_tots) and any(t["y"]["id"] not in drop_ids and t["cuc"] == "tot" and not t.get("da_xu_ly_mau_thuan") for t in tots):
                    for x_item in rem_xaus[len(rem_tots):]:
                        drop_ids.add(x_item["y"]["id"])

            dedup = [x for x in dedup if x["y"]["id"] not in drop_ids]

        ung_vien.extend(dedup)

    # Sắp xếp toàn cục: ưu tiên tot -> hai_mat -> trung -> xau trong cùng dải điểm, tổng thể lấy điểm cao nhất
    ung_vien.sort(key=lambda x: x["diem"], reverse=True)
    da_chon: list[dict] = []
    dem_cd = Counter()
    for x in ung_vien:
        if len(da_chon) >= max_cau:
            break
        if dem_cd[x["chu_de"]] >= max_moi_chu_de:
            continue
        da_chon.append(x)
        dem_cd[x["chu_de"]] += 1

    # Dàn thứ tự: tot -> hai_mat -> trung -> xau (04 mục 7.4)
    order_cuc = {"tot": 0, "hai_mat": 1, "trung": 2, "xau": 3}
    da_chon.sort(key=lambda x: (order_cuc.get(x["cuc"], 2), -x["diem"]))
    return da_chon


def chon_menh(sup_matched: list[dict], *, max_cau: int = 6, max_moi_chu_de: int = 2) -> list[dict]:
    return chon_cung(sup_matched, max_cau=max_cau, max_moi_chu_de=max_moi_chu_de)
