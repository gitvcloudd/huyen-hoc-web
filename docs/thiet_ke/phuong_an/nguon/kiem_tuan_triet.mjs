// Thử nhãn Tuần, Triệt ở mọi vị trí: 12 cặp cung kề nhau và 12 trường hợp chỉ một cung.
// Với mỗi vị trí: nhãn phải nằm trong khung lá số và không đè lên chữ nào trong ô.
//   node kiem_tuan_triet.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html> [khổ,...]   (đặt THEME=am để thử theme Ấm)
import path from "node:path";
import { pathToFileURL } from "node:url";
const [, , pw, file, ws = "390,1440"] = process.argv;
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
let loi = 0;
for (const w of ws.split(",").map(Number)) {
  const ctx = await b.newContext({ viewport: { width: w, height: w <= 760 ? 844 : 900 }, isMobile: w <= 760, hasTouch: w <= 760 });
  if (process.env.THEME) await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); } catch (e) {} }, process.env.THEME);
  const p = await ctx.newPage();
  await p.goto(pathToFileURL(path.resolve(file)).href + "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00");
  await p.evaluate(() => document.fonts.ready);
  if (w <= 760) await p.locator("#mt-laso").click(); // điện thoại: lá số nằm ở tab Lá số
  await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const { S, veLai } = window.__pa4, out = [];
    const goc = S.m.palaces.map((x) => [x.tuan, x.triet]);
    const thu = [];
    for (let k = 0; k < 12; k++) thu.push([k, (k + 1) % 12], [k]);
    for (const cap of thu) {
      S.m.palaces.forEach((x) => { x.tuan = false; x.triet = false; });
      cap.forEach((i) => (S.m.palaces[i].tuan = true));
      veLai();
      const g = document.querySelector("#ch .grid").getBoundingClientRect();
      const tags = [...document.querySelectorAll("#ch .tt-tag")];
      if (tags.length !== 1) { out.push(`${cap}: có ${tags.length} nhãn`); continue; }
      const t = tags[0].getBoundingClientRect();
      if (t.left < g.left - 0.5 || t.right > g.right + 0.5 || t.top < g.top - 0.5 || t.bottom > g.bottom + 0.5) out.push(`${cap}: nhãn ra ngoài khung`);
      const chu = [...document.querySelectorAll("#ch .cell .maj-n, #ch .cell .vcd, #ch .cell .hoa, #ch .cell .o-sao .s, #ch .cell .pf .tag, #ch .cell .pf .ma, #ch .cell .pf .mcc, #ch .cell .pf .rings span")].filter((e) => e.getClientRects().length && getComputedStyle(e).display !== "none");
      const de = chu.filter((e) => { const a = e.getBoundingClientRect(); return a.width && a.right > t.left + 0.5 && a.left < t.right - 0.5 && a.bottom > t.top + 0.5 && a.top < t.bottom - 0.5; });
      if (de.length) out.push(`${cap}: đè lên "${de.map((e) => e.textContent.trim()).join('", "')}"`);
    }
    S.m.palaces.forEach((x, i) => { [x.tuan, x.triet] = goc[i]; }); veLai();
    // Đường nối: chấm nằm đúng giữa cung, đủ 4 nét; 12 hướng nằm trong khung .frame và không đè lên lá số
    const { select } = window.__pa4, grid = document.querySelector("#ch .grid");
    for (let i = 0; i < 12; i++) {
      select(i);
      const svg = document.querySelector("#ch svg.lines"), sg = svg.getBoundingClientRect();
      const lines = svg.querySelectorAll(".ln:not(.nhihop):not(.giap)").length, dot = svg.querySelector(".dot.goc");
      const c = grid.querySelector(`.cell[data-i="${i}"]`).getBoundingClientRect();
      const dx = sg.left + +dot.getAttribute("cx") - (c.left + c.width / 2), dy = sg.top + +dot.getAttribute("cy") - (c.top + c.height / 2);
      if (lines !== 4 || Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) out.push(`đường nối cung ${i}: ${lines} nét, chấm lệch ${dx.toFixed(1)},${dy.toFixed(1)}`);
    }
    select(null);
    const F = document.querySelector("#fr").getBoundingClientRect(), G = grid.getBoundingClientRect();
    const dirs = [...document.querySelectorAll("#fr .dir")];
    if (dirs.length !== 12) out.push(`có ${dirs.length} hướng`);
    for (const e of dirs) { const a = e.getBoundingClientRect(); if (a.left < F.left - 0.5 || a.right > F.right + 0.5 || a.top < F.top - 0.5 || a.bottom > F.bottom + 0.5) out.push(`hướng "${e.textContent}" ra ngoài khung`); if (a.right > G.left + 0.5 && a.left < G.right - 0.5 && a.bottom > G.top + 0.5 && a.top < G.bottom - 0.5) out.push(`hướng "${e.textContent}" đè lên lá số`); }
    return out;
  });
  loi += r.length;
  console.log(`${w}px: Tuần/Triệt 24 vị trí, đường nối 12 cung, 12 hướng: ${r.length ? r.length + " lỗi\n  " + r.join("\n  ") : "đạt"}`);
  await ctx.close();
}
await b.close();
process.exit(loi ? 1 : 0);
