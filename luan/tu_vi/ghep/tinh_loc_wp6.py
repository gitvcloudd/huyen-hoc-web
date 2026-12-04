#!/usr/bin/env python3
"""WP6 Bước B: Thanh lọc tất định 11 cung mới (TUYỆT ĐỐI không đụng menh.yaml) & gom danh sách mục cần viết lại."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
GHEP_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(GHEP_DIR))

import chay_api_viet_loi as api_mod  # noqa: E402
import cung_meta  # noqa: E402
import viet_va_soat_cung_api as vs  # noqa: E402

YAML_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi"
GOI_BASE = YAML_BASE / "_goi_viet_wp6"
CAN_CU_12_PATH = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "can_cu_12_cung.json"
DEFAULT_REWRITE_IN = Path(
    r"C:\Users\admin\.gemini\antigravity\brain\d6299ace-7dd8-47ef-b296-187e5fe61092\scratch\wp6_rewrite_needed.json"
)

# Thay thế ngữ nghĩa an toàn tất định (không làm lệch nghĩa sách gốc)
SAFE_SUBS: list[tuple[str, str]] = [
    (r"\bgia đình gốc\b", "gia đình"),
    (r"\bbậc sinh thành\b", "cha mẹ"),
    (r"\btiền nhân\b", "thế hệ trước"),
    (r"\bphước phần\b", "phúc khí"),
    (r"\bvượng phát\b", "khởi sắc"),
    (r"\bhưng vượng\b", "khởi sắc"),
    (r"\bchốn đô hội\b", "nơi đông đúc"),
    (r"\btài sản dày dặn\b", "tài sản vững vàng"),
    (r"\bmạch nâng đỡ\b", "điểm tựa"),
    (r"\bluôn tìm thấy\b", "dễ tìm thấy"),
    (r"\bluôn gặp\b", "thường gặp"),
    (r"\bluôn được\b", "thường được"),
    (r"\bcó xu hướng\b", "thường"),
    (r"\bkẻ ăn người ở\b", "người phụ giúp"),
    (r"\bchức phận\b", "vị trí"),
    (r"\bsản nghiệp\b", "tài sản nhà đất"),
    (r"\btài sản cố định\b", "nhà cửa, đất đai"),
    (r"\bquý nhân\b", "người tốt giúp đỡ"),
    (r"\bvinh hiển\b", "có vị thế"),
    (r"\bkỹ nghệ\b", "nghề chuyên môn"),
    (r"\bhậu vận\b", "về sau"),
    (r"\bphúc lộc\b", "đời sống êm ấm"),
    (r"\bthăng giáng thất thường\b", "lên xuống thất thường"),
    (r"\bthăng giáng\b", "lên xuống"),
    (r"\bhạ bộ\b", "vùng bụng dưới"),
    (r"\btrạng thái tài chính\b", "tài chính"),
    (r"\bcuộc sống tài chính\b", "chuyện tiền bạc"),
    (r"\btình trạng hao tán\b", "chuyện hao hụt"),
    (r"\bcảnh nghèo\b", "chật vật tiền bạc"),
    (r"\bdễ dàng vượt qua\b", "thuận lợi vượt qua"),
    (r"\bdễ dàng gặt hái\b", "dễ gặt hái"),
    (r"\bcó xu hướng tự nhiên của bạn\b", "nét quen thuộc của bạn"),
    (r"\bxu hướng tự nhiên của bạn\b", "nét quen thuộc của bạn"),
    # Dọn các cụm bị ghép chồng từ quy tắc thay thế trên
    (r"\bvề sau về sau\b", "về sau"),
    (r"\bvề về sau\b", "về sau"),
    (r"\bthường thường\b", "thường"),
    (r"\bngười tốt giúp đỡ giúp đỡ\b", "người tốt giúp đỡ"),
    (r"\btài sản nhà đất nhà đất\b", "tài sản nhà đất"),
    (r"\bnơi nơi đông đúc\b", "nơi đông đúc"),
    (r"\bngười tốt giúp đỡ\s+(?:sẵn lòng|thường|hay|luôn)?\s*giúp đỡ\b", "người tốt sẵn lòng giúp đỡ"),
    (r"\b(?:vào|từ|đến|lúc)\s+về sau\b", "về sau"),
    (r"\btổ nghiệp\b", "cơ ngơi của gia đình"),
    (r"\bruộng vườn\b", "đất đai"),
    (r"\btự mở mang\b", "tự gây dựng"),
    (r"\bvùng tiêu hóa dưới\b", "đường ruột và hệ tiêu hóa"),
    (r"\bchăm sóc dịu nhẹ\b", "giữ vệ sinh và chăm sóc kỹ"),
]

GENDER_PREFIX_RX = re.compile(
    r"^(?:Nếu bạn là (?:nữ|nam)|Với bạn (?:nữ|nam)|Là (?:nữ|nam)|Ở bạn (?:nữ|nam)),\s+",
    flags=re.IGNORECASE,
)

# Các mục OCR hỏng / lệch cung / meta xem số / định kiến giới nặng
DROP_OCR_IDS = {
    "TV.PHU_MAU.BENH.GIA_DINH.01",
    "TV.NO_BOC.THIEN_DIEU.TINH_CAM.01",
    "TV.HUYNH_DE.THIEN_VIET.GIA_DINH.01",
    "TV.HUYNH_DE.THIEN_KHOI.GIA_DINH.01",
    "TV.HUYNH_DE.THIEN_KHOI.GIA_DINH.02",
    "TV.PHU_THE.GIOI.PHUC_DUC.01",
    "TV.HUYNH_DE.GAP_HOA.GIA_DINH.04",
    "TV.PHU_THE.THIEN_CO.TINH_CAM.03",
}

META_DROP_RX = re.compile(
    r"(?:không chủ động về nhân số|không làm tăng\s*(?:hay)?\s*giảm số|đoán định đúng thuận nghịch)",
    flags=re.IGNORECASE,
)

# Các mục cụ thể vòng 4 cần tinh biên tập dứt điểm
EXPLICIT_REWRITE_IDS = {
    "TV.PHUC_DUC.VAN_XUONG.PHUC_DUC.03",
    "TV.QUAN_LOC.VAN_KHUC.CONG_VIEC.01",
    "TV.PHU_THE.THIEN_CO.TINH_CAM.10",
    "TV.PHUC_DUC.HUU_BAT.PHUC_DUC.03",
    "TV.PHU_MAU.THIEN_THO.GIA_DINH.01",
    "TV.PHU_MAU.LINH_TINH.GIA_DINH.02",
    "TV.HUYNH_DE.THAI_AM.GIA_DINH.02",
    "TV.NO_BOC.DIA_KHONG_DIA_KIEP.BAN_BE.01",
    "TV.NO_BOC.HUU_BAT.BAN_BE.01",
    "TV.THIEN_DI.KINH_DUONG.TIEN_BAC.02",
    "TV.TAT_ACH.THIEN_KHOI.SUC_KHOE.02",
}

SPOUSE_GENDER_WORDS_RX = re.compile(r"\b(người vợ|người chồng|cô vợ|anh chồng|chồng bạn|vợ bạn)\b", flags=re.IGNORECASE)

EXTRA_DEFECT_RX = re.compile(
    r"\b(bốn mươi chín|năm mươi ba|sáu mươi bảy|tuổi\s+\d+|hà tiện|dị bào|"
    r"bệnh\s+ngoài\s+da|chứng\s+mưng\s+mủ|bệnh\s+trĩ|trĩ|đau\s+mắt|quáng\s+gà|"
    r"tê\s+thấp|động\s+kinh|ghẻ\s+lở|máu\s+xấu|máu\s+xám|"
    r"sống\s+thọ|sống\s+lâu|tuổi\s+thọ|trường\s+thọ|thọ\s+dài|giảm\s+thọ|bớt\s+thọ|"
    r"ngoại\s+tình|xác\s+thịt|ba\s+bốn\s+lần|ba\s+lần\s+se\s+duyên|nhiều\s+lần\s+đò|tái\s+giá|tam\s+giá|sắc\s+dục|"
    r"nét\s+này|yếu\s+tố\s+này|dấu\s+hiệu\s+này|"
    r"thiếu\s+chung\s+thủy|sống\s+buông\s+thả|lăng\s+nhăng|không\s+chung\s+thủy|phóng\s+túng|trăng\s+hoa|bạc\s+tình|ham\s+sắc|chơi\s+bời|lười\s+nhác|ăn\s+chơi|"
    r"vàng\s+ngọc|đầy\s+kho|văn\s+lẫn\s+võ|võ\s+lẫn\s+văn|văn\s+võ|gia\s+tư|đề\s+huề|va\s+chạm\s+cơ\s+học|"
    r"khả\s+năng\s+cao|nếu\s+thuận\s+thế|thế\s+bất\s+lợi|yếu\s+tố\s+tích\s+cực|yếu\s+tố\s+bất\s+lợi|yếu\s+tố\s+may\s+mắn|"
    r"tín\s+hiệu\s+thuận\s+lợi|áp\s+lực\s+xấu|thiếu\s+hụt\s+về\s+máu|máu\s+huyết|một\s+cách\s+ngoạn\s+mục|ngoài\s+mong\s+đợi|chứng\s+bệnh|mang\s+xu\s+hướng|"
    r"khó\s+tránh\s+khỏi\s+một\s+lần|chắc\s+chắn|luôn\s+trong\s+mọi|rực\s+rỡ|viên\s+mãn\s+tuyệt\s+đối|trọn\s+đời\s+không|"
    r"điểm\s+sáng\s+hỗ\s+trợ|yếu\s+tố\s+thuận\s+lợi|nét\s+thuận\s+lợi\s+hỗ\s+trợ|điều\s+kiện\s+thuận\s+lợi\s+bên\s+ngoài|gắn\s+kết\s+mềm\s+mại|"
    r"hai\s+lần\s+cha\s+mẹ|gia\s+đình\s+bên\s+ngoài|làm\s+con\s+hai\s+họ|tình\s+cảm\s+ngoài\s+luồng|nửa\s+kia\s+là\s+con\s+trưởng|chọn\s+người\s+bạn\s+đời\s+là\s+con\s+trưởng|"
    r"luôn\s+hoàn\s+thành|gặt\s+hái\s+thành\s+tựu\s+lớn|luôn\s+giữ\s+được)\b",
    flags=re.IGNORECASE,
)


def preserve_case_sub(pattern: str, repl: str, text: str) -> tuple[str, int]:
    cnt = 0

    def _fn(m: re.Match) -> str:
        nonlocal cnt
        cnt += 1
        s = m.group(0)
        if s and s[0].isupper():
            return repl[0].upper() + repl[1:]
        return repl

    out = re.sub(pattern, _fn, text, flags=re.IGNORECASE)
    out = re.sub(r"\s{2,}", " ", out)
    out = re.sub(r"\s+([,.;:!?])", r"\1", out)
    return out.strip(), cnt


def dump_yaml_entries(path: Path, header_comment: str, entries: list[dict], *, skip_loai: bool = False) -> int:
    lines = [header_comment, "muc_loi:"]
    jstr = vs.jstr
    dropped = 0
    for e in entries:
        soat = e.get("soat") or {}
        if skip_loai and soat.get("trung_thanh") != "dat":
            dropped += 1
            continue
        lines.append(f"  - id: {jstr(e['id'])}")
        lines.append(f"    phai: {jstr(e.get('phai', 'nam_phai'))}")
        lines.append(f"    loai: {jstr(e['loai'])}")
        lines.append(f"    chu_de: {jstr(e['chu_de'])}")
        lines.append(f"    cuc: {jstr(e['cuc'])}")
        lines.append(f"    muc: {int(e.get('muc', 2))}")
        lines.append(f"    xung_ho: {jstr(e.get('xung_ho', 'ban'))}")
        if e.get("y_luan_ids") is not None:
            lines.append(f"    y_luan_ids: {json.dumps(e['y_luan_ids'], ensure_ascii=False)}")
        lines.append(f"    rule_ids: {json.dumps([int(x) for x in (e.get('rule_ids') or [])])}")
        lines.append("    soat:")
        lines.append(f"      trung_thanh: {jstr(soat.get('trung_thanh', 'dat'))}")
        lines.append(f"      tu_nhien: {int(soat.get('tu_nhien', 4))}")
        lines.append(f"      nguoi_soat: {jstr(soat.get('nguoi_soat', 'antigravity-flash-audit'))}")
        lines.append(f"      ngay: {jstr(soat.get('ngay', vs.today_iso()))}")
        lines.append("    loi:")
        for s in e.get("loi") or []:
            lines.append(f"      - {jstr(str(s).strip())}")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return dropped


def load_packets_by_id(slug: str) -> tuple[dict, dict]:
    pdir = GOI_BASE / slug
    core = {x["id"]: x for x in json.loads((pdir / "core_packets.json").read_text(encoding="utf-8"))}
    sup = {x["id"]: x for x in json.loads((pdir / "sup_packets.json").read_text(encoding="utf-8"))}
    return core, sup


def cmd_clean(lc, t_chan, t_cb, nhay_cam, rewrite_out: Path) -> int:
    can_cu_12 = json.loads(CAN_CU_12_PATH.read_text(encoding="utf-8")) if CAN_CU_12_PATH.exists() else {}
    total_subs = 0
    total_dropped = 0
    rewrite_reqs = []

    for meta in cung_meta.CUNG_11_SAU_MENH:
        slug = meta["slug"]
        ten = meta["ten"]
        core_pkts, sup_pkts = load_packets_by_id(slug)

        for kind, folder, expect_n, pkt_map in (
            ("doan_loi", "doan_loi", 1, core_pkts),
            ("cau_bo_sung", "cau_bo_sung", 2, sup_pkts),
        ):
            yp = YAML_BASE / folder / f"{slug}.yaml"
            raw_lines = yp.read_text(encoding="utf-8").splitlines()
            header = raw_lines[0] if raw_lines and raw_lines[0].startswith("#") else f"# Thư viện {ten} (WP6)"
            data = lc.parse_simple_yaml("\n".join(raw_lines))
            entries = data.get("muc_loi") or []

            for e in entries:
                iid = e["id"]
                blob_raw = " ".join(str(x) for x in (e.get("loi") or []))
                if iid in DROP_OCR_IDS or (kind == "cau_bo_sung" and META_DROP_RX.search(blob_raw)):
                    e.setdefault("soat", {})["trung_thanh"] = "loai"
                    total_dropped += 1
                    continue

                pkt_pre = pkt_map.get(iid) or {}
                has_gender_atom = (
                    kind == "cau_bo_sung"
                    and any(a.get("op") == "gioi_tinh" for a in ((pkt_pre.get("dieu_kien") or {}).get("all") or []))
                )
                new_lois = []
                for s in e.get("loi") or []:
                    cur = str(s)
                    for pat, rep in SAFE_SUBS:
                        cur, n = preserve_case_sub(pat, rep, cur)
                        total_subs += n
                    if has_gender_atom:
                        stripped = GENDER_PREFIX_RX.sub("", cur, count=1).strip()
                        if len(stripped) >= 15 and not stripped.lower().startswith("thì "):
                            cur = stripped[0].upper() + stripped[1:]
                            total_subs += 1
                    new_lois.append(cur)
                e["loi"] = new_lois

                # Kiểm tra xem mục này có cần AI viết lại ở Lớp 3 hay không
                soat = e.get("soat") or {}
                if soat.get("trung_thanh") == "loai":
                    continue
                errs = vs.check_item_lint(new_lois, expect_n, lc, t_chan, t_cb, nhay_cam, iid)
                extra = []
                for j, s in enumerate(new_lois):
                    for m in EXTRA_DEFECT_RX.finditer(s):
                        extra.append(f"[{j}] cum_can_sua: '{m.group(0)}'")
                    if slug == "phu_the" and not has_gender_atom and SPOUSE_GENDER_WORDS_RX.search(s):
                        extra.append(f"[{j}] lech_gioi_tinh_phu_the: dung 'người bạn đời' / 'nửa kia' thay vi chi 1 gioi")
                explicit_hit = (iid in EXPLICIT_REWRITE_IDS) or any(
                    yid in EXPLICIT_REWRITE_IDS for yid in (e.get("y_luan_ids") or [])
                )
                if errs or extra or explicit_hit:
                    pkt = pkt_map.get(iid) or {}
                    r_ids = [int(r) for r in (e.get("rule_ids") or [])]
                    quotes = []
                    for rid in r_ids[:6]:
                        cc = can_cu_12.get(str(rid))
                        if cc and cc.get("exact_quote"):
                            quotes.append(cc["exact_quote"][:220])
                    if not quotes and pkt:
                        if kind == "doan_loi":
                            quotes = [q[:220] for y in (pkt.get("y_luan_khop") or [])[:4] for q in (y.get("quotes") or [])[:1]]
                        else:
                            quotes = [q[:220] for q in (pkt.get("quotes") or [])[:4]]
                    can_cu_info = {
                        "y_luan": [
                            {"chu_de": y["chu_de"], "cuc": y["cuc"], "tom_y": y["tom_y"][:180]}
                            for y in (pkt.get("y_luan_khop") or [])[:5]
                        ] if kind == "doan_loi" else {
                            "dieu_kien": (pkt.get("dieu_kien") or {}).get("all"),
                            "tom_y": (pkt.get("tom_y") or "")[:200],
                        },
                        "quotes": quotes,
                    }
                    rewrite_reqs.append({
                        "id": iid,
                        "slug": slug,
                        "cung": ten,
                        "loai": kind,
                        "expect_n": expect_n,
                        "xung_ho": e.get("xung_ho", "ban"),
                        "loi_hien_tai": new_lois,
                        "ly_do": errs + extra + (["muc_soat_50_yeu_cau_sua"] if explicit_hit else []),
                        "can_cu": can_cu_info,
                    })

            dump_yaml_entries(yp, header, entries, skip_loai=(kind == "cau_bo_sung"))

    rewrite_out.parent.mkdir(parents=True, exist_ok=True)
    rewrite_out.write_text(json.dumps(rewrite_reqs, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"TINH_LOC_LOP_1_2_OK: thay_tu={total_subs} | loai_ocr={total_dropped} | can_viet_lai={len(rewrite_reqs)} -> {rewrite_out}")
    return 0


def cmd_apply(lc, t_chan, t_cb, nhay_cam, apply_path: Path) -> int:
    raw = json.loads(apply_path.read_text(encoding="utf-8-sig"))
    items = raw["items"] if isinstance(raw, dict) and "items" in raw else raw
    by_id = {x["id"]: x for x in items if isinstance(x, dict) and x.get("id")}

    updated = 0
    for meta in cung_meta.CUNG_11_SAU_MENH:
        slug = meta["slug"]
        ten = meta["ten"]
        for folder, expect_n in (("doan_loi", 1), ("cau_bo_sung", 2)):
            yp = YAML_BASE / folder / f"{slug}.yaml"
            raw_lines = yp.read_text(encoding="utf-8").splitlines()
            header = raw_lines[0] if raw_lines and raw_lines[0].startswith("#") else f"# Thư viện {ten} (WP6)"
            data = lc.parse_simple_yaml("\n".join(raw_lines))
            entries = data.get("muc_loi") or []
            changed = False
            for e in entries:
                iid = e["id"]
                rep = by_id.get(iid)
                if not rep:
                    continue
                if rep.get("action") == "loai":
                    e.setdefault("soat", {})["trung_thanh"] = "loai"
                    e["soat"]["ngay"] = vs.today_iso()
                    e["soat"]["nguoi_soat"] = "antigravity-wp6-cleanup"
                    updated += 1
                    changed = True
                    continue
                lois = [str(s).strip() for s in (rep.get("loi") or []) if str(s).strip()]
                if expect_n == 1 and len(lois) > 1:
                    lois = [" ".join(lois)]
                errs = vs.check_item_lint(lois, expect_n, lc, t_chan, t_cb, nhay_cam, iid)
                if errs:
                    print(f"WARN_SKIP {iid}: {errs}")
                    continue
                e["loi"] = lois
                e.setdefault("soat", {})["trung_thanh"] = "dat"
                e["soat"]["tu_nhien"] = max(4, int(e["soat"].get("tu_nhien", 4)))
                e["soat"]["ngay"] = vs.today_iso()
                e["soat"]["nguoi_soat"] = "antigravity-wp6-cleanup"
                updated += 1
                changed = True
            if changed or (folder == "cau_bo_sung" and any((e.get("soat") or {}).get("trung_thanh") != "dat" for e in entries)):
                dump_yaml_entries(yp, header, entries, skip_loai=(folder == "cau_bo_sung"))

    print(f"APPLY_REWRITES_OK: updated={updated}/{len(by_id)}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", type=Path, help="Áp JSON các mục đã viết lại vào 11 cung YAML")
    ap.add_argument("--out", type=Path, default=DEFAULT_REWRITE_IN)
    args = ap.parse_args()

    lc = api_mod.load_lint_module()
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    if args.apply:
        return cmd_apply(lc, t_chan, t_cb, nhay_cam, args.apply)
    return cmd_clean(lc, t_chan, t_cb, nhay_cam, args.out)


if __name__ == "__main__":
    raise SystemExit(main())
