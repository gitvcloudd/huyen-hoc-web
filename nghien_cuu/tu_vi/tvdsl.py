"""
Nguyên mẫu bộ từ vựng điều kiện (DSL) cho luật Tử Vi, và bộ khớp chạy trên lá số Nhật Nguyệt.

- compile_rule(rule): đổi một luật (định dạng p3a_extracted / bảng rules) thành điều kiện có cấu trúc,
  bằng luật cố định (không dùng AI). Phần không đổi được nằm trong "con_lai" (cần bước biên dịch bằng AI
  hoặc người).
- Chart(nn_raw): bọc lá số của Nhật Nguyệt (lap_la_so_tu_vi) để trả lời các nguyên tử điều kiện.
- match(cond, chart): trả các cung mà luật khớp.
"""
from __future__ import annotations
import re, unicodedata

CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]
PALACES = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách",
           "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"]
FRAMES = {"Đại Hạn": "dai_han", "Tiểu Hạn": "tieu_han", "Lưu Niên": "luu_nien"}
CHINH_TINH = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh", "Thiên Phủ", "Thái Âm",
              "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"]

PALACE_ALIAS = {"Tử Nữ": "Tử Tức", "Nô": "Nô Bộc", "Bào": "Huynh Đệ", "Huynh": "Huynh Đệ", "Thê": "Phu Thê",
                "Phối": "Phu Thê", "Phu": "Phu Thê", "Thê Thiếp": "Phu Thê", "Phu Quân": "Phu Thê", "Quan": "Quan Lộc",
                "Tài": "Tài Bạch", "Di": "Thiên Di", "Ách": "Tật Ách", "Tật": "Tật Ách", "Phúc": "Phúc Đức",
                "Điền": "Điền Trạch", "Phụ": "Phụ Mẫu", "Giao Hữu": "Nô Bộc", "Quan Lộc": "Quan Lộc"}
STAR_ALIAS = {"Thái Nguyệt": "Thái Âm", "Nguyệt": "Thái Âm", "Nhật": "Thái Dương", "Tả Phụ": "Tả Phù",
              "Thiên Riêu": "Thiên Diêu", "Riêu": "Thiên Diêu", "Trường Sinh": "Tràng Sinh", "Trường sinh": "Tràng Sinh", "Bác Sĩ": "Bác Sỹ",
              "Dương Nhận": "Kình Dương", "Thiên Hỉ": "Thiên Hỷ", "Hỉ Thần": "Hỷ Thần", "Phượng Các": "Phượng Các",
              "Hóa Kị": "Hóa Kỵ"}
BRANCH_GROUP = {"Tứ Mộ": ["Thìn", "Tuất", "Sửu", "Mùi"], "Tứ Sinh": ["Dần", "Thân", "Tỵ", "Hợi"],
                "Tứ Chính": ["Tý", "Ngọ", "Mão", "Dậu"], "Tị": ["Tỵ"]}
# Nhóm sao: định nghĩa trong Tân Biên (Lục Sát, Lục Bại) và quy ước phổ biến (Lục Cát) — ghi nguồn
GROUPS = {
    "sát tinh": ["Kình Dương", "Đà La", "Địa Kiếp", "Địa Không", "Hỏa Tinh", "Linh Tinh"],  # Tân Biên, Lục Sát
    "lục sát": ["Kình Dương", "Đà La", "Địa Kiếp", "Địa Không", "Hỏa Tinh", "Linh Tinh"],
    "tứ sát": ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"],
    "lục bại tinh": ["Thiên Khốc", "Thiên Hư", "Đại Hao", "Tiểu Hao", "Tang Môn", "Bạch Hổ"],  # Tân Biên
    "bại tinh": ["Thiên Khốc", "Thiên Hư", "Đại Hao", "Tiểu Hao", "Tang Môn", "Bạch Hổ"],
    "cát tinh": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật"],  # quy ước Lục Cát
    "lục cát": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật"],
    "văn tinh": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Hóa Khoa"],
}
# Đắc/hãm của một số phụ tinh theo Tân Biên Phần II (ngoài vị trí Đắc địa coi là Hãm địa)
PHU_TINH_DAC = {
    "Kình Dương": "Thìn Tuất Sửu Mùi", "Đà La": "Thìn Tuất Sửu Mùi",
    "Hỏa Tinh": "Dần Mão Thìn Tỵ Ngọ", "Linh Tinh": "Dần Mão Thìn Tỵ Ngọ",
    "Văn Xương": "Thìn Tuất Sửu Mùi Tỵ Hợi", "Văn Khúc": "Thìn Tuất Sửu Mùi Tỵ Hợi",
    "Địa Không": "Dần Thân Tỵ Hợi", "Địa Kiếp": "Dần Thân Tỵ Hợi",
    "Thiên Mã": "Tỵ Dần", "Thiên Hình": "Dần Thân Mão Dậu", "Thiên Diêu": "Dần Mão Dậu Tuất",
    "Thiên Khốc": "Tý Ngọ Mão Dậu Sửu Mùi", "Thiên Hư": "Tý Ngọ Mão Dậu Sửu Mùi", "Tang Môn": "Dần Thân Mão Dậu",
}
SANG_SUA = {"Miếu", "Vượng", "Đắc"}  # Tân Biên: sao sáng sủa = an tại Miếu, Vượng, Đắc địa
HANH = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"]


def nfc(s):
    return unicodedata.normalize("NFC", (s or "").strip())


def norm_star(s):
    s = nfc(s)
    return STAR_ALIAS.get(s, s)


# ------------------------------------------------------------------ biên dịch
MOD_RULES = [
    (r"^(.+) (miếu|vượng|đắc|hãm) địa$", lambda m: {"op": "trang_thai", "star": norm_star(m[1]), "in": [m[2].capitalize()]}),
    (r"^(.+) bình hòa$", lambda m: {"op": "trang_thai", "star": norm_star(m[1]), "in": ["Bình"]}),
    (r"^(.+) đơn thủ$", lambda m: {"op": "don_thu", "star": norm_star(m[1])}),
    (r"^đơn thủ$", lambda m: {"op": "don_thu", "star": None}),
    (r"^gặp Tuần Triệt$", lambda m: {"op": "tuan_hoac_triet"}),
    (r"^gặp Tuần$", lambda m: {"op": "tuan"}),
    (r"^gặp Triệt$", lambda m: {"op": "triet"}),
    (r"^không gặp (Tuần|Triệt)$", lambda m: {"op": "khong", "atom": {"op": "tuan" if m[1] == "Tuần" else "triet"}}),
    (r"^xung chiếu: (.+)$", lambda m: {"op": "chieu", "star": norm_star(m[1]), "kind": "xung"}),
    (r"^tam hợp chiếu: (.+)$", lambda m: {"op": "chieu", "star": norm_star(m[1]), "kind": "tam_hop"}),
    (r"^hội chiếu: (.+)$", lambda m: {"op": "chieu", "star": norm_star(m[1]), "kind": "hoi"}),
    (r"^giáp: (.+)$", lambda m: {"op": "giap", "stars": [norm_star(x) for x in re.split(r",\s*", m[1])]}),
    (r"^không gặp: (.+)$", lambda m: {"op": "khong", "atom": {"op": "chieu", "star": norm_star(m[1]), "kind": "gap"}}),
    (r"^không gặp nhóm: (.+)$", lambda m: {"op": "khong", "atom": {"op": "nhom", "group": nfc(m[1]).lower(), "kind": "gap"}}),
    (r"^gặp nhóm: (.+)$", lambda m: {"op": "nhom", "group": nfc(m[1]).lower(), "kind": "gap"}),
    (r"^Vô Chính Diệu$", lambda m: {"op": "vo_chinh_dieu"}),
    (r"^(Nam|Nữ) mệnh$", lambda m: {"op": "gioi", "is": m[1]}),
    (r"^tuổi (Dương Nam|Âm Nam|Dương Nữ|Âm Nữ)$", lambda m: {"op": "am_duong", "is": m[1]}),
    (r"^tuổi (" + "|".join(CAN) + r")$", lambda m: {"op": "can_nam", "in": [m[1]]}),
    (r"^tuổi (" + "|".join(CHI) + r")$", lambda m: {"op": "chi_nam", "in": [m[1]]}),
    (r"^bản mệnh (" + "|".join(HANH) + r")$", lambda m: {"op": "ban_menh", "is": m[1]}),
    (r"^(" + "|".join(HANH) + r") \S+ Cục$", lambda m: {"op": "cuc", "is": m[1]}),
    (r"^sinh ban (ngày|đêm)$", lambda m: {"op": "gio", "is": m[1]}),
    (r"^âm dương (nghịch|thuận) lý$", lambda m: {"op": "thuan_ly_nam_menh", "is": m[1] == "thuận"}),
    (r"^Mệnh khắc Cục$", lambda m: {"op": "menh_cuc", "is": "menh_khac_cuc"}),
    (r"^Cục khắc Mệnh$", lambda m: {"op": "menh_cuc", "is": "cuc_khac_menh"}),
    (r"^vào (Đại Hạn|Tiểu Hạn|Lưu Niên)$", lambda m: {"op": "khung", "is": FRAMES[m[1]]}),
    (r"^lưu: (.+)$", lambda m: {"op": "luu", "star": norm_star(m[1])}),
    (r"^gặp:? Hóa (Lộc|Quyền|Khoa|Kỵ)$", lambda m: {"op": "gap_hoa", "type": m[1], "kind": "gap"}),
    (r"^(.+) Hóa (Lộc|Quyền|Khoa|Kỵ)$", lambda m: {"op": "hoa", "star": norm_star(m[1]), "type": m[2]}),
    (r"^mơ hồ: (sáng sủa|tốt đẹp|sáng sủa tốt đẹp)$", lambda m: {"op": "sang_sua_chinh_tinh"}),
    (r"^mơ hồ: (mờ ám|xấu xa|mờ ám xấu xa)$", lambda m: {"op": "khong", "atom": {"op": "sang_sua_chinh_tinh"}}),
]
MOD_RULES = [(re.compile(p), f) for p, f in MOD_RULES]


def compile_rule(rule: dict, known_stars: set) -> dict:
    atoms, rest = [], []
    pal = nfc(rule.get("palace") or "") or None
    palace = None
    if pal:
        if all(x.strip() in FRAMES for x in pal.split(",")):
            atoms.append({"op": "khung", "is": [FRAMES[x.strip()] for x in pal.split(",")]})
            palace = "Mệnh"   # cung của hạn
        else:
            p0 = PALACE_ALIAS.get(pal, pal)
            if p0 in PALACES or p0 == "Thân":
                palace = p0
            elif p0 == "Mệnh, Thân":
                palace = "Mệnh"; atoms.append({"op": "than_cu", "is": "Mệnh"})
            else:
                rest.append("cung: " + pal)
    stars = []
    for s0 in rule.get("stars") or []:
        s1 = norm_star(s0)
        mh = re.match(r"^Hóa (Lộc|Quyền|Khoa|Kỵ)$", s1)
        if mh:
            atoms.append({"op": "gap_hoa", "type": mh[1], "kind": "toa"})
        elif s1 in ("Tuần", "Triệt"):
            atoms.append({"op": "tuan" if s1 == "Tuần" else "triet"})
        else:
            stars.append(s1)
    bad = [s for s in stars if s not in known_stars]
    if bad:
        rest.extend("sao lạ: " + s for s in bad)
    if stars:
        atoms.append({"op": "toa_thu", "stars": stars})
    br = nfc(rule.get("branch") or "") or None
    if br:
        parts = [x.strip() for x in re.split(r"[,;]| và | hoặc ", br) if x.strip()]
        chis = []
        for x in parts:
            x = BRANCH_GROUP.get(x, [x] if x in CHI else [None])
            chis.extend(x)
        if None in chis or not chis:
            chis = None
        if chis:
            atoms.append({"op": "chi", "in": chis})
        else:
            rest.append("chi: " + br)
    for m in rule.get("modifiers") or []:
        m = nfc(m)
        if m.lower() in ("đồng cung", "tọa thủ", "thủ mệnh") and len(stars) >= 1:
            continue  # thừa: sao đã nằm trong stars
        mb = re.match(r"^(Miếu|Vượng|Đắc|Hãm) địa$", m, re.I)
        if mb and len([x for x in stars if x in CHINH_TINH]) == 1:
            atoms.append({"op": "trang_thai", "star": [x for x in stars if x in CHINH_TINH][0], "in": [mb[1].capitalize()]})
            continue
        for rx, f in MOD_RULES:
            mm = rx.match(m)
            if mm:
                a = f(mm)
                # kiểm tên sao trong nguyên tử
                names = [a.get("star")] + a.get("stars", []) if isinstance(a, dict) else []
                inner = a.get("atom", {}) if a.get("op") == "khong" else {}
                names += [inner.get("star")]
                if any(n and n not in known_stars for n in names):
                    rest.append(m)
                elif a.get("op") == "nhom" and a["group"] not in GROUPS or (inner.get("op") == "nhom" and inner["group"] not in GROUPS):
                    rest.append(m)
                else:
                    if a.get("op") == "don_thu" and a["star"] is None:
                        a["star"] = stars[0] if stars else None
                    atoms.append(a)
                break
        else:
            rest.append(m)
    if rule.get("phi_from_palace") or rule.get("phi_mutagen"):
        rest.append("phi hóa (ngoài lõi Nam phái)")
    return {"palace": palace, "all": atoms, "con_lai": rest}


# ------------------------------------------------------------------ lá số
class Chart:
    def __init__(self, raw):
        self.raw = raw
        self.pos, self.bright, self.hoa = {}, {}, {}
        self.tuan, self.triet = set(), set()
        for cu in raw["cung"]:
            if cu["tuanTrung"]:
                self.tuan.add(cu["viTri"])
            if cu["trietLo"]:
                self.triet.add(cu["viTri"])
            for s in cu["sao"]:
                self.pos.setdefault(s["ten"], cu["viTri"])
                if s.get("mieuVuong"):
                    self.bright[s["ten"]] = s["mieuVuong"]
                if s.get("tuHoa"):
                    self.hoa[s["ten"]] = s["tuHoa"].replace("Hóa ", "")
        for st, dac in PHU_TINH_DAC.items():
            if st in self.pos:
                self.bright.setdefault(st, "Đắc" if CHI[self.pos[st]] in dac.split() else "Hãm")
        self.menh = raw["cungMenh"]; self.than = raw["cungThan"]
        self.gioi = raw["gioiTinh"]
        can, chi = raw["canChiNam"].split()
        self.can, self.chi = can, chi
        self.am_duong = raw["amDuongMenh"]
        self.ban_menh = raw["banMenhNapAm"].split()[-1]
        self.cuc = raw["tenCuc"].split()[0]
        self.gio = CHI.index(raw["gioSinh"])

    def palace_index(self, name):
        if name == "Thân":
            return self.than
        return (self.menh + PALACES.index(name)) % 12

    def stars_at(self, p):
        return {s for s, q in self.pos.items() if q == p}

    def scope(self, p, kind):
        return {"xung": [p + 6], "tam_hop": [p + 4, p + 8], "hoi": [p + 4, p + 6, p + 8],
                "nhi_hop": [(1 - p) % 12], "gap": [p, p + 4, p + 6, p + 8], "toa": [p]}[kind]

    def ev(self, a, p):
        op = a["op"]
        if op == "toa_thu":
            return all(self.pos.get(s) == p for s in a["stars"])
        if op == "don_thu":
            st = a["star"]
            if self.pos.get(st) != p:
                return False
            majors_at_p = [s for s in CHINH_TINH if self.pos.get(s) == p]
            if st in CHINH_TINH:
                return len(majors_at_p) == 1
            if len(majors_at_p) != 0:
                return False
            if st == "Lộc Tồn":
                if self.pos.get("Thiên Mã") == p:
                    return False
                if any(self.pos.get(s) == p and t == "Lộc" for s, t in self.hoa.items()):
                    return False
            return True
        if op == "vo_chinh_dieu":
            return not any(self.pos.get(s) == p for s in CHINH_TINH)
        if op == "chi":
            return CHI[p] in a["in"]
        if op == "trang_thai":
            return self.bright.get(a["star"]) in a["in"]
        if op == "sang_sua_chinh_tinh":
            cs = [s for s in CHINH_TINH if self.pos.get(s) == p]
            return bool(cs) and all(self.bright.get(s) in SANG_SUA for s in cs)
        if op == "chieu":
            return self.pos.get(a["star"]) in {q % 12 for q in self.scope(p, a["kind"])}
        if op == "giap":
            sides = {(p - 1) % 12, (p + 1) % 12}
            got = [self.pos.get(s) for s in a["stars"]]
            if len(a["stars"]) == 1:
                return got[0] in sides
            return set(got) == sides
        if op == "nhom":
            sc = {q % 12 for q in self.scope(p, a["kind"])}
            min_c = int(a.get("min_count", 1))
            return sum(1 for s in GROUPS[a["group"]] if self.pos.get(s) in sc) >= min_c
        if op == "tuan":
            return p in self.tuan
        if op == "triet":
            return p in self.triet
        if op == "tuan_hoac_triet":
            return p in self.tuan or p in self.triet
        if op == "hoa":
            return self.hoa.get(a["star"]) == a["type"]
        if op == "gap_hoa":
            sc = {q % 12 for q in self.scope(p, a["kind"])}
            return any(self.pos.get(s) in sc and t == a["type"] for s, t in self.hoa.items())
        if op == "gioi":
            return self.gioi == a["is"]
        if op == "am_duong":
            return self.am_duong == a["is"]
        if op == "can_nam":
            return self.can in a["in"]
        if op == "chi_nam":
            return self.chi in a["in"]
        if op == "ban_menh":
            return self.ban_menh == a["is"]
        if op == "cuc":
            return self.cuc == a["is"]
        if op == "gio":  # quy ước: ban ngày từ giờ Mão đến giờ Thân
            day = 3 <= self.gio <= 8
            return day == (a["is"] == "ngày")
        if op == "thuan_ly_nam_menh":
            return ((CHI.index(self.chi) % 2) == (self.menh % 2)) == a["is"]
        if op == "than_cu":
            return self.than == self.palace_index(a["is"])
        if op == "khong":
            return not self.ev(a["atom"], p)
        if op in ("khung", "luu", "menh_cuc"):
            return None  # cần lớp vận hạn; nguyên mẫu chưa tính
        raise KeyError(op)


def match(cond, chart: Chart):
    """Trả danh sách cung khớp; None nếu luật có nguyên tử chưa tính được."""
    if cond["con_lai"]:
        return None
    if cond["palace"]:
        cands = [chart.palace_index(cond["palace"])]
    else:
        ts = [a for a in cond["all"] if a["op"] == "toa_thu"]
        cands = [chart.pos[ts[0]["stars"][0]]] if ts and ts[0]["stars"][0] in chart.pos else list(range(12))
    out = []
    for p in cands:
        vals = [chart.ev(a, p) for a in cond["all"]]
        if any(v is None for v in vals):
            return None
        if all(vals):
            out.append(p)
    return out
