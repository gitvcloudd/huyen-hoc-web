# -*- coding: utf-8 -*-
"""F14: hữu tình hay chiến giữa các chữ kề nhau (R12.6, có hình xung hại phá hợp địa chi và phân biệt cái đầu / tiệt cước)."""
from dac_trung import CAN, HANH_CAN, TANG, SINH, KHAC, MAU, tinh, parse
from quan_he_chuan import quan_he, CAN_HOP


def hanh_chi(z):
    return HANH_CAN[CAN.index(TANG[z][0])]


def lien(a, b):
    if SINH[a] == b or SINH[b] == a:
        return 1
    if KHAC[a] == b or KHAC[b] == a:
        return -1
    return 0


def _diem_chi_ke(za, zb):
    qh = quan_he(za, zb)
    if 'xung' in qh:
        return -2, 'chi_xung'
    if 'hình' in qh and 'hại' in qh:
        return -2, 'chi_hinh_hai'
    if any(x in qh for x in ('hình', 'hại', 'tự hình')):
        return -1, 'chi_' + '_'.join(x for x in qh if x in ('hình', 'hại', 'tự hình'))
    if 'phá' in qh and not any('hợp' in x for x in qh):
        return -1, 'chi_pha'
    if 'lục hợp' in qh or 'bán hợp' in qh:
        return 1, 'chi_hop'
    return lien(hanh_chi(za), hanh_chi(zb)), 'chi'


def f14(tru):
    can = [HANH_CAN[CAN.index(c)] for c, z in tru]
    chi = [hanh_chi(z) for c, z in tru]
    s = 0
    chi_tiet = []
    for i in range(3):
        ca, cb = tru[i][0], tru[i + 1][0]
        if frozenset((ca, cb)) in CAN_HOP:
            vc, lbl_c = 1, 'can_hop'
        else:
            vc, lbl_c = lien(can[i], can[i + 1]), 'can'
        s += vc
        chi_tiet.append((lbl_c, i, vc))

        vz, lbl_z = _diem_chi_ke(tru[i][1], tru[i + 1][1])
        s += vz
        chi_tiet.append((lbl_z, i, vz))

    for i in range(4):
        if SINH[can[i]] == chi[i] or SINH[chi[i]] == can[i]:
            v, lbl = 1, 'trụ_sinh'
        elif KHAC[can[i]] == chi[i]:
            v, lbl = -1, 'cái_đầu'
        elif KHAC[chi[i]] == can[i]:
            v, lbl = -1, 'tiệt_cước'
        else:
            v, lbl = 0, 'trụ_bình'
        s += v
        chi_tiet.append((lbl, i, v))
    return s, chi_tiet


def tt_hoa(tru):
    """Chỉ xác nhận TT-01 khi đồng thuận với dac_trung.khop (không xung, không hành lệch);
    KHÔNG tự gán TT-02 sớm trước bước NỀN (TT-02 thuộc kiem_nen.py)."""
    f = tinh(tru)
    s, _ = f14(tru)
    tl = f['tl']
    m = max(tl.values())
    khoi = {h: tl[h] + tl[MAU[h]] for h in tl}
    r = []
    if s >= 2 and m < 0.36 and not f['xung'] and max(khoi.values()) < 0.60:
        r.append('TT-01')
    return r, s, m
