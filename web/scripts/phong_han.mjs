// Tạo lại tập con phông chữ Hán tự chứa (YEU_CAU_HAU_TRUONG.md B1): Noto Serif SC (OFL 1.1), độ đậm 500,
// chỉ gồm 10 can, 12 chi, 5 hành và mọi chữ Hán khác xuất hiện trong src/ (kể cả bài mẫu), cộng 問天閣.
//   node scripts/phong_han.mjs        → public/phong/noto-serif-sc-han-500.woff2 và in danh sách chữ cho src/styles/fonts.css
// Chỉ chạy lúc làm (gọi Google Fonts với tham số text=, gửi đi danh sách chữ Hán, không có dữ liệu người). Lúc chạy trang không gọi dịch vụ ngoài.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GOC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chu = new Set(
  "甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥木火土金水問天閣壹貳參紫微斗數八字命理命宮宫父母福德田宅官祿禄奴僕仆遷移迁疾厄財财帛子女夫妻兄弟身曆月換吉囍開土行契屬合宅限春柱書冊星陰陽日時節氣直歲"
);
const quet = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) quet(p);
    else if (/\.(ts|tsx|css|json|md)$/.test(f.name)) {
      for (const c of fs.readFileSync(p, "utf8").match(/[㐀-鿿]/g) || []) chu.add(c);
    }
  }
};
quet(path.join(GOC, "src"));
const text = [...chu].sort().join("");
const css = await (
  await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500&display=block&text=${encodeURIComponent(text)}`,
    { headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36" } }
  )
).text();
const url = css.match(/url\((https:[^)]+)\)/)?.[1];
const range = css.match(/unicode-range:\s*([^;]+);/)?.[1];
if (!url) throw new Error("Không đọc được địa chỉ tệp phông từ Google Fonts.");
const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
fs.mkdirSync(path.join(GOC, "public", "phong"), { recursive: true });
fs.writeFileSync(path.join(GOC, "public", "phong", "noto-serif-sc-han-500.woff2"), buf);
console.log(`${chu.size} chữ, ${buf.length} byte\n${text}\nunicode-range: ${range}`);
