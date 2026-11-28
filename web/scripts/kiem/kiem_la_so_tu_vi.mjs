// Kiểm lá số Tử Vi trên bản Next.js (chuyển từ do_o_cung.mjs và kiem_tuan_triet.mjs của PA4).
//   node scripts/kiem/kiem_la_so_tu_vi.mjs [khổ ô cung,...] [khổ Tuần/Triệt,...]
// 1. Ô cung: 7 lá số khó (cung 12–14 sao), mỗi khổ × ba theme: không cắt chữ, không tràn ô, không "+n"/"…",
//    không chữ nào nhỏ hơn cỡ gốc 10,5 đơn vị, bố cục trong ô trùng nhau ở mọi khổ.
// 2. Tuần/Triệt 24 vị trí (trong khung, không đè chữ), đường nối 12 cung (chấm đúng giữa cung, đủ 4 nét), 12 hướng.
import { THEMES, TU_VI, chromium, den, moTrang } from "./chung.mjs";

const [, , wsO = "2048,1440,1024,768,390", wsT = "2048,1536,1440,1280,1024,768,390"] = process.argv;
// Lá số khó lấy từ lượt quét 1.500 lá số ngẫu nhiên (ngày sinh ngẫu nhiên, không phải người thật) và lá số mẫu.
const KHO = [["2015-07-20", "12:30", "nu"], ["2021-04-01", "16:30", "nam"], ["1964-08-04", "11:30", "nu"], ["1967-03-20", "16:30", "nam"], ["1964-06-20", "10:30", "nam"], ["1946-01-06", "07:30", "nam"], ["1990-09-19", "20:00", "nam"]];
const urlKho = ([d, gio, g], k) => `/ho-so/kiemocung${"abcdefg"[k]}x/tu-vi#l=duong&d=${d}&g=${g}&gio=${gio}&nx=2026`;
const b = await chromium.launch();
let loi = 0;
const vaoLaSo = async (p, mob) => { if (mob) { await p.locator("#mt-laso").click(); await p.waitForTimeout(400); } };

console.log("== Ô cung");
for (const t of THEMES) {
  const goc = {};
  for (const w of wsO.split(",").map(Number)) {
    let tong = { cat: [], tran: [], nho: [], dau: [], lech: 0 };
    for (let k = 0; k < KHO.length; k++) {
      const { ctx, p, mob } = await moTrang(b, w, t);
      await den(p, urlKho(KHO[k], k)); await vaoLaSo(p, mob); await p.waitForTimeout(200);
      const r = await p.evaluate(() => {
        const cat = [], tran = [], nho = [], dau = [];
        const u = (e) => parseFloat(getComputedStyle(e.closest(".frame")).getPropertyValue("--u")) || 1;
        const ch = document.querySelector("#ch");
        for (const e of ch.querySelectorAll(".cell .pf:not(.pf2) .rings span")) { const r = document.createRange(); r.selectNodeContents(e); const m = e.closest(".pf").querySelector(".meta"); if (r.getBoundingClientRect().right > m.getBoundingClientRect().left + 0.25) cat.push("đè: " + e.textContent.trim()); }
        for (const e of ch.querySelectorAll(".cell .o-sao .s, .cell .maj, .cell .pf.pf2 .rings span, .cell .pf .meta, .cell .vcd")) if (e.scrollWidth > e.clientWidth + 0.5 || (!e.matches(".maj") && (() => { const r = document.createRange(); r.selectNodeContents(e); const cs = getComputedStyle(e); return r.getBoundingClientRect().width > e.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (e.matches(".o-sao .s") ? 0.5 : -0.25) * u(e); })())) cat.push(e.textContent.trim().slice(0, 30));
        for (const c of ch.querySelectorAll(".cell")) if (c.scrollHeight > c.clientHeight + 1) tran.push(c.getAttribute("aria-label"));
        for (const e of ch.querySelectorAll(".cell *")) {
          if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const fs = parseFloat(getComputedStyle(e).fontSize) / u(e); if (fs < 10.4) nho.push(`${fs.toFixed(1)}u ${e.textContent.trim().slice(0, 20)}`);
          if (/^\+\d+$|…/.test(e.textContent.trim())) dau.push(e.textContent.trim());
        }
        const ky = [...ch.querySelectorAll(".cell")].map((c) => [c.classList.contains("o-nho") ? "n" : "", c.querySelector(".pf.pf2") ? "2" : "", ...[...c.querySelectorAll(".o-sao .s")].map((s) => `${s.style.gridRow}/${s.style.gridColumn}${s.classList.contains("rong") ? "r" : ""}`)].join(",")).join("|");
        return { cat, tran, nho, dau, ky };
      });
      if (!goc[k]) goc[k] = r.ky; else if (goc[k] !== r.ky) tong.lech++;
      for (const x of ["cat", "tran", "nho", "dau"]) tong[x].push(...r[x]);
      if (p._loi.length) { loi++; console.log(`  LỖI TRANG ${w} ${t} lá số ${k + 1}: ${p._loi.join(" | ")}`); }
      await ctx.close();
    }
    const n = tong.cat.length + tong.tran.length + tong.nho.length + tong.dau.length + tong.lech; loi += n;
    console.log(`${n ? "✗" : " "} ${t} ${w}px, 7 lá số: cắt chữ ${tong.cat.length}, ô tràn ${tong.tran.length}, chữ nhỏ hơn cỡ gốc ${tong.nho.length}, "+n"/"…" ${tong.dau.length}, bố cục khác khổ đầu ${tong.lech}${n ? " " + JSON.stringify({ cat: tong.cat.slice(0, 5), tran: tong.tran.slice(0, 3) }) : ""}`);
  }
}

console.log("\n== Tuần/Triệt, đường nối, hướng (lá số mẫu)");
for (const t of THEMES) for (const w of wsT.split(",").map(Number)) {
  const { ctx, p, mob } = await moTrang(b, w, t, { reducedMotion: "reduce" });
  await den(p, TU_VI); await vaoLaSo(p, mob);
  const r = await p.evaluate(async () => {
    const H = window.__hhTuVi, out = [], m = H.m;
    const goc = m.palaces.map((x) => [x.tuan, x.triet]);
    const thu = []; for (let k = 0; k < 12; k++) thu.push([k, (k + 1) % 12], [k]);
    for (const cap of thu) {
      m.palaces.forEach((x) => { x.tuan = false; x.triet = false; }); cap.forEach((i) => (m.palaces[i].tuan = true));
      window.__hhTuVi.veLai();
      const g = document.querySelector("#ch .grid").getBoundingClientRect(), tags = [...document.querySelectorAll("#ch .tt-tag")];
      if (tags.length !== 1) { out.push(`${cap}: có ${tags.length} nhãn`); continue; }
      const tt = tags[0].getBoundingClientRect();
      if (tt.left < g.left - 0.5 || tt.right > g.right + 0.5 || tt.top < g.top - 0.5 || tt.bottom > g.bottom + 0.5) out.push(`${cap}: nhãn ra ngoài khung`);
      const chu = [...document.querySelectorAll("#ch .cell .maj-n, #ch .cell .vcd, #ch .cell .hoa, #ch .cell .o-sao .s, #ch .cell .pf .tag, #ch .cell .pf .ma, #ch .cell .pf .mcc, #ch .cell .pf .rings span")].filter((e) => e.getClientRects().length);
      const de = chu.filter((e) => { const a = e.getBoundingClientRect(); return a.width && a.right > tt.left + 0.5 && a.left < tt.right - 0.5 && a.bottom > tt.top + 0.5 && a.top < tt.bottom - 0.5; });
      if (de.length) out.push(`${cap}: đè lên "${de.map((e) => e.textContent.trim()).join('", "')}"`);
    }
    m.palaces.forEach((x, i) => { [x.tuan, x.triet] = goc[i]; }); window.__hhTuVi.veLai();
    const grid = document.querySelector("#ch .grid");
    for (let i = 0; i < 12; i++) {
      window.__hhTuVi.select(i); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const svg = document.querySelector("#ch svg.lines"), sg = svg.getBoundingClientRect(), dot = svg.querySelector(".dot.goc");
      const lines = svg.querySelectorAll(".ln:not(.nhihop):not(.giap)").length, c = grid.querySelector(`.cell[data-i="${i}"]`).getBoundingClientRect();
      if (!dot) { out.push(`đường nối cung ${i}: không có chấm`); continue; }
      const dx = sg.left + +dot.getAttribute("cx") - (c.left + c.width / 2), dy = sg.top + +dot.getAttribute("cy") - (c.top + c.height / 2);
      if (lines !== 4 || Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) out.push(`đường nối cung ${i}: ${lines} nét, chấm lệch ${dx.toFixed(1)},${dy.toFixed(1)}`);
    }
    window.__hhTuVi.select(null);
    const F = document.querySelector("#fr").getBoundingClientRect(), G = grid.getBoundingClientRect(), dirs = [...document.querySelectorAll("#fr .dir")];
    if (dirs.length !== 12) out.push(`có ${dirs.length} hướng`);
    for (const e of dirs) { const a = e.getBoundingClientRect(); if (a.left < F.left - 0.5 || a.right > F.right + 0.5 || a.top < F.top - 0.5 || a.bottom > F.bottom + 0.5) out.push(`hướng "${e.textContent}" ra ngoài khung`); if (a.right > G.left + 0.5 && a.left < G.right - 0.5 && a.bottom > G.top + 0.5 && a.top < G.bottom - 0.5) out.push(`hướng "${e.textContent}" đè lên lá số`); }
    return out;
  });
  loi += r.length;
  console.log(`${r.length ? "✗" : " "} ${t} ${w}px: ${r.length ? r.length + " lỗi\n    " + r.slice(0, 6).join("\n    ") : "đạt"}`);
  await ctx.close();
}
await b.close();
console.log(loi ? `\nCÒN ${loi} lỗi` : "\nTất cả đạt");
process.exit(loi ? 1 : 0);
