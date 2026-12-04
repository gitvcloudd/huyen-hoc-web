#!/usr/bin/env python3
"""Rà soát và tinh lọc toàn diện 24 tệp YAML kho lời Tử Vi theo Mục 9.2."""
from __future__ import annotations

import importlib.util
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
GHEP_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(GHEP_DIR))

import cung_meta  # noqa: E402
import tinh_loc_wp6 as tl  # noqa: E402

LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
YAML_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi"
Y_LUAN_DIR = REPO_ROOT / "luan" / "tu_vi" / "y_luan"


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def apply_sub(pattern: str, repl: str, text: str) -> tuple[str, int]:
    cnt = 0

    def _fn(m: re.Match) -> str:
        nonlocal cnt
        cnt += 1
        out = m.expand(repl)
        s = m.group(0)
        if s and s[0].isupper() and out and out[0].islower():
            return out[0].upper() + out[1:]
        return out

    res = re.sub(pattern, _fn, text, flags=re.IGNORECASE)
    res = re.sub(r"\s{2,}", " ", res)
    res = re.sub(r"\s+([,.;:!?])", r"\1", res)
    return res.strip(), cnt


# 1. Dọn các lỗi ghép chữ cơ học từ đợt thay thế từ điển WP6 & cụm văn mẫu AI
CLEAN_SUBS: list[tuple[str, str]] = [
    # Lặp 'người tốt giúp đỡ ... giúp đỡ/nâng đỡ/hỗ trợ'
    (r"\bNhững người tốt giúp đỡ này\b", "Những người đáng quý này"),
    (r"\bngười tốt giúp đỡ xuất hiện đúng lúc để hỗ trợ\b", "người tốt xuất hiện đúng lúc hỗ trợ"),
    (r"\bngười tốt giúp đỡ hay bậc lớn tuổi đứng ra hỗ trợ\b", "người tốt hay bậc lớn tuổi đứng ra hỗ trợ"),
    (r"\bngười tốt giúp đỡ mến chuộng,\s*hết lòng nâng đỡ\b", "người tốt mến chuộng, hết lòng nâng đỡ"),
    (r"\bngười tốt giúp đỡ hết lòng giúp đỡ và nâng đỡ\b", "người tốt hết lòng giúp đỡ và nâng đỡ"),
    (r"\bngười tốt giúp đỡ và nhận được sự đề bạt,\s*nâng đỡ\b", "người tốt giúp đỡ và được đề bạt, nâng đỡ"),
    (r"\bngười tốt giúp đỡ xuất hiện giúp đỡ\b", "người tốt xuất hiện đỡ đần"),
    (r"\bngười tốt giúp đỡ dang tay giúp đỡ\b", "người tốt dang tay giúp đỡ"),
    (r"\bngười tốt giúp đỡ bên cạnh giúp đỡ\b", "người tốt bên cạnh giúp đỡ"),
    (r"\bngười tốt giúp đỡ là bạn bè,\s*đồng nghiệp giúp sức\b", "người tốt là bạn bè, đồng nghiệp giúp sức"),
    (r"\bngười tốt giúp đỡ dẫn dắt giúp\b", "người tốt dẫn dắt, giúp"),
    (r"\bngười tốt giúp đỡ giúp bạn\b", "người tốt giúp bạn"),
    (r"\bngười tốt giúp đỡ giúp sức\b", "người tốt giúp sức"),
    (r"\bngười tốt giúp đỡ đứng ra giúp sức\b", "người tốt đứng ra giúp sức"),
    (r"\bngười tốt giúp đỡ,\s*nâng đỡ\b", "người tốt sẵn lòng nâng đỡ"),
    (r"\bngười tốt giúp đỡ sẵn lòng đứng ra nâng đỡ\b", "người tốt sẵn lòng đứng ra nâng đỡ"),
    (
        r"\bngười tốt giúp đỡ (sẵn sàng|sẵn lòng|cũng sẵn lòng|tận tình|bên cạnh|xuất hiện|đồng hành)\s+(hỗ trợ|nâng đỡ|giúp sức|giúp đỡ|và hỗ trợ)\b",
        r"người tốt \1 \2",
    ),
    (r"\bngười tốt giúp đỡ (hỗ trợ|nâng đỡ|giúp sức|sẵn lòng giúp sức)\b", r"người tốt \1"),
    # Lặp danh từ nhà cửa / gia đình / bạn bè / công việc
    (r"\bcơ ngơi của gia đình gia đình\b", "cơ ngơi của gia đình"),
    (r"\bcơ ngơi của gia đình nhà đất của gia đình\b", "cơ ngơi nhà đất của gia đình"),
    (r"\bcơ ngơi của gia đình nhà cửa từ gia đình\b", "cơ ngơi nhà cửa từ gia đình"),
    (r"\bcơ ngơi của gia đình về nhà cửa và đất đai từ gia đình\b", "cơ ngơi nhà đất từ gia đình"),
    (r"\bcơ ngơi của gia đình nhà đất\b", "cơ ngơi nhà đất của gia đình"),
    (r"\btài sản nhà đất nhà cửa\b", "nhà cửa, đất đai"),
    (r"\btài sản nhà đất cha mẹ\b", "nhà đất của cha mẹ"),
    (r"\bđất đai và đất đai\b", "nhà cửa và đất đai"),
    (r"\bthừa hưởng lại tài sản thừa tự\b", "thừa hưởng tài sản của gia đình"),
    (r"\bthừa hưởng phần tài sản thừa tự\b", "thừa hưởng phần tài sản"),
    (r"\bcơ nghiệp thừa tự\b", "cơ nghiệp gia đình"),
    (r"\bkhởi sắc mạnh mẽ và ngày càng khởi sắc\b", "khởi sắc mạnh mẽ và ngày càng vững vàng"),
    (r"\bnhững người bạn bè\b", "những người bạn"),
    (r"\bngười giúp việc ưng ý để phụ giúp công việc\b", "người phụ việc ưng ý để đỡ đần công việc"),
    (r"\bkiếm tiền bạc và thu nhập\b", "kiếm tiền và tăng thu nhập"),
    (r"\bbước sang về sau\b", "càng về sau"),
    (r"\bsở hữu nhan sắc ưa nhìn cùng phong thái phong lưu\b", "có ngoại hình ưa nhìn cùng phong thái hào hoa"),
    (r"\bsở hữu nhan sắc ưa nhìn\b", "có ngoại hình ưa nhìn"),
    (r"\bmang phong thái phong lưu\b", "mang phong thái hào hoa"),
    # Mềm hóa số đẻ cổ '5 người con trở lên' thành diễn đạt hiện đại bám ý sách
    (r"phổ biến từ bốn đến năm người con trở lên", "phổ biến là cảnh nhà đông con, sum vầy"),
    (r"dừng ở hai con hoặc đông tới năm người con trở lên", "dừng ở hai con hoặc đông con hơn nữa"),
    (r"từ hai con đến khoảng năm người con trở lên", "từ hai con hoặc đông con, sum vầy"),
    (r"thường có từ bốn đến năm người con trở lên", "thường đông con và ấm cúng"),
    (r"gia đình dễ đông đúc với từ năm người con trở lên", "gia đình dễ đông con, không khí ấm áp"),
    (r"gia đình dễ đông đúc với khoảng năm người con trở lên", "gia đình dễ đông con, không khí sum vầy"),
    (r"gia đình thường đông đúc với khoảng năm người con trở lên", "gia đình thường đông con, nhiều tiếng cười"),
    (r"gia đình thường đông vui với khoảng năm người con trở lên", "gia đình thường đông con, ấm áp sum vầy"),
    (r"gia đình thường có từ năm người con trở lên", "gia đình thường đông con, sum vầy"),
    (r"có duyên đông đúc với khoảng năm người con trở lên", "có duyên đông con cái"),
    (r"có thể đón từ năm người con trở lên", "dễ đón nhiều con"),
    (r"có thể có từ năm người con trở lên", "dễ có nhiều con"),
    (r"thường có từ năm người con trở lên trong gia đình", "thường khá đông con trong gia đình"),
]

# 2. Chỉnh tay các mục bị đánh dấu ở soat_50_cau_12_cung.json
HAND_EDITS: dict[str, list[str]] = {
    "TV.TU_TUC.HOA_TINH.CON_CAI.01": [
        "Bạn thường có con khá muộn, nhưng bù lại con cái sau này có cuộc sống khá giả.",
        "Chuyện con cái của bạn đến chậm hơn người khác, song các con lớn lên đều vững vàng về kinh tế.",
    ],
    "TV.TAI_BACH.LINH_TINH.TINH_CACH.01": [
        "Trong chuyện tiền bạc, bạn dễ trở nên quá chi li, cân đo từng đồng khiến bản thân và người gần gũi thấy gò bó.",
        "Tính cách tiết kiệm đôi lúc đi hơi quá thành chặt chẽ từng khoản nhỏ, bạn nên giữ độ thoáng vừa phải với người thân.",
    ],
    "TV.MENH.TUAN.PHUC_DUC.01": [
        "Bạn có xu hướng tìm về đời sống tinh thần và đạo lý; sự tu tập hay làm việc thiện giúp tâm hồn luôn thanh thản.",
        "Sự bình yên trong tâm trí là điều bạn ưu tiên hơn danh lợi; bạn dễ tìm thấy niềm vui qua lối sống hướng thiện, tu tâm.",
    ],
    "TV.PHU_MAU.THIEN_VIET.GIA_DINH.01": [
        "Cha bạn thường là con trưởng trong nhà, hoặc đứng ra gánh vác việc họ như con trưởng và có vị thế rõ ràng.",
        "Trong dòng họ, cha bạn hay là trưởng nam hoặc người đảm đương việc chung của gia đình, lại có danh chức ngoài xã hội.",
    ],
    "TV.PHUC_DUC.TUAN.PHUC_DUC.02": [
        "Dù thế hệ trước trong họ từng sung túc, đến đời nay vận khí dễ suy giảm và người thân thường sống xa cách nhau.",
        "Nền nếp và sự gắn kết trong họ hàng hiện nay kém hơn xưa, phần nhiều phải tự lực chứ ít nhờ cậy được người thân.",
    ],
    "TV.PHUC_DUC.TRANG_SINH.PHUC_DUC.02": [
        "Nền tảng phúc đức dồi dào giúp bạn giữ tinh thần vững vàng, ít sóng gió và đón nhiều thuận lợi cho gia đình sung túc.",
        "Phúc ấm gia đình dày dặn mang lại cho bạn đời sống êm ấm, giúp gia đạo đông vui và tiền bạc đủ đầy hơn.",
    ],
    "TV.PHUC_DUC.HONG_LOAN.PHUC_DUC.01": [
        "Bạn thường gặp nhiều may mắn và giữ được sự an khang lâu dài; trong họ có nhiều người khá giả, đặc biệt phía nữ nổi trội.",
        "Đời sống của bạn có nhiều cơ hội thuận lợi và bền vững theo năm tháng; dòng họ có nền tảng sung túc, phía nữ càng khấm khá.",
    ],
    "TV.DIEN_TRACH.TA_PHU.NHA_CUA.02": [
        "Nhờ có thêm nhiều thuận lợi hội tụ, bạn dễ gây dựng được nhiều nhà cửa và đất đai.",
        "Khi có sự hỗ trợ đúng lúc, bạn dễ sở hữu cơ ngơi nhà đất rộng rãi cùng vườn tược khang trang.",
    ],
    "TV.TAT_ACH.CHIEU.SUC_KHOE.01": [
        "Khi gặp chuyện không may về sức khỏe, bạn thường gặp người cứu giúp kịp thời nên tai qua nạn khỏi nhẹ nhàng.",
        "Bạn thường thoát khỏi nhiều tình huống nguy hiểm một cách êm thấm nhờ gặp đúng thầy đúng thuốc lúc cần.",
    ],
    "TV.TAI_BACH.VAN_XUONG.TIEN_BAC.08": [
        "Chuyện tiền bạc của bạn dễ rơi vào cảnh thanh bạch nhưng thiếu thốn.",
        "Bạn dễ gặp cảnh thu nhập eo hẹp, đời sống vật chất khá túng thiếu.",
    ],
    "TV.NO_BOC.THIEN_KHOC.BAN_BE.01": [
        "Bạn bè thân thiết quanh bạn thường không nhiều, người giúp việc cũng khó gắn bó lâu và hay trách móc sau lưng.",
        "Số lượng bạn bè gắn kết với bạn khá ít, còn cấp dưới thì hay đổi chỗ và dễ sinh lòng bất mãn, oán trách.",
    ],
    "TV.HUYNH_DE.LOI.THIEN_CO.TY": [
        "Số lượng anh chị em trong nhà bạn thường khá ít. Giữa bạn và anh chị em dễ mỗi người một nếp sống và lựa chọn riêng nên ít chia sẻ thường xuyên. Dù vậy, không khí chung trong gia đình vẫn giữ được sự bình ổn, ít biến động lớn.",
    ],
}

DROP_IDS = {"TV.TU_TUC.THAI.GIA_DINH.03"}
GENDER_PREFIX_RX = re.compile(
    r"^(?:Nếu bạn là (?:nữ|nam)|Với bạn (?:nữ|nam)|Là (?:nữ|nam)|Ở bạn (?:nữ|nam)|Phái (?:nữ|nam)),\s+",
    flags=re.IGNORECASE,
)


def main() -> int:
    lc = load_lint()
    muc_thay, nhay_cam = lc.load_tu_dien()
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    gioi_ids: set[str] = set()
    for yf in sorted(Y_LUAN_DIR.glob("*.jsonl")):
        for line in yf.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            y = json.loads(line)
            if any(a.get("op") == "gioi" for a in ((y.get("dieu_kien") or {}).get("all") or [])):
                gioi_ids.add(y["id"])

    n_sub = 0
    n_hand = 0
    n_gen = 0
    n_drop = 0

    for meta in cung_meta.CUNG_12:
        slug = meta["slug"]
        ten = meta["ten"]
        for folder in ("doan_loi", "cau_bo_sung"):
            yp = YAML_BASE / folder / f"{slug}.yaml"
            raw = yp.read_text(encoding="utf-8")
            lines = raw.splitlines()
            header = lines[0] if lines and lines[0].startswith("#") else f"# Thư viện {ten}"
            data = lc.parse_simple_yaml(raw)
            entries = data.get("muc_loi") or []
            kept = []

            for e in entries:
                iid = e["id"]
                if iid in DROP_IDS:
                    n_drop += 1
                    continue

                lois = e.get("loi") or []
                if isinstance(lois, str):
                    lois = [lois]

                if iid in HAND_EDITS:
                    lois = HAND_EDITS[iid]
                    n_hand += 1
                else:
                    new_lois = []
                    for s in lois:
                        cur = str(s)
                        for pat, rep in CLEAN_SUBS:
                            cur, cnt = apply_sub(pat, rep, cur)
                            if cnt:
                                n_sub += cnt
                        if folder == "cau_bo_sung" and iid in gioi_ids:
                            stripped = GENDER_PREFIX_RX.sub("", cur, count=1).strip()
                            if stripped != cur and len(stripped) >= 15 and not stripped.lower().startswith("thì "):
                                cand = stripped[0].upper() + stripped[1:]
                                res = lc.lint_text(
                                    cand,
                                    tu_dien_chan=t_chan,
                                    tu_dien_canh_bao=t_cb,
                                    tu_nhay_cam=nhay_cam,
                                    cho_phep_sao_cung=False,
                                    check_soat=False,
                                    context_label=iid,
                                )
                                if not res["chan"]:
                                    cur = cand
                                    n_gen += 1
                        new_lois.append(cur)
                    lois = new_lois

                e["loi"] = lois
                kept.append(e)

            tl.dump_yaml_entries(yp, header, kept, skip_loai=False)

    print(f"got_loi_muc9_2 xong: subs={n_sub}, hand={n_hand}, gen_prefix_stripped={n_gen}, dropped={n_drop}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
