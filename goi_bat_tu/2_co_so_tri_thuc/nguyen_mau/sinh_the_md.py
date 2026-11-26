# -*- coding: utf-8 -*-
"""Sinh knowledge/THE_R12.md cho skill từ co_so_the.json. Dùng: python sinh_the_md.py <đường dẫn THE_R12.md>"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(H, '..', 'co_so_the.json'), encoding='utf-8'))
CHUONG = [(1, 'Tính cách, học tập', ['tinh_cach', 'do_dieu_hoa', 'hoc_tap']),
          (2, 'Gia đình, bạn bè, cộng sự', ['cha_me_goc_gac', 'anh_em_ban_be']),
          (3, 'Sự nghiệp, vị thế', ['cach_cuc', 'nghe', 'vi_the']),
          (4, 'Tài chính', ['tai_chinh']),
          (5, 'Tình cảm và đời sống chung', ['tinh_cam', 'hon_nhan']),
          (6, 'Con cái, hậu vận, nền thuận và nền khó', ['con_cai', 'nen_thuan_kho']),
          (7, 'Sức khỏe', ['suc_khoe']),
          (8, 'Di chuyển, nơi ở, môi trường sống', ['di_chuyen', 'moi_truong']),
          (9, 'Giấy tờ, tranh chấp', ['giay_to_tranh_chap'])]
ngan = lambda s: ' '.join(str(s).replace('|', '/').split()).replace('xem mục 7', 'xem knowledge/XAU_CHUOI_VA_DO_CHAC.md mục 5')
BO_SUNG = {'TT-03': ('Hỏa quá mạnh được thấp thổ thu: Hỏa thái quá; có thấp thổ (Sửu hoặc Thìn) ở trụ ngày hoặc trụ giờ, không bị xung; Kim, Thủy yếu hoặc không kề khối Hỏa. Thấp thổ bị xung mạnh hoặc bị hợp mất thì chuyển sang TT-04.',
                     'có uy mà không lấn người, nghiêm mà không gay gắt, ít khoe dù năng lực lớn; dễ bùng khi vận hoặc năm đưa Kim, Thủy xung vào khối Hỏa hoặc xung thấp thổ')}
L = ['# THẺ TRI THỨC R12', '',
     'Sinh từ `knowledge/co_so_the.json` (%s, %s). Mỗi thẻ là một mẫu cấu trúc của sách, kèm lời đời thường trung tính và độ chắc. Thẻ là tư liệu để lập luận từng ca, không phải câu viết sẵn: chỉ dùng một thẻ khi lá số có đúng mẫu đó và NỀN cho phép hiểu theo nghĩa đó.' % (D['phien_ban'], D['ngay']), '',
     'Độ chắc: **đã kiểm ngoài mẫu** thì được nói thẳng khi đủ căn cứ; **theo sách, chưa kiểm** thì nói kèm điều kiện; **kiểm không ủng hộ** thì chỉ nói ở mức xu hướng hoặc dùng khi tái luận có mốc thật. Ghi mã thẻ vào trường "căn cứ:" của kết luận trong Phiếu luận.', '']
for so, ten, miens in CHUONG:
    L += ['## Chương %d. %s' % (so, ten), '', '| Mã | Mẫu cấu trúc | Lời đời thường | Độ chắc | Nguồn |', '| --- | --- | --- | --- | --- |']
    for c in sorted([c for c in D['the'] if c['mien'] in miens], key=lambda c: (miens.index(c['mien']), c['ma'])):
        loi = c.get('loi') or c.get('ket_qua') or c.get('dac_trung_may') or ''
        mau = (c.get('ten', '') + ': ' if c.get('ten') else '') + c['mau']
        if c['ma'] in BO_SUNG: mau, loi = BO_SUNG[c['ma']]
        if not loi and c['ma'].startswith('TT-'): loi = 'chuyển lời bình trong cột mẫu sang hành vi trung tính (engine/04)'
        L.append('| %s | %s | %s | %s | %s |' % (c['ma'], ngan(mau), ngan(loi), c['do_chac'], ngan(c['nguon'])))
    L.append('')
L += ['## Vận theo loại cách (Tử Bình Chân Thuyên ch.32–46)', '',
      'Mã dùng cho trường "cách:" của dòng NEN và tham số `--nen cach=...` của `phieu_may.py`. Nhóm chữ: TK Tỷ Kiếp, TH Thực, TG Thương, TA Tài, QU Quan, SA Sát, AN Ấn. Độ chắc: chuỗi máy chọn cách rồi tra bảng không hơn đoán bừa; bảng chỉ là tư liệu cho lập luận.', '',
      '| Mã | Loại cách | Vận hỉ | Vận kỵ | Không kỵ | Nguồn |', '| --- | --- | --- | --- | --- | --- |']
for v in D['van']:
    L.append('| %s | %s | %s | %s | %s | %s |' % (v['ma'], ngan(v['ten']), ', '.join(v['hi']), ', '.join(v['ky']), ', '.join(v['khong_ky']) or '-', ngan(v['nguon'])))
open(sys.argv[1], 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('đã ghi', sys.argv[1], len(D['the']), 'thẻ', len(D['van']), 'loại cách')
