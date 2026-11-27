/* Hồ sơ: một người, dùng chung cho mọi môn (Tử Vi, Bát tự).
   Việc 2 chưa có cơ sở dữ liệu: danh sách "Lá số đã lập" lưu trong trình duyệt (localStorage, bọc try/catch),
   thông tin lá số mã hóa trên URL để gửi được đường dẫn. Mã hồ sơ là chuỗi ngẫu nhiên khó đoán. */

export type Mon = "tu-vi" | "bat-tu";
export const MON: Record<Mon, string> = { "tu-vi": "Tử Vi", "bat-tu": "Bát tự" };

export type HoSo = {
  ma: string;
  ten?: string;
  lich: "duong" | "am";
  /** YYYY-MM-DD theo lịch đã chọn */
  d: string;
  nhuan?: boolean;
  /** HH:MM; bỏ trống khi không biết giờ (lập theo giờ Tý, chi = 0) */
  gio?: string | null;
  chi?: number | null;
  gt: "nam" | "nu";
  noi?: string;
  /** lúc lập (ms), chỉ để sắp xếp danh sách */
  tao?: number;
};

const BANG = "abcdefghijkmnpqrstuvwxyz23456789"; // 32 ký tự, bỏ chữ dễ nhầm (l, o, 0, 1)
/** Mã hồ sơ: 12 ký tự ngẫu nhiên (60 bit) từ crypto.getRandomValues. */
export function taoMa(n = 12) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => BANG[x % 32]).join("");
}
export const maHopLe = (ma: string) => /^[a-z2-9]{8,24}$/.test(ma);

/** Hồ sơ → tham số URL (không gồm mã, mã nằm trên đường dẫn). */
export function thamSo(h: HoSo) {
  const q = new URLSearchParams({ l: h.lich, d: h.d, g: h.gt });
  if (h.nhuan) q.set("nh", "1");
  if (h.chi != null && !h.gio) q.set("chi", String(h.chi));
  else q.set("gio", h.gio || "12:00");
  if (h.ten) q.set("ten", h.ten);
  if (h.noi) q.set("noi", h.noi);
  return q;
}
/** Tham số URL → hồ sơ; null nếu thiếu hoặc sai. */
export function docThamSo(ma: string, q: URLSearchParams): HoSo | null {
  const d = q.get("d"), l = q.get("l") || "duong", g = q.get("g") || "nam";
  if (!d || !/^\d{4}-\d{1,2}-\d{1,2}$/.test(d) || !maHopLe(ma)) return null;
  const [y, m, dd] = d.split("-").map(Number);
  const gio = q.get("gio"), chi = q.get("chi");
  return {
    ma, lich: l === "am" ? "am" : "duong", d: `${y}-${String(m).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
    nhuan: q.get("nh") === "1", gt: g === "nu" ? "nu" : "nam",
    gio: gio && /^\d{1,2}:\d{2}$/.test(gio) ? gio : null, chi: chi != null && !gio ? Math.max(0, Math.min(11, +chi || 0)) : null,
    ten: q.get("ten") || undefined, noi: q.get("noi") || undefined,
  };
}
export const duongDan = (h: HoSo, mon: Mon) => `/ho-so/${h.ma}/${mon}?${thamSo(h)}`;

/** Ngày sinh để hiện: 19/9/1990 (kèm "âm lịch" nếu là lịch âm). */
export function ngayHien(h: Pick<HoSo, "d" | "lich">, ghiAm = false) {
  const [y, m, d] = h.d.split("-").map(Number);
  return `${d}/${m}/${y}${ghiAm && h.lich === "am" ? " âm lịch" : ""}`;
}

/* ---------- Danh sách "Lá số đã lập" (trình duyệt) ---------- */
const KHOA = "hh-ho-so";
export const DS = {
  lay(): HoSo[] {
    try { const a = JSON.parse(localStorage.getItem(KHOA) || "[]"); return Array.isArray(a) ? a.filter((x) => x && maHopLe(x.ma) && x.d) : []; } catch { return []; }
  },
  them(h: HoSo) {
    try {
      const a = DS.lay().filter((x) => x.ma !== h.ma);
      a.unshift({ ...h, tao: h.tao || Date.now() });
      localStorage.setItem(KHOA, JSON.stringify(a.slice(0, 20)));
      window.dispatchEvent(new Event("hh-ho-so"));
    } catch { /* trình duyệt chặn lưu: bỏ qua */ }
  },
  xoa(ma?: string) {
    try {
      if (ma) localStorage.setItem(KHOA, JSON.stringify(DS.lay().filter((x) => x.ma !== ma)));
      else localStorage.removeItem(KHOA);
      window.dispatchEvent(new Event("hh-ho-so"));
    } catch { /* bỏ qua */ }
  },
};

/** Lá số giả dùng cho ảnh báo cáo và thử (không phải người thật). */
export const GIA_TU_VI: HoSo = { ma: "mauphuongan4x", lich: "duong", d: "1990-09-19", gio: "20:00", chi: null, gt: "nam", ten: "Lá số mẫu" };
export const GIA_BAT_TU: HoSo = { ma: "maubattugia94", lich: "duong", d: "1994-08-12", gio: "07:20", chi: null, gt: "nu", ten: "Lá số giả" };
