import json
from to_cong import phan_lop, phan_lop2
from dac_trung import parse
C = json.load(open('mp_co_nghe.json'))
LOP = {'chức vụ nhà nước':'A_to_chuc','chấp pháp':'A_to_chuc','quân đội':'A_to_chuc','làm công ăn lương':'A_to_chuc','tài chính':'A_to_chuc','giáo dục':'A_to_chuc',
       'điều hành doanh nghiệp':'B_kinh_doanh','kinh doanh':'B_kinh_doanh','bất động sản xây dựng':'B_kinh_doanh','đầu tư rủi ro':'B_kinh_doanh',
       'luật':'C_tri_luc','y tế':'C_tri_luc','sáng tác':'C_tri_luc','huyền học':'C_tri_luc','biểu diễn thể thao':'C_tri_luc',
       'lao động tay nghề':'D_the_luc','nông nghiệp':'D_the_luc','xưởng':'D_the_luc','lái xe':'D_the_luc'}
import sys
bo = sys.argv[1] if len(sys.argv) > 1 else 'dev'
V2 = len(sys.argv) > 2
ok = n = 0
for k, c in enumerate(C):
    if (k % 2 == 0) != (bo == 'dev'): continue
    try: lop, d, p = (phan_lop2 if V2 else phan_lop)(parse(c["tru"]))
    except Exception as e: continue
    mong = {LOP[l] for e, l in c['nhan'] if l in LOP}
    if not mong: continue
    n += 1; hit = lop in mong; ok += hit
    print('%-4s %-34s mong %-28s ra %-13s %s' % (c['dong'], c['tru'], ','.join(sorted(mong)), lop, 'OK' if hit else '--'))
print('%s: %d/%d' % (bo, ok, n))
