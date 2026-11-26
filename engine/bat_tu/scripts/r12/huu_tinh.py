# -*- coding: utf-8 -*-
"""F14: hữu tình hay chiến giữa các chữ kề nhau; F19: Thập Thần bị hợp (giản lược)."""
from dac_trung import CAN, HANH_CAN, TANG, SINH, KHAC, tinh, parse
def hanh_chi(z): return HANH_CAN[CAN.index(TANG[z][0])]
def lien(a, b):
    if SINH[a] == b or SINH[b] == a: return 1
    if KHAC[a] == b or KHAC[b] == a: return -1
    return 0
def f14(tru):
    can = [HANH_CAN[CAN.index(c)] for c, z in tru]
    chi = [hanh_chi(z) for c, z in tru]
    s = 0; chi_tiet = []
    for i in range(3):
        for nm, x, y in (('can', can[i], can[i+1]), ('chi', chi[i], chi[i+1])):
            v = lien(x, y); s += v; chi_tiet.append((nm, i, v))
    for i in range(4):
        v = lien(can[i], chi[i]); s += v; chi_tiet.append(('trụ', i, v))
    return s, chi_tiet
def tt_hoa(tru):
    f = tinh(tru); s, _ = f14(tru)
    m = max(f['tl'].values())
    r = []
    if s >= 2 and m < 0.45: r.append('TT-01')
    if s <= -2 or (m >= 0.5 and s <= 0): r.append('TT-02')
    return r, s, m
