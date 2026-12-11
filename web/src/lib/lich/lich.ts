/* Thư viện lịch vạn niên, Can Chi, 12 Trực, 12 thần Hoàng Đạo, 24 Tiết khí, 28 Sao, 60 Nạp âm.
   Dựa hoàn toàn trên lõi tính thiên văn @nhatnguyet/am-lich và quy ước lịch pháp truyền thống Việt Nam. */
import {
  CHI_NGU_HANH,
  DIA_CHI,
  THIEN_CAN,
  auspiciousHours,
  canChiTuChiSo,
  canGioDau,
  chiSoCan,
  chiSoCanNgay,
  chiSoChi,
  chiSoChiNgay,
  jdFromDate,
  jdToDate,
  kinhDoMatTroi,
  lucThapHoaGiap,
  lunarMonthCanChi,
  lunarToSolar,
  mod,
  mocTietKhiQuanhNgay,
  nguHanhNapAm,
  saoCuaNgay,
  solarToLunar,
  tietKhiCuaNgay,
  yearCanChi,
  type AuspiciousHour,
  type CanChi,
  type HoaGiapEntry,
  type LunarDate,
  type NapAm,
  type SaoNhiThapBatTu,
  type SolarDate,
  type ThoiDiemTietKhi,
  type TietKhi,
} from "@nhatnguyet/am-lich";

export { DIA_CHI, THIEN_CAN, lucThapHoaGiap, mod, yearCanChi, type CanChi, type HoaGiapEntry, type LunarDate, type NapAm, type SaoNhiThapBatTu, type SolarDate };

export const THU_TRONG_TUAN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"] as const;

export const CAN_HAN: Readonly<Record<string, string>> = {
  Giáp: "甲", Ất: "乙", Bính: "丙", Đinh: "丁", Mậu: "戊",
  Kỷ: "己", Canh: "庚", Tân: "辛", Nhâm: "壬", Quý: "癸",
};

export const CHI_HAN: Readonly<Record<string, string>> = {
  Tý: "子", Sửu: "丑", Dần: "寅", Mão: "卯", Thìn: "辰", Tỵ: "巳",
  Ngọ: "午", Mùi: "未", Thân: "申", Dậu: "酉", Tuất: "戌", Hợi: "亥",
};

export const HANH_HAN: Readonly<Record<string, string>> = {
  Kim: "金", Mộc: "木", Thủy: "水", Hỏa: "火", Thổ: "土",
};

export const GIO_CANH_KHOANG: readonly string[] = [
  "23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59", "07:00–08:59", "09:00–10:59",
  "11:00–12:59", "13:00–14:59", "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59",
];

/** Bảng 12 Trực (Kiến Trừ thập nhị khách). */
export interface ThongTinTruc {
  index: number;
  ten: string;
  nhom: "tot" | "trung-binh" | "xau";
  moTa: string;
  viecHop: readonly string[];
  viecKy: readonly string[];
}

export const BANG_TRUC: readonly ThongTinTruc[] = [
  { index: 0, ten: "Kiến", nhom: "trung-binh", moTa: "Khởi đầu, lập kế hoạch; hợp xuất hành, nhận chức, tránh động thổ lớn.", viecHop: ["xuất hành", "nhận việc", "khai trương nhỏ"], viecKy: ["động thổ", "cưới hỏi"] },
  { index: 1, ten: "Trừ", nhom: "tot", moTa: "Quét dọn, bỏ cũ đón mới; hợp chữa bệnh, dọn nhà, giải trừ vướng mắc.", viecHop: ["dọn nhà", "khởi sự mới", "ký hợp đồng", "chữa bệnh"], viecKy: ["cưới hỏi lớn"] },
  { index: 2, ten: "Mãn", nhom: "tot", moTa: "Đầy đặn, sung túc; hợp khai trương, nhập kho, mở hàng, cưới hỏi.", viecHop: ["khai trương", "cưới hỏi", "nhập trạch", "ký hợp đồng"], viecKy: ["kiện tụng"] },
  { index: 3, ten: "Bình", nhom: "trung-binh", moTa: "Ổn định, ôn hòa; hợp sửa sang nhẹ, cưới hỏi, giao dịch thường ngày.", viecHop: ["cưới hỏi", "xuất hành", "giao dịch"], viecKy: ["động thổ lớn"] },
  { index: 4, ten: "Định", nhom: "tot", moTa: "An định, chắc chắn; rất hợp ký kết, cưới hỏi, nhập trạch, an vị.", viecHop: ["cưới hỏi", "ký hợp đồng", "nhập trạch", "khai trương"], viecKy: ["kiện tụng", "xuất hành xa"] },
  { index: 5, ten: "Chấp", nhom: "trung-binh", moTa: "Giữ gìn, xây nền; hợp khởi công, sửa chữa, ký kết dài hạn.", viecHop: ["động thổ", "ký hợp đồng", "nhập trạch"], viecKy: ["xuất tiền lớn", "di chuyển xa"] },
  { index: 6, ten: "Phá", nhom: "xau", moTa: "Xung phá, biến động; chỉ hợp tháo dỡ đồ cũ, không nên làm việc trọng đại.", viecHop: ["tháo dỡ cũ"], viecKy: ["cưới hỏi", "khai trương", "động thổ", "nhập trạch", "ký hợp đồng"] },
  { index: 7, ten: "Nguy", nhom: "xau", moTa: "Chênh vênh, dễ trắc trở; nên thận trọng khi đi xa, khởi sự hoặc việc nhiều rủi ro.", viecHop: ["cúng tế, nghỉ ngơi"], viecKy: ["xuất hành", "động thổ", "cưới hỏi", "khai trương"] },
  { index: 8, ten: "Thành", nhom: "tot", moTa: "Thành tựu, viên mãn; hợp hầu hết việc lớn như cưới hỏi, khai trương, động thổ.", viecHop: ["cưới hỏi", "khai trương", "động thổ", "nhập trạch", "ký hợp đồng", "xuất hành"], viecKy: ["kiện tụng"] },
  { index: 9, ten: "Thu", nhom: "trung-binh", moTa: "Thu hoạch, thu hồi; hợp thu tiền, nhập kho, kết thúc dự án.", viecHop: ["thu tài", "ký hợp đồng", "nhập trạch"], viecKy: ["khởi công mới", "xuất hành xa"] },
  { index: 10, ten: "Khai", nhom: "tot", moTa: "Mở mang, thông suốt; rất tốt cho khai trương, xuất hành, động thổ, cưới hỏi.", viecHop: ["khai trương", "xuất hành", "động thổ", "cưới hỏi", "nhập trạch", "ký hợp đồng"], viecKy: ["an táng"] },
  { index: 11, ten: "Bế", nhom: "xau", moTa: "Đóng lại, khép kín; hợp tu sửa kín đáo, không hợp khai trương hay xuất hành.", viecHop: ["tu sửa nhỏ, thu gọn việc cũ"], viecKy: ["khai trương", "cưới hỏi", "xuất hành", "ký hợp đồng"] },
];

/** 12 thần trực ngày (Hoàng đạo / Hắc đạo). */
export interface ThanNgay {
  index: number;
  ten: string;
  hoangDao: boolean;
}

const THAN_NGAY: readonly string[] = [
  "Thanh Long", "Minh Đường", "Thiên Hình", "Chu Tước",
  "Kim Quỹ", "Thiên Đức", "Bạch Hổ", "Ngọc Đường",
  "Thiên Lao", "Nguyên Vũ", "Tư Mệnh", "Câu Trần",
];
const VI_TRI_HOANG_DAO = new Set([0, 1, 4, 5, 7, 10]);

export function hanCanChi(cc: Pick<CanChi, "can" | "chi">): string {
  return `${CAN_HAN[cc.can] || ""}${CHI_HAN[cc.chi] || ""}`;
}

/** Thứ trong tuần từ JDN: 0 = Chủ Nhật ... 6 = Thứ Bảy. */
export function thuTuJdn(jdn: number): number {
  return mod(jdn + 1, 7);
}

/** Số ngày của tháng âm lịch (29 hoặc 30). */
export function soNgayThangAm(lunarYear: number, lunarMonth: number, leap: boolean): number {
  const r30 = lunarToSolar(30, lunarMonth, lunarYear, leap, 7);
  if (!r30.hopLe) return 29;
  const check = solarToLunar(r30.duong.day, r30.duong.month, r30.duong.year, 7);
  return check.day === 30 && check.month === lunarMonth && check.year === lunarYear && check.leap === leap ? 30 : 29;
}

export interface CanhGioNgay extends AuspiciousHour {
  canChi: CanChi;
  han: string;
  hoangDao: boolean;
}

export interface ThongTinNgay {
  duong: SolarDate;
  am: LunarDate;
  soNgayThangAm: number;
  jdn: number;
  thuSo: number;
  thuTen: string;
  canChiNam: CanChi;
  canChiThang: CanChi;
  canChiNgay: CanChi;
  canNgayIdx: number;
  chiNgayIdx: number;
  napAmNgay: NapAm;
  napAmNam: NapAm;
  tietKhi: TietKhi;
  mocTietHienTai: ThoiDiemTietKhi;
  mocTietKeTiep: ThoiDiemTietKhi;
  kinhDoMatTroi: number;
  truc: ThongTinTruc;
  thanNgay: ThanNgay;
  hoangDao: boolean;
  sao: SaoNhiThapBatTu;
  tuoiXung: readonly string[];
  tamHopChi: readonly [string, string];
  lucHopChi: string;
  lucHaiChi: string;
  tamNuong: boolean;
  nguyetKy: boolean;
  canhGio: CanhGioNgay[];
}

export function thongTinNgay(dd: number, mm: number, yy: number): ThongTinNgay {
  const jdn = jdFromDate(dd, mm, yy);
  const thuSo = thuTuJdn(jdn);
  const am = solarToLunar(dd, mm, yy, 7);
  const soNgayAm = soNgayThangAm(am.year, am.month, am.leap);

  const canChiNam = yearCanChi(am.year);
  const canChiThang = lunarMonthCanChi(am.month, am.year);
  const canNgayIdx = chiSoCanNgay(dd, mm, yy);
  const chiNgayIdx = chiSoChiNgay(dd, mm, yy);
  const canChiNgay = canChiTuChiSo(canNgayIdx, chiNgayIdx);

  const napAmNgay = nguHanhNapAm(canNgayIdx, chiNgayIdx);
  const napAmNam = nguHanhNapAm(chiSoCan(canChiNam.can), chiSoChi(canChiNam.chi));

  const tietKhi = tietKhiCuaNgay(dd, mm, yy);
  const { dangChua, keTiep } = mocTietKhiQuanhNgay(dd, mm, yy);
  const kinhDo = kinhDoMatTroi(dd, mm, yy, 12, 7);

  // 12 Trực tính theo tháng tiết khí (Lập Xuân = tháng Dần, chi index 2)
  const buocTiet = Math.floor(mod(dangChua.index - 21, 24) / 2);
  const chiThangTiet = mod(buocTiet + 2, 12);
  const trucIdx = mod(chiNgayIdx - chiThangTiet, 12);
  const truc = BANG_TRUC[trucIdx];

  // 12 Thần trực ngày (Thanh Long khởi tại chi ((thangAm - 1) % 6) * 2)
  const khoiThanhLong = mod((am.month - 1) % 6 * 2, 12);
  const viTriThan = mod(chiNgayIdx - khoiThanhLong, 12);
  const thanNgay: ThanNgay = {
    index: viTriThan,
    ten: THAN_NGAY[viTriThan],
    hoangDao: VI_TRI_HOANG_DAO.has(viTriThan),
  };

  const sao = saoCuaNgay(dd, mm, yy);

  // Tuổi xung ngày
  const chiXung = mod(chiNgayIdx + 6, 12);
  const tuoiXung = [
    canChiTuChiSo(canNgayIdx + 4, chiXung).label,
    canChiTuChiSo(canNgayIdx + 6, chiXung).label,
  ] as const;
  const tamHopChi: readonly [string, string] = [DIA_CHI[mod(chiNgayIdx + 4, 12)], DIA_CHI[mod(chiNgayIdx + 8, 12)]];
  const lucHopChi = DIA_CHI[mod(1 - chiNgayIdx, 12)];
  const lucHaiChi = DIA_CHI[mod(7 - chiNgayIdx, 12)];

  // 12 canh giờ
  const gioRaw = auspiciousHours({ day: dd, month: mm, year: yy }, { lang: "vi", terms: "vi" }).hours;
  const canGio0 = canGioDau(canNgayIdx);
  const canhGio: CanhGioNgay[] = gioRaw.map((g, i) => {
    const cc = canChiTuChiSo(canGio0 + i, i);
    return { ...g, canChi: cc, han: hanCanChi(cc), hoangDao: g.auspicious };
  });

  const tamNuong = [3, 7, 13, 18, 22, 27].includes(am.day);
  const nguyetKy = [5, 14, 23].includes(am.day);

  return {
    duong: { day: dd, month: mm, year: yy },
    am,
    soNgayThangAm: soNgayAm,
    jdn,
    thuSo,
    thuTen: THU_TRONG_TUAN[thuSo],
    canChiNam,
    canChiThang,
    canChiNgay,
    canNgayIdx,
    chiNgayIdx,
    napAmNgay,
    napAmNam,
    tietKhi,
    mocTietHienTai: dangChua,
    mocTietKeTiep: keTiep,
    kinhDoMatTroi: kinhDo,
    truc,
    thanNgay,
    hoangDao: thanNgay.hoangDao,
    sao,
    tuoiXung,
    tamHopChi,
    lucHopChi,
    lucHaiChi,
    tamNuong,
    nguyetKy,
    canhGio,
  };
}

export interface OLichThang {
  duong: SolarDate;
  am: LunarDate;
  trongThang: boolean;
  hoangDao: boolean;
  canChiNgay: CanChi;
  trucTen: string;
  tietKhiBatDau?: string;
}

/** Dựng lưới lịch tháng dương lịch (Thứ Hai là cột đầu tiên, 35 hoặc 42 ô). */
export function lichThang(month: number, year: number): OLichThang[] {
  const jdnDau = jdFromDate(1, month, year);
  const thuDau = thuTuJdn(jdnDau); // 0=CN, 1=T2..6=T7
  const lechTrai = thuDau === 0 ? 6 : thuDau - 1;
  const soNgayThang = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const tongO = lechTrai + soNgayThang <= 35 ? 35 : 42;
  const out: OLichThang[] = [];
  for (let k = 0; k < tongO; k++) {
    const d = jdToDate(jdnDau - lechTrai + k);
    const tt = thongTinNgay(d.day, d.month, d.year);
    const laNgayDauTiet =
      tt.mocTietHienTai.ngay.day === d.day &&
      tt.mocTietHienTai.ngay.month === d.month &&
      tt.mocTietHienTai.ngay.year === d.year;
    out.push({
      duong: d,
      am: tt.am,
      trongThang: d.month === month && d.year === year,
      hoangDao: tt.hoangDao,
      canChiNgay: tt.canChiNgay,
      trucTen: tt.truc.ten,
      tietKhiBatDau: laNgayDauTiet ? tt.mocTietHienTai.ten : undefined,
    });
  }
  return out;
}

/** Đổi ngày dương sang âm kèm kiểm tra hợp lệ. */
export function doiDuongSangAm(dd: number, mm: number, yy: number): { ok: true; ngay: ThongTinNgay } | { ok: false; loi: string } {
  const t = new Date(Date.UTC(yy, mm - 1, dd));
  if (t.getUTCFullYear() !== yy || t.getUTCMonth() !== mm - 1 || t.getUTCDate() !== dd) {
    return { ok: false, loi: `Tháng ${mm} năm ${yy} dương lịch không có ngày ${dd}.` };
  }
  return { ok: true, ngay: thongTinNgay(dd, mm, yy) };
}

/** Đổi ngày âm sang dương kèm kiểm tra tháng nhuận và tháng thiếu. */
export function doiAmSangDuong(ld: number, lm: number, ly: number, nhuan: boolean): { ok: true; ngay: ThongTinNgay } | { ok: false; loi: string } {
  if (lm < 1 || lm > 12 || ld < 1 || ld > 30 || ly < 1900 || ly > 2100) {
    return { ok: false, loi: "Ngày âm lịch nằm ngoài phạm vi tra cứu (1900–2100)." };
  }
  const r = lunarToSolar(ld, lm, ly, nhuan, 7);
  if (!r.hopLe) {
    return { ok: false, loi: `Năm ${ly} âm lịch không có tháng ${lm} nhuận.` };
  }
  const check = solarToLunar(r.duong.day, r.duong.month, r.duong.year, 7);
  if (check.day !== ld || check.month !== lm || check.year !== ly || check.leap !== nhuan) {
    return { ok: false, loi: `Tháng ${lm}${nhuan ? " nhuận" : ""} âm lịch năm ${ly} chỉ có 29 ngày.` };
  }
  return { ok: true, ngay: thongTinNgay(r.duong.day, r.duong.month, r.duong.year) };
}

/** Chỉ số canh giờ (0..11) từ giờ đồng hồ 0..23. */
export function chiSoCanhGio(gio: number): number {
  return Math.floor(((gio + 1) % 24) / 2);
}

/** Cộng/trừ ngày dương lịch trả về SolarDate. */
export function congNgay(d: SolarDate, delta: number): SolarDate {
  return jdToDate(jdFromDate(d.day, d.month, d.year) + delta);
}

export function dinhDangNgayDuong(d: SolarDate): string {
  return `${String(d.day).padStart(2, "0")}/${String(d.month).padStart(2, "0")}/${d.year}`;
}

export function dinhDangNgayAm(a: LunarDate): string {
  return `${nhanNgayAm(a.day, true)}/${a.month}${a.leap ? " nhuận" : ""} năm ${yearCanChi(a.year).label}`;
}

export function nguHanhHanh(h: string): string {
  return HANH_HAN[h] || "";
}

export function chiSoChiCuaHanh(chi: string): string {
  const i = DIA_CHI.indexOf(chi);
  return i >= 0 ? CHI_NGU_HANH[i] : "";
}

export function nhanNgayAm(day: number, vietHoa = false): string {
  return `${day <= 10 ? (vietHoa ? "Mùng" : "mùng") : (vietHoa ? "Ngày" : "ngày")} ${day}`;
}
