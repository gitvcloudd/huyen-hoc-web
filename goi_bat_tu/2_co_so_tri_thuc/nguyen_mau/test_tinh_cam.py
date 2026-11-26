# -*- coding: utf-8 -*-
"""Kiểm ngoài mẫu TY-01/TY-02 trên mệnh lệ Lục thân cao cấp (tập khác với tập Manh phái dùng để dựng thẻ)."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from luc_than import loai_nam
from dac_trung import parse, CAN, CHI
D = json.load(open(os.path.join(H, '..', 'du_lieu', 'lttc_tinh_cam.json'), encoding='utf-8'))['ca']
LUC = [CAN[i % 10] + ' ' + CHI[i % 12] for i in range(60)]
BIEN = {'mac_dinh': None, 'LTTC': lambda g: ['Tài', 'Thực', 'Thương'] if g == 'nam' else ['Quan', 'Sát', 'Tài']}
for ten, f in BIEN.items():
    th = {}; nen = {}
    for ca in D:
        tru = parse(ca['tru']); sao = f(ca['gioi']) if f else None
        R = [loai_nam(tru, ca['gioi'], y, sao)[0] for y in LUC]
        for y, sk in ca['su_kien']:
            k = loai_nam(tru, ca['gioi'], y, sao)[0]
            nhom = 'xac_lap' if sk in ('ket_hon', 'dinh_hon', 'song_chung') else ('gap' if sk == 'gap_nguoi_yeu' else 'ket_thuc')
            th.setdefault(nhom, []).append(k)
            nen.setdefault(nhom, []).append((sum(r.startswith('TY-02') for r in R) / 60, sum(r.startswith('TY-01') for r in R) / 60, sum(bool(r) for r in R) / 60))
            if ten == 'mac_dinh': print(ca['id'], ca['gioi'], y, sk, '->', k or '-')
    print(f'\n== sao: {ten}')
    for nhom, ks in th.items():
        n = len(ks); b = nen[nhom]
        print(f"{nhom:9} n={n:2} | TY-02 {sum(k.startswith('TY-02') for k in ks):2} (nền {sum(x[0] for x in b)/n:.0%}) | TY-01 {sum(k.startswith('TY-01') for k in ks):2} (nền {sum(x[1] for x in b)/n:.0%}) | có tín hiệu bất kỳ {sum(bool(k) for k in ks):2} (nền {sum(x[2] for x in b)/n:.0%})")
