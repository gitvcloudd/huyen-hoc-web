# -*- coding: utf-8 -*-
"""Dịch mã (Manh phái) và không vong (có kiểm Giải Không) cho thẻ DC và tài liệu 10 (R12.6)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dac_trung import CAN, CHI, parse
from to_cong import LUC_HOP, BAN_HOP
from quan_he_chuan import quan_he

NHOM = [('Thân', 'Tý', 'Thìn'), ('Dần', 'Ngọ', 'Tuất'), ('Tỵ', 'Dậu', 'Sửu'), ('Hợi', 'Mão', 'Mùi')]
MA = {0: 1, 1: 0, 2: 3, 3: 2}
VI = ['năm', 'tháng', 'ngày', 'giờ']


def nhom_ma(z):
    for i, g in enumerate(NHOM):
        if z in g:
            return NHOM[MA[i]]


def dich_ma(tru, nam=None):
    chi = [z for c, z in tru]
    out = []
    for goc in (0, 2):
        ma = nhom_ma(chi[goc])
        for i, z in enumerate(chi):
            if i != goc and z in ma:
                bi_hop = [VI[k] for k, y in enumerate(chi) if k != i and frozenset((z, y)) in LUC_HOP]
                out.append({'goc': VI[goc], 'vi_tri': VI[i], 'chi': z, 'bi_hop': bi_hop})
        if nam and nam.split()[1] in ma:
            out.append({'goc': VI[goc], 'vi_tri': 'năm ' + nam, 'chi': nam.split()[1], 'bi_hop': []})
    return out


def khong_vong(tru):
    c, z = tru[2]
    idx = next(i for i in range(60) if CAN[i % 10] == c and CHI[i % 12] == z)
    s = idx - idx % 10
    kv = (CHI[(s + 10) % 12], CHI[(s + 11) % 12])
    trong = [VI[i] for i, (cc, zz) in enumerate(tru) if i != 2 and zz in kv]
    chi_tiet = []
    for i, (_, zz) in enumerate(tru):
        if i == 2 or zz not in kv:
            continue
        giai = []
        for j, (_, z2) in enumerate(tru):
            if j == i:
                continue
            qh = [x for x in quan_he(zz, z2) if x in ('xung', 'lục hợp', 'bán hợp', 'hình')]
            if qh:
                giai.append(f"{','.join(qh)} với trụ {VI[j]} ({z2})")
        chi_tiet.append({
            'tru': VI[i],
            'chi': zz,
            'giai_khong': giai,
            'trang_thai': 'đã giải không (còn dấu vết)' if giai else 'không vong chưa giải',
        })
    return {'khong_vong': kv, 'trong_la_so': trong, 'chi_tiet': chi_tiet}


if __name__ == '__main__':
    t = parse(sys.argv[1])
    print(dich_ma(t, sys.argv[2] if len(sys.argv) > 2 else None))
    print(khong_vong(t))
