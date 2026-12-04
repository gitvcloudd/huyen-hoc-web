#!/usr/bin/env python3
"""Đóng gói thư viện lời cung Mệnh thành YAML chuẩn (doan_loi/menh.yaml và cau_bo_sung/menh.yaml) sau soát lượt 2."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
GOI_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet"
CKPT_AUDIT = GOI_DIR / "_audit_lib_ckpt.json"
DAILY_KET_QUA = Path(r"D:\AI AGENTS\Daily chat\Gemini web\ket_qua")
DAILY_IN = Path(r"D:\AI AGENTS\Daily chat\Gemini web\goi_dau_vao")
CORE_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi" / "menh.yaml"
SUP_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung" / "menh.yaml"
LOG_OUT = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet" / "_dong_goi_yaml_log.json"


def strip_fence_json(raw: str):
    t = raw.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t).strip()
    return json.loads(t)


def jstr(val) -> str:
    return json.dumps(val, ensure_ascii=False)


def main() -> int:
    if not CKPT_AUDIT.exists():
        raise FileNotFoundError(f"Thiếu {CKPT_AUDIT}. Hãy chạy soat_luot_2_api.py --mode audit-lib trước.")
    audit_map: dict[str, dict] = json.loads(CKPT_AUDIT.read_text(encoding="utf-8"))

    # 1. Đóng gói 132 đoạn lõi
    core_lines = [
        "# Thư viện 132 đoạn lõi cung Mệnh (WP5, Nam phái)",
        "# Sinh tự động sau soát lượt 2 độc lập — mỗi mục gắn đủ y_luan_ids và rule_ids gốc.",
        "muc_loi:",
    ]
    core_count = 0
    core_stats = {"dat": 0, "sua": 0, "loai": 0, "scores": []}
    for idx in range(1, 9):
        in_p = DAILY_IN / f"core_web_{idx}.json"
        if not in_p.exists():
            in_p = GOI_DIR.parent / "_cho_gemini_web" / f"core_web_{idx}.json"
        out_p = DAILY_KET_QUA / f"core_web_out_{idx}.json"
        src_map = {x["id"]: x for x in json.loads(in_p.read_text(encoding="utf-8"))}
        out_arr = strip_fence_json(out_p.read_text(encoding="utf-8-sig"))
        for o in out_arr:
            iid = o["id"]
            src = src_map[iid]
            aud = audit_map[iid]
            tt = aud["trung_thanh"]
            tn = int(aud["tu_nhien"])
            core_stats[tt] = core_stats.get(tt, 0) + 1
            core_stats["scores"].append(tn)

            y_ids = list(dict.fromkeys(y["y_luan_id"] for y in (src.get("y_luan_khop") or []) if y.get("y_luan_id")))
            r_ids = list(dict.fromkeys(int(r) for y in (src.get("y_luan_khop") or []) for r in (y.get("rule_ids") or [])))
            lois = aud["loi"] if aud.get("loi") else (o["loi"] if isinstance(o["loi"], list) else [str(o["loi"])])

            core_lines.append(f"  - id: {jstr(iid)}")
            core_lines.append('    phai: "nam_phai"')
            core_lines.append('    loai: "doan_loi"')
            core_lines.append(f"    chu_de: {jstr(o.get('chu_de', 'tinh_cach'))}")
            core_lines.append(f"    cuc: {jstr(o.get('cuc', 'trung'))}")
            core_lines.append(f"    muc: {int(o.get('muc', 2))}")
            core_lines.append('    xung_ho: "ban"')
            core_lines.append(f"    y_luan_ids: {json.dumps(y_ids, ensure_ascii=False)}")
            core_lines.append(f"    rule_ids: {json.dumps(r_ids)}")
            core_lines.append("    soat:")
            core_lines.append(f"      trung_thanh: {jstr(tt)}")
            core_lines.append(f"      tu_nhien: {tn}")
            core_lines.append('      nguoi_soat: "gemini-3-flash-audit"')
            core_lines.append('      ngay: "2026-11-29"')
            core_lines.append("    loi:")
            for s in lois:
                core_lines.append(f"      - {jstr(str(s).strip())}")
            core_count += 1

    CORE_YAML.parent.mkdir(parents=True, exist_ok=True)
    CORE_YAML.write_text("\n".join(core_lines) + "\n", encoding="utf-8")

    # 2. Đóng gói câu bổ sung (lọc giữ các mục không bị 'loai'; ghi nhận mục 'loai' nếu có)
    sup_lines = [
        "# Thư viện câu bổ sung cung Mệnh (WP5, Nam phái)",
        "# Mỗi mục có >= 2 phương án câu tiếng Việt tự nhiên sau soát lượt 2.",
        "muc_loi:",
    ]
    sup_kept = 0
    sup_dropped: list[dict] = []
    sup_stats = {"dat": 0, "sua": 0, "loai": 0, "scores": []}
    for k in (1, 2, 3, 4):
        src_map = {x["id"]: x for x in json.loads((GOI_DIR / f"sup_batch_{k}.json").read_text(encoding="utf-8"))}
        out_arr = json.loads((GOI_DIR / f"sup_out_{k}.json").read_text(encoding="utf-8"))
        for o in out_arr:
            iid = o["id"]
            src = src_map[iid]
            aud = audit_map[iid]
            tt = aud["trung_thanh"]
            tn = int(aud["tu_nhien"])
            sup_stats[tt] = sup_stats.get(tt, 0) + 1
            sup_stats["scores"].append(tn)
            if tt == "loai":
                sup_dropped.append({"id": iid, "ghi_chu": aud.get("ghi_chu", "")})
                continue
            lois = aud["loi"] if aud.get("loi") else o["loi"]
            r_ids = [int(r) for r in (src.get("rule_ids") or [])]

            sup_lines.append(f"  - id: {jstr(iid)}")
            sup_lines.append('    phai: "nam_phai"')
            sup_lines.append('    loai: "cau_bo_sung"')
            sup_lines.append(f"    chu_de: {jstr(o['chu_de'])}")
            sup_lines.append(f"    cuc: {jstr(o['cuc'])}")
            sup_lines.append(f"    muc: {int(o['muc'])}")
            sup_lines.append('    xung_ho: "ban"')
            sup_lines.append(f"    rule_ids: {json.dumps(r_ids)}")
            sup_lines.append("    soat:")
            sup_lines.append(f"      trung_thanh: {jstr(tt)}")
            sup_lines.append(f"      tu_nhien: {tn}")
            sup_lines.append('      nguoi_soat: "gemini-3-flash-audit"')
            sup_lines.append('      ngay: "2026-11-29"')
            sup_lines.append("    loi:")
            for s in lois:
                sup_lines.append(f"      - {jstr(str(s).strip())}")
            sup_kept += 1

    SUP_YAML.parent.mkdir(parents=True, exist_ok=True)
    SUP_YAML.write_text("\n".join(sup_lines) + "\n", encoding="utf-8")

    summary = {
        "core_count": core_count,
        "core_dat": core_stats["dat"],
        "core_sua": core_stats["sua"],
        "core_loai": core_stats["loai"],
        "core_avg_tn": round(sum(core_stats["scores"]) / max(1, len(core_stats["scores"])), 3),
        "sup_total": len(sup_stats["scores"]),
        "sup_kept": sup_kept,
        "sup_dat": sup_stats["dat"],
        "sup_sua": sup_stats["sua"],
        "sup_loai": sup_stats["loai"],
        "sup_avg_tn": round(sum(sup_stats["scores"]) / max(1, len(sup_stats["scores"])), 3),
        "sup_dropped": sup_dropped,
    }
    LOG_OUT.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print("DONG_GOI_YAML_OK:", json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
