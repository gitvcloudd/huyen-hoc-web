// Chụp ảnh ba bản thiết kế. Cần trang web đang chạy ở localhost:3000.
// Chạy: node docs/thiet_ke/chup.mjs <đường-dẫn-module-playwright> [a,b,c]
import path from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const which = (process.argv[3] ?? "a,b,c").split(",");
const OUT = path.resolve("docs/thiet_ke");
const BASE = "http://localhost:3000/thiet-ke";

const browser = await chromium.launch();
async function shot(name, url, mobile, act, full = false) {
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  if (act) await act(page);
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: full });
  console.log(errors.length ? `loi ${name}: ${errors.join(" | ")}` : `ok ${name}`);
  await ctx.close();
}

const pickLife = async (p) => p.locator(".tv-cell[data-life]").click();
const pickLifeMobile = async (p) => p.locator(".tv-prow[data-life]").click();

// Bản D (nguyên mẫu astro-lens): tab nằm trên URL, ô cung là .pal, lá số mẫu truyền qua query.
const Q = "l=duong&d=1990-9-19&gio=20:00&g=nam";
async function shotD() {
  const pickMenh = async (p) => { await p.locator(".pal.menh").click(); await p.waitForTimeout(500); };
  await shot("d_may_tinh", `${BASE}/d?${Q}`, false);
  await shot("d_may_tinh_la_so", `${BASE}/d?${Q}&tab=chart`, false);
  await shot("d_may_tinh_chon_cung", `${BASE}/d?${Q}&tab=chart`, false, pickMenh, true);
  await shot("d_dai_van_may_tinh", `${BASE}/d?${Q}&tab=daivan`, false);
  await shot("d_bai_luan_may_tinh", `${BASE}/d?${Q}&tab=interpretation`, false, null, true);
  await shot("d_van_han_may_tinh", `${BASE}/d?${Q}&tab=horoscope`, false);
  await shot("d_nhap_lieu_may_tinh", `${BASE}/d`, false);
  await shot("d_dien_thoai", `${BASE}/d?${Q}&tab=chart`, true);
  await shot("d_dien_thoai_chi_tiet", `${BASE}/d?${Q}&tab=chart`, true, pickMenh, true);
  await shot("d_bai_luan_dien_thoai", `${BASE}/d?${Q}&tab=interpretation`, true);
}

for (const d of which) {
  if (d === "d") { await shotD(); continue; }
  await shot(`${d}_may_tinh`, `${BASE}/${d}`, false);
  await shot(`${d}_may_tinh_chon_cung`, `${BASE}/${d}`, false, pickLife, true);
  await shot(`${d}_bai_luan_may_tinh`, `${BASE}/${d}/bai-luan`, false, null, true);
  await shot(`${d}_dien_thoai`, `${BASE}/${d}`, true, null, true);
  await shot(`${d}_dien_thoai_chi_tiet`, `${BASE}/${d}`, true, pickLifeMobile);
  await shot(`${d}_bai_luan_dien_thoai`, `${BASE}/${d}/bai-luan`, true);
}
await browser.close();
