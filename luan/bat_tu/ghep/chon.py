#!/usr/bin/env python3
"""Tầng chọn (3) cho Bát Tự nền: chấm điểm, xử mâu thuẫn cùng chủ đề và giới hạn mật độ từng chương."""
from __future__ import annotations

from collections import Counter
from typing import Any


GIOI_HAN_CHUONG = {
    1: 6,
    2: 4,
    3: 4,
    4: 4,
    5: 4,
    6: 3,
    7: 3,
    8: 4,
    9: 4,
}


def chon_theo_chuong(ung_vien: list[dict[str, Any]]) -> dict[int, list[dict[str, Any]]]:
    """Lọc mục đạt soát, khử trùng lặp, ghép ý trái cực cùng (chương, chủ đề) và giới hạn số mục/chương."""
    valid: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    for uv in ung_vien:
        uid = uv["id"]
        if uid in seen_ids:
            continue
        soat = (uv["item"].get("soat") or {})
        if soat.get("trung_thanh") != "dat":
            continue
        seen_ids.add(uid)
        valid.append({
            **uv,
            "doi_lap_kem": None,
            "da_xu_ly_mau_thuan": False,
        })

    theo_chuong: dict[int, list[dict[str, Any]]] = {c: [] for c in range(1, 10)}
    for x in valid:
        c = int(x["chuong"])
        if 1 <= c <= 9:
            theo_chuong[c].append(x)

    ket_qua: dict[int, list[dict[str, Any]]] = {}
    for c in range(1, 10):
        ds = theo_chuong[c]
        # Sắp xếp ưu tiên bat_buoc rồi tới điểm cao nhất
        ds.sort(key=lambda x: (1 if x.get("bat_buoc") else 0, float(x["diem"]), x["id"]), reverse=True)

        # Xử lý mâu thuẫn trong cùng (chuong, chu_de)
        theo_cd: dict[str, list[dict[str, Any]]] = {}
        for x in ds:
            theo_cd.setdefault(x["chu_de"], []).append(x)

        sau_ghep: list[dict[str, Any]] = []
        for cd, group in theo_cd.items():
            tots = [x for x in group if x["cuc"] == "tot"]
            xaus = [x for x in group if x["cuc"] == "xau"]
            others = [x for x in group if x["cuc"] not in ("tot", "xau")]

            if tots and xaus:
                drop_ids: set[str] = set()
                for t_item, x_item in zip(tots, xaus):
                    t_item["doi_lap_kem"] = x_item
                    t_item["da_xu_ly_mau_thuan"] = True
                    drop_ids.add(x_item["id"])
                # Loại xau dư hoặc tot dư trái cực còn lại chưa ghép để tránh đứng rời
                if len(xaus) > len(tots):
                    for x_extra in xaus[len(tots):]:
                        drop_ids.add(x_extra["id"])
                sau_ghep.extend([x for x in (tots + others) if x["id"] not in drop_ids])
            else:
                sau_ghep.extend(group)

        # Sắp xếp ưu tiên: BT.LOI -> BT.TH (tổ hợp động) -> bat_buoc khác -> điểm cao
        order_cuc = {"tot": 0, "hai_mat": 1, "trung": 2, "xau": 3}
        sau_ghep.sort(
            key=lambda x: (
                0 if x["id"].startswith("BT.LOI.") else (1 if x["id"].startswith("BT.TH.") else (2 if x.get("bat_buoc") else 3)),
                -float(x["diem"]),
                order_cuc.get(x["cuc"], 2),
                x["id"],
            )
        )

        # Giới hạn số lượng mỗi chương (luôn giữ BT.LOI và BT.TH.DH ưu tiên hàng đầu, khống chế tổng số đoạn)
        gioi_han = GIOI_HAN_CHUONG.get(c, 5)
        da_chon: list[dict[str, Any]] = []
        dem_cd = Counter()
        for x in sau_ghep:
            is_core = x["id"].startswith("BT.LOI.") or x["id"].startswith("BT.TH.DH.")
            if len(da_chon) >= gioi_han and not is_core:
                continue
            if not is_core and dem_cd[x["chu_de"]] >= 3:
                continue
            da_chon.append(x)
            dem_cd[x["chu_de"]] += 1

        ket_qua[c] = da_chon

    return ket_qua
