// Kiểm trang in và PDF (YEU_CAU_VIEC2B.md Giai đoạn 8), lá số giả, Chromium (page.pdf chỉ có ở Chromium).
//   node scripts/kiem/kiem_in.mjs [thư mục lưu PDF]
// Mỗi môn × ba theme: bấm ⤓ → in, giữ trang in (window.__hhGiuIn), xuất PDF A4 rồi đọc lại bằng pdfjs:
//  - số trang hợp lý, không trang trắng (trang nào cũng có chữ ngoài đầu và chân trang);
//  - đầu trang "Vấn Thiên Các · môn · ngày sinh", chân trang năm xem, dòng phiên bản, "Trang i / n" ở mọi trang;
//  - chữ tiếng Việt đọc lại đúng dấu, chữ Hán của bàn tứ trụ đọc lại đúng; mọi phông đều nhúng (tên có tiền tố tập con);
//  - trang in luôn màu theme Sáng (nền trắng) dù đang xem theme nào;
//  - ô "Ẩn tên khi in và tải": mặc định ẩn; bỏ chọn thì in tên; đã chọn "Kèm tên" khi chia sẻ thì mặc định in tên.
import fs from "node:fs";
import path from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { BAT_TU, THEMES, TU_VI, den, moTrang } from "./chung.mjs";
import pw from "playwright";

const [, , luu] = process.argv;
if (luu) fs.mkdirSync(luu, { recursive: true });
const TEN = "Kiểm Thử In";
const coTen = (u) => u.replace(/&ten=[^&]*/, "") + "&ten=" + encodeURIComponent(TEN);
const MON = [
  { k: "tu-vi", ten: "Tử Vi", url: TU_VI, sinh: "19/9/1990, 20:00, nam", cho: "#ch .cell", trang: [2, 40], han: [], cuoiLaSo: "Tứ Hóa" },
  { k: "bat-tu", ten: "Bát Tự", url: BAT_TU, sinh: "12/8/1994, 07:20, nữ", cho: "#ban .bt-tru", trang: [2, 60], han: ["甲", "戌", "壬", "申", "庚", "午", "辰"], cuoiLaSo: "Thân vượng hay nhược" },
];
const DAU_VIET = /[ăâđêôơưấầẩẫậắằẳẵặếềểễệốồổỗộớờởỡợứừửữựíìỉĩịúùủũụýỳỷỹỵáàảãạéèẻẽẹóòỏõọ]/giu;

const b = await pw.chromium.launch();
let truot = 0;
const ok = (dk, ten, ct = "") => { if (!dk) truot++; console.log(`  ${dk ? "đạt " : "TRƯỢT"} ${ten}${ct ? " " + ct : ""}`); };

async function inPdf({ url, theme, cho, kemTen = null, bamAn = false }) {
  const { ctx, p } = await moTrang(b, 1440, theme);
  await ctx.addInitScript((k) => { window.__hhGiuIn = true; if (k != null) { try { localStorage.setItem("hh-kem-ten", k); } catch { /* chặn */ } } }, kemTen);
  await den(p, url);
  await p.waitForSelector(cho, { state: "attached", timeout: 30000 });
  await p.locator("#taiB").click();
  if (bamAn) await p.locator('[data-tai="an"]').click(); // menu vẫn mở sau khi bấm ô
  const anChecked = await p.locator('[data-tai="an"]').getAttribute("aria-checked").catch(() => null);
  await p.locator('[data-tai="in"]').click();
  await p.waitForSelector("#in", { state: "attached" });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const themeIn = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  await p.emulateMedia({ media: "print" });
  const nen = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const buf = await p.pdf({ preferCSSPageSize: true, printBackground: true });
  const loi = p._loi.slice();
  await ctx.close();
  return { buf, themeIn, nen, anChecked, loi };
}

async function docPdf(buf) {
  const doc = await getDocument({ data: new Uint8Array(buf), verbosity: 0, disableFontFace: true, useSystemFonts: false }).promise;
  const trang = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const pg = await doc.getPage(i);
    const tc = await pg.getTextContent();
    trang.push(tc.items.map((x) => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " "));
  }
  await doc.cleanup?.();
  const raw = Buffer.from(buf).toString("latin1");
  const phong = [...new Set([...raw.matchAll(/\/BaseFont\s*\/([^\s/<>\[\]]+)/g)].map((m) => m[1]))];
  return { trang, phong };
}

for (const mon of MON) for (const theme of THEMES) {
  console.log(`== ${mon.ten} · ${theme}`);
  const r = await inPdf({ url: mon.url, theme, cho: mon.cho });
  if (luu) fs.writeFileSync(path.join(luu, `in_${mon.k}_${theme}.pdf`), r.buf);
  const { trang, phong } = await docPdf(r.buf);
  const n = trang.length;
  ok(n >= mon.trang[0] && n <= mon.trang[1], "số trang hợp lý", `${n} trang`);
  ok(r.themeIn === "sang" && /255, 255, 255/.test(r.nen), "trang in mang màu theme Sáng, nền trắng", `${r.themeIn} ${r.nen}`);
  const dau = `Vấn Thiên Các · ${mon.ten} · ${mon.sinh}`;
  const thieuDau = trang.map((t, i) => (t.includes(dau) ? 0 : i + 1)).filter(Boolean);
  ok(!thieuDau.length, "đầu trang có tên trang, môn, ngày sinh ở mọi trang", thieuDau.length ? `thiếu ở trang ${thieuDau.slice(0, 5)}` : dau);
  const thieuSo = trang.map((t, i) => (t.includes(`Trang ${i + 1} / ${n}`) ? 0 : i + 1)).filter(Boolean);
  ok(!thieuSo.length, "số trang ở mọi trang", thieuSo.length ? `thiếu ở trang ${thieuSo.slice(0, 5)}` : `Trang 1 / ${n} … Trang ${n} / ${n}`);
  ok(trang.every((t) => /Năm xem 2026 · bản dựng .+ · bộ tính .+/.test(t)), "chân trang có năm xem và dòng phiên bản ở mọi trang");
  const than = trang.map((t) => t.replace(dau, "").replace(/Năm xem 2026 · bản dựng[^\n]*/g, "").replace(/Trang \d+ \/ \d+/g, "").replace(/\s+/g, ""));
  const trang0 = than.map((t, i) => (t.length < 40 ? i + 1 : 0)).filter(Boolean);
  ok(!trang0.length, "không trang trắng", trang0.length ? `trang ${trang0} gần như trống` : `ít nhất ${Math.min(...than.map((t) => t.length))} ký tự mỗi trang`);
  ok(trang[0].includes(mon.cuoiLaSo) && !trang[1].includes(mon.cuoiLaSo), "lá số nằm gọn ở trang đầu", `"${mon.cuoiLaSo}" ở trang 1`);
  const tatCa = trang.join("\n");
  const dauViet = (tatCa.match(DAU_VIET) || []).length;
  ok(tatCa.includes("Vấn Thiên Các") && dauViet > 200 && !/�/.test(tatCa), "chữ tiếng Việt đọc lại đúng dấu", `${dauViet} chữ có dấu`);
  if (mon.han.length) { const thieu = mon.han.filter((c) => !trang[0].includes(c)); ok(!thieu.length, "chữ Hán của bàn tứ trụ đọc lại đúng ở trang đầu", thieu.length ? `thiếu ${thieu.join("")}` : mon.han.join("")); }
  const chuaNhung = phong.filter((f) => !/^[A-Z]{6}\+/.test(f));
  ok(phong.length > 0 && !chuaNhung.length, "mọi phông đều nhúng (tập con)", phong.map((f) => f.replace(/^[A-Z]{6}\+/, "")).join(", "));
  ok(r.loi.length === 0, "không lỗi trang khi in", r.loi.join(" | "));
}

console.log("== Ẩn tên khi in và tải (theme Sáng)");
for (const mon of MON) {
  const url = coTen(mon.url);
  let r = await inPdf({ url, theme: "sang", cho: mon.cho });
  let t = (await docPdf(r.buf)).trang.join("\n");
  ok(r.anChecked === "true" && !t.includes(TEN), `${mon.ten}: mặc định ẩn tên`, `ô đang ${r.anChecked}`);
  r = await inPdf({ url, theme: "sang", cho: mon.cho, bamAn: true });
  t = (await docPdf(r.buf)).trang.join("\n");
  ok(r.anChecked === "false" && t.includes(TEN), `${mon.ten}: bỏ chọn thì in tên`);
  r = await inPdf({ url, theme: "sang", cho: mon.cho, kemTen: "1" });
  t = (await docPdf(r.buf)).trang.join("\n");
  ok(r.anChecked === "false" && t.includes(TEN), `${mon.ten}: đã chọn "Kèm tên" khi chia sẻ thì mặc định in tên`);
}
console.log("== Bát Tự hồ sơ mới (bài nền): in đủ lá số và bài nền");
{
  const r = await inPdf({ url: "/ho-so/kiemnenbattu/bat-tu#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026", theme: "sang", cho: ".bt-luan .tabs" });
  const { trang } = await docPdf(r.buf);
  const toanBo = trang.join(" ").replace(/\s+/g, " ");
  ok(trang.length >= 4 && trang.length <= 25 && trang[0].includes("Vấn Thiên Các · Bát Tự · 19/9/1990"), "bài nền đủ trang in", `${trang.length} trang`);
  ok(toanBo.includes("Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."), "PDF bài nền có nguyên văn khuyến cáo Chương 7");
}
await b.close();
console.log(truot ? `\nTRƯỢT ${truot}` : "\nTất cả đạt");
process.exit(truot ? 1 : 0);
