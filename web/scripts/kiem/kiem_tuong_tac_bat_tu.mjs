// Kiểm tương tác trang Bát tự (YEU_CAU_VIEC2.md mục 9, 10, 11) trên bản dựng ở cổng 3100, lá số giả.
//   node scripts/kiem/kiem_tuong_tac_bat_tu.mjs
// Gồm: lá số → bài (chữ, đường nối, đại vận, lưu niên, lưu nguyệt), bài → lá số ở tab căn cứ (rê, chạm, ghim),
// Esc gỡ từng lớp, ⤢ và lề căn cứ, ⤓ ảnh khay, bàn phím, mốc tình cảm, trạng thái đang luận và lỗi, điện thoại.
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
  mo: !!document.querySelector(".sp.is-mo"),
}));

console.log("== Máy tính 1440");
{
  const { ctx, p } = await moTrang(b, 1440, "am", { acceptDownloads: true });
  await vao(p);
  await p.locator('.bt-o[data-o="thang-can"]').click(); await cho(p);
  let s = await tt(p);
  ok(/Chữ Nhâm ở trụ Tháng/.test(s.chon) && /Thủy/.test(s.chon) && /Thực Thần/.test(s.chon), "bấm chữ Nhâm: thẻ đầu khung luận ghi chữ, trụ, hành, thập thần", s.chon);
  ok(await p.locator(".bt-chon .bt-doc").count() === 1, "thẻ chữ có lối Đọc tới chương chủ");
  await p.locator(".bt-chon .bt-doc").click(); await cho(p); s = await tt(p);
  ok(s.tab === "c3", "Đọc → mở chương chủ (Sự nghiệp)", s.tab);
  await p.keyboard.press("Escape"); await cho(p); s = await tt(p); ok(s.chon === "", "Esc bỏ chọn chữ");
  await p.locator('.bt-o[data-o="ngay-chi"]').click(); await cho(p); s = await tt(p);
  ok(s.noi.length > 0, "chọn chữ Ngọ ngày thì đường nối có Ngọ đậm lên, đường khác nhạt", s.noi);
  await p.keyboard.press("Escape");
  const nhan = p.locator(".bt-dn .bt-nhan", { hasText: "Tuất Ngọ" });
  await nhan.click(); await cho(p); s = await tt(p);
  ok(/Tuất Ngọ hợp Hỏa/.test(s.chon) && s.noi.split(",").length === 1, "bấm nhãn Tuất Ngọ hợp Hỏa: thẻ quan hệ, chỉ đường đó đậm", `${s.chon} | ${s.noi}`);
  ok(s.sang.includes("nam-chi") && s.sang.includes("ngay-chi"), "đường đang chọn làm sáng hai chữ ở hai đầu", s.sang);
  ok(await p.locator(".bt-chon").innerText().then((t) => /C3/.test(t)), "thẻ quan hệ liệt kê cơ chế dùng quan hệ đó (C3)");
  await p.keyboard.press("Escape"); await cho(p);
  await p.locator('.bt-tv-dai [data-dv="5"]').click(); await cho(p, 600); s = await tt(p);
  ok(s.tab === "van" && await p.locator("#dv-5.chon").count() === 1, "bấm đại vận Đinh Mão: mở Vận trình, dòng đại vận đó được đánh dấu", s.tab);
  await p.locator('.bt-tv-nien [data-nam="2028"]').click(); await cho(p, 700);
  const tamNam = await p.evaluate(() => { const r = document.getElementById("nam-2028").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && document.getElementById("nam-2028").classList.contains("chon"); });
  ok(tamNam, "bấm lưu niên 2028: thẻ năm 2028 hiện trong khung nhìn, được đánh dấu");
  const cham = await p.locator(".bt-tv-ng .bt-dot").count();
  ok(cham === 2, "lưu nguyệt năm 2028 có chấm ở hai tháng là cửa sổ", String(cham));
  await p.locator('.bt-tv-ng [data-thang="7"]').click(); await cho(p, 600);
  ok(await p.locator("#cs-2028-7.chon").count() === 1, "bấm tháng Thân (lưu nguyệt) đánh dấu đúng cửa sổ tháng trong thẻ năm");
  ok(await p.locator('#tl [aria-pressed="true"]').innerText().then((t) => /Lưu nguyệt/.test(t)), "tầng thời gian trên thanh đầu theo lựa chọn (Lưu nguyệt)");
  await p.locator("#tl button", { hasText: "Bản mệnh" }).click(); await cho(p);
  ok(await p.locator('.bt-v[aria-pressed="true"]').count() === 0, "Bản mệnh gỡ chọn vận trên thước");

  // Đọc bài: không có lớp lý pháp, không sáng chữ khi rê
  await p.locator('[data-chuong="c1"]').click(); await cho(p);
  ok(await p.locator(".bt-le, .bt-k").count() === 0, "Đọc bài: không chen ô căn cứ vào chương");
  const docBai = await p.locator(".bt-vb p").first().innerText();
  // Xem căn cứ
  await p.locator('[data-che="cancu"]').click(); await cho(p);
  ok(await p.locator(".bt-vb p").first().innerText() === docBai, "Xem căn cứ giữ nguyên văn đoạn đầu chương");
  ok(await p.locator(".bt-le .bt-k").count() === 6, "Xem căn cứ: ô căn cứ cuối chương liệt kê sáu kết luận K1.x");
  const chip = p.locator(".bt-le .bt-chip-c", { hasText: "C3" }).first();
  await chip.hover(); await cho(p); s = await tt(p);
  ok(s.sang.length > 0 && await p.locator("#ban.is-sang").count() === 1, "rê chip C3: chữ căn cứ sáng, phần còn lại mờ", s.sang);
  await p.mouse.move(5, 300); await cho(p); s = await tt(p);
  ok(s.sang === "", "rời chip: hết sáng");
  await chip.click(); await p.mouse.move(5, 300); await cho(p); s = await tt(p);
  ok(s.sang.length > 0, "bấm chip: giữ sáng sau khi rời chuột");
  await p.keyboard.press("Escape"); await cho(p); s = await tt(p); ok(s.sang === "", "Esc gỡ chữ đang sáng");
  await p.locator(".bt-le .bt-k").first().hover(); await cho(p); s = await tt(p);
  ok(s.sang.length > 0, "rê cả ô căn cứ cũng làm sáng chữ của kết luận đó");
  await p.mouse.move(5, 300);
  // Tổng quan ở tab căn cứ
  await p.locator('[data-chuong="tong"]').click(); await cho(p);
  ok(await p.locator(".bt-bomay").count() === 1 && await p.locator(".bt-soi-k").count() === 4, "Tổng quan căn cứ: có Bộ máy lá số và dòng kỹ thuật của bốn sợi chỉ");
  await p.locator(".bt-soi-i").nth(3).hover(); await cho(p); s = await tt(p);
  ok(s.sang.includes("nam-chi") && s.sang.includes("gio-chi"), "rê sợi chỉ C4 (Tuất xung Thìn): sáng Tuất năm, Thìn giờ", s.sang);
  await p.mouse.move(5, 300);
  // ⤢ và lề căn cứ
  await p.locator('[data-chuong="c1"]').click(); await cho(p);
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".bt-le")).position) !== "sticky", "1440 chưa mở rộng: ô căn cứ nằm cuối chương");
  await p.locator("#moB").click(); await cho(p, 300); s = await tt(p);
  const le = await p.evaluate(() => { const v = document.querySelector(".bt-ch .bt-vb").getBoundingClientRect(), l = document.querySelector(".bt-le").getBoundingClientRect(); return { pos: getComputedStyle(document.querySelector(".bt-le")).position, ben: l.left > v.right, an: getComputedStyle(document.querySelector(".lcol")).display }; });
  ok(s.mo && le.an === "none" && le.pos === "sticky" && le.ben, "⤢: lá số ẩn, ô căn cứ chuyển ra lề phải", JSON.stringify(le));
  await p.locator(".bt-o").first().evaluate(() => {}).catch(() => {});
  await p.keyboard.press("Escape"); await cho(p); s = await tt(p); ok(!s.mo, "Esc thu ⤢");
  // ⤓ ảnh khay
  await p.locator("#taiB").click(); await cho(p, 150);
  ok(await p.evaluate(() => document.activeElement?.dataset.tai === "png"), "menu tải mở, tiêu điểm vào mục đầu");
  await p.keyboard.press("Escape"); await cho(p, 150);
  ok(await p.locator(".tai-m").isHidden() && await p.evaluate(() => document.activeElement?.id === "taiB"), "Esc đóng menu tải, trả tiêu điểm về nút");
  const dl = p.waitForEvent("download", { timeout: 20000 });
  await p.locator("#taiB").click(); await p.locator('[data-tai="png"]').click();
  const f = await dl.catch(() => null);
  ok(!!f && /bat-tu-12-08-1994\.png/.test(f.suggestedFilename()), "Ảnh khay lá số (PNG) tải về", f?.suggestedFilename() || "");
  await p.waitForSelector(".xuat", { state: "detached", timeout: 15000 }).catch(() => {}); // chờ dọn bản dựng riêng để xuất ảnh
  // bàn phím
  await p.locator('.bt-o[data-o="nam-can"]').focus(); await p.keyboard.press("Enter"); await cho(p); s = await tt(p);
  ok(/Chữ Giáp ở trụ Năm/.test(s.chon), "Enter trên ô chữ có tiêu điểm thì chọn chữ");
  ok(await p.locator('.bt-o[data-o="nam-can"]').evaluate((e) => getComputedStyle(e).outlineStyle !== "none"), "ô chữ có tiêu điểm có viền nhìn thấy");
  await p.keyboard.press("Escape");
  await p.locator('[data-chuong="tong"]').focus(); await p.keyboard.press("ArrowRight"); await cho(p); s = await tt(p);
  ok(s.tab === "c1", "phím mũi tên chuyển tab chương", s.tab);
  // mốc tình cảm
  await p.locator('[data-chuong="c5"]').click(); await cho(p);
  await p.locator(".bt-moc input").fill("2019"); await p.locator(".bt-moc button[type=submit]").click(); await cho(p);
  await p.reload({ waitUntil: "networkidle" }); await p.waitForSelector(".tabs"); await p.locator('[data-chuong="c5"]').click(); await cho(p);
  ok(await p.locator(".bt-moc-ds li").count() === 1, "Kể một mốc thật: mốc lưu trong trình duyệt, còn sau khi tải lại");
  await p.locator('[data-chuong="c7"]').click(); await cho(p);
  ok(await p.locator(".bt-mt", { hasText: "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ." }).count() === 1
    && await p.locator(".bt-vb p:not(.bt-mt)", { hasText: "không thay cho việc khám" }).count() === 0, "Sức khỏe: câu miễn trừ đúng nguyên văn skill, hiện một lần");
  await p.locator('[data-chuong="c6"]').click(); await cho(p);
  ok(await p.locator(".bt-kd", { hasText: "Lá số không trả lời được: số con" }).count() === 1, "Không đủ căn cứ: dòng chữ nhạt cuối chương");
  await p.locator('[data-chuong="c3"]').click(); await cho(p);
  ok(await p.locator(".bt-d3 h4").allInnerTexts().then((t) => t.join("|") === "Hợp, có điều kiện|Khó"), "Sự nghiệp: hai thẻ D3");
  ok(p._loi.length === 0, "không lỗi trang, lỗi console", p._loi.join(" | "));
  await ctx.close();
}

console.log("== Trạng thái đang luận và lỗi");
{
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await vao(p, BAT_TU_GIA("dang"));
  await p.waitForSelector(".bt-dang");
  ok(await p.locator("#ban .bt-tru").count() === 4, "đang luận: lá số hiện ngay");
  ok(await p.locator(".bt-dang-ds li").count() === 10 && await p.locator(".bt-dang-ds button").count() === 4, "danh sách 10 chương, bốn chương xong mở được");
  await p.locator(".bt-dang-ds button").nth(2).click(); await cho(p);
  ok(await p.locator(".bt-ch-t").innerText().then((t) => /Sự nghiệp/.test(t)), "mở chương xong (chương 3) đọc được");
  await p.locator(".bt-lui").click(); await cho(p);
  ok(await p.locator(".bt-dang").count() === 1, "‹ Tiến độ luận quay lại danh sách");
  await vao(p, BAT_TU_GIA("loi"));
  await p.waitForSelector(".bt-loi");
  ok(await p.locator(".bt-loi .bt-thu").count() === 1 && await p.locator("#ban .bt-tru").count() === 4, "lỗi: báo lỗi kèm nút Thử lại, lá số vẫn hiện");
  await p.locator(".bt-loi .bt-thu").click(); await p.waitForSelector(".tabs", { timeout: 15000 }).catch(() => {});
  ok(await p.locator(".tabs").count() === 1, "Thử lại tải được bài");
  const loiTrang = p._loi.filter((x) => !/503/.test(x));
  ok(loiTrang.length === 0, "không lỗi trang (trừ phản hồi 503 giả lập)", loiTrang.join(" | "));
  await ctx.close();
}

console.log("== Điện thoại 390");
{
  const { ctx, p } = await moTrang(b, 390, "toi");
  await den(p, BAT_TU); await p.waitForSelector(".bt-luan .tabs", { timeout: 30000 }); await cho(p, 400);
  ok(await p.locator('#mt-luan[aria-selected="true"]').count() === 1, "mặc định mở tab Luận giải");
  await p.locator("#mt-laso").click(); await cho(p, 400);
  const vua = await p.evaluate(() => { const r = document.getElementById("ban").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; });
  ok(vua, "khay vừa 390 px, không tràn ngang");
  const cuon = await p.evaluate(() => { const r = document.querySelector(".bt-tv-dai .bt-tv-r"); return r.scrollWidth > r.clientWidth && getComputedStyle(r).overflowX === "auto"; });
  ok(cuon, "thước đại vận trượt ngang");
  ok(await p.evaluate(() => getComputedStyle(document.querySelector(".bt-tv-ng .bt-tv-r")).gridTemplateColumns.split(" ").length === 4), "lưu nguyệt lưới 4 cột");
  const nho = await p.evaluate(() => [...document.querySelectorAll("#ban .bt-o, #ban .bt-tg, .bt-v, .mtabs button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.width < 44 || r.height < 44); }).length);
  ok(nho === 0, "ô chữ, tàng can, thẻ vận, tab đạt vùng chạm 44 px", String(nho));
  await p.locator('.bt-o[data-o="ngay-can"]').click(); await cho(p, 400); let s = await tt(p);
  ok(await p.locator('#mt-luan[aria-selected="true"]').count() === 1 && /Chữ Canh ở trụ Ngày/.test(s.chon), "chạm chữ: tự chuyển sang Luận giải, thẻ chữ ở đầu", s.chon);
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c4"]').click(); await cho(p, 300);
  await p.locator(".bt-le .bt-chip-c", { hasText: "Giáp xung Canh" }).first().click(); await cho(p, 500); s = await tt(p);
  ok(await p.locator('#mt-laso[aria-selected="true"]').count() === 1 && s.sang.includes("nam-can"), "chạm chip căn cứ: chuyển sang Lá số, chữ đã sáng", s.sang);
  await p.locator('.bt-tv-nien [data-nam="2027"]').click(); await cho(p, 500); s = await tt(p);
  ok(await p.locator('#mt-luan[aria-selected="true"]').count() === 1 && s.tab === "van", "chạm lưu niên: chuyển sang Luận giải, chương Vận trình");
  const xepChong = await p.evaluate(() => getComputedStyle(document.querySelector(".bt-dv tr")).display === "block");
  ok(xepChong, "bảng đại vận thu thành dạng xếp chồng");
  ok(p._loi.length === 0, "không lỗi trang, lỗi console", p._loi.join(" | "));
  await ctx.close();
}
console.log("== Chuyển Bài sâu / Bài nền trên mẫu 12/08/1994");
{
  const { ctx, p } = await moTrang(b, 1440, "am");
  await vao(p);
  await p.waitForSelector('.bt-nguon [data-nguon="nen"]', { timeout: 15000 });
  await p.locator('.bt-nguon [data-nguon="nen"]').click(); await cho(p, 400);
  ok(await p.locator(".bt-nen-ghi").count() === 1, "bấm Bài nền: hiện ghi chú bài nền");
  ok(await p.locator(".bt-luc-n").count() === 1, "bấm Bài nền: ẩn vòng ngoài Dụng/Hỉ/Kỵ");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator(".bt-le .bt-chip-c").first().click(); await cho(p, 300);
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
  ok(await p.locator(".bt-chay-ai").evaluateAll((els) => els.length === 0 || els.every((e) => e.getBoundingClientRect().height >= 44)), "nút Luận chuyên sâu bằng AI (nếu bật khóa) đạt vùng chạm >= 44 px");
  await p.locator('[data-chuong="c7"]').click(); await cho(p, 300);
  const c7Text = await p.locator("#bt-panel").innerText();
  ok(c7Text.includes("Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."), "Chương 7 có nguyên văn khuyến cáo");
  await p.locator('[data-chuong="van"]').click(); await cho(p, 300);
  ok(await p.locator(".bt-dv tbody tr").count() === 10 && await p.locator(".bt-nam").count() >= 5, "tab Vận trình có đủ 10 Đại vận và >= 5 Lưu niên");
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p, 300);
  await p.locator(".bt-le .bt-chip-c").first().click(); await cho(p, 300);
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
console.log(truot ? `\n${truot} mục trượt, ${dat} đạt` : `\nđạt ${dat}/${dat}`);
process.exit(truot ? 1 : 0);
