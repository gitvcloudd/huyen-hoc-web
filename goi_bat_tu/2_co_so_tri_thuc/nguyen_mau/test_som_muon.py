# -*- coding: utf-8 -*-
"""Kiểm TY-03/TY-04 (duyên sớm, muộn) bằng tuổi sự kiện xác lập đầu tiên trên mệnh lệ Lục thân cao cấp và Manh phái."""
import json, os, sys, re
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from dac_trung import parse, CAN, CHI, TANG
from to_cong import tt_can
D = json.load(open(os.path.join(H, '..', 'du_lieu', 'lttc_tinh_cam.json'), encoding='utf-8'))['ca']
cc = lambda y: CAN[(y - 4) % 10] + ' ' + CHI[(y - 4) % 12]
def sao(g, dn): return ['Tài', 'Thực', 'Thương'] if (g == 'nam' and dn == 'LTTC') else (['Quan', 'Sát', 'Tài'] if dn == 'LTTC' else (['Tài'] if g == 'nam' else ['Quan', 'Sát']))
def dac(tru, g, dn):
    nc = tru[2][0]; s = sao(g, dn)
    som = any(tt_can(nc, tru[i][0]) in s or tt_can(nc, TANG[tru[i][1]][0]) in s for i in (0, 1))
    tk_thang = tt_can(nc, TANG[tru[1][1]][0]) in ('Tỷ', 'Kiếp') and any(tt_can(nc, tru[i][0]) in ('Tỷ', 'Kiếp') for i in (0, 1, 3))
    return som, tk_thang
mau = []
for ca in D:
    tru = parse(ca['tru']); ev = [y for y, k in ca['su_kien'] if k in ('ket_hon', 'dinh_hon', 'song_chung', 'gap_nguoi_yeu')]
    if not ev: continue
    b0 = [y for y in range(1900, 2000) if cc(y) == ' '.join(tru[0])]
    t = [y - b for b in b0 for y in range(b + 14, b + 46) if cc(y) == ev[0]]
    if t: mau.append((ca['gioi'], tru, t[0]))
MP = json.load(open(os.path.join(H, '..', 'du_lieu', 'manh_phai_cases.json'), encoding='utf-8'))
for x in MP:
    if 3980 <= x['dong'] <= 4090:
        m = re.search(r'năm[^.]{0,40}?(\d+) tu', x['txt'])
        if m: mau.append((x['gioi'], parse(x['tru']), int(m.group(1))))
for dn in ('mặc định', 'LTTC'):
    a = [t for g, tr, t in mau if dac(tr, g, dn)[0]]; b = [t for g, tr, t in mau if not dac(tr, g, dn)[0]]
    c = [t for g, tr, t in mau if dac(tr, g, dn)[1]]
    f = lambda v: f'n={len(v)}, tuổi TB {sum(v)/len(v):.1f}' if v else 'n=0'
    print(f'sao {dn}: có sao ở năm/tháng ({f(a)}) | không ({f(b)}) | Tỷ Kiếp nguyệt lệnh lộ ({f(c)})')
