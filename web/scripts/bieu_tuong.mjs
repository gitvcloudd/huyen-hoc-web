// Dựng biểu tượng ấn đứng và ảnh Open Graph Lam Ngọc bằng phông và tranh nền tự chứa.
// Chạy: node scripts/bieu_tuong.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pw from "playwright";

const GOC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const f = (p) => "data:font/woff2;base64," + fs.readFileSync(path.join(GOC, p)).toString("base64");
const PHONG = `
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-latin-700-normal.woff2")}) format("woff2");unicode-range:U+0000-00FF}
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-vietnamese-700-normal.woff2")}) format("woff2");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-latin-ext-700-normal.woff2")}) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:B;font-weight:500;src:url(${f("node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-500-normal.woff2")}) format("woff2");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:B;font-weight:500;src:url(${f("node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-500-normal.woff2")}) format("woff2");unicode-range:U+0000-00FF}
@font-face{font-family:H;src:url(${f("public/phong/noto-serif-sc-han-500.woff2")}) format("woff2")}
*{margin:0;box-sizing:border-box}body{background:transparent}`;

const LAM = "#0F3145", SON = "#A62B20", KIM = "#C08E40", SU = "#F5FAFC";
const AN = `<svg viewBox="0 0 32 46" width="100%" height="100%" aria-hidden="true">
  <rect width="32" height="46" rx="2" fill="${SON}"/>
  <rect x="2.5" y="2.5" width="27" height="41" rx="1" fill="none" stroke="${SU}" stroke-width="1.4"/>
  <text fill="${SU}" font-family="H" font-size="14" text-anchor="middle">
    <tspan x="16" y="19">問</tspan><tspan x="16" y="36">天</tspan>
  </text>
</svg>`;

const BIEU = `<div style="width:100vw;height:100vh;position:relative;border-radius:18%;background:${LAM};display:grid;place-items:center">
  <div style="position:absolute;inset:6%;border:max(1px,1.4vw) solid ${KIM};border-radius:14%"></div>
  <div style="width:50%;height:72%">${AN}</div>
</div>`;

const tranh = fs.readFileSync(path.join(GOC, "public/tranh/nen-lam-ngoc-sang.webp")).toString("base64");
const OG = `<div style="width:1200px;height:630px;display:grid;place-items:center;position:relative;background:#E4EFF4">
  <img alt="" src="data:image/webp;base64,${tranh}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(245,250,252,.99) 8%,rgba(245,250,252,.84) 43%,transparent 76%)"></div>
  <div style="position:absolute;inset:28px;border:2px solid ${KIM};border-radius:4px"></div>
  <div style="position:relative;display:grid;justify-items:center;text-align:center;color:${LAM}">
    <div style="width:60px;height:86px">${AN}</div>
    <div style="margin-top:22px;font:700 100px/1.08 F">Vấn Thiên Các</div>
    <div style="margin-top:18px;font:500 30px/1.4 B">Tử Vi Nam phái, Bát Tự và lịch vạn niên Việt Nam</div>
  </div>
</div>`;

const b = await pw.chromium.launch({
  channel: process.env.BIEU_TUONG_KENH || (fs.existsSync(pw.chromium.executablePath()) ? undefined : "chrome"),
});
const p = await b.newPage({ deviceScaleFactor: 1 });
const chup = async (html, width, height) => {
  await p.setViewportSize({ width, height });
  await p.setContent(`<!doctype html><meta charset="utf-8"><style>${PHONG}</style>${html}`);
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  return p.screenshot({ omitBackground: true });
};

const anh = [];
try {
  const d = path.join(GOC, "public", "bieu-tuong");
  const app = path.join(GOC, "src", "app");
  fs.mkdirSync(d, { recursive: true });
  for (const co of [32, 48, 180, 192, 512]) {
    const buf = await chup(BIEU, co, co);
    if (co <= 48) anh.push({ co, buf });
    if (co === 180) fs.writeFileSync(path.join(app, "apple-icon.png"), buf);
    if (co === 192 || co === 512) fs.writeFileSync(path.join(d, `icon-${co}.png`), buf);
    if (co === 512) fs.writeFileSync(path.join(app, "icon.png"), buf);
  }
  fs.writeFileSync(path.join(GOC, "public", "og.png"), await chup(OG, 1200, 630));
} finally {
  await b.close();
}

// favicon.ico: tệp ICO chứa hai ảnh PNG 32 và 48 (định dạng ICO nhúng PNG, mọi trình duyệt hiện nay đọc được)

const dau = Buffer.alloc(6 + 16 * anh.length); dau.writeUInt16LE(0, 0); dau.writeUInt16LE(1, 2); dau.writeUInt16LE(anh.length, 4);
let vt = dau.length;
anh.forEach(({ co, buf }, i) => { const o = 6 + 16 * i; dau.writeUInt8(co, o); dau.writeUInt8(co, o + 1); dau.writeUInt16LE(1, o + 4); dau.writeUInt16LE(32, o + 6); dau.writeUInt32LE(buf.length, o + 8); dau.writeUInt32LE(vt, o + 12); vt += buf.length; });
fs.writeFileSync(path.join(GOC, "src", "app", "favicon.ico"), Buffer.concat([dau, ...anh.map((x) => x.buf)]));
console.log("Đã dựng ấn đứng, favicon và ảnh Open Graph Lam Ngọc.");
