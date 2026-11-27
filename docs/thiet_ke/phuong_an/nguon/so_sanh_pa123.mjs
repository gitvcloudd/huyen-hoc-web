// Chụp PA1–PA3 ở vài trạng thái để so trước và sau khi sửa core.js / base.css.
// Chụp:  node so_sanh_pa123.mjs <playwright/index.mjs> chup <thư-mục-html> <thư-mục-ảnh>
// So:    node so_sanh_pa123.mjs <playwright/index.mjs> so <thư-mục-ảnh-trước> <thư-mục-ảnh-sau>
// Ảnh trùng từng điểm ảnh thì file PNG trùng từng byte (cùng một bản Chromium).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , pw, mode, a, b] = process.argv;
const FILES = { pa1: "pa1_ban_va_so.html", pa2: "pa2_so_doc.html", pa3: "pa3_la_so_day.html" };
const MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";

if (mode === "chup") {
  const { chromium } = await import(pathToFileURL(pw).href);
  const browser = await chromium.launch();
  fs.mkdirSync(b, { recursive: true });
  for (const [id, file] of Object.entries(FILES)) {
    for (const theme of ["sang", "toi"]) {
      for (const w of [1440, 390]) {
        for (const st of ["nhap", "la-so", "chon-menh"]) {
          const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
          await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme", t); } catch (e) {} }, theme);
          const page = await ctx.newPage();
          const url = pathToFileURL(path.resolve(a, file)).href + (st === "nhap" ? "" : MAU);
          await page.goto(url);
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(800);
          if (st === "chon-menh") { await page.locator("#ch .cell.is-life").click(); await page.waitForTimeout(900); }
          await page.screenshot({ path: path.join(b, `${id}_${theme}_${st}_${w}.png`), fullPage: true });
          await ctx.close();
        }
      }
    }
  }
  await browser.close();
  console.log("đã chụp vào", b);
} else if (mode === "so") {
  let khac = 0, n = 0, page = null, browser = null;
  for (const f of fs.readdirSync(a).filter((x) => x.endsWith(".png"))) {
    n++;
    const fb = path.join(b, f);
    if (!fs.existsSync(fb)) { console.log("thiếu", f); khac++; continue; }
    const A = fs.readFileSync(path.join(a, f)), B = fs.readFileSync(fb);
    if (A.equals(B)) continue;
    khac++;
    // Khác byte: đếm điểm ảnh khác và khung chứa chúng để biết lệch ở đâu.
    if (!page) { const { chromium } = await import(pathToFileURL(pw).href); browser = await chromium.launch(); page = await browser.newPage(); }
    const r = await page.evaluate(async ([x, y]) => {
      const load = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/png;base64," + s; });
      const [i1, i2] = await Promise.all([load(x), load(y)]);
      if (i1.width !== i2.width || i1.height !== i2.height) return `cỡ khác ${i1.width}x${i1.height} / ${i2.width}x${i2.height}`;
      const px = (i) => { const c = new OffscreenCanvas(i.width, i.height), g = c.getContext("2d"); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
      const d1 = px(i1), d2 = px(i2); let k = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      for (let p = 0; p < d1.length; p += 4) if (d1[p] !== d2[p] || d1[p + 1] !== d2[p + 1] || d1[p + 2] !== d2[p + 2]) { k++; const q = p / 4, xx = q % i1.width, yy = (q / i1.width) | 0; x0 = Math.min(x0, xx); y0 = Math.min(y0, yy); x1 = Math.max(x1, xx); y1 = Math.max(y1, yy); }
      return k ? `${k} điểm ảnh khác trong khung (${x0},${y0})–(${x1},${y1})` : "điểm ảnh trùng, chỉ khác mã hóa";
    }, [A.toString("base64"), B.toString("base64")]);
    console.log("KHÁC", f, r);
  }
  if (browser) await browser.close();
  console.log(khac ? `${khac}/${n} ảnh khác` : `${n}/${n} ảnh trùng nhau`);
  process.exit(khac ? 1 : 0);
}
