/* Năm xem theo ngày hiện tại ở múi giờ Asia/Ho_Chi_Minh (YEU_CAU_HAU_TRUONG.md A1).
   Ranh đổi năm do bộ tính quyết, trang không tự tính:
   - Tử Vi: năm âm lịch của hôm nay, đổi bằng thư viện lịch @nhatnguyet/am-lich (cùng thư viện bộ lập số Tử Vi dùng);
   - Bát tự: gửi ngày giờ hôm nay cho hàm Python; hàm chạy bazi_calc.py rồi lùi một năm nếu hôm nay còn trước Lập Xuân
     (mốc lấy từ chính phiếu bộ tính trả về). Xem web/api/bat_tu.py, hàm chon_nam_xem.
   Đồng hồ đọc trong hàm của mô-đun để bộ kiểm giả được thời gian (Playwright clock). */
import { useSyncExternalStore } from "react";
import { solarToLunar } from "@nhatnguyet/am-lich";

export const MUI_GIO = "Asia/Ho_Chi_Minh";
type Ngay = { y: number; m: number; d: number; h: number; mi: number };

export function homNay(now = Date.now()): Ngay {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: MUI_GIO, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute };
}
/** "YYYY-MM-DDTHH:MM" giờ Việt Nam, gửi cho hàm Python Bát tự. */
export function homNayChuoi(now = Date.now()) {
  const t = homNay(now), z = (n: number) => String(n).padStart(2, "0");
  return `${t.y}-${z(t.m)}-${z(t.d)}T${z(t.h)}:${z(t.mi)}`;
}
/** Năm dương lịch hiện tại ở Việt Nam (danh sách năm ở trang nhập chạy tới năm này). */
export const namHienTai = () => homNay().y;
const khongNghe = () => () => {};
/** Năm hiện tại trong thành phần: khi dựng sẵn ở máy chủ trả 0 (Next.js 16 không cho đọc đồng hồ lúc dựng sẵn), ở trình duyệt trả năm thật. */
export const useNamHienTai = () => useSyncExternalStore(khongNghe, namHienTai, () => 0);
/** Năm xem của Tử Vi: năm âm lịch chứa hôm nay. */
export function namXemTuVi(now = Date.now()) {
  const t = homNay(now);
  return solarToLunar(t.d, t.m, t.y, 7).year;
}
