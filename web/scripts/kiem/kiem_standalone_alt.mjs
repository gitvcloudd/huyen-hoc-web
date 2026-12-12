// Mở bản Lam Ngọc bằng file:/// khi ngắt mạng, dùng hai lá số giả đã nhúng.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium, moTrang, THEMES } from "./chung.mjs";

const goc = fileURLToPath(new URL("../../../", import.meta.url));
const tep = path.join(goc, "docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html");
const thuMucAnh = process.argv[2];
if (thuMucAnh) fs.mkdirSync(thuMucAnh, { recursive: true });
const b = await chromium.launch();
try {
  for (const w of [390, 1440]) for (const t of THEMES) {
    // WebKit Windows chặn cả file:/// ở chế độ offline. Chặn mọi yêu cầu mạng qua tuyến Playwright.
    const { ctx, p } = await moTrang(b, w, t, { offline: b.browserType().name() !== "webkit", reducedMotion: "reduce" });
    try {
      await ctx.route(/^https?:/, (route) => route.abort());
      const tranh = fs.readFileSync(path.join(goc, `web/public/tranh/nen-lam-ngoc-${t}.webp`)).toString("base64");
      const ngoai = [];
      p.on("request", (r) => { if (/^https?:/.test(r.url())) ngoai.push(r.url()); });
      await p.goto(pathToFileURL(tep).href);
      const trang = p.locator("#scr-trang-chu");
      assert.equal(await p.locator("html").getAttribute("data-theme"), t);
      assert.equal(await trang.locator(".book-card").count(), 2);
      assert.equal(await trang.locator(".ecliptic-bar li").count(), 7);
      assert.equal(await trang.locator(".tb-vach").count(), 96);
      assert.equal(await trang.locator(".tb-dung").count(), 0);
      await trang.locator('.tb-tam-btn').click();
      assert.match(await trang.locator('#tb-tam').innerText(), /TRỰC/i);
      await trang.locator('.tb-tam-btn').click();
      assert.match(await trang.locator('#tb-tam').innerText(), /Canh giờ hiện tại/i);
      await trang.locator('.tb-tam-btn').click();
      const manDau = trang.locator(".alt-hero");
      const nen = await manDau.evaluate(async (el) => {
        const url = getComputedStyle(el).getPropertyValue("--home-tranh").trim().match(/data:image\/webp;base64,[^"'\s)]+/)?.[0];
        if (!url) return null;
        const hinh = new Image();
        hinh.src = url;
        await hinh.decode();
        return { url, w: hinh.naturalWidth, h: hinh.naturalHeight };
      });
      assert(nen && nen.url === "data:image/webp;base64," + tranh && nen.w === 1376 && nen.h === 768, "Tranh phải giải mã được và khớp tệp đã duyệt");
      if (thuMucAnh) await p.screenshot({ path: path.join(thuMucAnh, `ngoai-tuyen-${w}-${t}.png`), scale: "css" });
      await trang.locator(".thm-b").click();
      const doi = t === "sang" ? "toi" : "sang";
      assert.equal(await p.locator("html").getAttribute("data-theme"), doi);
      const tranhDoi = fs.readFileSync(path.join(goc, `web/public/tranh/nen-lam-ngoc-${doi}.webp`)).toString("base64");
      assert((await manDau.evaluate((el) => getComputedStyle(el).getPropertyValue("--home-tranh"))).includes("data:image/webp;base64," + tranhDoi));
      await trang.getByRole("button", { name: /Tuổi Ngọ/ }).click();
      assert.match(await trang.locator(".tb-tam").innerText(), /Tuổi Ngọ/);
      assert.equal(await trang.locator(".tb-tia-tamhop,.tb-tia-xung,.tb-tia-kim").count(), 3);
      await p.keyboard.press("Escape");
      assert(await trang.locator(".tb-tam-ngay").isVisible());
      await trang.locator('.book-card a[href="/tu-vi"]').click();
      await p.locator("#scr-tu-vi").waitFor();
      assert.equal(await p.locator("#scr-tu-vi #ch .cell").count(), 12);
      const oCung = p.locator("#scr-tu-vi #ch .cell").nth(3);
      await oCung.scrollIntoViewIfNeeded();
      await p.waitForTimeout(100);
      const tvY0 = await p.evaluate(() => window.scrollY);
      await oCung.click();
      await p.waitForTimeout(250);
      const tvSau = await p.evaluate(() => ({
        y: window.scrollY,
        co: document.querySelector("#scr-tu-vi #ch")?.getAttribute("data-co") || "",
        ln: document.querySelectorAll("#scr-tu-vi #fr svg.lines .ln").length,
      }));
      assert(Math.abs(tvSau.y - tvY0) < 5, `Bấm cung ở bản ngoại tuyến không được tự cuộn (${tvY0} -> ${tvSau.y})`);
      assert.equal(tvSau.co, "1");
      assert.equal(tvSau.ln, 4);
      await p.locator('#scr-tu-vi [data-kieu="mot"]').click();
      assert.equal(await p.locator("#scr-tu-vi .tv-ch-sec:visible").count(), 1);
      await p.locator('#scr-tu-vi [data-kieu="lien"]').click();
      assert.equal(await p.locator("#scr-tu-vi .tv-ch-sec:visible").count(), 13);
      await p.locator("#scr-tu-vi .alt-hdr a[href='/']").first().click();
      await trang.locator('.book-card a[href="/bat-tu"]').click();
      await p.locator("#scr-bat-tu").waitFor();
      assert.equal(await p.locator("#scr-bat-tu #ban .bt-tru").count(), 4);
      const soChuong = await p.locator("#scr-bat-tu .bt-sec-ch:visible").count();
      assert(soChuong >= 10);
      await p.locator('#scr-bat-tu [data-kieu="mot"]').click();
      assert.equal(await p.locator("#scr-bat-tu .bt-sec-ch:visible").count(), 1);
      await p.locator('#scr-bat-tu [data-kieu="lien"]').click();
      assert.equal(await p.locator("#scr-bat-tu .bt-sec-ch:visible").count(), soChuong);
      await p.locator("#scr-bat-tu .alt-hdr a[href='/']").first().click();
      await trang.locator('a.trio-cell[href="/chon-ngay-tot"]').click();
      await p.locator("#scr-chon-ngay-tot").waitFor();
      const cntThuTu = await p.locator("#scr-chon-ngay-tot .alt-ngay-item").evaluateAll((es) =>
        es.map((e) => ({
          muc: e.querySelector(".alt-muc-pill")?.textContent?.trim() || "",
          ngay: Number(e.querySelector(".alt-ngay-so")?.textContent?.trim() || 0),
        })),
      );
      const bacCnt = { "Rất thuận": 0, "Cân nhắc": 1, "Nên tránh": 2 };
      assert(cntThuTu.length >= 28 && cntThuTu.every((x, i) => i === 0 || bacCnt[cntThuTu[i - 1].muc] < bacCnt[x.muc] || (bacCnt[cntThuTu[i - 1].muc] === bacCnt[x.muc] && cntThuTu[i - 1].ngay < x.ngay)), "Bản ngoại tuyến Chọn ngày tốt phải xếp Rất thuận -> Cân nhắc -> Nên tránh");
      await p.locator("#scr-chon-ngay-tot .ck input[type='checkbox']").check();
      const cntLoc = await p.locator("#scr-chon-ngay-tot .alt-ngay-item:visible .alt-muc-pill").allInnerTexts();
      assert(cntLoc.length > 0 && cntLoc.every((x) => x.trim() === "Rất thuận"), "Bản ngoại tuyến lọc Chỉ hiện ngày Rất thuận phải hoạt động");
      assert.deepEqual(ngoai, []);
      assert.deepEqual(p._loi, []);
      console.log(`Đạt · ${w}px · ${t} · tranh, đồ hình, hai lá số, 0 yêu cầu mạng`);
    } finally {
      await ctx.close();
    }
  }
} finally {
  await b.close();
}
