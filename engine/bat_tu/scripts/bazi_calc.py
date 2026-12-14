#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""bazi_calc.py: lập Phiếu lá số Bát Tự cho skill luận Bát Tự R11.

Python 3 thuần (chỉ thư viện chuẩn). Tính toàn bộ phần lịch pháp để mô hình
không phải tự suy: tiết khí, Tứ Trụ, tàng can, Thập Thần, Trường Sinh hai hệ,
quan hệ can chi, Không Vong, Dịch Mã, khởi vận, Đại Vận, Lưu Niên, âm lịch
Việt Nam, múi giờ Việt Nam lịch sử.

Cách dùng:
  python3 bazi_calc.py --ngay 1994-08-12 --gio 07:20 --gioi nu --nam-xem 2026
  python3 bazi_calc.py --ngay 1994-07-06 --gio 07:20 --gioi nu --am-lich
  python3 bazi_calc.py --tu-kiem

Dữ liệu VSOP87D: Bretagnon & Francou (1988), rút gọn các số hạng nhỏ.
"""
VERSION = 'R11-calc 1.5'
HOP_DONG = '1.0'


# ===========================================================================
# 1. TÊN GỌI VÀ BẢNG GỐC
# ===========================================================================
import math, sys, json, argparse, os, csv, hashlib
try:  # Windows: in tiếng Việt không lỗi
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass
from datetime import datetime, date, timedelta

# Hệ số VSOP87D (đơn vị 1e-8 rad / 1e-8 AU)
VSOP_L=[
 [(175347045.673,0.0,0.0),(3341656.456,4.66925680417,6283.0758499914),(34894.275,4.62610241759,12566.1516999828),(3417.571,2.82886579606,3.523118349),(3497.056,2.74411800971,5753.3848848968),(3135.896,3.62767041758,77713.7714681205),(2676.218,4.41808351397,7860.4193924392),(2342.687,6.13516237631,3930.2096962196),(1273.166,2.03709655772,529.6909650946),(1324.292,0.74246356352,11506.7697697936),(901.855,2.04505443513,26.2983197998),(1199.167,1.10962944315,1577.3435424478),(857.223,3.50849156957,398.1490034082),(779.786,1.17882652114,5223.6939198022),(990.25,5.23268129594,5884.9268465832),(753.141,2.53339053818,5507.5532386674),(505.264,4.58292563052,18849.2275499742),(492.379,4.20506639861,775.522611324),(356.655,2.91954116867,0.0673103028),(284.125,1.89869034186,796.2980068164),(242.81,0.34481140906,5486.777843175),(317.087,5.84901952218,11790.6290886588),(271.039,0.31488607649,10977.078804699),(206.16,4.80646606059,2544.3144198834),(205.385,1.86947813692,5573.1428014331),(202.261,2.45767795458,6069.7767545534),(126.184,1.0830263021,20.7753954924),(155.516,0.83306073807,213.299095438),(115.132,0.64544911683,0.9803210682),(102.851,0.63599846727,4694.0029547076),(101.724,4.26679821365,7.1135470008),(99.206,6.20992940258,2146.1654164752),(132.212,3.41118275555,2942.4634232916),(97.607,0.6810127227,155.4203994342),(85.128,1.29870743025,6275.9623029906),(74.651,1.75508916159,5088.6288397668),(101.895,0.97569221824,15720.8387848784),(84.711,3.67080093025,71430.69561812909),(73.547,4.67926565481,801.8209311238),(73.874,3.50319443167,3154.6870848956),(78.756,3.03698313141,12036.4607348882),(79.637,1.807913307,17260.1546546904),(85.803,5.98322631256,161000.6857376741),(56.963,2.78430398043,6286.5989683404),(61.148,1.81839811024,7084.8967811152),(69.627,0.83297596966,9437.762934887),(56.116,4.38694880779,14143.4952424306),(62.449,3.97763880587,8827.3902698748),(51.145,0.28306864501,5856.4776591154),(55.577,3.47006009062,6279.5527316424),(41.036,5.36817351402,8429.2412664666),(51.605,1.33282746983,1748.016413067),(51.992,0.18914945834,12139.5535091068),(49.0,0.48735065033,1194.4470102246),(39.2,6.16832995016,10447.3878396044),(35.566,1.77597314691,6812.766815086),(36.77,6.04133859347,10213.285546211),(36.596,2.56955238628,1059.3819301892),(33.291,0.59309499459,17789.845619785),(35.954,1.70876111898,2352.8661537718),(40.938,2.39850881707,19651.048481098),(30.047,2.73975123935,1349.8674096588),(30.412,0.44294464135,83996.84731811189),(23.663,0.48473567763,8031.0922630584),(23.574,2.06527720049,3340.6124266998),(21.089,4.14825464101,951.7184062506),(24.738,0.21484762138,3.5904286518),(25.352,3.16470953405,4690.4798363586),(22.82,5.22197888032,4705.7323075436),(21.419,1.42563735525,16730.4636895958),(21.891,5.55594302562,553.5694028424),(17.481,4.56052900359,135.0650800354),(19.925,5.22208471269,12168.0026965746),(19.86,5.77470167653,6309.3741697912),(20.3,0.37133792946,283.8593188652),(14.421,4.19315332546,242.728603974),(16.225,5.98837722564,11769.8536931664),(15.077,4.19567181073,6256.7775301916),(19.124,3.82219996949,23581.2581773176),(18.888,5.38626880969,149854.4001348079),(14.346,3.72355084422,38.0276726358),(17.898,2.21490735647,13367.9726311066),(12.054,2.62229588349,955.5997416086),(11.287,0.17739328092,4164.311989613),(13.971,4.40138139996,6681.2248533996),(13.621,1.88934471407,7632.9432596502),(12.503,1.13052412208,5.5229243074),(10.498,5.35909518669,1592.5960136328),(9.803,0.99947478995,11371.7046897582),(9.22,4.57138609781,4292.3308329504),(10.327,6.19982566125,6438.4962494256),(12.003,1.003514567,632.7837393132),(10.827,0.32734520222,103.0927742186),(8.356,4.53902685948,25132.3033999656),(10.005,6.0291496328,5746.271337896),(8.409,3.29946744189,7234.794256242),(8.006,5.82145271907,28.4491874678),(10.523,0.93871805506,11926.2544136688),(7.686,3.12142363172,7238.6755916),(9.378,2.62414241032,5760.4984318976),(8.127,6.11228001785,4732.0306273434),(9.232,0.48343968736,522.5774180938),(9.802,5.24413991147,27511.4678735372),(7.871,0.99590177926,5643.1785636774),(8.123,6.2705301365,426.598190876),(9.048,5.33686335897,6386.16862421),(8.62,4.16538210888,7058.5984613154),(6.297,4.71724819317,6836.6452528338),(7.575,3.97382858911,11499.6562227928),(7.756,2.95729056763,23013.5395395872),(7.314,0.60652505806,11513.8833167944),(5.955,2.87641047971,6283.14316029419),(6.534,5.79072926033,18073.7049386502),(7.188,3.99831508699,74.7815985673),(7.346,4.38582365437,316.3918696566),(5.413,5.39199024641,419.4846438752),(5.127,2.36062848786,10973.55568635),(7.056,0.32258441903,263.0839233728),(6.625,3.66475158672,17298.1823273262),(6.762,5.91132535899,90955.5516944961),(5.547,2.45152597661,12352.8526045448),(5.958,3.32051344676,6283.0085396886),(6.153,1.45823331144,233141.3144043615),(6.123,1.07494905258,19804.8272915828),(5.188,4.06503864016,6208.2942514241),(5.307,0.38217636096,31441.6775697568)],
 [(628331966747.491,0.0,0.0),(206058.863,2.67823455584,6283.0758499914),(4303.43,2.63512650414,12566.1516999828),(425.264,1.59046980729,3.523118349),(108.977,2.96618001993,1577.3435424478),(93.478,2.59212835365,18849.2275499742),(119.261,5.79557487799,26.2983197998),(72.122,1.13846158196,529.6909650946),(67.768,1.87472304791,398.1490034082),(67.327,4.40918235168,5507.5532386674),(59.027,2.8879703846,5223.6939198022),(55.976,2.17471680261,155.4203994342),(45.407,0.39803079805,796.2980068164),(36.369,0.46624739835,775.522611324),(28.958,2.64707383882,7.1135470008),(19.097,1.84628332577,5486.777843175),(20.844,5.34138275149,0.9803210682),(18.508,4.96855124577,213.299095438),(16.233,0.03216483047,2544.3144198834),(17.293,2.99116864949,6275.9623029906),(15.832,1.43049285325,2146.1654164752),(14.615,1.20532366323,10977.078804699),(11.877,3.25804815607,5088.6288397668),(11.514,2.07502418155,4694.0029547076),(9.721,4.23925472239,1349.8674096588),(9.969,1.30262991097,6286.5989683404),(9.452,2.69957062864,242.728603974),(12.461,2.83432285512,1748.016413067),(11.808,5.2737979048,1194.4470102246),(8.577,5.64475868067,951.7184062506),(10.641,0.76614199202,553.5694028424),(7.576,5.30062664886,2352.8661537718),(5.834,1.76649917904,1059.3819301892),(6.385,2.65033984967,9437.762934887),(5.223,5.66135767624,71430.69561812909),(5.305,0.90857521574,3154.6870848956),(6.101,4.66632584188,4690.4798363586),(5.041,1.42490103709,6438.4962494256),(5.198,1.85353197345,801.8209311238)],
 [(52918.87,0.0,0.0),(8719.837,1.07209665242,6283.0758499914),(309.125,0.86728818832,12566.1516999828),(27.339,0.05297871691,3.523118349),(16.334,5.18826691036,26.2983197998),(15.752,3.6845788943,155.4203994342),(9.541,0.75742297675,18849.2275499742),(8.937,2.05705419118,77713.7714681205),(6.952,0.8267330541,775.522611324),(5.064,4.66284525271,1577.3435424478)],
 [(289.226,5.84384198723,6283.0758499914),(34.955,0.0,0.0),(16.819,5.48766912348,12566.1516999828)],
 [(114.084,3.14159265359,0.0),(7.717,4.13446589358,6283.0758499914)],
 [],]
VSOP_R=[
 [(100013988.799,0.0,0.0),(1670699.626,3.09846350771,6283.0758499914),(13956.023,3.0552460962,12566.1516999828),(3083.72,5.19846674381,77713.7714681205),(1628.461,1.17387749012,5753.3848848968),(1575.568,2.84685245825,7860.4193924392),(924.799,5.45292234084,11506.7697697936),(542.444,4.56409149777,3930.2096962196),(472.11,3.66100022149,5884.9268465832),(328.78,5.89983646482,5223.6939198022),(345.983,0.96368617687,5507.5532386674),(306.784,0.29867139512,5573.1428014331),(174.844,3.01193636534,18849.2275499742),(243.189,4.27349536153,11790.6290886588),(211.829,5.84714540314,1577.3435424478),(185.752,5.02194447178,10977.078804699),(109.835,5.05510636285,5486.777843175),(98.316,0.88681311277,6069.7767545534),(86.499,5.68959778254,15720.8387848784),(85.825,1.27083733351,161000.6857376741),(62.916,0.92177108832,529.6909650946),(57.056,2.01374292014,83996.84731811189),(64.903,0.27250613787,17260.1546546904),(55.736,5.24159798933,71430.69561812909)],
 [(103018.608,1.10748969588,6283.0758499914),(1721.238,1.06442301418,12566.1516999828),(702.215,3.14159265359,0.0)],
 [(4359.385,5.78455133738,6283.0758499914),(123.633,5.57934722157,12566.1516999828)],
 [(144.595,4.27319435148,6283.0758499914)],
 [],
 [],]

CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']
HANH_CAN = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]
HANH_CHI = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]
# Tàng can: bản khí, trung khí, dư khí (khớp rules/nen/TANG_CAN_12_CHI.csv)
TANG_CAN = {0: [9], 1: [5, 9, 7], 2: [0, 2, 4], 3: [1], 4: [4, 1, 9], 5: [2, 4, 6],
            6: [3, 5], 7: [5, 3, 1], 8: [6, 8, 4], 9: [7], 10: [4, 7, 3], 11: [8, 0]}
TIET_LENH = ['Lập Xuân', 'Kinh Trập', 'Thanh Minh', 'Lập Hạ', 'Mang Chủng', 'Tiểu Thử',
             'Lập Thu', 'Bạch Lộ', 'Hàn Lộ', 'Lập Đông', 'Đại Tuyết', 'Tiểu Hàn']
TRUONG_SINH = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy',
               'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng']
KHO = {4: 'Thủy khố', 10: 'Hỏa khố', 1: 'Kim khố', 7: 'Mộc khố'}


def can_chi(i60):
    return CAN[i60 % 10] + ' ' + CHI[i60 % 12]


def idx60(stem, branch):
    for i in range(60):
        if i % 10 == stem and i % 12 == branch:
            return i
    raise ValueError('cặp can chi không hợp lệ')


def thap_than(day_stem, other):
    ed, eo = HANH_CAN[day_stem], HANH_CAN[other]
    same = (day_stem % 2) == (other % 2)
    if eo == ed:
        return 'Tỷ Kiên' if same else 'Kiếp Tài'
    if (eo + 1) % 5 == ed:
        return 'Thiên Ấn' if same else 'Chính Ấn'
    if (ed + 1) % 5 == eo:
        return 'Thực Thần' if same else 'Thương Quan'
    if (ed + 2) % 5 == eo:
        return 'Thiên Tài' if same else 'Chính Tài'
    return 'Thất Sát' if same else 'Chính Quan'


def truong_sinh_he1(stem, branch):
    """Hệ dương thuận âm nghịch (rules/nen/TRUONG_SINH_10_CAN.csv)."""
    start = {0: 11, 2: 2, 4: 2, 6: 5, 8: 8, 1: 6, 3: 9, 5: 9, 7: 0, 9: 3}[stem]
    k = (branch - start) % 12 if stem % 2 == 0 else (start - branch) % 12
    return TRUONG_SINH[k]


def truong_sinh_he2(stem, branch, tho_theo='Hỏa'):
    """Hệ ngũ hành đồng hành: can âm dùng chung vòng với can dương cùng hành.
    Thổ mặc định theo Hỏa (sinh ở Dần); dị bản theo Thủy (sinh ở Thân)."""
    e = HANH_CAN[stem]
    start = {0: 11, 1: 2, 3: 5, 4: 8}.get(e)
    if e == 2:
        start = 2 if tho_theo == 'Hỏa' else 8
    return TRUONG_SINH[(branch - start) % 12]


# ===========================================================================
# 2. THIÊN VĂN: KINH ĐỘ BIỂU KIẾN MẶT TRỜI, TIẾT KHÍ, SÓC
# ===========================================================================
def jd_from_dt(y, m, d, hour=0.0):
    if m <= 2:
        y -= 1
        m += 12
    a = y // 100
    b = 2 - a + a // 4
    return math.floor(365.25 * (y + 4716)) + math.floor(30.6001 * (m + 1)) + d + hour / 24.0 + b - 1524.5


def dt_from_jd(jd):
    z = math.floor(jd + 0.5)
    f = jd + 0.5 - z
    alpha = math.floor((z - 1867216.25) / 36524.25)
    a = z + 1 + alpha - alpha // 4
    b = a + 1524
    c = math.floor((b - 122.1) / 365.25)
    d = math.floor(365.25 * c)
    e = math.floor((b - d) / 30.6001)
    day = b - d - math.floor(30.6001 * e)
    month = e - 1 if e < 14 else e - 13
    year = c - 4716 if month > 2 else c - 4715
    secs = round(f * 86400)
    return datetime(year, month, day) + timedelta(seconds=secs)


def delta_t(y):
    """ΔT = TT - UT (giây), đa thức Espenak & Meeus (NASA, 2006)."""
    if y < 1860:
        u = (y - 1820) / 100
        return -20 + 32 * u * u
    if y < 1900:
        t = y - 1860
        return 7.62 + 0.5737 * t - 0.251754 * t**2 + 0.01680668 * t**3 - 0.0004473624 * t**4 + t**5 / 233174
    if y < 1920:
        t = y - 1900
        return -2.79 + 1.494119 * t - 0.0598939 * t**2 + 0.0061966 * t**3 - 0.000197 * t**4
    if y < 1941:
        t = y - 1920
        return 21.20 + 0.84493 * t - 0.076100 * t**2 + 0.0020936 * t**3
    if y < 1961:
        t = y - 1950
        return 29.07 + 0.407 * t - t**2 / 233 + t**3 / 2547
    if y < 1986:
        t = y - 1975
        return 45.45 + 1.067 * t - t**2 / 260 - t**3 / 718
    if y < 2005:
        t = y - 2000
        return 63.86 + 0.3345 * t - 0.060374 * t**2 + 0.0017275 * t**3 + 0.000651814 * t**4 + 0.00002373599 * t**5
    if y < 2050:
        t = y - 2000
        return 62.92 + 0.32217 * t + 0.005589 * t**2
    if y < 2150:
        return -20 + 32 * ((y - 1820) / 100) ** 2 - 0.5628 * (2150 - y)
    u = (y - 1820) / 100
    return -20 + 32 * u * u


def _series(tab, tau):
    total = 0.0
    for k, terms in enumerate(tab):
        s = 0.0
        for a, b, c in terms:
            s += a * math.cos(b + c * tau)
        total += s * tau ** k
    return total / 1e8


def sun_longitude(jde):
    """Kinh độ biểu kiến của Mặt Trời (độ), tính theo VSOP87D rút gọn,
    hiệu chỉnh FK5, chương động và quang sai. Sai số cỡ 1 giây góc."""
    tau = (jde - 2451545.0) / 365250.0
    T = tau * 10
    L = _series(VSOP_L, tau)
    R = _series(VSOP_R, tau)
    theta = math.degrees(L) + 180.0 - 0.09033 / 3600
    om = math.radians(125.04452 - 1934.136261 * T)
    ls = math.radians(280.4665 + 36000.7698 * T)
    lm = math.radians(218.3165 + 481267.8813 * T)
    dpsi = -17.20 * math.sin(om) - 1.32 * math.sin(2 * ls) - 0.23 * math.sin(2 * lm) + 0.21 * math.sin(2 * om)
    lam = theta + dpsi / 3600 - 20.4898 / (3600 * R)
    return lam % 360.0


def jd_ut_to_tt(jd):
    y = dt_from_jd(jd).year + 0.5
    return jd + delta_t(y) / 86400.0


def jd_tt_to_ut(jde):
    y = dt_from_jd(jde).year + 0.5
    return jde - delta_t(y) / 86400.0


def solar_term_ut(target, jd_guess_ut):
    """Thời điểm (JD UT) Mặt Trời đạt kinh độ target, tìm quanh jd_guess_ut."""
    jde = jd_ut_to_tt(jd_guess_ut)
    for _ in range(50):
        d = ((target - sun_longitude(jde) + 180.0) % 360.0) - 180.0
        jde += d * 365.2422 / 360.0
        if abs(d) < 1e-8:
            break
    return jd_tt_to_ut(jde)


def new_moon_ut(k):
    """Thời điểm sóc thứ k (k=0 quanh 06/01/2000), JD UT. Meeus, chương 49."""
    t = k / 1236.85
    jde = 2451550.09766 + 29.530588861 * k + (0.00015437 + (-0.00000015 + 0.00000000073 * t) * t) * t * t
    E = 1.0 + (-0.002516 - 0.0000074 * t) * t
    r = math.radians
    M = r(2.5534 + 29.1053567 * k + (-0.0000014 - 0.00000011 * t) * t * t)
    Mp = r(201.5643 + 385.81693528 * k + (0.0107582 + (0.00001238 - 0.000000058 * t) * t) * t * t)
    F = r(160.7108 + 390.67050284 * k + (-0.0016118 + (-0.00000227 + 0.000000011 * t) * t) * t * t)
    Om = r(124.7746 - 1.56375588 * k + (0.0020672 + 0.00000215 * t) * t * t)
    s = math.sin
    corr = (-0.4072 * s(Mp) + 0.17241 * E * s(M) + 0.01608 * s(2 * Mp) + 0.01039 * s(2 * F)
            + 0.00739 * E * s(Mp - M) - 0.00514 * E * s(Mp + M) + 0.00208 * E * E * s(2 * M)
            - 0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F) + 0.00056 * E * s(2 * Mp + M)
            - 0.00042 * s(3 * Mp) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F)
            - 0.00024 * E * s(2 * Mp - M) - 0.00017 * s(Om) - 0.00007 * s(Mp + 2 * M)
            + 0.00004 * s(2 * (Mp - F)) + 0.00004 * s(3 * M) + 0.00003 * s(Mp + M - 2 * F)
            + 0.00003 * s(2 * (Mp + F)) - 0.00003 * s(Mp + M + 2 * F) + 0.00003 * s(Mp - M + 2 * F)
            - 0.00002 * s(Mp - M - 2 * F) - 0.00002 * s(3 * Mp + M) + 0.00002 * s(4 * Mp))
    a = [299.77 + 0.107408 * k - 0.009173 * t * t, 251.88 + 0.016321 * k, 251.83 + 26.651886 * k,
         349.42 + 36.412478 * k, 84.66 + 18.206239 * k, 141.74 + 53.303771 * k, 207.14 + 2.453732 * k,
         154.84 + 7.30686 * k, 34.52 + 27.261239 * k, 207.19 + 0.121824 * k, 291.34 + 1.844379 * k,
         161.72 + 24.198154 * k, 239.56 + 25.513099 * k, 331.55 + 3.592518 * k]
    w = [0.000325, 0.000165, 0.000164, 0.000126, 0.000110, 0.000062, 0.000060, 0.000056,
         0.000047, 0.000042, 0.000040, 0.000037, 0.000035, 0.000023]
    corr2 = sum(wi * s(r(ai)) for wi, ai in zip(w, a))
    return jd_tt_to_ut(jde + corr + corr2)


# ===========================================================================
# 3. ÂM LỊCH VIỆT NAM (thuật toán Hồ Ngọc Đức, thay hàm thiên văn chính xác hơn)
# ===========================================================================
def lunar_tz(year):
    """Lịch Việt Nam tính theo UTC+7 từ năm 1968 (quyết định đổi lịch có hiệu lực
    08/08/1967); trước đó lịch Việt Nam dùng chung UTC+8 với lịch Trung Quốc.
    Miền Nam 1968-1975 vẫn in lịch theo UTC+8: dùng --lich-am-tz 8 nếu cần."""
    if LUNAR_TZ_OVERRIDE is not None:
        return LUNAR_TZ_OVERRIDE
    return 7.0 if year >= 1968 else 8.0


LUNAR_TZ_OVERRIDE = None


def _jdn(d):  # số ngày Julius (nguyên) của ngày dương lịch d
    return d.toordinal() + 1721425


def _date_from_jdn(n):
    return date.fromordinal(n - 1721425)


def _new_moon_day(k, tz):
    # k đếm từ sóc 01/01/1900 (Hồ Ngọc Đức); Meeus đếm từ sóc 06/01/2000: lệch 1237 kỳ
    return math.floor(new_moon_ut(k - 1237) + 0.5 + tz / 24.0)


def _sun_seg(jdn, tz):
    """Chỉ số cung 30 độ (0..11) của Mặt Trời lúc 00:00 giờ địa phương ngày jdn."""
    return int(sun_longitude(jd_ut_to_tt(jdn - 0.5 - tz / 24.0)) // 30)


def _month11(yy, tz):
    off = _jdn(date(yy, 12, 31)) - 2415021
    k = math.floor(off / 29.530588853)
    nm = _new_moon_day(k, tz)
    if _sun_seg(nm, tz) >= 9:
        nm = _new_moon_day(k - 1, tz)
    return nm


def _leap_offset(a11, tz):
    k = math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5)
    i = 1
    arc = _sun_seg(_new_moon_day(k + i, tz), tz)
    while True:
        last = arc
        i += 1
        arc = _sun_seg(_new_moon_day(k + i, tz), tz)
        if arc == last or i >= 14:
            break
    return i - 1


def solar_to_lunar(d):
    """Trả về (ngày, tháng, năm, nhuận) âm lịch Việt Nam. Lịch Việt Nam đổi sang
    UTC+7 từ tháng 11 âm lịch năm Đinh Mùi 1967 (khác lịch Trung Quốc từ Tết 1968)."""
    if LUNAR_TZ_OVERRIDE is not None:
        return _solar_to_lunar(d, LUNAR_TZ_OVERRIDE)
    r = _solar_to_lunar(d, 8.0)
    if r[2] >= 1968 or (r[2] == 1967 and r[1] >= 11 and not r[3]):
        r = _solar_to_lunar(d, 7.0)
    return r


def _solar_to_lunar(d, tz):
    dn = _jdn(d)
    k = math.floor((dn - 2415021.076998695) / 29.530588853)
    ms = _new_moon_day(k + 1, tz)
    if ms > dn:
        ms = _new_moon_day(k, tz)
    a11 = _month11(d.year, tz)
    b11 = a11
    if a11 >= ms:
        ly = d.year
        a11 = _month11(d.year - 1, tz)
    else:
        ly = d.year + 1
        b11 = _month11(d.year + 1, tz)
    lday = dn - ms + 1
    diff = math.floor((ms - a11) / 29)
    leap = False
    lmonth = diff + 11
    if b11 - a11 > 365:
        lo = _leap_offset(a11, tz)
        if diff >= lo:
            lmonth = diff + 10
            if diff == lo:
                leap = True
    if lmonth > 12:
        lmonth -= 12
    if lmonth >= 11 and diff < 4:
        ly -= 1
    return lday, lmonth, ly, leap


def lunar_to_solar(lday, lmonth, lyear, leap=False):
    tz = lunar_tz(lyear if lmonth < 11 else lyear + 1)
    if lmonth < 11:
        a11 = _month11(lyear - 1, tz)
        b11 = _month11(lyear, tz)
    else:
        a11 = _month11(lyear, tz)
        b11 = _month11(lyear + 1, tz)
    k = math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853)
    off = lmonth - 11
    if off < 0:
        off += 12
    if b11 - a11 > 365:
        lo = _leap_offset(a11, tz)
        lm = lo - 2
        if lm < 0:
            lm += 12
        if leap and lmonth != lm:
            raise ValueError('Năm âm lịch %d không có tháng %d nhuận' % (lyear, lmonth))
        if leap or off >= lo:
            off += 1
    elif leap:
        raise ValueError('Năm âm lịch %d không có tháng nhuận' % lyear)
    ms = _new_moon_day(k + off, tz)
    return _date_from_jdn(ms + lday - 1)


# ===========================================================================
# 4. MÚI GIỜ VIỆT NAM LỊCH SỬ (khớp calendar/VN_HISTORICAL_TIMEZONE.csv)
# ===========================================================================
_TZ_ALL = [  # (bắt đầu giờ địa phương, kết thúc, offset giờ)
    (datetime(1906, 7, 1), datetime(1911, 5, 1), 7 + 6.5 / 60),
    (datetime(1911, 5, 1), datetime(1942, 12, 31, 23), 7.0),
    (datetime(1942, 12, 31, 23), datetime(1945, 3, 14, 23), 8.0),
    (datetime(1945, 3, 14, 23), datetime(1945, 9, 2), 9.0),
    (datetime(1945, 9, 2), datetime(1947, 4, 1), 7.0),
]


def vn_offset(local, mien=None):
    """Trả về (offset_giờ, ghi_chú, chắc_chắn)."""
    if local < datetime(1906, 7, 1):
        return None, 'Trước 07/1906 dùng giờ địa phương theo kinh độ; cần nhập --tz.', False
    for a, b, off in _TZ_ALL:
        if a <= local < b:
            return off, 'giờ chuẩn Đông Dương thời kỳ này là UTC%+.4g' % off, True
    if local >= datetime(1975, 6, 13):
        return 7.0, 'giờ dân sự Việt Nam', True
    # 1947-04-01 .. 1975-06-13: phụ thuộc miền
    if mien == 'bac':
        if local < datetime(1954, 10, 1):
            return 8.0, 'miền Bắc 1947-1954, vùng Pháp kiểm soát dùng UTC+8, vùng kháng chiến có thể khác', False
        return 7.0, 'miền Bắc 10/1954-06/1975 (mốc đầu chỉ biết là tháng 10/1954)', local >= datetime(1954, 11, 1)
    if mien == 'nam':
        if local < datetime(1955, 7, 1, 1):
            return 8.0, 'miền Nam 1947-1955', True
        if local < datetime(1959, 12, 31, 23):
            return 7.0, 'miền Nam 07/1955-12/1959', True
        return 8.0, 'miền Nam 1960-06/1975; lịch âm miền Nam thời này in theo UTC+8, dùng --lich-am-tz 8 nếu cần ngày âm đúng lịch miền Nam', True
    return None, 'Giai đoạn 1947-1975 múi giờ khác nhau giữa hai miền; cần --mien bac hoặc --mien nam.', False


# ===========================================================================
# 5. QUAN HỆ CAN CHI (chỉ liệt kê dữ kiện, không kết luận hóa hay cát hung)
# ===========================================================================
CAN_HOP = {frozenset((0, 5)): 'Thổ', frozenset((1, 6)): 'Kim', frozenset((2, 7)): 'Thủy',
           frozenset((3, 8)): 'Mộc', frozenset((4, 9)): 'Hỏa'}
CAN_XUNG = [frozenset(p) for p in ((0, 6), (1, 7), (2, 8), (3, 9))]
LUC_HOP = {frozenset((0, 1)): 'Thổ', frozenset((2, 11)): 'Mộc', frozenset((3, 10)): 'Hỏa',
           frozenset((4, 9)): 'Kim', frozenset((5, 8)): 'Thủy', frozenset((6, 7)): 'Hỏa/Thổ'}
LUC_HAI = [frozenset(p) for p in ((0, 7), (1, 6), (2, 5), (3, 4), (8, 11), (9, 10))]
PHA = [frozenset(p) for p in ((0, 9), (6, 3), (8, 5), (2, 11), (4, 1), (10, 7))]
TAM_HOP = [((8, 0, 4), 'Thủy'), ((11, 3, 7), 'Mộc'), ((2, 6, 10), 'Hỏa'), ((5, 9, 1), 'Kim')]
TAM_HOI = [((2, 3, 4), 'Mộc'), ((5, 6, 7), 'Hỏa'), ((8, 9, 10), 'Kim'), ((11, 0, 1), 'Thủy')]
HINH_BA = [((2, 5, 8), 'vô ân'), ((1, 10, 7), 'trì thế')]
TU_HINH = {4, 6, 9, 11}


def pair_relations(a, b):
    """a, b: (nhãn, can, chi). Trả về danh sách chuỗi quan hệ giữa hai trụ."""
    out = []
    (la, sa, ba), (lb, sb, bb) = a, b
    if sa is not None and sb is not None:
        if frozenset((sa, sb)) in CAN_HOP:
            out.append('%s hợp %s (ngũ hợp, hướng %s; hóa hay không phải xét điều kiện)' % (CAN[sa], CAN[sb], CAN_HOP[frozenset((sa, sb))]))
        if frozenset((sa, sb)) in CAN_XUNG:
            out.append('%s xung %s (thiên can tương xung)' % (CAN[sa], CAN[sb]))
    if ba == bb:
        if ba in TU_HINH:
            out.append('%s tự hình %s' % (CHI[ba], CHI[bb]))
        if sa is not None and sa == sb:
            out.append('phục ngâm (trùng nguyên trụ %s)' % can_chi(idx60(sa, ba)))
        return out
    pb = frozenset((ba, bb))
    if pb in LUC_HOP:
        out.append('%s hợp %s (lục hợp, hướng %s)' % (CHI[ba], CHI[bb], LUC_HOP[pb]))
    if (ba - bb) % 12 == 6:
        x = '%s xung %s (lục xung)' % (CHI[ba], CHI[bb])
        kho = [KHO[c] for c in (ba, bb) if c in KHO]
        if kho:
            x += '; tác động vào %s, cần xét điều kiện mở khố' % ' và '.join(kho)
        out.append(x)
        if sa is not None and sb is not None:
            pair_can = frozenset((sa, sb))
            if pair_can in CAN_HOP:
                out.append('thiên hợp địa xung (%s hợp %s, %s xung %s)' % (CAN[sa], CAN[sb], CHI[ba], CHI[bb]))
            elif (pair_can in CAN_XUNG or
                  (HANH_CAN[sa] + 2) % 5 == HANH_CAN[sb] or (HANH_CAN[sb] + 2) % 5 == HANH_CAN[sa]):
                out.append('phản ngâm (thiên khắc địa xung)')
    if pb in LUC_HAI:
        out.append('%s hại %s (lục hại)' % (CHI[ba], CHI[bb]))
    if pb in PHA:
        out.append('%s phá %s' % (CHI[ba], CHI[bb]))
    if pb == frozenset((0, 3)):
        out.append('Tý Mão tương hình (vô lễ)')
    for grp, ten in HINH_BA:
        if ba in grp and bb in grp:
            out.append('%s hình %s (thuộc tam hình %s)' % (CHI[ba], CHI[bb], ten))
    for grp, h in TAM_HOP:
        if ba in grp and bb in grp:
            mid = grp[1]
            if mid in (ba, bb):
                out.append('%s %s bán tam hợp (cục %s)' % (CHI[ba], CHI[bb], h))
            else:
                out.append('%s %s củng hợp thiếu %s (cục %s)' % (CHI[ba], CHI[bb], CHI[mid], h))
    return out


def group_relations(items):
    """Tam hợp, tam hội, tam hình đủ ba chữ trong tập trụ items."""
    branches = {}
    for lab, s, b in items:
        branches.setdefault(b, []).append(lab)
    out = []
    for grp, h in TAM_HOP:
        if all(g in branches for g in grp):
            out.append('Tam hợp %s cục: %s' % (h, ', '.join('%s (%s)' % (CHI[g], '/'.join(branches[g])) for g in grp)))
    for grp, h in TAM_HOI:
        if all(g in branches for g in grp):
            out.append('Tam hội %s phương: %s' % (h, ', '.join('%s (%s)' % (CHI[g], '/'.join(branches[g])) for g in grp)))
    for grp, ten in HINH_BA:
        if all(g in branches for g in grp):
            out.append('Đủ tam hình %s: %s' % (ten, ', '.join('%s (%s)' % (CHI[g], '/'.join(branches[g])) for g in grp)))
    return out


def khong_vong(i60):
    start = i60 - i60 % 10
    b0 = start % 12
    return [(b0 + 10) % 12, (b0 + 11) % 12], can_chi(start)


def dich_ma(branch):
    for grp, ma in (((8, 0, 4), 2), ((2, 6, 10), 8), ((5, 9, 1), 11), ((11, 3, 7), 5)):
        if branch in grp:
            return ma


# ===========================================================================
# 6. LẬP LÁ SỐ
# ===========================================================================
MUA = {2: 'đầu xuân', 3: 'giữa xuân', 4: 'cuối xuân', 5: 'đầu hạ', 6: 'giữa hạ', 7: 'cuối hạ',
       8: 'đầu thu', 9: 'giữa thu', 10: 'cuối thu', 11: 'đầu đông', 0: 'giữa đông', 1: 'cuối đông'}


def day_index(d):
    return ((d - date(1900, 1, 1)).days + 10) % 60


def add_ymd(d, y, m, dd):
    mm = d.month - 1 + m
    yy = d.year + y + mm // 12
    mm = mm % 12 + 1
    day = min(d.day, [31, 29 if (yy % 4 == 0 and (yy % 100 != 0 or yy % 400 == 0)) else 28,
                      31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm - 1])
    return datetime(yy, mm, day, d.hour, d.minute) + timedelta(days=dd)


def lap_xuan_ut(year):
    return solar_term_ut(315.0, jd_from_dt(year, 2, 4, 0))


def fmt_local(jd_ut, tz):
    return (dt_from_jd(jd_ut) + timedelta(hours=tz)).strftime('%d/%m/%Y %H:%M')


def pillar_info(label, stem, branch, day_stem):
    hidden = [(CAN[h], thap_than(day_stem, h), ['bản khí', 'trung khí', 'dư khí'][i])
              for i, h in enumerate(TANG_CAN[branch])]
    return {
        'tru': label, 'can_chi': CAN[stem] + ' ' + CHI[branch], 'can': CAN[stem], 'chi': CHI[branch],
        'hanh_can': HANH[HANH_CAN[stem]], 'hanh_chi': HANH[HANH_CHI[branch]],
        'thap_than_can': ('Nhật chủ' if label == 'Ngày' else thap_than(day_stem, stem)),
        'tang_can': [{'can': h[0], 'thap_than': h[1], 'vi_tri': h[2]} for h in hidden],
        'truong_sinh_nhat_chu': {'he_duong_thuan_am_nghich': truong_sinh_he1(day_stem, branch),
                                 'he_ngu_hanh_dong_hanh': truong_sinh_he2(day_stem, branch)},
    }


def compute(local, gender, tz, day_change='00', view_year=None, n_years=5, tz_note='', tz_sure=True):
    warn = []
    utc = local - timedelta(hours=tz)
    jd = jd_from_dt(utc.year, utc.month, utc.day, utc.hour + utc.minute / 60 + utc.second / 3600)
    lam = sun_longitude(jd_ut_to_tt(jd))
    m = int(((lam - 315.0) % 360.0) // 30)
    target = (315.0 + 30 * m) % 360.0
    prev_jie = solar_term_ut(target, jd - ((lam - target) % 360.0) / 0.9856)
    next_jie = solar_term_ut((target + 30) % 360.0, prev_jie + 30.4)
    if not (prev_jie <= jd < next_jie):  # phòng sai số sát mốc
        warn.append('Thời điểm sinh nằm sát mốc tiết dưới 1 phút; kết quả trụ tháng cần kiểm tay.')
    lx = lap_xuan_ut(utc.year)
    Y = utc.year if jd >= lx else utc.year - 1
    ys, yb = (Y - 4) % 10, (Y - 4) % 12
    ms_ = ((ys % 5) * 2 + 2 + m) % 10
    mb = (m + 2) % 12
    civil = local.date()
    if day_change == '23' and local.hour >= 23:
        civil = civil + timedelta(days=1)
    di = day_index(civil)
    ds, db = di % 10, di % 12
    hb = ((local.hour + 1) // 2) % 12
    base_stem = day_index(local.date() + timedelta(days=1)) % 10 if local.hour >= 23 else day_index(local.date()) % 10
    hs = ((base_stem % 5) * 2 + hb) % 10

    # Ranh giờ
    t = local.hour * 60 + local.minute
    start = (((t + 60) // 120) * 120 - 60) % 1440
    into = (t - start) % 1440
    to_next = 120 - into
    prev_hb, next_hb = (hb - 1) % 12, (hb + 1) % 12
    prev_hs = ((base_stem % 5) * 2 + prev_hb) % 10 if hb != 0 else None
    next_hs = ((base_stem % 5) * 2 + next_hb) % 10 if hb != 11 else None
    ranh = {'canh': 'giờ %s' % CHI[hb], 'phut_tu_dau_canh': into, 'phut_den_canh_sau': to_next,
            'tru_gio_canh_truoc': (can_chi(idx60(prev_hs, prev_hb)) if prev_hs is not None else 'đổi ngày, tính lại'),
            'tru_gio_canh_sau': (can_chi(idx60(next_hs, next_hb)) if next_hs is not None else 'đổi ngày, tính lại')}
    if min(into, to_next) <= 30:
        warn.append('Giờ sinh cách mốc đổi canh %d phút. Nếu giờ sinh đã xác thực thì giữ trụ giờ chính; chỉ xét trụ giờ kế bên khi người xem không chắc phút sinh.' % min(into, to_next))
    if local.hour == 23 or local.hour == 0:
        alt = day_index(local.date() + timedelta(days=1)) if local.hour == 23 else di
        warn.append('Sinh trong giờ Tý (23:00-00:59). Skill mặc định đổi ngày lúc 00:00. Theo quy ước đổi ngày lúc 23:00, trụ ngày %s là %s.'
                    % ('sẽ' if local.hour == 23 else 'vẫn', can_chi(alt)))
    phut_tu_tiet = (jd - prev_jie) * 1440
    phut_den_tiet = (next_jie - jd) * 1440
    if min(phut_tu_tiet, phut_den_tiet) < 180:
        gan = TIET_LENH[m] if phut_tu_tiet < phut_den_tiet else TIET_LENH[(m + 1) % 12]
        warn.append('Sinh cách tiết %s %d phút: trụ tháng%s nhạy với sai số giờ sinh.' %
                    (gan, min(phut_tu_tiet, phut_den_tiet), ' và trụ năm' if gan == 'Lập Xuân' else ''))
    if not tz_sure:
        warn.append('Múi giờ chưa chắc chắn: ' + tz_note)
    if not (1900 <= local.year <= 2100):
        warn.append('Ngoài khoảng 1900-2100 đã kiểm thử; sai số thiên văn và ΔT có thể lớn hơn.')

    pillars = [('Năm', ys, yb), ('Tháng', ms_, mb), ('Ngày', ds, db), ('Giờ', hs, hb)]
    natal = [pillar_info(l, s, b, ds) for l, s, b in pillars]

    # Âm lịch
    try:
        ld, lm, ly, leap = solar_to_lunar(local.date())
        am = {'ngay': ld, 'thang': lm, 'nam': ly, 'nhuan': leap,
              'chuoi': '%02d/%02d%s/%d (%s)' % (ld, lm, ' nhuận' if leap else '', ly, can_chi((ly - 4) % 60))}
    except Exception as e:  # pragma: no cover
        am = {'chuoi': 'không tính được: %s' % e}
        ly = local.year

    # Quan hệ nguyên cục
    rel = []
    for i in range(4):
        for j in range(i + 1, 4):
            r = pair_relations(pillars[i], pillars[j])
            if r:
                rel.append({'giua': '%s - %s' % (pillars[i][0], pillars[j][0]), 'quan_he': r})
    grp = group_relations(pillars)

    # Thông căn
    thong_can = []
    for l, s, b in pillars:
        roots = []
        for l2, s2, b2 in pillars:
            for i, h in enumerate(TANG_CAN[b2]):
                if HANH_CAN[h] == HANH_CAN[s]:
                    roots.append('%s ở chi %s trụ %s (%s)' % (CAN[h], CHI[b2], l2, ['bản khí', 'trung khí', 'dư khí'][i]))
        thong_can.append({'can': '%s trụ %s' % (CAN[s], l), 'goc': roots or ['không có gốc cùng hành trong bốn chi']})

    kv_day, tuan_day = khong_vong(di)
    kv_year, tuan_year = khong_vong(idx60(ys, yb))
    kv = {'theo_tru_ngay': {'tuan': tuan_day, 'chi': [CHI[x] for x in kv_day],
                            'chi_nguyen_cuc_roi_vao': [l for l, s, b in pillars if b in kv_day and l != 'Ngày']},
          'theo_tru_nam': {'tuan': tuan_year, 'chi': [CHI[x] for x in kv_year],
                           'chi_nguyen_cuc_roi_vao': [l for l, s, b in pillars if b in kv_year and l != 'Năm']}}
    ma_y, ma_d = dich_ma(yb), dich_ma(db)
    dm = {'theo_chi_nam': CHI[ma_y], 'theo_chi_ngay': CHI[ma_d],
          'co_trong_nguyen_cuc': [l for l, s, b in pillars if b in (ma_y, ma_d)]}

    # Khởi vận và Đại Vận
    forward = (ys % 2 == 0) == (gender == 'nam')
    diff = (next_jie - jd) if forward else (jd - prev_jie)
    yrs = int(diff // 3)
    rem = diff - 3 * yrs
    mon_f = rem * 4
    mons = int(mon_f)
    days = int(round((mon_f - mons) * 30))
    if days >= 30:
        mons, days = mons + 1, days - 30
    if mons >= 12:
        yrs, mons = yrs + 1, mons - 12
    kv_start = add_ymd(local, yrs, mons, days)
    mi = idx60(ms_, mb)
    dai_van = []
    for k in range(10):
        p = (mi + (k + 1) if forward else mi - (k + 1)) % 60
        st = add_ymd(kv_start, 10 * k, 0, 0)
        en = add_ymd(kv_start, 10 * (k + 1), 0, 0)
        dvp = ('Đại Vận', p % 10, p % 12)
        r = []
        for pl in pillars:
            rr = pair_relations(dvp, pl)
            if rr:
                r.append('với trụ %s: %s' % (pl[0], '; '.join(rr)))
        r += group_relations(pillars + [dvp])
        dai_van.append({'thu_tu': k + 1, 'can_chi': can_chi(p), 'tu': st.strftime('%m/%Y'), 'den': en.strftime('%m/%Y'),
                        'tuoi': '%d-%d' % (yrs + 10 * k, yrs + 10 * (k + 1)),
                        'thap_than_can': thap_than(ds, p % 10),
                        'tang_can_chi': ['%s (%s)' % (CAN[h], thap_than(ds, h)) for h in TANG_CAN[p % 12]],
                        'quan_he_voi_nguyen_cuc': [x for x in r if x],
                        '_start': st, '_end': en, '_p': p})

    # Lưu Niên
    if view_year is None:
        view_year = datetime.now().year
    luu_nien = []
    for Yv in range(view_year, view_year + n_years):
        p = (Yv - 4) % 60
        lx_a = dt_from_jd(lap_xuan_ut(Yv)) + timedelta(hours=tz)
        lx_b = dt_from_jd(lap_xuan_ut(Yv + 1)) + timedelta(hours=tz)
        active = [d for d in dai_van if d['_start'] < lx_b and d['_end'] > lx_a]
        lnp = ('Lưu Niên', p % 10, p % 12)
        blocks = []
        for d in active:
            dvp = ('Đại Vận', d['_p'] % 10, d['_p'] % 12)
            r = []
            for pl in pillars + [dvp]:
                rr = pair_relations(lnp, pl)
                if rr:
                    r.append('với %s: %s' % ('trụ ' + pl[0] if pl[0] != 'Đại Vận' else 'Đại Vận ' + d['can_chi'], '; '.join(rr)))
            r += group_relations(pillars + [dvp, lnp])
            blocks.append({'dai_van': d['can_chi'], 'quan_he': r})
        extra = []
        if p % 12 in (ma_y, ma_d):
            extra.append('chi năm là Dịch Mã của lá số')
        if p % 12 in kv_day:
            extra.append('chi năm trùng chi Không Vong theo trụ ngày (chỉ có ý nghĩa nếu nguyên cục có chi lâm Không Vong)')
        giao = [d['can_chi'] + ' bắt đầu ' + d['tu'] for d in active if lx_a < d['_start'] < lx_b]
        # Lưu Nguyệt: 12 tháng tiết khí của năm, quan hệ mới do chữ tháng tạo ra
        thang = []
        jd0 = lap_xuan_ut(Yv)
        for i in range(12):
            jd_a = jd0 if i == 0 else solar_term_ut((315.0 + 30 * i) % 360.0, jd0 + 30.44 * i)
            jd_b = solar_term_ut((315.0 + 30 * (i + 1)) % 360.0, jd0 + 30.44 * (i + 1)) if i < 11 else lap_xuan_ut(Yv + 1)
            t_a = dt_from_jd(jd_a) + timedelta(hours=tz)
            t_b = dt_from_jd(jd_b) + timedelta(hours=tz)
            mst, mbr = ((p % 10 % 5) * 2 + 2 + i) % 10, (i + 2) % 12
            dv_m = [d for d in dai_van if d['_start'] <= t_a < d['_end']] or active[:1]
            ctx = list(pillars)
            if dv_m:
                ctx.append(('Đại Vận', dv_m[0]['_p'] % 10, dv_m[0]['_p'] % 12))
            ctx.append(lnp)
            lnm = ('Lưu Nguyệt', mst, mbr)
            rr = []
            for pl in ctx:
                q = pair_relations(lnm, pl)
                if q:
                    rr.append('với %s: %s' % ('trụ ' + pl[0] if pl[0] in ('Năm', 'Tháng', 'Ngày', 'Giờ') else pl[0], '; '.join(q)))
            g0 = set(group_relations(ctx))
            rr += [g for g in group_relations(ctx + [lnm]) if g not in g0]
            ghi = []
            if mbr in (ma_y, ma_d):
                ghi.append('Dịch Mã')
            thang.append({'thang': i + 1, 'tiet': TIET_LENH[i], 'can_chi': CAN[mst] + ' ' + CHI[mbr],
                          'tu': t_a.strftime('%d/%m/%Y %H:%M'), 'den': t_b.strftime('%d/%m/%Y %H:%M'),
                          'thap_than_can': thap_than(ds, mst),
                          'dai_van': dv_m[0]['can_chi'] if dv_m else '', 'quan_he': rr, 'ghi_chu': ghi})
        luu_nien.append({'nam': Yv, 'can_chi': can_chi(p), 'hieu_luc': '%s đến %s' % (lx_a.strftime('%d/%m/%Y %H:%M'), lx_b.strftime('%d/%m/%Y %H:%M')),
                         'tuoi_duong_lich': Yv - local.year, 'tuoi_mu': Yv - ly + 1,
                         'thap_than_can': thap_than(ds, p % 10),
                         'tang_can_chi': ['%s (%s)' % (CAN[h], thap_than(ds, h)) for h in TANG_CAN[p % 12]],
                         'giao_van_trong_nam': giao, 'theo_dai_van': blocks, 'ghi_chu': extra, 'luu_nguyet': thang})
    for d in dai_van:
        for k in ('_start', '_end', '_p'):
            d.pop(k)

    return {
        'dau_vao': {'gio_dia_phuong': local.strftime('%d/%m/%Y %H:%M'), 'gioi_tinh': gender,
                    'mui_gio': 'UTC%+g' % tz, 'ghi_chu_mui_gio': tz_note, 'quy_uoc_doi_ngay': day_change + ':00',
                    'gio_UTC': utc.strftime('%d/%m/%Y %H:%M')},
        'am_lich': am,
        'tiet': {'tiet_truoc': TIET_LENH[m], 'luc_tiet_truoc': fmt_local(prev_jie, tz),
                 'tiet_sau': TIET_LENH[(m + 1) % 12], 'luc_tiet_sau': fmt_local(next_jie, tz),
                 'phut_tu_tiet_truoc': round(phut_tu_tiet), 'phut_den_tiet_sau': round(phut_den_tiet),
                 'kinh_do_mat_troi': round(lam, 4)},
        'tu_tru': natal,
        'nguyet_lenh': {'chi': CHI[mb], 'mua': MUA[mb], 'ban_khi': CAN[TANG_CAN[mb][0]],
                        'hanh_ban_khi': HANH[HANH_CAN[TANG_CAN[mb][0]]]},
        'nhat_chu': {'can': CAN[ds], 'hanh': HANH[HANH_CAN[ds]], 'am_duong': 'dương' if ds % 2 == 0 else 'âm'},
        'ranh_gio': ranh,
        'quan_he_nguyen_cuc': rel, 'to_hop_ba_chu': grp, 'thong_can': thong_can,
        'khong_vong': kv, 'dich_ma': dm,
        'khoi_van': {'chieu': 'thuận' if forward else 'nghịch',
                     'ly_do': '%s %s' % ('Dương' if ys % 2 == 0 else 'Âm', 'Nam' if gender == 'nam' else 'Nữ'),
                     'tinh_den': ('tiết %s lúc %s' % (TIET_LENH[(m + 1) % 12], fmt_local(next_jie, tz))) if forward else
                                 ('tiết %s lúc %s' % (TIET_LENH[m], fmt_local(prev_jie, tz))),
                     'so_ngay': round(diff, 4), 'quy_doi': '%d năm %d tháng %d ngày' % (yrs, mons, days),
                     'ngay_khoi_van': kv_start.strftime('%d/%m/%Y')},
        'dai_van': dai_van, 'luu_nien': luu_nien,
        'canh_bao': warn,
    }



# ===========================================================================
# 6b. TRA NGƯỢC NGÀY SINH TỪ TỨ TRỤ
# ===========================================================================
def _parse_tru(txt):
    parts = [p.strip() for p in txt.replace(';', ',').split(',') if p.strip()]
    out = []
    for p in parts:
        w = p.split()
        if len(w) != 2 or w[0] not in CAN or w[1] not in CHI:
            raise ValueError('Không đọc được trụ "%s" (cần dạng "Bính Tý").' % p)
        out.append((CAN.index(w[0]), CHI.index(w[1])))
    if len(out) not in (3, 4):
        raise ValueError('Cần 3 hoặc 4 trụ theo thứ tự năm, tháng, ngày, giờ.')
    return out


def tim_ngay(txt, y0=1900, y1=2100, tz=7.0):
    """Liệt kê các ngày giờ dương lịch (giờ địa phương UTC+tz) cho ra đúng Tứ Trụ đã cho."""
    tru = _parse_tru(txt)
    (ys, yb), (ms, mb), (ds, db) = tru[:3]
    target_day = idx60(ds, db)
    d = date(y0, 1, 1)
    d += timedelta(days=(target_day - day_index(d)) % 60)
    res = []
    while d.year <= y1:
        if tru[3:]:
            hs, hb = tru[3]
            hour_mid = 0 if hb == 0 else hb * 2
            gio = [hour_mid] if hb != 0 else [0, 23]
        else:
            gio = [12]
        for h in gio:
            local = datetime(d.year, d.month, d.day, h, 30 if hb != 0 or h == 0 else 30) if tru[3:] else datetime(d.year, d.month, d.day, 12)
            utc = local - timedelta(hours=tz)
            jd = jd_from_dt(utc.year, utc.month, utc.day, utc.hour + utc.minute / 60)
            lam = sun_longitude(jd_ut_to_tt(jd))
            m = int(((lam - 315.0) % 360.0) // 30)
            Y = utc.year if jd >= lap_xuan_ut(utc.year) else utc.year - 1
            if (Y - 4) % 10 != ys or (Y - 4) % 12 != yb:
                continue
            if ((ys % 5) * 2 + 2 + m) % 10 != ms or (m + 2) % 12 != mb:
                continue
            if tru[3:]:
                base = day_index(d + timedelta(days=1)) % 10 if h == 23 else ds
                if h == 23 and day_index(d) != target_day:
                    continue
                if ((base % 5) * 2 + hb) % 10 != hs:
                    continue
                khoang = '23:00-00:59' if hb == 0 else '%02d:00-%02d:59' % (hb * 2 - 1, hb * 2)
            else:
                khoang = 'không có trụ giờ'
            res.append('%s, giờ %s' % (d.strftime('%d/%m/%Y'), khoang))
            break
        d += timedelta(days=60)
    return res

# ===========================================================================
# 7. ĐIỀU HẬU
# ===========================================================================
def find_dieu_hau(day_stem, month_branch):
    here = os.path.dirname(os.path.abspath(__file__))
    for p in (os.path.join(here, '..', 'rules', 'dung_than', 'BANG_TRA_120_DIEU_HAU.csv'),
              os.path.join(here, 'BANG_TRA_120_DIEU_HAU.csv'),
              os.path.join(here, 'rules', 'dung_than', 'BANG_TRA_120_DIEU_HAU.csv')):
        if os.path.exists(p):
            with open(p, encoding='utf-8') as f:
                for row in csv.DictReader(f):
                    if row['day_stem'] == day_stem and row['month_branch'] == month_branch:
                        return row
    return None


# ===========================================================================
# 8. XUẤT PHIẾU
# ===========================================================================
def _dur(minutes):
    d, r = divmod(int(minutes), 1440)
    h, m = divmod(r, 60)
    return ('%d ngày %d giờ %d phút' % (d, h, m)) if d else ('%d giờ %d phút' % (h, m))


def render(c, dh):
    L = []
    a = L.append
    a('# PHIẾU LÁ SỐ (tính bằng bazi_calc.py %s)' % VERSION)
    a('')
    a('Phiếu này là dữ kiện cứng do máy tính ra. Không tự sửa trụ, không tự đổi giờ. Quan hệ hợp, xung, hình, hại dưới đây chỉ là dữ kiện có mặt; hóa hay không, mạnh hay yếu, tốt hay xấu phải luận theo điều kiện.')
    a('')
    d = c['dau_vao']
    a('## Đầu vào và lịch')
    a('- Giờ sinh địa phương: %s (%s; %s). Giờ UTC: %s. Quy ước đổi ngày: %s.' % (d['gio_dia_phuong'], d['mui_gio'], d['ghi_chu_mui_gio'], d['gio_UTC'], d['quy_uoc_doi_ngay']))
    a('- Giới tính: %s.' % ('nam' if d['gioi_tinh'] == 'nam' else 'nữ'))
    a('- Âm lịch Việt Nam: %s.' % c['am_lich']['chuoi'])
    t = c['tiet']
    a('- Tiết: sinh sau tiết %s (%s) %s, trước tiết %s (%s) %s.' % (t['tiet_truoc'], t['luc_tiet_truoc'], _dur(t['phut_tu_tiet_truoc']), t['tiet_sau'], t['luc_tiet_sau'], _dur(t['phut_den_tiet_sau'])))
    r = c['ranh_gio']
    a('- Ranh giờ: %s, đã qua đầu canh %d phút, còn %d phút đến canh sau. Trụ giờ canh trước: %s; canh sau: %s.' % (r['canh'], r['phut_tu_dau_canh'], r['phut_den_canh_sau'], r['tru_gio_canh_truoc'], r['tru_gio_canh_sau']))
    if c['canh_bao']:
        a('')
        a('## Cảnh báo')
        for w in c['canh_bao']:
            a('- ' + w)
    a('')
    a('## Tứ Trụ')
    a('| Trụ | Can Chi | Thập Thần can | Tàng can (Thập Thần) | Trường Sinh của Nhật chủ tại chi (hệ 1 / hệ 2) |')
    a('| --- | --- | --- | --- | --- |')
    for p in c['tu_tru']:
        tc = ', '.join('%s %s (%s)' % (h['can'], h['thap_than'], h['vi_tri']) for h in p['tang_can'])
        ts = p['truong_sinh_nhat_chu']
        a('| %s | %s | %s | %s | %s / %s |' % (p['tru'], p['can_chi'], p['thap_than_can'], tc, ts['he_duong_thuan_am_nghich'], ts['he_ngu_hanh_dong_hanh']))
    a('')
    nc = c['nhat_chu']
    nl = c['nguyet_lenh']
    a('- Nhật chủ: %s, hành %s, can %s.' % (nc['can'], nc['hanh'], nc['am_duong']))
    a('- Nguyệt lệnh: %s (%s), bản khí %s hành %s.' % (nl['chi'], nl['mua'], nl['ban_khi'], nl['hanh_ban_khi']))
    a('- Hệ 1 là dương thuận âm nghịch, hệ 2 là ngũ hành đồng hành (Thổ theo Hỏa). Khi hai hệ khác nhau với can âm, không dùng nhãn này một mình để định cường nhược.')
    a('')
    a('## Thông căn (gốc cùng hành của từng can trong bốn chi)')
    for x in c['thong_can']:
        a('- %s: %s.' % (x['can'], '; '.join(x['goc'])))
    a('')
    a('## Quan hệ trong nguyên cục')
    if not c['quan_he_nguyen_cuc'] and not c['to_hop_ba_chu']:
        a('- Không có quan hệ hợp, xung, hình, hại, phá giữa các trụ.')
    for x in c['quan_he_nguyen_cuc']:
        a('- %s: %s.' % (x['giua'], '; '.join(x['quan_he'])))
    for x in c['to_hop_ba_chu']:
        a('- ' + x + '.')
    kv = c['khong_vong']
    a('')
    a('## Không Vong và Dịch Mã')
    a('- Không Vong theo trụ ngày (tuần %s): %s. Chi nguyên cục rơi vào: %s.' % (kv['theo_tru_ngay']['tuan'], ', '.join(kv['theo_tru_ngay']['chi']), ', '.join(kv['theo_tru_ngay']['chi_nguyen_cuc_roi_vao']) or 'không có'))
    a('- Không Vong theo trụ năm (tuần %s): %s. Chi nguyên cục rơi vào: %s.' % (kv['theo_tru_nam']['tuan'], ', '.join(kv['theo_tru_nam']['chi']), ', '.join(kv['theo_tru_nam']['chi_nguyen_cuc_roi_vao']) or 'không có'))
    dm = c['dich_ma']
    a('- Dịch Mã theo chi năm: %s; theo chi ngày: %s. Có trong nguyên cục: %s.' % (dm['theo_chi_nam'], dm['theo_chi_ngay'], ', '.join('trụ ' + x for x in dm['co_trong_nguyen_cuc']) or 'không'))
    a('')
    a('## Điều Hậu')
    if dh:
        a('- Ô %s (%s sinh tháng %s), mức nguồn %s.' % (dh['id'], dh['day_stem'], dh['month_branch'], dh['source_grade']))
        a('- Dụng chính ứng viên: %s' % dh['candidate_main'])
        a('- Hỉ ứng viên: %s' % dh['candidate_favorable'])
        a('- Kỵ ứng viên: %s' % dh['candidate_unfavorable'])
        a('- Cách dùng: %s' % dh['use_rule'])
    else:
        a('- Không tìm thấy bảng Điều Hậu cạnh script. Tra ô %s sinh tháng %s trong rules/dung_than/BANG_TRA_120_DIEU_HAU.csv.' % (c['nhat_chu']['can'], c['nguyet_lenh']['chi']))
    k = c['khoi_van']
    a('')
    a('## Khởi vận và Đại Vận')
    a('- %s đi %s, tính đến %s: %s ngày, quy đổi %s. Khởi vận ngày %s.' % (k['ly_do'], k['chieu'], k['tinh_den'], k['so_ngay'], k['quy_doi'], k['ngay_khoi_van']))
    a('')
    a('| # | Đại Vận | Từ | Đến | Tuổi | Thập Thần can | Tàng can chi | Quan hệ với nguyên cục |')
    a('| --- | --- | --- | --- | --- | --- | --- | --- |')
    for x in c['dai_van']:
        a('| %d | %s | %s | %s | %s | %s | %s | %s |' % (x['thu_tu'], x['can_chi'], x['tu'], x['den'], x['tuoi'], x['thap_than_can'], ', '.join(x['tang_can_chi']), '<br>'.join(x['quan_he_voi_nguyen_cuc']) or 'không có'))
    a('')
    a('## Lưu Niên')
    for x in c['luu_nien']:
        a('### %d %s (tròn %d tuổi trong năm, %d tuổi mụ)' % (x['nam'], x['can_chi'], x['tuoi_duong_lich'], x['tuoi_mu']))
        a('- Hiệu lực theo tiết: %s.' % x['hieu_luc'])
        a('- Can năm: %s. Tàng can chi năm: %s.' % (x['thap_than_can'], ', '.join(x['tang_can_chi'])))
        if x['giao_van_trong_nam']:
            a('- Giao vận trong năm: %s.' % '; '.join(x['giao_van_trong_nam']))
        for b in x['theo_dai_van']:
            a('- Trong Đại Vận %s:' % b['dai_van'])
            for q in b['quan_he'] or ['không có quan hệ hợp, xung, hình, hại, phá với nguyên cục và Đại Vận']:
                a('  - ' + q)
        for g in x['ghi_chu']:
            a('- Ghi chú: ' + g + '.')
        if x.get('luu_nguyet'):
            a('')
            a('Lưu Nguyệt năm %d (tháng tính theo tiết; cột quan hệ chỉ ghi quan hệ do chữ tháng tạo ra với nguyên cục, Đại Vận và năm):' % x['nam'])
            a('')
            a('| Tháng | Can Chi | Từ | Đến | Can tháng | Quan hệ do tháng tạo ra |')
            a('| --- | --- | --- | --- | --- | --- |')
            for t in x['luu_nguyet']:
                q = '<br>'.join(t['quan_he'] + (['chi tháng là ' + ', '.join(t['ghi_chu'])] if t['ghi_chu'] else [])) or 'không có'
                a('| %d (%s) | %s | %s | %s | %s | %s |' % (t['thang'], t['tiet'], t['can_chi'], t['tu'], t['den'], t['thap_than_can'], q))
        a('')
    a('')
    a('Nguồn tính: kinh độ Mặt Trời theo VSOP87D rút gọn (sai số cỡ 1 giây góc, tương đương dưới 1 phút thời gian), sóc theo Meeus chương 49, âm lịch theo thuật toán Hồ Ngọc Đức với múi giờ lịch Việt Nam. Script: %s, SHA-256 %s.' % (os.path.basename(__file__), SELF_SHA[:16]))
    return '\n'.join(L)


# ===========================================================================
# 9. TỰ KIỂM
# ===========================================================================
CASES = [  # (ngày giờ, giới, trụ năm, tháng, ngày, giờ, quy đổi khởi vận) — toàn bộ là lá số giả kiểm kỹ thuật
    ('1992-05-18 09:30', 'nam', 'Nhâm Thân', 'Ất Tỵ', 'Giáp Ngọ', 'Kỷ Tỵ', '6 năm 1 tháng 9 ngày'),          # Dương Nam đi thuận
    ('1995-09-14 14:20', 'nu', 'Ất Hợi', 'Ất Dậu', 'Mậu Thân', 'Kỷ Mùi', '8 năm 1 tháng 26 ngày'),           # Âm Nữ đi thuận
    ('1994-08-12 07:20', 'nu', 'Giáp Tuất', 'Nhâm Thân', 'Canh Ngọ', 'Canh Thìn', '1 năm 5 tháng 1 ngày'),   # Dương Nữ đi nghịch (mẫu web)
    ('2001-02-04 03:30', 'nam', 'Tân Tỵ', 'Canh Dần', 'Mậu Tuất', 'Giáp Dần', '0 năm 0 tháng 10 ngày'),      # sát tiết Lập Xuân
    ('1989-12-10 21:15', 'nam', 'Kỷ Tỵ', 'Bính Tý', 'Giáp Thìn', 'Ất Hợi', '1 năm 1 tháng 25 ngày'),         # Âm Nam đi nghịch, mùa Đông (mẫu giả)
]
TET_VN = [(1968, '1968-01-29'), (1985, '1985-01-21'), (2007, '2007-02-17'), (1996, '1996-02-19'),
          (2026, '2026-02-17'), (2000, '2000-02-05'), (1975, '1975-02-11'), (2023, '2023-01-22')]


def self_test():
    ok = True
    for s, g, y, mo, d, h, kv in CASES:
        local = datetime.strptime(s, '%Y-%m-%d %H:%M')
        c = compute(local, g, 7.0, view_year=2026)
        got = [p['can_chi'] for p in c['tu_tru']]
        exp = [y, mo, d, h]
        good = got == exp and (kv is None or c['khoi_van']['quy_doi'] == kv)
        ok &= good
        print('%s %s %s: %s | khởi vận %s' % ('ĐẠT ' if good else 'LỖI ', s, g, ' / '.join(got), c['khoi_van']['quy_doi']))
    for s, exp_day, exp_hour in (('2024-01-01 23:30', 'Giáp Tý', 'Bính Tý'), ('2024-01-02 00:30', 'Ất Sửu', 'Bính Tý'),
                                 ('2024-01-01 22:30', 'Giáp Tý', 'Ất Hợi')):
        c = compute(datetime.strptime(s, '%Y-%m-%d %H:%M'), 'nam', 7.0, view_year=2026)
        got = (c['tu_tru'][2]['can_chi'], c['tu_tru'][3]['can_chi'])
        good = got == (exp_day, exp_hour)
        ok &= good
        print('%s giờ Tý %s: ngày %s, giờ %s' % ('ĐẠT ' if good else 'LỖI ', s, got[0], got[1]))
    for yy, ds in TET_VN:
        got = lunar_to_solar(1, 1, yy).isoformat()
        good = got == ds
        ok &= good
        print('%s Tết %d: %s (kỳ vọng %s)' % ('ĐẠT ' if good else 'LỖI ', yy, got, ds))
    kq = tim_ngay('Giáp Tuất, Nhâm Thân, Canh Ngọ, Canh Thìn')
    good = any(x.startswith('12/08/1994') for x in kq)
    ok &= good
    print('%s tra ngược Tứ Trụ mẫu: %s' % ('ĐẠT ' if good else 'LỖI ', '; '.join(kq)))
    bad = 0
    d0 = date(1900, 3, 1)
    for i in range(0, 55000, 7):
        d = d0 + timedelta(days=i)
        ld, lm, ly, lp = solar_to_lunar(d)
        if lunar_to_solar(ld, lm, ly, lp) != d:
            bad += 1
    ok &= bad == 0
    print('%s đổi qua lại âm dương 1900-2050: %d lỗi' % ('ĐẠT ' if bad == 0 else 'LỖI ', bad))
    # Kiểm phân biệt Thiên Hợp Địa Xung và Phản Ngâm (Thiên Khắc Địa Xung)
    r_thdx = pair_relations(('a', 0, 0), ('b', 5, 6))   # Giáp Tý - Kỷ Ngọ
    r_thdx2 = pair_relations(('a', 1, 3), ('b', 6, 9))  # Ất Mão - Canh Dậu
    r_pn = pair_relations(('a', 0, 0), ('b', 6, 6))     # Giáp Tý - Canh Ngọ
    good_qh = (any('thiên hợp địa xung' in x for x in r_thdx) and not any('phản ngâm' in x for x in r_thdx)
               and any('thiên hợp địa xung' in x for x in r_thdx2) and not any('phản ngâm' in x for x in r_thdx2)
               and any('phản ngâm' in x for x in r_pn) and not any('thiên hợp địa xung' in x for x in r_pn))
    ok &= good_qh
    print('%s phân biệt Thiên Hợp Địa Xung và Phản Ngâm' % ('ĐẠT ' if good_qh else 'LỖI '))
    print('KẾT QUẢ: ' + ('TẤT CẢ ĐẠT' if ok else 'CÓ LỖI'))
    return ok


# ===========================================================================
# 10. DÒNG LỆNH
# ===========================================================================
def _self_sha():
    try:
        with open(os.path.abspath(__file__), 'rb') as f:
            return hashlib.sha256(f.read()).hexdigest()
    except Exception:
        return 'không đọc được'


SELF_SHA = _self_sha()


def main(argv=None):
    ap = argparse.ArgumentParser(description='Lập Phiếu lá số Bát Tự (R11).')
    ap.add_argument('--ngay', help='Ngày sinh YYYY-MM-DD (dương lịch, hoặc âm lịch nếu có --am-lich)')
    ap.add_argument('--gio', help='Giờ sinh HH:MM theo giờ đồng hồ nơi sinh')
    ap.add_argument('--gioi', choices=['nam', 'nu', 'nữ'], help='Giới tính')
    ap.add_argument('--am-lich', action='store_true', help='Ngày nhập là âm lịch Việt Nam')
    ap.add_argument('--thang-nhuan', action='store_true', help='Tháng âm lịch nhập là tháng nhuận')
    ap.add_argument('--tz', type=float, help='Múi giờ UTC (ví dụ 7, 8, -5). Bỏ trống: tự tra múi giờ Việt Nam lịch sử')
    ap.add_argument('--mien', choices=['bac', 'nam'], help='Miền (chỉ cần cho người sinh ở Việt Nam 1947-1975)')
    ap.add_argument('--doi-ngay', choices=['00', '23'], default='00', help='Quy ước đổi ngày (mặc định 00)')
    ap.add_argument('--nam-xem', type=int, help='Năm bắt đầu Lưu Niên (mặc định năm hiện tại)')
    ap.add_argument('--so-nam', type=int, default=5, help='Số năm Lưu Niên từ 1 đến 20 (mặc định 5)')
    ap.add_argument('--lich-am-tz', type=float, help='Ép múi giờ tính âm lịch (7 hoặc 8)')
    ap.add_argument('--json', action='store_true', help='Xuất JSON thay vì phiếu Markdown')
    ap.add_argument('--luu', help='Ghi phiếu ra tệp (Markdown hoặc JSON theo --json)')
    ap.add_argument('--tu-kiem', action='store_true', help='Chạy bộ tự kiểm')
    ap.add_argument('--tim-ngay', help='Tra ngược: liệt kê ngày dương lịch ứng với Tứ Trụ, ví dụ "Giáp Tuất, Nhâm Thân, Canh Ngọ, Canh Thìn"')
    ap.add_argument('--tu-nam', type=int, default=1900, help='Năm đầu khi tra ngược')
    ap.add_argument('--den-nam', type=int, default=2100, help='Năm cuối khi tra ngược')
    a = ap.parse_args(argv)
    global LUNAR_TZ_OVERRIDE
    if a.lich_am_tz is not None:
        LUNAR_TZ_OVERRIDE = a.lich_am_tz
    if a.tu_kiem:
        return 0 if self_test() else 1
    if a.tim_ngay:
        try:
            kq = tim_ngay(a.tim_ngay, a.tu_nam, a.den_nam, a.tz if a.tz is not None else 7.0)
        except ValueError as e:
            print('LỖI: %s' % e, file=sys.stderr)
            return 2
        print('Các ngày giờ ứng với Tứ Trụ "%s" trong %d-%d (giờ UTC%+g):' % (a.tim_ngay, a.tu_nam, a.den_nam, a.tz if a.tz is not None else 7.0))
        for x in kq or ['không có ngày nào; kiểm lại Tứ Trụ (can tháng, can giờ phải khớp can năm, can ngày)']:
            print('- ' + x)
        return 0
    if not 1 <= a.so_nam <= 20:
        print('LỖI: --so-nam phải nằm trong khoảng 1 đến 20.', file=sys.stderr)
        return 2
    if not (a.ngay and a.gio and a.gioi):
        ap.error('cần --ngay, --gio và --gioi')
    if a.gioi == 'nữ':
        a.gioi = 'nu'
    y, mo, d = (int(x) for x in a.ngay.split('-'))
    hh, mm = (int(x) for x in a.gio.split(':'))
    note_am = ''
    if a.am_lich:
        try:
            sd = lunar_to_solar(d, mo, y, a.thang_nhuan)
        except ValueError as e:
            print('LỖI: %s' % e, file=sys.stderr)
            return 2
        note_am = 'đổi từ âm lịch %02d/%02d%s/%d sang dương lịch %s; ' % (d, mo, ' nhuận' if a.thang_nhuan else '', y, sd.strftime('%d/%m/%Y'))
        y, mo, d = sd.year, sd.month, sd.day
    local = datetime(y, mo, d, hh, mm)
    if a.tz is not None:
        tz, tz_note, sure = a.tz, 'múi giờ do người dùng nhập', True
    else:
        tz, tz_note, sure = vn_offset(local, a.mien)
        if tz is None:
            print('LỖI: ' + tz_note, file=sys.stderr)
            return 2
    c = compute(local, a.gioi, tz, a.doi_ngay, a.nam_xem, a.so_nam, note_am + tz_note, sure)
    dh = find_dieu_hau(c['nhat_chu']['can'], c['nguyet_lenh']['chi'])
    if a.json:
        c['dieu_hau'] = dh
        c['script'] = {'phien_ban': VERSION, 'hop_dong': HOP_DONG, 'sha256': SELF_SHA}
        out = json.dumps(c, ensure_ascii=False, indent=1)
    else:
        out = render(c, dh)
    if a.luu:
        with open(a.luu, 'w', encoding='utf-8') as f:
            f.write(out)
        print('Đã ghi ' + a.luu)
    else:
        print(out)
    return 0


if __name__ == '__main__':
    sys.exit(main())
