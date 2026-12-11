// Tạo lại tập con phông chữ Hán tự chứa (YEU_CAU_HAU_TRUONG.md B1): Noto Serif SC (OFL 1.1), độ đậm 500,
// Gồm 10 can, 12 chi, 5 hành, chữ của ấn và lịch pháp, và chữ Hán xuất hiện trong src/.
//   node scripts/phong_han.mjs        → public/phong/noto-serif-sc-han-500.woff2 và in danh sách chữ cho src/styles/fonts.css
// Chỉ chạy lúc làm (gọi Google Fonts với tham số text=, gửi đi danh sách chữ Hán, không có dữ liệu người). Lúc chạy trang không gọi dịch vụ ngoài.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GOC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chu = new Set([
  "甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥木火土金水",
  "問天閣曆吉歲壹貳參",
  "紫微斗數八字命理命宮宫父母福德田宅官祿禄奴僕仆遷移迁疾厄財财帛子女夫妻兄弟身月換囍開土行契屬合宅限春柱書冊星陰陽日時節氣直",
].join(""));
const quet = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) quet(p);
    else if (/\.(ts|tsx|css|json|md)$/.test(f.name)) {
      for (const c of fs.readFileSync(p, "utf8").match(/\p{Unified_Ideograph}/gu) || []) chu.add(c);
    }
  }
};
quet(path.join(GOC, "src"));
const text = [...chu].sort().join("");
if (process.argv.includes("--danh-sach")) {
  console.log(text);
  process.exit(0);
}
const bangPhong = await fetch(
  `https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500&display=block&text=${encodeURIComponent(text)}`,
  {
    headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36" },
    signal: AbortSignal.timeout(15000),
  },
);
if (!bangPhong.ok) throw new Error(`Google Fonts trả mã ${bangPhong.status}.`);
const css = await bangPhong.text();
const url = css.match(/url\((https:[^)]+)\)/)?.[1];
const range = css.match(/unicode-range:\s*([^;]+);/)?.[1];
if (!url) throw new Error("Không đọc được địa chỉ tệp phông từ Google Fonts.");
const phong = await fetch(url, { signal: AbortSignal.timeout(15000) });
if (!phong.ok) throw new Error(`Không tải được tệp phông (HTTP ${phong.status}).`);
const buf = Buffer.from(await phong.arrayBuffer());
if (buf.subarray(0, 4).toString() !== "wOF2" || buf.length >= 30000) {
  throw new Error(`Tệp phông phải ở dạng WOFF2 và dưới 30.000 byte. Nhận được ${buf.length} byte.`);
}
fs.mkdirSync(path.join(GOC, "public", "phong"), { recursive: true });
fs.writeFileSync(path.join(GOC, "public", "phong", "noto-serif-sc-han-500.woff2"), buf);
console.log(`${chu.size} chữ, ${buf.length} byte\n${text}\nunicode-range: ${range}`);
