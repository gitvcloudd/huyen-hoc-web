# -*- coding: utf-8 -*-
"""Gom mọi thẻ trong tài liệu 03 trở đi và bảng vận thành co_so_the.json.
Chạy: python tong_hop_the.py  (đọc ../0*.md, ghi ../co_so_the.json)"""
import re, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from van_bang import V
ROOT = os.path.dirname(HERE)
MIEN = {'TT':'tinh_cach','NG':'nghe','CC':'cach_cuc','HN':'hon_nhan','GD':'cha_me_goc_gac',
        'AE':'anh_em_ban_be','CC2':'con_cai','SK':'suc_khoe','T':'do_dieu_hoa','K':'do_dieu_hoa','TI':'tai_chinh','VT':'vi_the','CH':'nen_thuan_kho','HV':'hoc_tap','DC':'di_chuyen','PL':'giay_to_tranh_chap','TY':'tinh_cam','MT':'moi_truong'}
def clean(s): return re.sub(r'\*\*', '', s).strip()
cards = {}
for fn in sorted(os.listdir(ROOT)):
    if not re.match(r'(0[3-9]|1\d)_.*\.md$', fn): continue
    txt = open(os.path.join(ROOT, fn), encoding='utf-8').read()
    # dạng bảng: | MÃ | mẫu | ... | nguồn |
    for line in txt.splitlines():
        m = re.match(r'^\|\s*(?:\*\*)?((?:CC2|[A-Z]{1,2})-\d{2}|[TK]\d)(?:\*\*)?\s*\|(.*)\|\s*$', line)
        if not m: continue
        ma, cols = m.group(1), [clean(c) for c in m.group(2).split('|')]
        tien = ma.split('-')[0] if '-' in ma else ma[0]
        if len(cols) == 2: cols = [cols[0], cols[1], 'xem đầu mục, ' + fn]
        cards[ma] = {'ma': ma, 'mien': MIEN.get(tien, tien), 'mau': cols[0],
                     'ket_qua': cols[1] if len(cols) > 2 else '', 'them': cols[2:-1] if len(cols) > 3 else [],
                     'nguon': cols[-1], 'tai_lieu': fn}
    # dạng mục: ### TT-01. Tên ... - **Mẫu:** ...
    for blk in re.split(r'\n(?=### TT-\d{2})', txt):
        h = re.match(r'### (TT-\d{2})\. (.*)', blk)
        if not h: continue
        f = lambda k: (re.search(r'\*\*' + k + r':\*\*\s*(.*)', blk) or [None, ''])[1]
        cards[h.group(1)] = {'ma': h.group(1), 'mien': 'tinh_cach', 'ten': h.group(2), 'mau': f('Mẫu'),
                             'ket_qua': f('Kết quả'), 'loi': f('Lời đời thường'), 'nguon': f('Nguồn') or 'Trích Thiên Tủy ch.24 Tính tình', 'tai_lieu': fn}
    # dạng gạch đầu dòng: - **TT-13. Tên.** nội dung
    for m in re.finditer(r'^- \*\*(TT-\d{2})\. ([^*]+)\*\*\s*(.*)$', txt, re.M):
        cards[m.group(1)] = {'ma': m.group(1), 'mien': 'tinh_cach', 'ten': m.group(2).rstrip('.'),
                             'mau': m.group(3), 'nguon': 'Trích Thiên Tủy ch.24 Tính tình', 'tai_lieu': fn}
for c in cards.values():
    if not c['mau']: c['mau'] = 'xem khối mẫu mục 2, ' + c['tai_lieu']
    if c['mien'] == 'do_dieu_hoa': c['dac_trung_may'] = c.pop('ket_qua')
DA_KIEM = {'TT-03','TT-04','TT-05','TT-06','TT-07','TT-08','TT-09','TT-10','TT-11'}
KHONG_UNG_HO = {'TY-01','TY-02','TY-03','TY-04','TY-09'}
for c in cards.values():
    c['do_chac'] = 'đã kiểm ngoài mẫu' if c['ma'] in DA_KIEM else ('kiểm không ủng hộ: chỉ dùng mức xu hướng hoặc khi tái luận' if c['ma'] in KHONG_UNG_HO else 'theo sách, chưa kiểm ngoài mẫu')
van = [{'ma': m, 'mien': 'van', 'ten': t, 'hi': d['hi'], 'ky': d['ky'], 'khong_ky': d.get('khong_ky', []),
        'nguon': 'Tử Bình Chân Thuyên ' + n, 'do_chac': 'kiểm không ủng hộ khi máy tự chọn cách: chỉ làm tư liệu lập luận'} for m, t, d, n in V]
out = {'phien_ban': 'R12-nhap-1', 'ngay': '2026-11-24',
       'ghi_chu': 'Thẻ là dữ kiện để mô hình áp, không phải lời viết sẵn. Ranh giới diễn đạt theo engine/04.',
       'the': sorted(cards.values(), key=lambda c: c['ma']), 'van': van,
       'thong_ke': {}}
for c in out['the']: out['thong_ke'][c['mien']] = out['thong_ke'].get(c['mien'], 0) + 1
out['thong_ke']['van'] = len(van)
json.dump(out, open(os.path.join(ROOT, 'co_so_the.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(out['thong_ke'], ensure_ascii=False))
