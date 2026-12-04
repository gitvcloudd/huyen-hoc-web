#!/usr/bin/env python3
"""WP6 Bước 1: Biên dịch luật và gom ý luận cho 11 cung còn lại (không đụng Mệnh).

Giữ nguyên thuật toán gom chặt & chuẩn WP5b của gom_y_luan_menh.py:
  1. Chỉ gom các luật CÙNG chữ ký điều kiện cốt lõi (`cond_sig`), cùng (`chu_de`, `cuc`, `loai`),
     và tương đồng ngữ nghĩa (`cosine >= sim_exact`).
  2. Hợp nhất (UNION) các cụm chỉ khác 1 nguyên tử `chi`/`can_nam`/`chi_nam` khi `cosine >= sim_union`.
  3. Rào chắn WP1 & WP5b: loại Pilot (rule_id <= 182), Canary v2.0, `status='sai'`, luật vận hạn,
     mảnh cụt (< 20 ký tự), tự vá `min_count=2` cho "nhiều sát/cát/văn tinh" và `trang_thai` chính tinh
     nếu `claim_text` nêu rõ miếu/vượng/đắc/hãm.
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
Y_LUAN_DIR = REPO_ROOT / "luan" / "tu_vi" / "y_luan"
OUT_AUDIT_SAMPLE = Y_LUAN_DIR / "sample_100_11_cung.json"

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cung_meta  # noqa: E402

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
}

POLARITY_TO_CUC = {
    "positive": "tot",
    "negative": "xau",
    "mixed": "hai_mat",
    "neutral": "trung",
}

CHU_DE_KEYWORDS = [
    ("tai_nang", ["thông minh", "tài năng", "học vấn", "khoa bảng", "thi cử", "khéo léo", "văn chương", "nghệ thuật", "tài hoa", "sáng tạo", "học rộng", "mưu lược"]),
    ("ngoai_hinh", ["ngoại hình", "dáng người", "tướng mạo", "da trắng", "xương lộ", "thân hình", "thanh tú", "đẹp trai", "xinh đẹp", "cao lớn", "khuôn mặt"]),
    ("cong_viec", ["công danh", "sự nghiệp", "chức vụ", "quan chức", "quản lý", "lãnh đạo", "làm việc", "nghề nghiệp", "kinh doanh", "thăng tiến", "võ nghiệp", "văn quan"]),
    ("tien_bac", ["tiền bạc", "giàu có", "tài sản", "tích lũy", "của cải", "phát tài", "hao tài", "tán tài", "túng thiếu", "nghèo", "phú quý", "giữ của", "tài lộc"]),
    ("tinh_cam", ["hôn nhân", "vợ chồng", "tình duyên", "đào hoa", "lứa đôi", "kết hôn", "lấy chồng", "lấy vợ", "phu thê", "ly hôn", "tình cảm"]),
    ("gia_dinh", ["gia đình", "cha mẹ", "phụ mẫu", "anh chị em", "huynh đệ", "gia đạo", "họ hàng", "hiếu thảo"]),
    ("con_cai", ["con cái", "tử tức", "sinh con", "quý tử", "hiếm muộn", "đẻ con"]),
    ("ban_be", ["bạn bè", "đồng nghiệp", "cộng sự", "người dưới quyền", "thị phi", "giao tiếp", "xã hội", "nô bộc", "thuộc hạ"]),
    ("suc_khoe", ["sức khỏe", "bệnh tật", "ốm đau", "tai nạn", "thương tích", "thị giác", "dạ dày", "thần kinh", "khí huyết", "tật ách"]),
    ("nha_cua", ["nhà cửa", "đất đai", "điền sản", "điền trạch", "nhà cao cửa rộng", "tài sản cố định", "bất động sản"]),
    ("di_xa", ["đi xa", "xuất ngoại", "bôn ba", "di chuyển", "lập nghiệp phương xa", "ly hương", "thiên di"]),
    ("phuc_duc", ["phúc đức", "phúc phần", "tâm linh", "tu hành", "tín ngưỡng", "thiện tâm", "làm phúc", "dòng họ"]),
]

STOPWORDS = {
    "là", "và", "có", "của", "cho", "với", "tại", "ở", "khi", "thì", "mà", "nên",
    "được", "bị", "dễ", "hay", "thường", "rất", "cùng", "như", "người", "này",
    "cung", "sao", "tọa", "thủ", "đóng", "gặp", "hội", "hợp", "chiếu",
    "cách", "chủ", "về", "làm", "trong", "ngoài", "đến", "từ", "nhiều", "ít",
    "không", "nhưng", "nếu", "lại", "cũng", "vào", "ra", "đó", "ấy",
}

SYNONYM_GROUPS = [
    ("sem_thongminh", ["thông minh", "tài trí", "trí tuệ", "mẫn tiệp", "học giỏi", "học rộng", "sáng dạ", "tài hoa"]),
    ("sem_giau", ["giàu có", "phú quý", "tài sản", "tích lũy", "của cải", "sung túc", "dư dả", "tiền bạc dồi dào", "phát tài"]),
    ("sem_codon", ["cô độc", "cô đơn", "cô quả", "lẻ loi", "ít người thân", "xa cách", "ly tán"]),
    ("sem_nong", ["nóng nảy", "nóng tính", "hung dữ", "cứng rắn", "quyết liệt", "nóng vội", "bộc trực"]),
    ("sem_noi", ["khéo nói", "ăn nói", "hùng biện", "biện tài", "lời nói", "giao tiếp"]),
    ("sem_thang", ["thẳng thắn", "chính trực", "ngay thẳng", "thanh liêm", "công bằng", "đứng đắn"]),
    ("sem_dixa", ["bôn ba", "đi xa", "di chuyển", "ly hương", "lập nghiệp phương xa", "xuất ngoại"]),
    ("sem_giup", ["quý nhân", "nâng đỡ", "giúp sức", "phù trì", "hỗ trợ", "trợ giúp"]),
    ("sem_haotien", ["hao tán", "phá tài", "tán tài", "tốn kém", "túng thiếu", "nghèo khổ", "bần hàn"]),
    ("sem_quyetdoan", ["kiên cường", "quyết đoán", "cương nghị", "bản lĩnh", "chủ động", "tự chủ", "tự lập", "lãnh đạo"]),
    ("sem_tractro", ["trắc trở", "lận đận", "gian nan", "vất vả", "gian truân", "chậm muộn", "bất hòa"]),
    ("sem_nhanhnhay", ["nhanh nhạy", "linh hoạt", "ứng biến", "xoay xở", "mưu lược", "tính toán"]),
    ("sem_thiphi", ["thị phi", "tai tiếng", "miệng tiếng", "gây gổ", "tranh chấp", "kiện tụng"]),
    ("sem_daohoa", ["đào hoa", "đa tình", "duyên dáng", "tình cảm", "lãng mạn", "thu hút"]),
    ("sem_benhtat", ["bệnh tật", "ốm đau", "tai nạn", "thương tích", "sức khỏe yếu"]),
    ("sem_tuongmao", ["khôi ngô", "thanh tú", "xinh đẹp", "cao lớn", "đầy đặn", "da trắng"]),
]

MIN_COUNT_RX = re.compile(r"(nhiều\s+(?:sát|cát|bại|văn)\s*tinh|nhiều\s+sát|tứ\s+sát|lục\s+sát|lục\s+bại)", re.I)
HAN_MOD_KW = ("đại hạn", "tiểu hạn", "lưu niên", "hạn phùng", "vào hạn")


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


def infer_chu_de_cung(aspect: str | None, claim: str, default_cd: str) -> str:
    asp = nfc(aspect).lower()
    low = nfc(claim).lower()
    if asp in ASPECT_TO_CHU_DE and asp != "tính cách":
        return ASPECT_TO_CHU_DE[asp]
    for cd, kws in CHU_DE_KEYWORDS:
        if cd == default_cd and any(k in low for k in kws):
            return cd
    for cd, kws in CHU_DE_KEYWORDS:
        if any(k in low for k in kws):
            return cd
    if asp == "tính cách" and any(k in low for k in ("tính tình", "tính cách", "tính khí", "tâm tính", "hiền lành", "nóng nảy", "bướng bỉnh")):
        return "tinh_cach"
    return default_cd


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
    set_ops = []
    fixed = []
    for a in cond.get("all") or []:
        op = a.get("op")
        if op in ("chi", "can_nam", "chi_nam") and "in" in a:
            set_ops.append((op, tuple(a["in"])))
        else:
            fixed.append(json.dumps(a, ensure_ascii=False, sort_keys=True))
    fixed_t = tuple(sorted(fixed))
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


def patch_cond_wp5b(cond: dict, claim: str, exact_quote: str) -> tuple[bool, int]:
    """Áp dụng vá an toàn theo bài học WP5b; trả về (giữ_lại, số_lần_vá)."""
    atoms = cond.get("all") or []
    text_comb = f"{claim} | {exact_quote}"
    patches = 0

    if MIN_COUNT_RX.search(text_comb):
        for a in atoms:
            if a.get("op") == "nhom" and a.get("min_count", 1) < 2:
                a["min_count"] = 2
                patches += 1

    # Nếu rule chỉ định rõ 1 chính tinh tọa thủ và claim nêu rõ miếu/vượng/đắc/hãm gần tên sao mà thiếu atom trang_thai
    toa_majors = [s for a in atoms if a.get("op") == "toa_thu" for s in a.get("stars", []) if s in CHINH_TINH_SET]
    if len(toa_majors) == 1:
        star = toa_majors[0]
        has_tt = any(a.get("op") == "trang_thai" and a.get("star") == star for a in atoms)
        if not has_tt:
            m = re.search(rf"{re.escape(star)}[^.;,]{{0,24}}\b(miếu vượng|vượng miếu|miếu địa|hãm địa|đắc địa|bình hòa)\b", claim, re.I)
            if m:
                kw = m.group(1).lower()
                if "miếu" in kw and "vượng" in kw:
                    in_vals = ["Miếu", "Vượng"]
                elif "miếu" in kw:
                    in_vals = ["Miếu"]
                elif "hãm" in kw:
                    in_vals = ["Hãm"]
                elif "đắc" in kw:
                    in_vals = ["Miếu", "Vượng", "Đắc"]
                else:
                    in_vals = []
                if in_vals:
                    atoms.append({"op": "trang_thai", "star": star, "in": in_vals})
                    patches += 1

    return True, patches


def collect_rules_11_cung(tvdsl, known, target_slugs: set[str]) -> tuple[dict[str, list[dict]], dict[str, int]]:
    canary_cids = canary_chunk_ids()
    conn = sqlite3.connect(f"file:{DB_PATH}?mode=ro", uri=True)
    rows = conn.execute(
        """SELECT r.rule_id, r.chunk_id, r.doc_id, r.rule_type, r.palace, r.stars_json,
                  r.branch, r.modifiers_json, r.phi_from_palace, r.phi_mutagen,
                  r.polarity, r.aspect, r.specificity, r.claim_text, r.exact_quote
           FROM rules r
           WHERE r.rule_id > 182 AND COALESCE(r.status, 'ok') != 'sai'
             AND r.palace IS NOT NULL AND TRIM(r.palace) != ''
           ORDER BY r.rule_id"""
    ).fetchall()
    conn.close()

    by_slug: dict[str, list[dict]] = defaultdict(list)
    stats = Counter()

    for row in rows:
        (rid, cid, did, rtype, pal, sj, br, mj, pf, pm, pol, asp, spec, claim, eq) = row
        if cid in canary_cids:
            continue
        claim_n = nfc(claim)
        if len(claim_n) < 20:
            stats["drop_short"] += 1
            continue
        mods = json.loads(mj or "[]")
        if any(any(k in m.lower() for k in HAN_MOD_KW) for m in mods):
            continue

        raw_parts = [x.strip() for x in (pal or "").split(",") if x.strip()]
        target_palaces: list[dict] = []
        seen_t = set()
        for pt in raw_parts:
            pt_norm = cung_meta.PALACE_ALIASES.get(pt, pt)
            meta = cung_meta.CUNG_BY_TEN.get(pt_norm)
            if meta and meta["slug"] in target_slugs and meta["slug"] not in seen_t:
                seen_t.add(meta["slug"])
                target_palaces.append(meta)
        if not target_palaces:
            continue

        stars = json.loads(sj or "[]")
        for meta in target_palaces:
            r_obj = {
                "palace": meta["ten"],
                "stars": stars,
                "branch": br,
                "modifiers": mods,
                "phi_from_palace": pf,
                "phi_mutagen": pm,
            }
            cond = tvdsl.compile_rule(r_obj, known)
            if cond["con_lai"] or not cond["all"]:
                stats["drop_uncompiled"] += 1
                continue
            if any(a.get("op") in ("khung", "luu", "menh_cuc") for a in cond["all"]):
                stats["drop_han_op"] += 1
                continue

            chu_de = infer_chu_de_cung(asp, claim_n, meta["chu_de_chinh"])
            if chu_de == "thoi_van":
                stats["drop_thoi_van"] += 1
                continue

            cond["palace"] = meta["ten"]
            ok_keep, n_patch = patch_cond_wp5b(cond, claim_n, nfc(eq))
            if not ok_keep:
                continue
            stats["patched_atoms"] += n_patch

            loai = "EXCEPTION" if rtype == "EXCEPTION_RULE" else ("CAVEAT" if rtype == "CAVEAT" else "BASE")
            cuc = POLARITY_TO_CUC.get(pol or "", "trung")
            by_slug[meta["slug"]].append({
                "rule_id": rid,
                "doc_id": did,
                "loai": loai,
                "chu_de": chu_de,
                "cuc": cuc,
                "muc": max(1, min(3, int(spec or 2))),
                "claim_text": claim_n,
                "exact_quote": nfc(eq),
                "cond": cond,
                "cond_sig": canonical_atoms(cond),
                "set_sig": non_set_signature(cond),
                "tokens": simplify_claim_tokens(claim_n),
            })
            stats["kept_rules"] += 1

    return by_slug, dict(stats)


def cluster_rules_for_palace(meta: dict, rules: list[dict], sim_exact: float = 0.22, sim_union: float = 0.58) -> list[dict]:
    if not rules:
        return []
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
                    "cond": {"palace": meta["ten"], "all": new_atoms, "con_lai": []},
                    "set_sig": grp[0]["set_sig"],
                })

    out = []
    seq = Counter()
    for c in final_clusters:
        items = c["items"]
        doc_ids = {x["doc_id"] for x in items}
        stars_main = [s for a in c["cond"]["all"] if a.get("op") == "toa_thu" for s in a.get("stars", [])]
        anchor = "+".join(stars_main[:2]) if stars_main else (c["cond"]["all"][0].get("op") or "CHUNG")
        key = f"TV.{meta['id_slug']}.{slug_ascii(anchor)}.{c['chu_de'].upper()}"
        seq[key] += 1
        yid = f"{key}.{seq[key]:02d}"
        out.append({
            "id": yid,
            "mon": "tu_vi",
            "phai": "nam_phai",
            "cung": meta["ten"],
            "chu_de": c["chu_de"],
            "dieu_kien": c["cond"],
            "cuc": c["cuc"],
            "muc": max(x["muc"] for x in items),
            "loai": c["loai"],
            "tom_y": c["rep"]["claim_text"],
            "luat": list(dict.fromkeys(x["rule_id"] for x in items)),
            "so_sach": len(doc_ids),
            "do_chac": "theo_sach",
            "diem_uu_tien": round(len(c["cond"]["all"]) * (1.0 + math.log2(max(1, len(doc_ids)))), 3),
            "_samples": [
                {"rule_id": x["rule_id"], "claim_text": x["claim_text"], "exact_quote": x["exact_quote"][:140]}
                for x in items[:5]
            ],
        })
    return out


def write_sqlite_y_luan_cungs(all_clusters: list[dict], palace_names: list[str]) -> None:
    if not palace_names or "Mệnh" in palace_names:
        raise ValueError("Không được ghi đè cung Mệnh trong bước WP6!")
    conn = sqlite3.connect(DB_PATH)
    q = ",".join("?" for _ in palace_names)
    conn.execute(f"DELETE FROM y_luan_luat WHERE y_luan_id IN (SELECT y_luan_id FROM y_luan WHERE cung IN ({q}))", palace_names)
    conn.execute(f"DELETE FROM y_luan WHERE cung IN ({q})", palace_names)
    for c in all_clusters:
        conn.execute(
            "INSERT INTO y_luan VALUES (?, 'tu_vi', ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (
                c["id"], c["cung"], c["chu_de"], json.dumps(c["dieu_kien"], ensure_ascii=False),
                c["cuc"], c["muc"], c["loai"], c["tom_y"], c["so_sach"], c["do_chac"],
            ),
        )
        for rid in c["luat"]:
            conn.execute("INSERT OR IGNORE INTO y_luan_luat VALUES (?, ?)", (c["id"], rid))
    conn.commit()
    qc = conn.execute("PRAGMA quick_check").fetchone()[0]
    total_yl = conn.execute("SELECT COUNT(*) FROM y_luan").fetchone()[0]
    menh_yl = conn.execute("SELECT COUNT(*) FROM y_luan WHERE cung='Mệnh'").fetchone()[0]
    conn.close()
    print(f"SQLITE_Y_LUAN_12C_OK: total={total_yl} (Mệnh={menh_yl}, 11_cung={len(all_clusters)}), quick_check={qc}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--sim-exact", type=float, default=0.22)
    ap.add_argument("--sim-union", type=float, default=0.58)
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args()

    target_metas = cung_meta.CUNG_11_SAU_MENH
    target_slugs = {m["slug"] for m in target_metas}
    tvdsl, known = load_tvdsl_helper()
    by_slug, r_stats = collect_rules_11_cung(tvdsl, known, target_slugs)
    print("COLLECT_STATS:", json.dumps(r_stats, ensure_ascii=False))

    all_clusters: list[dict] = []
    for m in target_metas:
        rules = by_slug.get(m["slug"], [])
        cl = cluster_rules_for_palace(m, rules, sim_exact=args.sim_exact, sim_union=args.sim_union)
        multi = sum(1 for x in cl if len(x["luat"]) >= 2)
        print(f"  {m['ten']:12s} ({m['slug']:10s}): rules_in={len(rules):4d} -> y_luan={len(cl):4d} (multi={multi:3d})")
        if args.write:
            out_p = Y_LUAN_DIR / f"{m['slug']}.jsonl"
            with out_p.open("w", encoding="utf-8") as f:
                for rec in cl:
                    clean = {k: v for k, v in rec.items() if k != "_samples"}
                    f.write(json.dumps(clean, ensure_ascii=False) + "\n")
        all_clusters.extend(cl)

    rng = random.Random(20261130)
    multi_all = [c for c in all_clusters if len(c["luat"]) >= 2]
    single_all = [c for c in all_clusters if len(c["luat"]) == 1]
    s_multi = rng.sample(multi_all, min(80, len(multi_all)))
    s_single = rng.sample(single_all, min(100 - len(s_multi), len(single_all)))
    sample_100 = s_multi + s_single
    OUT_AUDIT_SAMPLE.parent.mkdir(parents=True, exist_ok=True)
    OUT_AUDIT_SAMPLE.write_text(json.dumps(sample_100, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"SAMPLE_100_11_CUNG_OK: {OUT_AUDIT_SAMPLE} (multi={len(s_multi)}, single={len(s_single)}) | total_11c_yl={len(all_clusters)}")

    if args.write:
        write_sqlite_y_luan_cungs(all_clusters, [m["ten"] for m in target_metas])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
