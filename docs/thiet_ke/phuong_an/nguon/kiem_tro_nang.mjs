// Rà trợ năng tự động cho PA4 (WCAG 2.1 AA, phần máy kiểm được):
//  - vùng chạm ≥ 44×44 trên điện thoại (2.5.5) cho mọi thành phần bấm được;
//  - ô nhập có nhãn (3.3.2), nút và liên kết có tên (4.1.2), ảnh có alt (1.1.1);
//  - phóng 200% (khổ 720) không tràn ngang (1.4.10).
//   node kiem_tro_nang.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html>
import path from "node:path";
import { pathToFileURL } from "node:url";
const [, , pw, file] = process.argv;
const U = pathToFileURL(path.resolve(file)).href, MAU = "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00";
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
let loi = 0;
const LS = async (p) => p.locator("#mt-laso").click();
const TRANG = [["trang chủ", "#/"], ["trang chủ · menu", "#/", async (p) => p.locator("#menuB").click()], ["trang nhập", "#/lap"], ["lá số · Luận giải", MAU],
  ["lá số · tab Lá số", MAU, LS], ["lá số · tấm chi tiết cung", MAU, async (p) => { await LS(p); await p.locator("#ch .cell.is-life").click(); }],
  ["lá số · phóng to", MAU, async (p) => { await LS(p); await p.locator("#zoomB").click(); }], ["Hỏi AI", MAU, async (p) => p.locator("#mt-ai").click()]];
async function quet(p) {
  return p.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
    const ten = (e) => (e.getAttribute("aria-label") || e.textContent || e.getAttribute("title") || "").trim();
    const nho = [], khongTen = [], khongNhan = [], anh = [];
    for (const e of document.querySelectorAll("a[href],button,input,select,[role=button],[tabindex='0']")) {
      if (!vis(e) || e.disabled) continue;
      if (e.closest("p,li small") && e.tagName === "A" && e.closest("p")) continue; // liên kết trong câu văn: miễn theo 2.5.5
      const r = e.getBoundingClientRect();
      if ((r.width < 44 || r.height < 44) && e.type !== "checkbox") nho.push(`${e.tagName.toLowerCase()} "${ten(e).slice(0, 26)}" ${Math.round(r.width)}×${Math.round(r.height)}`);
      if ((e.tagName === "BUTTON" || e.tagName === "A" || e.getAttribute("role") === "button") && !ten(e)) khongTen.push(e.outerHTML.slice(0, 60));
      if ((e.tagName === "INPUT" || e.tagName === "SELECT") && e.type !== "hidden") {
        const id = e.id, lab = (id && document.querySelector(`label[for="${id}"]`)) || e.closest("label") || e.getAttribute("aria-label") || e.getAttribute("aria-labelledby");
        if (!lab) khongNhan.push(e.outerHTML.slice(0, 60));
      }
    }
    for (const i of document.querySelectorAll("img")) if (!i.hasAttribute("alt")) anh.push(i.src.slice(0, 40));
    return { nho, khongTen, khongNhan, anh };
  });
}
for (const [ten, hash, act] of TRANG) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); await p.goto(U + hash); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  if (act) { await act(p); await p.waitForTimeout(300); }
  const r = await quet(p);
  const n = r.nho.length + r.khongTen.length + r.khongNhan.length + r.anh.length; loi += n;
  console.log(`${n ? "✗" : " "} 390 · ${ten}: vùng chạm nhỏ ${r.nho.length}, thiếu tên ${r.khongTen.length}, ô nhập thiếu nhãn ${r.khongNhan.length}, ảnh thiếu alt ${r.anh.length}`);
  if (n) console.log("    " + [...r.nho, ...r.khongTen, ...r.khongNhan, ...r.anh].slice(0, 30).join("\n    "));
  await ctx.close();
}
for (const [ten, hash] of TRANG.filter((x) => !x[2])) {
  const ctx = await b.newContext({ viewport: { width: 720, height: 450 } });
  const p = await ctx.newPage(); await p.goto(U + hash); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const t = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (t > 0) loi++;
  console.log(`${t > 0 ? "✗" : " "} phóng 200% (720px) · ${ten}: ${t > 0 ? `tràn ngang ${t}px` : "không tràn"}`);
  await ctx.close();
}
await b.close();
console.log(loi ? `\nCÒN ${loi} chỗ` : "\nTất cả đạt");
process.exit(loi ? 1 : 0);
