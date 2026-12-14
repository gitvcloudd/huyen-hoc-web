# -*- coding: utf-8 -*-
"""Liệt kê ứng viên cách cục và loại cách theo Tử Bình Chân Thuyên (R12.6, có Dương Nhận và tra mã tất định)."""
from dac_trung import CAN, HANH_CAN, TANG, SINH, KHAC, tinh, parse
from to_cong import tt_can, tt_chi

TEN = {
    'Tỷ': 'Lộc Kiếp', 'Kiếp': 'Lộc Kiếp', 'Thực': 'Thực Thần',
    'Thương': 'Thương Quan', 'Tài': 'Tài', 'Quan': 'Chính Quan',
    'Sát': 'Thất Sát', 'Ấn': 'Ấn',
}
DUONG_NHAN_THANG = {
    'Giáp': 'Mão', 'Bính': 'Ngọ', 'Mậu': 'Ngọ', 'Canh': 'Dậu', 'Nhâm': 'Tý',
}


def tt_can_10(nc, c):
    """Trả về đủ 10 Thập Thần (giữ phân biệt Chính/Thiên Tài và Chính/Thiên Ấn)."""
    hn = HANH_CAN[CAN.index(nc)]
    hc = HANH_CAN[CAN.index(c)]
    khac_ad = (CAN.index(nc) % 2) != (CAN.index(c) % 2)
    if hc == hn:
        return 'Kiếp Tài' if khac_ad else 'Tỷ Kiên'
    if SINH[hn] == hc:
        return 'Thương Quan' if khac_ad else 'Thực Thần'
    if KHAC[hn] == hc:
        return 'Chính Tài' if khac_ad else 'Thiên Tài'
    if KHAC[hc] == hn:
        return 'Chính Quan' if khac_ad else 'Thất Sát'
    return 'Chính Ấn' if khac_ad else 'Thiên Ấn'


def la_duong_nhan_thang(nc, mz):
    """Kiểm chi tháng có phải Nguyệt Nhận của Dương can hay không."""
    return DUONG_NHAN_THANG.get(nc) == mz


def cach_ban_khi(tru):
    """Lấy cách theo bản khí chi tháng (có phân biệt Dương Nhận với Lộc Kiếp)."""
    nc, mz = tru[2][0], tru[1][1]
    bk = TANG[mz][0]
    if la_duong_nhan_thang(nc, mz) and tt_can(nc, bk) == 'Kiếp':
        return 'Dương Nhận'
    return TEN[tt_can(nc, bk)]


def cach_chinh(tru):
    nc = tru[2][0]
    mz = tru[1][1]
    thau = [c for i, (c, z) in enumerate(tru) if i != 2]
    # Dương Nhận ở nguyệt lệnh (Giáp-Mão, Bính-Ngọ, Canh-Dậu, Nhâm-Tý; Mậu-Ngọ khi Kỷ thấu mà Đinh không thấu)
    if la_duong_nhan_thang(nc, mz):
        bk = TANG[mz][0]
        if tt_can(nc, bk) == 'Kiếp':
            return 'Dương Nhận', bk, ('dương nhận thấu' if bk in thau else 'dương nhận bản khí')
        # Mậu sinh Ngọ: Đinh (Chính Ấn) bản khí, Kỷ (Kiếp/Nhận) trung khí
        if 'Kỷ' in thau and 'Đinh' not in thau:
            return 'Dương Nhận', 'Kỷ', 'dương nhận thấu'
    # ưu tiên tàng can của chi tháng thấu ra can (theo thứ tự bản, trung, dư)
    for t in TANG[mz]:
        if t in thau:
            return TEN[tt_can(nc, t)], t, 'thấu'
    return TEN[tt_can(nc, TANG[mz][0])], TANG[mz][0], 'bản khí'


def ung_vien(tru):
    nc = tru[2][0]
    f = tinh(tru)
    cach, chu, cachlay = cach_chinh(tru)
    tl = f['tl']
    hn = HANH_CAN[CAN.index(nc)]
    mau = [h for h in SINH if SINH[h] == hn][0]
    h_tt = SINH[hn]
    h_tai = KHAC[hn]
    h_qs = [h for h in KHAC if KHAC[h] == hn][0]
    than = tl[hn] + tl[mau]
    trang = 'thân cường' if than >= 0.45 else ('thân nhược' if than < 0.35 else 'thân vừa')
    thau = {tt_can(nc, c) for i, (c, z) in enumerate(tru) if i != 2}
    # Cũng xét chính khí chi trụ khác (phục vụ nhận diện Nhận gánh Sát, Sát Thực, v.v.)
    chi_chinh = {tt_can(nc, TANG[z][0]) for _, z in tru}
    co_duong_nhan = DUONG_NHAN_THANG.get(nc) in [z for _, z in tru]
    co = lambda *ks: any(k in thau for k in ks)
    co_cuc = lambda *ks: any((k in thau or k in chi_chinh) for k in ks)

    uv = []
    ma = []

    def them(m, ten):
        if ten not in uv:
            uv.append(ten)
        if m not in ma:
            ma.append(m)

    if cach == 'Dương Nhận':
        if co('Quan') and co('Sát'):
            them('DN-4', 'Dương Nhận có Quan Sát cùng xuất')
        elif co('Quan'):
            them('DN-1', 'Dương Nhận dụng Quan')
        elif co('Sát') or co_cuc('Sát'):
            if tl[h_qs] >= 0.25:
                them('DN-3', 'Dương Nhận dụng Sát, Sát quá nặng')
            else:
                them('DN-2', 'Dương Nhận dụng Sát, Sát không quá vượng')
        elif co_cuc('Quan'):
            them('DN-1', 'Dương Nhận dụng Quan')
    elif cach == 'Lộc Kiếp':
        if co('Quan') and co('Sát'):
            them('LK-7', 'Lộc Kiếp có Quan Sát cùng thấu')
        elif co('Quan'):
            them('LK-1', 'Lộc Kiếp dụng Quan có Ấn hộ' if co_cuc('Ấn') else 'Lộc Kiếp dụng Quan')
        if co('Sát') and co_cuc('Thực', 'Thương') and not co('Quan'):
            if tl[h_tt] >= tl[h_qs]:
                them('LK-4', 'Lộc Kiếp dụng Sát Thực chế, Thực trọng Sát khinh')
            else:
                them('LK-5', 'Lộc Kiếp dụng Sát Thực chế, Thực khinh Sát trọng')
        if co('Tài'):
            if co('Thực', 'Thương'):
                if tl[h_tai] + tl[h_tt] >= 0.30:
                    them('LK-2', 'Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nặng')
                else:
                    them('LK-3', 'Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nhẹ')
            else:
                them('LK-3', 'Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nhẹ')
        if co('Thực', 'Thương') and not co('Tài', 'Quan', 'Sát'):
            them('LK-6', 'Lộc Kiếp dụng Thực Thương')
    elif cach == 'Ấn':
        if co('Quan', 'Sát'):
            if co('Thực', 'Thương'):
                them('AN-2', 'Ấn dụng Quan kèm Thương Thực')
            else:
                them('AN-1', 'Ấn dụng Quan, Quan lộ Ấn trọng' if trang != 'thân nhược' else 'Ấn dụng Quan')
        if co('Tài'):
            if tl[mau] >= tl[h_tai]:
                them('AN-3', 'Ấn nhiều gặp Tài, Tài căn khinh')
            else:
                them('AN-4', 'Ấn khinh Tài trọng')
        if co('Thực', 'Thương') and trang == 'thân cường':
            them('AN-5', 'Ấn cách, thân Ấn đều vượng, dùng Thực Thương tiết')
    elif cach == 'Tài':
        if co('Quan') and co('Thực'):
            them('TA-2', 'Tài sinh Quan kèm Thực phá cục')
        elif co('Quan'):
            them('TA-1', 'Tài vượng sinh Quan')
        if co('Sát') and co('Ấn'):
            them('TA-10', 'Tài dụng Sát Ấn')
        elif co('Sát'):
            them('TA-9', 'Tài đới Thất Sát')
        if co('Thực', 'Thương') and co('Ấn'):
            them('TA-7', 'Tài dụng Thực Ấn')
        elif co('Thương') and not co('Thực'):
            them('TA-8', 'Tài đới Thương Quan')
        elif co('Thực', 'Thương'):
            if trang == 'thân nhược':
                them('TA-3', 'Tài dụng Thực sinh, Tài Thực trọng thân khinh')
            else:
                them('TA-4', 'Tài dụng Thực sinh, Tài Thực khinh thân trọng')
        if co('Ấn') and not co('Sát') and not co('Thực', 'Thương'):
            if trang == 'thân nhược':
                them('TA-6', 'Tài cách bội Ấn, thân nhược')
            else:
                them('TA-5', 'Tài cách bội Ấn')
        if trang == 'thân nhược' and not ma:
            them('TA-11', 'Tài vượng thân nhược')
        elif trang == 'thân nhược':
            them('TA-11', 'Tài vượng thân nhược')
    elif cach == 'Thực Thần':
        if co('Sát') and co('Ấn'):
            them('TH-3', 'Thực dụng Sát Ấn')
        elif co('Sát'):
            them('TH-4', 'Thực thương mang Sát')
        if co('Tài') and co('Ấn'):
            them('TH-6', 'Thực thần mang Ấn, thấu Tài giải')
        elif co('Tài'):
            if tl[h_tai] + tl[h_tt] >= 0.35 and trang == 'thân nhược':
                them('TH-2', 'Thực thần sinh Tài, Tài Thực trọng')
            else:
                them('TH-1', 'Thực thần sinh Tài, Tài Thực khinh')
        elif co('Ấn'):
            them('TH-5', 'Thực thần quá vượng mang Ấn')
    elif cach == 'Thương Quan':
        if co('Sát') and co('Ấn'):
            them('TG-4', 'Thương quan dụng Sát Ấn')
        elif co('Sát'):
            them('TG-5', 'Thương quan mang Sát, Sát căn trọng')
        elif co('Quan'):
            them('TG-6', 'Thương quan dụng Quan')
        if co('Ấn') and not co('Sát'):
            them('TG-3', 'Thương quan bội Ấn')
        if co('Tài'):
            if trang == 'thân nhược':
                them('TG-1', 'Thương quan dụng Tài, Tài vượng thân nhẹ')
            else:
                them('TG-2', 'Thương quan dụng Tài, thân cường Tài nhẹ')
    elif cach == 'Chính Quan':
        if co('Thực', 'Thương') and co_cuc('Ấn'):
            them('CQ-3', 'Chính Quan kèm Thương Thực, dụng Ấn chế')
        elif trang == 'thân nhược' or tl[h_qs] >= 0.25:
            them('CQ-1', 'Chính Quan dụng Tài Ấn, thân hơi nhược')
        else:
            them('CQ-2', 'Chính Quan dụng Tài Ấn, Quan hơi nhẹ')
    elif cach == 'Thất Sát':
        if co('Thực', 'Thương'):
            if tl[h_qs] > tl[h_tt] + 0.08:
                them('SA-1', 'Sát dụng Thực chế, Sát trọng Thực khinh')
            elif tl[h_tt] > tl[h_qs] + 0.08:
                them('SA-2', 'Sát dụng Thực chế, Sát khinh Thực trọng')
            else:
                them('SA-3', 'Sát dụng Thực chế, Sát Thực quân bình mà thân nhược')
        if co('Ấn'):
            them('SA-4', 'Sát dụng Ấn thụ')
        if co_duong_nhan and not co('Thực', 'Thương'):
            them('SA-6', 'Sát không Thực chế, dụng Nhận gánh Sát')
        if co('Tài') and not co('Ấn') and not co('Thực', 'Thương'):
            them('SA-5', 'Thất Sát dụng Tài')

    return {
        'cach': cach,
        'chu': chu,
        'cach_lay': cachlay,
        'chi_tiet_chinh_thien': tt_can_10(nc, chu),
        'co_duong_nhan': co_duong_nhan,
        'than': trang,
        'ty_le_than': round(than, 2),
        'ung_vien': uv or [cach + ' (chưa phân loại)'],
        'ma_van_de_xuat': ma,
    }


if __name__ == '__main__':
    import sys
    print(ung_vien(parse(sys.argv[1])))
