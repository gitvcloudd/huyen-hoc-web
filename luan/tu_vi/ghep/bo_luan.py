#!/usr/bin/env python3
"""Điểm vào bộ luận nền lát mỏng cung Mệnh (WP5)."""
from __future__ import annotations

import argparse
import json
import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import chon  # noqa: E402
import cung_meta  # noqa: E402
import khop  # noqa: E402
import viet  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
KB_DB = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite")
CAN_CU_CACHE = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "can_cu_menh.json"
CAN_CU_12_CACHE = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "can_cu_12_cung.json"


def load_can_cu_map() -> dict[int, dict]:
    if CAN_CU_CACHE.exists():
        raw = json.loads(CAN_CU_CACHE.read_text(encoding="utf-8"))
        return {int(k): v for k, v in raw.items()}
    return {}


def build_can_cu_cache(dl: khop.DuLieuMenh) -> dict[int, dict]:
    rids = set()
    for m in dl.doan_loi.values():
        rids.update(int(x) for x in (m.get("rule_ids") or []))
    for m in dl.cau_bo_sung.values():
        y = dl.y_luan.get(m["id"])
        if y:
            rids.update(int(x) for x in y["luat"])
    rids_list = sorted(rids)
    conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
    out = {}
    for i in range(0, len(rids_list), 500):
        batch = rids_list[i : i + 500]
        q = ",".join("?" for _ in batch)
        for rid, pal, sj, br, mj, eq, dtitle, pref in conn.execute(
            f"""SELECT r.rule_id, r.palace, r.stars_json, r.branch, r.modifiers_json,
                       r.exact_quote, d.title, c.page_ref
                FROM rules r
                LEFT JOIN documents d ON d.doc_id = r.doc_id
                LEFT JOIN chunks c ON c.chunk_id = r.chunk_id
                WHERE r.rule_id IN ({q})""",
            batch,
        ):
            out[rid] = {
                "rule_id": rid,
                "sach": dtitle or "",
                "trang": pref or "",
                "cung": pal or "Mệnh",
                "sao": json.loads(sj or "[]"),
                "chi": br,
                "dieu_kien_phu": json.loads(mj or "[]"),
                "exact_quote": eq or "",
            }
    conn.close()
    CAN_CU_CACHE.write_text(json.dumps({str(k): v for k, v in out.items()}, ensure_ascii=False, indent=2), encoding="utf-8")
    return out


class BoLuanMenh:
    def __init__(self, refresh_cache: bool = False):
        self.dl = khop.DuLieuMenh()
        self.cau_noi = viet.load_cau_noi()
        self.can_cu = build_can_cu_cache(self.dl) if (refresh_cache or not CAN_CU_CACHE.exists()) else load_can_cu_map()

    def luan_mot_la_so(self, dac_trung: dict) -> dict:
        k_res = khop.khop_menh(dac_trung, self.dl)
        da_chon = chon.chon_menh(k_res["sup_matched"], max_cau=6, max_moi_chu_de=2)
        chuong = viet.viet_menh(dac_trung["ma"], k_res, da_chon, self.can_cu, self.cau_noi)
        return {
            "ma": dac_trung["ma"],
            "phai": "nam_phai",
            "phien_ban": "0.1-menh",
            "dac_trung": dac_trung,
            "chuong": [chuong],
        }


def build_can_cu_12_cache(dl_map: dict[str, khop.DuLieuCung]) -> dict[int, dict]:
    rids = set()
    for dl in dl_map.values():
        for m in dl.doan_loi.values():
            rids.update(int(x) for x in (m.get("rule_ids") or []))
        for m in dl.cau_bo_sung.values():
            y = dl.y_luan.get(m["id"])
            if y:
                rids.update(int(x) for x in y["luat"])
    rids_list = sorted(rids)
    conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
    out = {}
    for i in range(0, len(rids_list), 500):
        batch = rids_list[i : i + 500]
        q = ",".join("?" for _ in batch)
        for rid, pal, sj, br, mj, eq, dtitle, pref in conn.execute(
            f"""SELECT r.rule_id, r.palace, r.stars_json, r.branch, r.modifiers_json,
                       r.exact_quote, d.title, c.page_ref
                FROM rules r
                LEFT JOIN documents d ON d.doc_id = r.doc_id
                LEFT JOIN chunks c ON c.chunk_id = r.chunk_id
                WHERE r.rule_id IN ({q})""",
            batch,
        ):
            out[int(rid)] = {
                "rule_id": int(rid),
                "sach": dtitle or "",
                "trang": pref or "",
                "cung": pal or "",
                "sao": json.loads(sj or "[]"),
                "chi": br,
                "dieu_kien_phu": json.loads(mj or "[]"),
                "exact_quote": eq or "",
            }
    conn.close()
    CAN_CU_12_CACHE.write_text(json.dumps({str(k): v for k, v in out.items()}, ensure_ascii=False, indent=2), encoding="utf-8")
    return out


class BoLuanTuVi:
    def __init__(self, cung_slugs: list[str] | None = None, *, include_tong_quan: bool = True, refresh_cache: bool = False):
        self.metas = [cung_meta.CUNG_BY_SLUG[s] for s in (cung_slugs or [c["slug"] for c in cung_meta.CUNG_12])]
        self.include_tong_quan = include_tong_quan
        lint_mod = khop._load_mod("lint_chu", khop.LINT_PATH)
        cd_mod = khop._load_mod("chuyen_doi", khop.CHUYEN_DOI_PATH)
        tvdsl = cd_mod.load_tvdsl()
        the_sao_path = khop.THE_SAO_144_PATH if khop.THE_SAO_144_PATH.exists() else khop.THE_SAO_132_PATH
        the_sao_list = json.loads(the_sao_path.read_text(encoding="utf-8"))["the_sao"]
        self.cd_mod = cd_mod
        self.tvdsl = tvdsl
        self.dl_map = {
            m["slug"]: khop.DuLieuCung(m, lint_mod=lint_mod, cd_mod=cd_mod, tvdsl=tvdsl, the_sao_list=the_sao_list)
            for m in self.metas
        }
        self.cau_noi = viet.load_cau_noi()
        if refresh_cache or not CAN_CU_12_CACHE.exists():
            self.can_cu = build_can_cu_12_cache(self.dl_map)
        else:
            raw = json.loads(CAN_CU_12_CACHE.read_text(encoding="utf-8"))
            self.can_cu = {int(k): v for k, v in raw.items()}
            # Nếu còn thiếu rule_id nào từ các cung mới vừa nạp thì làm mới cache tự động
            needed = {
                int(r)
                for dl in self.dl_map.values()
                for m in list(dl.doan_loi.values()) + list(dl.cau_bo_sung.values())
                for r in (m.get("rule_ids") or [])
            }
            if needed - set(self.can_cu):
                self.can_cu = build_can_cu_12_cache(self.dl_map)

    def luan_mot_la_so(self, dac_trung: dict) -> dict:
        chart = self.cd_mod.tao_chart(dac_trung, self.tvdsl)
        cac_chuong = []
        for m in self.metas:
            dl = self.dl_map[m["slug"]]
            k_res = khop.khop_cung(dac_trung, dl, chart=chart)
            da_chon = chon.chon_cung(k_res["sup_matched"], max_cau=m["max_cau"], max_moi_chu_de=m.get("max_moi_chu_de", 2))
            chuong = viet.viet_cung(
                dac_trung["ma"], m["ten"], k_res, da_chon, self.can_cu, self.cau_noi, max_words=m["max_words"]
            )
            cac_muc_chuong = chuong
            cac_chuong.append(cac_muc_chuong)
        if self.include_tong_quan and len(cac_chuong) >= 2:
            tq = viet.viet_tong_quan(dac_trung["ma"], cac_chuong, self.can_cu, max_items=5)
            cac_chuong = [tq] + cac_chuong
        return {
            "ma": dac_trung["ma"],
            "phai": "nam_phai",
            "phien_ban": "0.2-12cung",
            "dac_trung": dac_trung,
            "chuong": cac_chuong,
        }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dac-trung", type=Path, default=REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json")
    ap.add_argument("--out", type=Path, default=REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_menh_50.json")
    ap.add_argument("--refresh-cache", action="store_true")
    args = ap.parse_args()

    bo = BoLuanMenh(refresh_cache=args.refresh_cache)
    dt = json.loads(args.dac_trung.read_text(encoding="utf-8"))
    ds = dt["la_so"] if isinstance(dt, dict) and "la_so" in dt else [dt]
    out = [bo.luan_mot_la_so(x) for x in ds]
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps({"phai": "nam_phai", "phien_ban": "0.1-menh", "so_bai": len(out), "bai": out}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"BO_LUAN_OK: {len(out)} bài -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
