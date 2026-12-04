#!/usr/bin/env python3
"""Xuất gói dữ liệu Tử Vi cho web (WP7, theo 04_KIEN_TRUC_BO_LUAN.md mục 8)."""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bo_luan  # noqa: E402
import cung_meta  # noqa: E402
import khop  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_OUT = REPO_ROOT / "luan" / "goi" / "tu_vi" / "v1"
DAC_TRUNG_50 = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "dac_trung_50.json"
CAU_NOI_YAML = REPO_ROOT / "luan" / "chung" / "cau_noi.yaml"
AUDIT_50_JSON = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "soat_50_cau_12_cung.json"
NGAY_CAM = {"1996-05-16", "1996-03-01", "1998-05-30", "1994-08-12", "1990-09-19"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def compact_json(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def strip_can_cu_to_ids(bai: dict) -> dict:
    chuong_out = []
    for ch in bai["chuong"]:
        muc_out = []
        for m in ch["cac_muc"]:
            m2 = {k: v for k, v in m.items() if k != "can_cu"}
            m2["can_cu_ids"] = [int(c["rule_id"]) for c in (m.get("can_cu") or [])]
            muc_out.append(m2)
        ch2 = {**ch, "cac_muc": muc_out}
        chuong_out.append(ch2)
    return {
        "ma": bai["ma"],
        "phai": bai["phai"],
        "phien_ban": bai["phien_ban"],
        "chuong": chuong_out,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Xuất gói dữ liệu Tử Vi v1 cho web (WP7)")
    ap.add_argument("--out", type=Path, default=DEFAULT_OUT)
    ap.add_argument("--dac-trung", type=Path, default=DAC_TRUNG_50)
    ap.add_argument("--refresh-cache", action="store_true")
    args = ap.parse_args()

    out_dir: Path = args.out
    can_cu_dir = out_dir / "can_cu"
    kiem_dir = out_dir / "kiem"
    can_cu_dir.mkdir(parents=True, exist_ok=True)
    kiem_dir.mkdir(parents=True, exist_ok=True)

    # 1. Nạp bộ luận & kiểm bắt buộc trước khi xuất
    bo = bo_luan.BoLuanTuVi(include_tong_quan=True, refresh_cache=args.refresh_cache)
    lint_mod = khop._load_mod("lint_chu", khop.LINT_PATH)

    # Kiểm lint trên 24 YAML + cau_noi.yaml
    yaml_files = [CAU_NOI_YAML]
    for m in cung_meta.CUNG_12:
        yaml_files.append(REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi" / f"{m['slug']}.yaml")
        yaml_files.append(REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung" / f"{m['slug']}.yaml")

    total_chan = 0
    total_canh_bao = 0
    for yf in yaml_files:
        res = lint_mod.lint_yaml_file(yf, cho_phep_sao_cung=False)
        total_chan += len(res["chan"])
        total_canh_bao += len(res["canh_bao"])
        if res["chan"]:
            raise RuntimeError(f"Lint có {len(res['chan'])} lỗi chặn ở {yf}: {res['chan'][:3]}")

    # Kiểm tất cả mục xuất đều soat.trung_thanh == 'dat' & đủ rule_id trong can_cu
    missing_rids: set[int] = set()
    for slug, dl in bo.dl_map.items():
        for cid, item in dl.doan_loi.items():
            st = (item.get("soat") or {}).get("trung_thanh")
            if st != "dat":
                raise RuntimeError(f"Đoạn lõi {cid} ({slug}) chưa đạt soát: {st!r}")
            for r in item.get("rule_ids") or []:
                if int(r) not in bo.can_cu:
                    missing_rids.add(int(r))
        for yid, item in dl.cau_bo_sung.items():
            st = (item.get("soat") or {}).get("trung_thanh")
            if st != "dat":
                raise RuntimeError(f"Câu bổ sung {yid} ({slug}) chưa đạt soát: {st!r}")
            y = dl.y_luan.get(yid)
            if not y:
                raise RuntimeError(f"Câu bổ sung {yid} ({slug}) không có trong y_luan")
            for r in y.get("luat") or []:
                if int(r) not in bo.can_cu:
                    missing_rids.add(int(r))

    if missing_rids:
        print(f"Cảnh báo: thiếu {len(missing_rids)} rule_id trong cache, đang làm mới từ SQLite...")
        bo.can_cu = bo_luan.build_can_cu_12_cache(bo.dl_map)
        still_missing = {r for r in missing_rids if r not in bo.can_cu}
        if still_missing:
            raise RuntimeError(f"Vẫn thiếu {len(still_missing)} rule_id trong SQLite: {sorted(still_missing)[:10]}")

    # Kiểm bộ 50 lá số giả không chứa ngày sinh cấm (dữ liệu người thật)
    dt_raw = json.loads(args.dac_trung.read_text(encoding="utf-8"))
    ds_la_so = dt_raw["la_so"]
    for dt in ds_la_so:
        ngay = (dt.get("dau_vao") or {}).get("d")
        if ngay in NGAY_CAM:
            raise RuntimeError(f"Phát hiện ngày sinh cấm {ngay} trong {args.dac_trung}")

    # 2. Xuất y_luan.json (không chứa lời; giữ đúng thứ tự dl.cau_bo_sung)
    cung_meta_export = [
        {
            "slug": m["slug"],
            "ten": m["ten"],
            "id_slug": m["id_slug"],
            "chu_de_chinh": m["chu_de_chinh"],
            "max_cau": m["max_cau"],
            "max_words": m["max_words"],
            "max_moi_chu_de": m.get("max_moi_chu_de", 2),
        }
        for m in bo.metas
    ]
    theo_cung_y_luan: dict[str, list[dict]] = {}
    so_y_luan = 0
    for m in bo.metas:
        slug = m["slug"]
        dl = bo.dl_map[slug]
        ds_y = []
        for yid in dl.cau_bo_sung:
            y = dl.y_luan[yid]
            ds_y.append(y)
        theo_cung_y_luan[slug] = ds_y
        so_y_luan += len(ds_y)

    y_luan_path = out_dir / "y_luan.json"
    y_luan_path.write_text(
        compact_json({
            "phien_ban": "1.0.0",
            "phai": "nam_phai",
            "cung_meta": cung_meta_export,
            "theo_cung": theo_cung_y_luan,
        }),
        encoding="utf-8",
    )

    # 3. Xuất loi.json (đoạn lõi, câu bổ sung, câu nối)
    doan_loi_out: dict[str, dict] = {}
    cau_bo_sung_out: dict[str, dict] = {}
    for m in bo.metas:
        slug = m["slug"]
        dl = bo.dl_map[slug]
        for cid, item in dl.doan_loi.items():
            lois = item.get("loi") or []
            if isinstance(lois, str):
                lois = [lois]
            doan_loi_out[cid] = {
                "id": cid,
                "chu_de": item.get("chu_de", "tinh_cach"),
                "cuc": item.get("cuc", "trung"),
                "vo_chinh_dieu": bool((dl.the_sao.get(cid) or {}).get("vo_chinh_dieu")),
                "loi": [str(x) for x in lois],
                "y_luan_ids": [str(x) for x in (item.get("y_luan_ids") or [cid])],
                "rule_ids": [int(x) for x in (item.get("rule_ids") or [])],
                "soat_trung_thanh": "dat",
            }
        for yid, item in dl.cau_bo_sung.items():
            lois = item.get("loi") or []
            if isinstance(lois, str):
                lois = [lois]
            cau_bo_sung_out[yid] = {
                "id": yid,
                "loi": [str(x) for x in lois],
                "soat_trung_thanh": "dat",
            }

    loi_path = out_dir / "loi.json"
    loi_path.write_text(
        compact_json({
            "phien_ban": "1.0.0",
            "phai": "nam_phai",
            "doan_loi": doan_loi_out,
            "cau_bo_sung": cau_bo_sung_out,
            "cau_noi": bo.cau_noi,
        }),
        encoding="utf-8",
    )

    # 4. Xuất can_cu/<slug>.json cho 12 cung
    can_cu_paths: list[Path] = []
    all_unique_rids: set[int] = set()
    for m in bo.metas:
        slug = m["slug"]
        dl = bo.dl_map[slug]
        rids: set[int] = set()
        for item in dl.doan_loi.values():
            rids.update(int(x) for x in (item.get("rule_ids") or []))
        for yid in dl.cau_bo_sung:
            rids.update(int(x) for x in (dl.y_luan[yid].get("luat") or []))
        all_unique_rids.update(rids)
        cung_cc = {str(rid): bo.can_cu[rid] for rid in sorted(rids)}
        cc_path = can_cu_dir / f"{slug}.json"
        cc_path.write_text(compact_json(cung_cc), encoding="utf-8")
        can_cu_paths.append(cc_path)

    # 5. Xuất kiem/vector.json (50 lá số giả) + kiểm tất định 2 lần
    vectors = []
    for dt in ds_la_so:
        b1 = bo.luan_mot_la_so(dt)
        b2 = bo.luan_mot_la_so(dt)
        s1 = compact_json(b1)
        s2 = compact_json(b2)
        if s1 != s2:
            raise RuntimeError(f"Không tất định ở lá số {dt['ma']}")
        vectors.append({
            "ma": dt["ma"],
            "dac_trung": dt,
            "bai": strip_can_cu_to_ids(b1),
        })

    vector_path = kiem_dir / "vector.json"
    vector_path.write_text(
        compact_json({
            "phien_ban": "1.0.0",
            "phai": "nam_phai",
            "nguon_dac_trung": "@nhatnguyet/ziwei@0.4.0",
            "so_vector": len(vectors),
            "vectors": vectors,
        }),
        encoding="utf-8",
    )

    # 6. Tổng hợp cổng chất lượng & ghi mo_ta.json kèm SHA-256 mọi tệp
    all_files = [y_luan_path, loi_path, *can_cu_paths, vector_path]
    sha_map: dict[str, str] = {}
    size_map: dict[str, int] = {}
    for fp in all_files:
        rel = fp.relative_to(out_dir).as_posix()
        sha_map[rel] = sha256_file(fp)
        size_map[rel] = fp.stat().st_size

    audit_info = {}
    if AUDIT_50_JSON.exists():
        raw_audit = json.loads(AUDIT_50_JSON.read_text(encoding="utf-8"))
        audit_info = {
            "trung_thanh_v4": "43/50 (86,0%)",
            "tu_nhien_v4": "3,76/5",
            "trung_thanh_v5": "37/50 (74,0%; 11 cung mới + TQ 36/46 = 78,3%)",
            "tu_nhien_v5": "3,44/5",
            "ghi_chu": raw_audit.get("ghi_chu", "Xem BAO_CAO_WP6.md mục 2 và 5"),
        }

    tz_vn = timezone(timedelta(hours=7))
    mo_ta = {
        "phien_ban": "1.0.0",
        "thu_muc": "v1",
        "phai": "nam_phai",
        "ngay": datetime.now(tz_vn).isoformat(timespec="seconds"),
        "nguon_dac_trung": "@nhatnguyet/ziwei@0.4.0",
        "so_cung": len(bo.metas),
        "so_y_luan": so_y_luan,
        "so_doan_loi": len(doan_loi_out),
        "so_cau_bo_sung": len(cau_bo_sung_out),
        "so_can_cu_duy_nhat": len(all_unique_rids),
        "so_vector": len(vectors),
        "cong_chat_luong": {
            "truy_nguyen": "100%",
            "da_soat": "100% (soat.trung_thanh = dat)",
            "lint_chan": total_chan,
            "lint_canh_bao": total_canh_bao,
            "tat_dinh": f"{len(vectors)}/{len(vectors)}",
            "soat_mau_50_cau": audit_info,
        },
        "kich_thuoc_byte": size_map,
        "sha256": sha_map,
    }
    mo_ta_path = out_dir / "mo_ta.json"
    mo_ta_path.write_text(json.dumps(mo_ta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    total_pub_bytes = sum(v for k, v in size_map.items() if not k.startswith("kiem/")) + mo_ta_path.stat().st_size
    print(
        f"XUAT_GOI_OK: y_luan={so_y_luan}, doan_loi={len(doan_loi_out)}, cau_bo_sung={len(cau_bo_sung_out)}, "
        f"can_cu={len(can_cu_paths)} tệp ({len(all_unique_rids)} luật), vector={len(vectors)}, "
        f"lint_chan={total_chan}, public_bytes={total_pub_bytes:,} ({total_pub_bytes/1024/1024:.2f} MB)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
