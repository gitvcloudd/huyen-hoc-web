#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""kiem_phieu.py: kiểm Phiếu luận trước khi được phép viết bài (R12).

Python 3 thuần. Script kiểm những điều đo được: đủ phần, đủ trường, đủ số
kết luận, tỷ lệ kết luận Riêng, căn cứ có thật trong Phiếu lá số (chữ và
quan hệ được nhắc phải có trong phiếu), cảnh không trùng nhau, câu đại trà,
chủ đề năm không trùng, cửa sổ tháng đúng ngày của bảng Lưu Nguyệt.

R12 kiểm thêm: dòng NEN hợp lệ và khớp lần chạy phieu_may.py bước 2; dòng KN chép đúng;
mã thẻ có thật và đủ số; độ chắc không vượt độ chắc của thẻ; TT-02 và vùng sức khỏe được dùng;
dòng T5 khoảng năm tình cảm; đại vận "hai mặt" được nói cả hai mặt.

Cách dùng:
  python3 kiem_phieu.py phieu_luan.md --phieu phieu.json --may phieu_may.json
Chỉ khi in "ĐẠT" mới được sang bước Viết.
"""
import re, sys, json, argparse
try:  # Windows: in tiếng Việt không lỗi
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass

VERSION = 'R12-phieu 2.4'
CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
QH = ['xung', 'hợp', 'hại', 'phá', 'hình']
DO_CHAC_HOP_LE = ('nói thẳng', 'nói kèm điều kiện', 'xu hướng')
DAI_TRA = ['ý chí vững vàng', 'tư duy thực tế', 'đầu óc thực tế', 'tinh thần tự chủ',
           'bản lĩnh vững vàng', 'đứng mũi chịu sào', 'chính kiến rõ ràng', 'coi trọng gia đình',
           'sống tình cảm', 'cân bằng công việc', 'cân bằng giữa công việc', 'khám sức khỏe định kỳ',
           'khám định kỳ', 'nghỉ ngơi hợp lý', 'chi tiêu hợp lý', 'quản lý tài chính tốt', 'nỗ lực không ngừng',
           'cần cố gắng', 'thành công rực rỡ', 'gặt hái nhiều thành công', 'may mắn bất ngờ', 'quý nhân giúp đỡ',
           'cơ hội và thách thức', 'vừa có thuận lợi vừa có khó khăn']
TRUONG_K = ['lời', 'căn cứ', 'cảnh', 'điều kiện', 'độ chắc']
HANH_HE = {'Mộc': ['gan', 'mật', 'gân'], 'Hỏa': ['tim', 'tuần hoàn', 'mắt', 'giấc ngủ', 'huyết'],
           'Thổ': ['tiêu hóa', 'cơ bắp', 'dạ dày'], 'Kim': ['hô hấp', 'phổi', 'da', 'đại tràng'],
           'Thủy': ['thận', 'tiết niệu', 'xương', 'tai', 'nội tiết']}
SO_K = {1: 4, 2: 4, 3: 4, 4: 4, 5: 4, 6: 3, 7: 3, 8: 3, 9: 3}


def tim_dai_tra(text):
    """Khớp cụm đại trà theo ranh giới từ (tránh chặn nhầm kiểu 'hoàn thành công việc')."""
    hits = []
    for g in DAI_TRA:
        pat = r'(?<![0-9A-Za-zÀ-ỹĐđ])' + re.escape(g) + r'(?![0-9A-Za-zÀ-ỹĐđ])'
        if re.search(pat, text or '', re.I):
            hits.append(g)
    return hits


def la_chip_a5(nhan, kho_qh):
    """Kiểm một chip căn cứ có theo chuẩn R12.3 (A5): C/NC, chữ+trụ, quan hệ phiếu, hoặc vận+năm."""
    s = re.sub(r'\s*\((?:CC2-\d{2}|[A-Z]{1,3}-\d{1,2}|T[1-6]|K1)\)\s*', ' ', nhan).strip()
    if re.match(r'^(NC|C\d+|NEN|KN|D3|T5|H7)\b', s):
        return True
    if re.search(r'(?:đại vận|lưu niên)\s+(?:\d{4}|[^\s)]+\s+[^\s)]+)', s, re.I) or re.search(
        r'\b(?:' + '|'.join(CAN) + r')\s+(?:' + '|'.join(CHI) + r')\s*\((?:đại vận|lưu niên|đại hạn)[^)]+\)', s, re.I
    ):
        return True
    co_chu = any(re.search(r'(?<![A-Za-zÀ-ỹĐđ])' + c + r'(?![A-Za-zÀ-ỹĐđ])', s) for c in CAN + CHI)
    if co_chu and re.search(r'\b(năm|tháng|ngày|giờ)\b|cung\s+(?:ngày|phu|thê|phối ngẫu)|trụ\s+(?:năm|tháng|ngày|giờ)', s, re.I):
        return True
    for m in re.finditer(r'(%s|%s)\s+(?:%s)\s+(%s|%s)' % ('|'.join(CAN), '|'.join(CHI), '|'.join(QH) + '|bán hợp|tam hợp|củng hợp|tam hội|tự hình', '|'.join(CAN), '|'.join(CHI)), s):
        return True
    if co_chu and any(q in s.lower() for q in ('hợp', 'xung', 'hình', 'hại', 'phá', 'củng', 'hội', 'phản ngâm', 'phục ngâm')):
        return True
    return False


def words(t):
    return re.findall(r'[0-9A-Za-zÀ-ỹĐđ]+', t.lower())


def grams(t, n=3):
    w = words(t)
    return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}


def giong(a, b):
    ga, gb = grams(a), grams(b)
    if not ga or not gb:
        return 0.0
    return len(ga & gb) / min(len(ga), len(gb))


def fields(parts):
    out = {}
    for p in parts:
        m = re.match(r'^\s*([^:]{1,20}):\s*(.*)$', p)
        if m:
            out[m.group(1).strip().lower()] = m.group(2).strip()
    return out


def kiem_buoc_nen(a, P, txt, sec, lay, chu, kho_qh, loi, nhac):
    """Kiểm riêng đầu ra bước nền b1a (A3, A4, NEN, NC, Cơ chế, Chân dung riêng)."""
    import os
    H = os.path.dirname(os.path.abspath(__file__))
    for ten in ('Nền', 'Cơ chế', 'Chân dung riêng'):
        if lay(ten) is None:
            loi.append('Thiếu phần "## %s".' % ten)

    bm_sec = 'Cấu trúc lá số' if lay('Cấu trúc lá số') is not None else ('Bộ máy lá số' if lay('Bộ máy lá số') is not None else None)
    if bm_sec is None:
        loi.append('Thiếu phần "## Cấu trúc lá số".')
    bm_lines = lay(bm_sec) if bm_sec else []
    for bm_ma in ('BM_NEN', 'BM_CAN', 'BM_CHI'):
        bm_d = next((l for l in bm_lines if re.match(r'^%s\s*\|' % bm_ma, l)), None)
        if not bm_d:
            loi.append('Phần "## %s" thiếu dòng "%s | lời: ... | căn cứ: ...".' % (bm_sec or 'Cấu trúc lá số', bm_ma))
        else:
            fbm = fields([p.strip() for p in bm_d.split('|')[1:]])
            if len(words(fbm.get('lời', ''))) < 6:
                loi.append('%s: thiếu hoặc lời giải thích quá ngắn (< 6 từ).' % bm_ma)
            cc_bm = fbm.get('căn cứ', '')
            if not cc_bm:
                loi.append('%s: thiếu trường "căn cứ:".' % bm_ma)
            else:
                for chip in [x.strip() for x in cc_bm.split(';') if x.strip()]:
                    if not la_chip_a5(chip, kho_qh):
                        nhac.append('%s: chip "%s" nên theo chuẩn A5.' % (bm_ma, chip))
                for c in CAN + CHI:
                    if re.search(r'(?<![A-Za-zÀ-ỹ])' + c + r'(?![A-Za-zÀ-ỹ])', cc_bm) and c not in chu:
                        loi.append('%s: căn cứ nhắc chữ %s không có trong lá số.' % (bm_ma, c))

    ma_c = set()
    for l in lay('Cơ chế') or []:
        m = re.match(r'^(C\d+)\s*\|(.*)$', l)
        if m:
            ma_c.add(m.group(1))
            if not re.search(r'chương chủ:\s*[1-9]', l):
                loi.append('Cơ chế %s thiếu "chương chủ: <số chương>".' % m.group(1))
    if not 3 <= len(ma_c) <= 6:
        loi.append('Có %d cơ chế, cần 3 đến 6.' % len(ma_c))

    nc = next((l for l in (lay('Nền') or []) if re.match(r'^NC\s*\|', l)), None)
    if not nc:
        loi.append('Phần Nền thiếu dòng "NC | nhật chủ: ... | thân: ... | hướng sinh hóa: ... | biểu hiện: ... | điểm vướng: ... | hỉ kỵ: ... | điều hậu: ...".')
    else:
        fn = fields([p.strip() for p in nc.split('|')[1:]])
        for t in ('nhật chủ', 'thân', 'hỉ kỵ'):
            if not fn.get(t):
                loi.append('NC: thiếu trường "%s:".' % t)
        for moi, cu in (('hướng sinh hóa', 'dòng khí'), ('biểu hiện', 'đầu ra'), ('điểm vướng', 'vướng')):
            if not (fn.get(moi) or fn.get(cu)):
                loi.append('NC: thiếu trường "%s:".' % moi)
        bieu_hien = fn.get('biểu hiện') or fn.get('đầu ra')
        if bieu_hien and not re.search(r'(tĩnh|động)', bieu_hien):
            loi.append('NC: "biểu hiện:" phải nói biểu hiện tĩnh hay động.')

    dg = next((l for l in (lay('Nền') or []) if re.match(r'^DG\s*\|', l)), None)
    if not dg:
        loi.append('Phần Nền thiếu dòng "DG | câu: <một câu định giọng riêng của lá số>".')
    else:
        fdg = fields([p.strip() for p in dg.split('|')[1:]])
        cau_dg = fdg.get('câu', '')
        if len(words(cau_dg)) < 10:
            loi.append('DG: câu định giọng quá ngắn (%d từ, cần ít nhất 10 từ).' % len(words(cau_dg)))
        for g in tim_dai_tra(cau_dg):
            loi.append('DG: câu định giọng chứa cụm đại trà "%s".' % g)

    cd = [l for l in (lay('Chân dung riêng') or []) if re.match(r'^P\d+\s*\|', l)]
    if not 5 <= len(cd) <= 7:
        loi.append('Có %d nét chân dung riêng, cần 5 đến 7.' % len(cd))
    co_nc = 0
    for l in cd:
        tu = l.split('từ:')[-1] if 'từ:' in l else ''
        so = len(set(re.findall(r'C\d+', tu)) & ma_c) + (1 if re.search(r'\bNC\b', tu) else 0)
        co_nc += 1 if re.search(r'\bNC\b', tu) else 0
        if so < 2:
            loi.append('Nét chân dung "%s..." cần ghi "từ:" ít nhất hai căn cứ (cơ chế có thật hoặc NC).' % l[:50])
        if not fields([p.strip() for p in l.split('|')[1:]]).get('không phải'):
            loi.append('Nét chân dung "%s..." thiếu trường "không phải:" (nét trái ngược mà người này không có).' % l[:50])
    if cd and co_nc < 2:
        loi.append('Cần ít nhất hai nét chân dung trỏ tới NC (đọc từ hướng sinh hóa và biểu hiện), hiện có %d.' % co_nc)
    for l in cd:
        for g in tim_dai_tra(l):
            loi.append('Nét chân dung có cụm đại trà "%s": "%s...".' % (g, l[:60]))

    DB = json.load(open(os.path.join(H, '..', 'knowledge', 'co_so_the.json'), encoding='utf-8'))
    ma_van = {v['ma'] for v in DB['van']}
    HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']
    dn = next((l for l in (lay('Nền') or []) if re.match(r'^NEN\s*\|', l)), None)
    if not dn:
        loi.append('Phần Nền thiếu dòng "NEN | cách: <mã bảng vận> | lấy theo: ... | dụng: <hành> | hỉ: ... | kỵ: ... | so máy: ...".')
    else:
        f = fields([p.strip() for p in dn.split('|')[1:]])
        for t in ('cách', 'lấy theo', 'dụng', 'hỉ', 'kỵ', 'so máy'):
            if not f.get(t):
                loi.append('NEN: thiếu trường "%s:".' % t)
        cach = (re.findall(r'[A-Z]{2}-\d+', f.get('cách', '')) or [''])[0]
        if cach not in ma_van:
            loi.append('NEN: "cách:" phải là một mã loại cách trong bảng vận (knowledge/THE_R12.md, mục Vận), ví dụ LK-6.')
        tach = lambda v: [x for x in HANH if x in v]
        dung, hi, ky = tach(f.get('dụng', '')), tach(f.get('hỉ', '')), tach(f.get('kỵ', ''))
        if len(dung) != 1:
            loi.append('NEN: "dụng:" phải là đúng một hành (Mộc, Hỏa, Thổ, Kim, Thủy).')
        if not ky:
            loi.append('NEN: "kỵ:" phải nêu ít nhất một hành.')
        if set(hi + dung) & set(ky):
            loi.append('NEN: một hành vừa nằm ở hỉ/dụng vừa nằm ở kỵ.')
        if a.may and os.path.exists(a.may):
            M = json.load(open(a.may, encoding='utf-8'))
            cm = M.get('cach_may', {})
            if cm.get('ban_khi') and len(words(f.get('lấy theo', ''))) < 8:
                loi.append('NEN: Phiếu máy có hai cách lấy cách khác nhau (theo thấu: %s; theo bản khí: %s); "lấy theo:" phải nói vì sao chọn (ít nhất 8 từ).' % (cm.get('cach'), cm.get('ban_khi')))

    print('KIỂM PHIẾU LUẬN (%s) [bước nền]: %s' % (VERSION, a.phieu_luan))
    print('Cơ chế: %d. Chân dung: %d.' % (len(ma_c), len(cd)))
    print('')
    print('PHẢI SỬA (%d):' % len(loi))
    for x in loi[:80]:
        print('- ' + x)
    print('')
    print('NÊN XEM LẠI (%d):' % len(nhac))
    for x in nhac[:30]:
        print('- ' + x)
    print('')
    print('KẾT QUẢ BƯỚC NỀN: ' + ('ĐẠT, được chạy phieu_may bước 2' if not loi else 'CHƯA ĐẠT, sửa phần đầu Phiếu luận'))
    return 0 if not loi else 1


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('phieu_luan')
    ap.add_argument('--phieu', required=True, help='Phiếu lá số JSON của bazi_calc.py')
    ap.add_argument('--may', help='Phiếu máy JSON của phieu_may.py (bắt buộc từ R12 khi --buoc all)')
    ap.add_argument('--buoc', choices=['all', 'nen'], default='all', help='all: kiểm đủ phiếu; nen: chỉ kiểm phần đầu b1a')
    a = ap.parse_args(argv)
    txt = open(a.phieu_luan, encoding='utf-8').read()
    P = json.load(open(a.phieu, encoding='utf-8'))
    loi, nhac = [], []

    # Tập chữ và chuỗi quan hệ có thật
    chu = set()
    for t in P['tu_tru']:
        chu.update([t['can'], t['chi']] + [h['can'] for h in t['tang_can']])
    for d in P['dai_van']:
        chu.update(d['can_chi'].split())
        chu.update(x.split(' (')[0] for x in d['tang_can_chi'])
    for y in P['luu_nien']:
        chu.update(y['can_chi'].split())
        chu.update(x.split(' (')[0] for x in y['tang_can_chi'])
    kho_qh = json.dumps(P, ensure_ascii=False)
    # Chữ được nhắc trong các quan hệ script đã in (ví dụ "Hợi Mùi củng hợp thiếu Mão") cũng hợp lệ
    ban = {k: v for k, v in P.items() if k != 'luu_nien'}
    ban['luu_nien'] = [{k: v for k, v in y.items() if k != 'luu_nguyet'} for y in P['luu_nien']]
    t_qh = json.dumps([ban.get('quan_he_nguyen_cuc'), ban.get('to_hop_ba_chu'), ban.get('dai_van'), ban['luu_nien']], ensure_ascii=False)
    chu.update(c for c in CAN + CHI if re.search(r'(?<![A-Za-zÀ-ỹ])' + c + r'(?![A-Za-zÀ-ỹ])', t_qh))

    # Tách phần
    sec = {}
    cur = None
    for l in txt.split('\n'):
        m = re.match(r'^##\s+(.*)$', l)
        if m:
            cur = m.group(1).strip()
            sec[cur] = []
        elif cur is not None and l.strip():
            sec[cur].append(l.strip())

    def lay(ten):
        return next((v for k, v in sec.items() if k.lower().startswith(ten.lower())), None)

    if a.buoc == 'nen':
        return kiem_buoc_nen(a, P, txt, sec, lay, chu, kho_qh, loi, nhac)

    for ten in ('Nền', 'Cơ chế', 'Chân dung riêng', 'Sổ ý', 'Thời vận'):
        if lay(ten) is None:
            loi.append('Thiếu phần "## %s".' % ten)

    # Cấu trúc lá số (A3; tương thích ngược Bộ máy lá số)
    bm_sec = 'Cấu trúc lá số' if lay('Cấu trúc lá số') is not None else ('Bộ máy lá số' if lay('Bộ máy lá số') is not None else None)
    if bm_sec is None:
        loi.append('Thiếu phần "## Cấu trúc lá số".')
    bm_lines = lay(bm_sec) if bm_sec else []
    for bm_ma in ('BM_NEN', 'BM_CAN', 'BM_CHI'):
        bm_d = next((l for l in bm_lines if re.match(r'^%s\s*\|' % bm_ma, l)), None)
        if not bm_d:
            loi.append('Phần "## %s" thiếu dòng "%s | lời: ... | căn cứ: ...".' % (bm_sec or 'Cấu trúc lá số', bm_ma))
        else:
            fbm = fields([p.strip() for p in bm_d.split('|')[1:]])
            if len(words(fbm.get('lời', ''))) < 6:
                loi.append('%s: thiếu hoặc lời giải thích quá ngắn (< 6 từ).' % bm_ma)
            if not fbm.get('căn cứ'):
                loi.append('%s: thiếu trường "căn cứ:".' % bm_ma)

    # Cơ chế
    ma_c = set()
    for l in lay('Cơ chế') or []:
        m = re.match(r'^(C\d+)\s*\|(.*)$', l)
        if m:
            ma_c.add(m.group(1))
            if not re.search(r'chương chủ:\s*[1-9]', l):
                loi.append('Cơ chế %s thiếu "chương chủ: <số chương>".' % m.group(1))
    if not 3 <= len(ma_c) <= 6:
        loi.append('Có %d cơ chế, cần 3 đến 6.' % len(ma_c))

    # Dòng NC
    nc = next((l for l in (lay('Nền') or []) if re.match(r'^NC\s*\|', l)), None)
    if not nc:
        loi.append('Phần Nền thiếu dòng "NC | nhật chủ: ... | thân: ... | hướng sinh hóa: ... | biểu hiện: ... | điểm vướng: ... | hỉ kỵ: ... | điều hậu: ...".')
    else:
        fn = fields([p.strip() for p in nc.split('|')[1:]])
        for t in ('nhật chủ', 'thân', 'hỉ kỵ'):
            if not fn.get(t):
                loi.append('NC: thiếu trường "%s:".' % t)
        for moi, cu in (('hướng sinh hóa', 'dòng khí'), ('biểu hiện', 'đầu ra'), ('điểm vướng', 'vướng')):
            if not (fn.get(moi) or fn.get(cu)):
                loi.append('NC: thiếu trường "%s:".' % moi)
        bieu_hien = fn.get('biểu hiện') or fn.get('đầu ra')
        if bieu_hien and not re.search(r'(tĩnh|động)', bieu_hien):
            loi.append('NC: "biểu hiện:" phải nói biểu hiện tĩnh hay động.')

    # Câu định giọng (A4)
    dg = next((l for l in (lay('Nền') or []) if re.match(r'^DG\s*\|', l)), None)
    if not dg:
        loi.append('Phần Nền thiếu dòng "DG | câu: <một câu định giọng riêng của lá số>".')
    else:
        fdg = fields([p.strip() for p in dg.split('|')[1:]])
        cau_dg = fdg.get('câu', '')
        if len(words(cau_dg)) < 10:
            loi.append('DG: câu định giọng quá ngắn (%d từ, cần ít nhất 10 từ).' % len(words(cau_dg)))
        for g in tim_dai_tra(cau_dg):
            loi.append('DG: câu định giọng chứa cụm đại trà "%s".' % g)

    # Chân dung
    cd = [l for l in (lay('Chân dung riêng') or []) if re.match(r'^P\d+\s*\|', l)]
    if not 5 <= len(cd) <= 7:
        loi.append('Có %d nét chân dung riêng, cần 5 đến 7.' % len(cd))
    co_nc = 0
    for l in cd:
        tu = l.split('từ:')[-1] if 'từ:' in l else ''
        so = len(set(re.findall(r'C\d+', tu)) & ma_c) + (1 if re.search(r'\bNC\b', tu) else 0)
        co_nc += 1 if re.search(r'\bNC\b', tu) else 0
        if so < 2:
            loi.append('Nét chân dung "%s..." cần ghi "từ:" ít nhất hai căn cứ (cơ chế có thật hoặc NC).' % l[:50])
        if not fields([p.strip() for p in l.split('|')[1:]]).get('không phải'):
            loi.append('Nét chân dung "%s..." thiếu trường "không phải:" (nét trái ngược mà người này không có).' % l[:50])
    if cd and co_nc < 2:
        loi.append('Cần ít nhất hai nét chân dung trỏ tới NC (đọc từ hướng sinh hóa và biểu hiện), hiện có %d.' % co_nc)
    for l in cd:
        for g in tim_dai_tra(l):
            loi.append('Nét chân dung có cụm đại trà "%s": "%s...".' % (g, l[:60]))

    # Kết luận theo chương
    tat_ca = []
    tong_chip, chip_chuan, chip_la = 0, 0, []
    for so in range(1, 10):
        dong = []
        for k, v in sec.items():
            if re.match(r'^Chương %d(\D|$)' % so, k):
                dong += v
        ks = [l for l in dong if re.match(r'^K%d\.\d+\s*\|' % so, l)]
        thieu_cc = any(l.lower().startswith('không đủ căn cứ') for l in dong)
        if len(ks) < SO_K[so] and not (thieu_cc and len(ks) >= 2):
            loi.append('Chương %d có %d kết luận, cần ít nhất %d. Nếu lá số thật sự không đủ căn cứ ở câu hỏi nào, ghi dòng "Không đủ căn cứ: ..." cho câu hỏi đó.' % (so, len(ks), SO_K[so]))
        rieng = 0
        for idx, l in enumerate(ks):
            parts = [p.strip() for p in l.split('|')]
            ma = parts[0]
            muc = parts[1].lower() if len(parts) > 1 else ''
            f = fields(parts[2:])
            if muc not in ('riêng', 'nhóm'):
                loi.append('%s: cột thứ hai phải là "Riêng" hoặc "Nhóm" (kết luận đại trà thì bỏ).' % ma)
            if muc == 'riêng':
                rieng += 1
            if idx == 0 and muc != 'riêng':
                loi.append('%s: kết luận đầu chương phải ở mức Riêng.' % ma)
            for t in TRUONG_K:
                if not f.get(t):
                    loi.append('%s: thiếu trường "%s:".' % (ma, t))
            ly_ = f.get('lý') or f.get('ly') or ''
            if len(words(ly_)) < 8 or re.fullmatch(r'[\s,;C\d]+', ly_):
                loi.append('%s: thiếu hoặc lý giải "lý:" quá ngắn (%d từ, cần >= 8 từ giải thích bằng lời).' % (ma, len(words(ly_))))
            dc_ = (f.get('độ chắc') or '').strip()
            if dc_ and dc_ not in DO_CHAC_HOP_LE:
                loi.append('%s: độ chắc "%s" không hợp lệ (chỉ dùng: %s).' % (ma, dc_, ', '.join(DO_CHAC_HOP_LE)))
            loi_ = f.get('lời', '')
            if loi_ and len(words(loi_)) < 10:
                loi.append('%s: lời kết luận quá ngắn (%d từ), viết đủ ý như sẽ xuất hiện trong bài.' % (ma, len(words(loi_))))
            for g in tim_dai_tra(loi_):
                loi.append('%s: cụm đại trà "%s" trong lời kết luận.' % (ma, g))
            canh = f.get('cảnh', '')
            if canh and len(words(canh)) < 12:
                loi.append('%s: cảnh quá sơ sài (%d từ); tả một tình huống cụ thể: ở đâu, với ai, bạn làm gì.' % (ma, len(words(canh))))
            cc = f.get('căn cứ', '')
            if cc:
                if not (set(re.findall(r'C\d+', cc)) & ma_c) and not any(c in cc for c in CAN + CHI):
                    loi.append('%s: căn cứ không trỏ tới cơ chế hay chữ nào của lá số.' % ma)
                for c in set(re.findall(r'C\d+', cc)) - ma_c:
                    loi.append('%s: căn cứ trỏ tới %s nhưng không có cơ chế này.' % (ma, c))
                for c in CAN + CHI:
                    if re.search(r'(?<![A-Za-zÀ-ỹ])' + c + r'(?![A-Za-zÀ-ỹ])', cc) and c not in chu:
                        loi.append('%s: căn cứ nhắc chữ %s nhưng chữ này không có trong bốn trụ, các đại vận hay các năm xem (chữ của tháng chỉ dùng ở phần Thời vận).' % (ma, c))
                for m in re.finditer(r'(%s)\s+(%s)\s+(%s)' % ('|'.join(CHI), '|'.join(QH), '|'.join(CHI)), cc):
                    x, q, y = m.groups()
                    if ('%s %s %s' % (x, q, y)) not in kho_qh and ('%s %s %s' % (y, q, x)) not in kho_qh:
                        loi.append('%s: quan hệ "%s %s %s" không có trong Phiếu lá số.' % (ma, x, q, y))
                for chip in [x.strip() for x in cc.split(';') if x.strip()]:
                    tong_chip += 1
                    if la_chip_a5(chip, kho_qh):
                        chip_chuan += 1
                    else:
                        chip_la.append('%s: "%s"' % (ma, chip))
            tat_ca.append((ma, loi_, canh))
        if ks and rieng * 2 < len(ks):
            loi.append('Chương %d: %d trên %d kết luận ở mức Riêng, cần ít nhất một nửa.' % (so, rieng, len(ks)))
    if tong_chip:
        ty_le = chip_chuan / tong_chip
        if ty_le < 0.85:
            loi.append('Chuẩn chip A5 chỉ đạt %d/%d (%.0f%% < 85%%): %s.' % (chip_chuan, tong_chip, 100 * ty_le, '; '.join(chip_la[:8])))
        elif chip_la:
            nhac.append('Có %d/%d chip chưa theo chuẩn A5 (chữ+trụ / quan hệ / vận+năm): %s.' % (len(chip_la), tong_chip, '; '.join(chip_la[:6])))

    # Mô tả công việc Chương 3
    c3 = [l for k, v in sec.items() if re.match(r'^Chương 3(\D|$)', k) for l in v]
    d3 = next((l for l in c3 if re.match(r'^D3\s*\|', l)), None)
    if not d3:
        loi.append('Chương 3 thiếu dòng "D3 | trục: ... | sản phẩm: ... | không gian: ... | cách làm: ... | quan hệ: ... | tự chủ: ... | hình thức: ...".')
    else:
        f3 = fields([p.strip() for p in d3.split('|')[1:]])
        for t in ('trục', 'môi trường hợp', 'môi trường khó', 'sản phẩm', 'không gian', 'quan hệ', 'tự chủ', 'hình thức'):
            if not f3.get(t):
                loi.append('D3: thiếu trường "%s:".' % t)
        if not (f3.get('cách làm') or f3.get('nhịp')):
            loi.append('D3: thiếu trường "cách làm:".')
        if f3.get('trục') and not re.search(r'(Thực|Thương|Tài|Quan|Sát|Ấn|Kiêu|Tỷ|Kiếp)', f3['trục']):
            loi.append('D3: "trục:" phải nêu nhóm Thập Thần tạo giá trị chính.')

    # Hướng chính Chương 7
    c7 = [l for k, v in sec.items() if re.match(r'^Chương 7(\D|$)', k) for l in v]
    h7 = next((l for l in c7 if re.match(r'^H7\s*\|', l)), None)
    if not h7:
        loi.append('Chương 7 thiếu dòng "H7 | hướng chính: ... | hệ: ... | thiên lệch: ...".')
    else:
        f7 = fields([p.strip() for p in h7.split('|')[1:]])
        for t in ('hướng chính', 'hệ', 'thiên lệch'):
            if not f7.get(t):
                loi.append('H7: thiếu trường "%s:".' % t)
        hanh = [h for h in HANH_HE if h in f7.get('thiên lệch', '')]
        if f7.get('thiên lệch') and not hanh:
            loi.append('H7: "thiên lệch:" phải nêu hành quá vượng, quá suy hoặc bị khắc nặng nhất (Mộc, Hỏa, Thổ, Kim, Thủy).')
        if len(hanh) == 1 and f7.get('hệ') and not any(k in f7['hệ'].lower() for k in HANH_HE[hanh[0]]):
            loi.append('H7: thiên lệch là %s nhưng danh sách hệ không có hệ nào của %s (%s).' % (hanh[0], hanh[0], ', '.join(HANH_HE[hanh[0]])))

    # Trùng lặp
    for i in range(len(tat_ca)):
        for j in range(i + 1, len(tat_ca)):
            a1, l1, c1 = tat_ca[i]
            a2, l2, c2 = tat_ca[j]
            if c1 and c2 and giong(c1, c2) > 0.5:
                loi.append('Cảnh của %s và %s gần như trùng nhau; mỗi cảnh chỉ dùng một lần.' % (a1, a2))
            if l1 and l2 and giong(l1, l2) > 0.6:
                nhac.append('Lời kết luận %s và %s gần giống nhau; kiểm Sổ ý xem có phải một ý nói hai lần.' % (a1, a2))

    # Thời vận
    tv = lay('Thời vận') or []
    for y in P['luu_nien']:
        nam = y['nam']
        dong = next((l for l in tv if re.match(r'^N%d\s*\|' % nam, l)), None)
        if not dong:
            loi.append('Thời vận thiếu dòng "N%d | chủ đề: ... | mốc tháng: ... | việc nên làm: ...".' % nam)
            continue
        f = fields([p.strip() for p in dong.split('|')[1:]])
        if not f.get('chủ đề'):
            loi.append('N%d: thiếu "chủ đề:".' % nam)
        cs = f.get('mốc tháng') or f.get('cửa sổ', '')
        bat_dau = {t['tu'][:5] for t in y.get('luu_nguyet', [])}
        ket_thuc = {t['den'][:5] for t in y.get('luu_nguyet', [])}
        cap = re.findall(r'(\d{1,2})/(\d{1,2})(?:/\d{4})?\s*đến\s*(\d{1,2})/(\d{1,2})', cs)
        if len(cap) > 4:
            nhac.append('N%d: nhiều mốc tháng (%d), nên giữ gọn 1 đến 3 mốc nổi bật.' % (nam, len(cap)))
        for d1, m1, d2, m2 in cap:
            s1, s2 = '%02d/%02d' % (int(d1), int(m1)), '%02d/%02d' % (int(d2), int(m2))
            if bat_dau and s1 not in bat_dau:
                loi.append('N%d: mốc bắt đầu %s không trùng ngày đầu tháng tiết nào trong bảng Lưu Nguyệt.' % (nam, s1))
            if ket_thuc and s2 not in ket_thuc:
                loi.append('N%d: mốc kết thúc %s không trùng ngày cuối tháng tiết nào trong bảng Lưu Nguyệt.' % (nam, s2))
        if not f.get('việc nên làm'):
            loi.append('N%d: thiếu "việc nên làm:".' % nam)
    chu_de = [(l.split('|')[0].strip(), fields([p for p in l.split('|')[1:]]).get('chủ đề', '')) for l in tv if re.match(r'^N\d{4}', l)]
    for i in range(len(chu_de)):
        for j in range(i + 1, len(chu_de)):
            if chu_de[i][1] and chu_de[j][1] and giong(chu_de[i][1], chu_de[j][1]) > 0.5:
                loi.append('Chủ đề %s và %s gần như trùng nhau; mỗi năm cần một chủ đề riêng.' % (chu_de[i][0], chu_de[j][0]))

    kiem_r12(a, P, txt, sec, lay, loi, nhac)

    print('KIỂM PHIẾU LUẬN (%s): %s' % (VERSION, a.phieu_luan))
    print('Cơ chế: %d. Chân dung: %d. Kết luận: %d.' % (len(ma_c), len(cd), len(tat_ca)))
    print('')
    print('PHẢI SỬA (%d):' % len(loi))
    for x in loi[:80]:
        print('- ' + x)
    print('')
    print('NÊN XEM LẠI (%d):' % len(nhac))
    for x in nhac[:30]:
        print('- ' + x)
    print('')
    print('KẾT QUẢ: ' + ('ĐẠT, được sang bước Viết' if not loi else 'CHƯA ĐẠT, sửa Phiếu luận rồi chạy lại; chưa được viết bài'))
    return 0 if not loi else 1


def kiem_r12(a, P, txt, sec, lay, loi, nhac):
    import os
    H = os.path.dirname(os.path.abspath(__file__))
    if not a.may or not os.path.exists(a.may):
        loi.append('Thiếu Phiếu máy: chạy "python3 scripts/phieu_may.py --phieu phieu.json --nen ... --luu phieu_may.json" rồi chạy lại kiem_phieu với --may phieu_may.json.')
        return
    M = json.load(open(a.may, encoding='utf-8'))
    DB = json.load(open(os.path.join(H, '..', 'knowledge', 'co_so_the.json'), encoding='utf-8'))
    do_chac = {c['ma']: c['do_chac'] for c in DB['the']}
    ma_van = {v['ma'] for v in DB['van']}
    HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']
    nen_sec = lay('Nền') or []
    # NEN
    dn = next((l for l in nen_sec if re.match(r'^NEN\s*\|', l)), None)
    if not dn:
        loi.append('Phần Nền thiếu dòng "NEN | cách: <mã bảng vận> | lấy theo: ... | dụng: <hành> | hỉ: ... | kỵ: ... | so máy: ...".')
        return
    f = fields([p.strip() for p in dn.split('|')[1:]])
    for t in ('cách', 'lấy theo', 'dụng', 'hỉ', 'kỵ', 'so máy'):
        if not f.get(t):
            loi.append('NEN: thiếu trường "%s:".' % t)
    cach = (re.findall(r'[A-Z]{2}-\d+', f.get('cách', '')) or [''])[0]
    if cach not in ma_van:
        loi.append('NEN: "cách:" phải là một mã loại cách trong bảng vận (knowledge/THE_R12.md, mục Vận), ví dụ LK-6.')
    tach = lambda v: [x for x in HANH if x in v]
    dung, hi, ky = tach(f.get('dụng', '')), tach(f.get('hỉ', '')), tach(f.get('kỵ', ''))
    if len(dung) != 1:
        loi.append('NEN: "dụng:" phải là đúng một hành (Mộc, Hỏa, Thổ, Kim, Thủy).')
    if not ky:
        loi.append('NEN: "kỵ:" phải nêu ít nhất một hành.')
    if set(hi + dung) & set(ky):
        loi.append('NEN: một hành vừa nằm ở hỉ/dụng vừa nằm ở kỵ.')
    cm = M.get('cach_may', {})
    if cm.get('ban_khi') and len(words(f.get('lấy theo', ''))) < 8:
        loi.append('NEN: Phiếu máy có hai cách lấy cách khác nhau (theo thấu: %s; theo bản khí: %s); "lấy theo:" phải nói vì sao chọn (ít nhất 8 từ).' % (cm.get('cach'), cm.get('ban_khi')))
    # Khớp bước 2
    n = M.get('nen')
    if not n:
        loi.append('Phiếu máy mới ở bước 1. Chạy bước 2 với đúng NEN: phieu_may.py --phieu phieu.json --nen "cach=%s;dung=%s;hi=%s;ky=%s" --luu %s' % (cach, ','.join(dung), ','.join(hi), ','.join(ky), a.may))
        return
    if (n.get('cach'), n.get('dung'), sorted(n.get('hi', [])), sorted(n.get('ky', []))) != (cach, (dung or [''])[0], sorted(hi), sorted(ky)):
        loi.append('Dòng NEN khác NỀN đã chạy ở phieu_may bước 2 (%s; dụng %s; hỉ %s; kỵ %s). Chạy lại bước 2 với đúng NEN và chép lại dòng KN.' % (n.get('cach'), n.get('dung'), ','.join(n.get('hi', [])), ','.join(n.get('ky', []))))
    sys.path.insert(0, H)
    from phieu_may import dong_kn
    kn_dung = dong_kn(M)
    kn = next((l for l in nen_sec if re.match(r'^KN\s*\|', l)), None)
    chuan = lambda x: re.sub(r'\s+', ' ', x.replace('`', '')).strip()
    if not kn:
        loi.append('Phần Nền thiếu dòng KN; chép nguyên dòng phieu_may.py in ra: %s' % kn_dung)
    elif chuan(kn) != chuan(kn_dung):
        loi.append('Dòng KN không khớp Phiếu máy; chép lại nguyên văn: %s' % kn_dung)
    K = M.get('kiem_nen') or {}
    # Thẻ trong căn cứ
    the_ch = {}
    the_re = re.compile(r'\b(CC2-\d{2}|[A-Z]{1,2}-\d{1,2})\b')
    for so in range(1, 10):
        dong = [l for k, v in sec.items() if re.match(r'^Chương %d(\D|$)' % so, k) for l in v]
        for l in dong:
            if not re.match(r'^K%d\.\d+\s*\|' % so, l):
                continue
            ff = fields([p.strip() for p in l.split('|')[2:]])
            ma = l.split('|')[0].strip()
            nguon_the = ff.get('căn cứ', '') + ' ' + ff.get('thẻ', '')
            for c in the_re.findall(nguon_the):
                if c not in do_chac and c not in ma_van:
                    loi.append('%s: mã thẻ %s không có trong knowledge/THE_R12.md.' % (ma, c))
                    continue
                the_ch.setdefault(so, []).append(c)
                if 'không ủng hộ' in do_chac.get(c, '') and 'nói thẳng' in ff.get('độ chắc', '').lower():
                    loi.append('%s: thẻ %s có độ chắc "%s" nên không được ghi "nói thẳng".' % (ma, c, do_chac[c]))
            if so == 1:
                the_ch.setdefault('bang_kiem', []).extend(re.findall(r'\b(TT-02|T[1-6]|K1)\b', ff.get('căn cứ', '')))
    tong = sum(len(v) for k, v in the_ch.items() if k != 'bang_kiem')
    if tong < 8:
        loi.append('Có %d lần trỏ tới mã thẻ trong căn cứ, cần ít nhất 8 (knowledge/THE_R12.md).' % tong)
    for so in range(1, 6):
        if not the_ch.get(so):
            loi.append('Chương %d chưa có kết luận nào trỏ tới mã thẻ; đối chiếu phần Chương %d của knowledge/THE_R12.md.' % (so, so))
    if 'hiệu lực' in K.get('TT02', '') and not the_ch.get('bang_kiem'):
        loi.append('KN cho TT-02 có hiệu lực (%s): Chương 1 cần một kết luận trỏ tới TT-02 hoặc mục bảng kiểm.' % ', '.join(K.get('T', []) + K.get('K', [])))
    vung = sorted(set(re.findall(r'vùng của (\w+)', ' '.join(K.get('SK', [])))))
    c7 = [l for k, v in sec.items() if re.match(r'^Chương 7(\D|$)', k) for l in v]
    h7 = next((l for l in c7 if re.match(r'^H7\s*\|', l)), '')
    if vung and h7 and not any(h in fields([p.strip() for p in h7.split('|')[1:]]).get('thiên lệch', '') for h in vung):
        loi.append('KN có vùng sức khỏe của %s nhưng "thiên lệch:" ở H7 không nhắc hành nào trong số đó.' % ', '.join(vung))
    # T5
    c5 = [l for k, v in sec.items() if re.match(r'^Chương 5(\D|$)', k) for l in v]
    t5 = next((l for l in c5 if re.match(r'^T5\s*\|', l)), None)
    nams = [y['nam'] for y in P['luu_nien']]
    if not t5:
        loi.append('Chương 5 thiếu dòng "T5 | khoảng năm: ... | chữ người yêu: ... | vận: ... | căn cứ: ...".')
    else:
        f5 = fields([p.strip() for p in t5.split('|')[1:]])
        for t in ('khoảng năm', 'chữ người yêu', 'vận', 'căn cứ'):
            if not f5.get(t):
                loi.append('T5: thiếu trường "%s:".' % t)
        kn5 = f5.get('khoảng năm', '')
        ys = [int(x) for x in re.findall(r'(\d{4})', kn5)]
        if ys:
            if min(ys) < min(nams) or max(ys) > max(nams):
                loi.append('T5: khoảng năm %s nằm ngoài khung Lưu Niên %d–%d.' % (kn5, min(nams), max(nams)))
            if max(ys) - min(ys) > 2:
                loi.append('T5: khoảng năm dài quá ba năm (%s).' % kn5)
        elif 'không nổi rõ' not in kn5.lower():
            loi.append('T5: "khoảng năm:" phải là năm–năm trong khung Lưu Niên hoặc "không nổi rõ".')
    if any(re.search(r'năm (\d{4} )?(cưới|kết hôn|chia tay|ly hôn)', l.lower()) for l in txt.split('\n') if not l.lower().lstrip().startswith('không đủ căn cứ')):
        loi.append('Phiếu luận có cụm "năm cưới/kết hôn/chia tay/ly hôn"; chỉ nói khoảng năm chuyện tình cảm có bước tiến hoặc thay đổi đáng chú ý.')
    # Đại vận hai mặt
    nam0 = min(nams)
    dv = M.get('dai_van', [])
    idx = next((i for i, d in enumerate(dv) if int(d['tu'][-4:]) <= nam0 < int(d['den'][-4:])), None)
    dong_dv = next((l for l in (lay('Thời vận') or []) if re.match(r'^DV\s*\|', l)), '')
    if not dong_dv:
        loi.append('Thời vận thiếu dòng "DV | ...".')
    elif idx is not None:
        for d in dv[idx:idx + 2]:
            if any(b['so_voi_phu_uc'] == 'hai mặt' for b in d['bang'].values()):
                if not ('hai mặt' in dong_dv.lower() or (re.search(r'thuận', dong_dv.lower()) and re.search(r'khó|nghịch|cản', dong_dv.lower()))):
                    loi.append('DV: Phiếu máy đánh dấu đại vận %s là "hai mặt"; dòng DV phải nói cả mặt thuận lẫn mặt khó.' % d['can_chi'])


if __name__ == '__main__':
    sys.exit(main())
