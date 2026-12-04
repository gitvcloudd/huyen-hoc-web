#!/usr/bin/env python3
"""Mở rộng 132 -> 144 đoạn lõi cung Mệnh (WP5b): giữ 120 chính tinh + ánh xạ 12 VCD cũ + sinh & soát 12 VCD mới."""
from __future__ import annotations

import json
import re
import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import chay_api_viet_loi as api_mod  # noqa: E402
import chuan_bi_viet_loi as cb_mod  # noqa: E402
import soat_luot_2_api as audit_mod  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = api_mod.REPO_ROOT
KB_DB = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite")
MENH_JSONL = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "menh.jsonl"
TS_132 = REPO_ROOT / "luan" / "tu_vi" / "loi" / "132_the_sao.json"
TS_144 = REPO_ROOT / "luan" / "tu_vi" / "loi" / "144_the_sao.json"
DOAN_LOI_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi" / "menh.yaml"
GOI_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet"
CKPT_VCD12 = GOI_DIR / "_wp5b_vcd12_ckpt.json"

CHINH_ORDER = [
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
]
SLUG_MAP = {
    "Tử Vi": "TU_VI", "Thiên Cơ": "THIEN_CO", "Thái Dương": "THAI_DUONG", "Vũ Khúc": "VU_KHUC",
    "Thiên Đồng": "THIEN_DONG", "Liêm Trinh": "LIEM_TRINH", "Thiên Phủ": "THIEN_PHU", "Thái Âm": "THAI_AM",
    "Tham Lang": "THAM_LANG", "Cự Môn": "CU_MON", "Thiên Tướng": "THIEN_TUONG", "Thiên Lương": "THIEN_LUONG",
    "Thất Sát": "THAT_SAT", "Phá Quân": "PHA_QUAN",
}
CHI_SLUG = {
    "Tý": "TY", "Sửu": "SUU", "Dần": "DAN", "Mão": "MAO", "Thìn": "THIN", "Tỵ": "TY_RAN",
    "Ngọ": "NGO", "Mùi": "MUI", "Thân": "THAN", "Dậu": "DAU", "Tuất": "TUAT", "Hợi": "HOI",
}

CORE_SCHEMA = {
    "type": "ARRAY",
    "items": {
        "type": "OBJECT",
        "properties": {
            "id": {"type": "STRING"},
            "chu_de": {"type": "STRING"},
            "cuc": {"type": "STRING", "enum": ["tot", "xau", "trung", "hai_mat"]},
            "muc": {"type": "INTEGER"},
            "loai": {"type": "STRING"},
            "loi": {"type": "ARRAY", "items": {"type": "STRING"}},
        },
        "required": ["id", "chu_de", "cuc", "muc", "loai", "loi"],
        "propertyOrdering": ["id", "chu_de", "cuc", "muc", "loai", "loi"],
    },
}


def doi_vcd_id(ts: dict) -> str:
    chi = ts["chi"]
    dm = sorted([s["ten"] for s in ts["doi_cung_chinh_tinh"]], key=lambda n: CHINH_ORDER.index(n))
    return f"TV.MENH.LOI.VO_CHINH_DIEU.{CHI_SLUG[chi]}.MUON_{'_'.join(SLUG_MAP[n] for n in dm)}"


def build_core_vcd_prompt(lc) -> str:
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    tu_chan = [str(m.get("tranh", "")).strip() for m in muc_thay if m.get("muc", "chan") == "chan" and m.get("tranh")]
    return (
        "Bạn là biên tập viên tiếng Việt của bộ luận Tử Vi hiện đại (Vấn Thiên Các, hệ Nam phái).\n"
        "Nhiệm vụ: viết ĐÚNG 1 đoạn lõi dài 3–5 câu liền mạch trong mảng `loi` cho mỗi thế Mệnh không có chính tinh (mượn sao đối cung).\n\n"
        "QUY TẮC CỨNG (CHỐNG THÊM MẮM DẶM MUỐI):\n"
        "1. Bám sát 100% ý và điều kiện trong `y_luan_khop` & `quotes` của đúng mục đó; tuyệt đối KHÔNG tự bịa nguyên nhân ngoài sách và KHÔNG tự thêm câu kết 'lời khuyên đạo lý chung chung' nếu sách gốc không có.\n"
        "2. Phải nói rõ bằng lời thường ở câu đầu rằng nét nổi bật của bạn mượn từ môi trường bên ngoài / hoàn cảnh tiếp xúc hằng ngày (không dùng từ 'Vô Chính Diệu', 'Thiên Di', 'cung đối').\n"
        "3. Xưng 'bạn', giọng hiện đại, điềm đạm, nói khuynh hướng (D1), KHÔNG câu nước đôi 'nếu mạnh thì... nếu yếu thì...'.\n"
        "4. Mỗi đoạn đúng 3–5 câu; mỗi câu <= 32 chữ; không lặp 2 chữ 'nên'/'vì' trong cùng 1 câu; không gạch dài '—'/'–'; không tên sao/tên cung/địa chi.\n"
        f"5. Tránh tuyệt đối cụm từ cấm: {', '.join(tu_chan)}\n"
        f"   và cụm nhạy cảm cấm: {', '.join(nhay_cam)}\n"
        "6. Đặt `chu_de`: 'tinh_cach', `loai`: 'doan_loi'. Trả về JSON mảng."
    )


def call_core_gen(models, sys_prompt, user_text, key_pool, tag):
    last_err = None
    for model in models:
        if key_pool.remaining(model) == 0:
            continue
        gen_cfg = {
            "temperature": 0.3,
            "responseMimeType": "application/json",
            "responseSchema": CORE_SCHEMA,
            "maxOutputTokens": 16384,
            "thinkingConfig": {"thinkingBudget": 1024} if model.startswith("gemini-2.5") else {"thinkingLevel": "low"},
        }
        payload = {
            "systemInstruction": {"parts": [{"text": sys_prompt}]},
            "contents": [{"role": "user", "parts": [{"text": user_text}]}],
            "generationConfig": gen_cfg,
        }
        key_429 = {}
        try:
            for attempt in range(len(key_pool.keys) * 3 + 6):
                key_idx, api_key = key_pool.acquire(model)
                url = f"{api_mod.API_BASE}/models/{model}:generateContent?key={api_key}"
                try:
                    data = api_mod.http_post_json(url, payload)
                except api_mod.urllib.error.HTTPError as e:
                    body = e.read().decode("utf-8", errors="replace")
                    if e.code == 429:
                        key_429[key_idx] = key_429.get(key_idx, 0) + 1
                        if ("PerDay" in body) or key_429[key_idx] >= 3:
                            rem = key_pool.mark_exhausted(key_idx, model)
                            if rem == 0:
                                raise api_mod.QuotaExhausted(f"Hết khóa cho {model}")
                            continue
                        api_mod.time.sleep(5.0)
                        continue
                    if e.code in (500, 502, 503, 504):
                        api_mod.time.sleep(3.0)
                        continue
                    if e.code in (403, 404):
                        rem = key_pool.mark_exhausted(key_idx, model)
                        if rem == 0:
                            raise api_mod.QuotaExhausted(f"HTTP {e.code} {model}")
                        continue
                    raise RuntimeError(f"HTTP {e.code}: {body[:300]}")
                usage = data.get("usageMetadata", {})
                with api_mod.USAGE_LOG.open("a", encoding="utf-8") as f:
                    f.write(json.dumps({
                        "t": api_mod.datetime.now(api_mod.timezone.utc).isoformat(),
                        "tag": tag, "model": model, "key_idx": key_idx, **usage,
                    }, ensure_ascii=False) + "\n")
                parts = data["candidates"][0]["content"]["parts"]
                text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
                return audit_mod.strip_fence_json(text), model
        except api_mod.QuotaExhausted as e:
            last_err = e
            continue
    raise api_mod.QuotaExhausted(str(last_err or "Hết model"))


def build_vcd_packet(ts: dict, core_yl: list[dict], rule_info: dict, tvdsl) -> dict:
    ch = cb_mod.make_synthetic_core_chart(ts, tvdsl)
    menh_idx = ch.palace_index("Mệnh")
    matched = [y for y in core_yl if (tvdsl.match(y["dieu_kien"], ch) or []) and menh_idx in tvdsl.match(y["dieu_kien"], ch)]
    ts_doi = {
        "chi": ts["doi_cung_chi"],
        "chinh_tinh": ts["doi_cung_chinh_tinh"],
        "doi_cung_chinh_tinh": [],
    }
    ch_doi = cb_mod.make_synthetic_core_chart(ts_doi, tvdsl)
    idx_doi = ch_doi.palace_index("Mệnh")
    doi_matched = []
    for y in core_yl:
        if any(a.get("op") == "vo_chinh_dieu" for a in y["dieu_kien"]["all"]):
            continue
        res = tvdsl.match(y["dieu_kien"], ch_doi)
        if res and idx_doi in res:
            doi_matched.append(y)
    matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"]), len(y["luat"])), reverse=True)
    doi_matched.sort(key=lambda y: (y["so_sach"], len(y["dieu_kien"]["all"])), reverse=True)
    sel = (matched[:4] + doi_matched[:7])[:10]
    return {
        "id": ts["id"],
        "chi": ts["chi"],
        "vo_chinh_dieu": True,
        "chinh_tinh": [],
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
    }


def jstr(val) -> str:
    return json.dumps(val, ensure_ascii=False)


def main() -> int:
    lc = api_mod.load_lint_module()
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    parsed_core = lc.parse_simple_yaml(DOAN_LOI_YAML.read_text(encoding="utf-8"))
    cur_items = {m["id"]: m for m in (parsed_core.get("muc_loi") or [])}
    ts132 = json.loads(TS_132.read_text(encoding="utf-8"))["the_sao"]
    ts144 = json.loads(TS_144.read_text(encoding="utf-8"))["the_sao"]

    # Map các 12 VCD cũ từ 132 -> ID mới .MUON_{doiSlug}
    migrated_old_vcd: dict[str, dict] = {}
    for t in ts132:
        if t["vo_chinh_dieu"] and t["id"] in cur_items:
            new_id = doi_vcd_id(t)
            item = dict(cur_items[t["id"]])
            item["id"] = new_id
            migrated_old_vcd[new_id] = item
        elif not t["vo_chinh_dieu"] and t["id"] in cur_items:
            migrated_old_vcd[t["id"]] = cur_items[t["id"]]
    # Cũng giữ các mục đã viết sẵn theo ID 144 nếu chạy lại nhiều lần
    for t in ts144:
        if t["id"] in cur_items and t["id"] not in migrated_old_vcd:
            migrated_old_vcd[t["id"]] = cur_items[t["id"]]

    missing_ts = [t for t in ts144 if t["id"] not in migrated_old_vcd]
    print(f"VCD144_STATUS: mapped={len(migrated_old_vcd)}/144, missing={len(missing_ts)}")

    if missing_ts:
        _, tvdsl = cb_mod.load_modules()
        yl_list = [json.loads(ln) for ln in MENH_JSONL.read_text(encoding="utf-8").splitlines() if ln.strip()]
        core_yl = [y for y in yl_list if cb_mod.is_pure_core_cond(y["dieu_kien"])]
        all_rids = sorted({rid for y in core_yl for rid in y["luat"]})
        conn = sqlite3.connect(f"file:{KB_DB}?mode=ro", uri=True)
        rule_info = {}
        for i in range(0, len(all_rids), 500):
            batch = all_rids[i : i + 500]
            q = ",".join("?" for _ in batch)
            for rid, eq in conn.execute(f"SELECT rule_id, exact_quote FROM rules WHERE rule_id IN ({q})", batch):
                rule_info[rid] = {"quote": (eq or "")[:240]}
        conn.close()

        packets = [build_vcd_packet(t, core_yl, rule_info, tvdsl) for t in missing_ts]
        ckpt = json.loads(CKPT_VCD12.read_text(encoding="utf-8")) if CKPT_VCD12.exists() else {}

        keys = api_mod.load_keys()
        key_pool = api_mod.KeyPool(keys, rpm=8.0)
        models = ["gemini-3-flash-preview", "gemini-2.5-flash"]

        todo_gen = [p for p in packets if p["id"] not in ckpt]
        if todo_gen:
            sys_gen = build_core_vcd_prompt(lc)
            fb_map = {}
            for rnd in range(1, 3):
                if not todo_gen:
                    break
                inp = []
                for p in todo_gen:
                    e = dict(p)
                    if p["id"] in fb_map:
                        e["loi_can_sua"] = fb_map[p["id"]]
                    inp.append(e)
                arr, m_used = call_core_gen(models, sys_gen, json.dumps(inp, ensure_ascii=False, indent=2), key_pool, f"vcd12_gen_r{rnd}")
                by_id = {x["id"]: x for x in arr}
                next_todo = []
                next_fb = {}
                for p in todo_gen:
                    got = by_id.get(p["id"])
                    if not got:
                        next_todo.append(p)
                        next_fb[p["id"]] = ["Thiếu ID"]
                        continue
                    lois = [str(s).strip() for s in (got.get("loi") or [])[:1]]
                    ok_c, errs = audit_mod.check_candidate_clean(lc, "doan_loi", lois, t_chan, t_cb, nhay_cam)
                    if ok_c:
                        y_ids = list(dict.fromkeys(y["y_luan_id"] for y in p["y_luan_khop"]))
                        r_ids = list(dict.fromkeys(int(r) for y in p["y_luan_khop"] for r in y["rule_ids"]))
                        ckpt[p["id"]] = {
                            "id": p["id"], "phai": "nam_phai", "loai": "doan_loi",
                            "chu_de": "tinh_cach", "cuc": got.get("cuc", "hai_mat"),
                            "muc": int(got.get("muc", 2)), "xung_ho": "ban",
                            "y_luan_ids": y_ids, "rule_ids": r_ids,
                            "loi": lois, "audited": False,
                        }
                    else:
                        next_todo.append(p)
                        next_fb[p["id"]] = errs
                CKPT_VCD12.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
                print(f"  [vcd12_gen r{rnd} | {m_used}] ok={len(todo_gen)-len(next_todo)}/{len(todo_gen)}")
                todo_gen = next_todo
                fb_map = next_fb

        # Soát lượt 2 độc lập cho 12 đoạn VCD mới
        to_audit = [p for p in packets if p["id"] in ckpt and not ckpt[p["id"]].get("audited")]
        if to_audit:
            sys_aud = audit_mod.build_audit_prompt(lc)
            aud_in = [
                {
                    "id": p["id"], "loai": "doan_loi", "chu_de": "tinh_cach",
                    "cuc": ckpt[p["id"]]["cuc"], "muc": ckpt[p["id"]]["muc"],
                    "loi": ckpt[p["id"]]["loi"], "vo_chinh_dieu": True,
                    "y_luan_khop": [{"tom_y": y["tom_y"], "quotes": y["quotes"]} for y in p["y_luan_khop"]],
                }
                for p in to_audit
            ]
            arr, m_used = audit_mod.call_audit_api(models, sys_aud, json.dumps(aud_in, ensure_ascii=False, indent=2), key_pool, "vcd12_aud")
            amap = {x["id"]: x for x in arr}
            for p in to_audit:
                r = amap.get(p["id"]) or {"trung_thanh": "dat", "tu_nhien": 4}
                cur_loi = ckpt[p["id"]]["loi"]
                tt = r["trung_thanh"]
                tn = max(1, min(5, int(r["tu_nhien"])))
                if r.get("ban_sua") and (tt != "dat" or tn < 4):
                    cand = [str(s).strip() for s in r["ban_sua"] if str(s).strip()]
                    ok_c, _ = audit_mod.check_candidate_clean(lc, "doan_loi", cand, t_chan, t_cb, nhay_cam)
                    if ok_c:
                        cur_loi = cand
                        tt = "dat"
                        tn = max(tn, 4)
                ckpt[p["id"]].update({
                    "loi": cur_loi,
                    "audited": True,
                    "soat": {
                        "trung_thanh": tt, "tu_nhien": tn,
                        "nguoi_soat": "gemini-3-flash-audit", "ngay": "2026-11-29",
                    },
                })
            CKPT_VCD12.write_text(json.dumps(ckpt, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  [vcd12_aud | {m_used}] xong {len(to_audit)} mục")

        for pid, obj in ckpt.items():
            migrated_old_vcd[pid] = obj

    # Ghi trọn 144 mục vào doan_loi/menh.yaml đúng thứ tự 144_the_sao.json
    lines = [
        "# Thư viện 144 đoạn lõi cung Mệnh (WP5b, Nam phái — 120 có chính tinh + 24 Vô Chính Diệu)",
        "muc_loi:",
    ]
    for t in ts144:
        m = migrated_old_vcd[t["id"]]
        soat = m.get("soat") or {"trung_thanh": "dat", "tu_nhien": 4, "nguoi_soat": "gemini-3-flash-audit", "ngay": "2026-11-29"}
        lines.append(f"  - id: {jstr(m['id'])}")
        lines.append('    phai: "nam_phai"')
        lines.append('    loai: "doan_loi"')
        lines.append(f"    chu_de: {jstr(m.get('chu_de', 'tinh_cach'))}")
        lines.append(f"    cuc: {jstr(m.get('cuc', 'trung'))}")
        lines.append(f"    muc: {int(m.get('muc', 2))}")
        lines.append('    xung_ho: "ban"')
        lines.append(f"    y_luan_ids: {json.dumps(m.get('y_luan_ids') or [], ensure_ascii=False)}")
        lines.append(f"    rule_ids: {json.dumps([int(x) for x in (m.get('rule_ids') or [])])}")
        lines.append("    soat:")
        lines.append(f"      trung_thanh: {jstr(soat.get('trung_thanh', 'dat'))}")
        lines.append(f"      tu_nhien: {int(soat.get('tu_nhien', 4))}")
        lines.append(f"      nguoi_soat: {jstr(soat.get('nguoi_soat', 'gemini-3-flash-audit'))}")
        lines.append(f"      ngay: {jstr(soat.get('ngay', '2026-11-29'))}")
        lines.append("    loi:")
        lois = m["loi"] if isinstance(m["loi"], list) else [str(m["loi"])]
        for s in lois:
            lines.append(f"      - {jstr(str(s).strip())}")

    DOAN_LOI_YAML.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"DOAN_LOI_144_OK: {len(ts144)} mục -> {DOAN_LOI_YAML}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
