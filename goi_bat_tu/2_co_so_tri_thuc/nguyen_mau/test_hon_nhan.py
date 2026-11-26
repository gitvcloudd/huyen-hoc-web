# -*- coding: utf-8 -*-
"""Kiểm đặc trưng hôn nhân trên mệnh lệ Manh phái (nhãn đọc tay từ lời sách, không chỉnh thẻ theo kết quả)."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from luc_than import hon_nhan, nam_dong, quan_he, loai_nam
from dac_trung import parse, CAN, CHI
D = {x['dong']: x for x in json.load(open(os.path.join(H, '..', 'du_lieu', 'manh_phai_cases.json'), encoding='utf-8'))}
NHAN = {'tot': [3648, 3652, 3669], 'vua': [3697, 3720, 3804, 4001],
        'xau': [378, 664, 682, 686, 690, 1056, 1278, 1404, 1784, 2159, 3701, 3715, 3743, 3773, 3778, 3788,
                3792, 3796, 3809, 3819, 3845, 3863, 3907, 4109],
        'doc_than': [3903, 3911, 3946, 3950, 3954, 3958, 3966]}
def co(g, ma): return any(x.startswith(ma) for x in g)
print('nhãn      n  HN-05  HN-07  HN-02/04/06  HN-01  TY-08')
for k, ds in NHAN.items():
    g = [hon_nhan(parse(D[d]['tru']), D[d]['gioi'])['goi_y'] for d in ds]
    print(f"{k:9}{len(ds):3}" + ''.join(f"{sum(co(x, m) for x in g):7}" for m in ('HN-05', 'HN-07', 'HN-02/04/06', 'HN-01', 'TY-08')))
# thời điểm kết hôn: năm can chi ghi trong lời sách
LUC = [CAN[i % 10] + ' ' + CHI[i % 12] for i in range(60)]
trung = tong = 0; nen = []; ty02 = []; n02 = []; n01 = []
for d in range(3980, 4090):
    if d not in D: continue
    t = D[d]['txt']
    m = re.search(r'(' + '|'.join(CAN) + r') (' + '|'.join(CHI).replace('Tỵ', 'T[ịỵ]') + r') năm[^.]{0,40}?(\d+) tu', t)
    if not m: continue
    nam = m.group(1) + ' ' + m.group(2).replace('Tị', 'Tỵ'); tru = parse(D[d]['tru']); gioi = D[d]['gioi']
    ly = nam_dong(tru, gioi, nam); tong += 1; trung += bool(ly)
    nen.append(sum(bool(nam_dong(tru, gioi, y)) for y in LUC) / 60)
    ty = loai_nam(tru, gioi, nam)[0]; ty02.append(ty.startswith('TY-02'))
    R = [loai_nam(tru, gioi, y)[0] for y in LUC]
    n02.append(sum(r.startswith('TY-02') for r in R) / 60); n01.append(sum(r.startswith('TY-01') for r in R) / 60)
    print(d, gioi, D[d]['tru'], '| kết hôn', nam, m.group(3), 'tuổi |', ly or 'KHÔNG KHỚP')
if tong:
    print(f'năm kết hôn khớp ít nhất một tín hiệu: {trung}/{tong}; tỷ lệ nền (năm bất kỳ khớp): {sum(nen)/len(nen):.0%}')
    print(f'năm kết hôn là TY-02 (sao mạnh và cung cùng động): {sum(ty02)}/{tong}; nền TY-02 {sum(n02)/len(n02):.0%}; nền TY-01 {sum(n01)/len(n01):.0%}')
