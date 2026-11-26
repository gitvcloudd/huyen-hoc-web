from dac_trung import khop, parse
CA = [
 ('402','Kỷ Sửu - Bính Dần - Giáp Tý - Mậu Thìn','TT-01'),
 ('404','Bính Tuất - Ất Mùi - Bính Tý - Giáp Ngọ','TT-04'),
 ('405','Bính Tuất - Giáp Ngọ - Bính Ngọ - Kỷ Sửu','TT-03'),
 ('406','Tân Tỵ - Giáp Ngọ - Bính Tý - Giáp Ngọ','TT-04'),
 ('407','Quý Hợi - Giáp Tý - Nhâm Thân - Canh Tý','TT-05'),
 ('408','Nhâm Dần - Nhâm Tý - Nhâm Thìn - Nhâm Dần','TT-05'),
 ('409','Quý Mùi - Quý Hợi - Nhâm Tý - Mậu Thân','TT-06'),
 ('410','Canh Thìn - Nhâm Ngọ - Giáp Ngọ - Bính Dần','TT-07'),
 ('411','Bính Tuất - Giáp Ngọ - Giáp Thân - Bính Dần','TT-08'),
 ('412','Giáp Thân - Quý Dậu - Canh Tý - Ất Dậu','TT-09'),
 ('413','Nhâm Thân - Nhâm Tý - Canh Thìn - Bính Tý','TT-10'),
 ('414','Quý Hợi - Canh Thân - Nhâm Thân - Giáp Thìn','TT-05'),
 ('415','Quý Hợi - Canh Thân - Nhâm Tý - Bính Ngọ','TT-06'),
 ('416','Bính Dần - Giáp Ngọ - Bính Ngọ - Kỷ Sửu','TT-03'),
 ('418','Kỷ Hợi - Bính Dần - Giáp Dần - Nhâm Thân','TT-11'),
 ('419','Canh Dần - Mậu Dần - Giáp Ngọ - Nhâm Thân','TT-11'),
]
ok = 0
for ma, tru, mong in CA:
    f, r = khop(parse(tru))
    hit = mong in r
    ok += hit
    print('%s %-38s mong %-6s ra %-22s vg=%s %.0f%% %s' % (ma, tru, mong, r, f['vg'], 100*f['muc'], 'OK' if hit else 'SAI'))
print('Khớp %d/%d' % (ok, len(CA)))
