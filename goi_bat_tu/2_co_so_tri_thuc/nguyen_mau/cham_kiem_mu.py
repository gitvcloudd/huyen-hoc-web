# -*- coding: utf-8 -*-
"""Chấm phép kiểm mù năm tình cảm: mỗi mục chọn 2 năm trong khung 5 năm; trúng nếu có năm thật trong 2 năm chọn.
Dùng: python cham_kiem_mu.py tra_loi.json [tra_loi2.json ...]   (không đối số: chỉ in mức ngẫu nhiên và quy tắc máy)"""
import json, os, sys, random
from math import comb
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
K = {k['id']: k for k in json.load(open(os.path.join(H, '..', 'du_lieu', 'dap_an_kiem_mu.json'), encoding='utf-8'))}
L = {x['id']: x for x in json.load(open(os.path.join(H, '..', 'du_lieu', 'lttc_tinh_cam.json'), encoding='utf-8'))['ca']}
ngau = {i: 1 - comb(5 - len(k['nam_that']), 2) / comb(5, 2) for i, k in K.items()}
def cham(chon, ten):
    t = [i for i in K if i in chon and set(chon[i][:2]) & set(K[i]['nam_that'])]
    t1 = [i for i in K if i in chon and chon[i][0] in K[i]['nam_that']]
    n = len([i for i in K if i in chon]); kv = sum(ngau[i] for i in K if i in chon)
    print(f'{ten:28} trúng {len(t):2}/{n} (ngẫu nhiên kỳ vọng {kv:.1f}); năm xếp thứ nhất trúng {len(t1)}/{n} (ngẫu nhiên {sum(len(K[i]["nam_that"])/5 for i in K if i in chon):.1f})')
    return t
# quy tắc máy: điểm tín hiệu (sao LTTC, hẹp), hòa điểm thì bốc ngẫu nhiên, lấy trung bình 200 lần
from dac_trung import parse, CAN, CHI
from luc_than import nam_tinh_cam
cc = lambda y: CAN[(y - 4) % 10] + ' ' + CHI[(y - 4) % 12]
def diem(i, y):
    ca = L[K[i]['ca']]; g = ca['gioi']; sao = ['Tài', 'Thực', 'Thương'] if g == 'nam' else ['Quan', 'Sát', 'Tài']
    sd, sp, cd = nam_tinh_cam(parse(ca['tru']), g, cc(y), sao)
    return 2 * (bool(sd) and bool(cd)) + len(sd) + len(cd) + 0.5 * len(sp)
tb = 0
for s in range(200):
    r = random.Random(s); ch = {i: sorted(K[i]['khung'], key=lambda y: (-diem(i, y), r.random()))[:2] for i in K}
    tb += sum(bool(set(ch[i]) & set(K[i]['nam_that'])) for i in K) / 200
print(f'{"quy tắc máy (trung bình)":28} trúng {tb:.1f}/{len(K)} (ngẫu nhiên kỳ vọng {sum(ngau.values()):.1f})')
for f in sys.argv[1:]:
    a = {x['id']: x['chon'] for x in json.load(open(f, encoding='utf-8'))}
    cham(a, os.path.basename(f))
