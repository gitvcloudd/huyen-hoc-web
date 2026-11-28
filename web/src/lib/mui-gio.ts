/* Múi giờ lịch sử của giờ sinh (YEU_CAU_HAU_TRUONG.md B9; quyết định D12 chưa có trả lời, đang làm theo đề xuất:
   v1 chỉ quy giờ đồng hồ về giờ chuẩn của nơi sinh, không chỉnh theo giờ Mặt Trời).
   Bảng mốc Việt Nam chép đúng bảng _TZ_ALL và hàm vn_offset của bộ tính (engine/bat_tu/scripts/bazi_calc.py), để trang
   và bộ tính nói cùng một luật. Nguồn: cơ sở dữ liệu múi giờ IANA (tzdata, tệp asia, Asia/Ho_Chi_Minh; tệp backzone,
   Asia/Hanoi), dẫn sách của Trần Tiến Bình "Lịch Việt Nam: thế kỷ XX-XXI (1901-2100)", NXB Văn Hoá - Thông Tin, 2005, tr. 49-50,
   và Công báo 1945, 1955, 1960. Chi tiết trong docs/thiet_ke/VIEC2B_BAO_CAO.md (B9). */

export type Mien = "bac" | "nam";
/** Giờ đồng hồ địa phương dạng số để so (năm, tháng, ngày, giờ, phút). */
const so = (y: number, m: number, d: number, h = 0, mi = 0) => (((y * 100 + m) * 100 + d) * 100 + h) * 100 + mi;
const CHUNG: [number, number, number][] = [
  [so(1911, 5, 1), so(1942, 12, 31, 23), 7],
  [so(1942, 12, 31, 23), so(1945, 3, 14, 23), 8],
  [so(1945, 3, 14, 23), so(1945, 9, 2), 9],
  [so(1945, 9, 2), so(1947, 4, 1), 7],
];
const CAN_MIEN_TU = so(1947, 4, 1), CAN_MIEN_DEN = so(1975, 6, 13);

/** Có cần hỏi miền không (1947-04-01 đến trước 1975-06-13, hai miền dùng giờ khác nhau). */
export const canHoiMien = (y: number, m: number, d: number, h = 0, mi = 0) => { const t = so(y, m, d, h, mi); return t >= CAN_MIEN_TU && t < CAN_MIEN_DEN; };

/** Độ lệch giờ đồng hồ ở Việt Nam lúc đó (giờ so với UTC); null khi cần biết miền mà chưa chọn. */
export function lechVN(y: number, m: number, d: number, h: number, mi: number, mien?: Mien | null): { lech: number; ghiChu: string } | null {
  const t = so(y, m, d, h, mi);
  for (const [a, b, l] of CHUNG) if (t >= a && t < b) return { lech: l, ghiChu: "cả nước" };
  if (t < CAN_MIEN_TU || t >= CAN_MIEN_DEN) return { lech: 7, ghiChu: "cả nước" };
  if (!mien) return null;
  if (mien === "bac") return t < so(1954, 10, 1) ? { lech: 8, ghiChu: "vùng Pháp kiểm soát ở miền Bắc" } : { lech: 7, ghiChu: "miền Bắc" };
  if (t < so(1955, 7, 1, 1)) return { lech: 8, ghiChu: "miền Nam" };
  if (t < so(1959, 12, 31, 23)) return { lech: 7, ghiChu: "miền Nam" };
  return { lech: 8, ghiChu: "miền Nam" };
}

/** Độ lệch so với UTC (giờ) của múi giờ IANA tại giờ đồng hồ địa phương đó, theo dữ liệu múi giờ của trình duyệt. */
export function lechTheoVung(vung: string, y: number, m: number, d: number, h: number, mi: number): number {
  const doc = (ms: number) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: vung, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  };
  const dongHo = Date.UTC(y, m - 1, d, h, mi);
  let utc = dongHo; // tìm thời điểm UTC mà đồng hồ ở vùng đó chỉ đúng giờ này (hai vòng là đủ, kể cả giờ mùa hè)
  for (let k = 0; k < 3; k++) utc = dongHo - (doc(utc) - utc);
  return Math.round(((dongHo - utc) / 3600000) * 100) / 100;
}

/** Các múi giờ hay gặp, đưa lên đầu danh sách. */
export const VUNG_HAY_GAP = ["Asia/Ho_Chi_Minh", "Europe/Paris", "Europe/Berlin", "Europe/London", "America/New_York", "America/Los_Angeles", "America/Chicago", "Australia/Sydney", "Asia/Tokyo", "Asia/Seoul", "Asia/Shanghai", "Asia/Taipei", "Asia/Singapore", "Asia/Bangkok", "Europe/Moscow"];
export const tatCaVung = (): string[] => { try { return (Intl as unknown as { supportedValuesOf: (k: string) => string[] }).supportedValuesOf("timeZone"); } catch { return VUNG_HAY_GAP; } };
