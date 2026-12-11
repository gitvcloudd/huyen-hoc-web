// Đo màn đầu, hai biên, màu thực tế và mục lục R11; có thể lưu bộ ảnh kiểm mắt Mục 5.3.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { BASE, BAT_TU, TU_VI, THEMES, chromium } from "./chung.mjs";

const anh = process.argv[2];
const tepHtml = new URL("../../../docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html?khaimon=0", import.meta.url);
if (anh) fs.mkdirSync(anh, { recursive: true });

const b = await chromium.launch();

async function mo(url, w, h, t, { offline = false, reducedMotion = "reduce" } = {}) {
  const ctx = await b.newContext({
    viewport: { width: w, height: h }, offline: offline && b.browserType().name() !== "webkit", reducedMotion, hasTouch: w < 768,
  });
  if (offline) await ctx.route(/^https?:/, (route) => route.abort());
  await ctx.addInitScript((theme) => {
    localStorage.setItem("hh-theme", theme);
    sessionStorage.setItem("hh-khai-mon", "1");
  }, t);
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000);
  await p.goto(url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.documentElement.dataset.khaiMon);
  return { ctx, p };
}

async function chup(p, ten, extra = {}) {
  if (anh) await p.screenshot({ path: path.join(anh, ten + ".jpg"), quality: 91, ...extra });
}

const kenh = (c) => c / 255 <= .04045 ? c / (255 * 12.92) : ((c / 255 + .055) / 1.055) ** 2.4;
const doSang = ([r, g, b]) => .2126 * kenh(r) + .7152 * kenh(g) + .0722 * kenh(b);
const tiLe = (a, b) => (Math.max(doSang(a), doSang(b)) + .05) / (Math.min(doSang(a), doSang(b)) + .05);
const rgb = (s) => s.match(/[\d.]+/g).map(Number);

async function doChuTrenNenAnh(p, selector, nguong) {
  const nut = p.locator(selector).first();
  const chu = rgb(await nut.evaluate((el) => getComputedStyle(el).color));
  // Giữ nguyên hình học, đo trực tiếp điểm ảnh nền dưới vùng chữ.
  const buffer = await nut.screenshot({ style: `${selector}, ${selector} * { color: transparent !important; text-shadow: none !important }` });
  const mau = await p.evaluate(async (png) => {
    const hinh = new Image();
    hinh.src = "data:image/png;base64," + png;
    await hinh.decode();
    const c = document.createElement("canvas");
    c.width = hinh.width;
    c.height = hinh.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(hinh, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    const diem = [];
    for (let i = 0; i < data.length; i += 16) diem.push([data[i], data[i + 1], data[i + 2]]);
    return diem;
  }, buffer.toString("base64"));
  const min = mau.reduce((r, bg) => Math.min(r, tiLe(chu, bg)), Infinity);
  assert(min >= nguong, `${selector} · ${min.toFixed(2)}:1 cần ${nguong}:1`);
  return min.toFixed(2);
}

async function kiemHero() {
  for (const t of THEMES) for (const [w, h] of [[1440, 900], [1600, 900], [1920, 1080]]) {
    const { ctx, p } = await mo(BASE + "/", w, h, t);
    try {
      const kq = await p.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        return {
          nav: rect(".alt-hdr").height,
          hero: rect(".alt-hero").bottom,
          songQuyen: rect(".home-books .alt-eyebrow").top,
          tietKhi: rect(".ecliptic-bar").bottom,
          w: rect(".tb-ban").width,
          tran: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      assert.equal(kq.nav, 74);
      assert(kq.hero >= h - 2 && kq.hero <= h + 2 && kq.songQuyen >= h && kq.tran === 0, JSON.stringify(kq));
      assert(Math.abs(kq.hero - kq.tietKhi) <= 2 && Math.abs(kq.w - Math.min(510, h * .49)) <= 1);
      const luuAnh = w !== 1600;
      if (luuAnh) await chup(p, `01-hero-${w}-${t}`);
      const ngọ = p.getByRole("button", { name: /Tuổi Ngọ/ }).first();
      await ngọ.click();
      await p.locator(".tb-tia-tamhop").waitFor();
      assert.match(await p.locator("#tb-tam").innerText(), /Tam hợp.*\nXung chiếu/s);
      assert.equal(await p.locator(".tb-tia > *").count(), 3);
      if (luuAnh) await chup(p, `02-hero-chon-ngo-${w}-${t}`, { animations: "disabled" });
      await p.keyboard.press("Escape");
      await p.locator(".tb-tam-ngay").waitFor();
      console.log(`Hero · ${w}×${h} ${t}: đáy ${kq.hero.toFixed(1)}px, Song Quyển ${kq.songQuyen.toFixed(1)}px, bàn ${kq.w.toFixed(1)}px`);
    } finally {
      await ctx.close();
    }
  }
  for (const [w, h] of [[1440, 760], [390, 844]]) {
    const { ctx, p } = await mo(BASE + "/", w, h, "sang");
    try {
      assert.match(await p.locator(".alt-hero").evaluate((el) => getComputedStyle(el).minHeight), /^(auto|0px)$/);
      assert.equal(await p.locator(".tb-q1").isVisible(), w > 640);
      assert(await p.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
    } finally {
      await ctx.close();
    }
  }
  const { ctx, p } = await mo(BASE + "/", 1440, 900, "sang", { reducedMotion: "no-preference" });
  try {
    const tocDo = await p.locator(".tb-svg").evaluate((svg) => [3, 2, 1, 4].map((n) => getComputedStyle(svg.querySelector(".tb-q" + n)).animationDuration));
    assert.deepEqual(tocDo, ["110s", "150s", "240s", "20s"]);
    const quay = () => p.locator(".tb-q3").evaluate((el) => getComputedStyle(el).animationPlayState);
    const chi = p.locator(".tb-nut").first();
    await chi.hover({ force: true });
    await p.locator(".tb-tia-tamhop").waitFor();
    assert.equal(await quay(), "paused");
    await p.mouse.move(3, 3);
    assert.equal(await quay(), "running");
    await p.keyboard.press("Tab");
    await chi.focus();
    await p.locator(".tb-tia-tamhop").waitFor();
    assert.equal(await quay(), "paused");
    await p.keyboard.press("Escape");
    await p.locator(".tb-tam-ngay").waitFor();
    const nutDung = p.locator(".tb-dung");
    await nutDung.click();
    assert.equal(await nutDung.getAttribute("aria-pressed"), "true");
    assert.equal(await quay(), "paused");
    await nutDung.click();
    assert.equal(await quay(), "running");
    for (const width of [390, 480, 519, 520]) {
      await p.setViewportSize({ width, height: 844 });
      const nut = await nutDung.boundingBox();
      assert(nut && nut.x >= 0 && nut.x + nut.width <= width && nut.height >= 44);
    }
    console.log("Thiên Bàn · đúng bốn chu kỳ · rê, focus, Escape và khóa xoay đạt");
  } finally {
    await ctx.close();
  }
}

async function kiemNenVaTienIch() {
  for (const t of THEMES) {
    for (const w of [1680, 1920]) {
      const { ctx, p } = await mo(BASE + "/", w, 1050, t);
      try {
        const h = await p.evaluate(() => {
          const rect = (s) => document.querySelector(s).getBoundingClientRect();
          return {
            dau: Math.round(rect(".home-books").top),
            cuoi: Math.floor(rect(".alt-ft").bottom),
            bien: getComputedStyle(document.querySelector(".alt-home"), "::before").maskImage,
          };
        });
        assert.match(h.bien, /data:image\/svg\+xml/);
        if (anh) {
          await p.locator(".alt-ft").scrollIntoViewIfNeeded();
          await p.evaluate(() => window.scrollTo(0, 0));
          await chup(p, `03-trang-chu-phan-duoi-${w}-${t}`, { fullPage: true, clip: { x: 0, y: h.dau, width: w, height: h.cuoi - h.dau } });
        }
        if (w === 1680) {
          const muc = await doChuTrenNenAnh(p, ".home-calendar h2", 7);
          const chan = await doChuTrenNenAnh(p, ".alt-ft-nav a", 7);
          const nhan = await doChuTrenNenAnh(p, ".home-calendar h2 em", 7);
          await p.emulateMedia({ media: "print" });
          const bienIn = await p.locator(".alt-home").evaluate((el) => ["::before", "::after"].map((g) => getComputedStyle(el, g).display));
          assert.deepEqual(bienIn, ["none", "none"]);
          console.log(`Nền · ${t}: Nhật lịch ${muc}:1, tiêu đề nghiêng ${nhan}:1, liên kết chân trang ${chan}:1 · ẩn biên khi in`);
        }
      } finally {
        await ctx.close();
      }
    }

    for (const trang of ["chon-ngay-tot", "xem-tuoi"]) for (const w of [1680, 390]) {
      const { ctx, p } = await mo(BASE + "/" + trang, w, w === 390 ? 844 : 1050, t);
      try {
        assert(await p.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth), `${trang} ${t} bị tràn ở ${w}`);
        if (w === 390) {
          assert.equal(await p.locator(".alt-page").evaluate((el) => getComputedStyle(el, "::before").content), "none");
          const o = await p.locator(".alt-filter-box select").evaluateAll((ds) => ds.map((el) => ({
            font: parseFloat(getComputedStyle(el).fontSize),
            cao: el.getBoundingClientRect().height,
            bo: getComputedStyle(el).borderRadius,
          })));
          assert(o.length > 0 && o.every(({ font, cao, bo }) => font >= 16 && cao >= 44 && bo === "6px"), JSON.stringify(o));
        } else {
          const tieuDe = await doChuTrenNenAnh(p, ".alt-tc-l h1", 10);
          const dongDan = await doChuTrenNenAnh(p, ".alt-tc-sub", 10);
          const chuNghieng = await p.locator(".alt-tc-l h1 em").count() ? await doChuTrenNenAnh(p, ".alt-tc-l h1 em", 10) : tieuDe;
          console.log(`Đầu trang · ${trang} ${t}: tiêu đề ${tieuDe}:1, chữ nghiêng ${chuNghieng}:1, dòng dẫn ${dongDan}:1`);
        }
        if (trang === "chon-ngay-tot") {
          const ds = p.locator(".alt-viec-pills button");
          assert.equal(await ds.count(), 6);
          if (w === 390) {
            const a = await ds.nth(0).boundingBox(), b = await ds.nth(1).boundingBox(), c = await ds.nth(2).boundingBox();
            assert(a.height >= 50 && a.y === b.y && c.y > a.y);
            await p.setViewportSize({ width: 359, height: 844 });
            assert((await ds.nth(0).boundingBox()).y < (await ds.nth(1).boundingBox()).y);
            await p.setViewportSize({ width: w, height: 844 });
          }
          const nut = ds.nth(1);
          await nut.click();
          const { fg, bg, edge } = await nut.evaluate((el) => {
            const c = getComputedStyle(el);
            return { fg: c.color, bg: c.backgroundColor, edge: c.borderTopColor };
          });
          const chu = tiLe(rgb(fg), rgb(bg)), vien = tiLe(rgb(edge), rgb(bg));
          assert(chu >= 4.5 && vien >= 3, `Nút chọn: ${chu.toFixed(2)}:1 · ${vien.toFixed(2)}:1`);
          console.log(`Nút chọn · ${w}px ${t}: chữ ${chu.toFixed(2)}:1, viền ${vien.toFixed(2)}:1`);
        } else {
          assert(await p.locator(".alt-xt-hero strong").evaluate((el) => getComputedStyle(el).color === getComputedStyle(el.parentElement).color));
        }
        await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await chup(p, `04-${trang}-${w}-${t}`, { fullPage: w > 390 });
      } finally {
        await ctx.close();
      }
    }
  }
}

async function kiemMucLuc() {
  const min = {};
  for (const offline of [false, true]) for (const t of THEMES) for (const [mon, url, vietTat] of [["tu-vi", TU_VI, "tv"], ["bat-tu", BAT_TU, "bt"]]) {
    const noi = offline ? "ngoai-tuyen" : "next";
    const { ctx, p } = await mo(offline ? tepHtml.href : BASE + url, 1440, 1000, t, { offline });
    try {
      if (offline) {
        await p.locator("#vtc-toggle-bar").click();
        await p.locator(`[data-go="${mon}"]`).click();
        await p.locator("#vtc-toggle-bar").click();
      }
      const mucLuc = p.locator(`.${vietTat}-sach-grid.co-lien .tabs.tabs-2h.tabs-${vietTat}`);
      await mucLuc.waitFor();
      for (const w of [1059, 1060, 1119, 1120, 1440, 1680, 1920]) {
        await p.setViewportSize({ width: w, height: 1000 });
        const doc = await mucLuc.evaluate((el) => {
          const ds = [...el.querySelectorAll("button")];
          const r = ds.map((nut) => nut.getBoundingClientRect());
          const css = getComputedStyle(el);
          return {
            cot: css.flexDirection, display: css.display, luoi: css.gridTemplateColumns, count: r.length,
            ngang: el.scrollWidth - el.clientWidth, nut: Math.min(...r.map((b) => b.width)),
            de: r.some((b, i) => i && (b.top < r[i - 1].bottom || b.left !== r[0].left)) || ds.some((b) => b.scrollWidth > b.clientWidth),
            gach: getComputedStyle(el.querySelector('button[aria-selected="true"]')).borderBottomWidth,
          };
        });
        assert(doc.cot === "column" && doc.display === "flex" && doc.luoi === "none", JSON.stringify({ noi, t, mon, w, doc }));
        assert(doc.count === (mon === "tu-vi" ? 13 : 11) && doc.ngang === 0 && doc.nut >= 200 && !doc.de && doc.gach === "0px", JSON.stringify({ noi, t, mon, w, doc }));
        min[noi] = Math.min(min[noi] ?? Infinity, doc.nut);
        if (anh && [1440, 1920].includes(w)) {
          await mucLuc.evaluate((el) => window.scrollTo(0, el.closest(".kq-luan-sheet").getBoundingClientRect().top + scrollY - 90));
          await chup(p, `05-muc-luc-${mon}-${noi}-${w}-${t}`);
        }
      }
      console.log(`Mục lục · ${noi} · ${mon} ${t}: 7/7, mục hẹp nhất từ đầu lượt ${min[noi].toFixed(1)}px`);
    } finally {
      await ctx.close();
    }
  }
}

try {
  await kiemHero();
  await kiemNenVaTienIch();
  await kiemMucLuc();
} finally {
  await b.close();
}
