#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""phieu_may.py: Phiếu máy R12, chạy sau bazi_calc.py và trước khi lập Phiếu luận.

Bước 1 (chưa có NỀN):
  python3 scripts/phieu_may.py --phieu phieu.json --luu phieu_may.json --ra phieu_may.md
  In phần máy đếm được: lực ngũ hành, thẻ tính cách khớp, ứng viên cách (cả hai cách lấy),
  lục thân, dịch mã, không vong, đại vận theo bảng cách và theo phù ức, năm chạm sao/cung phối ngẫu.
Bước 2 (sau khi mô hình chọn NỀN):
  python3 scripts/phieu_may.py --phieu phieu.json --nen "cach=LK-6;dung=Thổ;hi=Kim;ky=Mộc,Thủy" --luu phieu_may.json --ra phieu_may.md
  Tính lại bảng kiểm độ điều hòa, nền thuận/khó, vùng sức khỏe theo đúng NỀN đã chọn,
  giữ cột vận của loại cách đã chọn, và in dòng KN để chép vào Phiếu luận.
Mọi thẻ tra trong knowledge/THE_R12.md. Máy không phán tốt xấu; mô hình phán bằng NỀN.
"""
import sys, os, json, argparse, difflib
try:  # Windows: in tiếng Việt không lỗi
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, 'r12'))
from dac_trung import CAN, CHI, HANH_CAN, TANG, SINH, parse, khop, tinh
from huu_tinh import tt_hoa
from cach import ung_vien, TEN, cach_ban_khi
from van_bang import V
from van_tra import tra
from luc_than import hon_nhan, nam_tinh_cam
from mien_khac import dich_ma, khong_vong
from kiem_nen import kiem as kiem_nen
from to_cong import tt_can

VERSION = 'R12-may 1.4'
HOP_DONG = '1.0'
HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']
PREFIX = {'Chính Quan': 'CQ', 'Tài': 'TA', 'Ấn': 'AN', 'Thực Thần': 'TH', 'Thất Sát': 'SA', 'Thương Quan': 'TG', 'Dương Nhận': 'DN', 'Lộc Kiếp': 'LK'}
MA_VAN = {m: (t, d) for m, t, d, n in V}
DB = json.load(open(os.path.join(H, '..', 'knowledge', 'co_so_the.json'), encoding='utf-8'))
DO_CHAC = {c['ma']: c['do_chac'] for c in DB['the']}


def chon_van(uv, cach, toi_da=3, de_xuat=None):
    if de_xuat:
        out = [m for m in de_xuat if m in MA_VAN]
        if out:
            return out[:toi_da]
    nhom = [(m, t) for m, t, d, n in V if m.startswith(PREFIX.get(cach, '??') + '-')]
    out = []
    for u in uv:
        u0 = u.split(' (')[0].lower()
        hit = [m for m, t in nhom if t.lower().startswith(u0) or u0.startswith(t.lower())]
        out += [m for m in hit if m not in out]
    return out[:toi_da]


def phu_uc(tru, can_chi):
    """Hướng phù ức 3 trạng thái: thân cường (>=0.45), thân vừa (0.35..0.45 trả 0 trung tính), thân nhược (<0.35)."""
    f = tinh(tru); nh = f['nhat']; me = [h for h in SINH if SINH[h] == nh][0]
    than = f['tl'][nh] + f['tl'][me]
    if 0.35 <= than < 0.45:
        return 0, 'thân vừa'
    cuong = than >= 0.45
    c, z = can_chi.split()
    hs = [HANH_CAN[CAN.index(c)], HANH_CAN[CAN.index(TANG[z][0])]]
    return sum((1 if (h not in (nh, me)) == cuong else -1) for h in hs), ('thân cường' if cuong else 'thân nhược')


def diem_bang(nc, can_chi, ma):
    k = [x for g, x in tra(nc, can_chi, ma)]
    return k.count('thuận') - k.count('nghịch'), ' / '.join(f'{g} {x}' for g, x in tra(nc, can_chi, ma))


def so_huong(a, b):
    if a == 0 or b == 0: return 'một nguồn'
    return 'đồng hướng' if (a > 0) == (b > 0) else 'hai mặt'


def chay(P, nen=None):
    tru = parse(' - '.join(t['can_chi'] for t in P['tu_tru']))
    gioi = 'nữ' if P['dau_vao']['gioi_tinh'] in ('nu', 'nữ') else 'nam'
    nc = tru[2][0]
    f, tt = khop(tru); hoa, f14, _ = tt_hoa(tru)
    cu = ung_vien(tru); ma_van = chon_van(cu['ung_vien'], cu['cach'], de_xuat=cu.get('ma_van_de_xuat'))
    bk = cach_ban_khi(tru)
    ma_bk = [m for m, t, d, n in V if bk != cu['cach'] and m.startswith(PREFIX.get(bk, '??') + '-')]
    hn = hon_nhan(tru, gioi)
    kv_giai = khong_vong(tru)['chi_tiet']
    R = {'script': {'phien_ban': VERSION, 'hop_dong': HOP_DONG}, 'tu_tru': [c + ' ' + z for c, z in tru], 'gioi': gioi,
         'luc_ngu_hanh': {h: round(v, 3) for h, v in f['tl'].items()},
         'the_tinh_cach_may': sorted(set(tt + hoa)), 'f14': f14,
         'cach_may': {'cach': cu['cach'], 'chu': cu['chu'], 'cach_lay': cu['cach_lay'], 'chi_tiet_chinh_thien': cu['chi_tiet_chinh_thien'], 'than': cu['than'],
                      'ung_vien': cu['ung_vien'], 'ma_van': ma_van, 'ban_khi': bk if bk != cu['cach'] else None, 'ma_van_ban_khi': ma_bk},
         'luc_than': {
             **{k: hn[k] for k in ('sao', 'ly_do_sao', 'cung', 'cung_thap_than', 'sao_vi_tri', 'goi_y')},
             'cau_truc_phoi_ngau': {k: hn[k] for k in ('sao_trong_cung', 'cung_bi_pha', 'cung_bi_hop', 'sao_hop_cung', 'sao_hop_nhat_chu', 'sao_bi_hop_khac', 'tranh', 'sao_chi_tang', 'chinh_thien_tai')},
         },
         'dich_ma_tu_binh': P.get('dich_ma'), 'dich_ma_manh_phai': dich_ma(tru), 'khong_vong': P.get('khong_vong'),
         'khong_vong_giai': kv_giai,
         'dai_van': [], 'luu_nien': [], 'nen': None, 'kiem_nen': None}
    if nen:
        R['nen'] = nen
        R['kiem_nen'] = kiem_nen(tru, nen['dung'], nen.get('hi', []), nen.get('ky', []))
    cot = [nen['cach']] if nen and nen.get('cach') in MA_VAN else (ma_van + ma_bk[:1])
    for dv in P['dai_van']:
        pu, the = phu_uc(tru, dv['can_chi'])
        bang = {m: diem_bang(nc, dv['can_chi'], m) for m in cot}
        R['dai_van'].append({'can_chi': dv['can_chi'], 'tu': dv['tu'], 'den': dv['den'], 'tuoi': dv['tuoi'],
                             'phu_uc': pu, 'bang': {m: {'diem': b[0], 'chi_tiet': b[1], 'so_voi_phu_uc': so_huong(b[0], pu)} for m, b in bang.items()}})
    for y in P['luu_nien']:
        sd, sp, cd = nam_tinh_cam(tru, gioi, y['can_chi'])
        dm = P.get('dich_ma') or {}; z = y['can_chi'].split()[1]
        tb = [g for g, k in (('chi năm', 'theo_chi_nam'), ('chi ngày', 'theo_chi_ngay')) if dm.get(k) == z]
        R['luu_nien'].append({'nam': y['nam'], 'can_chi': y['can_chi'], 'cham_sao': sd + sp, 'cham_cung': cd, 'dich_ma': tb,
                              'dich_ma_manh_phai': [d['goc'] for d in dich_ma(tru, y['can_chi']) if d['vi_tri'].startswith('năm ')]})
    return R


def in_md(R):
    L = []; w = L.append; c = R['cach_may']
    pb = R['script']['phien_ban'] if isinstance(R.get('script'), dict) else R.get('script')
    w('# PHIẾU MÁY R12 (%s)%s\n' % (pb, ', bước 2' if R['nen'] else ', bước 1'))
    w('Tứ trụ: ' + ' | '.join(R['tu_tru']) + '; giới: ' + R['gioi'] + '\n')
    w('## Đo được\n')
    w('- Lực ngũ hành: ' + ', '.join(f'{h} {v:.0%}' for h, v in sorted(R['luc_ngu_hanh'].items(), key=lambda x: -x[1])))
    w('- Thẻ tính cách máy khớp: ' + (', '.join(f'{m} ({DO_CHAC.get(m, "?")})' for m in R['the_tinh_cach_may']) or 'không') + f'; F14 (độ hữu tình) = {R["f14"]}')
    w('\n## Ứng viên cách\n')
    w(f"- Theo thấu: {c['cach']} (chữ {c['chu']} · {c.get('chi_tiet_chinh_thien', c['cach'])}, lấy theo {c['cach_lay']}); {c['than']}")
    w('- Loại cách: ' + '; '.join(c['ung_vien']) + ' → bảng vận: ' + (', '.join(f'{m} ({MA_VAN[m][0]})' for m in c['ma_van']) or 'chưa ghép được'))
    if c['ban_khi']:
        w(f"- Theo bản khí chi tháng: {c['ban_khi']} → nhóm bảng vận: {', '.join(c['ma_van_ban_khi'][:6])}. Hai cách lấy khác nhau: NEN phải ghi cả hai và lý do chọn.")
    w('\n## Lục thân\n')
    lt = R['luc_than']
    w(f"- Sao phối ngẫu: {', '.join(lt['sao'])} ({lt['ly_do_sao']}); cung {lt['cung']} ({lt['cung_thap_than']})")
    w('- Vị trí sao: ' + ('; '.join(f'{l} ({v}, {x})' for v, l, x in lt['sao_vi_tri']) or 'không có'))
    w('- Gợi ý thẻ: ' + ('; '.join(lt['goi_y']) or 'không'))
    w('\n## Dịch mã, không vong\n')
    dm = R['dich_ma_tu_binh'] or {}
    w(f"- Dịch mã (Tử Bình, như Phiếu lá số): theo chi năm là {dm.get('theo_chi_nam', '?')}, theo chi ngày là {dm.get('theo_chi_ngay', '?')}; có trong nguyên cục: {', '.join(dm.get('co_trong_nguyen_cuc') or []) or 'không'}. Đây là dịch mã dùng chính.")
    w('- Dịch mã mở rộng (Manh phái, thẻ DC-01, phủ cả ba chi của tam hợp đối diện nên rất rộng; chỉ là nguồn thứ hai, không tự thành kết luận): ' + ('; '.join(f"từ chi {d['goc']} thấy {d['chi']} ở {d['vi_tri'] if str(d['vi_tri']).startswith('trụ') else 'trụ ' + str(d['vi_tri'])}" + (f" (bị hợp với {','.join(d['bi_hop'])})" if d['bi_hop'] else '') for d in R['dich_ma_manh_phai']) or 'không'))
    kv = R['khong_vong'] or {}
    for k, ten in (('theo_tru_ngay', 'trụ ngày'), ('theo_tru_nam', 'trụ năm')):
        if kv.get(k): w(f"- Không vong theo {ten} (tuần {kv[k]['tuan']}): {', '.join(kv[k]['chi'])}; chi nguyên cục rơi vào: {', '.join(kv[k]['chi_nguyen_cuc_roi_vao']) or 'không'}")
    if R.get('khong_vong_giai'):
        w('- Trạng thái giải không (theo trụ ngày): ' + '; '.join(f"trụ {x['tru']} ({x['chi']}): {x['trang_thai']}" + (f" [{'; '.join(x['giai_khong'])}]" if x['giai_khong'] else '') for x in R['khong_vong_giai']))
    if R['kiem_nen']:
        k = R['kiem_nen']; n = R['nen']
        w('\n## Theo NỀN đã chọn\n')
        w(f"- NỀN: cách {n.get('cach') or '?'}; dụng {n['dung']}; hỉ {', '.join(n.get('hi', [])) or '-'}; kỵ {', '.join(n.get('ky', [])) or '-'}")
        w(f"- Bảng kiểm: {', '.join(k['T'] + k['K']) or 'không mục nào'} ({k['TT02']}); nền: {', '.join(k['CH']) or 'chưa xếp'}; {k['F13'] or 'không có TT-17'}")
        for m, ly in k['chu_gay_ra'].items(): w(f"  - {m}: {'; '.join(ly)}")
        w('- Sức khỏe: ' + ('; '.join(k['SK']) or 'không có vùng nổi bật'))
        w('\nChép nguyên dòng sau vào phần "## Nền" của Phiếu luận:\n')
        w('```\n' + dong_kn(R) + '\n```')
    w('\n## Đại vận: bảng cách và phù ức\n')
    cot = list(R['dai_van'][0]['bang'].keys()) if R['dai_van'] else []
    w('| Vận | Thời gian | Tuổi | Phù ức | ' + ' | '.join(cot) + ' |'); w('| --- | --- | --- | --- |' + ' --- |' * len(cot))
    for d in R['dai_van']:
        w(f"| {d['can_chi']} | {d['tu']}–{d['den']} | {d['tuoi']} | {d['phu_uc']:+d} | " + ' | '.join(f"{b['diem']:+d} ({b['so_voi_phu_uc']}): {b['chi_tiet']}" for b in d['bang'].values()) + ' |')
    w('\nĐiểm dương là thuận, âm là nghịch. Bảng cách do máy chọn và phù ức đơn giản đều chưa hơn đoán bừa khi dùng một mình (knowledge/XAU_CHUOI_VA_DO_CHAC.md mục 4): đây là tư liệu, vận phải viết bằng lập luận từng ca. Vận "hai mặt" phải viết cả hai mặt.')
    w('\n## Lưu niên: năm tác động vào sao hoặc cung phối ngẫu (dữ kiện thô)\n')
    w('| Năm | Can chi | Tác động sao | Tác động cung | Dịch mã (Tử Bình) | Dịch mã mở rộng (Manh phái) |'); w('| --- | --- | --- | --- | --- | --- |')
    for y in R['luu_nien']:
        w(f"| {y['nam']} | {y['can_chi']} | {', '.join(y['cham_sao']) or '-'} | {', '.join(y['cham_cung']) or '-'} | {', '.join(y['dich_ma']) or '-'} | {', '.join(y['dich_ma_manh_phai']) or '-'} |")
    w('\nCột này không phải lựa chọn năm. Khoảng năm tình cảm do mô hình luận từ tổng thể (engine/03 mục 6).')
    return '\n'.join(L)


def dong_kn(R):
    k = R['kiem_nen']; n = R['nen']
    return ('KN | cách: %s | bảng kiểm: %s | TT-02: %s | nền: %s | TT-17: %s | sức khỏe: %s' % (
        n.get('cach') or '?', ', '.join(k['T'] + k['K']) or 'không', k['TT02'], ', '.join(k['CH']) or 'chưa xếp',
        'có' if k['F13'] else 'không', '; '.join(k['SK']) or 'không'))


KHONG_DAU = {'moc': 'Mộc', 'hoa': 'Hỏa', 'hỏa': 'Hỏa', 'hoả': 'Hỏa', 'tho': 'Thổ', 'thổ': 'Thổ', 'kim': 'Kim', 'thuy': 'Thủy', 'thủy': 'Thủy', 'thuỷ': 'Thủy', 'mộc': 'Mộc'}


def doc_nen(s):
    import unicodedata
    s = unicodedata.normalize('NFC', s)
    kv = dict(x.split('=', 1) for x in s.split(';') if '=' in x)
    kv = {k.strip().lower(): v for k, v in kv.items()}
    sp = lambda v: [KHONG_DAU.get(x.strip().lower(), x.strip()) for x in v.split(',') if x.strip()]
    n = {'cach': kv.get('cach', '').strip().upper() or None, 'dung': (sp(kv.get('dung', '')) or [''])[0], 'hi': sp(kv.get('hi', '')), 'ky': sp(kv.get('ky', ''))}
    sai = [h for h in [n['dung']] + n['hi'] + n['ky'] if h not in HANH]
    if sai: sys.exit('LỖI: hành không hợp lệ: %s (chỉ dùng %s)' % (', '.join(sai), ', '.join(HANH)))
    if n['cach'] and n['cach'] not in MA_VAN: sys.exit('LỖI: mã cách %s không có trong bảng vận (knowledge/THE_R12.md mục Vận)' % n['cach'])
    return n


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--phieu', required=True, help='Phiếu lá số JSON của bazi_calc.py')
    ap.add_argument('--nen', help='bước 2: "cach=<mã bảng vận>;dung=<hành>;hi=<hành,...>;ky=<hành,...>"')
    ap.add_argument('--luu', help='lưu JSON để kiem_phieu.py đọc')
    ap.add_argument('--ra', help='ghi bản Markdown ra tệp (UTF-8), thay cho dấu > của shell')
    a = ap.parse_args()
    P = json.load(open(a.phieu, encoding='utf-8'))
    R = chay(P, doc_nen(a.nen) if a.nen else None)
    md = in_md(R)
    if a.ra:
        open(a.ra, 'w', encoding='utf-8').write(md + '\n'); print('Đã ghi', a.ra)
    else:
        print(md)
    if a.luu:
        json.dump(R, open(a.luu, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('\nĐã lưu', a.luu)
