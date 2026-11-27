/* Kiểm ngày sinh có thật trong lịch (YEU_CAU_HAU_TRUONG.md A6), cho cả dương lịch và âm lịch.
   Âm lịch đổi bằng @nhatnguyet/am-lich: tháng nhuận không có thì báo; ngày 30 của tháng thiếu thì thư viện ra ngày đầu
   tháng sau, nên đổi ngược lại để phát hiện. Trả câu báo lỗi cho người đọc, hoặc null nếu hợp lệ. */
import { lunarToSolar, solarToLunar } from "@nhatnguyet/am-lich";
import { homNay } from "./nam-xem";

export function loiNgay(lich: "duong" | "am", y: number, m: number, d: number, nhuan = false): string | null {
  let dy = y, dm = m, dd = d;
  if (lich === "duong") {
    const t = new Date(Date.UTC(y, m - 1, d));
    if (t.getUTCMonth() !== m - 1) return `Tháng ${m} năm ${y} không có ngày ${d}.`;
  } else {
    const r = lunarToSolar(d, m, y, nhuan, 7);
    if (!r.hopLe) return `Năm ${y} âm lịch không có tháng ${m} nhuận.`;
    const l = solarToLunar(r.duong.day, r.duong.month, r.duong.year, 7);
    if (l.day !== d || l.month !== m || l.year !== y) return `Tháng ${m}${nhuan ? " nhuận" : ""} âm lịch năm ${y} chỉ có 29 ngày.`;
    dy = r.duong.year; dm = r.duong.month; dd = r.duong.day;
  }
  const h = homNay();
  if (dy * 10000 + dm * 100 + dd > h.y * 10000 + h.m * 100 + h.d) return "Ngày sinh ở sau hôm nay.";
  return null;
}
