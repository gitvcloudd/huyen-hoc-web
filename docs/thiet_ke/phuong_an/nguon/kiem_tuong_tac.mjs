// Kiểm tương tác PA4: một chiều cung → thẻ, bàn phím, Esc, Hỏi AI lưu lịch sử, trang chủ cuộn, menu theme.
//   node kiem_tuong_tac.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html>
import path from "node:path";
import { pathToFileURL } from "node:url";
const [, , pw, file] = process.argv;
const URL0 = pathToFileURL(path.resolve(file)).href;
const MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on("pageerror", (e) => errs.push(e.message));
let ok = 0, sai = 0;
const kq = (ten, dung, chiTiet = "") => { dung ? ok++ : sai++; console.log(`${dung ? "  đạt" : "✗ SAI"}  ${ten}${chiTiet ? ` (${chiTiet})` : ""}`); };
const trangThai = () => p.evaluate(() => ({ co: document.querySelector("#ch").dataset.co, goc: document.querySelector('#ch .cell[data-rel="goc"]')?.dataset.i ?? null, ln: document.querySelectorAll("#ch svg.lines .ln").length, tab: document.querySelector('#rc [aria-selected="true"]')?.dataset.tab ?? null }));

await p.goto(URL0 + MAU); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
const life = await p.evaluate(() => document.querySelector("#ch .cell.is-life").dataset.i);

// 1. Bấm cung Mệnh
await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(250);
let s1 = await trangThai();
kq("bấm cung Mệnh thì chọn Mệnh, vẽ đường, thẻ Tổng quan", s1.co === "1" && s1.goc === life && s1.ln > 0 && s1.tab === "tong", JSON.stringify(s1));
// 2. Bấm thẻ Sự nghiệp: lá số giữ nguyên
await p.locator('#rc [data-tab="nghiep"]').click(); await p.waitForTimeout(250);
let s2 = await trangThai();
kq("bấm thẻ Sự nghiệp chỉ đổi phần luận, lá số giữ nguyên", s2.co === s1.co && s2.goc === s1.goc && s2.ln === s1.ln && s2.tab === "nghiep", JSON.stringify(s2));
// 3. Bấm cung Quan Lộc: thẻ nhảy sang Sự nghiệp
const ql = await p.evaluate(() => [...document.querySelectorAll("#ch .cell")].find((c) => c.getAttribute("aria-label").startsWith("Cung Quan Lộc")).dataset.i);
await p.locator(`#ch .cell[data-i="${ql}"]`).click(); await p.waitForTimeout(250);
let s3 = await trangThai();
const foldOpen = await p.evaluate(() => document.querySelector("details.fold").open);
kq("bấm cung Quan Lộc thì thẻ nhảy sang Sự nghiệp, mở sẵn Tam phương tứ chính", s3.goc === ql && s3.tab === "nghiep" && foldOpen, JSON.stringify(s3));
// 4. Bấm lại cung đang chọn thì bỏ chọn
await p.locator(`#ch .cell[data-i="${ql}"]`).click(); await p.waitForTimeout(250);
let s4 = await trangThai();
kq("bấm lại cung đang chọn thì bỏ chọn", s4.co === "" && s4.ln === 0, JSON.stringify(s4));
// 5. Esc bỏ chọn (tiêu điểm ngoài lá số)
await p.locator("#ch .cell.is-life").click(); await p.locator(".rcol h1").click(); await p.keyboard.press("Escape"); await p.waitForTimeout(250);
let s5 = await trangThai();
kq("Esc bỏ chọn cung", s5.co === "" && s5.ln === 0, JSON.stringify(s5));
// 6. Bàn phím: Tab đi qua 12 ô, Enter chọn, Esc bỏ chọn
await p.locator("#ch .cell").first().focus();
const di = [await p.evaluate(() => document.activeElement.dataset.i)];
for (let k = 0; k < 11; k++) { await p.keyboard.press("Tab"); di.push(await p.evaluate(() => document.activeElement.dataset.i ?? "ngoài")); }
kq("Tab đi qua đủ 12 ô cung", new Set(di).size === 12 && !di.includes("ngoài"), di.join(","));
const vien = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
kq("ô đang có tiêu điểm có viền nhìn thấy", vien !== "none", vien);
await p.keyboard.press("Enter"); await p.waitForTimeout(250);
let s6 = await trangThai();
kq("Enter chọn ô đang có tiêu điểm", s6.co === "1" && s6.goc === di[11], JSON.stringify(s6));
await p.keyboard.press("Escape"); await p.waitForTimeout(250);
kq("Esc (tiêu điểm trong lá số) bỏ chọn", (await trangThai()).co === "");
// 7. Hỏi AI: gửi, tải lại, lịch sử còn
await p.locator('[data-panel="ai"]').click();
kq("mở Hỏi AI thì ẩn hàng thẻ chủ đề", (await p.locator("#rc .tabs").count()) === 0);
await p.locator("#aiI").fill("Năm nay đi xa có tốt không?"); await p.locator("#aiF button").click(); await p.waitForTimeout(200);
const tin = await p.locator(".msg").allTextContents();
kq("gửi tin thì hiện câu hỏi và câu trả lời giả", tin.length === 2 && tin[1].startsWith("Phần trò chuyện chưa nối"), tin.join(" | "));
await p.reload(); await p.evaluate(() => document.fonts.ready); await p.locator('[data-panel="ai"]').click();
kq("tải lại trang, lịch sử còn 1 cuộc trò chuyện", (await p.locator(".ai-h li").count()) === 1);
// 8. Menu theme: chọn Ấm, lưu khóa riêng, không đụng khóa của PA1–PA3
await p.evaluate(() => localStorage.setItem("tv-theme", "toi"));
await p.locator("[data-thm-b]").first().click(); await p.locator('[data-thm="am"]').first().click(); await p.waitForTimeout(200);
const th = await p.evaluate(() => ({ html: document.documentElement.dataset.theme, k4: localStorage.getItem("tv-theme-pa4"), k: localStorage.getItem("tv-theme") }));
kq("chọn theme Ấm: trang đổi, lưu tv-theme-pa4, giữ nguyên tv-theme của PA1–PA3", th.html === "am" && th.k4 === "am" && th.k === "toi", JSON.stringify(th));
await p.locator("[data-thm-b]").first().click(); await p.keyboard.press("Escape");
kq("Esc đóng menu theme", await p.locator(".thm-m").first().isHidden());
// 9. Trang chủ: cuộn một nấc sang mục 2, bấm menu về mục 1
await p.goto(URL0 + "#/"); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
await p.mouse.move(720, 450); await p.mouse.wheel(0, 300); await p.waitForTimeout(1200);
const h1 = await p.evaluate(() => ({ n: document.querySelector("#hN").textContent, cur: document.querySelector('.h-nav [aria-current="true"]').textContent }));
kq("cuộn một nấc thì sang mục 2, menu và số đổi theo", h1.n === "02" && h1.cur === "Bát tự", JSON.stringify(h1));
await p.locator('.h-nav [data-sp="0"]').click(); await p.waitForTimeout(800);
const h2 = await p.evaluate(() => document.querySelector("#hN").textContent);
kq("bấm menu Lá số Tử Vi thì cuộn về mục 1", h2 === "01", h2);
const off = await p.evaluate(() => { const c = document.querySelector(".h-card.is-off"); return { a: c.tagName, dis: c.getAttribute("aria-disabled") }; });
kq("mục Sắp có không bấm được", off.a !== "A" && off.dis === "true", JSON.stringify(off));
await p.locator("a.h-card").click(); await p.waitForTimeout(300);
kq("bấm tranh Lá số Tử Vi thì sang trang nhập", (await p.evaluate(() => location.hash)) === "#/lap");

kq("không có lỗi trang", errs.length === 0, errs.join(" | "));
console.log(`\n${ok} đạt, ${sai} sai`);
await b.close();
process.exit(sai ? 1 : 0);
