#!/usr/bin/env python3
"""Tầng viết (4) cho cung Mệnh: chọn phương án lời, câu nối xoay vòng, sinh câu mở và gắn căn cứ."""
from __future__ import annotations

import hashlib
import importlib.util
import json
import re
from collections import Counter
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
CAU_NOI_YAML = REPO_ROOT / "luan" / "chung" / "cau_noi.yaml"


def _load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_cau_noi() -> dict[str, list[str]]:
    lint_mod = _load_lint()
    data = lint_mod.parse_simple_yaml(CAU_NOI_YAML.read_text(encoding="utf-8"))
    out = {}
    for rel in ("bo_sung", "doi_lap", "he_qua", "dieu_kien"):
        out[rel] = [e["text"] for e in (data.get(rel) or []) if isinstance(e, dict) and e.get("text")]
    return out


def stable_index(seed_key: str, n: int) -> int:
    if n <= 1:
        return 0
    h = hashlib.sha256(seed_key.encode("utf-8")).digest()
    return int.from_bytes(h[:4], "big") % n


def do_chac_nhan(y: dict, has_caveat: bool = False) -> str:
    """Theo 03 mục 5 (WP3): 3 mức nhãn độ chắc thống nhất trên tab Xem căn cứ."""
    if has_caveat or y.get("loai") in ("CAVEAT", "EXCEPTION"):
        return "Tùy điều kiện"
    if int(y.get("so_sach", 1)) >= 2:
        return "Rõ nét"
    return "Xu hướng"


def _lowercase_first(s: str) -> str:
    s = s.strip()
    if not s:
        return s
    # Giữ nguyên nếu viết hoa tên riêng hay chữ đầu không đổi
    return s[0].lower() + s[1:]


def _connectors_clash(cn: str, next_text: str, prev_text: str = "") -> bool:
    if prev_text:
        cn_clean = cn.rstrip(",.:;!?").strip().lower()
        if cn_clean and cn_clean in prev_text.lower():
            return True
    cw = _word_list(cn)
    nw = _word_list(next_text)
    if not cw or not nw:
        return False
    first_sent = re.split(r"(?<=[.!?])\s+", (next_text or "").strip())[0]
    first_sent_words = _word_list(first_sent)
    if ("vì" in cw and "vì" in first_sent_words) or ("nên" in cw and "nên" in first_sent_words) or ("nhưng" in cw and "nhưng" in first_sent_words):
        return True
    if cw[0] == nw[0]:
        return True
    # Tránh "Dù thế, dù..." hoặc "Tuy vậy, tuy..." hoặc "Nếu..., nếu..."
    if cw[0] in ("dù", "tuy", "nếu", "vì", "nhờ") and nw[0] in ("dù", "tuy", "nếu", "vì", "nhờ") and cw[0] == nw[0]:
        return True
    if cw[-1] == nw[0]:
        return True
    return False


def _chon_cau_noi(rel: str, seed: str, cau_noi_map: dict[str, list[str]], used_cnt: Counter, next_text: str = "", prev_text: str = "") -> str:
    pool = cau_noi_map.get(rel) or []
    if not pool:
        return ""
    start = stable_index(seed, len(pool))
    for off in range(len(pool)):
        cand = pool[(start + off) % len(pool)]
        if used_cnt[cand] < 2 and not _connectors_clash(cand, next_text, prev_text):
            used_cnt[cand] += 1
            return cand
    for off in range(len(pool)):
        cand = pool[(start + off) % len(pool)]
        if not _connectors_clash(cand, next_text, prev_text):
            return cand
    return ""


def _tom_tat_mo_dau(core_loi: dict, da_chon: list[dict]) -> str:
    """Câu mở đầu tóm gọn 1–2 ý nổi bật bằng lời thường (04 mục 7.4)."""
    if da_chon:
        top_text = da_chon[0]["loi"]["loi"][0]
        # Rút câu đầu tiên gọn làm câu mở đầu nếu nó đã đủ rõ, hoặc lấy câu đầu của đoạn lõi
        first_core = re.split(r"(?<=[.!?])\s+", core_loi["loi"][0].strip())[0]
        return first_core
    return re.split(r"(?<=[.!?])\s+", core_loi["loi"][0].strip())[0]


def _word_list(s: str) -> list[str]:
    return [w.lower() for w in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", s or "", flags=re.UNICODE)]


def _has_4gram_overflow(existing_words: list[str], add_text: str) -> bool:
    comb = existing_words + _word_list(add_text)
    if len(comb) < 4:
        return False
    grams = Counter(" ".join(comb[i : i + 4]) for i in range(len(comb) - 3))
    return any(c > 2 for c in grams.values())


def _pick_option(opts: list[str], seed: str, existing_words: list[str]) -> str:
    start = stable_index(seed, len(opts))
    for off in range(len(opts)):
        cand = opts[(start + off) % len(opts)].strip()
        if not _has_4gram_overflow(existing_words, cand):
            return cand
    return opts[start].strip()


def _pick_can_cu(
    main_rids: list[int],
    opp_rids: list[int],
    cav_rids: list[int],
    can_cu_map: dict[int, dict],
    limit: int = 6,
) -> list[dict]:
    """Lấy tối đa `limit` căn cứ, bảo đảm mỗi vế (chính, đối lập, caveat) đều có mặt."""
    picked: list[int] = []
    seen: set[int] = set()
    quota = [(main_rids, 3 if (opp_rids or cav_rids) else limit), (opp_rids, 2), (cav_rids, 1)]
    for rids, cap in quota:
        taken = 0
        for r in rids:
            if r in can_cu_map and r not in seen:
                picked.append(r)
                seen.add(r)
                taken += 1
                if taken >= cap or len(picked) >= limit:
                    break
    for r in main_rids + opp_rids + cav_rids:
        if len(picked) >= limit:
            break
        if r in can_cu_map and r not in seen:
            picked.append(r)
            seen.add(r)
    return [can_cu_map[r] for r in picked]


_CAVEAT_OPENERS = ("Tuy vậy,", "Có điều,", "Tuy nhiên,", "Lưu ý thêm là")


def viet_cung(
    ma_la_so: str,
    cung_ten: str,
    khop_res: dict,
    da_chon: list[dict],
    can_cu_map: dict[int, dict],
    cau_noi_map: dict[str, list[str]] | None = None,
    *,
    max_words: int = 300,
) -> dict:
    if cau_noi_map is None:
        cau_noi_map = load_cau_noi()

    core_loi = khop_res["core_loi"]
    core_ts = khop_res.get("core_ts") or {}
    if not core_loi:
        raise ValueError(f"Thiếu đoạn lõi cho thế sao {khop_res['core_id']}")

    used_cn = Counter()
    cac_muc = []
    min_keep = 3 if cung_ten == "Mệnh" else 2

    # 1. Đoạn lõi của cung
    core_text = core_loi["loi"][0] if isinstance(core_loi["loi"], list) else str(core_loi["loi"])
    core_yids = core_loi.get("y_luan_ids") or [core_loi["id"]]
    core_rids = [int(x) for x in (core_loi.get("rule_ids") or [])]
    core_soat = (core_loi.get("soat") or {}).get("trung_thanh", "dat")
    cac_muc.append({
        "loai_muc": "doan_loi",
        "text": core_text.strip(),
        "chu_de": core_loi.get("chu_de", "tinh_cach"),
        "cuc": core_loi.get("cuc", "trung"),
        "loai": "BASE",
        "y_luan_id": core_yids[0] if core_yids else core_loi["id"],
        "y_luan_ids": core_yids,
        "rule_ids": core_rids,
        "soat_trung_thanh": core_soat,
        "nhan_do_chac": "Rõ nét" if len(core_rids) >= 2 else "Xu hướng",
        "da_xu_ly_mau_thuan": True,
        "can_cu": [can_cu_map[rid] for rid in core_rids[:6] if rid in can_cu_map],
    })
    running_words = _word_list(core_text)

    # 2. Các câu bổ sung đã chọn (giữ <= 440 chữ và tránh lặp cụm 4 chữ > 2 lần)
    prev_cuc = None
    prev_chu_de = None
    for idx, item in enumerate(da_chon):
        y = item["y"]
        loi_item = item["loi"]
        opts = loi_item.get("loi") or []
        if isinstance(opts, str):
            opts = [opts]
        base_sentence = _pick_option(opts, f"{ma_la_so}|{y['id']}", running_words)

        # Không gắn câu nối mở đầu lên đoạn bổ sung đứng riêng (tránh mở câu máy móc 'Có điều,' / 'Ngoài ra,')
        quan_he_noi = None

        # Ghép ý trái cực hai mặt nếu có
        main_rids = [int(r) for r in y["luat"]]
        opp_rids: list[int] = []
        cav_rids: list[int] = []
        all_rids = list(main_rids)
        all_yids = [y["id"]]
        if item.get("doi_lap_kem"):
            op_item = item["doi_lap_kem"]
            op_opts = op_item["loi"].get("loi") or []
            if isinstance(op_opts, str):
                op_opts = [op_opts]
            op_text = _pick_option(op_opts, f"{ma_la_so}|{op_item['y']['id']}", running_words + _word_list(base_sentence))
            cn_dl = _chon_cau_noi("doi_lap", f"{ma_la_so}|dl|{idx}", cau_noi_map, used_cn, op_text, base_sentence) or "Mặt khác,"
            base_sentence = f"{base_sentence} {cn_dl} {_lowercase_first(op_text)}"
            opp_rids = [int(r) for r in op_item["y"]["luat"]]
            all_rids.extend(opp_rids)
            all_yids.append(op_item["y"]["id"])
            quan_he_noi = quan_he_noi or "doi_lap"

        # Ghép CAVEAT đi kèm bằng liên từ bổ chú trung tính (tránh mệnh đề điều kiện gây gãy ngữ pháp)
        has_cav = bool(item.get("caveats"))
        if has_cav:
            cav = item["caveats"][0]
            cav_opts = cav["loi"].get("loi") or []
            if isinstance(cav_opts, str):
                cav_opts = [cav_opts]
            cav_text = _pick_option(cav_opts, f"{ma_la_so}|{cav['y']['id']}", running_words + _word_list(base_sentence))
            start_op = stable_index(f"{ma_la_so}|cav|{idx}", len(_CAVEAT_OPENERS))
            cn_cav = ""
            for off in range(len(_CAVEAT_OPENERS)):
                cand_op = _CAVEAT_OPENERS[(start_op + off) % len(_CAVEAT_OPENERS)]
                if not _connectors_clash(cand_op, cav_text, base_sentence):
                    cn_cav = cand_op
                    break
            if cn_cav:
                base_sentence = f"{base_sentence} {cn_cav} {_lowercase_first(cav_text)}"
            else:
                base_sentence = f"{base_sentence} {cav_text}"
            cav_rids = [int(r) for r in cav["y"]["luat"]]
            all_rids.extend(cav_rids)
            all_yids.append(cav["y"]["id"])
            quan_he_noi = quan_he_noi or "dieu_kien"

        add_words = _word_list(base_sentence)
        if _has_4gram_overflow(running_words, base_sentence):
            continue
        if idx >= min_keep and len(running_words) + len(add_words) > max_words:
            continue

        all_rids = list(dict.fromkeys(all_rids))
        soat_st = (loi_item.get("soat") or {}).get("trung_thanh", "dat")
        cac_muc.append({
            "loai_muc": "cau_bo_sung",
            "text": base_sentence,
            "chu_de": item["chu_de"],
            "cuc": "hai_mat" if item.get("doi_lap_kem") else item["cuc"],
            "loai": item["loai"],
            "quan_he_noi": quan_he_noi,
            "da_xu_ly_mau_thuan": item["da_xu_ly_mau_thuan"],
            "y_luan_id": y["id"],
            "y_luan_ids": all_yids,
            "rule_ids": all_rids,
            "soat_trung_thanh": soat_st,
            "nhan_do_chac": do_chac_nhan(y, has_caveat=has_cav),
            "can_cu": _pick_can_cu(main_rids, opp_rids, cav_rids, can_cu_map, limit=6),
        })
        running_words.extend(add_words)
        prev_cuc = "hai_mat" if item.get("doi_lap_kem") else item["cuc"]
        prev_chu_de = item["chu_de"]

    van_ban = "\n\n".join(m["text"] for m in cac_muc)
    cau_mo = _tom_tat_mo_dau(core_loi, da_chon)
    return {
        "cung": cung_ten,
        "the_sao_id": khop_res["core_id"],
        "vo_chinh_dieu": bool(core_ts.get("vo_chinh_dieu")),
        "cau_mo": cau_mo,
        "van_ban": van_ban,
        "cac_muc": cac_muc,
    }


def viet_menh(
    ma_la_so: str,
    khop_res: dict,
    da_chon: list[dict],
    can_cu_map: dict[int, dict],
    cau_noi_map: dict[str, list[str]] | None = None,
) -> dict:
    return viet_cung(ma_la_so, "Mệnh", khop_res, da_chon, can_cu_map, cau_noi_map, max_words=440)


_STRIP_OPENER_RX = re.compile(
    r"^(?:Bên cạnh đó|Ngoài ra|Thêm vào đó|Cùng với đó|Không chỉ vậy|Hơn nữa|"
    r"Tuy nhiên|Có điều|Mặt khác|Dù vậy|Tuy vậy|Ngược lại|"
    r"Song bên cạnh đó|Ở chiều ngược lại|Song cũng cần lưu ý|Đổi lại|Bù lại|"
    r"Nhờ vậy|Vì thế|Nhờ đó|Do đó|Chính vì vậy|Thành ra),\s+",
    re.IGNORECASE,
)


def _clean_summary_sentence(text: str) -> str:
    s = re.split(r"(?<=[.!?])\s+", (text or "").strip())[0].strip()
    m = _STRIP_OPENER_RX.match(s)
    if m:
        s = s[m.end() :].strip()
        if s:
            s = s[0].upper() + s[1:]
    return s


def viet_tong_quan(ma_la_so: str, cac_chuong: list[dict], can_cu_map: dict[int, dict], *, max_items: int = 4) -> dict:
    """Tạo chương Tổng quan tóm 3–5 ý nổi bật nhất toàn lá số kèm lối nhảy tới cung (04 mục 7.4)."""
    tru_cot = {"Mệnh": 5, "Quan Lộc": 4, "Tài Bạch": 4, "Phu Thê": 3, "Phúc Đức": 3}
    cands: list[tuple] = []
    for ch in cac_chuong:
        cung_ten = ch.get("cung", "")
        w_pal = tru_cot.get(cung_ten, 1)
        for m in ch.get("cac_muc") or []:
            rids = m.get("rule_ids") or []
            if not rids:
                continue
            # Tránh cắt chỉ câu đầu của mục hai mặt làm mất vế cảnh báo đi kèm
            if m.get("cuc") == "hai_mat":
                continue
            is_sup = 1 if m.get("loai_muc") == "cau_bo_sung" else 0
            is_ro = 2 if m.get("nhan_do_chac") == "Rõ nét" else (1 if m.get("nhan_do_chac") == "Tùy điều kiện" else 0)
            cands.append((w_pal, is_ro, is_sup, min(len(rids), 8), cung_ten, m))

    # Ưu tiên câu bổ sung (1-1 với 1 ý luận cụ thể) trên đoạn lõi khi rút gọn cho Tổng quan
    cands.sort(key=lambda x: (x[0], x[2], x[1], x[3], x[4], x[5].get("y_luan_id", "")), reverse=True)
    da_lay_cung: set[str] = set()
    cac_muc: list[dict] = []
    running_words: list[str] = []

    for _, _, _, _, cung_ten, m in cands:
        if len(cac_muc) >= max_items:
            break
        if cung_ten in da_lay_cung:
            continue
        sent = _clean_summary_sentence(m.get("text", ""))
        if not sent or len(_word_list(sent)) < 6:
            continue
        if _has_4gram_overflow(running_words, sent):
            continue
        da_lay_cung.add(cung_ten)
        running_words.extend(_word_list(sent))
        rids = [int(r) for r in (m.get("rule_ids") or [])]
        cac_muc.append({
            "loai_muc": "tong_quan",
            "cung_dich": cung_ten,
            "text": sent,
            "chu_de": m.get("chu_de", "tinh_cach"),
            "cuc": m.get("cuc", "trung"),
            "loai": m.get("loai", "BASE"),
            "da_xu_ly_mau_thuan": True,
            "y_luan_id": m.get("y_luan_id"),
            "y_luan_ids": m.get("y_luan_ids") or [m.get("y_luan_id")],
            "rule_ids": rids,
            "soat_trung_thanh": m.get("soat_trung_thanh", "dat"),
            "nhan_do_chac": m.get("nhan_do_chac", "Rõ nét"),
            "can_cu": [can_cu_map[rid] for rid in rids[:6] if rid in can_cu_map],
        })

    van_ban = "\n\n".join(x["text"] for x in cac_muc)
    cau_mo = cac_muc[0]["text"] if cac_muc else ""
    return {
        "cung": "Tổng quan",
        "the_sao_id": None,
        "vo_chinh_dieu": False,
        "cau_mo": cau_mo,
        "van_ban": van_ban,
        "cac_muc": cac_muc,
    }
