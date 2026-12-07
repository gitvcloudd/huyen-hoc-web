/* Hồ sơ: một người, dùng chung cho mọi môn (Tử Vi, Bát tự).
   Chưa có cơ sở dữ liệu: danh sách "Lá số đã lập" lưu trong trình duyệt (localStorage, bọc try/catch).
   Thông tin sinh nằm ở phần sau dấu # của đường dẫn (YEU_CAU_HAU_TRUONG.md A2): phần này không gửi lên máy chủ,
   máy làm ô xem trước của Zalo, Messenger cũng không nhận được. Tên và nơi sinh mặc định không có trên đường dẫn.
   Mã hồ sơ là chuỗi ngẫu nhiên khó đoán. */

export type Mon = "tu-vi" | "bat-tu";
export const MON: Record<Mon, string> = { "tu-vi": "Tử Vi", "bat-tu": "Bát Tự" };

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
  /** miền khi sinh ở Việt Nam 1947–1975 (hai miền dùng giờ khác nhau; B9) */
  mien?: "bac" | "nam";
  /** độ lệch giờ so với UTC đã chốt cho giờ sinh: người sinh ở nước ngoài, hoặc người đã đổi giờ về UTC+7 (B9) */
  tz?: number;
  /** tên múi giờ IANA khi sinh ở nước ngoài, để hiện lại */
  mg?: string;
  /** năm xem (năm can chi đang xem: Tử Vi theo năm âm lịch, Bát tự theo Lập Xuân); thiếu thì lấy theo hôm nay */
  nx?: number;
  /** lúc lập (ms), chỉ để sắp xếp danh sách */
  tao?: number;
  /** lần mở hoặc sửa gần nhất (ms); nhập tệp thì giữ bản mới hơn theo trường này */
  sua?: number;
};

const BANG = "abcdefghijkmnpqrstuvwxyz23456789"; // 32 ký tự, bỏ chữ dễ nhầm (l, o, 0, 1)
/** Mã hồ sơ: 12 ký tự ngẫu nhiên (60 bit) từ crypto.getRandomValues. */
export function taoMa(n = 12) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => BANG[x % 32]).join("");
}
export const maHopLe = (ma: string) => /^[a-z2-9]{8,24}$/.test(ma);

/** Hồ sơ → tham số đường dẫn (không gồm mã, mã nằm trên đường dẫn). Tên, nơi sinh chỉ kèm khi người dùng chọn. */
export function thamSo(h: HoSo, { ten = false }: { ten?: boolean } = {}) {
  const q = new URLSearchParams({ l: h.lich, d: h.d, g: h.gt });
  if (h.nhuan) q.set("nh", "1");
  if (h.chi != null && !h.gio) q.set("chi", String(h.chi));
  else q.set("gio", h.gio || "12:00");
  if (h.mien) q.set("mien", h.mien);
  if (h.tz != null) q.set("tz", String(h.tz));
  if (h.mg) q.set("mg", h.mg);
  if (h.nx) q.set("nx", String(h.nx));
  if (ten && h.ten) q.set("ten", h.ten);
  if (ten && h.noi) q.set("noi", h.noi);
  return q;
}
/** Tham số → hồ sơ; null nếu thiếu hoặc sai. */
export function docThamSo(ma: string, q: URLSearchParams): HoSo | null {
  const d = q.get("d"), l = q.get("l") || "duong", g = q.get("g") || "nam";
  if (!d || !/^\d{4}-\d{1,2}-\d{1,2}$/.test(d) || !maHopLe(ma)) return null;
  const [y, m, dd] = d.split("-").map(Number);
  const gio = q.get("gio"), chi = q.get("chi"), nx = q.get("nx"), mien = q.get("mien"), tz = q.get("tz"), mg = q.get("mg");
  return {
    ma, lich: l === "am" ? "am" : "duong", d: `${y}-${String(m).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
    nhuan: q.get("nh") === "1", gt: g === "nu" ? "nu" : "nam",
    gio: gio && /^\d{1,2}:\d{2}$/.test(gio) ? gio : null, chi: chi != null && !gio ? Math.max(0, Math.min(11, +chi || 0)) : null,
    nx: nx && /^\d{4}$/.test(nx) && +nx >= 1900 && +nx <= 2200 ? +nx : undefined,
    mien: mien === "bac" || mien === "nam" ? mien : undefined,
    tz: tz != null && /^-?\d{1,2}(\.\d{1,2})?$/.test(tz) && +tz >= -12 && +tz <= 14 ? +tz : undefined,
    mg: mg && /^[A-Za-z_]+(\/[A-Za-z_+-]+){0,2}$/.test(mg) ? mg : undefined,
    ten: q.get("ten") || undefined, noi: q.get("noi") || undefined,
  };
}
/** Sinh mã ổn định từ thông tin sinh khi đường dẫn # thiếu ma=. */
export function maOnDinhTuChuoi(s: string) {
  let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ c, 0x85ebca6b);
  }
  const out: string[] = [];
  const a = h1 >>> 0, b = h2 >>> 0;
  for (let i = 0; i < 12; i++) {
    const v = i < 6 ? a : b;
    out.push(BANG[(v >>> ((i % 6) * 5)) % 32]);
  }
  return out.join("");
}

/** Đường dẫn trang môn kèm kết quả ở phần #: /tu-vi#ma=…&l=…&d=… hoặc /bat-tu#ma=…&l=…&d=… */
export const duongDan = (h: HoSo, mon: Mon, opt: { ten?: boolean } = {}) => {
  const q = thamSo(h, opt);
  const p = new URLSearchParams();
  p.set("ma", h.ma);
  for (const [k, v] of q.entries()) p.set(k, v);
  return `/${mon}#${p}`;
};

/** Đường dẫn sửa thông tin sinh ngay trên trang môn (giữ mã hồ sơ, không kèm tên). */
export const duongDanSua = (h: HoSo, mon: Mon) => {
  const q = thamSo({ ...h, nx: undefined });
  const p = new URLSearchParams();
  p.set("sua", h.ma);
  p.set("ma", h.ma);
  for (const [k, v] of q.entries()) p.set(k, v);
  return `/${mon}#${p}`;
};

/** Đọc hồ sơ trên trang môn (/tu-vi hoặc /bat-tu) từ phần # (ưu tiên) hoặc ? cũ. */
export function docHoSoTrangMon(search: string, hash: string): {
  hs: HoSo | null;
  cu: boolean;
  suaMa: string | null;
  ngayGoiY: string;
} {
  const qh = new URLSearchParams(hash.replace(/^#/, ""));
  const suaRaw = qh.get("sua") || "";
  const suaMa = maHopLe(suaRaw) ? suaRaw : null;
  const ngayGoiY = qh.get("ngay") || "";
  const maHash = qh.get("ma") || suaMa || "";
  const dHash = qh.get("d");
  if (dHash) {
    const ma = maHopLe(maHash) ? maHash : maOnDinhTuChuoi(`${dHash}|${qh.get("l") || "duong"}|${qh.get("g") || "nam"}|${qh.get("gio") || qh.get("chi") || ""}`);
    const hs = docThamSo(ma, qh);
    if (hs) return { hs, cu: false, suaMa, ngayGoiY };
  }
  const qs = new URLSearchParams(search.replace(/^\?/, ""));
  const dSearch = qs.get("d");
  if (dSearch) {
    const maS = qs.get("ma") || "";
    const ma = maHopLe(maS) ? maS : maOnDinhTuChuoi(`${dSearch}|${qs.get("l") || "duong"}|${qs.get("g") || "nam"}|${qs.get("gio") || qs.get("chi") || ""}`);
    const hs = docThamSo(ma, qs);
    if (hs) return { hs, cu: true, suaMa: null, ngayGoiY };
  }
  return { hs: null, cu: false, suaMa, ngayGoiY };
}

/** Đọc hồ sơ từ đường dẫn chia sẻ cũ /ho-so/[ma]/[mon]: phần # trước; đường dẫn cũ dạng ?… vẫn đọc được (cu = true để đổi sang #). */
export function docDuongDan(ma: string, search: string, hash: string): { hs: HoSo | null; cu: boolean } {
  const h = docThamSo(ma, new URLSearchParams(hash.replace(/^#/, "")));
  if (h) return { hs: h, cu: false };
  const q = docThamSo(ma, new URLSearchParams(search.replace(/^\?/, "")));
  return { hs: q, cu: !!q };
}
/** Đọc phần # đang mở (trạng thái đang đọc, B3). Chỉ gọi trong trình duyệt. */
export const docHash = () => new URLSearchParams(location.hash.replace(/^#/, ""));
const so = (v: string | null, min: number, max: number) => (v != null && /^\d+$/.test(v) && +v >= min && +v <= max ? +v : null);
export { so as soTrongKhoang };
/** Sửa phần # đang mở (không tạo mục lịch sử mới). Giá trị null thì bỏ tham số đó. */
export function datHash(them: Record<string, string | number | null | undefined>) {
  const q = new URLSearchParams(location.hash.replace(/^#/, ""));
  for (const [k, v] of Object.entries(them)) { if (v == null || v === "") q.delete(k); else q.set(k, String(v)); }
  const gia = new URLSearchParams(location.search).get("gia");
  const qs = gia ? `?gia=${encodeURIComponent(gia)}` : "";
  history.replaceState(history.state, "", `${location.pathname}${qs}#${q}`);
}

/** Ngày sinh để hiện: 19/9/1990 (kèm "âm lịch" nếu là lịch âm). */
export function ngayHien(h: Pick<HoSo, "d" | "lich">, ghiAm = false) {
  const [y, m, d] = h.d.split("-").map(Number);
  return `${d}/${m}/${y}${ghiAm && h.lich === "am" ? " âm lịch" : ""}`;
}

/** Tiêu đề tab trình duyệt: luôn là ngày sinh, không dùng tên (tiêu đề đi vào lịch sử, đồng bộ trình duyệt; A2). */
export const tieuDeHoSo = (h: Pick<HoSo, "d" | "lich">) => ngayHien(h, true);

/* ---------- Danh sách "Lá số đã lập" (trình duyệt; YEU_CAU_HAU_TRUONG.md A5) ---------- */
const KHOA = "hh-ho-so";
/** Giới hạn danh sách: đủ lớn để không mất âm thầm; gần đầy thì giao diện báo. */
export const DS_TOI_DA = 500;
const baoDoi = () => { try { window.dispatchEvent(new Event("hh-ho-so")); } catch { /* bỏ qua */ } };
const ghiDs = (a: HoSo[]) => { localStorage.setItem(KHOA, JSON.stringify(a.slice(0, DS_TOI_DA))); baoDoi(); };
export const DS = {
  lay(): HoSo[] {
    try { const a = JSON.parse(localStorage.getItem(KHOA) || "[]"); return Array.isArray(a) ? a.filter((x) => x && maHopLe(x.ma) && x.d) : []; } catch { return []; }
  },
  /** Trình duyệt có lưu được không (ẩn danh, webview có thể chặn). */
  luuDuoc(): boolean {
    try { localStorage.setItem("hh-thu", "1"); localStorage.removeItem("hh-thu"); return true; } catch { return false; }
  },
  them(h: HoSo) {
    try {
      const all = DS.lay(), cu = all.find((x) => x.ma === h.ma);
      const a = all.filter((x) => x.ma !== h.ma);
      // mở từ đường dẫn chia sẻ thì không có tên: giữ tên, nơi sinh đã lưu; năm xem không lưu vào danh sách
      const { nx: _nx, ...con } = h; void _nx;
      a.unshift({ ...con, ten: h.ten || cu?.ten, noi: h.noi || cu?.noi, tao: cu?.tao || h.tao || Date.now(), sua: Date.now() });
      ghiDs(a);
    } catch { /* trình duyệt chặn lưu: bỏ qua, lá số vẫn mở qua đường dẫn */ }
  },
  /** Xóa một hồ sơ (có mã) hoặc cả danh sách; trả lại danh sách trước khi xóa để hoàn tác. */
  xoa(ma?: string): HoSo[] {
    const truoc = DS.lay();
    try { if (ma) ghiDs(truoc.filter((x) => x.ma !== ma)); else { localStorage.removeItem(KHOA); baoDoi(); } } catch { /* bỏ qua */ }
    return truoc;
  },
  /** Đặt lại cả danh sách (hoàn tác). */
  datLai(a: HoSo[]) { try { ghiDs(a); } catch { /* bỏ qua */ } },
};

/* ---------- Xuất và nhập tệp, để chuyển máy (A5) ---------- */
export type TepDanhSach = { loai: "van-thien-cac-ho-so"; phien_ban: 1; luc: string; ho_so: HoSo[]; moc: Record<string, unknown[]>; chat: Record<string, unknown[]> };
const docJson = <T,>(k: string, mac: T): T => { try { return JSON.parse(localStorage.getItem(k) || "") ?? mac; } catch { return mac; } };
/** Gói danh sách, mốc tình cảm (hh-moc:*) và Hỏi AI (hh-chat) thành một tệp JSON. */
export function xuatDanhSach(): TepDanhSach {
  const moc: Record<string, unknown[]> = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ""; if (k.startsWith("hh-moc:")) moc[k.slice(7)] = docJson<unknown[]>(k, []); } } catch { /* bỏ qua */ }
  return { loai: "van-thien-cac-ho-so", phien_ban: 1, luc: new Date().toISOString(), ho_so: DS.lay(), moc, chat: docJson<Record<string, unknown[]>>("hh-chat", {}) };
}
/** Nhập tệp: gộp, không ghi đè; trùng mã thì giữ bản mới hơn. Trả số hồ sơ thêm mới và cập nhật; null nếu tệp sai. */
export function nhapDanhSach(t: unknown): { them: number; capNhat: number } | null {
  if (!t || typeof t !== "object" || (t as TepDanhSach).loai !== "van-thien-cac-ho-so" || !Array.isArray((t as TepDanhSach).ho_so)) return null;
  const tep = t as TepDanhSach, cu = DS.lay(), moi = [...cu];
  let them = 0, capNhat = 0;
  const lucCua = (h: HoSo) => h.sua || h.tao || 0;
  for (const h of tep.ho_so) {
    if (!h || !maHopLe(h.ma) || !/^\d{4}-\d{2}-\d{2}$/.test(h.d || "")) continue;
    const k = moi.findIndex((x) => x.ma === h.ma);
    if (k < 0) { moi.push(h); them++; } else if (lucCua(h) > lucCua(moi[k])) { moi[k] = h; capNhat++; }
  }
  moi.sort((a, b) => lucCua(b) - lucCua(a));
  try {
    ghiDs(moi);
    for (const [ma, ds] of Object.entries(tep.moc || {})) {
      if (!maHopLe(ma) || !Array.isArray(ds)) continue;
      const k = `hh-moc:${ma}`, co = docJson<unknown[]>(k, []), sau = [...co];
      for (const m of ds) if (!sau.some((x) => JSON.stringify(x) === JSON.stringify(m))) sau.push(m);
      localStorage.setItem(k, JSON.stringify(sau));
    }
    const chat = docJson<Record<string, { id: string }[]>>("hh-chat", {});
    for (const [k, ds] of Object.entries(tep.chat || {})) {
      if (!Array.isArray(ds)) continue;
      const co = chat[k] || [];
      chat[k] = [...co, ...(ds as { id: string }[]).filter((c) => c && !co.some((x) => x.id === c.id))];
    }
    localStorage.setItem("hh-chat", JSON.stringify(chat));
  } catch { return null; }
  return { them, capNhat };
}

/** Lá số giả dùng cho ảnh báo cáo và thử (không phải người thật). */
export const GIA_TU_VI: HoSo = { ma: "mauphuongan4x", lich: "duong", d: "1990-09-19", gio: "20:00", chi: null, gt: "nam", ten: "Lá số mẫu" };
export const GIA_BAT_TU: HoSo = { ma: "maubattugia94", lich: "duong", d: "1994-08-12", gio: "07:20", chi: null, gt: "nu", ten: "Lá số giả" };
