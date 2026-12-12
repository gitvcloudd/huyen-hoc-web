// Kiểm tương tác 3 công cụ Mức 3 (/lich-van-nien, /chon-ngay-tot, /xem-tuoi), /ho-so và /phuong-phap trên cổng kiểm.
//   node scripts/kiem/kiem_cong_cu_muc3.mjs
import { chromium, den, moTrang } from "./chung.mjs";

const b = await chromium.launch();
let dat = 0;
let truot = 0;
const ok = (dk, ten, chi = "") => {
  console.log(`${dk ? "  đạt" : "✗ TRƯỢT"}  ${ten}${chi ? " " + chi : ""}`);
  if (dk) dat++;
  else truot++;
};

for (const w of [1440, 390]) {
  console.log(`\n== Khổ ${w}px`);
  const { ctx, p } = await moTrang(b, w, "sang");

  // 1. /lich-van-nien
  await den(p, "/lich-van-nien");
  ok((await p.locator(".alt-gio-o").count()) === 12, "Lịch ngày: đủ 12 canh giờ");
  await p.locator('[role="tab"]', { hasText: "Lịch tháng" }).click();
  await p.waitForSelector(".alt-cal-cell");
  ok((await p.locator(".alt-cal-cell").count()) >= 28, "Lịch tháng: dựng lưới tháng đầy đủ");
  await p.locator(".alt-cal-cell").nth(10).click();
  await p.waitForTimeout(150);
  await p.locator('[role="tab"]', { hasText: "Đổi ngày" }).click();
  await p.waitForSelector(".alt-doi-card");
  for (const [i, v] of ["19", "9", "1990"].entries()) await p.locator(".alt-doi-card").first().locator("select").nth(i).selectOption(v);
  ok(/Canh Ngọ/.test(await p.locator(".alt-doi-res").first().innerText()), "Đổi ngày: 19/09/1990 ra năm Canh Ngọ");
  await p.locator(".alt-doi-card").nth(1).locator("select").nth(0).selectOption("10");
  await p.locator(".alt-doi-card").nth(1).locator("select").nth(1).selectOption("5");
  await p.locator(".alt-doi-card").nth(1).locator("select").nth(2).selectOption("2025");
  await p.locator(".alt-doi-ck input").check();
  await p.waitForTimeout(100);
  ok(/không có tháng 5 nhuận/.test(await p.locator(".alt-doi-card").nth(1).innerText()), "Đổi ngày: báo lỗi tháng nhuận không có");

  // 2. /chon-ngay-tot
  await den(p, "/chon-ngay-tot");
  await p.locator(".alt-viec-pills button", { hasText: "Cưới hỏi" }).click();
  await p.waitForTimeout(150);
  const thuTu = await p.locator(".alt-ngay-item").evaluateAll((es) =>
    es.map((e) => ({
      muc: e.querySelector(".alt-muc-pill")?.textContent?.trim() || "",
      ngay: Number(e.querySelector(".alt-ngay-so")?.textContent?.trim() || 0),
    })),
  );
  const bacMuc = { "Rất thuận": 0, "Cân nhắc": 1, "Nên tránh": 2 };
  const dungThuTu =
    thuTu.length >= 28 &&
    thuTu.every((x, i) => {
      if (!(x.muc in bacMuc)) return false;
      if (i === 0) return true;
      const t = thuTu[i - 1];
      return bacMuc[t.muc] < bacMuc[x.muc] || (bacMuc[t.muc] === bacMuc[x.muc] && t.ngay < x.ngay);
    });
  ok(dungThuTu, "Chọn ngày tốt: xếp Rất thuận lên đầu, tiếp Cân nhắc rồi Nên tránh (cùng nhóm tăng theo ngày)");
  await p.locator(".alt-filter-box .ck input").check();
  await p.waitForTimeout(150);
  const pills = await p.locator(".alt-muc-pill").allInnerTexts();
  ok(pills.every((x) => x === "Rất thuận"), "Chọn ngày tốt: bật lọc chỉ hiện ngày Rất thuận");

  // 3. /xem-tuoi
  await den(p, "/xem-tuoi");
  ok(await p.locator(".alt-note-box").isVisible() && (await p.locator(".alt-xt-card").count()) === 4, "Xem tuổi: đủ 4 khối và hộp chú thích dân gian");
  await p.locator(".alt-gt-group button", { hasText: "Nữ" }).click();
  await p.waitForTimeout(150);
  ok(/Sao /.test(await p.locator(".alt-xt-card").nth(1).innerText()), "Xem tuổi: đổi Nam/Nữ cập nhật sao Cửu diệu");

  // 4. /ho-so
  await den(p, "/ho-so/kiemhosomuc3x/tu-vi#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026&ten=Ho+So+Thu");
  await p.waitForSelector("#ch .cell", { state: "attached" });
  await den(p, "/ho-so");
  await p.fill("#hs-tim", "19/9/1990");
  await p.waitForTimeout(150);
  ok((await p.locator(".alt-hs-item").count()) >= 1, "Hồ sơ: tìm được hồ sơ vừa lập");

  // 5. /phuong-phap
  await den(p, "/phuong-phap");
  ok(/Tân Biên/.test(await p.locator(".alt-pp-card").innerText()) && (await p.locator(".alt-pp-ver .pb").count()) === 1, "Phương pháp: đủ nguồn sách và dòng phiên bản");

  const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(tran <= 0, `khổ ${w}px không tràn ngang`, `${tran}px`);
  ok(p._loi.length === 0, `khổ ${w}px không có lỗi console/pageerror`, p._loi.join(" | "));
  await ctx.close();
}

await b.close();
console.log(truot ? `\n${truot} mục trượt, ${dat} đạt` : `\nđạt ${dat}/${dat}`);
process.exit(truot ? 1 : 0);
