# -*- coding: utf-8 -*-
"""Nguyên mẫu đặc trưng cấu trúc F03-F09 và khớp thẻ tính cách TT (R12, chưa vào skill)."""
import sys
CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý']
CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi']
HANH_CAN = ['Mộc','Mộc','Hỏa','Hỏa','Thổ','Thổ','Kim','Kim','Thủy','Thủy']
TANG = {'Tý':['Quý'],'Sửu':['Kỷ','Quý','Tân'],'Dần':['Giáp','Bính','Mậu'],'Mão':['Ất'],'Thìn':['Mậu','Ất','Quý'],
        'Tỵ':['Bính','Mậu','Canh'],'Ngọ':['Đinh','Kỷ'],'Mùi':['Kỷ','Đinh','Ất'],'Thân':['Canh','Nhâm','Mậu'],
        'Dậu':['Tân'],'Tuất':['Mậu','Tân','Đinh'],'Hợi':['Nhâm','Giáp']}
LENH = {'Dần':'Mộc','Mão':'Mộc','Tỵ':'Hỏa','Ngọ':'Hỏa','Thân':'Kim','Dậu':'Kim','Hợi':'Thủy','Tý':'Thủy',
        'Thìn':'Thổ','Tuất':'Thổ','Sửu':'Thổ','Mùi':'Thổ'}
SINH = {'Mộc':'Hỏa','Hỏa':'Thổ','Thổ':'Kim','Kim':'Thủy','Thủy':'Mộc'}
KHAC = {'Mộc':'Thổ','Thổ':'Thủy','Thủy':'Hỏa','Hỏa':'Kim','Kim':'Mộc'}
XUNG = {frozenset(p) for p in [('Tý','Ngọ'),('Sửu','Mùi'),('Dần','Thân'),('Mão','Dậu'),('Thìn','Tuất'),('Tỵ','Hợi')]}
W_TANG = [1.0, 0.5, 0.3]

def he_so_mua(h, lenh):
    if h == lenh: return 1.2
    if SINH[lenh] == h: return 1.1
    if SINH[h] == lenh: return 1.0
    if KHAC[h] == lenh: return 0.9
    return 0.8

def tinh(tru):  # tru: list 4 (can, chi)
    lenh = LENH[tru[1][1]]
    diem = {h: 0.0 for h in SINH}
    for i, (c, z) in enumerate(tru):
        diem[HANH_CAN[CAN.index(c)]] += 1.0
        k = 2.0 if i == 1 else 1.0
        for j, t in enumerate(TANG[z]):
            diem[HANH_CAN[CAN.index(t)]] += W_TANG[j] * k
    for h in diem: diem[h] *= he_so_mua(h, lenh)
    tong = sum(diem.values())
    tl = {h: diem[h] / tong for h in diem}
    vg = max(tl, key=tl.get)
    chi = [z for c, z in tru]
    xung = [p for p in XUNG if p <= set(chi)]
    def co_thap(): # thấp thổ ở trụ ngày hoặc giờ, không bị xung
        out = []
        for i in (2, 3, 0, 1):
            z = chi[i]
            if z in ('Sửu', 'Thìn') and not any(z in p for p in xung):
                out.append((i, z))
        return out
    nhat = HANH_CAN[CAN.index(tru[2][0])]
    f = {'lenh': lenh, 'tl': tl, 'vg': vg, 'muc': tl[vg], 'xung': xung, 'thap': co_thap(), 'nhat': nhat,
         'tiet': tl[SINH[vg]], 'tiet2': tl[SINH[SINH[vg]]],
         'kich_khac': tl[[h for h in KHAC if KHAC[h] == vg][0]], 'kich_bi': tl[KHAC[vg]]}
    return f

MAU = {h: [x for x in SINH if SINH[x] == h][0] for h in SINH}

def thau(tru, hanh):
    return [i for i, (c, z) in enumerate(tru) if HANH_CAN[CAN.index(c)] == hanh]

def chi_co(tru, ds):
    return [i for i, (c, z) in enumerate(tru) if z in ds]

def khop(tru):
    f = tinh(tru); r = []
    tl = f['tl']; lenh = f['lenh']; mz = tru[1][1]
    khoi = {h: tl[h] + tl[MAU[h]] for h in tl}
    f['khoi'] = khoi
    mua_ha = lenh == 'Hỏa' or mz == 'Mùi'
    if max(tl.values()) < 0.36 and not f['xung'] and max(khoi.values()) < 0.6:
        r.append('TT-01')
    # Hỏa liệt
    f['ghi_chu_the'] = []
    if (tl['Hỏa'] >= 0.40 and (mua_ha or tl['Hỏa'] >= 0.45)) or (tl['Hỏa'] >= 0.33 and khoi['Hỏa'] >= 0.52 and mua_ha):
        if f['thap']:
            r.append('TT-03')
        else:
            kich = thau(tru, 'Thủy') + chi_co(tru, ['Tý', 'Hợi']) + thau(tru, 'Kim') + chi_co(tru, ['Thân', 'Dậu'])
            if kich:
                r.append('TT-04')
            else:
                f['ghi_chu_the'].append('Hỏa vượng không thấp thổ thu, chưa thấy Kim/Thủy kích (chưa đủ điều kiện TT-04)')
    # Thủy bôn
    if tl['Thủy'] >= 0.35 and khoi['Thủy'] >= 0.6:
        kich = thau(tru, 'Thổ') + chi_co(tru, ['Mùi', 'Tuất']) + thau(tru, 'Hỏa') + chi_co(tru, ['Ngọ', 'Tỵ'])
        moc_tiet = [i for i in thau(tru, 'Mộc') if tru[i][1] in ('Dần', 'Mão', 'Thìn', 'Hợi')] + chi_co(tru, ['Dần', 'Mão'])
        r.append('TT-06' if kich and not moc_tiet else 'TT-05')
    # Mộc tiết sang Hỏa
    if f['nhat'] == 'Mộc' and (mua_ha or tl['Hỏa'] > tl['Mộc']):
        cuu = thau(tru, 'Thủy') or chi_co(tru, ['Thìn'])
        r.append('TT-07' if cuu else 'TT-08')
    # Kim
    if f['nhat'] == 'Kim':
        if tl['Kim'] >= 0.30 and tl['Thủy'] >= 0.08: r.append('TT-09')
        elif tl['Thủy'] >= 0.35 and tl['Kim'] < 0.25: r.append('TT-10')
    # Thuận sinh: hành nhật chủ đắc lệnh, có đầu ra và bậc sau
    nh = f['nhat']
    if lenh == nh and (tl[SINH[nh]] >= 0.10) and (thau(tru, SINH[SINH[nh]]) or tl[SINH[SINH[nh]]] >= 0.08) and nh not in ('Hỏa', 'Thủy'):
        r.append('TT-11')
    return f, r

def parse(s):
    s = s.replace('Tị', 'Tỵ')
    p = s.replace('–', '-').split('-')
    return [(x.strip().split()[0], x.strip().split()[1]) for x in p]

if __name__ == '__main__':
    print(khop(parse(sys.argv[1]))[1])
