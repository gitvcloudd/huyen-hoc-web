// So điểm ảnh lá số Tử Vi của web (Next.js) với PA4 đã duyệt (docs/thiet_ke/phuong_an/pa4_kieu_ouranic.html).
//   node scripts/kiem/so_tu_vi.mjs [thư mục ảnh] [khổ,...]
// Chụp riêng khung lá số (#fr) và phần khung phân tích, ở mỗi khổ × ba theme × (chưa chọn, chọn Mệnh).
// Kết luận "trùng" khi điểm ảnh khác dưới 0,5% và không điểm nào lệch quá 96 trên một kênh màu.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { BASE, THEMES, TU_VI, VP, chromium } from "./chung.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const PA4 = pathToFileURL(path.join(here, "..", "..", "..", "docs", "thiet_ke", "phuong_an", "pa4_kieu_ouranic.html")).href + "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const [, , dir = path.join(here, "..", "..", "..", "docs", "thiet_ke", "viec2_anh", "so_tu_vi"), ws = "2048,1440,390"] = process.argv;
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch();

async function chup(url, khoa, w, t, st, file) {
  const mob = w <= 760;
  const ctx = await b.newContext({ viewport: { width: VP[w][0], height: VP[w][1] }, deviceScaleFactor: mob ? 3 : 1, isMobile: mob, hasTouch: mob, reducedMotion: "reduce" });
  await ctx.addInitScript(([k, t]) => { try { localStorage.setItem(k, t); localStorage.removeItem("tv-pa4-chat"); } catch { /* chặn lưu */ } }, [khoa, t]);
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  if (mob) { await p.locator("#mt-laso").click(); await p.waitForTimeout(400); }
  if (st === "menh") { await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(500); }
  // tấm chi tiết cung (điện thoại) là lớp đè, không thuộc lá số: ẩn khi chụp lá số
  await p.addStyleTag({ content: ".sheet2{display:none!important}" });
  await p.locator("#fr").screenshot({ path: file });
  await ctx.close();
}
const so = async (fa, fb) => {
  const pg = await b.newPage();
  const r = await pg.evaluate(async ([x, y]) => {
    const load = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/png;base64," + s; });
    const [i1, i2] = await Promise.all([load(x), load(y)]);
    const W = Math.min(i1.width, i2.width), H = Math.min(i1.height, i2.height);
    const px = (i) => { const c = new OffscreenCanvas(W, H), g = c.getContext("2d"); g.drawImage(i, 0, 0); return g.getImageData(0, 0, W, H).data; };
    const d1 = px(i1), d2 = px(i2); let k = 0, kThat = 0, mx = 0, lon = 0;
    for (let p = 0; p < d1.length; p += 4) {
      const dr = Math.abs(d1[p] - d2[p]), dg = Math.abs(d1[p + 1] - d2[p + 1]), db = Math.abs(d1[p + 2] - d2[p + 2]);
      const d = Math.max(dr, dg, db);
      if (d) {
        k++;
        if (d > 8) {
          kThat++; mx = Math.max(mx, d);
          const kenh = (dr > 8 ? 1 : 0) + (dg > 8 ? 1 : 0) + (db > 8 ? 1 : 0);
          if (d > 96 && (kenh > 1 || (dr + dg + db) / 3 > 64)) lon++;
        }
      }
    }
    return { co: `${i1.width}x${i1.height} / ${i2.width}x${i2.height}`, cungCo: i1.width === i2.width && i1.height === i2.height, k, kThat, tile: kThat / (W * H), mx, lon };
  }, [fs.readFileSync(fa).toString("base64"), fs.readFileSync(fb).toString("base64")]);
  await pg.close(); return r;
};
let truot = 0, n = 0;
for (const w of ws.split(",").map(Number)) for (const t of THEMES) for (const st of ["laso", "menh"]) {
  const fa = path.join(dir, `pa4_${w}_${t}_${st}.png`), fb = path.join(dir, `web_${w}_${t}_${st}.png`);
  await chup(PA4, "tv-theme-pa4", w, t, st, fa);
  await chup(BASE + TU_VI, "hh-theme", w, t, st, fb);
  const r = await so(fa, fb); n++;
  const dat = r.cungCo && r.tile < 0.005 && r.lon === 0;
  if (!dat) truot++;
  console.log(`${dat ? "  trùng" : "✗ KHÁC"}  ${w} ${t} ${st}: cỡ ${r.co}; ${r.k} điểm khác (${(r.tile * 100).toFixed(3)}%), lệch lớn nhất ${r.mx}, lệch trên 96: ${r.lon}`);
}
await b.close();
console.log(truot ? `\n${truot}/${n} ảnh khác` : `\n${n}/${n} ảnh trùng`);
process.exit(truot ? 1 : 0);
