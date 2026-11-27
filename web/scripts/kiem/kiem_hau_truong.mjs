// Kiểm phần hậu trường (docs/thiet_ke/YEU_CAU_HAU_TRUONG.md mục 5, YEU_CAU_VIEC2B.md) trên bản dựng ở cổng 3100.
//   node scripts/kiem/kiem_hau_truong.mjs [nhóm,...]      nhóm: a1 a2 a3 a4 a5 a6 a7 … (mặc định: tất cả)
// Mọi lá số ở đây là lá số giả.
import os from "node:os";
import path from "node:path";
import { BASE, chromium, den, moTrang } from "./chung.mjs";

const chon = (process.argv[2] || "").split(",").filter(Boolean);
const lam = (n) => !chon.length || chon.includes(n);
const b = await chromium.launch();
let truot = 0, dat = 0;
const ok = (dk, ten, chi = "") => { console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}${chi ? " " + chi : ""}`); if (dk) dat++; else truot++; };
const cho = (p, ms = 300) => p.waitForTimeout(ms);
const hashCua = (p) => p.evaluate(() => Object.fromEntries(new URLSearchParams(location.hash.slice(1))));

if (lam("a1")) {
  console.log("== A1. Năm xem theo ngày hiện tại (giờ Việt Nam), quanh Lập Xuân và Tết 2027");
  // Lập Xuân 2027: 04/02 08:46; Tết Đinh Mùi: 06/02/2027.
  const CA = [["2027-02-03T05:00:00Z", "Bính Ngọ", 2026, "Bính Ngọ", 2026], ["2027-02-05T05:00:00Z", "Đinh Mùi", 2027, "Bính Ngọ", 2026], ["2027-02-10T05:00:00Z", "Đinh Mùi", 2027, "Đinh Mùi", 2027]];
  for (const [luc, btCC, btNam, tvCC, tvNam] of CA) {
    const { ctx, p } = await moTrang(b, 1440, "sang");
    await ctx.clock.setFixedTime(new Date(luc));
    await den(p, "/ho-so/kiemnamxemtv/tu-vi#l=duong&d=1990-09-19&g=nam&gio=20:00");
    await p.waitForSelector("#ch .cell"); await cho(p);
    const tv = await p.evaluate(() => ({ cc: document.querySelector(".vc-nien .cards button.now span")?.textContent || "", nam: document.querySelector(".vc-nien .cards button.now b")?.textContent || "" }));
    const h1 = await hashCua(p);
    ok(tv.cc === tvCC && +tv.nam === tvNam && +h1.nx === tvNam, `Tử Vi lúc ${luc.slice(0, 10)}: năm xem ${tvNam} ${tvCC}, đường dẫn có nx`, JSON.stringify({ ...tv, nx: h1.nx }));
    await den(p, "/ho-so/kiemnamxembt/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20");
    await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p);
    const bt = await p.evaluate(() => ({ cc: document.querySelector(".bt-tv-nien .bt-v.now .bt-cc")?.textContent || "", nam: document.querySelector(".bt-tv-nien .bt-v.now small")?.textContent || "" }));
    const h2 = await hashCua(p);
    ok(bt.cc === btCC && +bt.nam === btNam && +h2.nx === btNam, `Bát tự lúc ${luc.slice(0, 10)}: năm xem ${btNam} ${btCC}, đường dẫn có nx`, JSON.stringify({ ...bt, nx: h2.nx }));
    await ctx.close();
  }
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await ctx.clock.setFixedTime(new Date("2027-03-01T05:00:00Z"));
  await den(p, "/ho-so/kiemnamxembt/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026");
  await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p);
  ok(await p.evaluate(() => document.querySelector(".bt-tv-nien .bt-v.now small")?.textContent) === "2026", "đường dẫn có nx=2026 thì mở đúng năm 2026 dù đồng hồ đã sang 2027");
  await den(p, "/lap-la-so"); await cho(p);
  ok(await p.evaluate(() => document.querySelector('[aria-label="Năm sinh"] option[value="2027"]') !== null), "danh sách năm ở trang nhập chạy tới năm hiện tại (2027)");
  await ctx.close();
}

if (lam("a2")) {
  console.log("== A2. Thông tin sinh không đi lên máy chủ");
  const { ctx, p } = await moTrang(b, 1440, "sang");
  const yc = [];
  p.on("request", (r) => yc.push({ url: r.url(), body: r.postData() || "", method: r.method() }));
  await den(p, "/lap-la-so?mon=bat-tu");
  await p.selectOption('[aria-label="Năm sinh"]', "1994"); await p.selectOption('[aria-label="Tháng sinh"]', "8"); await p.selectOption('[aria-label="Ngày sinh"]', "12");
  await p.selectOption('[aria-label="Giờ sinh"]', "7"); await p.selectOption('[aria-label="Phút"]', "20");
  await p.fill("#ten", "Thử Riêng Tư"); await p.fill("#noi", "Thành phố Huế");
  await p.locator(".sx button", { hasText: "Nữ" }).click();
  await p.locator(".go").click();
  await p.waitForURL(/\/ho-so\/[a-z2-9]{12}\/bat-tu#/); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 800);
  await p.locator(".mon-sw a", { hasText: "Tử Vi" }).click(); await p.waitForSelector("#ch .cell"); await cho(p, 500);
  const BAN = ["1994-08-12", "1994-8-12", "07:20", "07%3A20", "Th%E1%BB%AD", "Thử", "Riêng", "Hu%E1%BA%BF", "Huế"];
  const lo = yc.filter((r) => BAN.some((x) => r.url.includes(x)));
  ok(!lo.length, "không yêu cầu mạng nào có ngày sinh, giờ sinh, tên, nơi sinh trong đường dẫn", lo.map((r) => r.url).slice(0, 3).join(" | "));
  const tinh = yc.filter((r) => r.method === "POST" && r.url.includes("/api/bat-tu"));
  ok(tinh.length >= 1 && tinh.every((r) => !/Thử|Riêng|Huế|"ten"|"noi"/.test(r.body)), "POST /api/bat-tu chỉ gửi ngày giờ, giới, lịch; không gửi tên, nơi sinh", tinh.map((r) => r.body).join(" | "));
  const khac = yc.filter((r) => r.body && !r.url.includes("/api/bat-tu") && /1994|Thử|Huế/.test(r.body));
  ok(!khac.length, "không yêu cầu nào khác mang thông tin sinh trong thân", khac.map((r) => r.url).join(" | "));
  const href = await p.evaluate(() => location.href);
  ok(!href.includes("?") && !/ten=|noi=/.test(href), "đường dẫn đang mở không có phần ?…, không có tên, nơi sinh", href.replace(BASE, ""));
  ok(await p.evaluate(() => !/Thử|Riêng/.test(document.title)), "tiêu đề tab dùng ngày sinh, không dùng tên", await p.title());
  const dt = await p.evaluate(() => document.querySelector(".dt small")?.textContent || "");
  ok(dt === "Thử Riêng Tư", "người lập vẫn thấy tên (lấy từ danh sách trong trình duyệt)", dt);
  // Đường dẫn cũ dạng ?…
  await den(p, "/ho-so/kiemduongcux/tu-vi?l=duong&d=1990-09-19&g=nam&gio=20:00&ten=T%C3%AAn+C%C5%A9&noi=H%C3%A0+N%E1%BB%99i");
  await p.waitForSelector("#ch .cell"); await cho(p, 500);
  const cu = await p.evaluate(() => ({ href: location.href, ten: document.querySelector(".dt small")?.textContent || "", ds: localStorage.getItem("hh-ho-so") || "" }));
  ok(!cu.href.includes("?") && cu.href.includes("#l=duong&d=1990-09-19") && !/ten=|noi=/.test(cu.href), "đường dẫn cũ ?… mở được, rồi đổi sang # không có tên", cu.href.replace(BASE, ""));
  ok(cu.ten === "Tên Cũ" && cu.ds.includes("Tên Cũ"), "tên trong đường dẫn cũ được giữ vào danh sách của trình duyệt này");
  await ctx.close();
  // Mở đường dẫn chia sẻ ở trình duyệt khác: không có tên
  const k = await moTrang(b, 1440, "sang");
  await den(k.p, cu.href.replace(BASE, ""));
  await k.p.waitForSelector("#ch .cell"); await cho(k.p);
  ok(await k.p.evaluate(() => (document.querySelector(".dt small")?.textContent || "") === ""), "trình duyệt khác mở đường dẫn: ra đúng lá số, không có tên");
  await k.ctx.close();
}

if (lam("a6")) {
  console.log("== A6. Trang nhập để trống, bắt buộc chọn");
  const { ctx, p } = await moTrang(b, 1440, "am");
  await den(p, "/lap-la-so");
  const dau = await p.evaluate(() => ["Năm sinh", "Tháng sinh", "Ngày sinh", "Giờ sinh"].map((l) => document.querySelector(`[aria-label="${l}"]`).value));
  ok(dau.every((x) => x === "") && await p.locator('.sx [aria-pressed="true"]').count() === 0, "năm, tháng, ngày, giờ, giới tính để trống", dau.join(","));
  await p.locator(".go").click(); await cho(p);
  let s = await p.evaluate(() => ({ loi: document.querySelector("#loi-nhap").textContent, tieu: document.activeElement?.getAttribute("aria-label"), inv: document.querySelector('[aria-label="Năm sinh"]').getAttribute("aria-invalid") }));
  ok(s.loi === "Chọn năm sinh." && s.tieu === "Năm sinh" && s.inv === "true", "bấm Lập khi chưa chọn: báo ở ô năm, tiêu điểm nhảy vào ô đó", JSON.stringify(s));
  ok(p.url().includes("/lap-la-so"), "không lập lá số khi thiếu");
  await p.selectOption('[aria-label="Năm sinh"]', "1990"); await p.selectOption('[aria-label="Tháng sinh"]', "2"); await p.selectOption('[aria-label="Ngày sinh"]', "30");
  await p.locator(".go").click(); await cho(p);
  s = await p.evaluate(() => ({ loi: document.querySelector("#loi-nhap").textContent, tieu: document.activeElement?.getAttribute("aria-label") }));
  ok(s.loi === "Tháng 2 năm 1990 không có ngày 30." && s.tieu === "Ngày sinh", "dương lịch: báo ngày không có thật, tiêu điểm vào ô ngày", s.loi);
  await p.locator(".tg button", { hasText: "Âm lịch" }).click(); await p.selectOption('[aria-label="Tháng sinh"]', "1");
  await p.locator(".go").click(); await cho(p);
  s = await p.evaluate(() => document.querySelector("#loi-nhap").textContent);
  ok(s === "Tháng 1 âm lịch năm 1990 chỉ có 29 ngày.", "âm lịch: báo ngày 30 của tháng thiếu", s);
  await p.selectOption('[aria-label="Năm sinh"]', "2025"); await p.selectOption('[aria-label="Tháng sinh"]', "5"); await p.selectOption('[aria-label="Ngày sinh"]', "10");
  await p.locator(".ck input").first().check(); await p.locator(".go").click(); await cho(p);
  s = await p.evaluate(() => document.querySelector("#loi-nhap").textContent);
  ok(s === "Năm 2025 âm lịch không có tháng 5 nhuận.", "âm lịch: báo tháng nhuận không có", s);
  await p.locator(".ck input").first().uncheck(); await p.locator(".go").click(); await cho(p);
  s = await p.evaluate(() => ({ loi: document.querySelector("#loi-nhap").textContent, tieu: document.activeElement?.getAttribute("aria-label") }));
  ok(s.loi.startsWith("Chọn giờ sinh") && s.tieu === "Giờ sinh", "thiếu giờ: báo ở ô giờ", s.loi);
  await p.locator(".ck", { hasText: "Không biết giờ sinh" }).locator("input").check(); await p.locator(".go").click(); await cho(p);
  s = await p.evaluate(() => ({ loi: document.querySelector("#loi-nhap").textContent, tieu: document.activeElement?.dataset.o }));
  ok(s.loi === "Chọn giới tính." && s.tieu === "gt", "thiếu giới tính: báo, tiêu điểm vào nút Nam", s.loi);
  ok(await p.locator(".fc-mau a", { hasText: "Xem lá số mẫu" }).count() === 1 && /không phải lá số của bạn/.test(await p.locator(".fc-mau").innerText()), "có lối Xem lá số mẫu, ghi rõ là lá số mẫu");
  ok(!p._loi.length, "không lỗi trang", p._loi.join(" | "));
  await ctx.close();
}

if (lam("a7")) {
  console.log("== A7. Không biết giờ sinh: dòng nhắc trên thanh kết quả");
  for (const mon of ["tu-vi", "bat-tu"]) {
    const { ctx, p } = await moTrang(b, 1440, "toi");
    await den(p, `/ho-so/kiemgioty${mon === "tu-vi" ? "tv" : "bt"}x/${mon}#l=duong&d=1990-09-19&g=nam&chi=0&nx=2026`);
    await p.waitForSelector("#gio-ty"); await cho(p);
    const g = await p.evaluate(() => { const e = document.getElementById("gio-ty"); return { t: e.innerText, an: e.closest("[aria-hidden='true']") !== null, href: e.querySelector("a").getAttribute("href") }; });
    ok(/Lập theo giờ Tý vì chưa rõ giờ sinh/.test(g.t) && !g.an, `${mon}: dòng nhắc giờ Tý, trình đọc màn hình đọc được`);
    ok(g.href.startsWith("/lap-la-so#sua=") && !/ten=/.test(g.href), `${mon}: lối Nhập giờ sinh mở trang nhập với hồ sơ đó`, g.href);
    await p.locator("#gio-ty a").click(); await p.waitForURL(/lap-la-so#sua=/); await cho(p, 500);
    const f = await p.evaluate(() => ({ y: document.querySelector('[aria-label="Năm sinh"]').value, m: document.querySelector('[aria-label="Tháng sinh"]').value, d: document.querySelector('[aria-label="Ngày sinh"]').value, h: document.querySelector('[aria-label="Giờ sinh"]').value, mon: document.querySelector('.mon-chon [aria-pressed="true"]').textContent }));
    ok(f.y === "1990" && f.m === "9" && f.d === "19" && f.h === "", `${mon}: trang nhập điền sẵn ngày, chờ chọn giờ`, JSON.stringify(f));
    await p.selectOption('[aria-label="Giờ sinh"]', "20"); await p.locator(".go").click();
    await p.waitForURL(new RegExp(`/ho-so/kiemgioty${mon === "tu-vi" ? "tv" : "bt"}x/${mon}#.*gio=20`)); await cho(p, 800);
    ok(await p.locator("#gio-ty").count() === 0, `${mon}: lập lại cùng mã hồ sơ, có giờ thì hết dòng nhắc`);
    await ctx.close();
  }
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await den(p, "/ho-so/kiemcogiotvxx/tu-vi#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026"); await p.waitForSelector("#ch .cell");
  ok(await p.locator("#gio-ty").count() === 0, "hồ sơ có giờ thì không có dòng nhắc");
  await ctx.close();
}

if (lam("a3")) {
  console.log("== A3. Đầu HTTP bảo vệ, robots.txt");
  const CAN = { "referrer-policy": "no-referrer", "x-robots-tag": "noindex, nofollow", "x-content-type-options": "nosniff", "content-security-policy": "frame-ancestors 'none'", "permissions-policy": "camera=(), microphone=(), geolocation=()" };
  for (const [ten, init, url] of [["/", undefined, "/"], ["/ho-so/…", undefined, "/ho-so/kiemdauhttpx/tu-vi"], ["/api/bat-tu", { method: "POST", body: "{}", headers: { "content-type": "application/json" } }, "/api/bat-tu"], ["/api/bat-tu/bai", undefined, "/api/bat-tu/bai?ma=kiemdauhttpx"]]) {
    const r = await fetch(BASE + url, init);
    const thieu = Object.entries(CAN).filter(([k, v]) => r.headers.get(k) !== v).map(([k]) => k);
    ok(!thieu.length, `${ten}: đủ năm đầu bảo vệ`, thieu.join(", "));
  }
  const rb = await (await fetch(BASE + "/robots.txt")).text();
  ok(/User-Agent: \*/i.test(rb) && /Disallow: \/\s*$/m.test(rb), "robots.txt chặn tất cả", rb.replace(/\n/g, " | "));
}

if (lam("a4")) {
  console.log("== A4. Trang không tìm thấy, trang lỗi tiếng Việt");
  for (const t of ["sang", "am", "toi"]) {
    const { ctx, p } = await moTrang(b, 1440, t);
    const r = await p.goto(BASE + "/khong-co", { waitUntil: "networkidle" });
    const a = await p.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, lang: document.documentElement.lang, theme: document.documentElement.dataset.theme, lo: [...document.querySelectorAll(".loi-lo a")].map((x) => x.textContent) }));
    ok(r.status() === 404 && a.h1 === "Không có trang này" && a.lang === "vi" && a.theme === t && a.lo.includes("Lập lá số") && a.lo.includes("Trang chủ"), `${t}: /khong-co trả 404, trang tiếng Việt, có lối về`, JSON.stringify({ s: r.status(), ...a }));
    p._loi.length = 0;
    await den(p, "/ho-so/kiemtrangloix/tu-vi?gia=nem#l=duong&d=1990-09-19&g=nam&gio=20:00");
    await cho(p, 500);
    const e = await p.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, nut: document.querySelector(".loi-lo button")?.textContent, ky: /Error|stack|lỗi giả/i.test(document.querySelector("main")?.innerText || ""), theme: document.documentElement.dataset.theme }));
    ok(e.h1 === "Trang gặp lỗi" && e.nut === "Thử lại" && !e.ky && e.theme === t, `${t}: lỗi trong trang kết quả ra trang lỗi tiếng Việt, có Thử lại, không lộ chi tiết kỹ thuật`, JSON.stringify(e));
    await ctx.close();
  }
}

if (lam("a5")) {
  console.log("== A5. Lá số đã lập: không mất âm thầm, xóa, hoàn tác, xuất, nhập");
  const { ctx, p } = await moTrang(b, 1440, "sang", { acceptDownloads: true });
  for (let k = 0; k < 25; k++) { await p.goto(`${BASE}/ho-so/kiemdanhsach${"abcdefghijkmnpqrstuvwxyz2"[k]}x/tu-vi#l=duong&d=1990-09-${String(k + 1).padStart(2, "0")}&g=nam&gio=20:00&nx=2026`); await p.waitForSelector("#ch .cell"); }
  const dem = () => p.evaluate(() => JSON.parse(localStorage.getItem("hh-ho-so") || "[]").length);
  ok(await dem() === 25, "mở 25 hồ sơ thì danh sách còn đủ 25", String(await dem()));
  await p.evaluate(() => localStorage.setItem("hh-moc:kiemdanhsachax", JSON.stringify([{ loai: "Kết hôn", nam: 2019 }])));
  await p.locator(".dl-b").click(); await cho(p);
  await p.locator(".dl-m .ds-x").first().click(); await cho(p);
  ok(await dem() === 24 && await p.locator(".dl-m .ds-bao button", { hasText: "Hoàn tác" }).count() === 1, "xóa một mục: còn 24, có Hoàn tác");
  await p.locator(".dl-m .ds-bao button").click(); await cho(p);
  ok(await dem() === 25, "Hoàn tác: trở lại 25");
  await p.locator(".dl-m .ds-c button", { hasText: "Xóa danh sách" }).click(); await cho(p);
  ok(await dem() === 0 && /Đã xóa danh sách/.test(await p.locator(".dl-m .ds-bao").innerText()), "Xóa danh sách: trống, có dòng Đã xóa · Hoàn tác");
  await p.locator(".dl-m .ds-bao button").click(); await cho(p);
  ok(await dem() === 25, "Hoàn tác sau khi xóa cả danh sách: trở lại đủ 25");
  const tai = p.waitForEvent("download");
  await p.locator(".dl-m .ds-c button", { hasText: "Xuất tệp" }).click();
  const f = await tai; const duong = path.join(os.tmpdir(), `kiem-hau-truong-${Date.now()}.json`); await f.saveAs(duong);
  ok(/^la-so-da-lap-\d{4}-\d{2}-\d{2}\.json$/.test(f.suggestedFilename()), "Xuất tệp tải về JSON", f.suggestedFilename());
  await ctx.close();
  const k2 = await moTrang(b, 1440, "sang");
  await den(k2.p, "/lap-la-so");
  await k2.p.locator(".n-l .ds-c input[type=file]").setInputFiles(duong); await cho(k2.p, 500);
  const sau = await k2.p.evaluate(() => ({ n: JSON.parse(localStorage.getItem("hh-ho-so") || "[]").length, moc: localStorage.getItem("hh-moc:kiemdanhsachax"), bao: document.querySelector(".n-l .ds-bao")?.textContent }));
  ok(sau.n === 25 && /Kết hôn/.test(sau.moc || "") && /25 lá số mới/.test(sau.bao || ""), "nhập tệp ở trình duyệt mới: đủ 25 lá số, kèm mốc tình cảm", JSON.stringify(sau));
  await k2.p.locator(".n-l .ds-c input[type=file]").setInputFiles(duong); await cho(k2.p, 400);
  ok(await k2.p.evaluate(() => JSON.parse(localStorage.getItem("hh-ho-so") || "[]").length) === 25, "nhập lại cùng tệp: gộp, không nhân đôi");
  await k2.ctx.close();
  const k3 = await moTrang(b, 1440, "sang");
  await k3.ctx.addInitScript(() => { Storage.prototype.setItem = function () { throw new Error("chặn"); }; });
  await den(k3.p, "/lap-la-so");
  ok(await k3.p.locator(".ds-chan", { hasText: "Trình duyệt này không lưu được danh sách" }).count() === 1, "trình duyệt chặn bộ nhớ: hiện dòng báo");
  await k3.ctx.close();
}

await b.close();
console.log(truot ? `\n${truot} mục trượt, ${dat} đạt` : `\nđạt ${dat}/${dat}`);
process.exit(truot ? 1 : 0);
