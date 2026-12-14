# -*- coding: utf-8 -*-
"""Đặc trưng lục thân (hôn nhân) cho thẻ HN ở tài liệu 07 (R12.6).
Máy chỉ gắn nhãn cấu trúc; hỉ kỵ của cung do mô hình quyết theo dòng NỀN."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dac_trung import CAN, CHI, HANH_CAN, TANG, SINH, KHAC, tinh, parse
from to_cong import LUC_HOP, XUNG, HAI, HINH, BAN_HOP, CAN_HOP, tt_can
from quan_he_chuan import quan_he, PHA  # bộ quan hệ của bazi_calc.py

VI = ['năm', 'tháng', 'ngày', 'giờ']
LOC = {
    'Giáp': 'Dần', 'Ất': 'Mão', 'Bính': 'Tỵ', 'Đinh': 'Ngọ', 'Mậu': 'Tỵ',
    'Kỷ': 'Ngọ', 'Canh': 'Thân', 'Tân': 'Dậu', 'Nhâm': 'Hợi', 'Quý': 'Tý',
}


def sao_vi_tri(tru, nhom):
    """Các vị trí mang Thập Thần thuộc nhóm (can lộ, chi chính khí, chi tàng)."""
    nc = tru[2][0]
    out = []
    for i, (c, z) in enumerate(tru):
        if i != 2 and tt_can(nc, c) in nhom:
            out.append((VI[i], 'can', c))
        for j, t in enumerate(TANG[z]):
            if tt_can(nc, t) in nhom:
                out.append((VI[i], 'chi' if j == 0 else 'tàng', z + '/' + t))
    return out


def phu_tinh_nu(tru):
    """Bảng Nhâm Thiết Tiều (Trích Thiên Tủy, Nữ Mệnh): phu tinh theo vượng suy, trả về ứng viên kèm lý do."""
    f = tinh(tru)
    nh = f['nhat']
    quan = [h for h in KHAC if KHAC[h] == nh][0]
    me = [h for h in SINH if SINH[h] == nh][0]
    q, the = f['tl'][quan], f['tl'][nh] + f['tl'][me]
    if q >= 0.35 and the < 0.35:
        return ['Ấn'], 'Quan quá vượng, thân nhược: lấy Ấn hóa Quan làm phu tinh'
    if q >= 0.35:
        return ['Thực', 'Thương'], 'Quan quá vượng, thân không nhược: lấy Thực Thương chế Quan làm phu tinh'
    if q < 0.08 and f['tl'][KHAC[nh]] >= 0.12:
        return ['Tài'], 'Quan quá nhược hoặc vắng: lấy Tài sinh Quan làm phu tinh'
    if q < 0.08:
        return ['Quan', 'Sát', 'Ấn'], 'không có Quan, Tài cũng yếu: phu tinh mờ, mô hình tự xét'
    return ['Quan', 'Sát'], 'Quan vừa phải: phu tinh là Quan Sát'


def _chinh_thien_tai(nc, vt):
    """Phân biệt Chính Tài và Thiên Tài cho lá số nam (không gộp chung khi xét cấu trúc phối ngẫu)."""
    out = []
    nc_ad = CAN.index(nc) % 2
    for v, loai, x in vt:
        can_sao = x if loai == 'can' else x.split('/')[1]
        if tt_can(nc, can_sao) == 'Tài':
            loai_tai = 'Chính Tài' if (CAN.index(can_sao) % 2 != nc_ad) else 'Thiên Tài'
            out.append({'loai': loai_tai, 'tru': v, 'tang': loai, 'chu': x})
    return out


def hon_nhan(tru, gioi):
    nc, cung = tru[2][0], tru[2][1]
    if gioi == 'nam':
        sao, ly = ['Tài'], 'nam: Tài là sao vợ'
        if not sao_vi_tri(tru, sao):
            sao, ly = ['Thực', 'Thương'], 'nam không có Tài: lấy Thực Thương (Manh phái)'
    else:
        sao, ly = phu_tinh_nu(tru)

    qh = {VI[i]: quan_he(cung, tru[i][1]) for i in (0, 1, 3)}
    pha_cung = {v: [x for x in r if x in ('xung', 'hình', 'hại', 'phá', 'tự hình')] for v, r in qh.items()}
    pha_cung = {v: r for v, r in pha_cung.items() if r}
    hop_cung = {v: [x for x in r if 'hợp' in x] for v, r in qh.items()}
    hop_cung = {v: r for v, r in hop_cung.items() if r}

    vt = sao_vi_tri(tru, sao)
    tk_can = [(VI[i], c) for i, (c, z) in enumerate(tru) if i != 2 and tt_can(nc, c) in ('Tỷ', 'Kiếp')]
    tk_chi = [(VI[i], z) for i, (c, z) in enumerate(tru) if i != 2 and tt_can(nc, TANG[z][0]) in ('Tỷ', 'Kiếp')]
    tk = tk_can + tk_chi

    # Tỷ Kiếp tranh: đúng hàng và đúng giới (nam: Tỷ Kiếp khắc Tài; nữ: Tỷ Kiếp tranh hợp Quan/Sát)
    tranh = []
    for v, loai, x in vt:
        i = VI.index(v)
        if loai == 'can':
            for vk, ck in tk_can:
                k = VI.index(vk)
                if frozenset((ck, x)) in CAN_HOP:
                    tranh.append(f'{ck} ({vk}) hợp {x} ({v})')
                elif abs(k - i) == 1:
                    tranh.append(f'{ck} ({vk}) kề can {x} ({v})')
            if gioi == 'nam':
                for vk, zk in tk_chi:
                    k = VI.index(vk)
                    if k == i:
                        tranh.append(f'{zk} ({vk}) ngồi dưới {x} ({v})')
        elif v != 'ngày':
            z_sao = x.split('/')[0]
            if gioi == 'nam':
                if loai == 'chi':
                    for vk, zk in tk_chi:
                        k = VI.index(vk)
                        if abs(k - i) == 1:
                            tranh.append(f'{zk} ({vk}) kề chi {x} ({v})')
                for vk, ck in tk_can:
                    k = VI.index(vk)
                    if k == i:
                        tranh.append(f'{ck} ({vk}) cái đầu {x} ({v})')
            else:
                for vk, zk in tk_chi:
                    k = VI.index(vk)
                    if k != i and 'lục hợp' in quan_he(zk, z_sao):
                        tranh.append(f'{zk} ({vk}) lục hợp tranh {x} ({v})')

    # Xét cả chi chính khí và chi tàng khí (trung/dư khí) khi chi hợp với cung ngày
    sao_hop_cung = [
        f'{x} ({v}, {loai})' if loai == 'tàng' else f'{x} ({v})'
        for v, loai, x in vt
        if loai in ('chi', 'tàng') and v != 'ngày'
        and any('hợp' in r for r in quan_he(cung, x.split('/')[0]))
    ]
    sao_hop_nc = [f'{x} ({v})' for v, loai, x in vt if loai == 'can' and frozenset((nc, x)) in CAN_HOP]
    # Sao lộ bị can KHÁC (không phải Nhật chủ) hợp trói
    sao_bi_hop_khac = [
        f'{x} ({v}) bị {tru[k][0]} ({VI[k]}) hợp'
        for v, loai, x in vt if loai == 'can'
        for k in (0, 1, 3) if k != VI.index(v) and frozenset((tru[k][0], x)) in CAN_HOP
    ]
    sao_trong_cung = [x for v, loai, x in vt if v == 'ngày']
    sao_chi_tang = [f'{x} ({v})' for v, loai, x in vt if loai == 'tàng']
    chinh_thien_tai = _chinh_thien_tai(nc, vt) if gioi == 'nam' else []

    an_hop_cung = [VI[i] for i in (0, 1, 3) if tt_can(nc, TANG[tru[i][1]][0]) == 'Ấn' and 'lục hợp' in qh[VI[i]]]
    cung_tt = tt_can(nc, TANG[cung][0])

    goi_y = []
    tru_sao_hop_cung = {s.split('(')[1].split(',')[0].rstrip(')') for s in sao_hop_cung}
    if not pha_cung and not any(v for v in hop_cung if v not in tru_sao_hop_cung):
        goi_y.append('HN-01 ứng viên (cung an tĩnh)')

    sao_chi = {v for v, loai, x in vt if loai in ('chi', 'can', 'tàng')}
    pha_sao = {v: r for v, r in pha_cung.items() if v in sao_chi}
    pha_khac = {v: r for v, r in pha_cung.items() if v not in sao_chi}
    if pha_sao:
        goi_y.append('HN-02/04/06 cần xét hỉ kỵ (cung ' + '; '.join(f'{",".join(r)} trụ {v}' for v, r in pha_sao.items()) + ' nơi có sao: cung hỉ sao kỵ thì tốt, cung kỵ hoặc sao hỉ thì xấu)')
    if pha_khac:
        goi_y.append('HN-05 ứng viên (cung bị ' + '; '.join(f'{",".join(r)} trụ {v}' for v, r in pha_khac.items()) + ')')
    if tranh or len(tk) >= 3:
        goi_y.append('HN-07 ứng viên (Tỷ Kiếp ' + ('; '.join(tranh) if tranh else f'{len(tk)} vị trí') + ')')
    if sao_hop_cung or sao_hop_nc:
        goi_y.append('HN-08 ứng viên (sao hợp vào cung hoặc nhật chủ)')
    if an_hop_cung:
        goi_y.append('HN-09 ứng viên (cung lục hợp Ấn ở trụ ' + ','.join(an_hop_cung) + ')')
    che = (gioi == 'nam' and cung_tt in ('Tỷ', 'Kiếp')) or (gioi == 'nữ' and cung_tt in ('Thực', 'Thương'))
    if che and vt:
        goi_y.append('HN-02/03 ứng viên (cung chế sao; mô hình xét chế sạch hay không)')

    # TY-08 (Manh phái): ngày và giờ đều đúng Lộc vị hoặc Ấn (không phải bất kỳ Tỷ/Kiếp nào), và cung ngày không chứa sao
    lo_an = [i for i in (2, 3) if tru[i][1] == LOC.get(nc) or tt_can(nc, TANG[tru[i][1]][0]) == 'Ấn']
    if len(lo_an) == 2 and not sao_trong_cung:
        goi_y.append('TY-08 ứng viên (ngày giờ đều Lộc vị hoặc Ấn: thiên về tự lập, có thể độc thân lâu theo lựa chọn)')

    # TY-05: chỉ kích khi cung bị hợp ra ngoài (không phải sao) hoặc sao bị can KHÁC hợp trói; KHÔNG kích khi Nhật chủ tự hợp sao
    if (hop_cung and not sao_hop_cung) or sao_bi_hop_khac:
        goi_y.append('TY-05 ứng viên (cung bị hợp ra ngoài hoặc sao bị can khác hợp trói: quan hệ dễ kéo dài chưa chốt, chờ năm xung mở)')
    if vt and not sao_hop_cung and not sao_trong_cung and not sao_hop_nc:
        goi_y.append('TY-06 ứng viên (sao không nối với cung: có yêu đương, chuyển sang gắn bó lâu dài cần thời gian)')

    return {
        'sao': sao, 'ly_do_sao': ly, 'cung': cung, 'cung_thap_than': cung_tt, 'sao_vi_tri': vt,
        'sao_trong_cung': sao_trong_cung, 'quan_he_cung': qh, 'cung_bi_pha': pha_cung, 'cung_bi_hop': hop_cung,
        'ty_kiep': tk, 'tranh': tranh, 'sao_hop_cung': sao_hop_cung, 'sao_hop_nhat_chu': sao_hop_nc,
        'sao_bi_hop_khac': sao_bi_hop_khac, 'sao_chi_tang': sao_chi_tang, 'chinh_thien_tai': chinh_thien_tai,
        'goi_y': goi_y,
    }


def nam_dong(tru, gioi, nam_cc):
    """Năm (can chi) có làm động cung hoặc sao phối ngẫu không (bản cũ, giữ để so; dùng loai_nam cho TY-01, TY-02)."""
    nc, cung = tru[2][0], tru[2][1]
    c, z = nam_cc.split()
    sao = hon_nhan(tru, gioi)['sao']
    ly = []
    r = quan_he(cung, z)
    if r:
        ly.append('năm ' + ','.join(r) + ' cung')
    if tt_can(nc, c) in sao:
        ly.append('can năm là sao')
    if tt_can(nc, TANG[z][0]) in sao:
        ly.append('chi năm là sao')
    if frozenset((nc, c)) in CAN_HOP:
        ly.append('can năm hợp nhật chủ')
    return ly


if __name__ == '__main__':
    import json
    print(json.dumps(hon_nhan(parse(sys.argv[1]), sys.argv[2]), ensure_ascii=False, indent=1))


def nam_tinh_cam(tru, gioi, nam_cc, sao=None):
    """Manh phái (dòng 831–837): sao phối ngẫu là người yêu, cung phối ngẫu là vợ chồng.
    Năm động sao mà chưa động cung: chuyện yêu đương; sao và cung (hoặc nhật chủ) cùng động: quan hệ xác lập.
    Trả về (sao_manh, sao_phu, cung_dong). Sao mạnh: can, chi năm là sao, can năm hợp sao.
    Sao phụ: năm có quan hệ với chi chứa sao (rộng, chỉ dùng làm nguồn thứ hai)."""
    nc, cung = tru[2][0], tru[2][1]
    c, z = nam_cc.split()
    sao = sao or hon_nhan(tru, gioi)['sao']
    sd, sp, cd = [], [], []
    if tt_can(nc, c) in sao:
        sd.append('can năm là sao')
    if tt_can(nc, TANG[z][0]) in sao:
        sd.append('chi năm là sao')
    for i, (cc, zz) in enumerate(tru):
        if i != 2 and tt_can(nc, cc) in sao and frozenset((c, cc)) in CAN_HOP:
            sd.append(f'can năm hợp sao {cc} ({VI[i]})')
        if i != 2 and any(tt_can(nc, t) in sao for t in TANG[zz]):
            r = [x for x in quan_he(z, zz) if x != 'tự hình']
            if r:
                sp.append(f"năm {','.join(r)} {zz} ({VI[i]}) nơi chứa sao")
    r = quan_he(cung, z)
    if r:
        cd.append('năm ' + ','.join(r) + ' cung')
    if frozenset((nc, c)) in CAN_HOP:
        cd.append('can năm hợp nhật chủ')
    return sd, sp, cd


def loai_nam(tru, gioi, nam_cc, sao=None):
    """TY-02 xác lập: sao mạnh và cung (hoặc nhật chủ) cùng động; TY-01 yêu đương: sao mạnh động, cung chưa động."""
    sd, sp, cd = nam_tinh_cam(tru, gioi, nam_cc, sao)
    if sd and cd:
        return 'TY-02 xác lập', sd + cd
    if sd:
        return 'TY-01 yêu đương', sd + sp
    if cd and sp:
        return 'cung động, sao chỉ phụ (một nguồn)', cd + sp
    return '', []


def uu_tien(tru, gioi, nam_cc):
    """Năm TY-02 mà cung động bằng lục hợp, xung hoặc can năm hợp nhật chủ (động mạnh hơn bán hợp, hình, hại, phá)."""
    sd, sp, cd = nam_tinh_cam(tru, gioi, nam_cc)
    return bool(sd) and any(('lục hợp' in x or 'xung' in x or 'nhật chủ' in x) for x in cd)


def ty_le_nen(tru, gioi):
    from dac_trung import CAN, CHI
    L = [CAN[i % 10] + ' ' + CHI[i % 12] for i in range(60)]
    return sum(loai_nam(tru, gioi, y)[0].startswith('TY-02') for y in L) / 60
