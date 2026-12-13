// Kiểm hệ thống chiều sâu liền mạch R16 (Trường Quyển Sương Ngọc & Tinh Hà Sơn Lam).
//   node scripts/kiem/kiem_r16.mjs [thu_muc_anh]
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { BASE, BAT_TU, TU_VI, chromium } from "./chung.mjs";

const dir = process.argv[2] ? path.resolve(process.argv[2]) : null;
if (dir) fs.mkdirSync(dir, { recursive: true });

const b = await chromium.launch();
let dat = 0;
const ok = (ten, chi = "") => {
  dat++;
  console.log(`  đạt  ${ten}${chi ? " " + chi : ""}`);
};

async function mo(w, theme, reducedMotion = "no-preference") {
  const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion, deviceScaleFactor: 1 });
  await ctx.addInitScript((t) => {
    localStorage.setItem("hh-theme", t);
    sessionStorage.setItem("hh-khai-mon", "1");
  }, theme);
  const p = await ctx.newPage();
  const loi = [];
  p.on("pageerror", (e) => loi.push(e.message));
  p.on("console", (m) => { if (m.type() === "error") loi.push(m.text()); });
  return { ctx, p, loi };
}

async function den(p, u) {
  await p.goto(BASE + u, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(220);
}

try {
  for (const theme of ["sang", "toi"]) {
    const { ctx, p, loi } = await mo(1440, theme);
    try {
      // 1. Trang chủ: #vtc-world cố định + 0 cắt màu giữa Hero / Song Quyển / Nhật Lịch
      await den(p, "/");
      const home = await p.evaluate(() => {
        const w = document.getElementById("vtc-world");
        const ws = w ? getComputedStyle(w) : null;
        const img = w?.querySelector(".vtc-w-img");
        const nav = getComputedStyle(document.querySelector(".alt-nav-bar"));
        const pg = getComputedStyle(document.querySelector(".alt-page"));
        const cal = getComputedStyle(document.querySelector(".home-calendar"));
        const book = getComputedStyle(document.querySelector(".book-card"));
        return {
          worldPos: ws?.position,
          imgBg: img ? getComputedStyle(img).backgroundImage : "",
          pageIso: pg.isolation,
          pageBg: pg.backgroundColor,
          calBg: cal.backgroundColor,
          calBt: cal.borderTopWidth,
          navBlur: nav.backdropFilter || nav.webkitBackdropFilter,
          bookBlur: book.backdropFilter || book.webkitBackdropFilter,
        };
      });
      assert.equal(home.worldPos, "fixed");
      assert.match(home.imgBg, /nen-lam-ngoc-(sang|toi)\.webp/);
      assert.equal(home.pageIso, "auto");
      assert.equal(home.pageBg, "rgba(0, 0, 0, 0)");
      assert.equal(home.calBg, "rgba(0, 0, 0, 0)");
      assert.equal(home.calBt, "0px");
      assert.match(home.navBlur, /blur\(/);
      assert.match(home.bookBlur, /blur\(/);
      ok(`Trang chủ (${theme}): 1 bầu sơn thủy xuyên trang, 0 cắt màu Nhật lịch, kính mờ bật`);

      if (dir) {
        await p.evaluate(() => {
          const el = document.querySelector(".home-calendar");
          if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 380), behavior: "instant" });
        });
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        await p.waitForTimeout(180);
        await p.screenshot({ path: path.join(dir, `01-trang-chu-${theme}.jpg`), quality: 90 });
      }

      // 2. Chọn ngày tốt: 0 cắt màu Header -> Tiêu đề -> Bộ lọc -> Danh sách + pointer spotlight hoạt động
      await den(p, "/chon-ngay-tot");
      const cnt = await p.evaluate(() => {
        const hd = getComputedStyle(document.querySelector(".alt-tc-head"));
        const st = getComputedStyle(document.querySelector(".alt-util-stage"));
        const rs = getComputedStyle(document.querySelector(".alt-util-res"));
        const bx = getComputedStyle(document.querySelector(".alt-filter-box"));
        const it = getComputedStyle(document.querySelector(".alt-ngay-item"));
        return {
          hdBg: hd.backgroundColor,
          hdBb: hd.borderBottomWidth,
          stBg: st.backgroundColor,
          rsBg: rs.backgroundColor,
          bxBlur: bx.backdropFilter || bx.webkitBackdropFilter,
          itBlur: it.backdropFilter || it.webkitBackdropFilter,
        };
      });
      assert.equal(cnt.hdBg, "rgba(0, 0, 0, 0)");
      assert.equal(cnt.hdBb, "0px");
      assert.equal(cnt.stBg, "rgba(0, 0, 0, 0)");
      assert.equal(cnt.rsBg, "rgba(0, 0, 0, 0)");
      assert.match(cnt.bxBlur, /blur\(/);
      assert.match(cnt.itBlur, /blur\(/);
      const card0 = p.locator(".alt-ngay-item").first();
      const box0 = await card0.boundingBox();
      await p.mouse.move(box0.x + 120, box0.y + 60);
      await p.waitForTimeout(120);
      const mx = await card0.evaluate((el) => el.style.getPropertyValue("--mx"));
      assert.match(mx, /\d+px/, `con trỏ phải cập nhật --mx (nhận "${mx}")`);
      ok(`Chọn ngày tốt (${theme}): 0 cắt màu, kính mờ bật, vệt sáng theo chuột (${mx})`);

      if (dir) {
        await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        await p.waitForTimeout(180);
        await p.screenshot({ path: path.join(dir, `02-chon-ngay-${theme}.jpg`), quality: 90 });
      }

      // 3. Tử Vi: khung lá số kính mờ & dải kết quả liền mạch + print ẩn #vtc-world
      await den(p, TU_VI);
      await p.waitForSelector("#fr.frame");
      const tv = await p.evaluate(() => {
        const fr = getComputedStyle(document.querySelector("#fr.frame"));
        const alt = getComputedStyle(document.querySelector(".kq-sec-alt"));
        return {
          frBlur: fr.backdropFilter || fr.webkitBackdropFilter,
          altBg: alt.backgroundColor,
        };
      });
      assert.match(tv.frBlur, /blur\(/);
      assert.equal(tv.altBg, "rgba(0, 0, 0, 0)");
      ok(`Tử Vi (${theme}): khung lá số kính mờ và dải kết quả liền mạch`);

      if (dir) {
        await p.evaluate(() => {
          const el = document.querySelector("#tv-xem");
          if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 460), behavior: "instant" });
        });
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        await p.waitForTimeout(180);
        await p.screenshot({ path: path.join(dir, `03-tu-vi-${theme}.jpg`), quality: 90 });
      }

      // 4. Bát Tự: đệm kính .bt-ban-foot tách khỏi cành tùng + không cắt màu
      await den(p, BAT_TU);
      await p.waitForSelector("#ban .bt-tru", { timeout: 30000 });
      const bt = await p.evaluate(() => {
        const ft = getComputedStyle(document.querySelector(".bt-ban-foot"));
        const tru = getComputedStyle(document.querySelector(".bt-tru"));
        return {
          ftBlur: ft.backdropFilter || ft.webkitBackdropFilter,
          ftBg: ft.backgroundColor,
          truBlur: tru.backdropFilter || tru.webkitBackdropFilter,
        };
      });
      assert.match(bt.ftBlur, /blur\(/);
      assert.notEqual(bt.ftBg, "rgba(0, 0, 0, 0)");
      assert.match(bt.truBlur, /blur\(/);
      ok(`Bát Tự (${theme}): 4 trụ kính mờ & dải chú thích có đệm kính sạch`);

      if (dir) {
        await p.evaluate(() => {
          const ban = document.querySelector("#ban");
          const ft = document.querySelector(".bt-ban-foot");
          const target = ft ? ft.getBoundingClientRect().bottom + window.scrollY - 940 : ban ? ban.getBoundingClientRect().top + window.scrollY - 96 : 0;
          window.scrollTo({ top: Math.max(0, target), behavior: "instant" });
        });
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        await p.waitForTimeout(180);
        await p.screenshot({ path: path.join(dir, `04-bat-tu-${theme}.jpg`), quality: 90 });
      }

      // 5. Bản in (@media print): ẩn #vtc-world, nền trắng sạch
      await p.emulateMedia({ media: "print" });
      const pr = await p.evaluate(() => ({
        worldDisp: getComputedStyle(document.getElementById("vtc-world")).display,
        bodyBg: getComputedStyle(document.body).backgroundColor,
      }));
      assert.equal(pr.worldDisp, "none");
      assert.equal(pr.bodyBg, "rgb(255, 255, 255)");
      ok(`Chế độ in (${theme}): ẩn #vtc-world, nền trắng sạch`);

      assert.deepEqual(loi, [], `không lỗi console/pageerror (${theme})`);
    } finally {
      await ctx.close();
    }
  }

  // 6. Kiểm tra mobile 390px không tràn ngang
  const { ctx, p, loi } = await mo(390, "sang");
  try {
    for (const u of ["/", "/chon-ngay-tot", TU_VI, BAT_TU]) {
      await den(p, u);
      const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert(tran <= 0, `${u} mobile tràn ngang ${tran}px`);
    }
    assert.deepEqual(loi, []);
    ok("Mobile 390px (4 tuyến chính): 0 tràn ngang, 0 lỗi");
  } finally {
    await ctx.close();
  }

  console.log(`\nR16 đạt ${dat}/${dat}`);
} finally {
  await b.close();
}
