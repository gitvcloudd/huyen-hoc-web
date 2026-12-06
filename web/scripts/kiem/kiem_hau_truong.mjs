// Kiểm phần hậu trường (docs/thiet_ke/YEU_CAU_HAU_TRUONG.md mục 5, YEU_CAU_VIEC2B.md) trên bản dựng ở cổng 3100.
//   node scripts/kiem/kiem_hau_truong.mjs [nhóm,...]      nhóm: a1–a7, b1–b4, b6–b9, tn, ma, chep (mặc định: tất cả)
// Mọi lá số ở đây là lá số giả.
import os from "node:os";
import path from "node:path";
import { BASE, chromium, den, moTrang } from "./chung.mjs";
// Dừng máy chủ phụ cùng các tiến trình con (Windows: taskkill; nơi khác: cả nhóm tiến trình, vì spawn chạy qua shell).
const dungMay = (spawn, may) => { if (process.platform === "win32") spawn("taskkill", ["/pid", String(may.pid), "/T", "/F"]); else { try { process.kill(-may.pid, "SIGTERM"); } catch { may.kill(); } } };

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
    await p.locator("#tl button", { hasText: "Lưu niên" }).click(); await cho(p);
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
  await p.fill("#ten", "Thử Riêng Tư");
  await p.locator(".fc-phu summary").click();
  await p.fill("#noi", "Thành phố Huế");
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
  const nut = await p.evaluate(() => document.querySelector(".go").getBoundingClientRect().bottom);
  ok(nut <= 900, "nút Lập lá số nằm trong khung nhìn đầu 1440x900", `${Math.round(nut)}px`);
  let s = await p.evaluate(() => ({ loi: document.querySelector("#loi-nhap").textContent, tieu: document.activeElement?.getAttribute("aria-label"), inv: document.querySelector('[aria-label="Ngày sinh"]').getAttribute("aria-invalid") }));
  ok(s.loi === "Chọn ngày sinh." && s.tieu === "Ngày sinh" && s.inv === "true", "bấm Lập khi chưa chọn: báo ở ô ngày, tiêu điểm nhảy vào ô đó", JSON.stringify(s));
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

if (lam("b1")) {
  console.log("== B1. Phông chữ Hán tự chứa");
  const { ctx, p } = await moTrang(b, 1440, "am");
  const yc = []; p.on("request", (r) => yc.push(r.url()));
  await den(p, "/ho-so/kiemphonghanx/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026");
  await p.waitForSelector("#ban .bt-o"); await cho(p, 500);
  const f = await p.evaluate(async () => { await document.fonts.ready; const o = document.querySelector("#ban .bt-o"); return { fam: getComputedStyle(o).fontFamily, ok: document.fonts.check('500 28px "VTC Han"', "甲庚子"), nap: [...document.fonts].some((x) => x.family.replace(/"/g, "") === "VTC Han" && x.status === "loaded") }; });
  const tep = yc.find((u) => u.includes("/phong/noto-serif-sc-han-500.woff2"));
  const co = tep ? (await (await fetch(tep)).arrayBuffer()).byteLength : 0;
  ok(f.fam.startsWith('"VTC Han"') && f.ok && f.nap, "ô can chi dùng phông chữ Hán tự chứa, đã nạp", JSON.stringify(f));
  ok(!!tep && co > 0 && co < 30 * 1024, "tệp phông tải từ chính trang, dưới 30 KB", `${co} byte`);
  ok(!yc.some((u) => /fonts\.(googleapis|gstatic)\.com/.test(u)), "không gọi Google Fonts lúc chạy");
  await ctx.close();
}

if (lam("b2")) {
  console.log("== B2. Chia sẻ đường dẫn");
  const { ctx, p } = await moTrang(b, 1440, "sang", { permissions: ["clipboard-read", "clipboard-write"] });
  await den(p, "/lap-la-so?mon=tu-vi");
  await p.selectOption('[aria-label="Năm sinh"]', "1990"); await p.selectOption('[aria-label="Tháng sinh"]', "9"); await p.selectOption('[aria-label="Ngày sinh"]', "19");
  await p.selectOption('[aria-label="Giờ sinh"]', "20"); await p.fill("#ten", "Bạn Thử"); await p.locator(".sx button", { hasText: "Nam" }).click(); await p.locator(".go").click();
  await p.waitForURL(/tu-vi#/); await p.waitForSelector("#ch .cell"); await cho(p, 400);
  await p.locator('[data-tab="tai"]').click(); await cho(p);
  await p.locator(".cs-b").click(); await cho(p);
  ok(/Ai có đường dẫn này đều xem được lá số\./.test(await p.locator(".cs-m").innerText()) && !(await p.locator(".cs-ten input").isChecked()), "có câu nhắc, ô Kèm tên mặc định tắt");
  await p.locator(".cs-go").click(); await cho(p);
  const url = await p.evaluate(() => navigator.clipboard.readText());
  ok(url.includes("#") && !url.includes("?") && !/ten=|noi=/.test(url) && url.includes("c=tai"), "sao chép: đường dẫn có chỗ đang đọc, không có tên", url.replace(BASE, ""));
  await p.locator(".cs-ten input").check(); await p.locator(".cs-go").click(); await cho(p);
  ok(/ten=B%E1%BA%A1n\+Th%E1%BB%AD|ten=Bạn/.test(await p.evaluate(() => navigator.clipboard.readText())), "chọn Kèm tên thì đường dẫn có tên");
  await ctx.close();
  const k = await moTrang(b, 1440, "sang");
  await den(k.p, url.replace(BASE, "")); await k.p.waitForSelector("#ch .cell"); await cho(k.p);
  const s = await k.p.evaluate(() => ({ ten: document.querySelector(".dt small")?.textContent || "", tab: document.querySelector('.tabs [aria-selected="true"]')?.dataset.tab, ngay: document.querySelector(".dt")?.firstChild?.textContent }));
  ok(s.ten === "" && s.tab === "tai" && s.ngay === "19/9/1990", "trình duyệt mới mở đường dẫn: đúng lá số, đúng chương, không có tên", JSON.stringify(s));
  await k.ctx.close();
}

if (lam("b3")) {
  console.log("== B3. Giữ chỗ đang đọc trên đường dẫn");
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await den(p, "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026");
  await p.waitForSelector("#ban .bt-tru"); await p.waitForSelector(".bt-luan .tabs", { timeout: 30000 }).catch(() => {});
  const ls0 = await p.evaluate(() => history.length);
  await p.locator('[data-chuong="c4"]').click(); await p.locator('[data-che="cancu"]').click(); await cho(p);
  const h = await hashCua(p);
  ok(h.c === "tai-chinh" && h.t === "can-cu", "Bát tự: chương và tab căn cứ ghi vào phần #", JSON.stringify(h));
  ok(await p.evaluate(() => history.length) === ls0, "đổi chương không tạo mục lịch sử mới");
  await p.reload({ waitUntil: "networkidle" }); await p.waitForSelector(".bt-luan .tabs", { timeout: 30000 }); await cho(p, 400);
  const s = await p.evaluate(() => ({ c: document.querySelector('.tabs [aria-selected="true"]')?.dataset.chuong, t: document.querySelector('[data-che="cancu"]')?.getAttribute("aria-pressed") }));
  ok(s.c === "c4" && s.t === "true", "tải lại trang: vẫn ở chương Tài chính, tab căn cứ", JSON.stringify(s));
  await den(p, "/ho-so/kiemchodoctvx/tu-vi#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026");
  await p.waitForSelector("#ch .cell");
  await p.locator('#ch .cell[data-i="3"]').click(); await p.locator("#tl button", { hasText: "Lưu niên" }).click(); await cho(p);
  await p.reload({ waitUntil: "networkidle" }); await p.waitForSelector("#ch .cell"); await cho(p, 400);
  const t = await p.evaluate(() => ({ goc: document.querySelector('#ch .cell[data-rel="goc"]')?.dataset.i, tang: document.querySelector('#tl [aria-pressed="true"]')?.textContent }));
  ok(t.goc === "3" && /Lưu niên/.test(t.tang || ""), "Tử Vi: cung đang chọn và tầng thời gian giữ sau khi tải lại", JSON.stringify(t));
  await ctx.close();
}

if (lam("b4")) {
  console.log("== B4. Lưu kết quả bộ tính trong phiên");
  const { ctx, p } = await moTrang(b, 1440, "sang");
  let n = 0; p.on("request", (r) => { if (r.method() === "POST" && r.url().endsWith("/api/bat-tu")) n++; });
  const url = "/ho-so/kiemluuphienx/bat-tu#l=duong&d=1988-03-03&g=nam&gio=09:10";
  await den(p, url); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 600);
  ok(n === 1, "mở lần đầu (chưa có nx): đúng một lần gọi bộ tính", String(n));
  await den(p, "/"); await den(p, url); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 600);
  ok(n === 1, "mở lại trong cùng phiên: không gọi bộ tính lần hai", String(n));
  const xuong = await moTrang(b, 1440, "sang");
  await xuong.ctx.route("**/api/bat-tu", async (r) => { await new Promise((ok2) => setTimeout(ok2, 1500)); await r.continue(); });
  await xuong.p.goto(BASE + "/ho-so/kiemkhungxuong/bat-tu#l=duong&d=1988-03-04&g=nam&gio=09:10");
  await xuong.p.waitForSelector(".bt-xuong", { timeout: 5000 }).catch(() => {});
  const x = await xuong.p.evaluate(() => ({ co: document.querySelectorAll(".bt-xuong .bt-tru").length, nhan: document.querySelector(".bt-xuong")?.getAttribute("aria-label") }));
  ok(x.co === 4 && x.nhan === "Đang lập lá số", "trong lúc chờ: khung xương bốn thẻ trụ", JSON.stringify(x));
  await xuong.ctx.close(); await ctx.close();
}

if (lam("b6")) {
  console.log("== B6. Lỗi máy chủ");
  const post = (body, h = {}) => fetch(BASE + "/api/bat-tu", { method: "POST", headers: { "content-type": "application/json", ...h }, body });
  let r = await post(JSON.stringify({ lich: "duong", d: "1990-02-30", gio: "07:20", gt: "nu", nam_xem: 2026 }));
  let j = await r.json();
  ok(r.status === 400 && j.loi === "Ngày sinh không có trong lịch.", "ngày sai: 400, câu tiếng Việt", `${r.status} ${j.loi}`);
  r = await post(JSON.stringify({ lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", rac: "x".repeat(10 * 1024) }));
  j = await r.json();
  ok(r.status === 413 && j.loi === "Yêu cầu quá lớn.", "thân 10 KB: 413, câu tiếng Việt", `${r.status} ${j.loi}`);
  r = await post("{không phải json");
  ok(r.status === 400 && (await r.json()).loi === "Yêu cầu không hợp lệ.", "thân không phải JSON: 400");
  r = await post(JSON.stringify({ lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026, tz: "abc" }));
  j = await r.json();
  ok(r.status === 400 && !/Traceback|engine|bazi_calc|\\\\/.test(JSON.stringify(j)), "lỗi nhập không lộ đường dẫn máy, tên script", `${r.status} ${j.loi}`);
  // Giả Python treo: chạy thêm một máy chủ ở cổng trống với BAT_TU_SCRIPT trỏ tới tệp ngủ 120 giây, hạn chờ 3 giây.
  const { spawn } = await import("node:child_process");
  const { createServer } = await import("node:net");
  const congTreo = await new Promise((res) => { const s = createServer(); s.listen(0, "127.0.0.1", () => { const a = s.address(); s.close(() => res(a.port)); }); });
  const may = spawn(`npx next start -p ${congTreo}`, { cwd: process.cwd(), shell: true, env: { ...process.env, BAT_TU_SCRIPT: "scripts/kiem/gia/py_treo.py", BAT_TU_HAN_CHO_MS: "3000" }, detached: process.platform !== "win32" });
  let san = false; may.stdout.on("data", (d) => { if (/ready/i.test(String(d))) san = true; });
  for (let k = 0; k < 80 && !san; k++) await new Promise((x) => setTimeout(x, 250));
  const t0 = Date.now();
  r = await fetch(`http://localhost:${congTreo}/api/bat-tu`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026 }) });
  j = await r.json(); const ms = Date.now() - t0;
  ok(r.status === 504 && /quá lâu/.test(j.loi) && ms < 10000, "Python treo: dừng sau hạn chờ, 504, câu tiếng Việt", `${r.status} ${j.loi} ${ms} ms`);
  dungMay(spawn, may);
}

if (lam("b7")) {
  console.log("== B7. Biểu tượng, manifest, theme-color, Open Graph");
  const html = await (await fetch(BASE + "/ho-so/kiemogxxxxx/bat-tu")).text();
  const og = [...html.matchAll(/<meta (?:property|name)="(og:[^"]+|twitter:[^"]+)" content="([^"]*)"/g)].map((m) => `${m[1]}=${m[2]}`);
  ok(og.some((x) => x === "og:title=Vấn Thiên Các") && og.some((x) => /og:image=.*\/og\.png/.test(x)) && !og.some((x) => /\d{4}-\d{2}-\d{2}|1994/.test(x)), "Open Graph chỉ có tên trang và ảnh chung", og.join(" | "));
  const mf = await (await fetch(BASE + "/manifest.webmanifest")).json();
  ok(mf.name === "Vấn Thiên Các" && mf.icons?.length === 2 && !!mf.background_color, "manifest có tên, màu nền, biểu tượng");
  for (const u of ["/icon.png", "/apple-icon.png", "/favicon.ico", "/og.png"]) { const r = await fetch(BASE + u); ok(r.ok && (await r.arrayBuffer()).byteLength > 0, `có ${u}`); }
  const { ctx, p } = await moTrang(b, 1440, "toi");
  await den(p, "/");
  ok(await p.evaluate(() => document.querySelector('meta[name="theme-color"]')?.getAttribute("content")) === "#17191D", "theme-color theo theme Tối");
  await ctx.close();
}

if (lam("b9")) {
  console.log("== B9. Múi giờ giờ sinh, giờ Tý");
  const { ctx, p } = await moTrang(b, 1440, "sang");
  const tl = []; p.on("response", async (r) => { if (r.request().method() === "POST" && r.url().endsWith("/api/bat-tu")) { try { tl.push({ body: r.request().postData(), j: await r.json() }); } catch { /* bỏ qua */ } } });
  await den(p, "/lap-la-so?mon=bat-tu");
  await p.selectOption('[aria-label="Năm sinh"]', "1970"); await p.selectOption('[aria-label="Tháng sinh"]', "5"); await p.selectOption('[aria-label="Ngày sinh"]', "10");
  await p.selectOption('[aria-label="Giờ sinh"]', "10"); await p.locator('[aria-labelledby="gtL"] button', { hasText: "Nam" }).click(); await cho(p);
  ok(await p.locator('[aria-labelledby="mienL"]').count() === 1, "sinh 1970 ở Việt Nam: hỏi miền");
  await p.locator('[aria-labelledby="mienL"] button', { hasText: "Miền Nam" }).click(); await cho(p);
  ok(/miền Nam chạy theo UTC\+8\. Đổi giờ sinh về UTC\+7\?/.test(await p.locator(".mg-canh").innerText()), "Sài Gòn 1970: cảnh báo UTC+8, có nút đổi");
  ok(await p.evaluate(() => document.querySelector('[aria-label="Giờ sinh"]').value) === "10", "giờ sinh chưa tự đổi");
  await p.locator('[aria-labelledby="mienL"] button', { hasText: "Miền Bắc" }).click(); await cho(p);
  ok(await p.locator(".mg-canh").count() === 0, "Hà Nội 1970: không cảnh báo");
  await p.locator(".go").click(); await p.waitForURL(/bat-tu#/); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 500);
  const v1 = tl.at(-1)?.j?.phieu ? JSON.parse(tl.at(-1).j.phieu).dau_vao : {};
  ok(v1.mui_gio === "UTC+7" && /"mien":"bac"/.test(tl.at(-1)?.body || ""), "lập được Bát tự cho người sinh 1970 (trước đây báo lỗi), bộ tính nhận miền Bắc", JSON.stringify(v1));
  await den(p, "/lap-la-so?mon=bat-tu");
  await p.selectOption('[aria-label="Năm sinh"]', "1990"); await p.selectOption('[aria-label="Tháng sinh"]', "1"); await p.selectOption('[aria-label="Ngày sinh"]', "10");
  await p.selectOption('[aria-label="Giờ sinh"]', "10"); await p.locator(".sx button", { hasText: "Nữ" }).click();
  await p.locator(".fc-phu summary").click();
  await p.locator(".ck", { hasText: "Sinh ở nước ngoài" }).locator("input").check(); await p.selectOption("#vung", "Europe/Paris"); await cho(p);
  ok(/UTC\+1\./.test(await p.locator(".mg-r").first().innerText()), "sinh ở Paris: trang ghi giờ đồng hồ lúc đó là UTC+1");
  await p.locator(".go").click(); await p.waitForURL(/bat-tu#.*tz=1/); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 500);
  const v = tl.at(-1)?.j?.phieu ? JSON.parse(tl.at(-1).j.phieu).dau_vao : {};
  ok(v.mui_gio === "UTC+1" && v.gio_UTC === "10/01/1990 09:00", "bộ tính nhận múi giờ Paris: 10:00 giờ Paris là 09:00 UTC", JSON.stringify(v));
  await den(p, "/ho-so/kiemgiotyhaiba/bat-tu#l=duong&d=1990-09-19&g=nam&gio=23:30&nx=2026");
  await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p, 400);
  const btNgay = await p.evaluate(() => { const t = document.querySelector('.bt-tru[data-tru="ngay"]'); return [...t.querySelectorAll(".bt-ten")].map((x) => x.textContent).join(" "); });
  await den(p, "/ho-so/kiemgiotyhaiba/tu-vi#l=duong&d=1990-09-19&g=nam&gio=23:30&nx=2026");
  await p.waitForSelector("#ch .cell"); await cho(p, 300);
  const tvNgay = await p.evaluate(() => [...document.querySelectorAll(".cn-tt .tutru td")].map((x) => x.textContent.trim()));
  // Ô giữa lá số Tử Vi ghi tứ trụ dạng "CanhNgọ, ẤtDậu, ĐinhHợi, CanhTý" (năm, tháng, ngày, giờ): so cột ngày.
  ok(btNgay === "Đinh Hợi" && tvNgay[2]?.replace(/\s+/g, "") === "ĐinhHợi", "23:30 ra cùng ngày can chi ở hai môn (Đinh Hợi)", `${btNgay} | ${tvNgay.join(", ")}`);
  await den(p, "/lap-la-so");
  ok(/đổi ngày lúc 0:00/.test(await p.locator(".gio-chu").innerText()), "trang nhập ghi rõ cách tính giờ Tý");
  await ctx.close();
}

if (lam("b8")) {
  console.log("== B8. Trình duyệt trong ứng dụng");
  const { ctx, p } = await moTrang(b, 390, "sang", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Zalo iOS/481" });
  await den(p, "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026");
  await p.locator("#mt-laso").click(); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await cho(p);
  ok(/Mở bằng trình duyệt/.test(await p.locator(".lcol .ud-note").innerText().catch(() => "")), "mở trong Zalo: có hướng dẫn mở bằng trình duyệt cạnh nút tải");
  await ctx.close();
  const k = await moTrang(b, 390, "sang");
  await den(k.p, "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026"); await k.p.locator("#mt-laso").click(); await cho(k.p, 500);
  ok(await k.p.locator(".ud-note").count() === 0, "trình duyệt thường: không có dòng hướng dẫn");
  await k.ctx.close();
}

if (lam("tn")) {
  console.log("== Trợ năng: lối bỏ qua, đọc tên chữ căn cứ");
  const { ctx, p } = await moTrang(b, 1440, "sang");
  await den(p, "/lap-la-so");
  await p.keyboard.press("Tab");
  const a = await p.evaluate(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); return { t: e.textContent, x: r.left, href: e.getAttribute("href"), dich: !!document.getElementById("noi-dung") }; });
  ok(a.t === "Bỏ qua, tới nội dung" && a.x >= 0 && a.href === "#noi-dung" && a.dich, "trang nhập: phím Tab đầu tiên tới lối bỏ qua, hiện ra, có đích", JSON.stringify(a));
  await den(p, "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026");
  await p.waitForSelector(".bt-luan .tabs", { timeout: 30000 });
  await p.keyboard.press("Tab");
  const k = await p.evaluate(() => [document.activeElement.textContent, document.activeElement.getAttribute("href")]);
  ok(k[0] === "Tới lá số" && k[1] === "#lcol", "trang kết quả: lối Tới lá số, Tới phần luận", k.join(" "));
  await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c1"]').click(); await cho(p);
  await p.locator(".bt-le .bt-chip-c", { hasText: "C3" }).first().click(); await cho(p);
  const doc = await p.evaluate(() => document.querySelector(".bt-khay .sr[role=status]")?.textContent || "");
  ok(/^Căn cứ trên lá số: .*trụ (Năm|Tháng|Ngày|Giờ)/.test(doc), "bấm chip căn cứ: vùng aria-live đọc tên các chữ", doc);
  await ctx.close();
}

if (lam("ma")) {
  console.log("== Lớp mã vào trang (máy chủ riêng ở cổng 3102, mã sinh ngẫu nhiên lúc kiểm)");
  const { spawn } = await import("node:child_process");
  const { randomBytes } = await import("node:crypto");
  const MA = randomBytes(9).toString("base64url");
  const may = spawn("npx next start -p 3102", { cwd: process.cwd(), shell: true, env: { ...process.env, MA_VAO_TRANG: MA }, detached: process.platform !== "win32" });
  let san = false; may.stdout.on("data", (d) => { if (/ready/i.test(String(d))) san = true; });
  for (let k = 0; k < 80 && !san; k++) await new Promise((x) => setTimeout(x, 250));
  const G = "http://localhost:3102";
  let r = await fetch(G + "/", { redirect: "manual" });
  ok(r.status === 307 && /\/vao$/.test(r.headers.get("location") || ""), "chưa có mã: trang chủ chuyển tới /vao", `${r.status} ${r.headers.get("location")}`);
  r = await fetch(G + "/ho-so/kiemmavaotrang/bat-tu", { redirect: "manual" });
  ok(r.status === 307 && (r.headers.get("location") || "").includes("/vao?tiep=%2Fho-so%2Fkiemmavaotrang%2Fbat-tu"), "trang kết quả chuyển tới /vao, nhớ chỗ định mở", r.headers.get("location") || "");
  r = await fetch(G + "/api/bat-tu/bai?ma=kiemmavaotrang");
  ok(r.status === 401 && (await r.json()).loi === "Cần mã vào trang.", "/api/* bị chặn: 401");
  r = await fetch(G + "/api/bat-tu", { method: "POST", body: "{}" });
  ok(r.status === 401, "POST /api/bat-tu bị chặn: 401");
  r = await fetch(G + "/robots.txt");
  ok(r.status === 200, "robots.txt không bị chặn");
  r = await fetch(G + "/vao");
  ok(r.status === 200 && /Nhập mã vào trang/.test(await r.text()), "trang nhập mã mở được");
  r = await fetch(G + "/api/vao", { method: "POST", body: JSON.stringify({ ma: "sai-ma" }) });
  ok(r.status === 401 && /Mã chưa đúng/.test((await r.json()).loi) && !r.headers.get("set-cookie"), "mã sai: 401, câu báo, không đặt cookie");
  r = await fetch(G + "/api/vao", { method: "POST", body: JSON.stringify({ ma: MA }) });
  const ck = r.headers.get("set-cookie") || "";
  ok(r.status === 200 && /HttpOnly/i.test(ck) && /Secure/i.test(ck) && /SameSite=Lax/i.test(ck) && /Max-Age=2592000/.test(ck) && !ck.includes(MA), "mã đúng: cookie HttpOnly, Secure, SameSite=Lax, hạn 30 ngày, không chứa mã", ck.replace(/=([0-9a-f]{8})[0-9a-f]+/, "=$1…"));
  const cookie = ck.split(";")[0];
  r = await fetch(G + "/api/bat-tu/bai?ma=kiemmavaotrang", { headers: { cookie } });
  ok(r.status === 200, "có cookie: /api/* trả lời");
  // Luồng trên trình duyệt: mở đường dẫn có phần #, nhập mã, quay về đúng lá số
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
  await p.goto(G + "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026", { waitUntil: "networkidle" });
  ok(p.url().includes("/vao?tiep=") && p.url().includes("#l=duong&d=1994-08-12"), "trình duyệt: chuyển tới /vao, giữ phần #", p.url().replace(G, ""));
  await p.fill("#ma-vao", "sai-ma"); await p.locator(".vao-f .go").click(); await p.waitForTimeout(1200);
  ok(/Mã chưa đúng/.test(await p.locator("#vao-loi").innerText()), "trình duyệt: mã sai thì báo");
  await p.fill("#ma-vao", MA); await p.locator(".vao-f .go").click();
  await p.waitForURL(/\/ho-so\/maubattugia94\/bat-tu#l=duong/, { timeout: 15000 }).catch(() => {});
  await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }).catch(() => {});
  ok(await p.locator("#ban .bt-tru").count() === 4, "trình duyệt: mã đúng thì vào đúng lá số", p.url().replace(G, ""));
  await ctx.close();
  dungMay(spawn, may);
}

if (lam("chep")) {
  console.log("== Bản chép bộ tính trong web/bo-tinh & API Hỏi AI");
  const r = await fetch(BASE + "/api/bat-tu", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026 }) });
  const j = await r.json();
  ok(r.ok && j.phien_ban?.nguon === "ban-chep" && j.phien_ban?.goi === "R12.5" && j.phien_ban?.sha256 === "d1f91353", "bản dựng gọi bộ tính trong bản chép web/bo-tinh/bat_tu", JSON.stringify(j.phien_ban));
  const rBad = await fetch(BASE + "/api/hoi-ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cau: "   " }) });
  ok(rBad.status === 400, "POST /api/hoi-ai rỗng trả 400", String(rBad.status));
  const rAi = await fetch(BASE + "/api/hoi-ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cau: "Tổng quan lá số này nổi bật điểm gì?", mon: "bat-tu", ngu_canh: "Nhật chủ Canh Kim sinh tháng Thân." }) });
  const jAi = await rAi.json();
  ok(rAi.ok && (jAi.chua_bat === true || (typeof jAi.tra_loi === "string" && jAi.tra_loi.length > 20)), "POST /api/hoi-ai trả lời hợp lệ (hoặc chua_bat khi thiếu khóa)", JSON.stringify(Object.keys(jAi)));
  const rBuocSai = await fetch(BASE + "/api/bat-tu/buoc", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ma: "../sai" }) });
  ok(rBuocSai.status === 400, "POST /api/bat-tu/buoc mã sai trả 400", String(rBuocSai.status));
  const rBuocTepLa = await fetch(BASE + "/api/bat-tu/buoc", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ma: "kiembuocvercel", hs: { lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026 }, tep_da_co: { "../etc/passwd": "x" } }),
  });
  ok(rBuocTepLa.status === 400, "POST /api/bat-tu/buoc chặn khóa tệp ngoài danh sách trắng", String(rBuocTepLa.status));
}

await b.close();
console.log(truot ? `\n${truot} mục trượt, ${dat} đạt` : `\nđạt ${dat}/${dat}`);
process.exit(truot ? 1 : 0);
