# -*- coding: utf-8 -*-
"""Liệt kê ứng viên cách cục và loại cách theo Tử Bình Chân Thuyên (giản lược) để mô hình chọn."""
from dac_trung import CAN, HANH_CAN, TANG, tinh, parse
from to_cong import tt_can, tt_chi
TEN = {'Tỷ': 'Lộc Kiếp', 'Kiếp': 'Lộc Kiếp', 'Thực': 'Thực Thần', 'Thương': 'Thương Quan', 'Tài': 'Tài', 'Quan': 'Chính Quan', 'Sát': 'Thất Sát', 'Ấn': 'Ấn'}
def cach_chinh(tru):
    nc = tru[2][0]; mz = tru[1][1]
    thau = [c for i, (c, z) in enumerate(tru) if i != 2]
    # ưu tiên tàng can của chi tháng thấu ra can (theo thứ tự bản, trung, dư)
    for t in TANG[mz]:
        if t in thau:
            return TEN[tt_can(nc, t)], t, 'thấu'
    return TEN[tt_can(nc, TANG[mz][0])], TANG[mz][0], 'bản khí'
def ung_vien(tru):
    nc = tru[2][0]; f = tinh(tru)
    cach, chu, cachlay = cach_chinh(tru)
    tl = f['tl']; hn = HANH_CAN[CAN.index(nc)]
    from dac_trung import SINH
    mau = [h for h in SINH if SINH[h] == hn][0]
    than = tl[hn] + tl[mau]
    trang = 'thân cường' if than >= 0.45 else ('thân nhược' if than < 0.35 else 'thân vừa')
    thau = {tt_can(nc, c) for i, (c, z) in enumerate(tru) if i != 2}
    co = lambda *ks: any(k in thau for k in ks)
    uv = []
    if cach == 'Lộc Kiếp':
        if co('Quan'): uv.append('Lộc Kiếp dụng Quan có Ấn' if co('Ấn') else 'Lộc Kiếp dụng Quan')
        if co('Tài'): uv.append('Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nhẹ' if co('Thực', 'Thương') else 'Lộc Kiếp dụng Tài')
        if co('Thực', 'Thương') and not co('Tài', 'Quan'): uv.append('Lộc Kiếp dụng Thực Thương')
    elif cach == 'Ấn':
        if co('Quan', 'Sát'): uv.append('Ấn dụng Quan, Quan lộ Ấn trọng' if trang != 'thân nhược' else 'Ấn dụng Quan')
        if co('Tài'): uv += ['Ấn nhiều gặp Tài, Tài căn khinh (thành)', 'Ấn khinh Tài trọng (phá)']
        if co('Thực', 'Thương') and trang == 'thân cường': uv.append('Ấn cách dùng Thực Thương tiết tú')
    elif cach == 'Tài':
        if co('Quan'): uv.append('Tài vượng sinh Quan')
        if co('Thực', 'Thương'): uv.append('Tài dụng Thực sinh, ' + ('thân khinh' if trang == 'thân nhược' else 'thân trọng'))
        if co('Ấn'): uv.append('Tài cách bội Ấn' + (', thân nhược' if trang == 'thân nhược' else ''))
        if trang == 'thân nhược': uv.append('Tài vượng thân nhược (cần Tỷ Kiếp, Ấn)')
    elif cach in ('Thực Thần', 'Thương Quan'):
        if co('Tài'): uv.append(cach + ' sinh Tài')
        if co('Ấn'): uv.append(cach + ' bội Ấn')
        if co('Quan', 'Sát'): uv.append(cach + ' gặp Quan Sát')
    elif cach in ('Chính Quan', 'Thất Sát'):
        if co('Tài'): uv.append(cach + ' dụng Tài')
        if co('Ấn'): uv.append(cach + ' dụng Ấn')
        if co('Thực', 'Thương'): uv.append(cach + ' gặp Thực Thương')
    return {'cach': cach, 'chu': chu, 'cach_lay': cachlay, 'than': trang, 'ty_le_than': round(than, 2), 'ung_vien': uv or [cach + ' (chưa phân loại)']}
if __name__ == '__main__':
    import sys
    print(ung_vien(parse(sys.argv[1])))
