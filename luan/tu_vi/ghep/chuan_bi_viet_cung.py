#!/usr/bin/env python3
"""WP6 Bước 2a: Chuẩn bị gói tư liệu viết lời (core 144 thế sao + sup <=120) cho từng cung trong 11 cung còn lại."""
from __future__ import annotations

import argparse
import importlib.util
import json
import sqlite3
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cung_meta  # noqa: E402

KB_DB = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite")
Y_LUAN_DIR = REPO_ROOT / "luan" / "tu_vi" / "y_luan"
THE_SAO_144_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "144_the_sao.json"
DAC_TRUNG_50 = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json"
OUT_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet_wp6"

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


def make_synthetic_palace_chart(palace_ten: str, ts_chi: str, chinh_tinh: list[dict], doi_cung_chinh_tinh: list[dict], tvdsl):
    p_idx = CHI.index(ts_chi)
    p_off = tvdsl.PALACES.index(palace_ten)
    menh_idx = (p_idx - p_off) % 12
    doi_idx = (p_idx + 6) % 12
    cung = []
    for i in range(12):
        stars = []
        if i == p_idx:
            stars = [{"ten": s["ten"], "mieuVuong": s["trang_thai"], "tuHoa": None} for s in chinh_tinh]
        elif i == doi_idx:
            stars = [{"ten": s["ten"], "mieuVuong": s["trang_thai"], "tuHoa": None} for s in doi_cung_chinh_tinh]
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
    return tvdsl.Chart(raw), p_idx


def _compatible_with_pattern(y: dict, star_state: dict[str, str | None], chi_val: str) -> bool:
    for a in y["dieu_kien"].get("all") or []:
        op = a.get("op")
        if op == "chi" and chi_val not in (a.get("in") or []):
            return False
        if op == "trang_thai":
            st = star_state.get(a.get("star"))
            if st and st not in (a.get("in") or []):
                return False
    return True


def prepare_one_palace(meta: dict, cd, tvdsl, the_sao_list: list[dict], charts_50: list, max_sup: int = 120) -> dict:
    slug = meta["slug"]
    ten = meta["ten"]
    id_slug = meta["id_slug"]
    yl_path = Y_LUAN_DIR / f"{slug}.jsonl"
    if not yl_path.exists():
        raise FileNotFoundError(f"Thiếu {yl_path}. Chạy gom_y_luan_12_cung.py --write trước.")

    yl_list = [json.loads(ln) for ln in yl_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
    all_rids = sorted({int(rid) for y in yl_list for rid in y["luat"]})
    conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
    rule_info = {}
    for i in range(0, len(all_rids), 500):
        batch = all_rids[i : i + 500]
        q = ",".join("?" for _ in batch)
        for rid, eq, dtitle in conn.execute(
            f"SELECT r.rule_id, r.exact_quote, d.title FROM rules r LEFT JOIN documents d ON d.doc_id=r.doc_id WHERE r.rule_id IN ({q})",
            batch,
        ):
            rule_info[int(rid)] = {"quote": (eq or "")[:240], "sach": dtitle or ""}
    conn.close()

    core_yl = [y for y in yl_list if is_pure_core_cond(y["dieu_kien"])]
    sup_yl = [y for y in yl_list if not is_pure_core_cond(y["dieu_kien"])]

    out_dir = OUT_BASE / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    core_packets = []
    fallback_used = 0
    zero_rids = 0

    for ts in the_sao_list:
        core_id = ts["id"].replace("TV.MENH.LOI.", f"TV.{id_slug}.LOI.", 1)
        ch, p_idx = make_synthetic_palace_chart(ten, ts["chi"], ts["chinh_tinh"], ts["doi_cung_chinh_tinh"], tvdsl)
        matched = [y for y in core_yl if (tvdsl.match(y["dieu_kien"], ch) or []) and p_idx in tvdsl.match(y["dieu_kien"], ch)]

        doi_matched = []
        if ts["vo_chinh_dieu"] and ts["doi_cung_chinh_tinh"]:
            ch_doi, idx_doi = make_synthetic_palace_chart(ten, ts["doi_cung_chi"], ts["doi_cung_chinh_tinh"], [], tvdsl)
            for y in core_yl:
                if any(a.get("op") == "vo_chinh_dieu" for a in y["dieu_kien"]["all"]):
                    continue
                res = tvdsl.match(y["dieu_kien"], ch_doi)
                if res and idx_doi in res:
                    doi_matched.append(y)

        matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"]), len(y["luat"])), reverse=True)
        doi_matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"])), reverse=True)

        sel = (matched[:4] + doi_matched[:6])[:8] if ts["vo_chinh_dieu"] else matched[:8]

        # Dự phòng có căn cứ nếu chưa có ý pure_core khớp trực tiếp (không bao giờ để rule_ids rỗng)
        used_fb = False
        if not sel:
            target_stars = ts["doi_cung_chinh_tinh"] if ts["vo_chinh_dieu"] else ts["chinh_tinh"]
            target_chi = ts["doi_cung_chi"] if ts["vo_chinh_dieu"] else ts["chi"]
            star_names = {s["ten"] for s in target_stars}
            star_state = {s["ten"]: s.get("trang_thai") for s in target_stars}
            cands = []
            for y in yl_list:
                toa_stars = {s for a in y["dieu_kien"]["all"] if a.get("op") == "toa_thu" for s in a.get("stars", [])}
                if not (toa_stars & star_names):
                    continue
                if not _compatible_with_pattern(y, star_state, target_chi):
                    continue
                both = len(toa_stars & star_names)
                cands.append((both, -len(y["dieu_kien"]["all"]), y["so_sach"], len(y["luat"]), y))
            cands.sort(key=lambda x: x[:4], reverse=True)
            sel = [x[4] for x in cands[:6]]
            used_fb = True
            fallback_used += 1

        if not sel:
            zero_rids += 1

        core_packets.append({
            "id": core_id,
            "cung_slug": slug,
            "cung_ten": ten,
            "xung_ho": meta["xung_ho"],
            "chu_de_chinh": meta["chu_de_chinh"],
            "chi": ts["chi"],
            "vo_chinh_dieu": ts["vo_chinh_dieu"],
            "chinh_tinh": ts["chinh_tinh"],
            "doi_cung_chi": ts["doi_cung_chi"],
            "doi_cung_chinh_tinh": ts["doi_cung_chinh_tinh"],
            "fallback_used": used_fb,
            "y_luan_khop": [
                {
                    "y_luan_id": y["id"],
                    "chu_de": y["chu_de"],
                    "cuc": y["cuc"],
                    "tom_y": y["tom_y"],
                    "dieu_kien": y["dieu_kien"]["all"],
                    "rule_ids": y["luat"][:6],
                    "quotes": [rule_info[int(rid)]["quote"] for rid in y["luat"][:2] if int(rid) in rule_info],
                }
                for y in sel
            ],
        })

    # Chọn tối đa max_sup ý bổ sung ưu tiên khớp nhiều trên 50 lá số giả
    match_cnt = Counter()
    for ch in charts_50:
        p_idx = ch.palace_index(ten)
        for y in sup_yl:
            res = tvdsl.match(y["dieu_kien"], ch)
            if res and p_idx in res:
                match_cnt[y["id"]] += 1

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

    top_sup = sorted(sup_yl, key=sup_rank, reverse=True)[:max_sup]
    sup_packets = [
        {
            "id": y["id"],
            "cung_slug": slug,
            "cung_ten": ten,
            "xung_ho": meta["xung_ho"],
            "chu_de": y["chu_de"],
            "cuc": y["cuc"],
            "muc": y["muc"],
            "loai": y["loai"],
            "so_sach": y["so_sach"],
            "hits_50": match_cnt[y["id"]],
            "dieu_kien": y["dieu_kien"],
            "tom_y": y["tom_y"],
            "rule_ids": y["luat"],
            "quotes": [rule_info[int(rid)]["quote"] for rid in y["luat"][:3] if int(rid) in rule_info],
        }
        for y in top_sup
    ]

    (out_dir / "core_packets.json").write_text(json.dumps(core_packets, ensure_ascii=False, indent=2), encoding="utf-8")
    (out_dir / "sup_packets.json").write_text(json.dumps(sup_packets, ensure_ascii=False, indent=2), encoding="utf-8")

    # Kiểm phủ trên 50 lá số giả
    sup_hits = []
    for ch in charts_50:
        p_idx = ch.palace_index(ten)
        sup_hits.append(sum(1 for y in top_sup if (tvdsl.match(y["dieu_kien"], ch) or []) and p_idx in tvdsl.match(y["dieu_kien"], ch)))

    stat = {
        "slug": slug,
        "ten": ten,
        "core_total": len(core_packets),
        "core_fallback": fallback_used,
        "core_zero_rids": zero_rids,
        "sup_pool": len(sup_yl),
        "sup_selected": len(sup_packets),
        "sup_hits_in_50": sum(1 for s in sup_packets if s["hits_50"] > 0),
        "per_chart_sup_min": min(sup_hits),
        "per_chart_sup_avg": round(sum(sup_hits) / len(sup_hits), 1),
        "per_chart_sup_max": max(sup_hits),
    }
    print(f"PREP_CUNG {slug:10s}: core=144 (fb={fallback_used:2d}, zero={zero_rids}) | sup={len(sup_packets):3d}/{len(sup_yl):3d} (hits50={stat['sup_hits_in_50']:3d}, per_chart={stat['per_chart_sup_min']}/{stat['per_chart_sup_avg']}/{stat['per_chart_sup_max']})")
    return stat


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cung", help="Slug của cung (vd: quan_loc)")
    ap.add_argument("--all", action="store_true", help="Chuẩn bị cho cả 11 cung")
    ap.add_argument("--max-sup", type=int, default=120)
    args = ap.parse_args()

    if not args.all and not args.cung:
        ap.error("Cần truyền --cung <slug> hoặc --all")

    cd, tvdsl = load_modules()
    the_sao_list = json.loads(THE_SAO_144_PATH.read_text(encoding="utf-8"))["the_sao"]
    dt50 = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))["la_so"]
    charts_50 = [cd.tao_chart(x, tvdsl) for x in dt50]

    targets = cung_meta.CUNG_11_SAU_MENH if args.all else [cung_meta.CUNG_BY_SLUG[args.cung]]
    stats = [prepare_one_palace(m, cd, tvdsl, the_sao_list, charts_50, max_sup=args.max_sup) for m in targets]
    if any(s["core_zero_rids"] > 0 for s in stats):
        print("LOI_CHUAN_BI: Có thế sao thiếu hoàn toàn rule_ids gốc!")
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
