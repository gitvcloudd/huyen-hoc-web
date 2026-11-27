// Chụp PA4 ở nhiều khổ, ba theme và các trạng thái chính. Mỗi lần chụp chờ phông chữ tải xong.
//   node chup_pa4.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html> <thư mục ảnh> [khổ,...] [theme,...] [trạng thái,...]
// Ảnh: <PFX, mặc định pa4v3>_<khổ>_<theme>_<trạng thái>.png; điện thoại chụp với deviceScaleFactor 3
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , pw, file, out, ws = "390,1440,1920,2560", ts = "sang,am,toi", ss = "chu1,chu2,nhap,laso,menh,daihan,tong,nghiep,ai"] = process.argv;
const MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const VP = { 390: [390, 844], 768: [768, 1024], 1024: [1024, 768], 1280: [1280, 800], 1440: [1440, 900], 1536: [1536, 864], 1920: [1920, 1080], 2048: [2048, 1100], 2560: [2560, 1440] };
const PFX = process.env.PFX || "pa4v3";
const mob = (p) => p.viewportSize().width <= 760;
const tabLaSo = async (p) => { if (mob(p)) { await p.locator("#mt-laso").click(); await p.waitForTimeout(400); } };
const STATES = {
  chu1: { hash: "#/" },
  chu2: { hash: "#/", act: async (p) => { await p.mouse.move(p.viewportSize().width / 2, p.viewportSize().height / 2); await p.mouse.wheel(0, mob(p) ? 700 : 300); await p.waitForTimeout(1200); } },
  chuhover: { hash: "#/", act: async (p) => { if (!mob(p)) { const r = await p.locator(".h-sec .h-card").first().boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(500); } } },
  menu: { hash: "#/", act: async (p) => { if (mob(p)) { await p.locator("#menuB").click(); await p.waitForTimeout(500); } } },
  nhap: { hash: "#/lap" },
  laso: { hash: MAU, act: tabLaSo },
  menh: { hash: MAU, act: async (p) => { await tabLaSo(p); await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(600); } },
  phong: { hash: MAU, act: async (p) => { await tabLaSo(p); await p.locator("#zoomB").click(); await p.waitForTimeout(400); await p.evaluate(() => window.__pa4.zoomK(2)); await p.waitForTimeout(500); } },
  daihan: { hash: MAU, act: async (p) => { await tabLaSo(p); await p.locator('.vc-dai [data-d="4"]').click(); await p.waitForTimeout(500); await p.evaluate(() => { const c = document.querySelector("#ch"); c.scrollIntoView({ block: mob(p) ? "start" : "start" }); }).catch(() => {}); await p.evaluate(() => document.querySelector("#ch").scrollIntoView({ block: "start" })); await p.waitForTimeout(300); } },
  tong: { hash: MAU, act: async (p) => { await p.evaluate(() => { const e = document.querySelector(".three") || document.querySelector(".blk"); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 120); }); await p.waitForTimeout(300); } },
  luan: { hash: MAU },
  nghiep: { hash: MAU, act: async (p) => { await p.locator('[data-tab="nghiep"]').click(); await p.waitForTimeout(300); await p.evaluate(() => { const e = document.querySelector(".blk"); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 140); }); await p.waitForTimeout(300); } },
  ai: { hash: MAU, act: async (p) => { await p.locator(mob(p) ? "#mt-ai" : '[data-panel="ai"]').click(); await p.waitForTimeout(400); } },
};const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
let loi = 0;
for (const w of ws.split(",").map(Number)) for (const t of ts.split(",")) for (const s of ss.split(",")) {
  const mob = w <= 760;
  const ctx = await b.newContext({ viewport: { width: VP[w][0], height: VP[w][1] }, deviceScaleFactor: mob ? 3 : 1, isMobile: mob, hasTouch: mob });
  await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); localStorage.removeItem("tv-pa4-chat"); } catch (e) {} }, t);
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(pathToFileURL(path.resolve(file)).href + STATES[s].hash);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  if (STATES[s].act) await STATES[s].act(p);
  const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (tran > 0) { loi++; console.log(`TRÀN NGANG ${tran}px: ${w} ${t} ${s}`); }
  await p.screenshot({ path: path.join(out, `${PFX}_${w}_${t}_${s}.png`) });
  if (errs.length) { loi++; console.log(`LỖI ${w} ${t} ${s}: ${errs.join(" | ")}`); }
  await ctx.close();
}
await b.close();
console.log(loi ? `${loi} ảnh có lỗi trang` : "chụp xong, không lỗi trang");
process.exit(loi ? 1 : 0);
