#!/usr/bin/env python3
"""Chuẩn bị gói tư liệu (kèm exact_quote gốc) cho 132 đoạn lõi và 200 câu bổ sung cung Mệnh."""
from __future__ import annotations

import importlib.util
import json
import sqlite3
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
KB_DB = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite")
MENH_JSONL = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "menh.jsonl"
THE_SAO_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "132_the_sao.json"
DAC_TRUNG_50 = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json"
OUT_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet"

CHINH_TINH = {
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
}
CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]


def load_modules():
    spec_cd = importlib.util.spec_from_file_location("chuyen_doi", REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "chuyen_doi.py")
    cd = importlib.util.module_from_spec(spec_cd)
    spec_cd.loader.exec_module(cd)
    tvdsl = cd.load_tvdsl()
    return cd, tvdsl


def is_pure_core_cond(cond: dict) -> bool:
    """Ý luận chỉ dùng chính tinh tọa thủ, trạng thái chính tinh, chi, Vô Chính Diệu, đơn thủ, âm dương cung."""
    allowed_ops = {"toa_thu", "don_thu", "vo_chinh_dieu", "chi", "trang_thai", "sang_sua_chinh_tinh"}
    for a in cond.get("all") or []:
        op = a.get("op")
        if op not in allowed_ops:
            return False
        if op == "toa_thu" and not all(s in CHINH_TINH for s in a.get("stars", [])):
            return False
        if op == "trang_thai" and a.get("star") not in CHINH_TINH:
            return False
    return True


def make_synthetic_core_chart(ts: dict, tvdsl):
    menh_idx = CHI.index(ts["chi"])
    doi_idx = (menh_idx + 6) % 12
    cung = []
    for i in range(12):
        stars = []
        if i == menh_idx:
            stars = [{"ten": s["ten"], "mieuVuong": s["trang_thai"], "tuHoa": None} for s in ts["chinh_tinh"]]
        elif i == doi_idx:
            stars = [{"ten": s["ten"], "mieuVuong": s["trang_thai"], "tuHoa": None} for s in ts["doi_cung_chinh_tinh"]]
        cung.append({"viTri": i, "tuanTrung": False, "trietLo": False, "sao": stars})
    raw = {
        "cung": cung,
        "cungMenh": menh_idx,
        "cungThan": menh_idx,
        "gioiTinh": "Nam",
        "canChiNam": "Giáp Tý",
        "amDuongMenh": "Dương Nam",
        "banMenhNapAm": "Hải Trung Kim",
        "tenCuc": "Thủy Nhị Cục",
        "gioSinh": "Tý",
    }
    return tvdsl.Chart(raw)


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    cd, tvdsl = load_modules()

    yl_list = [json.loads(ln) for ln in MENH_JSONL.read_text(encoding="utf-8").splitlines() if ln.strip()]
    the_sao = json.loads(THE_SAO_PATH.read_text(encoding="utf-8"))["the_sao"]
    dt50 = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))["la_so"]

    # Tải exact_quote và tên sách cho tất cả rule_id liên quan
    all_rids = sorted({rid for y in yl_list for rid in y["luat"]})
    conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
    rule_info = {}
    for i in range(0, len(all_rids), 500):
        batch = all_rids[i : i + 500]
        q = ",".join("?" for _ in batch)
        for rid, eq, dtitle in conn.execute(
            f"SELECT r.rule_id, r.exact_quote, d.title FROM rules r LEFT JOIN documents d ON d.doc_id=r.doc_id WHERE r.rule_id IN ({q})",
            batch,
        ):
            rule_info[rid] = {"quote": (eq or "")[:220], "sach": dtitle or ""}
    conn.close()

    core_yl = [y for y in yl_list if is_pure_core_cond(y["dieu_kien"])]
    sup_yl = [y for y in yl_list if not is_pure_core_cond(y["dieu_kien"])]
    print(f"CORE_YL={len(core_yl)}, SUP_YL={len(sup_yl)}")

    # 1. Gói cho 132 thế sao
    core_packets = []
    for ts in the_sao:
        ch = make_synthetic_core_chart(ts, tvdsl)
        menh_idx = ch.palace_index("Mệnh")
        matched = []
        for y in core_yl:
            res = tvdsl.match(y["dieu_kien"], ch)
            if res and menh_idx in res:
                matched.append(y)
        # Nếu Vô Chính Diệu, lấy thêm ý của bộ sao đối cung để viết hướng mượn nét
        doi_matched = []
        if ts["vo_chinh_dieu"] and ts["doi_cung_chinh_tinh"]:
            doi_idx = (menh_idx + 6) % 12
            # Tạo chart giả đặt bộ sao đối cung vào Mệnh để tra các ý tính chất của bộ sao mượn
            ts_doi = {
                "chi": ts["doi_cung_chi"],
                "chinh_tinh": ts["doi_cung_chinh_tinh"],
                "doi_cung_chinh_tinh": [],
            }
            ch_doi = make_synthetic_core_chart(ts_doi, tvdsl)
            idx_doi_menh = ch_doi.palace_index("Mệnh")
            for y in core_yl:
                if any(a.get("op") == "vo_chinh_dieu" for a in y["dieu_kien"]["all"]):
                    continue
                res = tvdsl.match(y["dieu_kien"], ch_doi)
                if res and idx_doi_menh in res:
                    doi_matched.append(y)

        # Sắp xếp ưu tiên nhiều sách + độ cụ thể, lấy tối đa 10 ý tiêu biểu cho mỗi thế sao
        matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"]), len(y["luat"])), reverse=True)
        doi_matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"])), reverse=True)
        sel = matched[:10]
        if ts["vo_chinh_dieu"]:
            sel = (matched[:5] + doi_matched[:6])[:10]

        core_packets.append({
            "id": ts["id"],
            "chi": ts["chi"],
            "vo_chinh_dieu": ts["vo_chinh_dieu"],
            "chinh_tinh": ts["chinh_tinh"],
            "doi_cung_chi": ts["doi_cung_chi"],
            "doi_cung_chinh_tinh": ts["doi_cung_chinh_tinh"],
            "y_luan_khop": [
                {
                    "y_luan_id": y["id"],
                    "chu_de": y["chu_de"],
                    "cuc": y["cuc"],
                    "tom_y": y["tom_y"],
                    "rule_ids": y["luat"][:6],
                    "quotes": [rule_info[rid]["quote"] for rid in y["luat"][:2] if rid in rule_info],
                }
                for y in sel
            ],
        })

    # Chia 132 thành 4 lô x 33
    for bi in range(4):
        chunk = core_packets[bi * 33 : (bi + 1) * 33]
        (OUT_DIR / f"core_batch_{bi+1}.json").write_text(json.dumps(chunk, ensure_ascii=False, indent=2), encoding="utf-8")

    # 2. Chọn 200 ý bổ sung điểm cao nhất + khớp nhiều trên 50 lá số giả
    charts_50 = [cd.tao_chart(x, tvdsl) for x in dt50]
    match_cnt = Counter()
    for ch in charts_50:
        m_idx = ch.palace_index("Mệnh")
        for y in sup_yl:
            res = tvdsl.match(y["dieu_kien"], ch)
            if res and m_idx in res:
                match_cnt[y["id"]] += 1

    # Chấm điểm chọn top 200: ưu tiên có khớp trên 50 lá số giả (>=1), nhiều sách, có sao phụ/Tứ Hóa/Tuần/Triệt
    def sup_rank(y: dict) -> tuple:
        hits = match_cnt[y["id"]]
        ops = {a.get("op") for a in y["dieu_kien"]["all"]}
        has_key_op = int(bool(ops & {"tuan", "triet", "tuan_hoac_triet", "hoa", "gap_hoa", "chieu", "giap", "nhom"}))
        return (
            1 if hits > 0 else 0,
            min(hits, 15) * 0.4 + y["diem_uu_tien"] + has_key_op * 1.2,
            y["so_sach"],
            len(y["luat"]),
        )

    sup_sorted = sorted(sup_yl, key=sup_rank, reverse=True)
    top_200 = sup_sorted[:200]
    print(f"TOP_200_HITS_IN_50_CHARTS: {sum(1 for y in top_200 if match_cnt[y['id']] > 0)}/200 khớp trên 50 lá số giả")

    # Kiểm phủ trên 50 lá số giả: mỗi lá số khớp được bao nhiêu ý trong top 200?
    per_chart_hits = []
    for ch in charts_50:
        m_idx = ch.palace_index("Mệnh")
        c_hit = sum(1 for y in top_200 if (tvdsl.match(y["dieu_kien"], ch) or []) and m_idx in tvdsl.match(y["dieu_kien"], ch))
        per_chart_hits.append(c_hit)
    print(f"PER_CHART_SUP_HITS (min/avg/max): {min(per_chart_hits)} / {round(sum(per_chart_hits)/50, 1)} / {max(per_chart_hits)}")

    sup_packets = [
        {
            "id": y["id"],
            "chu_de": y["chu_de"],
            "cuc": y["cuc"],
            "muc": y["muc"],
            "loai": y["loai"],
            "so_sach": y["so_sach"],
            "dieu_kien": y["dieu_kien"],
            "tom_y": y["tom_y"],
            "rule_ids": y["luat"],
            "quotes": [rule_info[rid]["quote"] for rid in y["luat"][:3] if rid in rule_info],
        }
        for y in top_200
    ]
    for bi in range(4):
        chunk = sup_packets[bi * 50 : (bi + 1) * 50]
        (OUT_DIR / f"sup_batch_{bi+1}.json").write_text(json.dumps(chunk, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"GOI_VIET_OK -> {OUT_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
