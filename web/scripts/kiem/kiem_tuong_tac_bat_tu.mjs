// Kiểm tương tác trang Bát Tự Vòng 2 (1240px cuộn dọc thư tịch, ấn Nhật chủ, vòng Ngũ hành, thước vận).
import { BAT_TU, BAT_TU_GIA, chromium, den, moTrang } from "./chung.mjs";

const b = await chromium.launch();
let truot = 0, dat = 0;
const ok = (dk, ten, chi = "") => { console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}${chi ? " " + chi : ""}`); if (dk) dat++; else truot++; };
const cho = (p, ms = 250) => p.waitForTimeout(ms);
const vao = async (p, url = BAT_TU) => { await den(p, url); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 500); };
const tt = (p) => p.evaluate(() => ({
  chon: document.querySelector(".bt-chon-h p")?.innerText || "",
  noi: document.querySelector("#ban.is-noi") ? [...document.querySelectorAll("#ban .bt-g.on")].map((g) => g.dataset.qh).join(",") : "",
  sang: [...document.querySelectorAll("#ban .sang")].map((e) => e.dataset.o).join(","),
  tab: document.querySelector('.tabs [aria-selected="true"]')?.dataset.chuong ?? null,
}));

console.log("== Máy tính 1440");
{
  const { ctx, p } = await moTrang(b, 1440, "sang", { acceptDownloads: true });
  await vao(p);

  const v2 = await p.evaluate(() => ({
    an: document.querySelector(".bt-nc-han")?.textContent?.trim(),
    bars: document.querySelectorAll(".bt-luc-row").length,
    thoi: document.querySelectorAll(".bt-dv-thoi").length,
    ncTop: document.querySelector(".bt-nc-card")?.getBoundingClientRect().top ?? 0,
    banTop: document.getElementById("ban")?.getBoundingClientRect().top ?? 0,
    ducKet: document.querySelectorAll(".bt-duc-ket").length,
    lapTru: document.querySelectorAll(".bt-lap-tru").length,
  }));
  ok(Boolean(v2.an) && v2.bars === 5 && v2.thoi >= 6 && v2.ncTop < v2.banTop && v2.ducKet === 1 && v2.lapTru === 1,
    "Bát Tự 4 tầng mới: Tầng 1 Nhật chủ trên #ban, 5 thanh lực, móc thoi Đại vận ở Chương 10, Đúc kết & Lập 4 trụ", JSON.stringify(v2));

  await p.locator('.bt-o[data-o="thang-can"]').click(); await cho(p);
  let s = await tt(p);
  ok(/Chữ Nhâm ở trụ Tháng/.test(s.chon) && /Thủy/.test(s.chon) && /Thực Thần/.test(s.chon), "bấm chữ Nhâm: thẻ chữ ghi đúng trụ, hành, thập thần", s.chon);
  ok(await p.locator(".bt-chon .bt-doc").count() === 1, "thẻ chữ có lối Đọc tới chương chủ");
  await p.locator(".bt-chon .bt-doc").click(); await cho(p); s = await tt(p);
  ok(s.tab === "c3", "Đọc -> mở chương chủ (Sự nghiệp)", s.tab);
  await p.keyboard.press("Escape"); await cho(p); s = await tt(p); ok(s.chon === "", "Esc bỏ chọn chữ");

  await p.locator('.bt-o[data-o="ngay-chi"]').click(); await cho(p); s = await tt(p);
  ok(s.noi.length > 0, "chọn Ngọ ngày làm nổi đường nối", s.noi);
  await p.keyboard.press("Escape");

  const nhan = p.locator(".bt-dn .bt-nhan", { hasText: "Tuất Ngọ" });
  await nhan.click(); await cho(p); s = await tt(p);
  ok(/Tuất Ngọ hợp Hỏa/.test(s.chon) && s.noi.split(",").length === 1, "bấm nhãn Tuất Ngọ hợp Hỏa: chỉ đường đó đậm", `${s.chon} | ${s.noi}`);
  ok(s.sang.includes("nam-chi") && s.sang.includes("ngay-chi"), "đường đang chọn làm sáng hai chữ ở hai đầu", s.sang);
  ok(await p.locator(".bt-chon").innerText().then((t) => /C3/.test(t)), "thẻ quan hệ liệt kê cơ chế dùng quan hệ đó (C3)");
  await p.keyboard.press("Escape"); await cho(p);

  await p.locator('.bt-tv-dai [data-dv="5"]').click(); await cho(p, 600); s = await tt(p);
  ok(s.tab === "van" && await p.locator("#dv-5.chon").count() === 1, "bấm đại vận Đinh Mão: mở Vận trình, đánh dấu đại vận", s.tab);
  await p.locator('.bt-tv-nien [data-nam="2028"]').click(); await cho(p, 700);
  const tamNam = await p.evaluate(() => { const r = document.getElementById("nam-2028").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && document.getElementById("nam-2028").classList.contains("chon"); });
  ok(tamNam, "bấm lưu niên 2028: cuộn thấy thẻ năm 2028 được đánh dấu");
  const cham = await p.locator(".bt-tv-ng .bt-dot").count();
  ok(cham === 2, "lưu nguyệt năm 2028 có chấm ở hai tháng cửa sổ", String(cham));
  await p.locator('.bt-tv-ng [data-thang="7"]').click(); await cho(p, 600);
  ok(await p.locator("#cs-2028-7.chon").count() === 1, "bấm tháng Thân đánh dấu đúng cửa sổ tháng");
  ok(await p.locator('#tl [aria-pressed="true"]').innerText().then((t) => /Lưu nguyệt/.test(t)), "tầng thời gian trên thanh đầu theo lựa chọn");
  await p.locator("#tl button", { hasText: "Bản mệnh" }).click(); await cho(p);
  ok(await p.locator('.bt-v[aria-pressed="true"]').count() === 0, "Bản mệnh gỡ chọn vận trên thước");

  // Đọc bài vs Xem căn cứ & lề sticky ở 1440px (sách luận liền mạch + mục lục sticky!)
  await p.locator('[data-chuong="c1"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c1 .bt-le, #bt-sec-c1 .bt-k").count() === 0, "Đọc bài: không chen ô căn cứ vào chương");
  const docBai = await p.locator("#bt-sec-c1 .bt-vb p").first().innerText();
  await p.locator('[data-che="cancu"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c1 .bt-vb p").first().innerText() === docBai, "Xem căn cứ giữ nguyên văn đoạn đầu chương");
  ok(await p.locator("#bt-sec-c1 .bt-le .bt-k").count() === 6, "Xem căn cứ: ô căn cứ liệt kê sáu kết luận K1.x");

  const le = await p.evaluate(() => { const v = document.querySelector("#bt-sec-c1 .bt-ch .bt-vb").getBoundingClientRect(), l = document.querySelector("#bt-sec-c1 .bt-le").getBoundingClientRect(); return { pos: getComputedStyle(document.querySelector("#bt-sec-c1 .bt-le")).position, ben: l.left > v.right }; });
  ok(le.pos === "sticky" && le.ben, "1440px: ô căn cứ nằm sticky ở lề phải cạnh thân bài", JSON.stringify(le));

  const chip = p.locator("#bt-sec-c1 .bt-le .bt-chip-c", { hasText: "C3" }).first();
  await chip.hover(); await cho(p); s = await tt(p);
  ok(s.sang.length > 0 && await p.locator("#ban.is-sang").count() === 1, "rê chip C3: chữ căn cứ sáng", s.sang);
  await p.mouse.move(5, 300); await cho(p); s = await tt(p); ok(s.sang === "", "rời chip: hết sáng");
  await chip.click(); await p.mouse.move(5, 300); await cho(p); s = await tt(p); ok(s.sang.length > 0, "bấm chip: giữ sáng");
  await p.keyboard.press("Escape"); await cho(p); s = await tt(p); ok(s.sang === "", "Esc gỡ sáng");

  await p.locator('[data-chuong="tong"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-tong .bt-bomay").count() === 1 && await p.locator("#bt-sec-tong .bt-soi-k").count() === 4, "Tổng quan căn cứ: có Bộ máy lá số và 4 sợi chỉ");
  const soiC4 = p.locator("#bt-sec-tong .bt-soi-i").nth(3);
  await soiC4.scrollIntoViewIfNeeded(); await cho(p, 650);
  await soiC4.hover(); await cho(p); s = await tt(p);
  ok(s.sang.includes("nam-chi") && s.sang.includes("gio-chi"), "rê sợi chỉ C4 sáng Tuất năm, Thìn giờ", s.sang);
  await p.mouse.move(5, 300);

  // Tải ảnh khay PNG
  await p.locator("#taiB").click(); await cho(p, 150);
  ok(await p.evaluate(() => document.activeElement?.dataset.tai === "png"), "menu tải mở, tiêu điểm vào mục đầu");
  await p.keyboard.press("Escape"); await cho(p, 150);
  const dl = p.waitForEvent("download", { timeout: 20000 });
  await p.locator("#taiB").click(); await p.locator('[data-tai="png"]').click();
  const f = await dl.catch(() => null);
  ok(!!f && /bat-tu-12-08-1994\.png/.test(f.suggestedFilename()), "Ảnh lá số Bát Tự (PNG) tải về", f?.suggestedFilename() || "");
  await p.waitForSelector(".xuat", { state: "detached", timeout: 15000 }).catch(() => {});

  // Nút Chép cho AI trên Bát Tự
  await p.locator("#chepAiB").click(); await cho(p, 200);
  const aiTxtBT = await p.evaluate(() => window.__hhChepAI || "");
  ok(aiTxtBT.includes("# Dữ liệu lá số Bát Tự Tứ Trụ") && aiTxtBT.includes("Canh") && aiTxtBT.includes("## 4. Đại vận") && !aiTxtBT.includes("Lá số giả"), "Chép cho AI (Bát Tự): xuất đủ Markdown Tứ trụ + Đại vận, giữ riêng tư");

  // Bàn phím, mốc tình cảm, nội dung các chương
  await p.locator('.bt-o[data-o="nam-can"]').focus(); await p.keyboard.press("Enter"); await cho(p); s = await tt(p);
  ok(/Chữ Giáp ở trụ Năm/.test(s.chon), "Enter trên ô chữ chọn chữ");
  await p.keyboard.press("Escape");
  await p.locator('[data-chuong="tong"]').focus(); await p.keyboard.press("ArrowRight"); await cho(p); s = await tt(p);
  ok(s.tab === "c1", "phím mũi tên chuyển tab chương", s.tab);

  await p.locator('[data-chuong="c5"]').click(); await cho(p);
  await p.locator("#bt-sec-c5 .bt-moc input").fill("2019"); await p.locator("#bt-sec-c5 .bt-moc button[type=submit]").click(); await cho(p);
  await p.reload({ waitUntil: "networkidle" }); await p.waitForSelector(".tabs"); await p.locator('[data-chuong="c5"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c5 .bt-moc-ds li").count() === 1, "mốc tình cảm lưu và giữ sau khi tải lại");
  await p.locator('[data-chuong="c7"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c7 .bt-mt", { hasText: "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ." }).count() === 1, "Sức khỏe: câu miễn trừ chuẩn");
  await p.locator('[data-chuong="c6"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c6 .bt-kd", { hasText: "Lá số không trả lời được: số con" }).count() === 1, "Không đủ căn cứ: dòng nhạt cuối chương");
  await p.locator('[data-chuong="c3"]').click(); await cho(p);
  ok(await p.locator("#bt-sec-c3 .bt-d3 h4").allInnerTexts().then((t) => t.join("|") === "Hợp, có điều kiện|Khó"), "Sự nghiệp: hai thẻ D3");
  ok(p._loi.length === 0, "không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("== Chuyển Bài sâu / Bài nền trên mẫu 12/08/1994");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p);
  await p.waitForSelector('.bt-nguon [data-nguon="nen"]', { timeout: 15000 });
  await p.locator('.bt-nguon [data-nguon="nen"]').click(); await cho(p, 400);
  ok(await p.locator(".bt-nen-ghi").count() === 1, "bấm Bài nền: hiện ghi chú bài nền");
  ok(await p.locator(".bt-luc-n").count() === 1, "bấm Bài nền: ẩn vòng ngoài Dụng/Hỉ/Kỵ");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator("#bt-sec-c1 .bt-le .bt-chip-c").first().click(); await cho(p, 300);
  ok((await tt(p)).sang.length > 0, "Bài nền tab căn cứ: bấm chip làm sáng chữ trên bàn");
  await p.locator('.bt-nguon [data-nguon="sau"]').click(); await cho(p, 400);
  ok(await p.locator(".bt-nen-ghi").count() === 0 && await p.locator(".bt-luc-n").count() === 0, "bấm lại Bài sâu: phục hồi bình thường");
  ok(p._loi.length === 0, "không lỗi trang khi chuyển nguồn");
  await ctx.close();
}

console.log("== Hồ sơ giả mới lập: tự hiện Bài nền (0 .bt-chua)");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p, "/ho-so/kiemnenbattu/bat-tu#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026");
  await p.waitForSelector(".bt-luan .tabs", { timeout: 25000 });
  ok(await p.locator(".bt-chua").count() === 0, "không còn phần tử .bt-chua");
  ok(await p.locator(".bt-luan .tabs [role='tab']").count() === 11, "đủ 11 tab luận giải");
  const nutAiCnt = await p.locator(".bt-chay-ai").count();
  const nutAiOk = nutAiCnt === 0 || await p.locator(".bt-chay-ai").evaluate((e) => { const r = e.getBoundingClientRect(); return r.height >= 44 && r.width >= 44; });
  ok(nutAiOk, "nút Luận chuyên sâu bằng AI (nếu bật khóa) đạt vùng chạm >= 44 px", `count=${nutAiCnt}`);
  await p.locator('[data-chuong="c7"]').click(); await cho(p, 300);
  const c7Text = await p.locator("#bt-sec-c7").innerText();
  ok(c7Text.includes("Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."), "Chương 7 có nguyên văn khuyến cáo");
  await p.locator('[data-chuong="van"]').click(); await cho(p, 300);
  ok(await p.locator(".bt-dv tbody tr").count() === 10 && await p.locator(".bt-nam").count() >= 5, "tab Vận trình có đủ 10 Đại vận và >= 5 Lưu niên");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator("#bt-sec-c1 .bt-le .bt-chip-c").first().click(); await cho(p, 300);
  ok((await tt(p)).sang.length > 0, "hồ sơ mới: bấm chip ở Xem căn cứ làm sáng ô trên bàn Tứ Trụ");
  ok(p._loi.length === 0, "hồ sơ mới: không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("\n== Trạng thái đang luận và lỗi");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p, BAT_TU_GIA("dang"));
  await p.waitForSelector(".bt-dang");
  ok(await p.locator("#ban .bt-tru").count() === 4, "đang luận: lá số hiện ngay");
  ok(await p.locator(".bt-dang-ds li").count() === 10 && await p.locator(".bt-dang-ds button").count() === 4, "10 chương, 4 chương xong mở được");
  await p.locator(".bt-dang-ds button").nth(2).click(); await cho(p);
  ok(await p.locator(".bt-ch-t").innerText().then((t) => /Sự nghiệp/.test(t)), "mở chương xong đọc được");
  await p.locator(".bt-lui").click(); await cho(p);
  ok(await p.locator(".bt-dang").count() === 1, "quay lại tiến độ luận");
  await vao(p, BAT_TU_GIA("loi"));
  await p.waitForSelector(".bt-loi");
  ok(await p.locator(".bt-loi .bt-thu").count() === 1 && await p.locator("#ban .bt-tru").count() === 4, "lỗi: báo lỗi kèm Thử lại");
  await p.locator(".bt-loi .bt-thu").click(); await p.waitForSelector(".tabs", { timeout: 15000 }).catch(() => {});
  ok(await p.locator(".tabs").count() === 1, "Thử lại tải được bài");
  const loiTrang = p._loi.filter((x) => !/503/.test(x));
  ok(loiTrang.length === 0, "không lỗi ngoài 503 giả lập", loiTrang.join(" | "));
  await ctx.close();
}

console.log("\n== Điện thoại 390");
{
  const { ctx, p } = await moTrang(b, 390, "toi");
  await den(p, BAT_TU); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await p.waitForSelector(".bt-luan .tabs", { timeout: 30000 }); await cho(p, 400);
  const vua = await p.evaluate(() => { const r = document.getElementById("ban").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; });
  ok(vua, "bàn tứ trụ vừa 390px, không tràn ngang");
  const cuon = await p.evaluate(() => { const r = document.querySelector(".bt-tv-dai .bt-tv-r"); return r.scrollWidth > r.clientWidth && getComputedStyle(r).overflowX === "auto"; });
  ok(cuon, "thước đại vận trượt ngang");
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".bt-tv-ng .bt-tv-r")).gridTemplateColumns.split(" ").length === 4), "lưu nguyệt lưới 4 cột");
  const nho = await p.evaluate(() => [...document.querySelectorAll("#ban .bt-o, #ban .bt-tg, .bt-v, .mtabs button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.width < 44 || r.height < 44); }).length);
  ok(nho === 0, "ô chữ, tàng can, thẻ vận, thanh nhảy đạt >= 44px", String(nho));
  await p.locator('.bt-o[data-o="ngay-can"]').click(); await cho(p, 400); let s = await tt(p);
  ok(/Chữ Canh ở trụ Ngày/.test(s.chon), "chạm chữ cập nhật thẻ chữ và cuộn tới luận", s.chon);
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c4"]').click(); await cho(p, 800);
  const chipC4 = p.locator("#bt-sec-c4 .bt-le .bt-chip-c", { hasText: "Giáp xung Canh" }).first();
  await chipC4.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await chipC4.tap();
  // Đợi cuộn về bàn: trình duyệt có thể rê qua các căn cứ khác trong lúc cuộn.
  await p.waitForFunction(() => {
    const y = document.getElementById("ban")?.getBoundingClientRect().top;
    return y !== undefined && y >= -1 && y < 160;
  }, null, { timeout: 6000 });
  s = await tt(p);
  ok(s.sang.includes("nam-can"), "chạm chip căn cứ sáng chữ trên bàn", s.sang);
  await p.locator('.bt-tv-nien [data-nam="2027"]').click(); await cho(p, 500); s = await tt(p);
  ok(s.tab === "van", "chạm lưu niên mở chương Vận trình");
  const xepChong = await p.evaluate(() => getComputedStyle(document.querySelector(".bt-dv tr")).display === "block");
  ok(xepChong, "bảng đại vận thu thành dạng xếp chồng");
  ok(p._loi.length === 0, "không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("== Chuyển Bài sâu / Bài nền trên mẫu 12/08/1994");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p);
  await p.waitForSelector('.bt-nguon [data-nguon="nen"]', { timeout: 15000 });
  await p.locator('.bt-nguon [data-nguon="nen"]').click(); await cho(p, 400);
  ok(await p.locator(".bt-nen-ghi").count() === 1, "bấm Bài nền: hiện ghi chú bài nền");
  ok(await p.locator(".bt-luc-n").count() === 1, "bấm Bài nền: ẩn vòng ngoài Dụng/Hỉ/Kỵ");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator("#bt-sec-c1 .bt-le .bt-chip-c").first().click(); await cho(p, 300);
  ok((await tt(p)).sang.length > 0, "Bài nền tab căn cứ: bấm chip làm sáng chữ trên bàn");
  await p.locator('.bt-nguon [data-nguon="sau"]').click(); await cho(p, 400);
  ok(await p.locator(".bt-nen-ghi").count() === 0 && await p.locator(".bt-luc-n").count() === 0, "bấm lại Bài sâu: phục hồi bình thường");
  ok(p._loi.length === 0, "không lỗi trang khi chuyển nguồn");
  await ctx.close();
}

console.log("== Hồ sơ giả mới lập: tự hiện Bài nền (0 .bt-chua)");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p, "/ho-so/kiemnenbattu/bat-tu#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026");
  await p.waitForSelector(".bt-luan .tabs", { timeout: 25000 });
  ok(await p.locator(".bt-chua").count() === 0, "không còn phần tử .bt-chua");
  ok(await p.locator(".bt-luan .tabs [role='tab']").count() === 11, "đủ 11 tab luận giải");
  const nutAiCnt = await p.locator(".bt-chay-ai").count();
  const nutAiOk = nutAiCnt === 0 || await p.locator(".bt-chay-ai").evaluate((e) => { const r = e.getBoundingClientRect(); return r.height >= 44 && r.width >= 44; });
  ok(nutAiOk, "nút Luận chuyên sâu bằng AI (nếu bật khóa) đạt vùng chạm >= 44 px", `count=${nutAiCnt}`);
  await p.locator('[data-chuong="c7"]').click(); await cho(p, 300);
  const c7Text = await p.locator("#bt-sec-c7").innerText();
  ok(c7Text.includes("Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."), "Chương 7 có nguyên văn khuyến cáo");
  await p.locator('[data-chuong="van"]').click(); await cho(p, 300);
  ok(await p.locator(".bt-dv tbody tr").count() === 10 && await p.locator(".bt-nam").count() >= 5, "tab Vận trình có đủ 10 Đại vận và >= 5 Lưu niên");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator("#bt-sec-c1 .bt-le .bt-chip-c").first().click(); await cho(p, 300);
  ok((await tt(p)).sang.length > 0, "hồ sơ mới: bấm chip ở Xem căn cứ làm sáng ô trên bàn Tứ Trụ");
  ok(p._loi.length === 0, "hồ sơ mới: không lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("== Không khóa Bài nền khi bước AI lỗi hoặc dở dang");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await p.route("**/api/bat-tu/bai?ma=kiemketai999*", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ trang_thai: "nen", co_ai: true }) }));
  await p.route("**/api/bat-tu/bai", (r) => r.request().method() === "POST"
    ? r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ trang_thai: "dang", che_do: "buoc", tien_do: { xong: 0, tong: 10, chuong: Array.from({ length: 10 }, (_, i) => ({ so: i + 1, ten: `Chương ${i + 1}`, trang_thai: "cho" })) } }) })
    : r.continue());
  await p.route("**/api/bat-tu/buoc", (r) => r.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ trang_thai: "loi", loi: "Máy AI đang bận thử nghiệm." }) }));
  await vao(p, "/ho-so/kiemketai999/bat-tu#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026");
  await p.waitForSelector(".bt-chay-ai", { timeout: 25000 });
  await p.locator(".bt-chay-ai").click();
  await p.waitForSelector(".bt-nen-hang .bt-loi-c", { timeout: 10000 });
  ok(await p.locator(".bt-luan .tabs [role='tab']").count() === 11 && await p.locator(".bt-luan .bt-loi").count() === 0, "bước AI lỗi tự quay về Bài nền đủ 11 tab, không khóa màn lỗi");
  ok((await p.locator(".bt-nen-hang .bt-loi-c").innerText()).includes("Máy AI đang bận thử nghiệm."), "hiện câu báo lỗi AI ngay trên Bài nền");
  await p.reload({ waitUntil: "networkidle" });
  await p.waitForSelector(".bt-luan .tabs", { timeout: 15000 });
  ok(await p.locator(".bt-luan .tabs [role='tab']").count() === 11 && await p.locator(".bt-dang").count() === 0, "tải lại trang mở thẳng Bài nền, không kẹt trạng thái đang luận");
  const loiAiTest = p._loi.filter((x) => !/503/.test(x));
  ok(loiAiTest.length === 0, "không lỗi trang ngoài 503 giả lập AI", loiAiTest.join(" | "));
  await ctx.close();
}

await b.close();
console.log(`\n${dat} đạt, ${truot} trượt`);
process.exit(truot ? 1 : 0);
