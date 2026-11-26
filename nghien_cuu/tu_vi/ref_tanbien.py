"""
Bộ an sao tham chiếu, viết độc lập theo Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang),
Phần I "Lập thành", để đối chiếu với các thư viện. Lịch âm: thuật toán Hồ Ngọc Đức, múi giờ +7.

Chỉ số: cung Tý=0 ... Hợi=11; can Giáp=0 ... Quý=9; giờ Tý=0 ... Hợi=11.
Chỗ sách in lệch hoặc mất bảng (ảnh) được ghi rõ trong NOTES.
"""
from __future__ import annotations
import math

CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]
PALACES = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di",
           "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"]

NOTES = {
    "cuc_tuvi_tables": "Bảng Cục, bảng an Tử Vi, bản đồ Thiên Phủ, bảng Lộc Tồn, bảng Tuần, bảng Triệt là ảnh, bị mất khi số hóa; dùng thuật toán chuẩn tương đương.",
    "hoa_linh_hoi_mao_mui": "Bảng Hỏa Linh bản số hóa in Hỏa khởi Dần cho tuổi Hợi Mão Mùi; Việt Viêm Tử, Thiên Lương và Toàn Thư ghi Dậu. Dùng Dậu (nghi lỗi chép).",
    "tu_hoa_tan": "Bảng Tứ Hóa bản số hóa in can Tân: Cự, Lương, Khúc, Xương; các sách khác ghi Cự, Dương (Thái Dương), Khúc, Xương. Dùng Thái Dương (nghi lỗi chép Dương/Lương).",
    "trieu_vi_du": "Ví dụ Triệt 'Canh Ngọ ở Thân Dậu' trái với quy tắc chuẩn (Ất Canh: Ngọ Mùi); bảng gốc mất. Dùng quy tắc chuẩn.",
    "rieu_phong_cao": "Câu an Thiên Riêu và Phong Cáo bị rơi khi số hóa; dùng quy tắc chuẩn: Riêu khởi Sửu tháng Giêng đếm thuận; Phong Cáo cách sau Văn Khúc một cung (Khúc - 2).",
    "phu_mau_thu_tu": "Câu thứ tự cung bỏ sót Phụ Mẫu (lỗi chép); thứ tự chuẩn: Mệnh, Phụ Mẫu, Phúc Đức...",
}

# ------------------------------------------------------------------ lịch âm (Hồ Ngọc Đức)
def _jd(d, m, y):
    a = (14 - m) // 12
    y2 = y + 4800 - a
    m2 = m + 12 * a - 3
    jd = d + (153 * m2 + 2) // 5 + 365 * y2 + y2 // 4 - y2 // 100 + y2 // 400 - 32045
    if jd < 2299161:
        jd = d + (153 * m2 + 2) // 5 + 365 * y2 + y2 // 4 - 32083
    return jd


def _new_moon(k):
    T = k / 1236.85
    T2, T3 = T * T, T * T * T
    dr = math.pi / 180
    Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3
    Jd1 += 0.00033 * math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
    M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
    Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
    F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
    C1 = (0.1734 - 0.000393 * T) * math.sin(M * dr) + 0.0021 * math.sin(2 * dr * M)
    C1 -= 0.4068 * math.sin(Mpr * dr) - 0.0161 * math.sin(dr * 2 * Mpr)
    C1 -= 0.0004 * math.sin(dr * 3 * Mpr)
    C1 += 0.0104 * math.sin(dr * 2 * F) - 0.0051 * math.sin(dr * (M + Mpr))
    C1 -= 0.0074 * math.sin(dr * (M - Mpr)) - 0.0004 * math.sin(dr * (2 * F + M))
    C1 -= 0.0004 * math.sin(dr * (2 * F - M)) + 0.0006 * math.sin(dr * (2 * F + Mpr))
    C1 += 0.0010 * math.sin(dr * (2 * F - Mpr)) + 0.0005 * math.sin(dr * (2 * Mpr + M))
    if T < -11:
        dt = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    else:
        dt = -0.000278 + 0.000265 * T + 0.000262 * T2
    return Jd1 + C1 - dt


def _nm_day(k, tz):
    return int(math.floor(_new_moon(k) + 0.5 + tz / 24))


def _sun_long(jdn, tz):
    T = (jdn - 2451545.5 - tz / 24) / 36525
    T2 = T * T
    dr = math.pi / 180
    M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2
    L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
    DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * math.sin(dr * M)
    DL += (0.019993 - 0.000101 * T) * math.sin(dr * 2 * M) + 0.000290 * math.sin(dr * 3 * M)
    L = (L0 + DL) * dr
    L = L - math.pi * 2 * math.floor(L / (math.pi * 2))
    return int(math.floor(L / math.pi * 6))


def _month11(y, tz):
    off = _jd(31, 12, y) - 2415021
    k = int(math.floor(off / 29.530588853))
    nm = _nm_day(k, tz)
    if _sun_long(nm, tz) >= 9:
        nm = _nm_day(k - 1, tz)
    return nm


def _leap_off(a11, tz):
    k = int(math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5))
    last, i = 0, 1
    arc = _sun_long(_nm_day(k + i, tz), tz)
    while True:
        last = arc
        i += 1
        arc = _sun_long(_nm_day(k + i, tz), tz)
        if not (arc != last and i < 14):
            break
    return i - 1


def solar_to_lunar(d, m, y, tz=7):
    dn = _jd(d, m, y)
    k = int(math.floor((dn - 2415021.076998695) / 29.530588853))
    ms = _nm_day(k + 1, tz)
    if ms > dn:
        ms = _nm_day(k, tz)
    a11 = _month11(y, tz)
    b11 = a11
    if a11 >= ms:
        ly = y
        a11 = _month11(y - 1, tz)
    else:
        ly = y + 1
        b11 = _month11(y + 1, tz)
    lday = dn - ms + 1
    diff = int(math.floor((ms - a11) / 29))
    leap = False
    lm = diff + 11
    if b11 - a11 > 365:
        lo = _leap_off(a11, tz)
        if diff >= lo:
            lm = diff + 10
            if diff == lo:
                leap = True
    if lm > 12:
        lm -= 12
    if lm >= 11 and diff < 4:
        ly -= 1
    return ly, lm, lday, leap


# ------------------------------------------------------------------ bảng
NAP_AM = ["Kim", "Hỏa", "Mộc", "Thổ", "Kim", "Hỏa", "Thủy", "Thổ", "Kim", "Mộc", "Thủy", "Thổ", "Hỏa", "Mộc", "Thủy",
          "Kim", "Hỏa", "Mộc", "Thổ", "Kim", "Hỏa", "Thủy", "Thổ", "Kim", "Mộc", "Thủy", "Thổ", "Hỏa", "Mộc", "Thủy"]
CUC_NUM = {"Thủy": 2, "Mộc": 3, "Kim": 4, "Thổ": 5, "Hỏa": 6}
LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]
KHOI_VIET = {0: (1, 7), 4: (1, 7), 1: (0, 8), 5: (0, 8), 6: (6, 2), 7: (6, 2), 2: (11, 9), 3: (11, 9), 8: (3, 5), 9: (3, 5)}
TRANG_SINH = {4: 5, 3: 11, 6: 2, 2: 8, 5: 8}
HOA_LINH_START = {2: (1, 3), 6: (1, 3), 10: (1, 3), 8: (2, 10), 0: (2, 10), 4: (2, 10),
                  5: (3, 10), 9: (3, 10), 1: (3, 10), 11: (9, 10), 3: (9, 10), 7: (9, 10)}
TU_HOA = {  # Lộc, Quyền, Khoa, Kỵ
    0: ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"],
    1: ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"],
    2: ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"],
    3: ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"],
    4: ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"],
    5: ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"],
    6: ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"],   # đúng bảng Tân Biên
    7: ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"],
    8: ["Thiên Lương", "Tử Vi", "Tả Phù", "Vũ Khúc"],
    9: ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"],
}
CO_QUA = {}
for grp, (co, qua) in {(11, 0, 1): (2, 10), (2, 3, 4): (5, 1), (5, 6, 7): (8, 4), (8, 9, 10): (11, 7)}.items():
    for b in grp:
        CO_QUA[b] = (co, qua)
THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6]
THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5]
def _by_group(table):
    out = {}
    for grp, v in table.items():
        for b in grp:
            out[b] = v
    return out
DAO_HOA = _by_group({(5, 9, 1): 6, (11, 3, 7): 0, (8, 0, 4): 9, (2, 6, 10): 3})
THIEN_MA = _by_group({(5, 9, 1): 11, (11, 3, 7): 5, (8, 0, 4): 2, (2, 6, 10): 8})
PHA_TOAI = _by_group({(0, 6, 3, 9): 5, (2, 8, 5, 11): 9, (4, 10, 1, 7): 1})
KIEP_SAT = _by_group({(5, 9, 1): 2, (11, 3, 7): 8, (2, 6, 10): 11, (8, 0, 4): 5})
HOA_CAI = _by_group({(5, 9, 1): 1, (11, 3, 7): 7, (2, 6, 10): 10, (8, 0, 4): 4})
LUU_HA = [9, 10, 7, 4, 5, 6, 8, 3, 11, 2]
THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10]
LN_VAN_TINH = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3]
TRIET = {0: (8, 9), 5: (8, 9), 1: (6, 7), 6: (6, 7), 2: (4, 5), 7: (4, 5), 3: (2, 3), 8: (2, 3), 4: (0, 1), 9: (0, 1)}
TIEU_HAN_START = _by_group({(2, 6, 10): 4, (8, 0, 4): 10, (5, 9, 1): 7, (11, 3, 7): 1})

THAI_TUE_RING = ["Thái Tuế", "Thiếu Dương", "Tang Môn", "Thiếu Âm", "Quan Phù", "Tử Phù", "Tuế Phá",
                 "Long Đức", "Bạch Hổ", "Phúc Đức", "Điếu Khách", "Trực Phù"]
BAC_SI_RING = ["Bác Sĩ", "Lực Sĩ", "Thanh Long", "Tiểu Hao", "Tướng Quân", "Tấu Thư", "Phi Liêm",
               "Hỷ Thần", "Bệnh Phù", "Đại Hao", "Phục Binh", "Quan Phủ"]
TRANG_SINH_RING = ["Trường Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan", "Đế Vượng", "Suy", "Bệnh", "Tử",
                   "Mộ", "Tuyệt", "Thai", "Dưỡng"]

# Miếu hãm 14 chính tinh theo Tân Biên Phần II, mục "Đặc tính các sao"
_B = {"M": "Miếu", "V": "Vượng", "Đ": "Đắc", "B": "Bình", "H": "Hãm"}
def _bright(spec):
    out = {}
    for lvl, chis in spec.items():
        for c in chis.split():
            out[CHI.index(c)] = _B[lvl]
    return out
BRIGHT = {
    "Tử Vi": _bright({"M": "Tỵ Ngọ Dần Thân", "V": "Thìn Tuất", "Đ": "Sửu Mùi", "B": "Hợi Tý Mão Dậu"}),
    "Liêm Trinh": _bright({"M": "Thìn Tuất", "V": "Tý Ngọ Dần Thân", "Đ": "Sửu Mùi", "H": "Tỵ Hợi Mão Dậu"}),
    "Thiên Đồng": _bright({"M": "Dần Thân", "V": "Tý", "Đ": "Mão Tỵ Hợi", "H": "Ngọ Dậu Thìn Tuất Sửu Mùi"}),
    "Vũ Khúc": _bright({"M": "Thìn Tuất Sửu Mùi", "V": "Dần Thân Tý Ngọ", "Đ": "Mão Dậu", "H": "Tỵ Hợi"}),
    "Thái Dương": _bright({"M": "Tỵ Ngọ", "V": "Dần Mão Thìn", "Đ": "Sửu Mùi", "H": "Thân Dậu Tuất Hợi Tý"}),
    "Thiên Cơ": _bright({"M": "Thìn Tuất Mão Dậu", "V": "Tỵ Thân", "Đ": "Tý Ngọ Sửu Mùi", "H": "Dần Hợi"}),
    "Thiên Phủ": _bright({"M": "Dần Thân Tý Ngọ", "V": "Thìn Tuất", "Đ": "Tỵ Hợi Mùi", "B": "Mão Dậu Sửu"}),
    "Thái Âm": _bright({"M": "Dậu Tuất Hợi", "V": "Thân Tý", "Đ": "Sửu Mùi", "H": "Dần Mão Thìn Tỵ Ngọ"}),
    "Tham Lang": _bright({"M": "Sửu Mùi", "V": "Thìn Tuất", "Đ": "Dần Thân", "H": "Tỵ Hợi Tý Ngọ Mão Dậu"}),
    "Cự Môn": _bright({"M": "Mão Dậu", "V": "Tý Ngọ Dần", "Đ": "Thân Hợi", "H": "Thìn Tuất Sửu Mùi Tỵ"}),
    "Thiên Tướng": _bright({"M": "Dần Thân", "V": "Thìn Tuất Tý Ngọ", "Đ": "Sửu Mùi Tỵ Hợi", "H": "Mão Dậu"}),
    "Thiên Lương": _bright({"M": "Ngọ Thìn Tuất", "V": "Tý Mão Dần Thân", "Đ": "Sửu Mùi", "H": "Dậu Tỵ Hợi"}),
    "Thất Sát": _bright({"M": "Dần Thân Tý Ngọ", "V": "Tỵ Hợi", "Đ": "Sửu Mùi", "H": "Mão Dậu Thìn Tuất"}),
    "Phá Quân": _bright({"M": "Tý Ngọ", "V": "Sửu Mùi", "Đ": "Thìn Tuất", "H": "Mão Dậu Dần Thân Tỵ Hợi"}),
}


def m12(x):
    return x % 12


def jiazi(stem, branch):
    for k in range(60):
        if k % 10 == stem and k % 12 == branch:
            return k
    raise ValueError


def nap_am(stem, branch):
    return NAP_AM[jiazi(stem, branch) // 2]


def tu_vi_pos(cuc, day):
    x = 0
    while (day + x) % cuc:
        x += 1
    q = (day + x) // cuc
    pos = 2 + (q - 1)
    pos = pos - x if x % 2 else pos + x
    return m12(pos)


def chart_from_lunar(ly, lm, ld, hour, gender):
    """gender: 'Nam' | 'Nữ'. lm: tháng âm (tháng nhuận tính như tháng thường)."""
    ys, yb = (ly - 4) % 10, (ly - 4) % 12
    yang_year = ys % 2 == 0
    forward = (gender == "Nam") == yang_year  # dương nam, âm nữ: thuận
    d = 1 if forward else -1
    S = {}
    month_pos = m12(2 + lm - 1)
    menh = m12(month_pos - hour)
    than = m12(month_pos + hour)
    stem_dan = ((ys % 5) * 2 + 2) % 10
    menh_stem = (stem_dan + m12(menh - 2)) % 10
    cuc = CUC_NUM[nap_am(menh_stem, menh)]
    tv = tu_vi_pos(cuc, ld)
    S["Tử Vi"] = tv
    S["Thiên Cơ"] = m12(tv - 1); S["Thái Dương"] = m12(tv - 3); S["Vũ Khúc"] = m12(tv - 4)
    S["Thiên Đồng"] = m12(tv - 5); S["Liêm Trinh"] = m12(tv + 4)
    tp = m12(4 - tv)
    for i, n in enumerate(["Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát"]):
        S[n] = m12(tp + i)
    S["Phá Quân"] = m12(tp + 10)
    for i, n in enumerate(THAI_TUE_RING):
        S[n] = m12(yb + i)
    lt = LOC_TON[ys]
    S["Lộc Tồn"] = lt
    for i, n in enumerate(BAC_SI_RING):
        S[n] = m12(lt + d * i)
    ts = TRANG_SINH[cuc]
    for i, n in enumerate(TRANG_SINH_RING):
        S[n] = m12(ts + d * i)
    S["Kình Dương"] = m12(lt + 1); S["Đà La"] = m12(lt - 1)
    S["Địa Kiếp"] = m12(11 + hour); S["Địa Không"] = m12(11 - hour)
    hs, ls = HOA_LINH_START[yb]
    S["Hỏa Tinh"] = m12(hs + d * hour)
    S["Linh Tinh"] = m12(ls - d * hour)
    S["Tả Phù"] = m12(4 + lm - 1); S["Hữu Bật"] = m12(10 - (lm - 1))
    S["Văn Xương"] = m12(10 - hour); S["Văn Khúc"] = m12(4 + hour)
    S["Long Trì"] = m12(4 + yb); S["Phượng Các"] = m12(10 - yb)
    S["Thiên Khôi"], S["Thiên Việt"] = KHOI_VIET[ys]
    S["Thiên Khốc"] = m12(6 - yb); S["Thiên Hư"] = m12(6 + yb)
    S["Tam Thai"] = m12(S["Tả Phù"] + ld - 1); S["Bát Tọa"] = m12(S["Hữu Bật"] - (ld - 1))
    S["Ân Quang"] = m12(S["Văn Xương"] + ld - 2); S["Thiên Quý"] = m12(S["Văn Khúc"] - ld + 2)
    S["Thiên Đức"] = m12(9 + yb); S["Nguyệt Đức"] = m12(5 + yb)
    S["Thiên Hình"] = m12(9 + lm - 1); S["Thiên Riêu"] = m12(1 + lm - 1); S["Thiên Y"] = S["Thiên Riêu"]
    S["Hồng Loan"] = m12(3 - yb); S["Thiên Hỷ"] = m12(S["Hồng Loan"] + 6)
    S["Quốc Ấn"] = m12(lt + 8); S["Đường Phù"] = m12(lt - 7)
    S["Thiên Giải"] = m12(8 + lm - 1); S["Địa Giải"] = m12(7 + lm - 1); S["Giải Thần"] = S["Phượng Các"]
    S["Thai Phụ"] = m12(S["Văn Khúc"] + 2); S["Phong Cáo"] = m12(S["Văn Khúc"] - 2)
    S["Thiên Tài"] = m12(menh + yb); S["Thiên Thọ"] = m12(than + yb)
    S["Thiên Thương"] = m12(menh + 5); S["Thiên Sứ"] = m12(menh + 7)
    S["Thiên La"] = 4; S["Địa Võng"] = 10
    S["Cô Thần"], S["Quả Tú"] = CO_QUA[yb]
    S["Thiên Quan"] = THIEN_QUAN[ys]; S["Thiên Phúc"] = THIEN_PHUC[ys]
    S["Đào Hoa"] = DAO_HOA[yb]; S["Thiên Mã"] = THIEN_MA[yb]; S["Phá Toái"] = PHA_TOAI[yb]
    S["Kiếp Sát"] = KIEP_SAT[yb]; S["Hoa Cái"] = HOA_CAI[yb]
    S["Lưu Hà"] = LUU_HA[ys]; S["Thiên Trù"] = THIEN_TRU[ys]; S["Lưu Niên Văn Tinh"] = LN_VAN_TINH[ys]
    S["Đẩu Quân"] = m12(yb - (lm - 1) + hour)
    S["Thiên Không"] = m12(yb + 1)
    hoa = {}
    for name, star in zip(["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"], TU_HOA[ys]):
        hoa[name] = star
    tuan = (m12(yb - ys + 10), m12(yb - ys + 11))
    triet = TRIET[ys]
    palaces = {PALACES[i]: m12(menh + i) for i in range(12)}
    dai_han = {m12(menh + d * i): cuc + 10 * i for i in range(12)}
    tieu_han_start = TIEU_HAN_START[yb]
    bright = {s: BRIGHT[s][S[s]] for s in BRIGHT}
    return {
        "year": (CAN[ys], CHI[yb]), "forward": forward, "menh": menh, "than": than, "cuc": cuc,
        "ban_menh": nap_am(ys, yb), "stars": S, "tu_hoa": hoa, "tuan": tuan, "triet": triet,
        "palaces": palaces, "dai_han": dai_han, "tieu_han_start": tieu_han_start, "bright": bright,
    }


def chart(d, m, y, hour, gender):
    ly, lm, ld, leap = solar_to_lunar(d, m, y, 7)
    c = chart_from_lunar(ly, lm, ld, hour, gender)
    c["lunar"] = (ly, lm, ld, leap)
    return c


if __name__ == "__main__":
    # tự kiểm: bảng Bản mệnh trong sách
    kim = ["Giáp Tý", "Ất Sửu", "Giáp Ngọ", "Ất Mùi", "Nhâm Thân", "Quý Dậu", "Nhâm Dần", "Quý Mão", "Canh Thìn", "Tân Tỵ", "Canh Tuất", "Tân Hợi"]
    for s in kim:
        c, b = s.split()
        assert nap_am(CAN.index(c), CHI.index(b)) == "Kim", s
    # ví dụ trong sách
    c = chart_from_lunar(1959, 1, 1, 0, "Nam")  # Kỷ Hợi: Lộc Tồn Ngọ, Thiên Trù Thân
    assert c["stars"]["Lộc Tồn"] == 6 and c["stars"]["Thiên Trù"] == 8
    c = chart_from_lunar(1955, 1, 1, 0, "Nam")  # Ất Mùi: Khôi Tý, Việt Thân
    assert (c["stars"]["Thiên Khôi"], c["stars"]["Thiên Việt"]) == (0, 8)
    c = chart_from_lunar(1986, 1, 1, 0, "Nam")  # Bính Dần: Tuần Tuất Hợi
    assert c["tuan"] == (10, 11)
    c = chart_from_lunar(1936, 1, 1, 0, "Nam")  # Bính Tý: Thiên Quan Tỵ, Thiên Phúc Tý
    assert (c["stars"]["Thiên Quan"], c["stars"]["Thiên Phúc"]) == (5, 0)
    c = chart_from_lunar(1937, 1, 1, 0, "Nam")  # Đinh Sửu... Lưu Hà Đinh: Thìn
    assert c["stars"]["Lưu Hà"] == 4
    c = chart_from_lunar(1966, 1, 1, 0, "Nam")  # Bính Ngọ: LN Văn tinh Thân
    assert c["stars"]["Lưu Niên Văn Tinh"] == 8
    c = chart_from_lunar(1986, 1, 1, 0, "Nam")  # Dần dương nam: Hỏa khởi Sửu thuận (giờ Tý: Sửu), Linh khởi Mão nghịch
    assert c["stars"]["Hỏa Tinh"] == 1 and c["stars"]["Linh Tinh"] == 3
    print("Tự kiểm theo ví dụ trong sách: đạt")
    print(solar_to_lunar(19, 9, 1990), solar_to_lunar(6, 2, 2027), solar_to_lunar(2, 2, 2030))
