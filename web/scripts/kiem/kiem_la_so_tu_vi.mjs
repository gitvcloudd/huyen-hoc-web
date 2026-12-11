// Kiểm lá số Tử Vi 4×4 Vòng 2:
// 1. Ô cung (7 lá số khó × 5 khổ × 3 theme): không tràn chữ 0 "+n"/"…", mỗi ô là <button.cell> >= 44×44px.
// 2. Tuần/Triệt 6 cặp giáp ranh chuẩn Nam phái (4 ngang + 2 dọc) + đồng vị [Tuần][Triệt] (đúng 1 .tt-anchor, không đè chữ),
//    đường nối Tam hợp / Xung chiếu 12 cung.
import { THEMES, TU_VI, chromium, den, moTrang } from "./chung.mjs";

const [, , wsO = "2048,1440,1024,768,390", wsT = "2048,1440,1024,768,390"] = process.argv;
const KHO = [["2015-07-20", "12:30", "nu"], ["2021-04-01", "16:30", "nam"], ["1964-08-04", "11:30", "nu"], ["1967-03-20", "16:30", "nam"], ["1964-06-20", "10:30", "nam"], ["1946-01-06", "07:30", "nam"], ["1990-09-19", "20:00", "nam"]];
const urlKho = ([d, gio, g], k) => `/tu-vi#ma=kiemocung${"abcdefg"[k]}x&l=duong&d=${d}&g=${g}&gio=${gio}&nx=2026`;
const b = await chromium.launch();
let loi = 0;

console.log("== Ô cung");
for (const t of THEMES) {
  for (const w of wsO.split(",").map(Number)) {
    const tong = { cat: [], tran: [], cham: [], dau: [] };
    for (let k = 0; k < KHO.length; k++) {
      const { ctx, p } = await moTrang(b, w, t);
      await den(p, urlKho(KHO[k], k));
      await p.waitForSelector("#ch .cell");
      await p.waitForTimeout(200);
      const r = await p.evaluate(() => {
        const cat = [], tran = [], cham = [], dau = [];
        const ch = document.querySelector("#ch");
        const mob = innerWidth <= 767;
        for (const c of ch.querySelectorAll(".cell")) {
          const br = c.getBoundingClientRect();
          if (br.width < 44 || br.height < 44) cham.push(`${c.dataset.i}:${Math.round(br.width)}x${Math.round(br.height)}`);
          if (c.scrollHeight > c.clientHeight + 2) tran.push(c.getAttribute("aria-label"));
          if (!mob) {
            for (const e of c.querySelectorAll(".o-sao .s, .maj-n")) {
              if (e.scrollWidth > e.clientWidth + 1.5) cat.push(e.textContent.trim().slice(0, 24));
            }
          }
          for (const e of c.querySelectorAll("*")) {
            if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
            if (/^\+\d+$|…/.test(e.textContent.trim())) dau.push(e.textContent.trim());
          }
        }
        return { cat, tran, cham, dau };
      });
      for (const x of ["cat", "tran", "cham", "dau"]) tong[x].push(...r[x]);
      if (p._loi.length) { loi++; console.log(`  LỖI TRANG ${w} ${t} lá số ${k + 1}: ${p._loi.join(" | ")}`); }
      await ctx.close();
    }
    const n = tong.cat.length + tong.tran.length + tong.cham.length + tong.dau.length;
    loi += n;
    console.log(`${n ? "✗" : " "} ${t} ${w}px, 7 lá số: cắt chữ ${tong.cat.length}, ô tràn ${tong.tran.length}, vùng chạm <44 ${tong.cham.length}, "+n"/"…" ${tong.dau.length}${n ? " " + JSON.stringify(tong) : ""}`);
  }
}

console.log("\n== Tuần/Triệt 6 cặp giáp ranh & đồng vị, đường nối 12 cung (lá số mẫu)");
for (const t of THEMES) for (const w of wsT.split(",").map(Number)) {
  const { ctx, p } = await moTrang(b, w, t, { reducedMotion: "reduce" });
  await den(p, TU_VI);
  await p.waitForSelector("#ch .cell");
  const r = await p.evaluate(async () => {
    const H = window.__hhTuVi, out = [], m = H.m;
    const goc = m.palaces.map((x) => [x.tuan, x.triet]);
    // 6 cặp Nam phái + đồng vị
    const CAP_6 = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11]];
    for (const [a, b] of CAP_6) {
      for (const dongVi of [false, true]) {
        m.palaces.forEach((x) => { x.tuan = false; x.triet = false; });
        m.palaces[a].tuan = true;
        m.palaces[b].tuan = true;
        if (dongVi) { m.palaces[a].triet = true; m.palaces[b].triet = true; }
        window.__hhTuVi.veLai();
        const g = document.querySelector("#ch .grid").getBoundingClientRect();
        const anchors = [...document.querySelectorAll("#ch .tt-anchor")];
        if (anchors.length !== 1) { out.push(`${a}-${b} (dv=${dongVi}): có ${anchors.length} neo`); continue; }
        const tags = anchors[0].querySelectorAll(".tt-tag");
        if (tags.length !== (dongVi ? 2 : 1)) { out.push(`${a}-${b} (dv=${dongVi}): có ${tags.length} thẻ`); continue; }
        const tt = anchors[0].getBoundingClientRect();
        if (tt.left < g.left - 1 || tt.right > g.right + 1 || tt.top < g.top - 1 || tt.bottom > g.bottom + 1) out.push(`${a}-${b}: nhãn ra ngoài khung`);
        const chu = [...document.querySelectorAll("#ch .cell .maj-n, #ch .cell .vcd, #ch .cell .o-sao .s, #ch .cell .c-head .tag, #ch .cell .c-head .mcc, #ch .cell .pf .rings span, #ch .cell .pf .th-badge")].filter((e) => e.getClientRects().length);
        const de = chu.filter((e) => { const r2 = e.getBoundingClientRect(); return r2.width && r2.right > tt.left + 1 && r2.left < tt.right - 1 && r2.bottom > tt.top + 1 && r2.top < tt.bottom - 1; });
        if (de.length) out.push(`${a}-${b} (dv=${dongVi}): đè lên "${de.map((e) => e.textContent.trim()).join('", "')}"`);
      }
    }
    m.palaces.forEach((x, i) => { [x.tuan, x.triet] = goc[i]; });
    window.__hhTuVi.veLai();

    const grid = document.querySelector("#ch .grid");
    for (let i = 0; i < 12; i++) {
      window.__hhTuVi.select(i);
      await new Promise((r2) => requestAnimationFrame(() => requestAnimationFrame(r2)));
      const svg = document.querySelector("#ch svg.lines"), sg = svg.getBoundingClientRect(), dot = svg.querySelector(".dot.goc");
      const lines = svg.querySelectorAll(".ln:not(.nhihop):not(.giap)").length, c = grid.querySelector(`.cell[data-i="${i}"]`).getBoundingClientRect();
      if (!dot) { out.push(`đường nối cung ${i}: không có chấm`); continue; }
      const dx = sg.left + +dot.getAttribute("cx") - (c.left + c.width / 2), dy = sg.top + +dot.getAttribute("cy") - (c.top + c.height / 2);
      if (lines !== 4 || Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) out.push(`đường nối cung ${i}: ${lines} nét, chấm lệch ${dx.toFixed(1)},${dy.toFixed(1)}`);
    }
    window.__hhTuVi.select(null);
    return out;
  });
  loi += r.length;
  console.log(`${r.length ? "✗" : " "} ${t} ${w}px: ${r.length ? r.length + " lỗi\n    " + r.slice(0, 6).join("\n    ") : "đạt"}`);
  await ctx.close();
}

await b.close();
console.log(loi ? `\nCÒN ${loi} lỗi` : "\nTất cả đạt");
process.exit(loi ? 1 : 0);
