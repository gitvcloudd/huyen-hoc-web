// So lá số PA4 trước và sau khi đổi đơn vị (giai đoạn 3): chụp riêng khung #fr, ba theme, chưa chọn và chọn Mệnh.
// Chụp: node so_la_so.mjs <playwright/index.mjs> chup <pa4_kieu_ouranic.html> <thư mục ảnh> [khổ, mặc định 2048]
// So:   node so_la_so.mjs <playwright/index.mjs> so <thư mục trước> <thư mục sau>
// Kết luận "trùng" khi số điểm ảnh khác dưới 0,5% và không điểm nào lệch quá 96 trên một kênh màu
// (sai khác do làm tròn vị trí chữ chỉ làm lệch nhẹ mép chữ).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , pw, mode, a, b, wStr = "2048"] = process.argv;
const MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const { chromium } = await import(pathToFileURL(pw).href);
const browser = await chromium.launch();
if (mode === "chup") {
  fs.mkdirSync(b, { recursive: true });
  const w = +wStr;
  for (const t of ["sang", "am", "toi"]) for (const st of ["laso", "menh"]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 1100 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); } catch (e) {} }, t);
    const p = await ctx.newPage();
    await p.goto(pathToFileURL(path.resolve(a)).href + MAU);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
    if (st === "menh") { await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(500); }
    await p.locator("#fr").screenshot({ path: path.join(b, `fr_${w}_${t}_${st}.png`) });
    await ctx.close();
  }
  console.log("đã chụp vào", b);
} else {
  const page = await browser.newPage();
  let truot = 0, n = 0;
  for (const f of fs.readdirSync(a).filter((x) => x.endsWith(".png"))) {
    n++;
    const fb = path.join(b, f);
    if (!fs.existsSync(fb)) { console.log("thiếu", f); truot++; continue; }
    const r = await page.evaluate(async ([x, y]) => {
      const load = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/png;base64," + s; });
      const [i1, i2] = await Promise.all([load(x), load(y)]);
      const W = Math.min(i1.width, i2.width), H = Math.min(i1.height, i2.height);
      const px = (i) => { const c = new OffscreenCanvas(W, H), g = c.getContext("2d"); g.drawImage(i, 0, 0); return g.getImageData(0, 0, W, H).data; };
      const d1 = px(i1), d2 = px(i2); let k = 0, mx = 0, lon = 0;
      for (let p = 0; p < d1.length; p += 4) { const d = Math.max(Math.abs(d1[p] - d2[p]), Math.abs(d1[p + 1] - d2[p + 1]), Math.abs(d1[p + 2] - d2[p + 2])); if (d) { k++; mx = Math.max(mx, d); if (d > 96) lon++; } }
      return { co: `${i1.width}x${i1.height} / ${i2.width}x${i2.height}`, cungCo: i1.width === i2.width && i1.height === i2.height, k, tile: k / (W * H), mx, lon };
    }, [fs.readFileSync(path.join(a, f)).toString("base64"), fs.readFileSync(fb).toString("base64")]);
    const dat = r.cungCo && r.tile < 0.005 && r.lon === 0;
    if (!dat) truot++;
    console.log(`${dat ? "  trùng" : "✗ KHÁC"}  ${f}: cỡ ${r.co}; ${r.k} điểm khác (${(r.tile * 100).toFixed(3)}%), lệch lớn nhất ${r.mx}, điểm lệch trên 96: ${r.lon}`);
  }
  console.log(truot ? `\n${truot}/${n} ảnh khác` : `\n${n}/${n} ảnh trùng (chỉ sai khác do làm tròn)`);
  await browser.close(); process.exit(truot ? 1 : 0);
}
await browser.close();
