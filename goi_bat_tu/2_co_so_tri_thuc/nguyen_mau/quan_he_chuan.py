# -*- coding: utf-8 -*-
"""Bộ quan hệ can chi lấy thẳng từ bazi_calc.py của skill (bản đã kiểm), để nguyên mẫu không tự định nghĩa lại.
Tìm bazi_calc.py theo thứ tự: biến môi trường BAZI_CALC, cùng thư mục, ../../../1_DUNG_NGAY/scripts, /home/claude/r11/skill/scripts."""
import os, sys, importlib.util
H = os.path.dirname(os.path.abspath(__file__))
_UV = [os.environ.get('BAZI_CALC', ''), os.path.join(H, 'bazi_calc.py'),
       os.path.join(H, '..', '..', '..', '1_DUNG_NGAY', 'scripts', 'bazi_calc.py'), '/home/claude/r11/skill/scripts/bazi_calc.py']
_P = next((p for p in _UV if p and os.path.exists(p)), None)
if not _P: raise ImportError('Không tìm thấy bazi_calc.py; đặt biến môi trường BAZI_CALC')
_s = importlib.util.spec_from_file_location('bazi_calc_goc', _P); B = importlib.util.module_from_spec(_s)
_argv = sys.argv; sys.argv = [_P]; _s.loader.exec_module(B); sys.argv = _argv
CHI, CAN = B.CHI, B.CAN
ten = lambda s: frozenset(CHI[i] for i in s)
LUC_HOP = {ten(p) for p in B.LUC_HOP}
XUNG = {frozenset((CHI[i], CHI[(i + 6) % 12])) for i in range(6)}
HAI = {ten(p) for p in B.LUC_HAI}
PHA = {ten(p) for p in B.PHA}
HINH = {frozenset((CHI[a], CHI[b])) for g, t in B.HINH_BA for a in g for b in g if a < b} | {frozenset(('Tý', 'Mão'))}
TU_HINH = {CHI[i] for i in B.TU_HINH}
BAN_HOP = {frozenset((CHI[a], CHI[b])) for g, h in B.TAM_HOP for a in g for b in g if a < b and g[1] in (a, b)}
CUNG_HOP = {frozenset((CHI[a], CHI[b])) for g, h in B.TAM_HOP for a in g for b in g if a < b and g[1] not in (a, b)}
CAN_HOP = {frozenset(CAN[i] for i in p) for p in B.CAN_HOP}
def quan_he(a, b):
    """Nhãn quan hệ giữa hai chi, cùng tên với bazi_calc."""
    p = frozenset((a, b)); r = []
    for t, s in (('xung', XUNG), ('hình', HINH), ('hại', HAI), ('phá', PHA), ('lục hợp', LUC_HOP), ('bán hợp', BAN_HOP), ('củng hợp', CUNG_HOP)):
        if a != b and p in s: r.append(t)
    if a == b and a in TU_HINH: r.append('tự hình')
    return r
