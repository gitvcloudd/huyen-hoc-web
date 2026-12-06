// Xuất bản HTML độc lập (single-file standalone) của giao diện alt-thien-ban (Vòng 3.5c + WP9)
// để người dùng mở trực tiếp bằng file:/// trên trình duyệt, không cần máy chủ hay mạng.
// Cách chạy (khi máy chủ cổng 3101 đang bật, BASE=http://localhost:3101):
//   node scripts/xuat_standalone_alt.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pw from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "..");
const REPO_DIR = path.resolve(WEB_DIR, "..");
const OUT_FILE = path.join(REPO_DIR, "docs", "thiet_ke", "phuong_an", "alt_thien_ban_standalone.html");
const BASE = process.env.BASE || "http://localhost:3101";

// Hai lá số giả công khai chuẩn dự án (tuyệt đối không dùng dữ liệu người thật)
const URL_TU_VI = "/ho-so/mauphuongan4x/tu-vi#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026&ten=L%C3%A1+s%E1%BB%91+m%E1%BA%ABu";
const URL_BAT_TU = "/ho-so/maubattugia94/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026&ten=L%C3%A1+s%E1%BB%91+gi%E1%BA%A3";

function mimeOf(p) {
  const ext = path.extname(p).toLowerCase();
  if (ext === ".woff2") return "font/woff2";
  if (ext === ".woff") return "font/woff";
  if (ext === ".ttf") return "font/ttf";
  if (ext === ".png") return "image/png";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "application/octet-stream";
}

function docDataUri(urlPath) {
  const sach = urlPath.split("?")[0].split("#")[0];
  let abs = null;
  if (sach.startsWith("/_next/static/")) {
    abs = path.join(WEB_DIR, ".next", "static", sach.slice("/_next/static/".length));
  } else if (sach.startsWith("../media/")) {
    abs = path.join(WEB_DIR, ".next", "static", "media", sach.slice("../media/".length));
  } else if (sach.startsWith("/")) {
    abs = path.join(WEB_DIR, "public", sach.slice(1));
  }
  if (!abs || !fs.existsSync(abs)) {
    throw new Error(`Không tìm thấy tài sản cục bộ để nhúng: ${urlPath} -> ${abs}`);
  }
  const b64 = fs.readFileSync(abs).toString("base64");
  return `data:${mimeOf(abs)};base64,${b64}`;
}

function gopCssTuChua() {
  const dirs = [
    path.join(WEB_DIR, ".next", "static", "chunks"),
    path.join(WEB_DIR, ".next", "static", "css"),
  ];
  const cssFiles = [];
  for (const d of dirs) {
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).sort()) {
      if (f.endsWith(".css")) cssFiles.push(path.join(d, f));
    }
  }
  if (cssFiles.length === 0) {
    throw new Error("Không tìm thấy tệp .css đã biên dịch trong .next/static/. Hãy chạy npm run build trước.");
  }

  let css = cssFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");

  // Lọc bỏ các khối @font-face thuộc bảng mã ngoại ngữ không dùng & bỏ bản dự phòng .woff cổ để giữ tệp gọn
  css = css.replace(/@font-face\{[^}]*\}/g, (block) => {
    if (/-(cyrillic|cyrillic-ext|greek|greek-ext|hebrew|devanagari|arabic|thai)(-|\.)/i.test(block)) return "";
    return block.replace(/,url\((['"]?)[^)'"]*\.woff\1\)\s*format\((['"]?)woff\2\)/gi, "");
  });

  // Nhúng toàn bộ phông và ảnh cục bộ (cả ../media/ của Turbopack lẫn /phong/, /_next/static/) thành data URI
  css = css.replace(/url\((['"]?)((?:\/_next\/static\/|\.\.\/media\/|\/phong\/|\/bieu-tuong\/)[^'")]+)\1\)/g, (_m, _q, u) => {
    return `url("${docDataUri(u)}")`;
  });

  const sotUrl = [...css.matchAll(/url\((?!['"]?(?:data:|#|%23))[^)]+\)/g)].map((x) => x[0]);
  if (sotUrl.length > 0) {
    throw new Error(`CSS vẫn còn url() chưa được nhúng data URI: ${sotUrl.slice(0, 5).join(", ")}`);
  }
  return css;
}

function lamSachHtml(html) {
  if (!html) return "";
  let s = html;
  // Bỏ các thẻ script / portal nội bộ của Next.js
  s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<nextjs-portal\b[^>]*>[\s\S]*?<\/nextjs-portal>/gi, "");
  // Bỏ preload / link stylesheet rời nếu lọt vào body
  s = s.replace(/<link\b[^>]*>/gi, "");
  // Nhúng ảnh cục bộ src="/..."
  s = s.replace(/\bsrc=(['"])(\/(?!\/)[^'"]+)\1/gi, (_m, q, u) => {
    if (u.startsWith("/_next/image")) return `src=${q}${q}`;
    try {
      return `src=${q}${docDataUri(u)}${q}`;
    } catch {
      return _m;
    }
  });
  s = s.replace(/\bsrcset=(['"])[^'"]*\/_next\/[^'"]*\1/gi, "");
  return s;
}

async function layHtmlManHinh(p) {
  const raw = await p.evaluate(() => {
    const clone = document.body.cloneNode(true);
    clone.querySelectorAll("#khai-mon, script, nextjs-portal, #tv-sao-pop, #zoom, .xuat, #in").forEach((el) => el.remove());
    clone.querySelectorAll(".vtc-reveal").forEach((el) => el.classList.add("is-in"));
    return clone.innerHTML;
  });
  return lamSachHtml(raw);
}

console.log(`Đang kết nối ${BASE} để chụp dữ liệu standalone...`);
const cssInline = gopCssTuChua();
const browser = await pw.chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();

// 1. Trang chủ + Khai Môn + Thiên Bàn 12 cung + Minh họa 4x4
await p.goto(BASE + "/", { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
const khaiMonHtml = lamSachHtml(
  await p.evaluate(() => document.getElementById("khai-mon")?.outerHTML || "")
);
// Tắt lớp phủ Khai Môn để thao tác chụp trạng thái bên dưới
await p.evaluate(() => { delete document.documentElement.dataset.khaiMon; });
await p.waitForTimeout(150);

const tbDefault = await p.evaluate(() => ({
  tia: document.querySelector(".tb-tia")?.innerHTML || "",
  tam: document.querySelector(".tb-tam")?.innerHTML || "",
}));

const tbStates = [];
for (let i = 0; i < 12; i++) {
  await p.locator(".tb-cc .tb-nut").nth(i).hover({ force: true });
  await p.waitForTimeout(45);
  tbStates.push(
    await p.evaluate(() => ({
      tia: document.querySelector(".tb-tia")?.innerHTML || "",
      tam: document.querySelector(".tb-tam")?.innerHTML || "",
    }))
  );
}
await p.mouse.move(5, 5);
await p.waitForTimeout(60);

const mhDefaultIdx = await p.evaluate(() => {
  const all = [...document.querySelectorAll(".alt-mini-cell")];
  return all.findIndex((el) => el.getAttribute("aria-pressed") === "true");
});
const mhStates = [];
for (let i = 0; i < 12; i++) {
  await p.locator(".alt-mini-cell").nth(i).click();
  await p.waitForTimeout(35);
  mhStates.push(
    await p.evaluate(() => ({
      card: document.querySelector(".alt-mh-card")?.innerHTML || "",
      svg: document.querySelector(".alt-mini-svg")?.innerHTML || "",
      rels: [...document.querySelectorAll(".alt-mini-cell")].map((el) => el.getAttribute("data-rel") || "xa"),
    }))
  );
}
if (mhDefaultIdx >= 0) {
  await p.locator(".alt-mini-cell").nth(mhDefaultIdx).click();
  await p.waitForTimeout(40);
}
const htmlTrangChu = await layHtmlManHinh(p);
console.log("  ✓ Đã chụp Trang chủ + Khai Môn + 12 cung Thiên Bàn");

// 2. Lập lá số
await p.goto(BASE + "/lap-la-so", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const htmlLapLaSo = await layHtmlManHinh(p);
console.log("  ✓ Đã chụp Lập lá số");

// 3. Tử Vi (13 chương + Căn cứ sách + 12 cung + 37 sao Popover + Phóng to 2x)
await p.goto(BASE + URL_TU_VI, { waitUntil: "networkidle" });
await p.waitForSelector("#ch .cell", { state: "attached" });
await p.waitForFunction(() => {
  const el = document.querySelector(".tv-luan-than");
  return el && !el.querySelector(".dang-tai") && el.innerText.trim().length > 80;
}, null, { timeout: 10000 });
await p.waitForTimeout(200);

const tvTabKeys = await p.evaluate(() =>
  [...document.querySelectorAll('[role="tab"][data-tab]')].map((b) => b.getAttribute("data-tab") || "")
);
const tvTabs = {};
for (const k of tvTabKeys) {
  await p.locator(`[role="tab"][data-tab="${k}"]`).click();
  await p.waitForTimeout(50);
  // Mở tạm "Căn cứ sách" để tải sẵn toàn bộ trích dẫn sách cổ vào DOM rồi đóng lại
  const daMo = await p.evaluate(() => {
    const folds = [...document.querySelectorAll(".tv-luan-than details.fold")];
    const cc = folds.find((d) => (d.querySelector("summary")?.textContent || "").includes("Căn cứ sách"));
    if (cc && !cc.open) {
      cc.querySelector("summary")?.click();
      return true;
    }
    return false;
  });
  if (daMo) {
    await p.waitForFunction(() => {
      const el = document.querySelector(".tv-luan-than");
      return el && !el.innerText.includes("Đang tải căn cứ");
    }, null, { timeout: 5000 }).catch(() => {});
    await p.waitForTimeout(40);
    await p.evaluate(() => {
      const folds = [...document.querySelectorAll(".tv-luan-than details.fold")];
      const cc = folds.find((d) => (d.querySelector("summary")?.textContent || "").includes("Căn cứ sách"));
      if (cc && cc.open) cc.open = false;
    });
  }
  tvTabs[k] = lamSachHtml(await p.evaluate(() => document.querySelector(".tv-luan-than")?.innerHTML || ""));
}
await p.locator('[role="tab"][data-tab="tong"]').click();
await p.waitForTimeout(50);

// Chụp Popover giải nghĩa cho từng sao trên lá số & Tứ Hóa
const tvStars = {};
const saoHandles = await p.locator('#ch [data-co-nghia="1"][data-sao], .tv-tuhoa-4 .tv-sao-btn[data-sao]').elementHandles();
for (const h of saoHandles) {
  const meta = await h.evaluate((el) => {
    const cell = el.closest(".cell");
    const cung = cell ? (cell.querySelector(".tag")?.childNodes[0]?.textContent || "").trim() : "";
    const ten = el.getAttribute("data-sao") || "";
    const br = el.getAttribute("data-br") || "";
    const hoa = el.getAttribute("data-hoa") || "";
    return { key: `${ten}|${cung}|${br}|${hoa}`, shortKey: ten };
  });
  if (!meta.shortKey || tvStars[meta.key]) continue;
  await h.click({ force: true });
  await p.waitForTimeout(35);
  const popHtml = await p.evaluate(() => document.getElementById("tv-sao-pop")?.innerHTML || "");
  if (popHtml) {
    const clean = lamSachHtml(popHtml);
    tvStars[meta.key] = clean;
    if (!tvStars[meta.shortKey]) tvStars[meta.shortKey] = clean;
  }
}
await p.evaluate(() => {
  document.querySelector("#tv-sao-pop .tv-sao-x")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
await p.waitForTimeout(40);

// Chụp 12 trạng thái chọn cung trên bàn lá số Tử Vi
const tvCung = [];
for (let i = 0; i < 12; i++) {
  await p.evaluate((idx) => {
    window.__hhTuVi?.select(idx);
  }, i);
  await p.waitForTimeout(50);
  tvCung.push(
    await p.evaluate(() => ({
      xem: document.getElementById("tv-xem")?.innerHTML || "",
      cellClasses: [...document.querySelectorAll("#ch .cell")].map((c) => c.className),
      linesSvg: document.querySelector("#fr svg.lines")?.innerHTML || "",
      tab: document.querySelector('[role="tab"][data-tab][aria-selected="true"]')?.getAttribute("data-tab") || "tong",
    }))
  );
}
// Đưa lá số Tử Vi về trạng thái mặc định ban đầu
await p.evaluate(() => { window.__hhTuVi?.select(null); });
await p.locator('[role="tab"][data-tab="tong"]').click();
await p.waitForTimeout(60);
const tvDefault = await p.evaluate(() => ({
  xem: document.getElementById("tv-xem")?.innerHTML || "",
  cellClasses: [...document.querySelectorAll("#ch .cell")].map((c) => c.className),
  linesSvg: document.querySelector("#fr svg.lines")?.innerHTML || "",
}));

// Chụp hộp thoại Phóng to 2x
await p.locator("#zoomB").click();
await p.waitForSelector("#zoom", { state: "visible" });
await p.waitForTimeout(80);
const tvZoomHtml = lamSachHtml(await p.evaluate(() => document.getElementById("zoom")?.outerHTML || ""));
await p.keyboard.press("Escape");
await p.waitForTimeout(60);

// Gắn sẵn nội dung tab Tổng quan (đã nạp Căn cứ sách) vào màn Tử Vi gốc
await p.evaluate((tongHtml) => {
  const el = document.querySelector(".tv-luan-than");
  if (el && tongHtml) el.innerHTML = tongHtml;
}, tvTabs.tong || "");
const htmlTuVi = await layHtmlManHinh(p);
console.log(`  ✓ Đã chụp Tử Vi (${tvTabKeys.length} chương, ${Object.keys(tvStars).length} khóa sao, 12 cung)`);

// 4. Bát Tự (11 chương × Bài sâu / Bài nền × Đọc bài / Xem căn cứ)
await p.goto(BASE + URL_BAT_TU, { waitUntil: "networkidle" });
await p.waitForSelector("#ban", { state: "visible" });
await p.waitForFunction(() => {
  const el = document.querySelector(".bt-luan-than");
  return el && !el.querySelector(".dang-tai") && el.querySelector("#bt-panel");
}, null, { timeout: 15000 });
await p.waitForTimeout(200);

// Chuyển lớp đường nối .bt-dn sang tọa độ tỷ lệ phần trăm + viewBox để tự co giãn mượt từ 1440px xuống 390px không tràn ngang
await p.evaluate(() => {
  const dn = document.querySelector("#ban .bt-dn");
  const svg = dn?.querySelector("svg");
  if (!dn || !svg) return;
  const w = dn.clientWidth || Number(svg.getAttribute("width")) || 1160;
  const h = dn.clientHeight || svg.getBoundingClientRect().height || 88;
  svg.setAttribute("viewBox", `0 0 ${w} ${Math.max(1, Math.round(h))}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.removeAttribute("width");
  svg.style.width = "100%";
  svg.style.height = "100%";
  dn.querySelectorAll(".bt-nhan").forEach((btn) => {
    const leftPx = parseFloat(btn.style.left || "0");
    const rw = btn.offsetWidth || 84;
    const pct = ((leftPx + rw / 2) / w) * 100;
    const clamped = Math.max(8, Math.min(92, pct));
    btn.style.left = `${clamped.toFixed(2)}%`;
    btn.style.transform = "translateX(-50%)";
  });
});

const btTabKeys = await p.evaluate(() =>
  [...document.querySelectorAll('[role="tab"][data-chuong]')].map((b) => b.getAttribute("data-chuong") || "")
);
const coNguonBt = (await p.locator('[data-nguon="nen"]').count()) > 0;
const dsNguonBt = coNguonBt ? ["sau", "nen"] : ["sau"];
const btTabs = {};
for (const ng of dsNguonBt) {
  if (coNguonBt) {
    await p.locator(`[data-nguon="${ng}"]`).click();
    await p.waitForTimeout(60);
  }
  for (const che of ["doc", "cancu"]) {
    await p.locator(`[data-che="${che}"]`).click();
    await p.waitForTimeout(50);
    for (const k of btTabKeys) {
      await p.locator(`[role="tab"][data-chuong="${k}"]`).click();
      await p.waitForTimeout(35);
      btTabs[`${ng}:${che}:${k}`] = lamSachHtml(
        await p.evaluate(() => document.getElementById("bt-panel")?.innerHTML || "")
      );
    }
  }
}
if (coNguonBt) await p.locator('[data-nguon="sau"]').click();
await p.locator('[data-che="doc"]').click();
await p.locator('[role="tab"][data-chuong="tong"]').click();
await p.waitForTimeout(60);
const htmlBatTu = await layHtmlManHinh(p);
console.log(`  ✓ Đã chụp Bát Tự (${btTabKeys.length} chương × ${dsNguonBt.length} nguồn × 2 chế độ)`);

// 5. Lịch vạn niên (3 chế độ: Lịch ngày, Lịch tháng, Đổi ngày)
await p.goto(BASE + "/lich-van-nien", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const lvnTabCount = await p.locator('[role="tab"]').count();
const lvnPanels = [];
for (let i = 0; i < lvnTabCount; i++) {
  await p.locator('[role="tab"]').nth(i).click();
  await p.waitForTimeout(80);
  lvnPanels.push(await layHtmlManHinh(p));
}
const htmlLichVanNien = lvnPanels[0] || (await layHtmlManHinh(p));
console.log(`  ✓ Đã chụp Lịch vạn niên (${lvnPanels.length} chế độ)`);

// 6. Chọn ngày tốt (các bộ lọc việc)
await p.goto(BASE + "/chon-ngay-tot", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const cntCount = await p.locator(".alt-viec-pills button").count();
const cntPanels = [];
for (let i = 0; i < cntCount; i++) {
  await p.locator(".alt-viec-pills button").nth(i).click();
  await p.waitForTimeout(70);
  cntPanels.push(await layHtmlManHinh(p));
}
const htmlChonNgayTot = cntPanels[0] || (await layHtmlManHinh(p));
console.log(`  ✓ Đã chụp Chọn ngày tốt (${cntPanels.length} nhóm việc)`);

// 7. Xem tuổi (Nam / Nữ)
await p.goto(BASE + "/xem-tuoi", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const xtCount = await p.locator(".alt-gt-group button").count();
const xtPanels = [];
for (let i = 0; i < xtCount; i++) {
  await p.locator(".alt-gt-group button").nth(i).click();
  await p.waitForTimeout(70);
  xtPanels.push(await layHtmlManHinh(p));
}
const htmlXemTuoi = xtPanels[0] || (await layHtmlManHinh(p));
console.log(`  ✓ Đã chụp Xem tuổi (${xtPanels.length} trạng thái)`);

// 8. Hồ sơ đã lập & Phương pháp
await p.goto(BASE + "/ho-so", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const htmlHoSo = await layHtmlManHinh(p);

await p.goto(BASE + "/phuong-phap", { waitUntil: "networkidle" });
await p.waitForTimeout(150);
const htmlPhuongPhap = await layHtmlManHinh(p);
console.log("  ✓ Đã chụp Hồ sơ & Phương pháp");

await browser.close();

const SCREENS = [
  { id: "trang-chu", nhan: "Trang chủ", html: htmlTrangChu },
  { id: "lap-la-so", nhan: "Lập lá số", html: htmlLapLaSo },
  { id: "tu-vi", nhan: "Tử Vi · 13 chương", html: htmlTuVi },
  { id: "bat-tu", nhan: "Bát Tự · 11 chương", html: htmlBatTu },
  { id: "lich-van-nien", nhan: "Lịch vạn niên", html: htmlLichVanNien },
  { id: "chon-ngay-tot", nhan: "Chọn ngày tốt", html: htmlChonNgayTot },
  { id: "xem-tuoi", nhan: "Xem tuổi", html: htmlXemTuoi },
  { id: "ho-so", nhan: "Hồ sơ", html: htmlHoSo },
  { id: "phuong-phap", nhan: "Phương pháp", html: htmlPhuongPhap },
];

const payloadJson = JSON.stringify({
  tbDefault,
  tbStates,
  mhStates,
  tvDefault,
  tvCung,
  tvTabs,
  tvStars,
  tvZoomHtml,
  btTabs,
  lvnPanels,
  cntPanels,
  xtPanels,
}).replace(/<\//g, "<\\/");

const extraCss = `
/* Bảo đảm phần tử reveal hiển thị ngay trên bản HTML độc lập & đường nối Bát Tự không tràn ngang ở mobile */
.vtc-reveal { opacity: 1 !important; transform: none !important; }
.vtc-screen[hidden] { display: none !important; }
#scr-bat-tu .bt-dn { max-width: 100%; overflow: hidden; }

/* Thanh điều khiển xem thử giao diện (chỉ có ở bản standalone, tự ẩn khi in) */
.vtc-demo-bar {
  position: relative;
  z-index: 70;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  padding: 8px 16px;
  background: var(--paper, #FAF6EE);
  border-bottom: 1px solid var(--gold, #C49A45);
  box-shadow: 0 2px 10px rgba(24, 18, 10, 0.08);
  font-size: 13px;
}
.vtc-demo-bar.is-thu-gon .vtc-demo-nav,
.vtc-demo-bar.is-thu-gon .vtc-demo-badge {
  display: none;
}
.vtc-demo-badge {
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--son, #9E2A2B);
  white-space: nowrap;
}
.vtc-demo-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}
.vtc-demo-pill,
.vtc-demo-thm,
.vtc-demo-act {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--line, rgba(138, 108, 56, 0.28));
  background: transparent;
  color: var(--ink, #1F1A14);
  font: inherit;
  cursor: pointer;
  transition: background 0.16s, color 0.16s, border-color 0.16s;
}
.vtc-demo-pill:hover,
.vtc-demo-thm:hover,
.vtc-demo-act:hover {
  border-color: var(--son, #9E2A2B);
}
.vtc-demo-pill[aria-current="true"],
.vtc-demo-thm[aria-pressed="true"] {
  background: var(--son, #9E2A2B);
  border-color: var(--son, #9E2A2B);
  color: #FAF6EE;
  font-weight: 600;
}
.vtc-demo-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}
.vtc-toast {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 1200;
  max-width: min(420px, calc(100vw - 32px));
  padding: 11px 16px;
  border-radius: 10px;
  border: 1px solid var(--gold, #C49A45);
  background: var(--paper, #FAF6EE);
  color: var(--ink, #1F1A14);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  font-size: 14px;
  line-height: 1.45;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 0.2s, transform 0.2s;
}
.vtc-toast.is-on {
  opacity: 1;
  transform: translateY(0);
}
@media (max-width: 767px) {
  .vtc-demo-bar { padding: 6px 10px; gap: 6px; }
  .vtc-demo-nav { overflow-x: auto; flex-wrap: nowrap; max-width: 100%; scrollbar-width: none; padding-bottom: 2px; }
  .vtc-demo-pill { white-space: nowrap; flex: 0 0 auto; }
}
@media print {
  .vtc-demo-bar, .vtc-toast, #khai-mon { display: none !important; }
}
`;

const clientJs = `
(function () {
  var DATA = JSON.parse(document.getElementById("vtc-data").textContent);
  var MAU_THANH = { sang: "#F3EDE2", am: "#EFE6D5", toi: "#0E0C0A" };
  var curScreen = "trang-chu";
  var tbPin = null;
  var tvSel = null;
  var btNguon = "sau";
  var btChe = "doc";
  var btChuong = "tong";
  var btGhim = null;
  var toastTimer = null;

  function baoThongBao(msg) {
    var el = document.getElementById("vtc-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-on"); }, 3200);
  }

  function datTheme(t) {
    if (!MAU_THANH[t]) t = "sang";
    document.documentElement.dataset.theme = t;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", MAU_THANH[t]);
    try { localStorage.setItem("hh-theme", t); } catch (e) {}
    document.querySelectorAll(".vtc-demo-thm").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-t") === t ? "true" : "false");
    });
    document.querySelectorAll(".thm button[data-t], [data-theme-btn]").forEach(function (b) {
      var bt = b.getAttribute("data-t") || b.getAttribute("data-theme-btn");
      if (bt) b.setAttribute("aria-pressed", bt === t ? "true" : "false");
    });
  }

  function phatKhaiMon(epChay) {
    var d = document.documentElement;
    if (!epChay && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    d.dataset.khaiMon = "dong";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        setTimeout(function () { d.dataset.khaiMon = "mo"; }, 70);
      });
    });
    setTimeout(function () { delete d.dataset.khaiMon; }, 1950);
  }

  var saoAnchorEl = null;
  var GRID_TV = [[4,3],[4,2],[4,1],[3,1],[2,1],[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4]];

  function dinhViLaSoTuVi() {
    var ch = document.querySelector("#scr-tu-vi #ch");
    var grid = ch && ch.querySelector(".grid");
    if (!ch || !grid || !ch.getClientRects().length) return;
    var g = grid.getBoundingClientRect(), w = ch.getBoundingClientRect();
    var cs = getComputedStyle(ch);
    var bwL = parseFloat(cs.borderLeftWidth) || 0, bwT = parseFloat(cs.borderTopWidth) || 0;
    var ox = g.left - w.left - bwL, oy = g.top - w.top - bwT;
    var u = parseFloat(cs.getPropertyValue("--u")) || (g.width / 831) || 1;
    function ra(i) {
      var el = grid.querySelector('.cell[data-i="' + i + '"]');
      var r = el ? el.getBoundingClientRect() : g;
      return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height };
    }
    ch.querySelectorAll(".tt-anchor[data-a]").forEach(function (anc) {
      var a = +anc.getAttribute("data-a"), b = +anc.getAttribute("data-b");
      var r1 = GRID_TV[a][0], c1 = GRID_TV[a][1], r2 = GRID_TV[b][0];
      var x = 0, y = 0;
      if (a !== b && r1 !== r2) {
        var tren = r1 < r2 ? a : b, duoi = tren === a ? b : a;
        var A = ra(tren), B = ra(duoi);
        x = A.x + A.w / 2; y = (A.y + A.h + B.y) / 2;
      } else if (a !== b && r1 === r2) {
        var A2 = ra(a), B2 = ra(b);
        x = (Math.min(A2.x + A2.w, B2.x + B2.w) + Math.max(A2.x, B2.x)) / 2;
        var inset = Math.max(1, Math.round(1.5 * u));
        y = r1 === 1 ? Math.min(A2.y + A2.h, B2.y + B2.h) - inset : Math.max(A2.y, B2.y) + inset;
      } else {
        var A3 = ra(a);
        if (r1 === 1 || r1 === 4) { x = A3.x + A3.w / 2; y = r1 === 1 ? A3.y + A3.h - 13 * u : A3.y + 13 * u; }
        else { x = c1 === 1 ? A3.x + A3.w - 28 * u : A3.x + 28 * u; y = A3.y + 13 * u; }
      }
      anc.style.left = (ox + x) + "px";
      anc.style.top = (oy + y) + "px";
    });
    var svg = ch.querySelector("svg.lines");
    if (svg) {
      svg.setAttribute("width", String(g.width));
      svg.setAttribute("height", String(g.height));
      svg.style.left = ox + "px";
      svg.style.top = oy + "px";
      svg.style.setProperty("--lw", Math.max(1 / (window.devicePixelRatio || 1), 1.3 * u) + "px");
      svg.style.setProperty("--da", (5 * u) + "px " + (4 * u) + "px");
      if (tvSel === null) {
        svg.innerHTML = "";
      } else {
        var th0 = (tvSel + 4) % 12, th1 = (tvSel + 8) % 12, xg = (tvSel + 6) % 12;
        function C(i) { var r = ra(i); return [Math.round(r.x + r.w / 2) + 0.5, Math.round(r.y + r.h / 2) + 0.5]; }
        function seg(i, j, cls) { var p1 = C(i), p2 = C(j); return '<line class="ln ' + cls + '" data-rel="' + cls.split(" ")[0] + '" x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '"/>'; }
        function dot(i, cls) { var p0 = C(i); return '<circle class="dot ' + cls + '" cx="' + p0[0] + '" cy="' + p0[1] + '" r="' + Math.max(2, (cls === "goc" ? 3.8 : 2.8) * u).toFixed(2) + '"/>'; }
        svg.innerHTML = seg(tvSel, th0, "tamhop") + seg(tvSel, th1, "tamhop") + seg(th0, th1, "tamhop tamhop-day") + seg(tvSel, xg, "xung") + dot(th0, "tamhop") + dot(th1, "tamhop") + dot(xg, "xung") + dot(tvSel, "goc");
      }
    }
  }

  function dongSaoPop() {
    var pop = document.getElementById("tv-sao-pop");
    if (pop) pop.remove();
    var bg = document.getElementById("tv-sao-bg");
    if (bg) bg.remove();
    saoAnchorEl = null;
  }

  function capNhatSaoPop() {
    var pop = document.getElementById("tv-sao-pop");
    if (!pop || !saoAnchorEl || !saoAnchorEl.isConnected) return;
    if (window.innerWidth <= 767) {
      pop.style.left = "";
      pop.style.top = "";
      return;
    }
    var r = saoAnchorEl.getBoundingClientRect();
    if (r.bottom < 72 || r.top > window.innerHeight - 24) {
      dongSaoPop();
      return;
    }
    var w = Math.min(344, window.innerWidth - 24);
    var h = pop.offsetHeight || 220;
    var left = Math.max(12, Math.min(window.innerWidth - w - 12, Math.round((r.left + r.right) / 2 - w / 2)));
    var top = (window.innerHeight - r.bottom - 12 >= h + 8) ? Math.round(r.bottom + 8) : Math.max(12, Math.round(r.top - h - 8));
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  window.addEventListener("scroll", capNhatSaoPop, { passive: true, capture: true });
  window.addEventListener("resize", function () {
    capNhatSaoPop();
    if (curScreen === "tu-vi") requestAnimationFrame(dinhViLaSoTuVi);
  });

  function dongZoom() {
    var z = document.getElementById("zoom");
    if (z) z.remove();
    document.documentElement.classList.remove("zm-on");
  }

  function chuyenManHinh(id, giuViTriCuon) {
    var target = document.getElementById("scr-" + id);
    if (!target) return;
    dongSaoPop();
    dongZoom();
    curScreen = id;
    document.querySelectorAll(".vtc-screen").forEach(function (el) {
      el.hidden = el.id !== "scr-" + id;
    });
    document.querySelectorAll(".vtc-demo-pill").forEach(function (b) {
      b.setAttribute("aria-current", b.getAttribute("data-go") === id ? "true" : "false");
    });
    if (!giuViTriCuon) window.scrollTo({ top: 0, behavior: "auto" });
    if (id === "tu-vi") requestAnimationFrame(dinhViLaSoTuVi);
  }

  function anhXaHrefSangManHinh(href) {
    if (!href) return null;
    var u = href.split("#")[0].split("?")[0];
    if (u === "/" || u === "") return "trang-chu";
    if (u === "/lap-la-so") return "lap-la-so";
    if (u.indexOf("/tu-vi") !== -1) return "tu-vi";
    if (u.indexOf("/bat-tu") !== -1) return "bat-tu";
    if (u === "/lich-van-nien") {
      if (href.indexOf("doi-ngay") !== -1) setTimeout(function () { chonLvnTab(2); }, 20);
      return "lich-van-nien";
    }
    if (u === "/chon-ngay-tot") return "chon-ngay-tot";
    if (u === "/xem-tuoi") return "xem-tuoi";
    if (u === "/ho-so") return "ho-so";
    if (u === "/phuong-phap") return "phuong-phap";
    return null;
  }

  // --- Tương tác Thiên Bàn (Trang chủ) ---
  function capNhatThienBan(idx) {
    var scr = document.getElementById("scr-trang-chu");
    if (!scr) return;
    var ban = scr.querySelector(".tb-ban");
    var tia = scr.querySelector(".tb-tia");
    var tam = scr.querySelector(".tb-tam");
    if (!ban || !tia || !tam) return;
    ban.classList.toggle("is-pinned", tbPin !== null);
    var h = idx !== null && idx !== undefined ? idx : tbPin;
    var st = h !== null && DATA.tbStates[h] ? DATA.tbStates[h] : DATA.tbDefault;
    tia.innerHTML = st.tia || "";
    tia.classList.toggle("is-on", h !== null);
    tam.innerHTML = st.tam || "";
    var th1 = h !== null ? (h + 4) % 12 : -1;
    var th2 = h !== null ? (h + 8) % 12 : -1;
    var xung = h !== null ? (h + 6) % 12 : -1;
    scr.querySelectorAll(".tb-cc .tb-nut").forEach(function (btn, k) {
      btn.classList.toggle("is-active", k === h);
      btn.classList.toggle("is-tamhop", k === th1 || k === th2);
      btn.classList.toggle("is-xung", k === xung);
      btn.setAttribute("aria-pressed", k === tbPin ? "true" : "false");
    });
  }

  // --- Tương tác Tử Vi ---
  function chonTabTuVi(k) {
    var scr = document.getElementById("scr-tu-vi");
    if (!scr || !DATA.tvTabs[k]) return;
    scr.querySelectorAll('[role="tab"][data-tab]').forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-tab") === k ? "true" : "false");
    });
    var than = scr.querySelector(".tv-luan-than");
    if (than) than.innerHTML = DATA.tvTabs[k];
  }

  function chonCungTuVi(idx) {
    var scr = document.getElementById("scr-tu-vi");
    if (!scr) return;
    dongSaoPop();
    tvSel = idx;
    var st = idx !== null && DATA.tvCung[idx] ? DATA.tvCung[idx] : DATA.tvDefault;
    var xem = scr.querySelector("#tv-xem");
    if (xem && st.xem) xem.innerHTML = st.xem;
    var cells = scr.querySelectorAll("#ch .cell");
    if (st.cellClasses && cells.length === st.cellClasses.length) {
      cells.forEach(function (c, i) { c.className = st.cellClasses[i]; });
    }
    var lines = scr.querySelector("#fr svg.lines");
    if (lines && st.linesSvg !== undefined) lines.innerHTML = st.linesSvg;
    requestAnimationFrame(dinhViLaSoTuVi);
    if (idx !== null && st.tab) chonTabTuVi(st.tab);
  }

  function moSaoPopover(targetEl) {
    var ten = targetEl.getAttribute("data-sao") || "";
    if (!ten) return;
    var cell = targetEl.closest(".cell");
    var cung = cell ? ((cell.querySelector(".tag") && cell.querySelector(".tag").childNodes[0] ? cell.querySelector(".tag").childNodes[0].textContent : "") || "").trim() : "";
    var br = targetEl.getAttribute("data-br") || "";
    var hoa = targetEl.getAttribute("data-hoa") || "";
    var key = ten + "|" + cung + "|" + br + "|" + hoa;
    var html = DATA.tvStars[key] || DATA.tvStars[ten];
    if (!html) return;

    var cu = document.getElementById("tv-sao-pop");
    if (cu && cu.getAttribute("data-key") === key) {
      dongSaoPop();
      return;
    }
    dongSaoPop();
    saoAnchorEl = targetEl;
    var bg = document.createElement("div");
    bg.id = "tv-sao-bg";
    bg.className = "tv-sao-bg";
    bg.setAttribute("aria-hidden", "true");
    document.body.appendChild(bg);
    var pop = document.createElement("div");
    pop.id = "tv-sao-pop";
    pop.setAttribute("data-key", key);
    pop.className = "tv-sao-pop khung-kep";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Giải nghĩa sao " + ten);
    pop.innerHTML = html;
    document.body.appendChild(pop);
    capNhatSaoPop();
  }

  function moZoomTuVi() {
    if (!DATA.tvZoomHtml || document.getElementById("zoom")) return;
    var wrap = document.createElement("div");
    wrap.innerHTML = DATA.tvZoomHtml;
    var z = wrap.firstElementChild;
    if (!z) return;
    document.body.appendChild(z);
    document.documentElement.classList.add("zm-on");
    var zms = z.querySelector("#zms");
    var lbl = z.querySelector(".zm-k");
    var curK = 2;
    function capNhatK(nk) {
      curK = Math.max(1, Math.min(2.5, nk));
      if (zms) zms.style.setProperty("--k", String(curK));
      if (lbl) lbl.textContent = String(Math.round(curK * 10) / 10).replace(".", ",") + "×";
    }
    capNhatK(2);
    z.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-z]");
      if (!b) return;
      var dz = b.getAttribute("data-z");
      if (dz === "x") dongZoom();
      else if (dz === "+") capNhatK(curK * 1.25);
      else if (dz === "-") capNhatK(curK * 0.8);
    });
  }

  // --- Tương tác Bát Tự ---
  function capNhatBatTuPanel() {
    var scr = document.getElementById("scr-bat-tu");
    if (!scr) return;
    scr.querySelectorAll("[data-nguon]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-nguon") === btNguon ? "true" : "false");
    });
    scr.querySelectorAll("[data-che]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-che") === btChe ? "true" : "false");
    });
    scr.querySelectorAll('[role="tab"][data-chuong]').forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-chuong") === btChuong ? "true" : "false");
    });
    var panel = scr.querySelector("#bt-panel");
    var html = DATA.btTabs[btNguon + ":" + btChe + ":" + btChuong] || DATA.btTabs["sau:" + btChe + ":" + btChuong];
    if (panel && html) panel.innerHTML = html;
  }

  function toSangBanBatTu(dsO, maQh) {
    var scr = document.getElementById("scr-bat-tu");
    if (!scr) return;
    var ban = scr.querySelector("#ban");
    if (!ban) return;
    var co = (dsO && dsO.length > 0) || !!maQh;
    ban.classList.toggle("co-sang", co);
    ban.querySelectorAll("[data-o]").forEach(function (el) {
      var k = el.getAttribute("data-o");
      el.classList.toggle("is-sang", !!(dsO && dsO.indexOf(k) !== -1));
    });
    ban.querySelectorAll(".bt-g[data-qh]").forEach(function (el) {
      el.classList.toggle("is-sang", !!(maQh && el.getAttribute("data-qh") === maQh));
    });
  }

  // --- Tương tác Lịch vạn niên / Chọn ngày tốt / Xem tuổi ---
  function chonLvnTab(idx) {
    var scr = document.getElementById("scr-lich-van-nien");
    if (scr && DATA.lvnPanels[idx]) scr.innerHTML = DATA.lvnPanels[idx];
  }
  function chonCntPill(idx) {
    var scr = document.getElementById("scr-chon-ngay-tot");
    if (scr && DATA.cntPanels[idx]) scr.innerHTML = DATA.cntPanels[idx];
  }
  function chonXtGt(idx) {
    var scr = document.getElementById("scr-xem-tuoi");
    if (scr && DATA.xtPanels[idx]) scr.innerHTML = DATA.xtPanels[idx];
  }

  // --- Lắng nghe sự kiện toàn trang ---
  document.addEventListener("mouseover", function (e) {
    if (curScreen === "trang-chu") {
      var nut = e.target.closest(".tb-cc .tb-nut");
      if (nut) {
        var all = Array.prototype.slice.call(document.querySelectorAll("#scr-trang-chu .tb-cc .tb-nut"));
        var idx = all.indexOf(nut);
        if (idx >= 0) capNhatThienBan(idx);
      }
    } else if (curScreen === "bat-tu") {
      var chip = e.target.closest("[data-sang-o], [data-sang-qh], .bt-chip-c");
      if (chip && !btGhim) {
        var oAttr = chip.getAttribute("data-sang-o") || chip.getAttribute("data-o") || "";
        var qhAttr = chip.getAttribute("data-sang-qh") || chip.getAttribute("data-qh") || "";
        if (oAttr || qhAttr) toSangBanBatTu(oAttr ? oAttr.split(",") : [], qhAttr || null);
      }
    }
  });

  document.addEventListener("mouseout", function (e) {
    if (curScreen === "trang-chu") {
      var ban = e.target.closest(".tb-ban");
      if (ban && !ban.contains(e.relatedTarget)) capNhatThienBan(null);
    } else if (curScreen === "bat-tu" && !btGhim) {
      var chip = e.target.closest("[data-sang-o], [data-sang-qh], .bt-chip-c");
      if (chip && !chip.contains(e.relatedTarget)) toSangBanBatTu([], null);
    }
  });

  document.addEventListener("click", function (e) {
    var t = e.target;

    // Đóng popover sao nếu bấm ra ngoài
    var pop = document.getElementById("tv-sao-pop");
    if (pop && !t.closest("#tv-sao-pop, .tv-sao-btn, [data-co-nghia='1']")) {
      dongSaoPop();
    }
    if (t.closest("#tv-sao-pop .tv-sao-x")) {
      dongSaoPop();
      return;
    }

    // Thanh điều khiển standalone
    var goBtn = t.closest(".vtc-demo-pill[data-go]");
    if (goBtn) {
      chuyenManHinh(goBtn.getAttribute("data-go"));
      return;
    }
    var thmDemo = t.closest(".vtc-demo-thm[data-t]");
    if (thmDemo) {
      datTheme(thmDemo.getAttribute("data-t"));
      return;
    }
    if (t.closest("#vtc-replay-km")) {
      phatKhaiMon(true);
      return;
    }
    if (t.closest("#vtc-toggle-bar")) {
      var bar = document.getElementById("vtc-demo-bar");
      if (bar) {
        var thu = bar.classList.toggle("is-thu-gon");
        t.closest("#vtc-toggle-bar").textContent = thu ? "Mở thanh" : "Thu gọn";
      }
      return;
    }

    // Đổi theme trên ThanhDau thật của trang
    var thmBtn = t.closest(".thm button");
    if (thmBtn) {
      var txt = (thmBtn.textContent || "").trim();
      if (txt === "Sáng") { datTheme("sang"); return; }
      if (txt === "Ấm") { datTheme("am"); return; }
      if (txt === "Tối") { datTheme("toi"); return; }
      var menu = thmBtn.parentElement && thmBtn.parentElement.querySelector(".thm-m");
      if (menu) { menu.hidden = !menu.hidden; return; }
    }

    // Chặn điều hướng thẻ <a> để chuyển màn mượt trong cùng tệp HTML
    var link = t.closest("a[href]");
    if (link) {
      var href = link.getAttribute("href") || "";
      if (href.startsWith("#")) return;
      var dich = anhXaHrefSangManHinh(href);
      if (dich) {
        e.preventDefault();
        chuyenManHinh(dich);
        return;
      }
    }

    // Tương tác theo từng màn hình
    if (curScreen === "trang-chu") {
      var tbNut = t.closest(".tb-cc .tb-nut");
      if (tbNut) {
        var dsNut = Array.prototype.slice.call(document.querySelectorAll("#scr-trang-chu .tb-cc .tb-nut"));
        var idx = dsNut.indexOf(tbNut);
        tbPin = tbPin === idx ? null : idx;
        capNhatThienBan(tbPin);
        return;
      }
      var flipBtn = t.closest(".cg-flip-btn");
      if (flipBtn) {
        var card = flipBtn.closest(".cg-card");
        if (card) {
          var dangLat = card.classList.contains("is-lat");
          document.querySelectorAll("#scr-trang-chu .cg-card.is-lat").forEach(function (c) { c.classList.remove("is-lat"); });
          if (!dangLat) card.classList.add("is-lat");
        }
        return;
      }
      var unflipBtn = t.closest(".cg-unflip-btn");
      if (unflipBtn) {
        var card2 = unflipBtn.closest(".cg-card");
        if (card2) card2.classList.remove("is-lat");
        return;
      }
      var miniCell = t.closest(".alt-mini-cell");
      if (miniCell) {
        var dsMini = Array.prototype.slice.call(document.querySelectorAll("#scr-trang-chu .alt-mini-cell"));
        var mIdx = dsMini.indexOf(miniCell);
        var mst = DATA.mhStates[mIdx];
        if (mst) {
          var mCard = document.querySelector("#scr-trang-chu .alt-mh-card");
          var mSvg = document.querySelector("#scr-trang-chu .alt-mini-svg");
          if (mCard) mCard.innerHTML = mst.card;
          if (mSvg) mSvg.innerHTML = mst.svg;
          dsMini.forEach(function (el, k) {
            el.setAttribute("data-rel", mst.rels[k] || "xa");
            el.setAttribute("aria-pressed", k === mIdx ? "true" : "false");
          });
        }
        return;
      }
    }

    if (curScreen === "tu-vi") {
      // Bấm sao có nghĩa trước khi nổi bọt lên .cell
      var saoEl = t.closest('#scr-tu-vi [data-co-nghia="1"][data-sao], #scr-tu-vi .tv-sao-btn[data-sao]');
      if (saoEl) {
        e.stopPropagation();
        moSaoPopover(saoEl);
        return;
      }
      var cellEl = t.closest("#scr-tu-vi #ch .cell");
      if (cellEl) {
        var dsCell = Array.prototype.slice.call(document.querySelectorAll("#scr-tu-vi #ch .cell"));
        var cIdx = dsCell.indexOf(cellEl);
        chonCungTuVi(tvSel === cIdx ? null : cIdx);
        return;
      }
      var nhayBtn = t.closest("#scr-tu-vi .tv-xem-nhay button");
      if (nhayBtn) {
        var txtCung = (nhayBtn.textContent || "").split(":")[1];
        if (txtCung) {
          var tenDich = txtCung.trim();
          var dsC = Array.prototype.slice.call(document.querySelectorAll("#scr-tu-vi #ch .cell"));
          var found = dsC.findIndex(function (c) {
            var tg = c.querySelector(".tag");
            return tg && tg.textContent.indexOf(tenDich) === 0;
          });
          if (found >= 0) chonCungTuVi(found);
        }
        return;
      }
      var docCungBtn = t.closest("#scr-tu-vi .tv-xem-foot .alt-btn-pri");
      if (docCungBtn) {
        var rc = document.querySelector("#scr-tu-vi #rc");
        if (rc) rc.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var veLaso = t.closest("#scr-tu-vi .tv-ve-laso");
      if (veLaso) {
        var lcol = document.querySelector("#scr-tu-vi #lcol");
        if (lcol) lcol.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var tabBtn = t.closest('#scr-tu-vi [role="tab"][data-tab]');
      if (tabBtn) {
        chonTabTuVi(tabBtn.getAttribute("data-tab"));
        return;
      }
      if (t.closest("#scr-tu-vi #zoomB")) {
        moZoomTuVi();
        return;
      }
      var anBtn = t.closest("#scr-tu-vi [data-an]");
      if (anBtn) {
        var lop = anBtn.getAttribute("data-an");
        var ch = document.querySelector("#scr-tu-vi #ch");
        if (ch && lop) {
          var dangAn = ch.classList.toggle("an-" + lop);
          anBtn.setAttribute("aria-pressed", dangAn ? "false" : "true");
        }
        return;
      }
      if (t.closest("#scr-tu-vi #chepAiB")) {
        var vanBan = document.querySelector("#scr-tu-vi .tv-luan-than")?.innerText || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(vanBan).catch(function () {});
        }
        baoThongBao("Đã chép nội dung tóm tắt lá số & bài luận Tử Vi vào bộ nhớ tạm.");
        return;
      }
    }

    if (curScreen === "bat-tu") {
      var ngBtn = t.closest("#scr-bat-tu [data-nguon]");
      if (ngBtn) {
        btNguon = ngBtn.getAttribute("data-nguon") || "sau";
        capNhatBatTuPanel();
        return;
      }
      var cheBtn = t.closest("#scr-bat-tu [data-che]");
      if (cheBtn) {
        btChe = cheBtn.getAttribute("data-che") || "doc";
        capNhatBatTuPanel();
        return;
      }
      var chBtn = t.closest('#scr-bat-tu [role="tab"][data-chuong]');
      if (chBtn) {
        btChuong = chBtn.getAttribute("data-chuong") || "tong";
        capNhatBatTuPanel();
        return;
      }
      var veLasoBt = t.closest("#scr-bat-tu .tv-ve-laso");
      if (veLasoBt) {
        var lcolBt = document.querySelector("#scr-bat-tu #lcol");
        if (lcolBt) lcolBt.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var oBan = t.closest("#scr-bat-tu #ban [data-o]");
      if (oBan) {
        var maO = oBan.getAttribute("data-o");
        if (btGhim === maO) {
          btGhim = null;
          toSangBanBatTu([], null);
        } else {
          btGhim = maO;
          toSangBanBatTu(maO ? [maO] : [], null);
        }
        return;
      }
      if (t.closest("#scr-bat-tu .bt-chay-ai")) {
        baoThongBao("Bản HTML độc lập dùng để thử giao diện ngoại tuyến. Luận chuyên sâu bằng Gemini AI hoạt động trên máy chủ Next.js / Vercel.");
        return;
      }
      if (t.closest("#scr-bat-tu #chepAiB")) {
        var vbBt = document.querySelector("#scr-bat-tu .bt-luan-than")?.innerText || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(vbBt).catch(function () {});
        }
        baoThongBao("Đã chép nội dung lá số & bài luận Bát Tự vào bộ nhớ tạm.");
        return;
      }
    }

    if (curScreen === "lich-van-nien") {
      var lvnTab = t.closest('#scr-lich-van-nien [role="tab"]');
      if (lvnTab) {
        var dsLvn = Array.prototype.slice.call(document.querySelectorAll('#scr-lich-van-nien [role="tab"]'));
        chonLvnTab(dsLvn.indexOf(lvnTab));
        return;
      }
    }

    if (curScreen === "chon-ngay-tot") {
      var cntBtn = t.closest("#scr-chon-ngay-tot .alt-viec-pills button");
      if (cntBtn) {
        var dsCnt = Array.prototype.slice.call(document.querySelectorAll("#scr-chon-ngay-tot .alt-viec-pills button"));
        chonCntPill(dsCnt.indexOf(cntBtn));
        return;
      }
    }

    if (curScreen === "xem-tuoi") {
      var xtBtn = t.closest("#scr-xem-tuoi .alt-gt-group button");
      if (xtBtn) {
        var dsXt = Array.prototype.slice.call(document.querySelectorAll("#scr-xem-tuoi .alt-gt-group button"));
        chonXtGt(dsXt.indexOf(xtBtn));
        return;
      }
    }
  });

  document.addEventListener("change", function (e) {
    if (curScreen === "bat-tu") {
      var sw = e.target.closest("#scr-bat-tu .bt-sw input[type='checkbox']");
      if (sw) {
        var ban = document.querySelector("#scr-bat-tu #ban");
        if (ban) ban.classList.toggle("an-tang", !sw.checked);
      }
    }
  });

  document.addEventListener("submit", function (e) {
    e.preventDefault();
    if (curScreen === "lap-la-so") {
      var dangBatTu = !!document.querySelector('#scr-lap-la-so [aria-pressed="true"][data-mon="bat-tu"], #scr-lap-la-so input[value="bat-tu"]:checked');
      chuyenManHinh(dangBatTu ? "bat-tu" : "tu-vi");
      baoThongBao("Đang mở lá số mẫu tích hợp sẵn trong tệp HTML thử nghiệm ngoại tuyến.");
      return;
    }
    if (e.target.closest(".hai")) {
      baoThongBao("Ngăn Hỏi AI trực tiếp cần máy chủ Next.js / Vercel. Bạn có thể bấm «Chép cho AI» để dán sang khung chat bất kỳ.");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (document.getElementById("zoom")) { dongZoom(); return; }
      if (document.getElementById("tv-sao-pop")) { dongSaoPop(); return; }
      if (curScreen === "trang-chu" && tbPin !== null) {
        tbPin = null;
        capNhatThienBan(null);
      }
    }
  });

  // Khởi tạo theme + hiệu ứng Khai Môn mở cổng lần đầu
  var savedTheme = "sang";
  try { savedTheme = localStorage.getItem("hh-theme") || "sang"; } catch (e) {}
  datTheme(savedTheme);
  if (location.search.indexOf("khaimon=0") === -1) {
    phatKhaiMon(false);
  }
})();
`;

const htmlOut = `<!DOCTYPE html>
<html lang="vi" data-theme="sang">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#F3EDE2" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Vấn Thiên Các · Bản thử nghiệm giao diện độc lập (alt-thien-ban Vòng 3.5c)</title>
  <style>${cssInline}\n${extraCss}</style>
</head>
<body>
  ${khaiMonHtml}

  <nav class="vtc-demo-bar" id="vtc-demo-bar" aria-label="Thanh chuyển nhanh bản thử nghiệm">
    <span class="vtc-demo-badge">VẤN THIÊN CÁC · BẢN THỬ NGHIỆM ALT</span>
    <div class="vtc-demo-nav">
      ${SCREENS.map((s, idx) => `<button type="button" class="vtc-demo-pill" data-go="${s.id}" aria-current="${idx === 0 ? "true" : "false"}">${s.nhan}</button>`).join("\n      ")}
    </div>
    <div class="vtc-demo-right">
      <button type="button" class="vtc-demo-thm" data-t="sang" aria-pressed="true">Sáng</button>
      <button type="button" class="vtc-demo-thm" data-t="am" aria-pressed="false">Ấm</button>
      <button type="button" class="vtc-demo-thm" data-t="toi" aria-pressed="false">Tối</button>
      <button type="button" class="vtc-demo-act" id="vtc-replay-km">Mở lại Khai Môn</button>
      <button type="button" class="vtc-demo-act" id="vtc-toggle-bar">Thu gọn</button>
    </div>
  </nav>

  ${SCREENS.map((s, idx) => `<div class="vtc-screen" id="scr-${s.id}"${idx === 0 ? "" : " hidden"}>${s.html}</div>`).join("\n  ")}

  <div class="vtc-toast" id="vtc-toast" role="status" aria-live="polite"></div>
  <script id="vtc-data" type="application/json">${payloadJson}</script>
  <script>${clientJs}</script>
</body>
</html>
`;

// Kiểm tra tuyệt đối không còn rò đường dẫn máy chủ cục bộ hoặc /_next/
if (htmlOut.includes("http://localhost:") || htmlOut.includes("/_next/")) {
  throw new Error("Tệp HTML xuất ra vẫn còn chứa chuỗi http://localhost: hoặc /_next/!");
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, htmlOut, "utf8");
const sizeKb = (Buffer.byteLength(htmlOut, "utf8") / 1024).toFixed(1);
console.log(`\nĐã xuất thành công: ${OUT_FILE} (${sizeKb} KB)`);
