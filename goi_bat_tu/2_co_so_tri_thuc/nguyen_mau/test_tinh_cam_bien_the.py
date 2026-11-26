# -*- coding: utf-8 -*-
"""So các biến thể tín hiệu năm tình cảm bằng phân vị trong 60 năm (50% = ngẫu nhiên). Chạy trong thư mục nguyen_mau."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); os.chdir(os.path.dirname(os.path.abspath(__file__)))
from luc_than import quan_he, hon_nhan, VI
from dac_trung import parse, CAN, CHI, TANG, HANH_CAN
from to_cong import tt_can, CAN_HOP
D = json.load(open('../du_lieu/lttc_tinh_cam.json', encoding='utf-8'))['ca']
D2 = json.load(open('../du_lieu/manh_phai_cases.json', encoding='utf-8'))
LUC = [CAN[i % 10] + ' ' + CHI[i % 12] for i in range(60)]
DOI = {'Giáp':['Hợi','Dần'],'Ất':['Mão','Mùi','Thìn'],'Bính':['Dần','Tỵ'],'Đinh':['Ngọ','Tuất','Mùi'],'Mậu':['Tỵ','Tuất','Thìn'],
       'Kỷ':['Ngọ','Mùi','Sửu'],'Canh':['Thân'],'Tân':['Dậu','Sửu'],'Nhâm':['Hợi','Thân'],'Quý':['Tý','Thìn','Sửu']}
KHO = {'Sửu':['Thân','Dậu'],'Thìn':['Hợi','Tý'],'Mùi':['Dần','Mão'],'Tuất':['Tỵ','Ngọ']}
hanh = lambda x: HANH_CAN[CAN.index(x)] if x in CAN else HANH_CAN[CAN.index(TANG[x][0])]
def diem(tru, gioi, y, sao, mo_rong):
    nc, cung = tru[2][0], tru[2][1]; c, z = y.split(); s = 0; k = 0
    if tt_can(nc, c) in sao: s += 1
    if tt_can(nc, TANG[z][0]) in sao: s += 1
    for i, (cc, zz) in enumerate(tru):
        if i == 2: continue
        if tt_can(nc, cc) in sao and frozenset((c, cc)) in CAN_HOP: s += 1
        if mo_rong and tt_can(nc, TANG[zz][0]) in sao:
            if [r for r in quan_he(z, zz) if r in ('xung', 'lục hợp', 'bán hợp')]: s += 1
            if zz in DOI.get(c, []): s += 1
            if z in KHO and zz in KHO[z]: s += 1
    if quan_he(cung, z): k += 1
    if frozenset((nc, c)) in CAN_HOP: k += 1
    if mo_rong and (hanh(c) == hanh(cung) or (z != cung and hanh(z) == hanh(cung))): k += 1
    if mo_rong and cung in DOI.get(c, []): k += 1
    return s, k
def chay(ds, sao_f, mo_rong, nhan):
    pts = []; hit = []; base = []
    for gioi, tru, y in ds:
        sao = sao_f(tru, gioi)
        sc = lambda yy: (lambda a: (min(a[0], 2) + min(a[1], 2)) + (2 if a[0] and a[1] else 0))(diem(tru, gioi, yy, sao, mo_rong))
        allv = [sc(x) for x in LUC]; v = sc(y)
        pts.append((sum(a < v for a in allv) + 0.5 * sum(a == v for a in allv)) / 60)
        both = lambda yy: all(diem(tru, gioi, yy, sao, mo_rong))
        hit.append(both(y)); base.append(sum(both(x) for x in LUC) / 60)
    n = len(ds)
    print(f"{nhan:34} n={n:2} | phân vị TB {sum(pts)/n:.0%} | cả sao và cung: {sum(hit)}/{n} nền {sum(base)/n:.0%}")
import re
mp = []
for x in D2:
    if not 3980 <= x['dong'] <= 4090: continue
    m = re.search(r'(' + '|'.join(CAN) + r') (' + '|'.join(CHI).replace('Tỵ', 'T[ịỵ]') + r') năm[^.]{0,40}?(\d+) tu', x['txt'])
    if m: mp.append((x['gioi'], parse(x['tru']), m.group(1) + ' ' + m.group(2).replace('Tị', 'Tỵ')))
xl = [(c['gioi'], parse(c['tru']), y) for c in D for y, k in c['su_kien'] if k in ('ket_hon', 'dinh_hon', 'song_chung')]
gp = [(c['gioi'], parse(c['tru']), y) for c in D for y, k in c['su_kien'] if k == 'gap_nguoi_yeu']
md = lambda t, g: hon_nhan(t, g)['sao']
lt = lambda t, g: ['Tài', 'Thực', 'Thương'] if g == 'nam' else ['Quan', 'Sát', 'Tài']
for nhan, ds in (('MP (dựng thẻ)', mp), ('LTTC xác lập', xl), ('LTTC gặp người yêu', gp)):
    for sn, sf in (('sao mặc định', md), ('sao LTTC', lt)):
        for mr in (False, True):
            chay(ds, sf, mr, f"{nhan} | {sn} | {'mở rộng' if mr else 'hẹp'}")
