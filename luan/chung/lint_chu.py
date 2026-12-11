#!/usr/bin/env python3
"""Bảng kiểm tiếng Việt chạy được theo docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md mục 7.

Chạy trên:
  - tệp lời YAML (doan_loi / cau_bo_sung / cau_noi)
  - tệp chữ giao diện (.ts / .js)
  - bài nền văn bản / JSON / HTML (--chuong)

Thuần thư viện chuẩn Python 3 (không cần pyyaml).
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

LUAN_CHUNG_DIR = Path(__file__).resolve().parent
TU_DIEN_PATH = LUAN_CHUNG_DIR / "tu_dien_thay.yaml"

TEN_CUNG_HV = [
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ",
]

TEN_SAO_HV = [
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
    "Tả Phù", "Tả Phụ", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt",
    "Lộc Tồn", "Thiên Mã", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh",
    "Địa Không", "Địa Kiếp", "Đào Hoa", "Hồng Loan", "Thiên Hỷ", "Thiên Hình",
    "Thiên Riêu", "Thiên Diêu", "Thiên Không", "Thiên Tài", "Thiên Thọ",
    "Thiên Thương", "Thiên Sứ", "Thiên Khốc", "Thiên Hư", "Tang Môn", "Bạch Hổ",
    "Đại Hao", "Tiểu Hao", "Thiên Quan", "Thiên Phúc", "Thiên Trù", "Ân Quang",
    "Thiên Quý", "Tam Thai", "Bát Tọa", "Long Trì", "Phượng Các", "Hoa Cái",
    "Thai Phụ", "Phong Cáo", "Thiên Giải", "Địa Giải", "Giải Thần", "Quốc Ấn",
    "Đường Phù", "Thiên La", "Địa Võng", "Cô Thần", "Quả Tú", "Đẩu Quân",
    "Phá Toái", "Kiếp Sát", "Lưu Hà", "Thiên Y", "Hỷ Thần", "Thái Tuế",
    "Tuế Phá", "Bác Sỹ", "Lực Sỹ", "Thanh Long", "Tướng Quân", "Tấu Thư",
    "Phi Liêm", "Bệnh Phù", "Phục Binh", "Quan Phủ", "Tràng Sinh", "Trường Sinh",
    "Đế Vượng", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ",
]

# Một số cụm Hán Việt hay gặp dùng để phát hiện tỉ lệ Hán Việt cao bất thường
TU_HAN_VIET_MAU = {
    "tính", "cách", "tài", "lộc", "phúc", "đức", "thọ", "hình", "khắc", "trợ",
    "lực", "nguy", "hại", "biến", "động", "hành", "vi", "tâm", "trí", "bản",
    "mệnh", "cung", "vận", "hạn", "phú", "quý", "bần", "hàn", "cô", "độc",
    "thị", "phi", "hóa", "giải", "thuận", "nghịch", "địa", "thiên", "nhân",
    "quan", "tụng", "tai", "ương", "ách", "cát", "hung", "vượng", "suy",
    "tuyệt", "hiển", "đạt", "vinh", "hoa", "phẩm", "chất", "nội", "ngoại",
    "tương", "xung", "hợp", "phá", "kiêm", "chiếu", "hội", "thủ", "tọa",
    "khí", "thể", "dụng", "cơ", "cấu", "khuynh", "hướng", "cường", "nhược",
}

TU_NHAY_CAM_CO_BAN = [
    "yểu", "chết sớm", "chết non", "chết đường", "chết bờ", "chết đuối",
    "tự tử", "tự ải", "góa", "ly hôn", "tù tội", "tù đày", "ngục tù",
    "cầm tù", "hình ngục", "kiện tụng", "dâm", "bất lương", "không thanh sạch",
    "hạ tiện", "vô dụng", "mù lòa", "tàn tật", "thương tàn", "đoản thọ",
    "khắc chồng", "khắc vợ", "nữ mệnh không nên",
]


def nfc(s: str) -> str:
    return unicodedata.normalize("NFC", s or "")


def _strip_quotes(val: str) -> str:
    v = val.strip()
    if len(v) >= 2 and ((v[0] == '"' and v[-1] == '"') or (v[0] == "'" and v[-1] == "'")):
        return v[1:-1].replace('\\"', '"').replace("\\'", "'")
    return v


def _strip_inline_comment(line: str) -> str:
    in_s = False
    in_d = False
    for i, ch in enumerate(line):
        if ch == "'" and not in_d:
            in_s = not in_s
        elif ch == '"' and not in_s:
            in_d = not in_d
        elif ch == "#" and not in_s and not in_d:
            if i == 0 or line[i - 1].isspace():
                return line[:i]
    return line


def parse_simple_yaml(text: str) -> dict[str, Any]:
    """Trình đọc YAML tối giản cho cấu trúc dict/list chuẩn của thư mục luan/."""
    lines = text.splitlines()
    root: dict[str, Any] = {}
    stack: list[tuple[int, Any]] = [(-1, root)]

    def next_non_empty(idx: int) -> tuple[int, str] | None:
        for j in range(idx + 1, len(lines)):
            s = _strip_inline_comment(lines[j]).rstrip()
            if s.strip():
                return len(s) - len(s.lstrip()), s.strip()
        return None

    for i, raw in enumerate(lines):
        cleaned = _strip_inline_comment(raw).rstrip()
        if not cleaned.strip():
            continue
        indent = len(cleaned) - len(cleaned.lstrip())
        s = cleaned.strip()

        while len(stack) > 1 and indent <= stack[-1][0]:
            stack.pop()
        parent = stack[-1][1]

        if s.startswith("- "):
            rest = s[2:].strip()
            if not isinstance(parent, list):
                # Chuyển dict rỗng vừa tạo sang list nếu cần
                raise ValueError(f"YAML list item không nằm trong list ở dòng {i+1}: {raw}")
            if ":" in rest and not (rest.startswith('"') or rest.startswith("'")):
                k, _, v = rest.partition(":")
                k = k.strip()
                v = v.strip()
                item: dict[str, Any] = {}
                parent.append(item)
                stack.append((indent, item))
                if v == "":
                    nxt = next_non_empty(i)
                    if nxt and nxt[1].startswith("- "):
                        item[k] = []
                        stack.append((indent + 2, item[k]))
                    else:
                        item[k] = {}
                        stack.append((indent + 2, item[k]))
                elif v == "[]":
                    item[k] = []
                elif v == "null":
                    item[k] = None
                else:
                    item[k] = _parse_scalar(v)
            else:
                parent.append(_parse_scalar(rest))
            continue

        if ":" in s:
            k, _, v = s.partition(":")
            k = k.strip()
            v = v.strip()
            if not isinstance(parent, dict):
                raise ValueError(f"YAML key không nằm trong dict ở dòng {i+1}: {raw}")
            if v == "":
                nxt = next_non_empty(i)
                if nxt and nxt[0] > indent and nxt[1].startswith("- "):
                    lst: list[Any] = []
                    parent[k] = lst
                    stack.append((indent, lst))
                else:
                    dct: dict[str, Any] = {}
                    parent[k] = dct
                    stack.append((indent, dct))
            elif v == "[]":
                parent[k] = []
            elif v == "null":
                parent[k] = None
            else:
                parent[k] = _parse_scalar(v)
    return root


def _parse_scalar(v: str) -> Any:
    if v in ("null", "~"):
        return None
    if v == "true":
        return True
    if v == "false":
        return False
    if v.startswith("[") and v.endswith("]"):
        inner = v[1:-1].strip()
        if not inner:
            return []
        return [_parse_scalar(x.strip()) for x in inner.split(",")]
    if re.fullmatch(r"-?\d+", v):
        return int(v)
    if re.fullmatch(r"-?\d+\.\d+", v):
        return float(v)
    return _strip_quotes(v)


def load_tu_dien(path: Path = TU_DIEN_PATH) -> tuple[list[dict], list[str]]:
    if not path.exists():
        return [], list(TU_NHAY_CAM_CO_BAN)
    data = parse_simple_yaml(nfc(path.read_text(encoding="utf-8")))
    muc_thay = data.get("muc_thay") or []
    nhay_cam = list(dict.fromkeys([*(data.get("tu_nhay_cam") or []), *TU_NHAY_CAM_CO_BAN]))
    return muc_thay, nhay_cam


def split_sentences(text: str) -> list[str]:
    text = re.sub(r"\s+", " ", nfc(text)).strip()
    if not text:
        return []
    parts = re.split(r"(?<=[.!?])\s+", text)
    return [p.strip() for p in parts if p.strip()]


def word_tokens(text: str) -> list[str]:
    return re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", nfc(text), flags=re.UNICODE)


def _phrase_pattern(phrase: str) -> re.Pattern[str]:
    esc = re.escape(nfc(phrase).strip())
    return re.compile(rf"(?<!\w){esc}(?!\w)", flags=re.IGNORECASE | re.UNICODE)


def lint_text(
    text: str,
    *,
    tu_dien_chan: list[dict] | None = None,
    tu_dien_canh_bao: list[dict] | None = None,
    tu_nhay_cam: list[str] | None = None,
    cho_phep_sao_cung: bool = False,
    soat_trung_thanh: str | None = "dat",
    check_soat: bool = False,
    context_label: str = "",
) -> dict[str, Any]:
    text = nfc(text)
    chan: list[dict[str, str]] = []
    canh_bao: list[dict[str, str]] = []

    if tu_dien_chan is None or tu_dien_canh_bao is None or tu_nhay_cam is None:
        muc_thay, nc = load_tu_dien()
        tu_dien_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
        tu_dien_canh_bao = [m for m in muc_thay if m.get("muc") == "canh_bao"]
        tu_nhay_cam = nc

    if check_soat and soat_trung_thanh != "dat":
        chan.append({
            "loai": "chua_soat",
            "chi_tiet": f"soat.trung_thanh={soat_trung_thanh!r} (phải là 'dat')",
            "vi_tri": context_label,
        })

    # 1. Từ điển thay (mục chặn)
    for m in tu_dien_chan:
        tranh = nfc(str(m.get("tranh", ""))).strip()
        if tranh and _phrase_pattern(tranh).search(text):
            chan.append({
                "loai": "tu_cam",
                "chi_tiet": f"Có cụm cần tránh '{tranh}' (gợi ý: {m.get('dung', '')})",
                "vi_tri": context_label,
            })
    for m in tu_dien_canh_bao:
        tranh = nfc(str(m.get("tranh", ""))).strip()
        if tranh and _phrase_pattern(tranh).search(text):
            canh_bao.append({
                "loai": "tu_can_nhac",
                "chi_tiet": f"Cân nhắc thay '{tranh}' -> {m.get('dung', '')}",
                "vi_tri": context_label,
            })

    # 2. Tên sao, tên cung Hán Việt (trừ danh sách cho phép)
    if not cho_phep_sao_cung:
        for sao in TEN_SAO_HV:
            if _phrase_pattern(sao).search(text):
                chan.append({
                    "loai": "ten_sao_hv",
                    "chi_tiet": f"Có tên sao '{sao}' trong lời người đọc",
                    "vi_tri": context_label,
                })
        for cung in TEN_CUNG_HV:
            # Tránh bắt nhầm chữ thường như "mệnh" trong "bản mệnh" nếu viết hoa tên cung hoặc đi kèm "cung <Tên>"
            if re.search(rf"(?<!\w)(?:cung\s+{re.escape(cung)}|{re.escape(cung)})(?!\w)", text):
                if cung == "Phúc Đức" and "phúc đức" in text.lower() and "Phúc Đức" not in text:
                    continue
                if cung == "Mệnh" and re.search(r"\b(?:bản|số|tính)\s+mệnh\b", text, re.IGNORECASE):
                    if "cung Mệnh" not in text and "Mệnh" not in text:
                        continue
                chan.append({
                    "loai": "ten_cung_hv",
                    "chi_tiet": f"Có tên cung Hán Việt '{cung}' trong lời người đọc",
                    "vi_tri": context_label,
                })

    # 3. Từ nhạy cảm (05 mục 6)
    for nc in tu_nhay_cam:
        nc_s = nfc(nc).strip()
        if nc_s and _phrase_pattern(nc_s).search(text):
            chan.append({
                "loai": "nhay_cam",
                "chi_tiet": f"Có từ thuộc nhóm không đưa vào bài nền: '{nc_s}'",
                "vi_tri": context_label,
            })

    # 4 & 5. Độ dài câu & lặp hai chữ "nên" / "vì" trong một câu
    sents = split_sentences(text)
    prev_opener = ""
    for idx, sent in enumerate(sents):
        words = word_tokens(sent)
        wc = len(words)
        if wc > 40:
            chan.append({
                "loai": "cau_qua_dai",
                "chi_tiet": f"Câu dài {wc} chữ (> 40): {sent[:80]}...",
                "vi_tri": context_label,
            })
        elif 30 <= wc <= 40:
            canh_bao.append({
                "loai": "cau_hoi_dai",
                "chi_tiet": f"Câu dài {wc} chữ (30–40): {sent[:80]}",
                "vi_tri": context_label,
            })
        low_words = [w.lower() for w in words]
        for kw in ("nên", "vì"):
            c_kw = low_words.count(kw)
            if c_kw >= 2:
                chan.append({
                    "loai": "lap_tu_chuc_nang",
                    "chi_tiet": f"Lặp {c_kw} chữ '{kw}' trong cùng câu: {sent[:80]}",
                    "vi_tri": context_label,
                })
        opener = " ".join(low_words[:2]) if len(low_words) >= 2 else ""
        if opener and opener == prev_opener:
            canh_bao.append({
                "loai": "lap_mo_dau",
                "chi_tiet": f"Hai câu liền nhau cùng cụm mở đầu '{opener}'",
                "vi_tri": context_label,
            })
        prev_opener = opener

    # Cảnh báo cụm 4 chữ lặp > 2 lần trong một chương/đoạn
    all_words = [w.lower() for w in word_tokens(text)]
    if len(all_words) >= 4:
        grams4 = Counter(" ".join(all_words[i : i + 4]) for i in range(len(all_words) - 3))
        for g4, cnt in grams4.items():
            if cnt > 2:
                canh_bao.append({
                    "loai": "lap_cum_4_chu",
                    "chi_tiet": f"Cụm 4 chữ '{g4}' lặp {cnt} lần (> 2)",
                    "vi_tri": context_label,
                })

    # Cảnh báo tỉ lệ Hán Việt cao bất thường (> 25% và >= 6 từ khi đoạn >= 20 từ)
    if len(all_words) >= 20:
        hv_count = sum(1 for w in all_words if w in TU_HAN_VIET_MAU)
        ratio = hv_count / len(all_words)
        if ratio > 0.25 and hv_count >= 6:
            canh_bao.append({
                "loai": "han_viet_cao",
                "chi_tiet": f"Tỉ lệ chữ Hán Việt mẫu cao ({hv_count}/{len(all_words)} = {ratio:.0%})",
                "vi_tri": context_label,
            })

    # Cảnh báo định dạng dấu câu
    if re.search(r"[^\s]\s+[,.;:!?]", text):
        canh_bao.append({
            "loai": "cach_truoc_dau_cau",
            "chi_tiet": "Có khoảng trắng trước dấu câu",
            "vi_tri": context_label,
        })
    if "—" in text or re.search(r"\s–\s", text):
        canh_bao.append({
            "loai": "dau_gach_dai",
            "chi_tiet": "Có dấu gạch dài (— / –) trong văn xuôi",
            "vi_tri": context_label,
        })
    has_curly = ("“" in text) or ("”" in text)
    has_straight = '"' in text
    if has_curly and has_straight:
        canh_bao.append({
            "loai": "lan_ngoac_kep",
            "chi_tiet": "Lẫn ngoặc kép kiểu Anh và kiểu thẳng",
            "vi_tri": context_label,
        })

    return {"chan": chan, "canh_bao": canh_bao, "so_cau": len(sents), "so_chu": len(all_words)}


def canh_bao_khuon(items: list[dict], label: str) -> list[dict[str, str]]:
    """Cảnh báo văn phong cấp kho; không nâng thành lỗi chặn từng câu."""
    if len(items) < 10:
        return []
    texts = [str(t) for item in items for t in (item.get("loi") or [])]
    if not texts:
        return []
    ban = sum(bool(re.match(r"^Bạn\b", t.strip())) for t in texts) / len(texts)
    giup = sum(bool(re.search(r"\bgiúp\b", split_sentences(t)[-1], re.I)) for t in texts if split_sentences(t)) / len(texts)
    return [{"loai": "lap_khuon_cap_tep", "vi_tri": label, "chi_tiet": msg}
            for ok, msg in [(ban > .70, f"Mở đầu 'Bạn' {ban:.1%} (> 70%)"),
                            (giup > .55, f"Câu kết chứa 'giúp' {giup:.1%} (> 55%)")]
            if ok]


def lint_yaml_file(path: Path, cho_phep_sao_cung: bool = False) -> dict[str, Any]:
    muc_thay, nhay_cam = load_tu_dien()
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    data = parse_simple_yaml(nfc(path.read_text(encoding="utf-8")))

    all_chan: list[dict[str, str]] = []
    all_cb: list[dict[str, str]] = []
    checked = 0

    if "muc_loi" in data and isinstance(data["muc_loi"], list):
        items = data["muc_loi"]
        all_cb.extend(canh_bao_khuon(items, path.name))
        for item in items:
            iid = str(item.get("id", "?"))
            soat = item.get("soat") or {}
            tt = soat.get("trung_thanh")
            lois = item.get("loi") or []
            if isinstance(lois, str):
                lois = [lois]
            for j, txt in enumerate(lois):
                checked += 1
                res = lint_text(
                    str(txt),
                    tu_dien_chan=t_chan,
                    tu_dien_canh_bao=t_cb,
                    tu_nhay_cam=nhay_cam,
                    cho_phep_sao_cung=cho_phep_sao_cung,
                    soat_trung_thanh=tt,
                    check_soat=True,
                    context_label=f"{path.name}:{iid}[{j}]",
                )
                all_chan.extend(res["chan"])
                all_cb.extend(res["canh_bao"])
    else:
        for rel in ("bo_sung", "doi_lap", "he_qua", "dieu_kien"):
            for j, entry in enumerate(data.get(rel) or []):
                txt = entry.get("text") if isinstance(entry, dict) else str(entry)
                checked += 1
                res = lint_text(
                    str(txt),
                    tu_dien_chan=t_chan,
                    tu_dien_canh_bao=t_cb,
                    tu_nhay_cam=nhay_cam,
                    cho_phep_sao_cung=cho_phep_sao_cung,
                    check_soat=False,
                    context_label=f"{path.name}:{rel}[{j}]",
                )
                all_chan.extend(res["chan"])
                all_cb.extend(res["canh_bao"])

    return {"checked": checked, "chan": all_chan, "canh_bao": all_cb}


def lint_ui_file(path: Path) -> dict[str, Any]:
    """Quét các chuỗi hiển thị tiếng Việt trong tệp .ts/.js giao diện."""
    raw = nfc(path.read_text(encoding="utf-8"))
    muc_thay, nhay_cam = load_tu_dien()
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    all_chan: list[dict[str, str]] = []
    all_cb: list[dict[str, str]] = []
    strings = re.findall(r'"([^"\n]{4,})"', raw) + re.findall(r"`([^`]{4,})`", raw)
    cung_don = set(TEN_CUNG_HV)
    for idx, s in enumerate(strings):
        # Bỏ qua tên cung đứng riêng lẻ hoặc đoạn mảnh JS nội suy lồng nhau
        if s.strip() in cung_don or re.search(r'^\s*[}:+]\s|\$\{[^}]*$', s):
            continue
        # Thay nội suy JS bằng từ giữ chỗ 'X' để không tạo khoảng trắng giả trước dấu câu;
        # giữ tên môn 'Tử Vi' và các nhãn cấu trúc lá số hợp lệ trên giao diện (03 mục 4).
        clean = re.sub(r"\$\{[^}]+\}", "X", s)
        clean = re.sub(r"(?<!\w)Tử Vi(?!\w)", "môn học", clean)
        clean = re.sub(r"\bcung Mệnh\b", "phần bản thân", clean)
        clean = re.sub(r"\bĐọc luận cung này\b", "Đọc luận phần này", clean)
        clean = re.sub(r"\b[Tt]rường sinh\b", "vòng tuổi", clean)
        clean = re.sub(r"\b(?:xung chiếu|tam hợp)\b", "liên kết", clean)
        res = lint_text(
            clean,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=f"{path.name}#{idx}",
        )
        all_chan.extend(res["chan"])
        all_cb.extend(res["canh_bao"])
    return {"checked": len(strings), "chan": all_chan, "canh_bao": all_cb}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="*", type=Path, help="Các tệp YAML/TS/JS/TXT cần kiểm")
    ap.add_argument("--cho-phep-sao-cung", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    if not args.paths:
        ap.print_help()
        return 1

    summary = {"files": {}, "tong_chan": 0, "tong_canh_bao": 0}
    for p in args.paths:
        if p.suffix in (".yaml", ".yml"):
            res = lint_yaml_file(p, cho_phep_sao_cung=args.cho_phep_sao_cung)
        elif p.suffix in (".ts", ".tsx", ".js", ".mjs"):
            res = lint_ui_file(p)
        else:
            txt = p.read_text(encoding="utf-8")
            res = lint_text(txt, cho_phep_sao_cung=args.cho_phep_sao_cung, context_label=p.name)
        summary["files"][str(p)] = res
        summary["tong_chan"] += len(res["chan"])
        summary["tong_canh_bao"] += len(res["canh_bao"])

    if args.json:
        print(json.dumps(summary, ensure_ascii=False, indent=2))
    else:
        for fname, res in summary["files"].items():
            print(f"{fname}: chan={len(res['chan'])}, canh_bao={len(res['canh_bao'])}")
            for e in res["chan"][:10]:
                print(f"  [CHAN] {e['vi_tri']} ({e['loai']}): {e['chi_tiet']}")
            for w in res["canh_bao"][:10]:
                print(f"  [CB]   {w['vi_tri']} ({w['loai']}): {w['chi_tiet']}")
        print(f"TONG: chan={summary['tong_chan']} canh_bao={summary['tong_canh_bao']}")
    return 1 if summary["tong_chan"] > 0 else 0


if __name__ == "__main__":
    raise SystemExit(main())
