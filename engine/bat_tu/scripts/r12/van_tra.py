# -*- coding: utf-8 -*-
import sys; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from van_bang import V
from to_cong import tt_can, tt_chi
NHOM7 = {'Tỷ':'TK','Kiếp':'TK','Thực':'TH','Thương':'TG','Tài':'TA','Quan':'QU','Sát':'SA','Ấn':'AN'}
BY = {m: (ten, d, ng) for m, ten, d, ng in V}
def tra(nc, can_chi, ma):
    ten, d, ng = BY[ma]; c, z = can_chi.split()
    out = []
    for g in (NHOM7[tt_can(nc, c)], NHOM7[tt_chi(nc, z)]):
        out.append((g, 'thuận' if g in d['hi'] else 'nghịch' if g in d['ky'] else 'không kỵ' if g in d.get('khong_ky', []) else 'trung tính'))
    return out
if __name__ == '__main__':
    for dv in ['Mậu Ngọ','Kỷ Mùi','Canh Thân','Tân Dậu','Nhâm Tuất','Quý Hợi']:
        print(dv, tra('Đinh', dv, 'LK-6'))
