# -*- coding: utf-8 -*-
"""Nguyên mẫu F16-F18: chủ vị, khách vị, quan hệ làm công, và phân lớp cách kiếm sống (Manh phái, giản lược)."""
from dac_trung import CAN, CHI, HANH_CAN, TANG, SINH, KHAC, parse
LUC_HOP = {frozenset(p) for p in [('Tý','Sửu'),('Dần','Hợi'),('Mão','Tuất'),('Thìn','Dậu'),('Tỵ','Thân'),('Ngọ','Mùi')]}
XUNG = {frozenset(p) for p in [('Tý','Ngọ'),('Sửu','Mùi'),('Dần','Thân'),('Mão','Dậu'),('Thìn','Tuất'),('Tỵ','Hợi')]}
HAI = {frozenset(p) for p in [('Tý','Mùi'),('Sửu','Ngọ'),('Dần','Tỵ'),('Mão','Thìn'),('Thân','Hợi'),('Dậu','Tuất')]}
HINH = {frozenset(p) for p in [('Dần','Tỵ'),('Tỵ','Thân'),('Sửu','Tuất'),('Tuất','Mùi'),('Tý','Mão')]}
BAN_HOP = {frozenset(p) for p in [('Thân','Tý'),('Tý','Thìn'),('Hợi','Mão'),('Mão','Mùi'),('Dần','Ngọ'),('Ngọ','Tuất'),('Tỵ','Dậu'),('Dậu','Sửu')]}
KHO = {'Thìn': 'Thủy', 'Tuất': 'Hỏa', 'Sửu': 'Kim', 'Mùi': 'Mộc'}
CAN_HOP = {frozenset(p) for p in [('Giáp','Kỷ'),('Ất','Canh'),('Bính','Tân'),('Đinh','Nhâm'),('Mậu','Quý')]}
try:  # dùng bộ quan hệ đã kiểm của bazi_calc.py nếu có
    from quan_he_chuan import LUC_HOP, XUNG, HAI, HINH, BAN_HOP, CAN_HOP
except ImportError:
    pass

def thap_than(nc, h_khac, am_duong_khac_nhau):
    hn = HANH_CAN[CAN.index(nc)]
    if h_khac == hn: return 'Kiếp' if am_duong_khac_nhau else 'Tỷ'
    if SINH[hn] == h_khac: return 'Thương' if am_duong_khac_nhau else 'Thực'
    if KHAC[hn] == h_khac: return 'Tài'
    if KHAC[h_khac] == hn: return 'Quan' if am_duong_khac_nhau else 'Sát'
    return 'Ấn'

def tt_can(nc, c):
    return thap_than(nc, HANH_CAN[CAN.index(c)], CAN.index(nc) % 2 != CAN.index(c) % 2)

def tt_chi(nc, z):
    return tt_can(nc, TANG[z][0])

NHOM = {'Tỷ': 'TK', 'Kiếp': 'TK', 'Thực': 'TT', 'Thương': 'TT', 'Tài': 'TA', 'Quan': 'QS', 'Sát': 'QS', 'Ấn': 'AN'}

def phan_tich(tru):
    nc = tru[2][0]
    vi = ['khách', 'khách', 'chủ', 'chủ']
    chu = []  # (trụ, loại, chữ, nhóm)
    for i, (c, z) in enumerate(tru):
        if i != 2: chu.append((i, 'can', c, NHOM[tt_can(nc, c)]))
        chu.append((i, 'chi', z, NHOM[tt_chi(nc, z)]))
    qh = []
    chis = [(i, z) for i, (c, z) in enumerate(tru)]
    for a in range(4):
        for b in range(a + 1, 4):
            za, zb = chis[a][1], chis[b][1]
            p = frozenset((za, zb))
            for ten, tap in (('hợp', LUC_HOP), ('xung', XUNG), ('hại', HAI), ('hình', HINH), ('bán hợp', BAN_HOP)):
                if p in tap: qh.append((ten, a, b))
            for x, y in ((a, b), (b, a)):
                zx, zy = chis[x][1], chis[y][1]
                if zy in KHO and HANH_CAN[CAN.index(TANG[zx][0])] == KHO[zy] and zx not in KHO:
                    qh.append(('mộ', x, y))
    cans = [(i, c) for i, (c, z) in enumerate(tru)]
    for a in range(4):
        for b in range(a + 1, 4):
            if frozenset((cans[a][1], cans[b][1])) in CAN_HOP: qh.append(('hợp can', a, b))
    # làm công: quan hệ có ít nhất một đầu ở chủ vị (trụ 2 hoặc 3) và đầu kia ở khách vị, hoặc giữa trụ ngày và giờ
    cong = []
    for ten, a, b in qh:
        if ten == 'hợp can':
            ga, gb = NHOM[tt_can(nc, tru[a][0])] if a != 2 else 'NC', NHOM[tt_can(nc, tru[b][0])] if b != 2 else 'NC'
        else:
            ga, gb = NHOM[tt_chi(nc, tru[a][1])], NHOM[tt_chi(nc, tru[b][1])]
        if 2 in (a, b) or 3 in (a, b):
            cong.append((ten, a, ga, b, gb))
    return {'chu': chu, 'qh': qh, 'cong': cong}

def phan_lop(tru):
    p = phan_tich(tru); nc = tru[2][0]
    nhom_chu_vi = NHOM[tt_chi(nc, tru[2][1])]
    co = lambda g: any(x[3] == g for x in p['chu'])
    diem = {'A_to_chuc': 0.0, 'B_kinh_doanh': 0.0, 'C_tri_luc': 0.0, 'D_the_luc': 0.0}
    for ten, a, ga, b, gb in p['cong']:
        s = {ga, gb}
        w = 1.0 if ten in ('xung', 'hại', 'hình', 'mộ') else 0.7
        if 'QS' in s and ('AN' in s or 'NC' in s): diem['A_to_chuc'] += w
        if 'AN' in s and ('TA' in s): diem['A_to_chuc'] += 0.5 * w
        if 'TT' in s and 'QS' in s: diem['C_tri_luc'] += w
        if 'TT' in s and 'TA' in s: diem['B_kinh_doanh'] += w
        if 'TA' in s and (3 in (a, b) or 0 in (a, b)) and 'TT' not in s: diem['B_kinh_doanh'] += 0.6 * w
        if 'TK' in s and 'TA' in s: diem['B_kinh_doanh'] += 0.4 * w; diem['D_the_luc'] += 0.4 * w
        if 'TK' in s and 'QS' in s: diem['D_the_luc'] += 0.5 * w; diem['A_to_chuc'] += 0.3 * w
        if 'TT' in s and 'AN' in s: diem['C_tri_luc'] += 0.6 * w; diem['A_to_chuc'] += 0.4 * w
    if nhom_chu_vi == 'TT': diem['C_tri_luc'] += 0.8
    if nhom_chu_vi == 'TA': diem['B_kinh_doanh'] += 0.5
    if nhom_chu_vi == 'TK' and not co('QS'): diem['D_the_luc'] += 0.6
    if co('QS') and co('AN'): diem['A_to_chuc'] += 0.5
    return max(diem, key=diem.get), diem, p

def phan_lop2(tru):
    """Bản 2: phe chủ (trụ ngày, giờ và chữ hợp đảng) chế chữ ở khách vị; nhóm bị chế và nhóm làm công quyết định lớp."""
    nc = tru[2][0]
    p = phan_tich(tru)
    hn = lambda c: HANH_CAN[CAN.index(c)]
    # chữ: (vị trí, can/chi, hành, nhóm)
    items = []
    for i, (c, z) in enumerate(tru):
        if i != 2: items.append((i, 'can', hn(c), NHOM[tt_can(nc, c)]))
        items.append((i, 'chi', hn(TANG[z][0]), NHOM[tt_chi(nc, z)]))
    chu = [x for x in items if x[0] in (2, 3)]
    khach = [x for x in items if x[0] in (0, 1)]
    # lực phe chủ: số chữ cùng hành hoặc sinh cho chữ chủ vị
    def luc(hanh, ds): return sum(1 for x in ds if x[2] == hanh or SINH[x[2]] == hanh)
    viec = []
    for w in chu:
        for t in khach:
            if KHAC[w[2]] == t[2] or any(q[0] in ('xung', 'hại', 'hình', 'mộ') and {q[1], q[2]} == {w[0], t[0]} and w[1] == 'chi' and t[1] == 'chi' for q in p['qh']):
                if luc(w[2], items) >= luc(t[2], items):
                    viec.append((w[3], t[3]))
    d = {'A_to_chuc': 0.0, 'B_kinh_doanh': 0.0, 'C_tri_luc': 0.0, 'D_the_luc': 0.0}
    for wg, tg in viec:
        if tg == 'QS': d['A_to_chuc'] += 1.0 if wg in ('AN', 'TK') else 0.5; d['C_tri_luc'] += 0.6 if wg == 'TT' else 0
        if tg == 'TA': d['B_kinh_doanh'] += 1.0 if wg in ('TT', 'QS', 'AN') else 0.4; d['D_the_luc'] += 0.6 if wg == 'TK' else 0
        if tg == 'AN': d['C_tri_luc'] += 0.7 if wg == 'TA' else 0.3
        if tg == 'TT': d['A_to_chuc'] += 0.5 if wg == 'AN' else 0
        if tg == 'TK': d['A_to_chuc'] += 0.5 if wg == 'QS' else 0
    if not viec:
        d['A_to_chuc'] += 0.5 if any(x[3] in ('QS', 'AN') for x in items) else 0
        d['D_the_luc'] += 0.5
    return max(d, key=d.get), d, viec
