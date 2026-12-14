/* Kiểu dữ liệu phieu.json (bazi_calc.py R11-calc 1.2) và phieu_may.json (phieu_may.py R12-may 1.1), phần trang Bát tự dùng,
   cùng bộ đọc quan hệ nguyên cục thành đường nối. Chỉ hiện dữ kiện có trong phiếu. Không phụ thuộc mô-đun khác. */

export type Tru = "nam" | "thang" | "ngay" | "gio";
export const TRU: Tru[] = ["nam", "thang", "ngay", "gio"];
export const TEN_TRU: Record<Tru, string> = { nam: "Năm", thang: "Tháng", ngay: "Ngày", gio: "Giờ" };
const TRU_THEO_TEN: Record<string, Tru> = { "Năm": "nam", "Tháng": "thang", "Ngày": "ngay", "Giờ": "gio" };
/** Dòng nghĩa cung vị dưới tên trụ. */
export const CUNG_VI: Record<Tru, string> = { nam: "gốc rễ, tổ tiên", thang: "cha mẹ, anh em", ngay: "bản thân, vợ chồng", gio: "kết quả, con cái" };

export const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export const CAN_HAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
export const CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
export const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"] as const;
export type Hanh = (typeof HANH)[number];
/** Mã CSS của hành: --nh-<mã>-d / -v / -n (styles/ngu-hanh.css). */
export const MA_HANH: Record<string, string> = { "Mộc": "moc", "Hỏa": "hoa", "Thổ": "tho", "Kim": "kim", "Thủy": "thuy" };
const HANH_CAN = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4], HANH_CHI = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
export const hanhCua = (chu: string): Hanh | "" => { const c = CAN.indexOf(chu); if (c >= 0) return HANH[HANH_CAN[c]]; const h = CHI.indexOf(chu); return h >= 0 ? HANH[HANH_CHI[h]] : ""; };
export const amDuong = (chu: string) => { const c = CAN.indexOf(chu); if (c >= 0) return c % 2 ? "Âm" : "Dương"; const h = CHI.indexOf(chu); return h >= 0 ? (h % 2 ? "Âm" : "Dương") : ""; };
export const hanChu = (chu: string) => { const c = CAN.indexOf(chu); if (c >= 0) return CAN_HAN[c]; const h = CHI.indexOf(chu); return h >= 0 ? CHI_HAN[h] : ""; };

export type TangCan = { can: string; thap_than: string; vi_tri: string };
export type TruPhieu = {
  tru: string; can_chi: string; can: string; chi: string; hanh_can: string; hanh_chi: string; thap_than_can: string;
  tang_can: TangCan[]; truong_sinh_nhat_chu: { he_duong_thuan_am_nghich: string; he_ngu_hanh_dong_hanh: string };
};
export type ThangLuu = { thang: number; tiet: string; can_chi: string; tu: string; den: string; thap_than_can: string; dai_van: string; quan_he: string[]; ghi_chu?: string[] };
export type NamLuu = { nam: number; can_chi: string; hieu_luc: string; tuoi_duong_lich: number; tuoi_mu: number; thap_than_can: string; tang_can_chi: string[]; giao_van_trong_nam?: string[]; theo_dai_van: { dai_van: string; quan_he: string[] }[]; ghi_chu: string[]; luu_nguyet: ThangLuu[] };
export type DaiVan = { thu_tu: number; can_chi: string; tu: string; den: string; tuoi: string; thap_than_can: string; tang_can_chi: string[]; quan_he_voi_nguyen_cuc: string[] };
export type Phieu = {
  dau_vao: Record<string, string>; am_lich: { chuoi: string };
  tu_tru: TruPhieu[]; nhat_chu: { can: string; hanh: string; am_duong: string }; nguyet_lenh: { chi: string; mua: string; ban_khi?: string; hanh_ban_khi?: string };
  dieu_hau?: { id?: string };
  thong_can?: { can: string; goc?: unknown[] }[];
  quan_he_nguyen_cuc: { giua: string; quan_he: string[] }[];
  to_hop_ba_chu?: string[];
  tiet?: { tiet_truoc?: string; luc_tiet_truoc?: string; tiet_sau?: string; luc_tiet_sau?: string };
  ranh_gio?: { canh?: string };
  khong_vong: { theo_tru_ngay: { tuan?: string; chi: string[]; chi_nguyen_cuc_roi_vao: string[] }; theo_tru_nam?: { tuan?: string; chi: string[]; chi_nguyen_cuc_roi_vao: string[] } };
  dich_ma: { co_trong_nguyen_cuc: string[] };
  khoi_van: { chieu: string; quy_doi: string; ngay_khoi_van: string };
  dai_van: DaiVan[]; luu_nien: NamLuu[]; canh_bao: string[];
  script: { phien_ban: string; hop_dong?: string; sha256?: string };
};
export type PhieuMay = {
  luc_ngu_hanh: Record<string, number>;
  cach_may: { cach: string; chu: string; cach_lay: string; than: string; ma_van: string[] };
  f14?: number;
  the_tinh_cach_may?: string[];
  luc_than?: { sao?: string[]; cung?: string; cung_thap_than?: string; sao_vi_tri?: [string, string, string][]; goi_y?: string[] };
  dich_ma_manh_phai?: { vi_tri: string }[];
  dai_van?: { can_chi?: string; phu_uc?: number; bang?: Record<string, { diem?: number }> }[];
  luu_nien?: { nam?: number; cham_sao?: string[]; cham_cung?: string[] }[];
  nen: unknown; script?: string | { phien_ban: string; hop_dong?: string };
};

/* ---------------- Quan hệ nguyên cục → đường nối ---------------- */
export type LoaiQH = "hop" | "xung" | "hinh" | "hai" | "pha";
export type Chan = { tru: Tru; vi: "can" | "chi"; chu: string };
export type QuanHe = { id: string; tang: "can" | "chi"; loai: LoaiQH; hanh: string; nhan: string; chan: Chan[]; goc: string[]; phanNgam?: boolean };
/** Mã ô trên bàn tứ trụ: nam-can, ngay-chi, gio-tang-1… */
export const maO = (tru: Tru, vi: "can" | "chi") => `${tru}-${vi}`;

const isCan = (x: string) => CAN.includes(x), isChi = (x: string) => CHI.includes(x);
function loaiCua(s: string): LoaiQH | null {
  const t = s.split("(")[0];
  if (/xung/.test(t)) return "xung";
  if (/hình/.test(t)) return "hinh";
  if (/hại/.test(t)) return "hai";
  if (/phá/.test(t)) return "pha";
  if (/hợp|củng|hội/.test(t)) return "hop";
  return null;
}

export function quanHeNguyenCuc(p: Phieu): QuanHe[] {
  const tru = (ten: string) => TRU_THEO_TEN[ten.trim()];
  const truPh = (t: Tru) => p.tu_tru[TRU.indexOf(t)];
  const ds: QuanHe[] = [];
  const phanNgam: [Tru, Tru][] = [];
  for (const nhom of p.quan_he_nguyen_cuc || []) {
    const [t1, t2] = nhom.giua.split("-").map(tru);
    if (!t1 || !t2) continue;
    for (const s of nhom.quan_he) {
      if (/^phản ngâm/.test(s)) { phanNgam.push([t1, t2]); continue; }
      const w = s.split(/\s+/);
      const a = w[0];
      let b: string, dongTu: string;
      if (isCan(w[1]) || isChi(w[1])) { b = w[1]; dongTu = w[2] || ""; } else { dongTu = w[1] || ""; b = w[2]; }
      if (dongTu === "tự") b = w[3] || a;
      const loai = loaiCua(s);
      if (!loai || !(isCan(a) || isChi(a)) || !(isCan(b) || isChi(b))) continue;
      const vi = isCan(a) ? "can" : "chi";
      const co = (t: Tru, chu: string) => truPh(t)?.[vi] === chu;
      const ta = co(t1, a) ? t1 : t2, tb = ta === t1 ? (co(t2, b) ? t2 : t1) : co(t1, b) ? t1 : t2;
      const hanh = (s.match(/(?:cục|hóa|hướng)\s+(Mộc|Hỏa|Thổ|Kim|Thủy)/) || [])[1] || "";
      const tuHop = /củng/.test(s) ? "củng" : /hội/.test(s) ? "hội" : "hợp";
      const nhan = loai === "hop" ? `${a} ${b} ${tuHop}${hanh ? " " + hanh : ""}` : dongTu === "tự" ? `${a} tự hình` : `${a} ${{ xung: "xung", hinh: "hình", hai: "hại", pha: "phá" }[loai]} ${b}`;
      ds.push({ id: "", tang: vi, loai, hanh, nhan, chan: [{ tru: ta, vi, chu: a }, { tru: tb, vi, chu: b }], goc: [s] });
    }
  }
  // Gộp quan hệ lặp lại (cùng lời, chung một chân) thành một đường nhiều chân, ví dụ Giáp xung hai Canh.
  const gop: QuanHe[] = [];
  for (const q of ds) {
    const cu = gop.find((g) => g.nhan === q.nhan && g.chan.some((c) => q.chan.some((d) => c.tru === d.tru && c.vi === d.vi)));
    if (!cu) { gop.push({ ...q, chan: [...q.chan] }); continue; }
    for (const c of q.chan) if (!cu.chan.some((d) => d.tru === c.tru && d.vi === c.vi)) cu.chan.push(c);
    cu.goc.push(...q.goc);
  }
  for (const g of gop) {
    const dem: Record<string, number> = {};
    g.chan.forEach((c) => (dem[c.chu] = (dem[c.chu] || 0) + 1));
    const so = (n: number) => (n === 2 ? "hai" : n === 3 ? "ba" : String(n));
    const ds2 = Object.entries(dem);
    if (g.loai === "xung" && ds2.length === 2 && ds2.some(([, n]) => n > 1)) {
      const [[a, na], [b, nb]] = ds2;
      g.nhan = na > 1 && nb > 1 ? `${so(na)[0].toUpperCase() + so(na).slice(1)} ${a} xung ${so(nb)} ${b}` : na > 1 ? `${b} xung ${so(na)} ${a}` : `${a} xung ${so(nb)} ${b}`;
    }
    g.chan.sort((x, y) => TRU.indexOf(x.tru) - TRU.indexOf(y.tru));
    for (const [x, y] of phanNgam) if (g.tang === "chi" && g.loai === "xung" && g.chan.some((c) => c.tru === x) && g.chan.some((c) => c.tru === y)) { g.phanNgam = true; g.nhan += " · phản ngâm"; }
  }
  return gop.map((g, k) => ({ ...g, id: `qh-${k}` }));
}

/** Thanh vượng/nhược 5 nấc từ chữ "thân ..." của máy hoặc dòng NC. */
export const NAC = ["cực nhược", "nhược", "trung hòa", "cường", "cực cường"];
export function nacThan(s: string) {
  const t = (s || "").toLowerCase();
  if (/(cực|rất) (nhược|yếu)|tòng/.test(t)) return 0;
  if (/nhược|yếu/.test(t)) return 1;
  if (/(cực|rất) (cường|vượng)|chuyên vượng/.test(t)) return 4;
  if (/cường|vượng|mạnh/.test(t)) return 3;
  return 2;
}
