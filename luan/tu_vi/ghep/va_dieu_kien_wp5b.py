#!/usr/bin/env python3
"""Vá điều kiện rơi/lỏng trong menh.jsonl và loại mảnh câu cụt thiếu căn cứ khỏi cau_bo_sung/menh.yaml (WP5b)."""
from __future__ import annotations

import importlib.util
import json
import re
import sqlite3
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
KB_DB = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite")
MENH_JSONL = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "menh.jsonl"
SUP_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung" / "menh.yaml"
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
VA_LOG = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet" / "_wp5b_va_log.json"

DROP_CRYPTIC_IDS = {
    "TV.MENH.GIOI.TINH_CAM.01": "Câu gốc quá cụt ('Nữ-mạnh không nên gặp Khúc-Xương.'), không có giải thích để diễn giải mà không suy diễn.",
    "TV.MENH.TU_VI.CONG_VIEC.04": "Mảnh cụt thiếu vế chính ('nếu gặp Dương Đà, Hoả Linh chỉ nên vào chùa.'), giữ ở kho căn cứ.",
    "TV.MENH.TU_VI.CONG_VIEC.05": "Mảnh cụt thiếu vế chính ('nếu gặp Dương Đà, Hoả Linh chỉ nên vào chùa.'), giữ ở kho căn cứ.",
    "TV.MENH.TU_VI.CONG_VIEC.06": "Mảnh cụt thiếu vế chính ('nếu gặp Dương Đà, Hoả Linh chỉ nên vào chùa.'), giữ ở kho căn cứ.",
    "TV.MENH.TU_VI.CONG_VIEC.07": "Mảnh cụt thiếu vế chính ('nếu gặp Dương Đà, Hoả Linh chỉ nên vào chùa.'), giữ ở kho căn cứ.",
    "TV.MENH.THIEN_TUONG.TINH_CAM.05": "Mảnh cụt định kiến cổ ('nếu gặp xung phá thành thân phận tì thiếp.'), giữ ở kho căn cứ.",
    "TV.MENH.VAN_XUONG.TINH_CAM.02": "Mảnh cụt định kiến cổ ('nếu Tứ Sát xung phá phiêu bạt lẽ mọn.'), giữ ở kho căn cứ.",
}


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def jstr(val) -> str:
    return json.dumps(val, ensure_ascii=False)


def main() -> int:
    yl_list = [json.loads(ln) for ln in MENH_JSONL.read_text(encoding="utf-8").splitlines() if ln.strip()]
    all_rids = sorted({int(r) for y in yl_list for r in y["luat"]})
    conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
    quotes_by_rid = {}
    for i in range(0, len(all_rids), 500):
        batch = all_rids[i : i + 500]
        q = ",".join("?" for _ in batch)
        for rid, eq in conn.execute(f"SELECT rule_id, exact_quote FROM rules WHERE rule_id IN ({q})", batch):
            quotes_by_rid[int(rid)] = eq or ""
    conn.close()

    patched_yl = []
    min_count_rx = re.compile(r"(nhiều\s+(?:sát|cát|bại|văn)\s*tinh|nhiều\s+sát|tứ\s+sát|lục\s+sát|lục\s+bại)", re.I)

    for y in yl_list:
        yid = y["id"]
        atoms = y["dieu_kien"]["all"]
        q_comb = " | ".join(quotes_by_rid.get(int(r), "") for r in y["luat"]) + " | " + (y.get("tom_y") or "")

        if yid == "TV.MENH.THAI_AM.SUC_KHOE.01":
            if not any(a.get("op") == "trang_thai" and a.get("star") == "Thái Âm" for a in atoms):
                atoms.append({"op": "trang_thai", "star": "Thái Âm", "in": ["Miếu", "Vượng"]})
                patched_yl.append({"id": yid, "action": "add_trang_thai_ThaiAm_MieuVuong"})

        if yid == "TV.MENH.THIEN_LUONG.TINH_CAM.01":
            if not any(a.get("op") == "trang_thai" and a.get("star") == "Thiên Lương" for a in atoms):
                atoms.append({"op": "trang_thai", "star": "Thiên Lương", "in": ["Miếu", "Vượng", "Đắc"]})
                patched_yl.append({"id": yid, "action": "add_trang_thai_ThienLuong_Dac"})

        if yid == "TV.MENH.THIEN_CO.CONG_VIEC.16":
            for a in atoms:
                if a.get("op") == "nhom" and a.get("group") in ("cát tinh", "văn tinh"):
                    a["group"] = "văn tinh"
                    a["min_count"] = 2
                    patched_yl.append({"id": yid, "action": "change_cat_tinh_to_van_tinh_min2"})

        if min_count_rx.search(q_comb):
            for a in atoms:
                if a.get("op") == "nhom" and a.get("min_count", 1) < 2:
                    a["min_count"] = 2
                    patched_yl.append({"id": yid, "action": f"set_nhom_min_count_2:{a.get('group')}"})

    MENH_JSONL.write_text(
        "\n".join(json.dumps(y, ensure_ascii=False) for y in yl_list) + "\n",
        encoding="utf-8",
    )

    # Lọc cau_bo_sung/menh.yaml
    lc = load_lint()
    parsed = lc.parse_simple_yaml(SUP_YAML.read_text(encoding="utf-8"))
    kept = []
    dropped = []
    for m in (parsed.get("muc_loi") or []):
        if m["id"] in DROP_CRYPTIC_IDS:
            dropped.append({"id": m["id"], "ly_do": DROP_CRYPTIC_IDS[m["id"]]})
            continue
        kept.append(m)

    sup_lines = [
        "# Thư viện câu bổ sung cung Mệnh (WP5b, Nam phái — đã lọc mảnh cụt/thiếu căn cứ)",
        "muc_loi:",
    ]
    for m in kept:
        soat = m.get("soat") or {}
        sup_lines.append(f"  - id: {jstr(m['id'])}")
        sup_lines.append('    phai: "nam_phai"')
        sup_lines.append('    loai: "cau_bo_sung"')
        sup_lines.append(f"    chu_de: {jstr(m['chu_de'])}")
        sup_lines.append(f"    cuc: {jstr(m['cuc'])}")
        sup_lines.append(f"    muc: {int(m['muc'])}")
        sup_lines.append('    xung_ho: "ban"')
        sup_lines.append(f"    rule_ids: {json.dumps([int(r) for r in (m.get('rule_ids') or [])])}")
        sup_lines.append("    soat:")
        sup_lines.append(f"      trung_thanh: {jstr(soat.get('trung_thanh', 'dat'))}")
        sup_lines.append(f"      tu_nhien: {int(soat.get('tu_nhien', 4))}")
        sup_lines.append(f"      nguoi_soat: {jstr(soat.get('nguoi_soat', 'gemini-3-flash-audit'))}")
        sup_lines.append(f"      ngay: {jstr(soat.get('ngay', '2026-11-29'))}")
        sup_lines.append("    loi:")
        for s in (m.get("loi") or []):
            sup_lines.append(f"      - {jstr(str(s).strip())}")

    SUP_YAML.write_text("\n".join(sup_lines) + "\n", encoding="utf-8")

    log_obj = {
        "patched_yl_count": len(patched_yl),
        "patched_yl": patched_yl,
        "dropped_sup_count": len(dropped),
        "dropped_sup": dropped,
        "kept_sup_count": len(kept),
    }
    VA_LOG.write_text(json.dumps(log_obj, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"VA_WP5B_OK: patched_yl={len(patched_yl)}, dropped_sup={len(dropped)}, kept_sup={len(kept)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
