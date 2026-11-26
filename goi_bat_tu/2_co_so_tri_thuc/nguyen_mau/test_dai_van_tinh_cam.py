# -*- coding: utf-8 -*-
"""Kiểm mức đại vận: vận chứa sự kiện xác lập có chạm sao hoặc cung phối ngẫu nhiều hơn các vận khác trong tuổi 15–45 không."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from luc_than import nam_tinh_cam, hon_nhan
from dac_trung import parse, CAN, CHI
D = json.load(open(os.path.join(H, '..', 'du_lieu', 'lttc_tinh_cam.json'), encoding='utf-8'))['ca']
cc = lambda y: CAN[(y - 4) % 10] + ' ' + CHI[(y - 4) % 12]
def nam_sinh(tru):
    return [y for y in range(1900, 2000) if cc(y) == tru[0][0] + ' ' + tru[0][1]]
for ten, sf in (('mặc định', None), ('LTTC', lambda g: ['Tài', 'Thực', 'Thương'] if g == 'nam' else ['Quan', 'Sát', 'Tài'])):
    trung = nen = n = 0
    for ca in D:
        if 'dai_van' not in ca: continue
        tru = parse(ca['tru']); sao = sf(ca['gioi']) if sf else None
        for y_cc, sk in ca['su_kien']:
            if sk not in ('ket_hon', 'dinh_hon', 'song_chung'): continue
            # chọn năm sinh và năm sự kiện sao cho tuổi 14–45
            ung = [(b, y) for b in nam_sinh(tru) for y in range(b + 14, b + 46) if cc(y) == y_cc]
            if not ung: continue
            b, y = ung[0]; tuoi = y - b
            vt = [(ca['khoi_van'] + 10 * i, v) for i, v in enumerate(ca['dai_van'])]
            van = [v for t, v in vt if t <= tuoi < t + 10]
            cac_van = [v for t, v in vt if t + 10 > 15 and t < 45]
            if not van: continue
            cham = lambda v: (lambda s: bool(s[0] or s[1]) and bool(s[2]))(nam_tinh_cam(tru, ca['gioi'], v, sao))
            trung += cham(van[0]); nen += sum(map(cham, cac_van)) / len(cac_van); n += 1
    print(f'sao {ten}: vận sự kiện chạm cả sao và cung {trung}/{n}; kỳ vọng ngẫu nhiên {nen:.1f}/{n}')
