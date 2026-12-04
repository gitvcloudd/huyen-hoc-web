// Dựng biểu tượng trang và ảnh xem trước Open Graph (YEU_CAU_HAU_TRUONG.md B7, YEU_CAU_VIEC2B.md mục 3), bằng phông của chính trang.
//   node scripts/bieu_tuong.mjs [a|b]     a (mặc định): chữ "V" Fraunces, chấm sao màu đồng; b: dấu triện chữ 問 (phông chữ Hán tự chứa)
// Ra: public/bieu-tuong/{a,b}/{icon-512,icon-192,apple-180,icon-48,icon-32}.png (cả hai phương án, để người dùng chọn qua ảnh);
//     phương án được chọn chép vào src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico, public/bieu-tuong/icon-{192,512}.png;
//     public/og.png (1200 × 630, chỉ tên trang và một dòng mô tả chung, không có dữ liệu người).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pw from "playwright";

const GOC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chon = process.argv[2] === "b" ? "b" : "a";
const f = (p) => "data:font/woff2;base64," + fs.readFileSync(path.join(GOC, p)).toString("base64");
const PHONG = `
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-latin-700-normal.woff2")}) format("woff2");unicode-range:U+0000-00FF}
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-vietnamese-700-normal.woff2")}) format("woff2");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:F;font-weight:700;src:url(${f("node_modules/@fontsource/tinos/files/tinos-latin-ext-700-normal.woff2")}) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:B;font-weight:500;src:url(${f("node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-500-normal.woff2")}) format("woff2");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:B;font-weight:500;src:url(${f("node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-500-normal.woff2")}) format("woff2");unicode-range:U+0000-00FF}
@font-face{font-family:H;src:url(${f("public/phong/noto-serif-sc-han-500.woff2")}) format("woff2")}
*{margin:0;box-sizing:border-box}body{background:transparent}`;
// Màu cổ điển giấy dó, mực than, đỏ son trầm, vàng đồng.
const GIAY = "#F3EDE2", MUC = "#231E1A", SON = "#9A2A1E", DONG_NET = "#9E7528", NGA = "#FBF8F2";
const BIEU = {
  a: `<div style="width:512px;height:512px;border-radius:112px;background:${NGA};position:relative;box-shadow:inset 0 0 0 10px ${DONG_NET}">
        <div style="position:absolute;left:0;right:0;top:118px;text-align:center;font:700 330px/1 F;color:${MUC}">V</div>
        <div style="position:absolute;left:236px;top:72px;width:40px;height:40px;border-radius:50%;background:${SON}"></div></div>`,
  b: `<div style="width:512px;height:512px;border-radius:96px;background:${SON};position:relative">
        <div style="position:absolute;inset:42px;border:12px solid ${NGA};border-radius:42px"></div>
        <div style="position:absolute;left:0;right:0;top:106px;text-align:center;font:304px/1 H;color:${NGA}">問</div></div>`,
};
const OG = `<div style="width:1200px;height:630px;background:${GIAY};display:flex;flex-direction:column;justify-content:center;padding:0 110px;position:relative">
  <div style="position:absolute;left:0;top:0;right:0;height:14px;background:${SON}"></div>
  <div style="position:absolute;left:28px;top:28px;right:28px;bottom:28px;border:2px solid ${DONG_NET};opacity:0.45"></div>
  <div style="font:700 108px/1.05 F;color:${MUC};letter-spacing:-0.5px">Vấn Thiên Các</div>
  <div style="margin-top:24px;font:500 38px/1.4 B;color:#463D35">Tử Vi Nam phái, Bát Tự và lịch vạn niên Việt Nam.</div></div>`;

const b = await pw.chromium.launch();
const p = await b.newPage({ deviceScaleFactor: 1 });
const chup = async (html, w, h, ra) => {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<!doctype html><meta charset="utf-8"><style>${PHONG}</style>${html}`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: ra, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
};
const thuNho = async (nguon, co, ra) => {
  await p.setViewportSize({ width: co, height: co });
  await p.setContent(`<!doctype html><style>*{margin:0}body{background:transparent}</style><img src="data:image/png;base64,${fs.readFileSync(nguon).toString("base64")}" style="width:${co}px;height:${co}px;display:block">`);
  await p.screenshot({ path: ra, omitBackground: true });
};
for (const k of ["a", "b"]) {
  const d = path.join(GOC, "public", "bieu-tuong", k); fs.mkdirSync(d, { recursive: true });
  await chup(BIEU[k], 512, 512, path.join(d, "icon-512.png"));
  for (const co of [192, 180, 48, 32]) await thuNho(path.join(d, "icon-512.png"), co, path.join(d, co === 180 ? "apple-180.png" : `icon-${co}.png`));
}
await chup(OG, 1200, 630, path.join(GOC, "public", "og.png"));
await b.close();
// Phương án được chọn
const d = path.join(GOC, "public", "bieu-tuong", chon);
fs.copyFileSync(path.join(d, "icon-512.png"), path.join(GOC, "src", "app", "icon.png"));
fs.copyFileSync(path.join(d, "apple-180.png"), path.join(GOC, "src", "app", "apple-icon.png"));
for (const co of [192, 512]) fs.copyFileSync(path.join(d, `icon-${co}.png`), path.join(GOC, "public", "bieu-tuong", `icon-${co}.png`));
// favicon.ico: tệp ICO chứa hai ảnh PNG 32 và 48 (định dạng ICO nhúng PNG, mọi trình duyệt hiện nay đọc được)
const anh = [32, 48].map((co) => ({ co, buf: fs.readFileSync(path.join(d, `icon-${co}.png`)) }));
const dau = Buffer.alloc(6 + 16 * anh.length); dau.writeUInt16LE(0, 0); dau.writeUInt16LE(1, 2); dau.writeUInt16LE(anh.length, 4);
let vt = dau.length;
anh.forEach(({ co, buf }, i) => { const o = 6 + 16 * i; dau.writeUInt8(co, o); dau.writeUInt8(co, o + 1); dau.writeUInt16LE(1, o + 4); dau.writeUInt16LE(32, o + 6); dau.writeUInt32LE(buf.length, o + 8); dau.writeUInt32LE(vt, o + 12); vt += buf.length; });
fs.writeFileSync(path.join(GOC, "src", "app", "favicon.ico"), Buffer.concat([dau, ...anh.map((x) => x.buf)]));
console.log(`đã dựng hai phương án, đang dùng phương án ${chon}; ảnh Open Graph public/og.png`);
