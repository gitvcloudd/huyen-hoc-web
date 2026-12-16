// Phần dùng chung cho các script kiểm và chụp của web.
// Playwright nằm trong devDependencies của web/ (npx playwright install chromium webkit để tải trình duyệt).
// BASE: địa chỉ trang (mặc định bản dựng ở cổng 3100). TRINH_DUYET=webkit: chạy bằng WebKit thay cho Chromium.
import path from "node:path";
import pw from "playwright";

export const BASE = process.env.BASE || "http://localhost:3100";
export const { webkit } = pw;
/** Trình duyệt mặc định của các script: Chromium, hoặc WebKit khi đặt TRINH_DUYET=webkit. */
export const chromium = process.env.TRINH_DUYET === "webkit" ? pw.webkit : pw.chromium;
// Lá số giả (không phải người thật), dùng cho ảnh báo cáo và kiểm thử.
// Thông tin sinh ở phần # (YEU_CAU_HAU_TRUONG.md A2); năm xem cố định 2026 để ảnh và phép so điểm ảnh ổn định.
export const TU_VI = "/tu-vi#ma=mauphuongan4x&l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026&ten=L%C3%A1+s%E1%BB%91+m%E1%BA%ABu";
export const BAT_TU = "/bat-tu#ma=maubattugia94&l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026&ten=L%C3%A1+s%E1%BB%91+gi%E1%BA%A3";
/** Trang Bát tự với trạng thái giả lập của bài luận (dang, loi): tham số ?gia= nằm trước phần #. */
export const BAT_TU_GIA = (g) => BAT_TU.replace("/bat-tu#", `/bat-tu?gia=${g}#`);
export const VP = { 320: [320, 700], 390: [390, 844], 540: [540, 900], 768: [768, 1024], 1024: [1024, 768], 1280: [1280, 800], 1440: [1440, 900], 1536: [1536, 864], 2048: [2048, 1100] };
export const THEMES = ["sang", "toi"];

/** Mở một trang mới ở khổ w, theme t; điện thoại dpr 3. */
export async function moTrang(b, w, t, extra = {}) {
  const mob = w <= 760;
  const ctx = await b.newContext({ reducedMotion: "reduce", viewport: { width: VP[w][0], height: VP[w][1] }, deviceScaleFactor: mob ? 3 : 1, isMobile: mob, hasTouch: mob, ...extra });
  await ctx.addInitScript((t) => { try { localStorage.setItem("hh-theme", t); } catch { /* trình duyệt chặn lưu */ } }, t);
  const p = await ctx.newPage();
  p._loi = [];
  p.on("pageerror", (e) => p._loi.push(e.message));
  p.on("console", (m) => {
    if (m.type() !== "error") return;
    const txt = m.text();
    if (/\?_rsc=.*due to access control checks/i.test(txt)) return;
    p._loi.push("console: " + txt);
  });
  return { ctx, p, mob };
}
export async function den(p, url) {
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
}
export const out = (...a) => path.join(...a);
