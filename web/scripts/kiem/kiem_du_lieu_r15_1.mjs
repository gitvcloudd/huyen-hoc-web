// Dùng chính nacThan và bộ dựng TypeScript, không chép lại công thức trong bài kiểm Python.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { nacThan } from '../../src/lib/bat-tu/phieu.ts';
import { luanBatTuNen } from '../../src/lib/luan/bat-tu/index.ts';
import { lap } from '../../src/lib/tuvi/core.ts';

const source = path.resolve('../luan/goi/bat_tu/v1');
const read = name => JSON.parse(fs.readFileSync(path.join(source, name), 'utf8'));
const loi = read('loi.json');
const goi = { moTa: read('mo_ta.json'), yLuan: read('y_luan.json').muc_y, loi: loi.loi, hangSo: loi.hang_so };
const levels = Object.keys(goi.hangSo.NHAN_THAN_NGAN).map(k => nacThan(goi.hangSo.NHAN_THAN_NGAN[k]));
assert.deepEqual(levels, [0, 1, 2, 3, 4]);
const vectors = read('kiem/vector.json').vector;
const raw = JSON.parse(fs.readFileSync('../luan/bat_tu/dac_trung/dac_trung_50.json', 'utf8'));
const cases = new Map((raw.dac_trung || raw).map(x => [x.ma, x]));
const checks = vectors.map(v => {
  const r = luanBatTuNen(v.phieu, v.phieu_may, goi, { ma: v.ma, namXem: v.nam_xem });
  const label = r.phieu_luan.nc['thân'];
  const expected = cases.get(v.ma).ngu_hanh.nac_than;
  assert.equal(nacThan(label), expected, v.ma);
  assert.notEqual(r.phieu_luan.chanDung[0].net, r.phieu_luan.dinhGiong, v.ma);
  return { ma: v.ma, nhan: label, nac: nacThan(label), mong_doi: expected };
});
const thanChu = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ'];
const tv = thanChu.map((star, i) => {
  const m = lap({ lich: 'duong', d: `${1996 + i}-05-15`, gio: '10:00', gt: 'nam', nam: 2026 });
  assert.equal(m.thanChu, star, m.namCC);
  return { nam: m.namCC, than_chu: m.thanChu };
});
for (const year of [1984, 1996]) assert.equal(lap({ lich: 'duong', d: `${year}-05-15`, gio: '10:00', gt: 'nam', nam: 2026 }).thanChu, 'Linh Tinh');
assert.equal(lap({ lich: 'duong', d: '1990-09-19', gio: '20:00', gt: 'nam', nam: 2026 }).thanChu, 'Hỏa Tinh');
console.log(JSON.stringify({ nac_5_muc: levels, bat_tu_50: checks, than_chu_12_tuoi: tv }));
