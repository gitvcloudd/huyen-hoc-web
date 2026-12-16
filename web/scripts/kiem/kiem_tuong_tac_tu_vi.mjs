// Kiểm tương tác Vòng 2: Trang chủ 5 khối (Thiên Bàn 4 vòng, Mặt Trời Bézier, 3D con giáp, 4×4 tia),
// trang nhập 3 bước (gồm lưới canh giờ 3×4 ở mobile), và trang Tử Vi 4 tầng cuộn dọc 1240px.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { TU_VI, chromium, den, moTrang } from "./chung.mjs";

const b = await chromium.launch();
let truot = 0, dat = 0;
const ok = (dk, ten, chi = "") => { console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}${chi ? " " + chi : ""}`); if (dk) dat++; else truot++; };
const tt = (p) => p.evaluate(() => ({
  co: document.querySelector("#ch").dataset.co || "",
  goc: document.querySelector('#ch .cell[data-rel="goc"]')?.dataset.i ?? null,
  ln: document.querySelectorAll("#ch svg.lines .ln:not(.nhihop):not(.giap)").length,
  tab: document.querySelector('.tabs [aria-selected="true"]')?.dataset.tab ?? null,
  xem: document.querySelector("#tv-xem h2")?.textContent || "",
}));

console.log("== Máy tính 1536 (Tử Vi cuộn dọc 1240px)");
{
  const { ctx, p } = await moTrang(b, 1536, "sang", { acceptDownloads: true });
  await den(p, TU_VI);
  await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(250);
  let s = await tt(p);
  ok(s.co === "1" && s.goc === "11" && s.ln === 4 && s.tab === "tong" && /Mệnh/.test(s.xem), "bấm cung Mệnh thì chọn Mệnh, vẽ 4 tia, cập nhật Tầng 2", JSON.stringify(s));
  await p.locator('[data-tab="nghiep"]').click(); await p.waitForTimeout(150);
  s = await tt(p); ok(s.goc === "11" && s.ln === 4 && s.tab === "nghiep", "bấm thẻ Sự nghiệp giữ nguyên lá số");
  await p.locator('#ch .cell[data-i="3"]').scrollIntoViewIfNeeded(); await p.waitForTimeout(100);
  const yQuanTruoc = await p.evaluate(() => window.scrollY);
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(250);
  s = await tt(p);
  const { mo, yQuanSau } = await p.evaluate(() => ({ mo: document.querySelector("details.fold").open, yQuanSau: window.scrollY }));
  ok(s.goc === "3" && s.tab === "nghiep" && mo && /Quan Lộc/.test(s.xem) && Math.abs(yQuanSau - yQuanTruoc) < 5, "bấm Quan Lộc -> cập nhật tab Sự nghiệp, Hộp xem nhanh, mở Tam phương và giữ nguyên vị trí lá số", JSON.stringify({ yQuanTruoc, yQuanSau }));
  await p.locator('#ch .cell[data-i="3"]').click(); await p.waitForTimeout(200);
  s = await tt(p); ok(s.co === "" && s.ln === 0, "bấm lại cung đang chọn thì bỏ chọn");
  await p.locator("#ch .cell.is-life").click(); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  s = await tt(p); ok(s.co === "", "Esc bỏ chọn cung");

  const thu = [];
  await p.locator('#ch .cell[data-i="0"]').focus();
  for (let k = 0; k < 12; k++) { thu.push(await p.evaluate(() => document.activeElement.dataset.i)); await p.keyboard.press("Tab"); }
  ok(new Set(thu).size === 12, "Tab đi qua đủ 12 <button.cell> cung", thu.join(","));

  await p.locator('#ch .cell[data-i="11"]').focus();
  const vien = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  ok(vien !== "none", "ô đang có tiêu điểm có viền nhìn thấy", vien);
  await p.keyboard.press("Enter"); await p.waitForTimeout(150); s = await tt(p);
  ok(s.goc === "11", "Enter chọn ô đang có tiêu điểm");
  await p.keyboard.press("Escape"); await p.waitForTimeout(100);

  // Kiểm tra 12 Đại hạn ngang, 4 ô Tứ Hóa, 5 Ngũ hành & không còn Radar lục giác
  const t3 = await p.evaluate(() => ({
    dai: document.querySelectorAll(".tv-dai-12 button").length,
    hoa: document.querySelectorAll(".tv-tuhoa-4 .tv-th-box").length,
    hanh: document.querySelectorAll(".tv-hanh-muc").length,
    radar: document.querySelectorAll(".radar").length,
  }));
  ok(t3.dai === 12 && t3.hoa === 4 && t3.hanh === 5 && t3.radar === 0, "đủ 12 Đại hạn, 4 ô Tứ Hóa, 5 màu Ngũ hành, bỏ hẳn Radar", JSON.stringify(t3));

  // Từ điển sao tương tác (#tv-xem -> #tv-sao-pop) & nút Chép cho AI
  const saoBtn = p.locator("#tv-xem .tv-sao-btn").first();
  const tenSaoBtn = (await saoBtn.getAttribute("data-sao")) || "";
  await saoBtn.click(); await p.waitForTimeout(180);
  const pop = await p.evaluate(() => ({
    mo: !!document.querySelector("#tv-sao-pop"),
    ten: document.querySelector("#tv-sao-pop h3")?.textContent || "",
    hanh: document.querySelector("#tv-sao-pop .tv-sao-hanh")?.textContent || "",
  }));
  ok(pop.mo && pop.ten === tenSaoBtn && Boolean(pop.hanh), "bấm sao ở Hộp xem nhanh mở Popover giải nghĩa + Ngũ hành", JSON.stringify(pop));
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector("#tv-sao-pop") && document.activeElement?.classList.contains("tv-sao-btn")), "Esc đóng Popover giải nghĩa sao và trả tiêu điểm về nút sao");

  await p.locator("#chepAiB").click(); await p.waitForTimeout(200);
  const aiTxtTV = await p.evaluate(() => window.__hhChepAI || "");
  const soCungAI = (aiTxtTV.match(/### Cung /g) || []).length;
  ok(aiTxtTV.includes("# Dữ liệu lá số Tử Vi") && soCungAI === 12 && !aiTxtTV.includes("Lá số mẫu"), "Chép cho AI (Tử Vi): xuất đủ 12 cung Markdown, ẩn tên mẫu", `soCung=${soCungAI}`);

  // Tải về PNG & In PDF
  await p.locator("#taiB").click(); await p.waitForTimeout(150);
  let r = await p.evaluate(() => ({ hien: !document.querySelector(".tai-m").hidden, fo: document.activeElement.dataset.tai }));
  ok(r.hien && r.fo === "png", "menu tải mở, tiêu điểm vào mục đầu");
  await p.keyboard.press("Escape"); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.querySelector(".tai-m").hidden && document.activeElement.id === "taiB"), "Esc đóng menu tải, tiêu điểm về nút");
  await p.locator("#taiB").click();
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.locator('[data-tai="png"]').click()]);
  const fp = path.join(os.tmpdir(), "hh_la_so.png"); await dl.saveAs(fp);
  const sz = await p.evaluate(async (src) => { const im = new Image(); im.src = src; await im.decode(); return [im.naturalWidth, im.naturalHeight]; }, "data:image/png;base64," + fs.readFileSync(fp).toString("base64"));
  ok(sz[0] === 1662 && dl.suggestedFilename() === "la-so-19-09-1990.png", "ảnh lá số PNG rộng 1662 (2 × 831)", `${sz.join("×")} ${dl.suggestedFilename()}`);

  await p.evaluate(() => { window.print = () => { window.__daIn = 1; }; });
  await p.locator("#taiB").click(); await p.locator('[data-tai="in"]').click(); await p.waitForTimeout(800);
  r = await p.evaluate(() => ({ goi: window.__daIn, ls: !!document.querySelector("#in .in-ls .chart .cell"), luan: !!document.querySelector("#in .in-luan .blk"), mo: [...document.querySelectorAll("#in details.fold")].every((d) => d.open) }));
  ok(r.goi && r.ls && r.luan && r.mo, "in bài luận: trang in có lá số, bài luận và mục gập mở hết", JSON.stringify(r));

  // Hỏi AI dạng ngăn kéo cuối khối
  // Cổng giao diện dùng đáp án giả, không phụ thuộc mạng hay hạn mức Gemini.
  await p.route("**/api/hoi-ai", (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ tra_loi: "Bạn có thể đọc phần Đi xa và đối chiếu với kế hoạch của mình." }) }));
  await p.locator("#hoiAiB").click(); await p.waitForTimeout(200);
  await p.locator("#aiI").fill("Năm nay đi xa có tốt không?"); await p.locator(".ai-o button").click(); await p.waitForTimeout(200);
  ok((await p.locator(".msg").count()) === 2, "ngăn Hỏi AI: gửi tin hiện câu hỏi và câu trả lời mẫu");
  await p.reload({ waitUntil: "networkidle" }); await p.locator("#hoiAiB").click(); await p.waitForTimeout(200);
  ok((await p.locator(".ai-h li").count()) === 1, "tải lại trang, lịch sử AI giữ nguyên");

  // Theme icon 1 chạm (Sáng <-> Tối)
  await p.locator(".thm-b").click(); await p.waitForTimeout(150);
  r = await p.evaluate(() => ({ html: document.documentElement.dataset.theme, k: localStorage.getItem("hh-theme") }));
  ok(r.html === "toi" && r.k === "toi", "nút icon theme 1 chạm đổi sang Tối và lưu");
  await p.locator(".thm-b").click(); await p.waitForTimeout(150);
  r = await p.evaluate(() => ({ html: document.documentElement.dataset.theme, k: localStorage.getItem("hh-theme") }));
  ok(r.html === "sang" && r.k === "sang", "bấm lại nút icon theme trở về Sáng");

  ok((await p.locator('.alt-mn a[aria-current="page"]').textContent()) === "Tử Vi", "thanh đầu đang đánh dấu mục Tử Vi");
  ok((await p.locator('.alt-nav-act .alt-cta-vien[href="/ho-so"]').count()) === 1 && (await p.locator(".alt-nav-act .alt-cta-btn").count()) === 0, "thanh đầu dùng nút viền mảnh Hồ sơ của tôi, không còn nút đỏ đặc");
  await p.evaluate(() => window.scrollTo(0, 620)); await p.waitForTimeout(200);
  ok(await p.locator(".cc-le.is-hien .cc-pill-doc").isVisible(), "cuộn xuống hiện thanh công cụ mảnh neo lề phải");
  await p.locator(".cc-pill-doc").click(); await p.waitForTimeout(180);
  ok(await p.locator(".cc-ngan").isVisible(), "bấm viên thuốc Công cụ mở ngăn kéo bên phải");
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(!(await p.locator(".cc-backdrop").isVisible()), "Esc đóng ngăn kéo Công cụ");
  ok((await p.locator(".hs-dai-chip").count()) >= 1, "dải tự điền Hồ sơ có hồ sơ vừa mở");
  ok(!p._loi.length, "không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("\n== Trang chủ Lam Ngọc và Trang nhập 3 bước (1440)");
{
  const { ctx, p } = await moTrang(b, 1440, "sang", { reducedMotion: "no-preference" });
  await den(p, "/");
  const kmInfo = await p.evaluate(() => ({
    ss: sessionStorage.getItem("hh-khai-mon"),
    canh: document.querySelectorAll("#khai-mon .km-canh").length,
    dinh: document.querySelectorAll("#khai-mon .km-dinh").length,
    vong: document.querySelectorAll("#khai-mon .km-vong-cua").length,
  }));
  ok(kmInfo.ss === "1" && kmInfo.canh === 2 && kmInfo.dinh === 20 && kmInfo.vong === 2,
    "Khai Môn Vòng 3.5: đặt cờ session và đủ 2 cánh · 20 đinh đồng · 2 vòng cửa", JSON.stringify(kmInfo));
  await p.waitForFunction(() => !document.documentElement.dataset.khaiMon, null, { timeout: 3000 });
  const kmXong = await p.evaluate(() => ({
    disp: getComputedStyle(document.getElementById("khai-mon")).display,
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  ok(kmXong.disp === "none" && kmXong.sw <= kmXong.cw,
    "Khai Môn mở xong tự ẩn (display:none) và không tràn ngang", JSON.stringify(kmXong));
  await p.reload({ waitUntil: "networkidle" });
  ok(await p.evaluate(() => !document.documentElement.dataset.khaiMon),
    "Khai Môn không lặp lại khi tải lại trong cùng phiên");
  const hc = await p.evaluate(() => ({
    badges: document.querySelectorAll(".tb-nut").length,
    linhThu: document.querySelectorAll(".tb-nut .tb-nut-thu").length,
    trienChi: document.querySelectorAll(".tb-trien-chi").length,
    pillsThua: document.querySelectorAll(".alt-tb-pills").length,
    books: document.querySelectorAll(".book-card").length,
    tiet: document.querySelectorAll(".ecliptic-bar li").length,
    tietHienTai: document.querySelectorAll('.ecliptic-bar li[aria-current="true"]').length,
    vach: document.querySelectorAll(".tb-vach").length,
    vachChinh: document.querySelectorAll(".tb-vach.is-chinh").length,
    trienCan: document.querySelectorAll(".tb-trien-can").length,
    tools: document.querySelectorAll(".trio-cell").length,
    gio: document.querySelectorAll(".alt-gio-o").length,
    hd: document.querySelectorAll(".alt-gio-o.is-hd").length,
    conGiap: document.querySelectorAll(".cg-card").length,
  }));
  ok(hc.badges === 12 && hc.linhThu === 12 && hc.trienChi === 12 && hc.pillsThua === 0 && hc.books === 2 && hc.tiet === 7 && hc.tietHienTai === 1 && hc.vach === 96 && hc.vachChinh === 24 && hc.trienCan === 0 && hc.tools === 3 && hc.gio === 12 && hc.hd === 6 && hc.conGiap === 12,
    "trang chủ Lam Ngọc: 96 vạch, 12 địa chi, bỏ vòng thiên can, 2 quyển, 3 tiện ích, 7 tiết khí lân cận, 12 canh giờ và 12 thẻ con giáp", JSON.stringify(hc));

  await p.locator(".tb-ban").hover(); await p.waitForTimeout(100);
  await p.emulateMedia({reducedMotion:"reduce"});
  const nutNgo = p.getByRole("button", { name: "Tuổi Ngọ (Ngựa)" });
  await nutNgo.hover({ force: true });
  await nutNgo.click(); await p.waitForTimeout(200);
  const tamTxt = await p.locator(".tb-tam").innerText();
  ok(/Tuổi Ngọ/.test(tamTxt) && /Ngựa/.test(tamTxt), "chọn con giáp trên Thiên Bàn: tâm hiện Tuổi Ngọ · Ngựa", tamTxt.replace(/\s+/g, " "));

  await p.keyboard.press("Escape");
  await p.locator(".tb-tam .tb-tam-ngay").waitFor();
  ok(await p.locator(".tb-nut[aria-pressed='true']").count() === 0, "Escape đưa đồ hình về Nhật ấn hôm nay");

  await p.locator(".cg-card", { hasText: "Tuổi Ngọ" }).locator(".cg-flip-btn").click(); await p.waitForTimeout(200);
  ok(await p.locator(".cg-card.is-lat").count() === 1 && /Thái Tuế/.test(await p.locator(".cg-card.is-lat .cg-sau").innerText()), "lật thẻ 3D Tuổi Ngọ hiện Thái Tuế / Tam Tai thật");

  await p.locator('.book-card a[href="/bat-tu"]').click(); await p.waitForURL(/\/bat-tu$/); await p.waitForLoadState("networkidle"); await p.waitForTimeout(400);
  ok((await p.locator(".bt-phieu").count()) === 1 && (await p.locator(".mon-chon").count()) === 0 && (await p.locator(".alt-hb-bt").count()) === 1, "lối tắt Bát Tự mở thẳng trang riêng /bat-tu với Lá mẫu Bốn trụ & khung nhập riêng");
  await den(p, "/tu-vi");
  ok((await p.locator(".tv-phieu-row").count()) === 3 && (await p.locator(".alt-hb-tv").count()) === 1, "trang riêng /tu-vi có Lá mẫu 12 cung & đủ 3 phân khu 壹 貳 參");
  await p.locator(".alt-canh-grid button", { hasText: "Tuất" }).click(); await p.waitForTimeout(100);
  const gio = await p.evaluate(() => ({ t: document.querySelector(".gio-r").textContent, b: [...document.querySelectorAll(".gio-r b")].map((x) => x.textContent).join() }));
  ok(gio.t === "19:00 thuộc giờ Tuất (19:00–20:59)" && gio.b === "giờ Tuất", "chọn canh giờ Tuất đồng bộ ô giờ", gio.t);
  await p.selectOption('[aria-label="Ngày sinh"]', "19"); await p.selectOption('[aria-label="Tháng sinh"]', "9"); await p.selectOption('[aria-label="Năm sinh"]', "1990");
  await p.locator(".sx button", { hasText: "Nam" }).click();
  await p.locator(".go").click(); await p.waitForURL(/\/tu-vi#ma=[a-z2-9]{12}&/); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !!document.querySelector("#ch .cell")), "lập lá số hiển thị ngay kết quả 1240px bên dưới trang /tu-vi");
  ok((await p.locator(".hs-dai-chip").count()) >= 1, "dải mỏng tự điền từ Hồ sơ cập nhật ngay hồ sơ vừa lập");
  ok(!p._loi.length, "không lỗi trang", p._loi.join(" | "));
  await ctx.close();
}

console.log("\n== Điện thoại 390 × 844 (4×4 HTML cqw, chạm giữ nguyên lá số & 3×4 canh giờ)");
{
  const { ctx, p } = await moTrang(b, 390, "sang");
  await den(p, "/");
  const hm = await p.evaluate(() => ({
    tools: document.querySelectorAll(".trio-cell").length,
    gioCols: getComputedStyle(document.querySelector(".alt-gio-grid")).gridTemplateColumns.split(" ").length,
    cgCols: getComputedStyle(document.querySelector(".alt-cg-grid")).gridTemplateColumns.split(" ").length,
    tran: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }));
  ok(hm.tools === 3 && hm.gioCols === 3 && hm.cgCols === 3 && hm.tran <= 0, "trang chủ mobile: 3×4 canh giờ, 3×4 con giáp, 0 tràn ngang", JSON.stringify(hm));

  await den(p, "/tu-vi");
  const formCols = await p.evaluate(() => getComputedStyle(document.querySelector(".alt-canh-grid")).gridTemplateColumns.split(" ").length);
  ok(formCols === 3, "trang Tử Vi mobile: lưới 12 canh giờ xuống 3×4", String(formCols));

  await den(p, TU_VI);
  await p.waitForSelector("#ch .cell");
  const mobChart = await p.evaluate(() => {
    const cs = [...document.querySelectorAll("#ch .cell")];
    const minW = Math.min(...cs.map((c) => c.getBoundingClientRect().width));
    const minH = Math.min(...cs.map((c) => c.getBoundingClientRect().height));
    return { count: cs.length, minW, minH, pngStatic: document.querySelectorAll(".tvls-ban-anh").length };
  });
  ok(mobChart.count === 12 && mobChart.minW >= 44 && mobChart.minH >= 44 && mobChart.pngStatic === 0, "mobile Tử Vi: giữ 4×4 HTML (<button> >= 44×44px), không ảnh tĩnh", JSON.stringify(mobChart));

  const oMenh = p.locator("#ch .cell.is-life");
  await oMenh.scrollIntoViewIfNeeded();
  await p.waitForTimeout(100);
  const yTruoc = await p.evaluate(() => window.scrollY);
  await oMenh.click();
  await p.waitForTimeout(350);
  const mobSau = await p.evaluate(() => ({
    y: window.scrollY,
    co: document.getElementById("ch")?.dataset.co || "",
    ln: document.querySelectorAll("#ch svg.lines .ln").length,
  }));
  ok(Math.abs(mobSau.y - yTruoc) < 5 && mobSau.co === "1" && mobSau.ln === 4, "chạm cung trên mobile vẽ 4 tia và giữ nguyên vị trí lá số (không tự nhảy xuống)", JSON.stringify({ yTruoc, ...mobSau }));

  await p.locator("#zoomB").click(); await p.waitForTimeout(300);
  const z0 = await p.evaluate(() => ({ k: document.querySelector(".zm-k")?.textContent, w: document.querySelector("#chz").getBoundingClientRect().width, m: document.querySelector("#ch").getBoundingClientRect().width }));
  ok(z0.k === "2×" && z0.w > z0.m * 1.5, "Phóng to 2× mở ngay ở tỷ lệ 2×", JSON.stringify(z0));
  await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(!p._loi.length, "không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

await b.close();
console.log(`\n${dat} đạt, ${truot} trượt`);
process.exit(truot ? 1 : 0);
