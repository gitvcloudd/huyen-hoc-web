// Chép CSS của PA4 (docs/thiet_ke/phuong_an/nguon/) sang web/src/styles/pa4/, giữ nguyên từng dòng.
//   node scripts/chep_css_pa4.mjs
// - base.css, pa4_theme.css, pa4_o.css: chép thẳng.
// - pa4.html: lấy khối <style> riêng của trang (khối không có chỗ giữ /*...*/), ghi thành trang.css.
// Sửa giao diện Tử Vi thì sửa ở PA4 rồi chạy lại script này, để hai bản không lệch nhau.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const nguon = path.join(here, "..", "..", "docs", "thiet_ke", "phuong_an", "nguon");
const den = path.join(here, "..", "src", "styles", "pa4");
fs.mkdirSync(den, { recursive: true });
const dau = (f) => `/* Chép tự động từ docs/thiet_ke/phuong_an/nguon/${f} bằng web/scripts/chep_css_pa4.mjs. Không sửa tay. */\n`;

for (const [f, ra] of [["base.css", "base.css"], ["pa4_theme.css", "theme.css"], ["pa4_o.css", "o.css"]]) {
  fs.writeFileSync(path.join(den, ra), dau(f) + fs.readFileSync(path.join(nguon, f), "utf8"));
}
const html = fs.readFileSync(path.join(nguon, "pa4.html"), "utf8");
const khoi = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).filter((s) => !/^\s*\/\*[A-Z0-9_]+\*\/\s*$/.test(s));
if (khoi.length !== 1) throw new Error(`pa4.html: cần đúng một khối <style> riêng, thấy ${khoi.length}`);
fs.writeFileSync(path.join(den, "trang.css"), dau("pa4.html (khối <style> của trang)") + khoi[0].trim() + "\n");
console.log("đã chép CSS PA4 vào", den);
