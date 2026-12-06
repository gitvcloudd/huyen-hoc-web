// Kiểm tương tác trang Tử Vi trên bản Next.js (chuyển từ kiem_tuong_tac.mjs và kiem_vong3.mjs của PA4),
// cùng trang chủ, trang nhập, theme, "Lá số đã lập".
//   node scripts/kiem/kiem_tuong_tac_tu_vi.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { TU_VI, chromium, den, moTrang } from "./chung.mjs";

const b = await chromium.launch();
let truot = 0, dat = 0;
const ok = (dk, ten, chi = "") => { console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}${chi ? " " + chi : ""}`); if (dk) dat++; else truot++; };
const tt = (p) => p.evaluate(() => ({ co: document.querySelector("#ch").dataset.co || "", goc: document.querySelector('#ch .cell[data-rel="goc"]')?.dataset.i ?? null, ln: document.querySelectorAll("#ch svg.lines .ln:not(.nhihop):not(.giap)").length, tab: document.querySelector('.tabs [aria-selected="true"]')?.dataset.tab ?? null }));

console.log("== Máy tính 1536");
{
  const { ctx, p } = await moTrang(b, 1536, "sang", { acceptDownloads: true });
  await den(p, TU_VI);
  const tvUi = await p.evaluate(() => {
    const tl = [...document.querySelectorAll("#tl button")].map((b) => b.textContent);
    const tabsEl = document.querySelector(".tabs");
    const rheadEl = document.querySelector(".rhead");
    const soTab = tabsEl ? tabsEl.querySelectorAll('[role="tab"]').length : 0;
    const tabBg = tabsEl ? getComputedStyle(tabsEl).backgroundColor : "";
    const lechPhai = tabsEl && rheadEl ? Math.abs(tabsEl.getBoundingClientRect().right - rheadEl.getBoundingClientRect().right) : 999;
    const cen = document.querySelector(".center")?.textContent || "";
    return { tl, soTab, tabBg, lechPhai, cen };
  });
  ok(tvUi.tl.length === 4 && tvUi.soTab === 13 && tvUi.tabBg !== "rgba(0, 0, 0, 0)" && tvUi.tabBg !== "transparent" && tvUi.lechPhai <= 2 && tvUi.cen.includes("Lộ Bàng Thổ") && /thuận lý|nghịch lý/i.test(tvUi.cen), "giao diện Tử Vi chuẩn Ouranic: 4 tầng thời gian, hộp tab 13 mục nền xám rộng 100% khớp mép phải, Thiên Bàn đủ nạp âm", JSON.stringify({ ...tvUi, cen: tvUi.cen.slice(0, 80) }));
  await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(250);
  let s = await tt(p); ok(s.co === "1" && s.goc === "11" && s.ln === 4 && s.tab === "tong", "bấm cung Mệnh thì chọn Mệnh, vẽ đường, thẻ Tổng quan", JSON.stringify(s));
  await p.locator('[data-tab="nghiep"]').click(); await p.waitForTimeout(150);
  s = await tt(p); ok(s.goc === "11" && s.ln === 4 && s.tab === "nghiep", "bấm thẻ Sự nghiệp chỉ đổi phần luận, lá số giữ nguyên");
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(250);
  s = await tt(p); const mo = await p.evaluate(() => document.querySelector("details.fold").open);
  ok(s.goc === "3" && s.tab === "nghiep" && mo, "bấm cung Quan Lộc thì thẻ nhảy sang Sự nghiệp, mở sẵn Tam phương tứ chính");
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(200);
  s = await tt(p); ok(s.co === "" && s.ln === 0, "bấm lại cung đang chọn thì bỏ chọn");
  await p.locator("#ch .cell.is-life").click(); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  s = await tt(p); ok(s.co === "", "Esc bỏ chọn cung");
  const thu = []; await p.locator('#ch .cell[data-i="0"]').focus(); for (let k = 0; k < 12; k++) { thu.push(await p.evaluate(() => document.activeElement.dataset.i)); await p.keyboard.press("Tab"); }
  ok(new Set(thu).size === 12, "Tab đi qua đủ 12 ô cung", thu.join(","));
  await p.locator('#ch .cell[data-i="11"]').focus();
  const vien = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  ok(vien !== "none", "ô đang có tiêu điểm có viền nhìn thấy", vien);
  await p.keyboard.press("Enter"); await p.waitForTimeout(150); s = await tt(p); ok(s.goc === "11", "Enter chọn ô đang có tiêu điểm");
  await p.keyboard.press("Escape"); await p.waitForTimeout(100); s = await tt(p); ok(s.co === "", "Esc (tiêu điểm trong lá số) bỏ chọn");
  // ⤢ mở rộng, Esc gỡ từng lớp
  await p.locator("#moB").click(); await p.waitForTimeout(150);
  let r = await p.evaluate(() => ({ an: getComputedStyle(document.querySelector(".lcol")).display, rc: document.querySelector("#rc").getBoundingClientRect().width }));
  ok(r.an === "none" && r.rc > 1500, "⤢ mở rộng: lá số ẩn, phần luận rộng hết", JSON.stringify(r));
  await p.locator("#moB").click(); await p.waitForTimeout(150);
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".lcol")).display !== "none"), "⤢ bấm lại thì thu về");
  await p.locator("#ch .cell.is-life").click(); await p.locator("#moB").click(); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  const l1 = await p.evaluate(() => getComputedStyle(document.querySelector(".lcol")).display !== "none" && document.querySelector("#ch").dataset.co === "1");
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(l1 && (await tt(p)).co === "", "Esc gỡ từng lớp: mở rộng trước, cung đang chọn sau");
  // ⤓ tải về
  await p.locator("#taiB").click(); await p.waitForTimeout(150);
  r = await p.evaluate(() => ({ hien: !document.querySelector(".tai-m").hidden, fo: document.activeElement.dataset.tai }));
  ok(r.hien && r.fo === "png", "⤓ mở menu, tiêu điểm vào mục đầu");
  await p.keyboard.press("Escape"); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.querySelector(".tai-m").hidden && document.activeElement.id === "taiB"), "⤓ Esc đóng menu, tiêu điểm về nút");
  await p.locator("#taiB").click();
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.locator('[data-tai="png"]').click()]);
  const fp = path.join(os.tmpdir(), "hh_la_so.png"); await dl.saveAs(fp);
  const sz = await p.evaluate(async (src) => { const im = new Image(); im.src = src; await im.decode(); return [im.naturalWidth, im.naturalHeight]; }, "data:image/png;base64," + fs.readFileSync(fp).toString("base64"));
  ok(sz[0] === 1662 && dl.suggestedFilename() === "la-so-19-09-1990.png", "⤓ ảnh lá số PNG rộng 1662 (2 × 831)", `${sz.join("×")} ${dl.suggestedFilename()}`);
  await p.evaluate(() => { window.print = () => { window.__daIn = 1; }; });
  await p.locator("#taiB").click(); await p.locator('[data-tai="in"]').click(); await p.waitForTimeout(800);
  r = await p.evaluate(() => ({ goi: window.__daIn, ls: !!document.querySelector("#in .in-ls .chart .cell"), luan: !!document.querySelector("#in .in-luan .blk"), mo: [...document.querySelectorAll("#in details.fold")].every((d) => d.open) }));
  ok(r.goi && r.ls && r.luan && r.mo, "⤓ in bài luận: trang in có lá số và bài luận, mục gập mở hết", JSON.stringify(r));
  // Hỏi AI
  await p.locator(".big button").nth(1).click(); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector(".tabs")), "mở Hỏi AI thì ẩn hàng thẻ chủ đề");
  await p.locator("#aiI").fill("Năm nay đi xa có tốt không?"); await p.locator(".ai-o button").click(); await p.waitForTimeout(200);
  ok((await p.locator(".msg").count()) === 2, "gửi tin thì hiện câu hỏi và câu trả lời mẫu");
  await p.reload({ waitUntil: "networkidle" }); await p.locator(".big button").nth(1).click(); await p.waitForTimeout(200);
  ok((await p.locator(".ai-h li").count()) === 1, "tải lại trang, lịch sử còn 1 cuộc trò chuyện");
  // theme
  await p.locator(".top .thm-b").click(); await p.locator('[data-thm="am"]').click(); await p.waitForTimeout(150);
  r = await p.evaluate(() => ({ html: document.documentElement.dataset.theme, k: localStorage.getItem("hh-theme") }));
  ok(r.html === "am" && r.k === "am", "chọn theme Ấm: trang đổi và lưu trong trình duyệt");
  await p.locator(".top .thm-b").click(); await p.keyboard.press("Escape"); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.querySelector(".top .thm-m").hidden), "Esc đóng menu theme");
  // công tắc môn, Lá số đã lập
  ok((await p.locator('.mon-sw a[aria-current="page"]').textContent()) === "Tử Vi", "công tắc môn: đang ở Tử Vi");
  await p.locator(".top .dl-b").click(); await p.waitForTimeout(150);
  ok((await p.locator(".dl-m li").count()) >= 1, "Lá số đã lập có hồ sơ vừa mở");
  ok(!p._loi.length, "không có lỗi trang", p._loi.join(" | "));
  await ctx.close();
}

console.log("\n== Trang chủ và trang nhập (máy tính 1440)");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await den(p, "/");
  await p.mouse.move(720, 450); await p.mouse.wheel(0, 300); await p.waitForTimeout(1200);
  ok((await p.locator('.h-nav [aria-current="true"]').textContent()) === "Bát Tự", "cuộn một nấc thì sang mục 2 (Bát Tự)");
  await p.locator(".h-nav button").first().click(); await p.waitForTimeout(800);
  ok((await p.locator(".h-right em").textContent()) === "01", "bấm menu Lá số Tử Vi thì cuộn về mục 1");
  ok((await p.locator(".h-card.is-off").count()) === 2, "Xem hợp, Thư viện ghi Sắp có, không bấm được");
  const op = await p.evaluate(() => getComputedStyle(document.querySelector(".h-card .h-txt")).opacity);
  ok(op === "1", "tranh trang chủ hiện sẵn mô tả không cần di chuột", op);
  await p.locator(".h-sec .h-card").nth(1).click(); await p.waitForURL(/lap-la-so\?mon=bat-tu/); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.querySelector('.mon-chon [aria-pressed="true"]').textContent === "Bát Tự"), "bấm tranh Bát Tự thì sang trang nhập, chọn sẵn Bát Tự");
  await p.selectOption('[aria-label="Giờ sinh"]', "20");
  const gio = await p.evaluate(() => ({ t: document.querySelector(".gio-r").textContent, b: [...document.querySelectorAll(".gio-r b")].map((x) => x.textContent).join() }));
  ok(gio.t === "20:00 thuộc giờ Tuất (19:00–20:59)" && gio.b === "giờ Tuất", "dòng giờ một dòng, một điểm nhấn", gio.t);
  await p.selectOption('[aria-label="Năm sinh"]', "1990"); await p.selectOption('[aria-label="Tháng sinh"]', "9"); await p.selectOption('[aria-label="Ngày sinh"]', "19");
  await p.locator('.sx button', { hasText: "Nam" }).click();
  await p.locator(".mon-chon button").first().click(); await p.locator(".go").click(); await p.waitForURL(/\/ho-so\/[a-z2-9]{12}\/tu-vi#/); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !!document.querySelector("#ch .cell")), "lập lá số thì mở trang Tử Vi với mã hồ sơ khó đoán");
  await den(p, "/lap-la-so");
  await p.locator(".fc-co button").click(); await p.waitForTimeout(150);
  ok((await p.locator(".fc-ds li").count()) >= 1, "Dùng hồ sơ đã có: hiện danh sách đã lập");
  ok(!p._loi.length, "không có lỗi trang", p._loi.join(" | "));
  await ctx.close();
}

console.log("\n== Điện thoại 390 × 844, dpr 3");
{
  const { ctx, p } = await moTrang(b, 390, "sang");
  await den(p, "/");
  const hm = await p.evaluate(() => ({ cards: document.querySelectorAll(".hm-card").length, w: Math.round(document.querySelector(".hm-card").getBoundingClientRect().width), snap: getComputedStyle(document.documentElement).scrollSnapType }));
  ok(hm.cards === 4 && hm.w >= 350 && hm.snap.startsWith("y") && !hm.snap.includes("mandatory"), "trang chủ: 4 tranh xếp dọc, cuộn dừng nhẹ", JSON.stringify(hm));
  await p.locator("#menuB").click(); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector("#menuS").hidden), "nút menu mở tấm danh sách mục");
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelector("#menuS").hidden && document.activeElement.id === "menuB"), "Esc đóng tấm menu, tiêu điểm về nút");
  await den(p, TU_VI);
  const t0 = await p.evaluate(() => ({ sel: document.querySelector('[data-mt][aria-selected="true"]').textContent, lcol: getComputedStyle(document.querySelector(".lcol")).display, modes: !!document.querySelector("button[data-mode]") }));
  ok(t0.sel === "Luận giải" && t0.lcol === "none" && !t0.modes, "ba tab, mặc định Luận giải; không còn nút chế độ xem");
  await p.locator("#mt-laso").click(); await p.waitForTimeout(300);
  const fr = await p.evaluate(() => ({ w: document.querySelector("#fr").getBoundingClientRect().width, sao: document.querySelectorAll("#ch .o-sao .s").length }));
  ok(fr.w >= 360 && fr.sao >= 50, "tab Lá số: lá số rộng hết bề ngang, đủ sao", JSON.stringify(fr));
  await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(450);
  const sh = await p.evaluate(() => { const s = document.querySelector("#sheet"); return { mo: s.classList.contains("is-open"), fs: getComputedStyle(s.querySelector(".maj-n")).fontSize, mo2: s.querySelector(".sh-mo")?.textContent || "" }; });
  ok(sh.mo && sh.fs === "17px" && sh.mo2.startsWith("Cung Mệnh nói về"), "chạm Mệnh: tấm chi tiết ở cỡ chữ thật, có câu mô tả cung", sh.fs);
  await p.keyboard.press("Escape"); await p.waitForTimeout(350);
  ok(await p.evaluate(() => !document.querySelector("#sheet").classList.contains("is-open")), "Esc đóng tấm chi tiết");
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(400); await p.locator("#mcGo").click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('[data-mt][aria-selected="true"]').textContent === "Luận giải" && document.querySelector('.tabs [aria-selected="true"]').textContent === "Sự nghiệp"), "Đọc luận cung này: sang tab Luận giải, chủ đề Sự nghiệp");
  await p.locator("#mt-laso").click(); await p.locator("#zoomB").click(); await p.waitForTimeout(300);
  const z1 = await p.evaluate(() => document.querySelector("#chz").getBoundingClientRect().width);
  await p.evaluate(() => window.__hhZoom(2.5)); await p.waitForTimeout(300);
  const z2 = await p.evaluate(() => ({ w: document.querySelector("#chz").getBoundingClientRect().width, tf: getComputedStyle(document.querySelector("#chz")).transform }));
  ok(Math.abs(z2.w / z1 - 2.5) < 0.03 && z2.tf === "none", "phóng to: lá số dựng lại rộng gấp 2,5, không dùng transform", (z2.w / z1).toFixed(2));
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector("#zoom")), "Esc đóng lá số phóng to");
  ok(!p._loi.length, "không có lỗi trang", p._loi.join(" | "));
  await ctx.close();
}
await b.close();
console.log(`\n${dat} đạt, ${truot} trượt`);
process.exit(truot ? 1 : 0);
