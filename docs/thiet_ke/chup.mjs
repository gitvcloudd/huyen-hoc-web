// Chụp ảnh ba bản thiết kế. Cần trang web đang chạy ở localhost:3000.
// Chạy: node docs/thiet_ke/chup.mjs <đường-dẫn-module-playwright> [d,e,e2]
import path from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const which = (process.argv[3] ?? "d,e,e2").split(",");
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

// Bản E (kiểu Ouranic): lá số mẫu 26/10/1998 13:00 nam, đã đối chiếu với Ouranic.
const QE = "l=duong&d=1998-10-26&gio=13:00&g=nam";
async function shotE() {
  const E = `${BASE}/e?${QE}`;
  const life = async (p) => { await p.locator(".e-cell:has([data-life])").click(); await p.waitForTimeout(400); };
  const mode = (label) => async (p) => { await p.getByRole("radio", { name: label, exact: true }).click(); await p.waitForTimeout(300); };
  const decade = async (p) => { await p.locator(".e-cards button", { hasText: "32–41" }).click(); await p.waitForTimeout(300); };
  await shot("e_nhap_lieu_may_tinh", `${BASE}/e`, false);
  await shot("e_may_tinh", E, false);
  await shot("e_may_tinh_trang_day_du", E, false, null, true);
  await shot("e_may_tinh_chon_cung", E, false, life);
  await shot("e_che_do_du_sao", E, false, async (p) => { await mode("Đủ sao")(p); await p.getByRole("button", { name: /^Lưu niên/ }).click(); await p.waitForTimeout(300); });
  await shot("e_che_do_chinh_tinh_tu_hoa", E, false, async (p) => { await mode("Chính tinh & Tứ Hóa")(p); await p.getByRole("button", { name: /^Đại hạn/ }).click(); await p.waitForTimeout(300); });
  await shot("e_che_do_van_han", E, false, async (p) => { await mode("Vận hạn")(p); await p.getByRole("button", { name: /^Lưu niên/ }).click(); await p.waitForTimeout(300); });
  await shot("e_chon_dai_han", E, false, async (p) => { await mode("Vận hạn")(p); await decade(p); });
  await shot("e_nhap_lieu_dien_thoai", `${BASE}/e`, true, null, true);
  await shot("e_dien_thoai", E, true);
  await shot("e_dien_thoai_chon_cung", E, true, async (p) => { await p.locator(".e-map-cell[data-life]").click(); await p.waitForTimeout(400); }, true);
}

// Bản E2 (mực son): lá số mẫu như bản E; chụp ở 1440 và 1920 px.
async function shotE2() {
  const E2 = `${BASE}/e2?${QE}`;
  const life = async (p) => { await p.locator(".e2-desk .e2-cell:has(b[data-life])").click(); await p.waitForTimeout(900); };
  const dial = async (p) => { await p.locator('.e2-dial-seg[aria-label^="Đại hạn 32"]').click(); await p.mouse.move(5, 5); await p.waitForTimeout(500); };
  const read = async (p) => {
    await p.evaluate(() => document.querySelectorAll(".e2-cung")[3].scrollIntoView({ block: "start" }));
    await p.waitForTimeout(1200);
  };
  for (const w of [1440, 1920]) {
    const vp = { width: w, height: w === 1440 ? 900 : 1080 };
    await shotSize(`e2_${w}_dau_trang`, E2, vp);
    await shotSize(`e2_${w}_chon_cung`, E2, vp, life);
    await shotSize(`e2_${w}_doi_dai_han`, E2, vp, dial);
    await shotSize(`e2_${w}_phan_luan`, E2, vp, read);
  }
  await shot("e2_dien_thoai_dau_trang", E2, true);
  await shot("e2_dien_thoai_chon_cung", E2, true, async (p) => { await p.locator(".e2-map > button:has(b[data-life])").click(); await p.waitForTimeout(400); });
  await shot("e2_dien_thoai_phan_luan", E2, true, async (p) => {
    await p.evaluate(() => document.getElementById("luan-cung").scrollIntoView({ block: "start" }));
    await p.waitForTimeout(800);
  });
}
async function shotSize(name, url, viewport, act) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  if (act) await act(page);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log(errors.length ? `loi ${name}: ${errors.join(" | ")}` : `ok ${name}`);
  await ctx.close();
}

for (const d of which) {
  if (d === "d") { await shotD(); continue; }
  if (d === "e") { await shotE(); continue; }
  if (d === "e2") { await shotE2(); continue; }
  await shot(`${d}_may_tinh`, `${BASE}/${d}`, false);
  await shot(`${d}_may_tinh_chon_cung`, `${BASE}/${d}`, false, pickLife, true);
  await shot(`${d}_bai_luan_may_tinh`, `${BASE}/${d}/bai-luan`, false, null, true);
  await shot(`${d}_dien_thoai`, `${BASE}/${d}`, true, null, true);
  await shot(`${d}_dien_thoai_chi_tiet`, `${BASE}/${d}`, true, pickLifeMobile);
  await shot(`${d}_bai_luan_dien_thoai`, `${BASE}/${d}/bai-luan`, true);
}
await browser.close();
