// Kiểm đơn vị thư viện lịch pháp & phép tra dân gian (web/src/lib/lich/).
//   node scripts/lich/kiem_lich.mjs
import assert from "node:assert/strict";
import {
  doiAmSangDuong,
  doiDuongSangAm,
  lichThang,
  soNgayThangAm,
  thongTinNgay,
} from "../../src/lib/lich/lich.ts";
import { locNgayTot } from "../../src/lib/lich/chon-ngay.ts";
import { tinhHoangOc, tinhKimLau, tinhTamTai, xemTuoiNhanh } from "../../src/lib/lich/xem-tuoi.ts";

let dat = 0;
const kt = (ten, fn) => {
  fn();
  dat++;
  console.log(`  đạt  ${ten}`);
};

console.log("== 1. Lịch ngày, 12 Trực, Hoàng Đạo, 12 Canh Giờ, Đổi Âm–Dương");
kt("ngày 19/09/1990 dương (01/08 Canh Ngọ âm)", () => {
  const tt = thongTinNgay(19, 9, 1990);
  assert.equal(tt.am.day, 1);
  assert.equal(tt.am.month, 8);
  assert.equal(tt.am.year, 1990);
  assert.equal(tt.canChiNam.label, "Canh Ngọ");
  assert.equal(tt.canChiNgay.label, "Đinh Hợi");
  assert.equal(tt.canhGio.length, 12);
  assert.equal(tt.canhGio.filter((g) => g.hoangDao).length, 6);
  assert.equal(tt.napAmNgay.ten, "Ốc Thượng Thổ");
});

kt("đổi 2 chiều quanh tháng nhuận 2025 (tháng 6 nhuận âm)", () => {
  const r1 = doiAmSangDuong(15, 6, 2025, true);
  assert.equal(r1.ok, true);
  if (r1.ok) {
    assert.equal(r1.ngay.am.leap, true);
    const r2 = doiDuongSangAm(r1.ngay.duong.day, r1.ngay.duong.month, r1.ngay.duong.year);
    assert.equal(r2.ok, true);
    if (r2.ok) assert.equal(r2.ngay.am.month, 6);
  }
  const saiNhuan = doiAmSangDuong(10, 5, 2025, true);
  assert.equal(saiNhuan.ok, false);
  const saiThieu = doiAmSangDuong(30, 1, 1990, false);
  assert.equal(saiThieu.ok, false);
  assert.equal(soNgayThangAm(1990, 1, false), 29);
});

kt("lịch tháng 12/2026 đủ 35 ô, Thứ Hai ở cột đầu", () => {
  const o = lichThang(12, 2026);
  assert.ok(o.length === 35 || o.length === 42);
  assert.equal(o.filter((x) => x.trongThang).length, 31);
  const dau = thongTinNgay(o[0].duong.day, o[0].duong.month, o[0].duong.year);
  assert.equal(dau.thuSo, 1);
});

console.log("\n== 2. Chọn ngày tốt");
kt("lọc tháng 12/2026 đủ 31 ngày, đủ 3 nhóm và không xung tuổi ở nhóm Rất thuận", () => {
  const ds = locNgayTot({ thang: 12, nam: 2026, viec: "khai-truong", namSinhGiaChu: 1990 });
  assert.equal(ds.length, 31);
  const bac = { "rat-thuan": 0, "can-nhac": 1, "nen-tranh": 2 };
  for (let i = 0; i < ds.length; i++) {
    const x = ds[i];
    assert.equal(x.gioTot.length, 6);
    if (x.muc === "rat-thuan") {
      assert.equal(x.xungTuoi, false);
      assert.equal(x.ngay.hoangDao, true);
      assert.equal(x.ngay.nguyetKy, false);
    }
    if (i > 0) {
      const truoc = ds[i - 1];
      assert.ok(bac[truoc.muc] <= bac[x.muc], `phải xếp Rất thuận -> Cân nhắc -> Nên tránh (${truoc.muc} trước ${x.muc})`);
      if (truoc.muc === x.muc) {
        assert.ok(truoc.ngay.duong.day < x.ngay.duong.day, "trong cùng mức phải xếp tăng dần theo ngày");
      }
    }
  }
});

console.log("\n== 3. Xem tuổi nhanh");
kt("1990 Canh Ngọ (Lộ Bàng Thổ), năm 2026 Bính Ngọ (37 tuổi mụ)", () => {
  const nam = xemTuoiNhanh(1990, "nam", 2026);
  const nu = xemTuoiNhanh(1990, "nu", 2026);
  assert.equal(nam.tuoiMu, 37);
  assert.equal(nam.canChiSinh, "Canh Ngọ");
  assert.equal(nam.napAmSinh.ten, "Lộ Bàng Thổ");
  assert.equal(nam.saoChieu?.ten, "La Hầu");
  assert.equal(nu.saoChieu?.ten, "Kế Đô");
  assert.equal(nam.thaiTue.pham, true);
  assert.equal(nam.thaiTue.loai, "Trực Thái Tuế");
  assert.equal(tinhKimLau(37).pham, true);
  assert.equal(tinhKimLau(37).loai, "Kim Lâu Thân");
  assert.equal(tinhHoangOc(37)?.cung, "Tứ Tấn Tài");
  assert.equal(tinhHoangOc(37)?.tot, true);
  assert.equal(tinhTamTai(6, 6).pham, false);
  assert.ok(nam.xongDat.length >= 1);
  for (const xd of nam.xongDat) {
    assert.ok(!xd.canChi.endsWith("Tý"), "không gợi ý tuổi Tý xung Ngọ");
  }
});

console.log(`\nđạt ${dat}/${dat}`);
