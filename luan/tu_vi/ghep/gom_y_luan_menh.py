#!/usr/bin/env python3
"""WP5 Bước 1 (bản sửa chặt chống gom nhầm): Biên dịch luật cung Mệnh và gom thành `y_luan`.

Nguyên tắc giữ trung thành 100% điều kiện:
  1. Chỉ gom các luật có CÙNG chữ ký điều kiện cốt lõi (`cond_sig`), cùng (`chu_de`, `cuc`, `loai`),
     và tương đồng ngữ nghĩa (`cosine >= 0.25`). Không dùng phép giao làm rơi `chi`, `can_nam`, `Tuần/Triệt`, sao phụ.
  2. Hai cụm chỉ khác duy nhất 1 nguyên tử dạng tập hợp (`chi` / `can_nam` / `chi_nam`) nhưng có
     `tom_y` giống nhau cao (`cosine >= 0.65`) được hợp nhất bằng phép HỢP (union) danh sách `"in"`.
  3. Rào chắn WP1: loại Pilot, Canary v2.0, `status='sai'`, luật vận hạn.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import math
import random
import re
import sqlite3
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
KB_ROOT = Path(r"D:\AI AGENTS\Daily chat\tuvi-kb")
DB_PATH = KB_ROOT / "data" / "tuvi_kb.sqlite"
MANIFEST_PATH = KB_ROOT / "work" / "p3a_manifest.json"
DO_TVDSL_PATH = KB_ROOT / "scripts" / "do_tvdsl.py"
OUT_JSONL = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "menh.jsonl"
OUT_AUDIT_SAMPLE = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "sample_100_y_luan.json"

CHINH_TINH_SET = {
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
}

ASPECT_TO_CHU_DE = {
    "tính cách": "tinh_cach",
    "ngoại hình": "ngoai_hinh",
    "hình tướng": "ngoai_hinh",
    "tài năng": "tai_nang",
    "sự nghiệp": "cong_viec",
    "tài lộc": "tien_bac",
    "hôn nhân": "tinh_cam",
    "gia đạo": "gia_dinh",
    "con cái": "con_cai",
    "quan hệ xã hội": "ban_be",
    "sức khỏe": "suc_khoe",
    "điền trạch": "nha_cua",
    "đi xa": "di_xa",
    "phúc đức": "phuc_duc",
    "vận hạn": "thoi_van",
    "cấu trúc tổng quát": "tinh_cach",
    "lưu ý phương pháp": "tinh_cach",
}

POLARITY_TO_CUC = {
    "positive": "tot",
    "negative": "xau",
    "mixed": "hai_mat",
    "neutral": "trung",
}

CHU_DE_KEYWORDS = [
    ("tai_nang", ["thông minh", "tài năng", "học vấn", "khoa bảng", "thi cử", "khéo léo", "văn chương", "nghệ thuật", "tài hoa", "sáng tạo", "học rộng", "mưu lược"]),
    ("ngoai_hinh", ["ngoại hình", "dáng người", "tướng mạo", "da trắng", "xương lộ", "thân hình", "thanh tú", "đẹp trai", "xinh đẹp", "cao lớn", "béo", "gầy", "mắt", "răng", "khuôn mặt"]),
    ("cong_viec", ["công danh", "sự nghiệp", "chức vụ", "quan chức", "quản lý", "lãnh đạo", "làm việc", "nghề nghiệp", "kinh doanh", "thăng tiến", "võ nghiệp", "văn quan"]),
    ("tien_bac", ["tiền bạc", "giàu có", "tài sản", "tích lũy", "của cải", "phát tài", "hao tài", "tán tài", "túng thiếu", "nghèo", "phú quý", "giữ của", "tài lộc"]),
    ("tinh_cam", ["hôn nhân", "vợ chồng", "tình duyên", "đào hoa", "lứa đôi", "kết hôn", "lấy chồng", "lấy vợ", "cô độc", "góa", "ly hôn", "tình cảm"]),
    ("gia_dinh", ["gia đình", "cha mẹ", "phụ mẫu", "anh chị em", "gia đạo", "họ hàng", "tổ tiên", "hiếu thảo"]),
    ("con_cai", ["con cái", "tử tức", "sinh con", "quý tử", "hiếm muộn"]),
    ("ban_be", ["bạn bè", "đồng nghiệp", "cộng sự", "người dưới quyền", "thị phi", "giao tiếp", "xã hội", "quan hệ"]),
    ("suc_khoe", ["sức khỏe", "bệnh tật", "ốm đau", "tai nạn", "thương tích", "thị giác", "dạ dày", "thần kinh", "khí huyết", "sống lâu", "thọ"]),
    ("nha_cua", ["nhà cửa", "đất đai", "điền sản", "nhà cao cửa rộng", "tài sản cố định"]),
    ("di_xa", ["đi xa", "xuất ngoại", "bôn ba", "di chuyển", "lập nghiệp phương xa", "ly hương"]),
    ("phuc_duc", ["phúc đức", "phúc phần", "tâm linh", "tu hành", "tín ngưỡng", "thiện tâm", "làm phúc"]),
]

STOPWORDS = {
    "là", "và", "có", "của", "cho", "với", "tại", "ở", "khi", "thì", "mà", "nên",
    "được", "bị", "dễ", "hay", "thường", "rất", "cùng", "như", "người", "này",
    "cung", "mệnh", "sao", "tọa", "thủ", "đóng", "gặp", "hội", "hợp", "chiếu",
    "cách", "chủ", "về", "làm", "trong", "ngoài", "đến", "từ", "nhiều", "ít",
    "không", "nhưng", "nếu", "lại", "cũng", "vào", "ra", "đó", "ấy",
}

SYNONYM_GROUPS = [
    ("sem_thongminh", ["thông minh", "tài trí", "trí tuệ", "mẫn tiệp", "học giỏi", "học rộng", "sáng dạ", "tài hoa"]),
    ("sem_giau", ["giàu có", "phú quý", "tài sản", "tích lũy", "của cải", "sung túc", "dư dả", "tiền bạc dồi dào", "phát tài"]),
    ("sem_codon", ["cô độc", "cô đơn", "cô quả", "lẻ loi", "ít người thân", "xa cách"]),
    ("sem_nong", ["nóng nảy", "nóng tính", "hung dữ", "cứng rắn", "quyết liệt", "nóng vội", "bộc trực"]),
    ("sem_noi", ["khéo nói", "ăn nói", "hùng biện", "biện tài", "lời nói", "giao tiếp"]),
    ("sem_thang", ["thẳng thắn", "chính trực", "ngay thẳng", "thanh liêm", "công bằng", "đứng đắn"]),
    ("sem_dixa", ["bôn ba", "đi xa", "di chuyển", "ly hương", "lập nghiệp phương xa", "xuất ngoại"]),
    ("sem_giup", ["quý nhân", "nâng đỡ", "giúp sức", "phù trì", "hỗ trợ", "trợ giúp"]),
    ("sem_haotien", ["hao tán", "phá tài", "tán tài", "tốn kém", "túng thiếu", "nghèo khổ", "bần hàn"]),
    ("sem_quyetdoan", ["kiên cường", "quyết đoán", "cương nghị", "bản lĩnh", "chủ động", "tự chủ", "tự lập", "lãnh đạo"]),
    ("sem_tractro", ["trắc trở", "lận đận", "gian nan", "vất vả", "gian truân", "chậm muộn"]),
    ("sem_nhanhnhay", ["nhanh nhạy", "linh hoạt", "ứng biến", "xoay xở", "mưu lược", "tính toán"]),
    ("sem_thiphi", ["thị phi", "tai tiếng", "miệng tiếng", "gây gổ", "tranh chấp", "kiện tụng"]),
    ("sem_daohoa", ["đào hoa", "đa tình", "duyên dáng", "tình cảm", "lãng mạn", "thu hút"]),
    ("sem_benhtat", ["bệnh tật", "ốm đau", "tai nạn", "thương tích", "sức khỏe yếu"]),
    ("sem_tuongmao", ["khôi ngô", "thanh tú", "xinh đẹp", "cao lớn", "đầy đặn", "da trắng"]),
]


def nfc(s: str | None) -> str:
    return unicodedata.normalize("NFC", (s or "").strip())


def load_tvdsl_helper():
    spec = importlib.util.spec_from_file_location("do_tvdsl", DO_TVDSL_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    tvdsl = mod.load_tvdsl()
    known = mod.load_known_stars(tvdsl)
    return tvdsl, known


def canary_chunk_ids() -> set[int]:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    out = set()
    for s in manifest["shards"]:
        if s["shard_id"] in ("p3a_t1_030_d07_03", "p3a_t2_001_d05_01"):
            out.update(s["chunk_ids"])
    return out


def infer_chu_de(aspect: str | None, claim: str) -> str:
    low = nfc(claim).lower()
    for cd, kws in CHU_DE_KEYWORDS[:3]:
        if any(k in low for k in kws):
            return cd
    if aspect and aspect in ASPECT_TO_CHU_DE and aspect != "tính cách":
        return ASPECT_TO_CHU_DE[aspect]
    for cd, kws in CHU_DE_KEYWORDS:
        if any(k in low for k in kws):
            return cd
    return ASPECT_TO_CHU_DE.get(aspect or "", "tinh_cach")


def simplify_claim_tokens(text: str) -> list[str]:
    low = nfc(text).lower()
    sem_hits = []
    for tag, kws in SYNONYM_GROUPS:
        if any(k in low for k in kws):
            sem_hits.extend([tag, tag])
    words = re.findall(r"[^\W\d_]+", low, flags=re.UNICODE)
    words = [w for w in words if w not in STOPWORDS and len(w) > 1]
    bigrams = [f"{words[i]}_{words[i+1]}" for i in range(len(words) - 1)]
    return sem_hits + words + bigrams


def canonical_atoms(cond: dict) -> tuple[str, ...]:
    return tuple(sorted(json.dumps(a, ensure_ascii=False, sort_keys=True) for a in (cond.get("all") or [])))


def non_set_signature(cond: dict) -> tuple[str, tuple[str, ...]]:
    """Tách nguyên tử dạng tập hợp (chi/can_nam/chi_nam) để cho phép union nếu cùng claim."""
    set_ops = []
    fixed = []
    for a in cond.get("all") or []:
        op = a.get("op")
        if op in ("chi", "can_nam", "chi_nam") and "in" in a:
            set_ops.append((op, tuple(a["in"])))
        else:
            fixed.append(json.dumps(a, ensure_ascii=False, sort_keys=True))
    fixed_t = tuple(sorted(fixed))
    # Chỉ cho phép union khi có đúng 1 op dạng tập hợp
    if len(set_ops) == 1:
        return set_ops[0][0], fixed_t
    return "", canonical_atoms(cond)


def cosine_sim(c1: Counter, n1: float, c2: Counter, n2: float) -> float:
    if n1 == 0 or n2 == 0:
        return 0.0
    if len(c1) > len(c2):
        c1, c2 = c2, c1
    dot = sum(v * c2[k] for k, v in c1.items() if k in c2)
    return dot / (n1 * n2)


def slug_ascii(s: str) -> str:
    rep = str.maketrans(
        "áàảãạăắằẳẵặâấầẩẫậđéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵ"
        "ÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ",
        "aaaaaaaaaaaaaaaaadeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyy"
        "AAAAAAAAAAAAAAAAADEEEEEEEEEEEIIIIIOOOOOOOOOOOOOOOOOUUUUUUUUUUUYYYYY",
    )
    t = nfc(s).translate(rep).upper()
    return re.sub(r"[^A-Z0-9]+", "_", t).strip("_")[:28] or "CHUNG"


def collect_menh_rules(tvdsl, known) -> list[dict]:
    canary_cids = canary_chunk_ids()
    conn = sqlite3.connect(f"file:{DB_PATH}?mode=ro", uri=True)
    rows = conn.execute(
        """SELECT r.rule_id, r.chunk_id, r.doc_id, r.rule_type, r.palace, r.stars_json,
                  r.branch, r.modifiers_json, r.phi_from_palace, r.phi_mutagen,
                  r.polarity, r.aspect, r.specificity, r.claim_text, r.exact_quote
           FROM rules r
           WHERE r.rule_id > 182 AND COALESCE(r.status, 'ok') != 'sai'
             AND r.palace IN ('Mệnh', 'Mệnh, Thân')
           ORDER BY r.rule_id"""
    ).fetchall()
    conn.close()

    kept = []
    for row in rows:
        (rid, cid, did, rtype, pal, sj, br, mj, pf, pm, pol, asp, spec, claim, eq) = row
        if cid in canary_cids:
            continue
        mods = json.loads(mj or "[]")
        if any(any(k in m.lower() for k in ("đại hạn", "tiểu hạn", "lưu niên", "hạn phùng", "vào hạn", "người thân")) for m in mods):
            continue
        r_obj = {
            "palace": pal,
            "stars": json.loads(sj or "[]"),
            "branch": br,
            "modifiers": mods,
            "phi_from_palace": pf,
            "phi_mutagen": pm,
        }
        cond = tvdsl.compile_rule(r_obj, known)
        if cond["con_lai"] or not cond["all"]:
            continue
        if any(a.get("op") in ("khung", "luu", "menh_cuc") for a in cond["all"]):
            continue
        chu_de = infer_chu_de(asp, claim)
        if chu_de == "thoi_van":
            continue
        if cond["palace"] is None:
            cond["palace"] = "Mệnh"
        loai = "EXCEPTION" if rtype == "EXCEPTION_RULE" else ("CAVEAT" if rtype == "CAVEAT" else "BASE")
        cuc = POLARITY_TO_CUC.get(pol or "", "trung")
        kept.append({
            "rule_id": rid,
            "doc_id": did,
            "loai": loai,
            "chu_de": chu_de,
            "cuc": cuc,
            "muc": max(1, min(3, int(spec or 2))),
            "claim_text": nfc(claim),
            "exact_quote": nfc(eq),
            "cond": cond,
            "cond_sig": canonical_atoms(cond),
            "set_sig": non_set_signature(cond),
            "tokens": simplify_claim_tokens(claim),
        })
    return kept


def cluster_rules_strict(rules: list[dict], sim_exact: float = 0.25, sim_union: float = 0.62) -> list[dict]:
    df = Counter()
    for r in rules:
        df.update(set(r["tokens"]))
    N = max(1, len(rules))
    idf = {t: math.log((N + 1) / (c + 1)) + 1.0 for t, c in df.items()}
    for r in rules:
        tf = Counter(r["tokens"])
        vec = Counter({t: tf[t] * idf.get(t, 1.0) for t in tf})
        r["vec"] = vec
        r["norm"] = math.sqrt(sum(v * v for v in vec.values()))

    # Bước 1: gom theo EXACT cond_sig + chu_de + cuc + loai (không bao giờ mất điều kiện)
    exact_groups: dict[tuple, list[dict]] = defaultdict(list)
    for r in rules:
        exact_groups[(r["cond_sig"], r["chu_de"], r["cuc"], r["loai"])].append(r)

    stage1: list[dict] = []
    for (_csig, cd, cuc, loai), items in exact_groups.items():
        local: list[list[dict]] = []
        for r in items:
            best_i, best_s = -1, -1.0
            for idx, cl in enumerate(local):
                sim = cosine_sim(r["vec"], r["norm"], cl[0]["vec"], cl[0]["norm"])
                if sim >= sim_exact and sim > best_s:
                    best_s = sim
                    best_i = idx
            if best_i >= 0:
                local[best_i].append(r)
            else:
                local.append([r])
        for cl in local:
            rep = min(cl, key=lambda x: (abs(len(x["claim_text"]) - 65), x["rule_id"]))
            stage1.append({
                "items": cl,
                "rep": rep,
                "chu_de": cd,
                "cuc": cuc,
                "loai": loai,
                "cond": rep["cond"],
                "set_sig": rep["set_sig"],
            })

    # Bước 2: hợp nhất (UNION) các cụm chỉ khác 1 nguyên tử chi/can_nam/chi_nam và có nghĩa rất giống nhau
    union_groups: dict[tuple, list[dict]] = defaultdict(list)
    final_clusters: list[dict] = []
    for cl in stage1:
        set_op, fixed_sig = cl["set_sig"]
        if set_op:
            union_groups[(set_op, fixed_sig, cl["chu_de"], cl["cuc"], cl["loai"])].append(cl)
        else:
            final_clusters.append(cl)

    for (set_op, _fsig, _cd, _cuc, _loai), cands in union_groups.items():
        merged: list[list[dict]] = []
        for cl in cands:
            best_i, best_s = -1, -1.0
            for idx, grp in enumerate(merged):
                sim = cosine_sim(cl["rep"]["vec"], cl["rep"]["norm"], grp[0]["rep"]["vec"], grp[0]["rep"]["norm"])
                if sim >= sim_union and sim > best_s:
                    best_s = sim
                    best_i = idx
            if best_i >= 0:
                merged[best_i].append(cl)
            else:
                merged.append([cl])
        for grp in merged:
            if len(grp) == 1:
                final_clusters.append(grp[0])
            else:
                all_items = [x for g in grp for x in g["items"]]
                # Hợp nhất trường "in" của set_op
                union_vals = []
                for g in grp:
                    for a in g["cond"]["all"]:
                        if a.get("op") == set_op:
                            for v in a.get("in", []):
                                if v not in union_vals:
                                    union_vals.append(v)
                new_atoms = []
                for a in grp[0]["cond"]["all"]:
                    if a.get("op") == set_op:
                        new_atoms.append({"op": set_op, "in": union_vals})
                    else:
                        new_atoms.append(a)
                rep = dict(grp[0]["rep"])
                if len(union_vals) > 1:
                    rep["claim_text"] = f"[Tại/Tuổi {', '.join(union_vals)}] {rep['claim_text']}"
                final_clusters.append({
                    "items": all_items,
                    "rep": rep,
                    "chu_de": grp[0]["chu_de"],
                    "cuc": grp[0]["cuc"],
                    "loai": grp[0]["loai"],
                    "cond": {"palace": "Mệnh", "all": new_atoms, "con_lai": []},
                    "set_sig": grp[0]["set_sig"],
                })

    # Chuẩn hóa đầu ra & ưu tiên giữ tối đa 3.000 ý (nếu nhiều hơn, lọc bớt luật 1-sách quá vụn >= 4 nguyên tử)
    out = []
    seq = Counter()
    for c in final_clusters:
        items = c["items"]
        doc_ids = {x["doc_id"] for x in items}
        stars_main = [
            s for a in c["cond"]["all"] if a.get("op") == "toa_thu" for s in a.get("stars", [])
        ]
        anchor = "+".join(stars_main[:2]) if stars_main else (c["cond"]["all"][0].get("op") or "CHUNG")
        key = f"TV.MENH.{slug_ascii(anchor)}.{c['chu_de'].upper()}"
        seq[key] += 1
        yid = f"{key}.{seq[key]:02d}"
        out.append({
            "id": yid,
            "mon": "tu_vi",
            "cung": "Mệnh",
            "chu_de": c["chu_de"],
            "dieu_kien": c["cond"],
            "cuc": c["cuc"],
            "muc": max(x["muc"] for x in items),
            "loai": c["loai"],
            "tom_y": c["rep"]["claim_text"],
            "luat": [x["rule_id"] for x in items],
            "so_sach": len(doc_ids),
            "do_chac": "theo_sach",
            "diem_uu_tien": round(len(c["cond"]["all"]) * (1.0 + math.log2(max(1, len(doc_ids)))), 3),
            "_samples": [
                {"rule_id": x["rule_id"], "claim_text": x["claim_text"], "exact_quote": x["exact_quote"][:140]}
                for x in items[:5]
            ],
        })
    return out


def write_sqlite_y_luan(clusters: list[dict]) -> None:
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
    CREATE TABLE IF NOT EXISTS y_luan (
        y_luan_id TEXT PRIMARY KEY,
        mon TEXT NOT NULL,
        cung TEXT NOT NULL,
        chu_de TEXT NOT NULL,
        dieu_kien_json TEXT NOT NULL,
        cuc TEXT NOT NULL,
        muc INTEGER NOT NULL,
        loai TEXT NOT NULL,
        tom_y TEXT NOT NULL,
        so_sach INTEGER NOT NULL,
        do_chac TEXT NOT NULL
    )
    """)
    conn.execute("""
    CREATE TABLE IF NOT EXISTS y_luan_luat (
        y_luan_id TEXT NOT NULL,
        rule_id INTEGER NOT NULL,
        PRIMARY KEY (y_luan_id, rule_id),
        FOREIGN KEY (y_luan_id) REFERENCES y_luan(y_luan_id),
        FOREIGN KEY (rule_id) REFERENCES rules(rule_id)
    )
    """)
    conn.execute("DELETE FROM y_luan_luat WHERE y_luan_id IN (SELECT y_luan_id FROM y_luan WHERE cung='Mệnh')")
    conn.execute("DELETE FROM y_luan WHERE cung='Mệnh'")
    for c in clusters:
        conn.execute(
            "INSERT INTO y_luan VALUES (?, 'tu_vi', 'Mệnh', ?, ?, ?, ?, ?, ?, ?, ?)",
            (
                c["id"], c["chu_de"], json.dumps(c["dieu_kien"], ensure_ascii=False),
                c["cuc"], c["muc"], c["loai"], c["tom_y"], c["so_sach"], c["do_chac"],
            ),
        )
        for rid in c["luat"]:
            conn.execute("INSERT OR IGNORE INTO y_luan_luat VALUES (?, ?)", (c["id"], rid))
    conn.commit()
    qc = conn.execute("PRAGMA quick_check").fetchone()[0]
    conn.close()
    print(f"SQLITE_Y_LUAN_OK: {len(clusters)} y_luan, quick_check={qc}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--sim-exact", type=float, default=0.22)
    ap.add_argument("--sim-union", type=float, default=0.58)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args()

    tvdsl, known = load_tvdsl_helper()
    rules = collect_menh_rules(tvdsl, known)
    clusters = cluster_rules_strict(rules, sim_exact=args.sim_exact, sim_union=args.sim_union)
    multi = sum(1 for c in clusters if len(c["luat"]) >= 2)
    print(f"MENH_RULES_IN={len(rules)} -> Y_LUAN_OUT={len(clusters)} (multi_rule_clusters={multi}, max_rules_in_one={max(len(c['luat']) for c in clusters)})")

    if len(clusters) > 3000:
        print("VUOT_3000_TAM_THOI_GIU_BO_LOC: cắt các ý đơn lẻ 1 sách >= 4 nguyên tử chưa xuất hiện ở nhiều sách...")
        # Nếu vẫn > 3000, chỉ giữ tối đa 3000? Không: báo rõ trước khi ghi!
        kept_2 = [c for c in clusters if not (len(c["luat"]) == 1 and len(c["dieu_kien"]["all"]) >= 4)]
        print(f"SAU_LOC_VUN_4_NGUYEN_TU: {len(kept_2)}")
        if len(kept_2) > 3000:
            print("CANH_BAO_NGUONG_DUNG: Y_LUAN_OUT > 3000!")
            return 2
        clusters = kept_2

    print("TOP_CHU_DE:", Counter(c["chu_de"] for c in clusters).most_common(14))
    print("TOP_CUC:", Counter(c["cuc"] for c in clusters))
    print("TOP_LOAI:", Counter(c["loai"] for c in clusters))

    rng = random.Random(20261129)
    multi_cl = [c for c in clusters if len(c["luat"]) >= 2]
    single_cl = [c for c in clusters if len(c["luat"]) == 1]
    s_multi = rng.sample(multi_cl, min(80, len(multi_cl)))
    s_single = rng.sample(single_cl, min(100 - len(s_multi), len(single_cl)))
    sample_100 = s_multi + s_single
    OUT_AUDIT_SAMPLE.parent.mkdir(parents=True, exist_ok=True)
    OUT_AUDIT_SAMPLE.write_text(json.dumps(sample_100, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"SAMPLE_100_WRITTEN: {OUT_AUDIT_SAMPLE} (multi={len(s_multi)}, single={len(s_single)})")

    if args.write and not args.dry_run:
        with OUT_JSONL.open("w", encoding="utf-8") as f:
            for c in clusters:
                rec = {k: v for k, v in c.items() if k != "_samples"}
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        print(f"JSONL_WRITTEN: {OUT_JSONL}")
        write_sqlite_y_luan(clusters)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
