// Đo trang thử ô cung (7 lá số, có cung 12–14 sao) ở nhiều khổ màn:
//   chữ bị cắt, ô bị tràn, "+n" hay "…", chữ nhỏ hơn cỡ gốc 10,5 đơn vị, và bố cục bên trong có giữ nguyên ở mọi khổ không
//   (lá số chỉ thu phóng đều: sao chiếm cả hàng, vị trí hàng/cột của từng sao, chân ô hai tầng, ô thu chữ phải trùng khổ 2048).
//   node do_o_cung.mjs <playwright/index.mjs> <thu_o_cung.html> <thư mục ảnh> [theme] [khổ,...]
import path from "node:path";
import { pathToFileURL } from "node:url";
const [, , pw, file, out, theme = "sang", ws = "2048,1536,1440,1280,1024,768,390"] = process.argv;
const VP = { 390: 844, 768: 1024, 1024: 768, 1280: 800, 1440: 900, 1536: 864, 1920: 1080, 2048: 1100, 2560: 1440 };
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
let loi = 0, goc = null;
for (const w of ws.split(",").map(Number)) {
  const mob = w <= 760;
  const ctx = await b.newContext({ viewport: { width: w, height: VP[w] || 900 }, deviceScaleFactor: mob ? 3 : 1, isMobile: mob, hasTouch: mob });
  const p = await ctx.newPage();
  await p.goto(pathToFileURL(path.resolve(file)).href + "?theme=" + theme);
  await p.waitForSelector("body[data-xong]");
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const cat = [], tran = [], nho = [], dau = [];
    const u = (e) => parseFloat(getComputedStyle(e.closest(".frame")).getPropertyValue("--u")) || 1;
    // vòng sao chân ô (không cắt, overflow visible): kiểm chữ có đè lên cột can chi không
    for (const e of document.querySelectorAll(".cell .pf:not(.pf2) .rings span")) { const r = document.createRange(); r.selectNodeContents(e); const m = e.closest(".pf").querySelector(".meta"); if (r.getBoundingClientRect().right > m.getBoundingClientRect().left + 0.25) cat.push("đè: " + e.textContent.trim()); }
    for (const e of document.querySelectorAll(".cell .o-sao .s, .cell .maj, .cell .pf.pf2 .rings span, .cell .pf .meta, .cell .vcd")) if (e.scrollWidth > e.clientWidth + 0.5 || (!e.matches(".maj") && (() => { const r = document.createRange(); r.selectNodeContents(e); const cs = getComputedStyle(e); return r.getBoundingClientRect().width > e.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (e.matches(".o-sao .s") ? 0.5 : -0.25) * u(e); })())) cat.push(e.textContent.trim().slice(0, 30));
    for (const c of document.querySelectorAll(".cell")) if (c.scrollHeight > c.clientHeight + 1) tran.push(c.getAttribute("aria-label"));
    for (const e of document.querySelectorAll(".cell *")) {
      if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const fs = parseFloat(getComputedStyle(e).fontSize) / u(e); if (fs < 10.4) nho.push(`${fs.toFixed(1)}u ${e.textContent.trim().slice(0, 20)}`);
      if (/^\+\d+$|…/.test(e.textContent.trim())) dau.push(e.textContent.trim());
    }
    // chữ ký bố cục: không phụ thuộc cỡ
    const ky = [...document.querySelectorAll(".chart")].map((ch) => [...ch.querySelectorAll(".cell")].map((c) => [c.classList.contains("o-nho") ? "n" : "", c.querySelector(".pf.pf2") ? "2" : "", ...[...c.querySelectorAll(".o-sao .s")].map((s) => `${s.style.gridRow}/${s.style.gridColumn}${s.classList.contains("rong") ? "r" : ""}`)].join(",")).join("|"));
    const rong = document.querySelectorAll(".o-sao .s.rong").length, oNho = document.querySelectorAll(".cell.o-nho").length;
    const oRong = Math.round(document.querySelector(".cell").getBoundingClientRect().width * 10) / 10, uu = u(document.querySelector(".cell"));
    return { cat, tran, nho, dau, rong, oNho, oRong, uu, ky };
  });
  if (!goc) goc = r.ky;
  const lech = r.ky.filter((k, i) => k !== goc[i]).length;
  const bad = r.cat.length + r.tran.length + r.nho.length + r.dau.length + lech;
  loi += bad;
  console.log(`${w}px: u=${r.uu.toFixed(3)}, ô rộng ${r.oRong}px; cắt chữ ${r.cat.length}, ô tràn ${r.tran.length}, chữ nhỏ hơn cỡ gốc ${r.nho.length}, "+n"/"…" ${r.dau.length}; sao chiếm cả hàng ${r.rong}, ô thu chữ ${r.oNho}; lá số bố cục khác khổ đầu: ${lech}`);
  if (bad) console.log("  ", JSON.stringify({ cat: r.cat.slice(0, 8), tran: r.tran.slice(0, 5), nho: r.nho.slice(0, 5), dau: r.dau.slice(0, 5) }));
  await p.screenshot({ path: path.join(out, `thu_o_cung_${w}${theme === "sang" ? "" : "_" + theme}.png`), fullPage: !mob });
  await ctx.close();
}
await b.close();
console.log(loi ? `CÒN ${loi} lỗi` : "Tất cả đạt");
process.exit(loi ? 1 : 0);
