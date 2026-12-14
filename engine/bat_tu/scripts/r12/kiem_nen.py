# -*- coding: utf-8 -*-
"""Bước sau NỀN: mô hình chọn dụng, hỉ, kỵ (theo hành); script tính lại các mục phụ thuộc hỉ kỵ,
để mọi miền dùng chung một lựa chọn (tài liệu 06, 08, 09, 11; bản R12.6).
Dùng: python kiem_nen.py "Giáp Tuất - Nhâm Thân - Canh Ngọ - Canh Thìn" --dung Hỏa --hi Mộc,Thủy --ky Kim,Thổ"""
import sys, os, argparse, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from dac_trung import CAN, CHI, HANH_CAN, TANG, SINH, KHAC, tinh, parse
from quan_he_chuan import quan_he, CAN_HOP
from to_cong import tt_can
from cach import DUONG_NHAN_THANG

VI = ['năm', 'tháng', 'ngày', 'giờ']
MAU = {h: [x for x in SINH if SINH[x] == h][0] for h in SINH}
KHAC_BOI = {h: [x for x in KHAC if KHAC[x] == h][0] for h in KHAC}
hc = lambda c: HANH_CAN[CAN.index(c)]
hz = lambda z: hc(TANG[z][0])


def o(tru):
    """8 ô: (vị trí, loại, chữ, hành). Ô ngày-can là nhật chủ."""
    r = []
    for i, (c, z) in enumerate(tru):
        r.append((i, 'can', c, hc(c)))
        r.append((i, 'chi', z, hz(z)))
    return r


def ke(a, b):
    """Hai ô kề nhau: cùng trụ (can trên chi), hoặc cùng hàng ở hai trụ liền."""
    return (a[0] == b[0] and a[1] != b[1]) or (a[1] == b[1] and abs(a[0] - b[0]) == 1)


def kiem(tru, dung, hi, ky):
    f = tinh(tru)
    tl = f['tl']
    O = o(tru)
    nc_o = (2, 'can', tru[2][0], hc(tru[2][0]))
    res = {'T': [], 'K': [], 'CH': [], 'SK': [], 'F13': None, 'chu_gay_ra': {}}
    lk = max((tl[h] for h in ky), default=0)

    # T1: chính thần thất thế, tà khí cầm quyền
    ky_lenh = hz(tru[1][1]) in ky
    ky_ke = [x for x in O if x[3] in ky and ke(x, nc_o)]
    if tl[dung] < 0.5 * lk and ky_lenh and ky_ke:
        res['T'].append('T1')
        res['chu_gay_ra']['T1'] = [f'{x[2]} ({VI[x[0]]})' for x in ky_ke] + (['nguyệt lệnh ' + tru[1][1]] if ky_lenh else [])

    # T2: đề cương bị tổn, hoặc dụng thần chỉ ở trụ năm
    hai_lenh = [
        f'{tru[i][1]} ({VI[i]}): {",".join(r)}'
        for i in (0, 2, 3)
        for r in [[x for x in quan_he(tru[1][1], tru[i][1]) if x in ('xung', 'hình', 'hại', 'phá')]]
        if r
    ]
    dung_o = [x for x in O if x[3] == dung and x != nc_o]
    bi_xung = any('xung' in h for h in hai_lenh)
    if bi_xung or len(hai_lenh) >= 2 or (dung_o and all(x[0] == 0 for x in dung_o)):
        res['T'].append('T2')
        res['chu_gay_ra']['T2'] = hai_lenh or ['dụng thần chỉ ở trụ năm']

    # T3: dụng bị chữ kỵ kề khắc
    chan = [
        f'{y[2]} ({VI[y[0]]}) khắc {x[2]} ({VI[x[0]]})'
        for x in dung_o for y in O
        if y != nc_o and y[3] in ky and KHAC[y[3]] == dung and ke(x, y) and tl[y[3]] > tl[dung]
    ]
    if chan:
        res['T'].append('T3')
        res['chu_gay_ra']['T3'] = chan

    # T4: Thất Sát có lực mà không chế, không hóa, không Dương Nhận gánh, không bị hợp giữ
    nc = tru[2][0]
    sat = [x for x in O if x != nc_o and tt_can(nc, x[2] if x[1] == 'can' else TANG[x[2]][0]) == 'Sát']
    # Xét cả can lộ và bản khí / trung khí tàng can cho Thực, Thương, Ấn
    tat_ca_can = [c for i, (c, _) in enumerate(tru) if i != 2] + [t for _, z in tru for t in TANG[z][:2]]
    co_che = any(tt_can(nc, t) in ('Thực', 'Thương') for t in tat_ca_can)
    co_an = any(tt_can(nc, t) == 'Ấn' for t in tat_ca_can)
    co_nhan = DUONG_NHAN_THANG.get(nc) in [z for _, z in tru]
    sat_can = [x for x in sat if x[1] == 'can']
    sat_chi = [x for x in sat if x[1] == 'chi']
    sat_bi_hop_het = bool(sat_can) and not sat_chi and all(
        any(k != x[0] and frozenset((tru[k][0], x[2])) in CAN_HOP for k in range(4))
        for x in sat_can
    )
    if sat and tl[KHAC_BOI[hc(nc)]] >= 0.15 and not co_che and not co_an and not co_nhan and not sat_bi_hop_het:
        res['T'].append('T4')
        res['chu_gay_ra']['T4'] = [f'{x[2]} ({VI[x[0]]})' for x in sat]

    # T5, T6
    am = sum(CAN.index(c) % 2 for c, z in tru) + sum(CHI.index(z) % 2 for c, z in tru)
    if am in (0, 8):
        res['T'].append('T5')
    if (tl['Hỏa'] < 0.05 and tl['Thủy'] >= 0.35) or (tl['Thủy'] < 0.05 and tl['Hỏa'] >= 0.40):
        res['T'].append('T6')

    # K1: dụng vô căn không được sinh, HOẶC mọi vị trí dụng thần đều bị kỵ thần hợp trói / xung phá
    sinh_ke = [y for x in dung_o for y in O if y[3] == MAU[dung] and ke(x, y)]
    ly_k1 = []
    if tl[dung] < 0.08 and not sinh_ke:
        ly_k1.append('dụng thần yếu và không được sinh kề')
    if dung_o:
        bi_troi = []
        for x in dung_o:
            if x[1] == 'can':
                hop_ky = [f'{y[2]} ({VI[y[0]]}) hợp trói {x[2]} ({VI[x[0]]})' for y in O
                          if y[1] == 'can' and y[0] != x[0] and y[3] in ky and frozenset((x[2], y[2])) in CAN_HOP]
                if hop_ky:
                    bi_troi.extend(hop_ky)
            else:
                xung_ky = [f'{y[2]} ({VI[y[0]]}) xung phá {x[2]} ({VI[x[0]]})' for y in O
                           if y[1] == 'chi' and y[0] != x[0] and y[3] in ky and 'xung' in quan_he(x[2], y[2])]
                if xung_ky:
                    bi_troi.extend(xung_ky)
        if len(bi_troi) >= len(dung_o):
            ly_k1.extend(bi_troi)
    if ly_k1:
        res['K'].append('K1')
        res['chu_gay_ra']['K1'] = sorted(set(ly_k1))

    # F13: dụng thần nhiều (TT-17)
    if len(set([dung] + list(hi))) >= 4 or len(dung_o) >= 5:
        res['F13'] = 'TT-17 ứng viên (hỉ dụng phân tán từ bốn hành hoặc dụng thần xuất hiện từ năm ô)'

    # CH: so lực phe hỉ dụng với phe kỵ; luôn xếp được một mức
    phe_hi = tl[dung] + sum(tl[h] for h in hi if h != dung)
    phe_ky = sum(tl[h] for h in ky)
    r = phe_hi / phe_ky if phe_ky else 9
    hi_ke = [y for x in dung_o for y in O if y[3] in hi and ke(x, y)]
    res['ty_le_hi_ky'] = round(r, 2)
    if r >= 0.8 and (hi_ke or tl[dung] >= 0.15):
        res['CH'].append('CH-01')
    elif r <= 0.35 and f['xung']:
        res['CH'].append('CH-02')
    else:
        res['CH'].append('CH-03')

    # SK-03: hành vượng khắc ngược hành đáng lẽ khắc nó; SK-04: kỵ ở chi khắc hành yếu (có xét chữ hỉ/dụng chế bớt)
    phe_tot = set([dung] + list(hi))
    for h in tl:
        if tl[h] >= 0.40 and tl[KHAC_BOI[h]] < 0.10:
            res['SK'].append(f'SK-03: {h} vượng, {KHAC_BOI[h]} yếu (vùng của {KHAC_BOI[h]})')
    for x in O:
        if x[1] == 'chi' and x[3] in ky and tl[KHAC[x[3]]] < 0.15:
            bi_che = any(
                y[1] == 'chi' and y[0] != x[0] and y[3] in phe_tot
                and any(q in ('xung', 'lục hợp') for q in quan_he(x[2], y[2]))
                for y in O
            )
            if bi_che and tl[x[3]] < 0.18:
                continue
            ghi = ' (đã có chữ hỉ/dụng chế bớt)' if bi_che else ''
            res['SK'].append(f'SK-04: kỵ {x[3]} ở {x[2]} ({VI[x[0]]}) khắc {KHAC[x[3]]} yếu (vùng của {KHAC[x[3]]}){ghi}')
    res['SK'] = sorted(set(res['SK']))

    n = len(res['T']) + len(res['K'])
    res['TT02'] = 'TT-02 có hiệu lực (từ hai mục)' if n >= 2 else ('một điểm nghẽn' if n == 1 else 'không')
    return res


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('tru')
    ap.add_argument('--dung', required=True)
    ap.add_argument('--hi', default='')
    ap.add_argument('--ky', default='')
    a = ap.parse_args()
    sp = lambda s: [x.strip() for x in s.split(',') if x.strip()]
    print(json.dumps(kiem(parse(a.tru), a.dung, sp(a.hi), sp(a.ky)), ensure_ascii=False, indent=1))
