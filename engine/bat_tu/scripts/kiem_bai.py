#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""kiem_bai.py: kiểm tra bài luận tổng quan R11 trước khi giao cho người xem.

Python 3 thuần. Kiểm các lỗi đo được bằng máy: khung bài, khớp dữ kiện với
Phiếu lá số, thuật ngữ lọt vào thân bài, từ phóng đại, dấu câu, câu quá dài,
khung câu lặp, dấu hiệu văn hoa mỹ, độ dài. Script không chấm văn hay dở;
phần đó vẫn là việc của bước Biên tập.

Cách dùng:
  python3 bazi_calc.py --ngay ... --gio ... --gioi ... --json --luu phieu.json
  python3 kiem_bai.py bai_luan.md --phieu phieu.json --phieu-luan phieu_luan.md
"""
import re, sys, json, argparse
try:  # Windows: in tiếng Việt không lỗi
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass
from collections import Counter

VERSION = 'R12-kiem 2.3'

CHUONG = [
    ('Chương 1. Bản thể, tính cách và con đường học tập',
     ['Tính cách, cách ra quyết định và phản ứng khi gặp áp lực', 'Học tập, thi cử và cách sử dụng kiến thức']),
    ('Chương 2. Gia đình, cha mẹ và các mối quan hệ xã hội',
     ['Gia đình, sự hỗ trợ từ cha mẹ và vai trò của bạn theo thời gian', 'Bạn bè, đồng nghiệp, cộng sự và người nâng đỡ']),
    ('Chương 3. Sự nghiệp, vị thế và cách tạo ra giá trị',
     ['Cách tạo ra giá trị và hướng công việc phù hợp', 'Môi trường làm việc, quyền hạn thực tế và những điểm vướng',
      'Những bước chuyển trong sự nghiệp theo đại vận']),
    ('Chương 4. Tài chính, thu nhập và tích lũy',
     ['Nguồn thu nhập và mức chênh lệch giữa tiền làm ra với tiền giữ lại', 'Những khoản dễ hao hụt và nguyên tắc giữ tiền',
      'Khả năng tích lũy qua các giai đoạn']),
    ('Chương 5. Tình cảm, bạn đời và gia đình riêng',
     ['Đời sống tình cảm, cách yêu và lựa chọn sống độc thân', 'Đời sống chung lâu dài với bạn đời']),
    ('Chương 6. Con cái, thế hệ sau và hậu vận',
     ['Con cái và mối quan hệ với thế hệ sau', 'Hậu vận và hai mặt của tuổi trung niên, cao niên']),
    ('Chương 7. Sức khỏe', []),
    ('Chương 8. Di chuyển, nơi ở và tài sản cư trú', []),
    ('Chương 9. Nguyên tắc làm việc, giấy tờ và trách nhiệm', []),
    ('Chương 10. Đại vận, lưu niên và tổng kết', ['Bảng tóm tắt các đại vận', 'Diễn giải từng năm', 'Tổng kết']),
]

THUAT_NGU = ['Tỷ Kiên', 'Tỉ Kiên', 'Kiếp Tài', 'Thực Thần', 'Thương Quan', 'Chính Tài', 'Thiên Tài', 'Chính Quan',
             'Thất Sát', 'Chính Ấn', 'Thiên Ấn', 'Kiêu Thần', 'Nhật chủ', 'Nhật Chủ', 'Nguyệt lệnh', 'Nguyệt Lệnh',
             'Dụng thần', 'Dụng Thần', 'Hỉ thần', 'Hỷ thần', 'Kỵ thần', 'tàng can', 'thấu can', 'thông căn', 'Tỷ Kiếp', 'Quan Sát',
             'Thực Thương', 'Tài tinh', 'Quan tinh', 'phục ngâm', 'phản ngâm', 'tam hợp', 'tam hội', 'lục hợp', 'lục xung',
             'lục hại', 'tam hình', 'Dịch Mã', 'Không Vong', 'Đào Hoa', 'Quý Nhân', 'Trường Sinh', 'Đế Vượng',
             'cung phu', 'cung thê', 'cung phối ngẫu', 'trụ năm', 'trụ tháng', 'trụ ngày', 'trụ giờ', 'thân vượng',
             'thân nhược', 'cách cục', 'Điều Hậu', 'mộ khố', 'khố', 'Bát Tự', 'Bát tự']
DONG_DAU_BAI = ['Giới tính', 'dương lịch', 'âm lịch', 'Nơi sinh', 'Quy ước đổi ngày', 'Năm xem',
                'Tiết khí', 'mốc đổi canh', 'Tứ Trụ', 'Tàng can', 'Không Vong', 'Dịch Mã', 'Khởi vận', 'Đại vận hiện hành']
KHUYEN_CAO_7 = 'Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ.'
TRIEU_CHUNG = ['nhịp tim nhanh', 'tim đập nhanh', 'nhịp tim tăng', 'đánh trống ngực', 'hồi hộp', 'đau nửa đầu',
               'rối loạn kinh nguyệt', 'rối loạn chu kỳ', 'đau dạ dày', 'trào ngược', 'tiểu đường', 'ung thư', 'sỏi thận',
               'viêm loét', 'đột quỵ', 'tăng huyết áp', 'cao huyết áp', 'trầm cảm', 'rối loạn lo âu', 'u xơ', 'vô sinh']
TU_SAO = ['thực tế', 'rõ ràng', 'tự chủ', 'độc lập', 'áp lực', 'cạnh tranh', 'ranh giới', 'môi trường', 'bản lĩnh',
          'chính kiến', 'thẳng thắn', 'mặt trái', 'hệ quả', 'nhìn tổng thể']
PHONG_DAI = ['chắc chắn', 'nhất định sẽ', 'thời điểm vàng', 'đỉnh cao', 'đỉnh điểm', 'rực rỡ nhất', 'tốt nhất trong',
             'mạnh nhất trong', 'xấu nhất', 'nhất trong năm năm', 'nhất trong 5 năm', 'nhất cuộc đời', 'bùng nổ']
HOA_MY = ['ngọn lửa', 'ngọn đèn', 'dòng sông', 'hạt giống', 'bông hoa', 'con thuyền', 'bản giao hưởng', 'hành trình',
          'bầu trời', 'ánh sáng', 'viên ngọc', 'thanh kiếm', 'cơn gió', 'mặt trời', 'bức tranh', 'chương mới',
          'cánh cửa', 'vũ điệu', 'giai điệu']
CUM_DICH_MAY = ['gia đình gốc', 'đặt lên bàn', 'đưa lên bàn', 'sụp sức', 'cửa sổ tháng', 'cửa sổ biến động', 'cửa sổ đáng']
TU_XUNG = [r'(?<!cái )(?<!Cái )\btôi\b', r'\bchúng tôi\b', r'\bchúng ta\b']


def split_sections(lines):
    sec, cur = [], None
    for i, l in enumerate(lines, 1):
        m = re.match(r'^(#{1,3})\s+(.*)$', l)
        if m:
            cur = {'cap': len(m.group(1)), 'ten': m.group(2).strip(), 'dong': i, 'than': []}
            sec.append(cur)
        elif cur is not None:
            cur['than'].append((i, l))
    return sec


def is_table(l):
    return l.strip().startswith('|')


def words(t):
    return re.findall(r'[0-9A-Za-zÀ-ỹĐđ]+', t)


def sentences(text):
    out = []
    for dong in text.split('\n'):
        dong = re.sub(r'\s+', ' ', dong.replace('**', '')).strip()
        if dong:
            out += [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-ỸĐ0-9])', dong) if s.strip()]
    return out


def _kiem_van_phong(raw_body, loi, nhac):
    """Kiểm luật văn phong thân bài chung trên một danh sách dòng văn xuôi đã bỏ tiêu đề/bảng."""
    body = [(i, re.sub(r'\s*<!--\s*[^>]+\s*-->', '', l).rstrip()) for i, l in raw_body]
    body = [(i, l) for i, l in body if l.strip()]
    body_text = '\n'.join(l for i, l in body)
    for t in THUAT_NGU:
        pat = r'(?<![A-Za-zÀ-ỹ])' + re.escape(t) + r'(?![A-Za-zÀ-ỹ])'
        hits = [i for i, l in body if re.search(pat, l)]
        if hits:
            loi.append('Thuật ngữ "%s" trong thân bài, dòng %s.' % (t, ', '.join(map(str, hits[:8]))))
    for t in PHONG_DAI:
        hits = [i for i, l in body if t in l.lower()]
        if hits:
            loi.append('Từ phóng đại hoặc xếp hạng "%s", dòng %s.' % (t, ', '.join(map(str, hits[:8]))))
    for p in TU_XUNG:
        hits = [i for i, l in body if re.search(p, l, re.I)]
        if hits:
            loi.append('Người viết tự xưng (%s), dòng %s.' % (re.sub(r'\(\?<![^)]*\)|\\b', '', p), ', '.join(map(str, hits[:8]))))
    for cum in CUM_DICH_MAY:
        hits = [i for i, l in body if cum in l.lower()]
        if hits:
            loi.append('Cụm diễn đạt dịch máy hoặc gượng trong thân bài "%s", dòng %s.' % (cum, ', '.join(map(str, hits[:8]))))
    for i, l in body:
        if '—' in l or ' – ' in l:
            loi.append('Gạch ngang dài, dòng %d.' % i)
        if re.search(r'\([^)]*\)', l) and not re.match(r'^\d+\.', l.strip()):
            nhac.append('Ngoặc đơn giữa câu, dòng %d.' % i)
        if re.search(r'[A-Za-zÀ-ỹ]/[A-Za-zÀ-ỹ]', l):
            loi.append('Dấu "/" trong câu, dòng %d.' % i)
        if re.match(r'^\s*[-*•]\s', l):
            loi.append('Gạch đầu dòng trong thân bài, dòng %d.' % i)
        if '!' in l:
            nhac.append('Câu cảm thán, dòng %d.' % i)
        for m in re.finditer(r'([^,.;:]{1,60}), (và|rồi|chứ|hơn là) ', l):
            if len(words(m.group(1))) <= 8:
                nhac.append('Dấu phẩy trước "%s" sau vế ngắn, dòng %d: "...%s, %s".' % (m.group(2), i, m.group(1)[-30:], m.group(2)))
    for t in HOA_MY:
        hits = [i for i, l in body if t in l.lower()]
        if hits:
            nhac.append('Hình ảnh ẩn dụ "%s", dòng %s: kiểm xem có thêm thông tin không.' % (t, ', '.join(map(str, hits[:5]))))
    for t in ('khắc vợ', 'khắc chồng', 'khắc cha', 'khắc mẹ', 'tuổi thọ', 'đoản thọ', 'yểu mệnh', 'ngồi tù', 'tù tội', 'bần tiện', 'hèn kém'):
        hits = [i for i, l in body for m in re.finditer(re.escape(t), l.lower()) if 'không' not in l.lower()[max(0, m.start() - 140):m.start()]]
        if hits:
            loi.append('Lời cổ hoặc ngoài ranh giới "%s", dòng %s.' % (t, ', '.join(map(str, hits[:8]))))
    sents = sentences(body_text)
    for s in sents:
        if len(words(s)) > 60:
            loi.append('Câu quá 60 từ (%d từ): "%s..."' % (len(words(s)), s[:80]))
    return body, body_text, sents


def kiem_chuong_le(a, lines, sec, P):
    """Kiểm một phần tách bước (--chuong tom-tat hoặc 1..10)."""
    loi, nhac = [], []
    ch = a.chuong.strip().lower()
    if ch == 'tom-tat':
        if not any(s['ten'] == 'Tóm tắt tổng quan' for s in sec):
            loi.append('Thiếu tiêu đề "## Tóm tắt tổng quan".')
        raw_body = [(i, l) for i, l in enumerate(lines, 1) if l.strip() and not l.startswith('#') and not is_table(l)]
        _, body_text, sents = _kiem_van_phong(raw_body, loi, nhac)
        tong = len(words(body_text))
        if tong < 80:
            loi.append('Tóm tắt tổng quan quá ngắn (%d từ, cần >= 80 từ).' % tong)
        elif tong > 500:
            nhac.append('Tóm tắt tổng quan hơi dài (%d từ, nên gọn trong 150 đến 350 từ).' % tong)
        print('KIỂM BÀI (%s) [tom-tat]: %s (%d từ, %d câu)' % (VERSION, a.bai, tong, len(sents)))
        print('\nPHẢI SỬA (%d):' % len(loi))
        for x in loi:
            print('- ' + x)
        print('\nNÊN XEM LẠI (%d):' % len(nhac))
        for x in nhac[:30]:
            print('- ' + x)
        print('\nKẾT QUẢ CHƯƠNG tom-tat: ' + ('ĐẠT' if not loi else 'CHƯA ĐẠT'))
        return 0 if not loi else 1

    try:
        k = int(ch)
        if not 1 <= k <= 10:
            raise ValueError()
    except ValueError:
        print('Tham số --chuong chỉ nhận "tom-tat" hoặc số từ 1 đến 10.', file=sys.stderr)
        return 2

    ten, tieu_muc = CHUONG[k - 1]
    h1 = [s for s in sec if s['cap'] == 1]
    if not h1:
        loi.append('Thiếu tiêu đề chương "# %s".' % ten)
        c = None
    else:
        c = h1[0]
        hop_c9 = (k == 9 and c['ten'].startswith('Chương 9. Nguyên tắc làm việc, giấy tờ'))
        if not c['ten'].startswith(ten) and not hop_c9:
            loi.append('Tiêu đề dòng %d: "%s" không đúng mẫu "%s".' % (c['dong'], c['ten'], ten))
        subs = [s['ten'] for s in sec[sec.index(c) + 1:] if s['cap'] == 2]
        if subs != tieu_muc:
            loi.append('Tiểu mục %s, cần đúng %s.' % (subs or 'không có', tieu_muc or 'không có tiểu mục'))

    raw_body = [(i, l) for i, l in enumerate(lines, 1) if l.strip() and not l.startswith('#') and not is_table(l)]
    body, body_text, sents = _kiem_van_phong(raw_body, loi, nhac)
    for i, l in enumerate(lines, 1):
        if is_table(l) and ('–' in l or '—' in l or re.search(r'\d\s*-\s*\d', l)):
            loi.append('Dòng bảng %d dùng gạch nối cho khoảng thời gian hoặc tuổi; viết bằng chữ "đến".' % i)
    tong = len(words(body_text))
    if tong < (200 if k <= 6 else 120):
        loi.append('Chương %d quá ngắn (%d từ).' % (k, tong))

    pl_txt = open(a.phieu_luan, encoding='utf-8').read() if a.phieu_luan else ''
    if pl_txt and k <= 9:
        m3 = re.search(r'^D3\s*\|.*?hình thức:\s*([^|]+)', pl_txt, re.M)
        ht = m3.group(1).lower() if m3 else ''
        if not re.search(r'(tổ chức|làm thuê|công ty|cơ quan|doanh nghiệp|nhân viên)', ht):
            vp = re.findall(r'(?<![a-zà-ỹđ])(cơ quan|công sở|cấp trên|sếp|buổi họp|cuộc họp|phòng ban|trưởng nhóm|lãnh đạo|văn phòng)(?![a-zà-ỹđ])', body_text.lower())
            if len(vp) > 1:
                loi.append('Chương %d dùng %d từ ngữ kiểu văn phòng (%s) khi D3 không ghi làm trong tổ chức.' % (k, len(vp), ', '.join(sorted(set(vp)))))
        k_ton_tai = set(re.findall(r'^(K%d\.\d+)\s*\|' % k, pl_txt, re.M))
        k_rieng = set(re.findall(r'^(K%d\.\d+)\s*\|\s*Riêng\b' % k, pl_txt, re.M | re.I))
        k_trong_bai = []
        for l in lines:
            for m_tag in re.finditer(r'<!--\s*([^>]+?)\s*-->', l):
                k_trong_bai.extend(re.findall(r'\bK\d+\.\d+\b', m_tag.group(1)))
        if not k_trong_bai:
            loi.append('Chương %d chưa có thẻ ẩn <!-- K%d.x -->.' % (k, k))
        else:
            sai_ma = sorted(set(k_trong_bai) - k_ton_tai)
            if sai_ma:
                loi.append('Thẻ <!-- K... --> trỏ sai chương hoặc không có trong Phiếu luận Chương %d: %s.' % (k, ', '.join(sai_ma)))
            thieu_rieng = sorted(k_rieng - set(k_trong_bai))
            if thieu_rieng:
                loi.append('Kết luận mức Riêng của Chương %d chưa xuất hiện trong thẻ <!-- K... -->: %s.' % (k, ', '.join(thieu_rieng)))

    if k == 5:
        t5l = body_text.lower()
        for m in re.finditer(r'(?<![a-zà-ỹđ])năm (\d{4})[^.]{0,40}?(cưới|kết hôn|chia tay|ly hôn|lấy vợ|lấy chồng)', t5l):
            loi.append('Chương 5 gắn năm %s với "%s"; chỉ nói khoảng năm chuyện tình cảm có bước tiến hoặc thay đổi đáng chú ý.' % (m.group(1), m.group(2)))
        if not re.search(r'(kể|chia sẻ|cho biết|gửi)[^.]{0,80}(mốc|năm)', t5l):
            loi.append('Chương 5 thiếu câu mời người xem kể một mốc thật (năm gặp người yêu, năm chia tay, năm về sống chung).')
        if pl_txt:
            m5 = re.search(r'^T5\s*\|.*?khoảng năm:\s*([^|]+)', pl_txt, re.M)
            if m5:
                ys = re.findall(r'\d{4}', m5.group(1))
                if ys and not all(y in body_text for y in (ys[0], ys[-1])):
                    loi.append('Chương 5 chưa nói khoảng năm %s của dòng T5.' % m5.group(1).strip())

    if k == 7:
        t7 = ' '.join(l for _, l in raw_body)
        if KHUYEN_CAO_7 not in t7:
            loi.append('Chương 7 thiếu câu khuyến cáo đúng nguyên văn: "%s"' % KHUYEN_CAO_7)
        for t in TRIEU_CHUNG:
            if t in t7.lower():
                loi.append('Chương 7 có triệu chứng hẹp hoặc tên bệnh: "%s".' % t)
        if pl_txt:
            m7 = re.search(r'^H7\s*\|.*?hệ:\s*([^|]+)', pl_txt, re.M)
            he = [x.strip().lower() for x in m7.group(1).split(',') if x.strip()] if m7 else []
            for sent in sentences(t7):
                cl = sent.lower()
                co_he = any(re.search(r'(?<![a-zà-ỹđ])' + re.escape(h) + r'(?![a-zà-ỹđ])', cl) for h in he)
                khen = re.search(r'(?<![a-zà-ỹđ])(khá tốt|rất tốt|tốt|vững|ổn định|khỏe mạnh|dồi dào|bền bỉ)(?![a-zà-ỹđ])', cl)
                khuyen = re.search(r'(?<![a-zà-ỹđ])(giữ|duy trì|nên|cần|hãy|để|tập)(?![a-zà-ỹđ])', cl)
                if co_he and khen and not khuyen:
                    loi.append('Chương 7 có câu khen hệ thuộc hướng chính (%s): "%s..."' % (', '.join(he), sent[:80]))

    if k == 10:
        nam_sec = [x for x in sec if x['cap'] == 3 and x['ten'].startswith('Năm ')]
        for x in nam_sec:
            t_nam = ' '.join(l for _, l in x['than'] if l.strip() and not is_table(l))
            n_w = len(words(t_nam))
            if n_w < 200:
                loi.append('%s: %d từ, cần khoảng 250 đến 450 từ với chủ đề năm và mốc tháng.' % (x['ten'].split(',')[0], n_w))
            if not re.search(r'(ngày \d{1,2} tháng \d{1,2}|\d{1,2}/\d{1,2})', t_nam):
                loi.append('%s: chưa có mốc tháng ghi ngày cụ thể theo bảng Lưu Nguyệt.' % x['ten'].split(',')[0])
            if P and x['ten'][4:8].isdigit():
                yy = next((y for y in P.get('luu_nien', []) if str(y['nam']) == x['ten'][4:8]), None)
                if yy and yy.get('luu_nguyet'):
                    bd = {(int(m['tu'][:2]), int(m['tu'][3:5])) for m in yy['luu_nguyet']}
                    kt = {(int(m['den'][:2]), int(m['den'][3:5])) for m in yy['luu_nguyet']}
                    for d1, m1, d2, m2 in re.findall(r'ngày (\d{1,2}) tháng (\d{1,2})(?: năm \d{4})? đến ngày (\d{1,2}) tháng (\d{1,2})', t_nam):
                        if (int(d1), int(m1)) not in bd:
                            loi.append('%s: mốc bắt đầu ngày %s tháng %s không trùng ngày đầu tháng tiết nào trong bảng Lưu Nguyệt.' % (x['ten'].split(',')[0], d1, m1))
                        if (int(d2), int(m2)) not in kt:
                            loi.append('%s: mốc kết thúc ngày %s tháng %s không trùng ngày cuối tháng tiết nào trong bảng Lưu Nguyệt.' % (x['ten'].split(',')[0], d2, m2))
        if P:
            ln = {x['nam']: x for x in P['luu_nien']}
            for s in [x for x in sec if x['cap'] == 3]:
                m = re.match(r'^Năm (\d{4}), ([^,]+), (\d+) tuổi, (\d+) tuổi mụ$', s['ten'])
                if not m:
                    loi.append('Tiêu đề năm dòng %d sai mẫu "Năm YYYY, Can Chi, X tuổi, Y tuổi mụ".' % s['dong'])
                    continue
                y, cc, t1, t2 = int(m.group(1)), m.group(2).strip(), int(m.group(3)), int(m.group(4))
                x = ln.get(y)
                if not x:
                    loi.append('Năm %d không có trong Phiếu lá số.' % y)
                elif cc != x['can_chi'] or t1 != x['tuoi_duong_lich'] or t2 != x['tuoi_mu']:
                    loi.append('Năm %d: bài ghi %s, %d tuổi, %d tuổi mụ; phiếu là %s, %d tuổi, %d tuổi mụ.' % (y, cc, t1, t2, x['can_chi'], x['tuoi_duong_lich'], x['tuoi_mu']))
            if len([x for x in sec if x['cap'] == 3]) != len(ln):
                loi.append('Có %d tiêu đề năm, phiếu có %d năm Lưu Niên.' % (len([x for x in sec if x['cap'] == 3]), len(ln)))
            dv = [d['can_chi'] for d in P['dai_van']]
            sb = next((x for x in sec if x['ten'] == 'Bảng tóm tắt các đại vận'), None)
            bang = [l for _, l in (sb['than'] if sb else []) if is_table(l) and any(d in l for d in dv)]
            thay = [d for d in dv if any(d in l for l in bang)]
            if len(thay) < 6:
                loi.append('Bảng đại vận chỉ có %d đại vận khớp Phiếu lá số (cần ít nhất 6 đến 8).' % len(thay))
            else:
                vt = [next(idx_b for idx_b, l in enumerate(bang) if d in l) for d in thay]
                if vt != sorted(vt):
                    loi.append('Thứ tự đại vận trong bảng không khớp Phiếu lá số.')
        stk = next((x for x in sec if x['ten'] == 'Tổng kết'), None)
        if stk:
            so_nguyen_tac = sum(1 for _, l in stk['than'] if re.match(r'^\s*[1-5]\.\s', l))
            if so_nguyen_tac < 5:
                loi.append('Tiểu mục Tổng kết cần đủ 5 nguyên tắc hành động đánh số 1. đến 5. (hiện có %d).' % so_nguyen_tac)

    print('KIỂM BÀI (%s) [chương %d]: %s (%d từ, %d câu)' % (VERSION, k, a.bai, tong, len(sents)))
    print('\nPHẢI SỬA (%d):' % len(loi))
    for x in loi:
        print('- ' + x)
    print('\nNÊN XEM LẠI (%d):' % len(nhac))
    for x in nhac[:30]:
        print('- ' + x)
    print('\nKẾT QUẢ CHƯƠNG %d: %s' % (k, 'ĐẠT' if not loi else 'CHƯA ĐẠT'))
    return 0 if not loi else 1


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('bai')
    ap.add_argument('--phieu-luan', help='Phiếu luận (để kiểm Chương 7 không khen ngược hệ của hướng chính)')
    ap.add_argument('--phieu', help='Phiếu lá số dạng JSON (bazi_calc.py --json --luu)')
    ap.add_argument('--chuong', help='Chỉ kiểm một chương tách bước (1..10 hoặc tom-tat)')
    a = ap.parse_args(argv)
    lines = open(a.bai, encoding='utf-8').read().split('\n')
    sec = split_sections(lines)
    loi, nhac = [], []
    P = json.load(open(a.phieu, encoding='utf-8')) if a.phieu else None
    if a.chuong:
        return kiem_chuong_le(a, lines, sec, P)

    # 1. Khung bài
    h1 = [s for s in sec if s['cap'] == 1]
    chuong = [s for s in h1 if s['ten'].startswith('Chương ')]
    if len(chuong) != 10:
        loi.append('Khung: có %d chương, cần đúng 10.' % len(chuong))
    for k, (ten, tieu_muc) in enumerate(CHUONG):
        if k >= len(chuong):
            break
        c = chuong[k]
        hop_c9 = (k == 8 and c['ten'].startswith('Chương 9. Nguyên tắc làm việc, giấy tờ'))
        if not c['ten'].startswith(ten) and not hop_c9:
            loi.append('Khung dòng %d: tiêu đề "%s" không đúng mẫu "%s".' % (c['dong'], c['ten'], ten))
        idx = sec.index(c)
        subs = []
        for s in sec[idx + 1:]:
            if s['cap'] == 1:
                break
            if s['cap'] == 2:
                subs.append(s)
        if [s['ten'] for s in subs] != tieu_muc:
            loi.append('Khung %s: tiểu mục %s, cần %s.' % (ten.split('.')[0], [s['ten'] for s in subs] or 'không có', tieu_muc or 'không có tiểu mục'))
    for ten in ('Dữ kiện đã khóa', 'Tóm tắt tổng quan'):
        if not any(s['ten'] == ten for s in sec):
            loi.append('Khung: thiếu phần "%s".' % ten)

    # Thân bài: mọi dòng văn xuôi từ Tóm tắt đến hết, trừ bảng và tiêu đề (bỏ thẻ ẩn <!-- K... --> khỏi thân kiểm văn)
    start = next((s['dong'] for s in sec if s['ten'] == 'Tóm tắt tổng quan'), 0)
    raw_body = [(i, l) for i, l in enumerate(lines, 1) if i > start and l.strip() and not l.startswith('#') and not is_table(l)]
    body = [(i, re.sub(r'\s*<!--\s*[^>]+\s*-->', '', l).rstrip()) for i, l in raw_body]
    body = [(i, l) for i, l in body if l.strip()]
    body_text = '\n'.join(l for i, l in body)

    # 2. Thuật ngữ trong thân bài
    for t in THUAT_NGU:
        pat = r'(?<![A-Za-zÀ-ỹ])' + re.escape(t) + r'(?![A-Za-zÀ-ỹ])'
        hits = [i for i, l in body if re.search(pat, l)]
        if hits:
            loi.append('Thuật ngữ "%s" trong thân bài, dòng %s.' % (t, ', '.join(map(str, hits[:8]))))
    for t in PHONG_DAI:
        hits = [i for i, l in body if t in l.lower()]
        if hits:
            loi.append('Từ phóng đại hoặc xếp hạng "%s", dòng %s.' % (t, ', '.join(map(str, hits[:8]))))
    for p in TU_XUNG:
        hits = [i for i, l in body if re.search(p, l, re.I)]
        if hits:
            loi.append('Người viết tự xưng (%s), dòng %s.' % (re.sub(r'\(\?<![^)]*\)|\\b', '', p), ', '.join(map(str, hits[:8]))))
    for cum in CUM_DICH_MAY:
        hits = [i for i, l in body if cum in l.lower()]
        if hits:
            loi.append('Cụm diễn đạt dịch máy hoặc gượng trong thân bài "%s", dòng %s.' % (cum, ', '.join(map(str, hits[:8]))))

    # 3. Dấu câu và trình bày
    for i, l in body:
        if '—' in l or ' – ' in l:
            loi.append('Gạch ngang dài, dòng %d.' % i)
        if re.search(r'\([^)]*\)', l) and not re.match(r'^\d+\.', l.strip()):
            nhac.append('Ngoặc đơn giữa câu, dòng %d.' % i)
        if re.search(r'[A-Za-zÀ-ỹ]/[A-Za-zÀ-ỹ]', l):
            loi.append('Dấu "/" trong câu, dòng %d.' % i)
        if re.match(r'^\s*[-*•]\s', l):
            loi.append('Gạch đầu dòng trong thân bài, dòng %d.' % i)
        if '!' in l:
            nhac.append('Câu cảm thán, dòng %d.' % i)
        for m in re.finditer(r'([^,.;:]{1,60}), (và|rồi|chứ|hơn là) ', l):
            if len(words(m.group(1))) <= 8:
                nhac.append('Dấu phẩy trước "%s" sau vế ngắn, dòng %d: "...%s, %s".' % (m.group(2), i, m.group(1)[-30:], m.group(2)))
    for t in HOA_MY:
        hits = [i for i, l in body if t in l.lower()]
        if hits:
            nhac.append('Hình ảnh ẩn dụ "%s", dòng %s: kiểm xem có thêm thông tin không.' % (t, ', '.join(map(str, hits[:5]))))

    # 3b. Bảng: gạch nối và bảng đầu bài
    for i, l in enumerate(lines, 1):
        if is_table(l) and ('–' in l or '—' in l or re.search(r'\d\s*-\s*\d', l)):
            loi.append('Dòng bảng %d dùng gạch nối cho khoảng thời gian hoặc tuổi; viết bằng chữ "đến".' % i)
    sdk = next((x for x in sec if x['ten'] == 'Dữ kiện đã khóa'), None)
    if sdk:
        cot1 = ' '.join(l.split('|')[1] for i, l in sdk['than'] if is_table(l) and l.count('|') >= 3).lower()
        thieu = [d for d in DONG_DAU_BAI if d.lower() not in cot1]
        if thieu:
            loi.append('Bảng "Dữ kiện đã khóa" thiếu dòng: %s.' % ', '.join(thieu))

    # 3c. Chương 7
    c7 = next((x for x in sec if x['cap'] == 1 and x['ten'].startswith('Chương 7')), None)
    if c7:
        t7 = ' '.join(l for i, l in c7['than'])
        if KHUYEN_CAO_7 not in t7:
            loi.append('Chương 7 thiếu câu khuyến cáo đúng nguyên văn: "%s"' % KHUYEN_CAO_7)
        for t in TRIEU_CHUNG:
            if t in t7.lower():
                loi.append('Chương 7 có triệu chứng hẹp hoặc tên bệnh: "%s".' % t)
        if a.phieu_luan:
            m7 = re.search(r'^H7\s*\|.*?hệ:\s*([^|]+)', open(a.phieu_luan, encoding='utf-8').read(), re.M)
            he = [x.strip().lower() for x in m7.group(1).split(',') if x.strip()] if m7 else []
            for c in sentences(t7):
                cl = c.lower()
                co_he = any(re.search(r'(?<![a-zà-ỹđ])' + re.escape(h) + r'(?![a-zà-ỹđ])', cl) for h in he)
                khen = re.search(r'(?<![a-zà-ỹđ])(khá tốt|rất tốt|tốt|vững|ổn định|khỏe mạnh|dồi dào|bền bỉ)(?![a-zà-ỹđ])', cl)
                khuyen = re.search(r'(?<![a-zà-ỹđ])(giữ|duy trì|nên|cần|hãy|để|tập)(?![a-zà-ỹđ])', cl)
                if co_he and khen and not khuyen:
                    loi.append('Chương 7 có câu khen hệ thuộc hướng chính (%s): "%s..."' % (', '.join(he), c[:80]))

    # 3c2. Bối cảnh văn phòng khi D3 không ghi làm trong tổ chức
    if a.phieu_luan:
        m3 = re.search(r'^D3\s*\|.*?hình thức:\s*([^|]+)', open(a.phieu_luan, encoding='utf-8').read(), re.M)
        ht = m3.group(1).lower() if m3 else ''
        if not re.search(r'(tổ chức|làm thuê|công ty|cơ quan|doanh nghiệp|nhân viên)', ht):
            vp = re.findall(r'(?<![a-zà-ỹđ])(cơ quan|công sở|cấp trên|sếp|buổi họp|cuộc họp|phòng ban|trưởng nhóm|lãnh đạo|văn phòng)(?![a-zà-ỹđ])', body_text.lower())
            if len(vp) > 2:
                loi.append('Bài dựng %d cảnh hay từ kiểu văn phòng (%s) trong khi D3 không ghi hình thức làm trong tổ chức; đổi sang từ trung tính như người giao việc, khách, người cùng làm.' % (len(vp), ', '.join(sorted(set(vp)))))

    # 3c3. R12: Chương 5 khoảng năm tình cảm, lời mời mốc thật, lời cổ cấm
    c5 = next((x for x in sec if x['cap'] == 1 and x['ten'].startswith('Chương 5')), None)
    if c5:
        j = sec.index(c5)
        k = next((n for n in range(j + 1, len(sec)) if sec[n]['cap'] == 1), len(sec))
        t5 = ' '.join(l for x in sec[j:k] for i, l in x['than'])
        t5l = t5.lower()
        for m in re.finditer(r'(?<![a-zà-ỹđ])năm (\d{4})[^.]{0,40}?(cưới|kết hôn|chia tay|ly hôn|lấy vợ|lấy chồng)', t5l):
            loi.append('Chương 5 gắn năm %s với "%s"; chỉ nói khoảng năm chuyện tình cảm có bước tiến hoặc thay đổi đáng chú ý.' % (m.group(1), m.group(2)))
        if not re.search(r'(kể|chia sẻ|cho biết|gửi)[^.]{0,80}(mốc|năm)', t5l):
            loi.append('Chương 5 thiếu câu mời người xem kể một mốc thật (năm gặp người yêu, năm chia tay, năm về sống chung).')
        if a.phieu_luan:
            m5 = re.search(r'^T5\s*\|.*?khoảng năm:\s*([^|]+)', open(a.phieu_luan, encoding='utf-8').read(), re.M)
            if m5:
                ys = re.findall(r'\d{4}', m5.group(1))
                if ys and not all(y in t5 for y in (ys[0], ys[-1])):
                    loi.append('Chương 5 chưa nói khoảng năm %s của dòng T5.' % m5.group(1).strip())
    for t in ('khắc vợ', 'khắc chồng', 'khắc cha', 'khắc mẹ', 'tuổi thọ', 'đoản thọ', 'yểu mệnh', 'ngồi tù', 'tù tội', 'bần tiện', 'hèn kém'):
        hits = [i for i, l in body for m in re.finditer(re.escape(t), l.lower()) if 'không' not in l.lower()[max(0, m.start() - 140):m.start()]]
        if hits:
            loi.append('Lời cổ hoặc ngoài ranh giới "%s", dòng %s.' % (t, ', '.join(map(str, hits[:8]))))

    # 3d. Từng năm Lưu Niên
    nam_sec = [x for x in sec if x['cap'] == 3 and x['ten'].startswith('Năm ')]
    mo_dau = Counter()
    for x in nam_sec:
        t = ' '.join(l for i, l in x['than'] if l.strip() and not is_table(l))
        n = len(words(t))
        if n < 200:
            loi.append('%s: %d từ, cần khoảng 250 đến 450 từ với chủ đề năm và mốc tháng.' % (x['ten'].split(',')[0], n))
        elif n > 600:
            nhac.append('%s: %d từ, dài hơn mức 250 đến 450 từ.' % (x['ten'].split(',')[0], n))
        if not re.search(r'(ngày \d{1,2} tháng \d{1,2}|\d{1,2}/\d{1,2})', t):
            loi.append('%s: chưa có mốc tháng ghi ngày cụ thể theo bảng Lưu Nguyệt.' % x['ten'].split(',')[0])
        if P and x['ten'][4:8].isdigit():
            yy = next((y for y in P.get('luu_nien', []) if str(y['nam']) == x['ten'][4:8]), None)
            if yy and yy.get('luu_nguyet'):
                bd = {(int(m['tu'][:2]), int(m['tu'][3:5])) for m in yy['luu_nguyet']}
                kt = {(int(m['den'][:2]), int(m['den'][3:5])) for m in yy['luu_nguyet']}
                for d1, m1, d2, m2 in re.findall(r'ngày (\d{1,2}) tháng (\d{1,2})(?: năm \d{4})? đến ngày (\d{1,2}) tháng (\d{1,2})', t):
                    if (int(d1), int(m1)) not in bd:
                        loi.append('%s: mốc bắt đầu ngày %s tháng %s không trùng ngày đầu tháng tiết nào trong bảng Lưu Nguyệt.' % (x['ten'].split(',')[0], d1, m1))
                    if (int(d2), int(m2)) not in kt:
                        loi.append('%s: mốc kết thúc ngày %s tháng %s không trùng ngày cuối tháng tiết nào trong bảng Lưu Nguyệt.' % (x['ten'].split(',')[0], d2, m2))
        ss = sentences(t)
        if ss:
            mo_dau[' '.join(words(ss[0])[:4]).lower()] += 1
    for k, n in mo_dau.items():
        if n >= 3:
            nhac.append('%d năm Lưu Niên mở đầu cùng một khung "%s...".' % (n, k))

    # 3e. Từ dễ thành sáo, lời khuyên cuối đoạn
    low = body_text.lower()
    sao = [(t, len(re.findall(r'(?<![a-zà-ỹ])' + re.escape(t) + r'(?![a-zà-ỹ])', low))) for t in TU_SAO]
    sao = [x for x in sao if x[1] >= 12]
    if sao:
        nhac.append('Từ lặp nhiều, kiểm xem có đang dán một nhãn lên mọi chương: %s.' % ', '.join('"%s" %d lần' % x for x in sao))
    doan = [d.strip() for d in '\n'.join('' if (l.startswith('#') or is_table(l)) else re.sub(r'\s*<!--\s*[^>]+\s*-->', '', l) for l in lines[start:]).split('\n\n') if len(words(d)) > 30]
    if doan:
        kl = sum(1 for d in doan if re.search(r'(?<![a-zà-ỹ])(nên|cần|hãy)(?![a-zà-ỹ])', (sentences(d) or [''])[-1].lower()))
        if kl / len(doan) > 0.4:
            nhac.append('%d trên %d đoạn kết bằng lời khuyên; chỉ giữ lời khuyên gắn với cơ chế riêng, khoảng một phần ba số đoạn.' % (kl, len(doan)))
    mo = Counter(' '.join(words(x)[:2]).lower() for x in sentences(body_text))
    for k, n in mo.most_common(5):
        if k in ('tuy nhiên', 'ngược lại', 'tuy vậy', 'dù vậy', 'bên cạnh', 'nhờ đó', 'nhờ vậy', 'hệ quả', 'nhìn tổng') and n >= 8:
            nhac.append('%d câu mở đầu bằng "%s"; đổi cách nối hoặc bỏ bớt.' % (n, k))

    # 4. Câu
    sents = sentences(body_text)
    dai = [s for s in sents if len(words(s)) > 60]
    for s in dai:
        loi.append('Câu quá 60 từ (%d từ): "%s..."' % (len(words(s)), s[:80]))
    lens = [len(words(s)) for s in sents] or [0]
    # chuỗi câu cụt
    run = 0
    for n in lens:
        run = run + 1 if n < 8 else 0
        if run == 4:
            nhac.append('Có chuỗi 4 câu dưới 8 từ liền nhau.')

    # 5. Khung câu lặp giữa các chương
    grams = Counter()
    for s in sents:
        w = [x.lower() for x in words(s)]
        for k in range(len(w) - 4):
            grams[' '.join(w[k:k + 5])] += 1
    lap = [(g, n) for g, n in grams.most_common(40) if n >= 3 and not re.search(r'\d', g)]
    for g, n in lap[:10]:
        nhac.append('Cụm 5 từ lặp %d lần: "%s".' % (n, g))

    # 6. Độ dài
    tong = len(words(body_text))
    per = []
    for k, c in enumerate(chuong):
        idx = sec.index(c)
        nxt = chuong[k + 1]['dong'] if k + 1 < len(chuong) else len(lines) + 1
        t = '\n'.join(l for i, l in body if c['dong'] < i < nxt)
        per.append(len(words(t)))
    if tong < 6000:
        nhac.append('Độ dài: %d từ, ngắn bất thường. Kiểm Phiếu luận xem còn câu hỏi có tín hiệu chưa trả lời; không thêm câu chung chung.' % tong)
    elif tong > 12000:
        nhac.append('Độ dài: %d từ, dài bất thường. Kiểm Sổ ý xem có cơ chế nào bị kể lại ở nhiều chương.' % tong)

    # 7. Khớp dữ kiện
    if P:
        ln = {x['nam']: x for x in P['luu_nien']}
        tieu_de_nam = [s for s in sec if s['cap'] == 3]
        for s in tieu_de_nam:
            m = re.match(r'^Năm (\d{4}), ([^,]+), (\d+) tuổi, (\d+) tuổi mụ$', s['ten'])
            if not m:
                loi.append('Tiêu đề năm dòng %d sai mẫu "Năm 2026, Bính Ngọ, 30 tuổi, 31 tuổi mụ".' % s['dong'])
                continue
            y, cc, t1, t2 = int(m.group(1)), m.group(2).strip(), int(m.group(3)), int(m.group(4))
            x = ln.get(y)
            if not x:
                loi.append('Năm %d không có trong Phiếu lá số.' % y)
                continue
            if cc != x['can_chi'] or t1 != x['tuoi_duong_lich'] or t2 != x['tuoi_mu']:
                loi.append('Năm %d: bài ghi %s, %d tuổi, %d tuổi mụ; phiếu là %s, %d tuổi, %d tuổi mụ.' % (y, cc, t1, t2, x['can_chi'], x['tuoi_duong_lich'], x['tuoi_mu']))
        if len(tieu_de_nam) != len(ln):
            loi.append('Có %d tiêu đề năm, phiếu có %d năm Lưu Niên.' % (len(tieu_de_nam), len(ln)))
        # Can Chi của năm nhắc trong bài
        can_chi_nam = {}
        for yy in range(1900, 2101):
            can_chi_nam[yy] = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'][(yy - 4) % 10] + ' ' + \
                ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'][(yy - 4) % 12]
        for i, l in enumerate(lines, 1):
            for m in re.finditer(r'(?:năm|Năm) (\d{4}),? ([A-ZÀ-Ỹ][a-zà-ỹ]+ [A-ZÀ-Ỹ][a-zà-ỹ]+)', l):
                y, cc = int(m.group(1)), m.group(2)
                if 1900 <= y <= 2100 and cc.split()[0] in ('Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý') and cc != can_chi_nam[y]:
                    loi.append('Dòng %d: năm %d ghi %s, đúng là %s.' % (i, y, cc, can_chi_nam[y]))
        # Bảng đại vận
        dv = [d['can_chi'] for d in P['dai_van']]
        sb = next((x for x in sec if x['ten'] == 'Bảng tóm tắt các đại vận'), None)
        bang = [l for i, l in (sb['than'] if sb else []) if is_table(l) and any(c in l for c in dv)]
        thay = [d for d in dv if any(d in l for l in bang)]
        if len(thay) < 6:
            loi.append('Bảng đại vận chỉ có %d đại vận khớp Phiếu lá số (cần ít nhất 6 đến 8).' % len(thay))
        else:
            vt = [next(k for k, l in enumerate(bang) if d in l) for d in thay]
            if vt != sorted(vt):
                loi.append('Thứ tự đại vận trong bảng không khớp Phiếu lá số.')
        tru = ' '.join(p['can_chi'] for p in P['tu_tru'])
        dau = '\n'.join(lines[:40])
        for p in P['tu_tru']:
            if p['can_chi'] not in dau:
                loi.append('Phần đầu bài thiếu trụ %s %s.' % (p['tru'], p['can_chi']))

    # 7b. A2: kiểm thẻ ẩn <!-- K... --> nối đoạn bài với kết luận trong Phiếu luận
    if a.phieu_luan:
        pl_txt = open(a.phieu_luan, encoding='utf-8').read()
        k_ton_tai = set(re.findall(r'^(K\d+\.\d+)\s*\|', pl_txt, re.M))
        k_rieng = set(re.findall(r'^(K\d+\.\d+)\s*\|\s*Riêng\b', pl_txt, re.M | re.I))
        k_trong_bai = []
        for l in lines:
            for m_tag in re.finditer(r'<!--\s*([^>]+?)\s*-->', l):
                ma_ds = re.findall(r'\bK\d+\.\d+\b', m_tag.group(1))
                k_trong_bai.extend(ma_ds)
        if not k_trong_bai:
            loi.append('Bài luận chưa có thẻ ẩn nối đoạn văn với kết luận (dạng <!-- K1.1 -->).')
        else:
            sai_ma = sorted(set(k_trong_bai) - k_ton_tai)
            if sai_ma:
                loi.append('Thẻ <!-- K... --> trỏ tới kết luận không có trong Phiếu luận: %s.' % ', '.join(sai_ma))
            thieu_rieng = sorted(k_rieng - set(k_trong_bai))
            if thieu_rieng:
                loi.append('Kết luận mức Riêng chưa xuất hiện trong thẻ <!-- K... --> của bài luận: %s.' % ', '.join(thieu_rieng))
    print('KIỂM BÀI (%s): %s' % (VERSION, a.bai))
    print('Độ dài thân bài: %d từ. Theo chương: %s.' % (tong, ', '.join('C%d %d' % (k + 1, n) for k, n in enumerate(per))))
    print('Câu: %d, trung bình %.1f từ, dài nhất %d từ.' % (len(sents), sum(lens) / max(1, len(lens)), max(lens)))
    print('')
    print('PHẢI SỬA (%d):' % len(loi))
    for x in loi:
        print('- ' + x)
    print('')
    print('NÊN XEM LẠI (%d):' % len(nhac))
    for x in nhac[:60]:
        print('- ' + x)
    print('')
    print('KẾT QUẢ: ' + ('ĐẠT CÁC KIỂM TRA MÁY' if not loi else 'CHƯA ĐẠT, sửa mục PHẢI SỬA rồi chạy lại'))
    return 0 if not loi else 1


if __name__ == '__main__':
    sys.exit(main())
