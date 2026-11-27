// Kiểm các chức năng thêm ở vòng 3 của PA4: dòng giờ, ⤢ mở rộng, ⤓ tải ảnh và in, Esc gỡ từng lớp.
//   node kiem_vong3.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html> [thư mục ảnh]
// Thoát mã 1 nếu có ca trượt.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , pw, file, out] = process.argv;
const URL0 = pathToFileURL(path.resolve(file)).href;
const MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
let truot = 0;
const ok = (dk, ten) => { console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}`); if (!dk) truot++; };

for (const t of ["sang", "am", "toi"]) {
  console.log(`\n== ${t}`);
  const ctx = await b.newContext({ viewport: { width: 1536, height: 864 }, acceptDownloads: true });
  await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); } catch (e) {} }, t);
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));

  // Dòng giờ
  await p.goto(URL0 + "#/lap"); await p.evaluate(() => document.fonts.ready);
  const gio = await p.evaluate(() => { const e = document.querySelector("#gioR"); return { t: e.textContent, b: [...e.querySelectorAll("b")].map((x) => x.textContent), fonts: new Set([...e.querySelectorAll("*"), e].map((x) => getComputedStyle(x).fontFamily)).size, seal: !!document.querySelector(".seal-r,#sealC") }; });
  ok(gio.t === "20:00 thuộc giờ Tuất (19:00–20:59)" && gio.b.join() === "giờ Tuất" && gio.fonts === 1 && !gio.seal, `dòng giờ một dòng, một phông, một điểm nhấn: "${gio.t}"`);
  await p.locator('input[name="kbg"]').check();
  ok((await p.locator("#gioR").textContent()) === "Lập theo giờ Tý (23:00–00:59)", "không biết giờ sinh: lập theo giờ Tý");

  // ⤢ mở rộng
  await p.goto(URL0 + MAU); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.locator("#moB").click();
  const mo = await p.evaluate(() => ({ an: getComputedStyle(document.querySelector(".lcol")).display, rc: document.querySelector("#rc").getBoundingClientRect().width, vw: innerWidth, nhan: document.querySelector("#moB").getAttribute("aria-pressed") }));
  ok(mo.an === "none" && mo.rc > mo.vw - 20 && mo.nhan === "true", `⤢ mở rộng: lá số ẩn, phần luận rộng ${Math.round(mo.rc)}/${mo.vw}`);
  if (out && t === "am") await p.screenshot({ path: path.join(out, `pa4v3_1536_${t}_morong.png`) });
  await p.locator("#moB").click();
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".lcol")).display !== "none"), "⤢ bấm lại thì thu về");
  await p.locator("#moB").click(); await p.keyboard.press("Escape");
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".lcol")).display !== "none"), "⤢ nhấn Esc thì thu về");

  // Esc gỡ từng lớp: đang chọn cung và đang mở rộng → Esc lần 1 thu về, lần 2 bỏ chọn
  await p.locator("#ch .cell.is-life").click(); await p.locator("#moB").click(); await p.keyboard.press("Escape");
  const l1 = await p.evaluate(() => ({ mo: window.__pa4.S.mo, sel: window.__pa4.S.sel }));
  await p.keyboard.press("Escape");
  const l2 = await p.evaluate(() => ({ sel: window.__pa4.S.sel }));
  ok(l1.mo === false && l1.sel != null && l2.sel == null, "Esc gỡ từng lớp: mở rộng trước, cung đang chọn sau");

  // ⤓ menu tải
  await p.locator("#taiB").click();
  const menu = await p.evaluate(() => ({ hien: !document.querySelector(".tai-m").hidden, muc: [...document.querySelectorAll("[data-tai]")].map((x) => x.textContent), fo: document.activeElement.dataset.tai }));
  ok(menu.hien && menu.muc.join("|") === "Ảnh lá số (PNG)|Bài luận (in hoặc lưu PDF)" && menu.fo === "png", "⤓ mở menu hai mục, tiêu điểm vào mục đầu");
  await p.keyboard.press("Escape");
  ok(await p.evaluate(() => document.querySelector(".tai-m").hidden && document.activeElement.id === "taiB"), "⤓ Esc đóng menu, tiêu điểm về nút");
  await p.locator("#taiB").click();
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.locator('[data-tai="png"]').click()]);
  const fp = path.join(out || ".", `pa4v3_xuat_${t}.png`); await dl.saveAs(fp);
  const sz = await p.evaluate(async (src) => { const im = new Image(); im.src = src; await im.decode(); return [im.naturalWidth, im.naturalHeight]; }, "data:image/png;base64," + fs.readFileSync(fp).toString("base64"));
  ok(dl.suggestedFilename() === "la-so-19-09-1990.png" && sz[0] === 1662, `⤓ ảnh lá số PNG ${sz.join("×")} (cần rộng 1662 = 2 × 831), tên ${dl.suggestedFilename()}`);

  // In: dựng trang in rồi chụp ở chế độ in
  await p.evaluate(() => { window.print = () => { window.__daIn = 1; }; });
  await p.locator("#taiB").click(); await p.locator('[data-tai="in"]').click(); await p.waitForTimeout(600);
  const inn = await p.evaluate(() => ({ goi: window.__daIn, ls: !!document.querySelector("#in .in-ls .chart .cell"), luan: !!document.querySelector("#in .in-luan .blk"), mo: [...document.querySelectorAll("#in details.fold")].every((d) => d.open) }));
  ok(inn.goi && inn.ls && inn.luan && inn.mo, "⤓ in bài luận: gọi print, trang in có lá số ở đầu và bài luận, mục gập mở hết");
  if (out) { await p.emulateMedia({ media: "print" }); await p.setViewportSize({ width: 760, height: 1100 }); await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `pa4v3_in_${t}.png`), fullPage: true }); await p.emulateMedia({ media: "screen" }); }
  ok(!errs.length, `không lỗi trang${errs.length ? ": " + errs.join(" | ") : ""}`);
  await ctx.close();
}
// Điện thoại (390 × 844, dpr 3)
{
  console.log("\n== điện thoại");
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(URL0 + "#/"); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const hm = await p.evaluate(() => ({ cards: document.querySelectorAll(".hm-card").length, chip: !!document.querySelector(".h-nav"), w: Math.round(document.querySelector(".hm-card").getBoundingClientRect().width), snap: getComputedStyle(document.documentElement).scrollSnapType }));
  ok(hm.cards === 4 && !hm.chip && hm.w >= 350 && hm.snap.startsWith("y") && !hm.snap.includes("mandatory"), `trang chủ: 4 tranh rộng ${hm.w}px xếp dọc, không còn hàng chip, cuộn dừng nhẹ (${hm.snap})`);
  await p.locator("#menuB").click();
  ok(await p.evaluate(() => !document.querySelector("#menuS").hidden && document.querySelector("#menuB").getAttribute("aria-expanded") === "true"), "nút menu mở tấm danh sách mục");
  await p.keyboard.press("Escape");
  ok(await p.evaluate(() => document.querySelector("#menuS").hidden && document.activeElement.id === "menuB"), "Esc đóng tấm menu, tiêu điểm về nút");
  await p.goto(URL0 + MAU); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const t0 = await p.evaluate(() => ({ sel: document.querySelector('[data-mt][aria-selected="true"]').textContent, lcol: getComputedStyle(document.querySelector(".lcol")).display, modes: !!document.querySelector("#modes,button[data-mode]") }));
  ok(t0.sel === "Luận giải" && t0.lcol === "none" && !t0.modes, `ba tab, mặc định mở "${t0.sel}"; không còn nút Chính tinh / Tam hợp / Vận hạn`);
  await p.locator("#mt-laso").click(); await p.waitForTimeout(300);
  const fr = await p.evaluate(() => ({ w: document.querySelector("#fr").getBoundingClientRect().width, vw: innerWidth, sao: document.querySelectorAll("#ch .o-sao .s").length, an: [...document.querySelectorAll("#ch .o-sao .s")].filter((s) => !s.getClientRects().length).length }));
  ok(fr.w >= fr.vw - 30 && fr.sao >= 50 && fr.an === 0, `tab Lá số: lá số rộng ${Math.round(fr.w)}/${fr.vw}px, hiện đủ ${fr.sao} sao, không giấu sao nào`);
  await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(450);
  const sh = await p.evaluate(() => { const s = document.querySelector("#sheet"); return { mo: s.classList.contains("is-open"), u: getComputedStyle(s.querySelector(".frame")).getPropertyValue("--u"), fs: getComputedStyle(s.querySelector(".maj-n")).fontSize, nut: s.querySelector(".mc-go").textContent, ln: document.querySelectorAll("#ch svg.lines .ln:not(.nhihop):not(.giap)").length }; });
  ok(sh.mo && sh.u.trim() === "1px" && sh.nut === "Đọc luận cung này" && sh.ln === 4, `chạm Mệnh: hiện đường nối (${sh.ln} nét) và tấm chi tiết ở cỡ chữ thật (chính tinh ${sh.fs})`);
  await p.keyboard.press("Escape"); await p.waitForTimeout(350);
  ok(await p.evaluate(() => !document.querySelector("#sheet").classList.contains("is-open") && window.__pa4.S.sel == null), "Esc đóng tấm chi tiết và bỏ chọn");
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(400); await p.locator("#mcGo").click(); await p.waitForTimeout(300);
  const dl = await p.evaluate(() => ({ mt: window.__pa4.S.mtab, tab: document.querySelector('.tabs [aria-selected="true"]').textContent, rc: getComputedStyle(document.querySelector(".rcol")).display }));
  ok(dl.mt === "luan" && dl.rc !== "none", `"Đọc luận cung này" chuyển sang tab Luận giải, chủ đề "${dl.tab}"`);
  await p.locator("#mt-laso").click(); await p.locator("#zoomB").click(); await p.waitForTimeout(300);
  const z1 = await p.evaluate(() => document.querySelector("#chz").getBoundingClientRect().width);
  await p.evaluate(() => window.__pa4.zoomK(2.5)); await p.waitForTimeout(300);
  const z2 = await p.evaluate(() => ({ w: document.querySelector("#chz").getBoundingClientRect().width, fs: getComputedStyle(document.querySelector("#chz .maj-n")).fontSize, tf: getComputedStyle(document.querySelector("#chz")).transform }));
  ok(Math.abs(z2.w / z1 - 2.5) < 0.02 && z2.tf === "none", `phóng to: lá số dựng lại rộng gấp ${(z2.w / z1).toFixed(2)} (chính tinh ${z2.fs}), không dùng transform`);
  await p.keyboard.press("Escape");
  ok(await p.evaluate(() => !document.querySelector("#zoom")), "Esc đóng lá số phóng to");
  ok(!errs.length, `không lỗi trang${errs.length ? ": " + errs.join(" | ") : ""}`);
  await ctx.close();
}
await b.close();
console.log(truot ? `\nCÒN ${truot} ca trượt` : "\nTất cả đạt");
process.exit(truot ? 1 : 0);
