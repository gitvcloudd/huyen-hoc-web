// Phần dùng chung cho các script kiểm và chụp của web (Việc 2).
// PW: đường dẫn playwright (mặc định mượn của astro-lens), BASE: địa chỉ trang (mặc định bản dựng ở cổng 3100).
import path from "node:path";
import { pathToFileURL } from "node:url";

export const PW = process.env.PW || "D:/AI AGENTS/Daily chat/astro-lens/node_modules/playwright/index.mjs";
export const BASE = process.env.BASE || "http://localhost:3100";
export const { chromium } = await import(pathToFileURL(PW).href);
// Lá số giả (không phải người thật), dùng cho ảnh báo cáo và kiểm thử.
export const TU_VI = "/ho-so/mauphuongan4x/tu-vi?l=duong&d=1990-09-19&g=nam&gio=20:00&ten=L%C3%A1+s%E1%BB%91+m%E1%BA%ABu";
export const BAT_TU = "/ho-so/maubattugia94/bat-tu?l=duong&d=1994-08-12&g=nu&gio=07:20&ten=L%C3%A1+s%E1%BB%91+gi%E1%BA%A3";
export const VP = { 390: [390, 844], 768: [768, 1024], 1024: [1024, 768], 1280: [1280, 800], 1440: [1440, 900], 1536: [1536, 864], 2048: [2048, 1100] };
export const THEMES = ["sang", "am", "toi"];

/** Mở một trang mới ở khổ w, theme t; điện thoại dpr 3. */
export async function moTrang(b, w, t, extra = {}) {
  const mob = w <= 760;
  const ctx = await b.newContext({ viewport: { width: VP[w][0], height: VP[w][1] }, deviceScaleFactor: mob ? 3 : 1, isMobile: mob, hasTouch: mob, ...extra });
  await ctx.addInitScript((t) => { try { localStorage.setItem("hh-theme", t); } catch { /* trình duyệt chặn lưu */ } }, t);
  const p = await ctx.newPage();
  p._loi = []; p.on("pageerror", (e) => p._loi.push(e.message)); p.on("console", (m) => { if (m.type() === "error") p._loi.push("console: " + m.text()); });
  return { ctx, p, mob };
}
export async function den(p, url) {
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
}
export const out = (...a) => path.join(...a);
