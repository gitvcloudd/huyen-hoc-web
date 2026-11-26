# -*- coding: utf-8 -*-
"""Kiểm ngoài mẫu bảng vận (Tử Bình Chân Thuyên) trên lời luận đại vận của sách Manh phái.
Cách lấy máy (cach.py), loại cách ghép tự động (phieu_r12.chon_van), nhãn tốt xấu đọc bằng từ khóa ở mệnh đề ngay sau tên vận."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from dac_trung import parse
from cach import ung_vien
from van_tra import tra
from phieu_r12 import chon_van
D = json.load(open(os.path.join(H, '..', 'du_lieu', 'manh_phai_cases.json'), encoding='utf-8'))
CAN = 'Giáp|Ất|Bính|Đinh|Mậu|Kỷ|Canh|Tân|Nhâm|Quý'; CHI = 'Tý|Sửu|Dần|Mão|Thìn|Tỵ|Tị|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi'
XAU = r'không tốt|bất cát|bất hảo|không thuận|ngồi tù|phá sản|thua|mất tiền|hung|kém|xui|bệnh|tai nạn|ly hôn|cách chức|thất bại|nghèo|phá tài|bị bắt|chết|vỡ nợ|lỗ|tử vong'
TOT = r'thăng|phát tài|phát đạt|kiếm tiền|kiếm được|làm quan|đại phú|giàu|thuận lợi|tốt|cát|thành công|lên chức|đỗ đại học|khảo'
mau = []
for x in D:
    for m in re.finditer(r'((?:' + CAN + r') (?:' + CHI + r')) (?:đại )?vận([^.;,]{0,60})', x['txt']):
        seg = m.group(2).lower(); b = re.search(XAU, seg); t = re.search(TOT, seg) if not b else None
        if b or t: mau.append((x['dong'], x['tru'], m.group(1).replace('Tị', 'Tỵ'), 'xấu' if b else 'tốt'))
mau = list(dict.fromkeys(mau))
dung = sai = hoa = 0; nhan = {'tốt': 0, 'xấu': 0}
for dong, tru_s, v, lb in mau:
    tru = parse(tru_s); uv = ung_vien(tru); ma = chon_van(uv['ung_vien'], uv['cach'])
    nhan[lb] += 1
    if not ma: hoa += 1; continue
    k = [x for g, x in tra(tru[2][0], v, ma[0])]
    sc = k.count('thuận') - k.count('nghịch')
    if sc == 0: hoa += 1
    elif (sc > 0) == (lb == 'tốt'): dung += 1
    else: sai += 1
n = dung + sai
print(f'nhãn: {len(mau)} vận ({nhan["tốt"]} tốt, {nhan["xấu"]} xấu); bảng vận có phán: {n}, đúng {dung}, sai {sai}, không phán {hoa}')
print(f'tỷ lệ đúng khi có phán: {dung/n:.0%}; đoán theo nhãn số đông: {max(nhan.values())/len(mau):.0%}')

# Đối chứng: phù ức đơn giản (thân cường thì vận tiết, khắc thân là tốt; thân nhược thì vận sinh, trợ là tốt)
from dac_trung import tinh, HANH_CAN, CAN as C, SINH, KHAC, TANG
d2 = s2 = h2 = 0
for dong, tru_s, v, lb in mau:
    tru = parse(tru_s); f = tinh(tru); nh = f['nhat']; me = [h for h in SINH if SINH[h] == nh][0]
    cuong = f['tl'][nh] + f['tl'][me] >= 0.45
    hanh = [HANH_CAN[C.index(v.split()[0])], HANH_CAN[C.index(TANG[v.split()[1]][0])]]
    sc = sum((1 if (h not in (nh, me)) == cuong else -1) for h in hanh)
    if sc == 0: h2 += 1
    elif (sc > 0) == (lb == 'tốt'): d2 += 1
    else: s2 += 1
print(f'đối chứng phù ức: đúng {d2}, sai {s2}, không phán {h2}; tỷ lệ đúng {d2/(d2+s2):.0%}')
