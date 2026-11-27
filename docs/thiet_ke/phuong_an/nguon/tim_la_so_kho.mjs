// Quét lá số ngẫu nhiên (hạt giống cố định) để tìm cung đông sao nhất, phục vụ trang thử ô cung.
// Không tính ba vòng Bác Sĩ, Tràng Sinh, Thái Tuế (chúng nằm ở chân ô).
// Chạy trong thư mục dựng: node src/tim_la_so_kho.mjs [số lá số]
import fs from "node:fs";

const NN = new Function(fs.readFileSync("nn.js", "utf8") + ";return NN;")();
const N = +(process.argv[2] || 1500);
let seed = 20261127;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const VONG = new Set(["growth", "scholar", "year-ring"]);

const dem = {}, kho = [];
let maxTap = 0;
for (let k = 0; k < N; k++) {
  const y = 1930 + Math.floor(rnd() * 96), mo = 1 + Math.floor(rnd() * 12), d = 1 + Math.floor(rnd() * 28);
  const h = Math.floor(rnd() * 24), gt = rnd() < 0.5 ? "male" : "female";
  const date = `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`, time = `${String(h).padStart(2, "0")}:30`;
  const c = NN.castZiWei({ date, time, gender: gt, lang: "vi", viewYear: 2026 });
  let top = 0, topTap = 0;
  for (const p of c.palaces) {
    const s = p.stars.filter((x) => !VONG.has(x.kind));
    const tap = s.filter((x) => x.kind !== "major" && x.group !== "auspicious" && x.group !== "malefic").length;
    dem[s.length] = (dem[s.length] || 0) + 1;
    top = Math.max(top, s.length); topTap = Math.max(topTap, tap);
  }
  maxTap = Math.max(maxTap, topTap);
  if (top >= 12) kho.push({ date, time, gt: gt === "male" ? "nam" : "nu", top, topTap });
}
const tong = N * 12;
let cong = 0;
console.log(`${N} lá số, ${tong} cung. Số sao mỗi cung (không tính ba vòng):`);
for (const n of Object.keys(dem).map(Number).sort((a, b) => a - b)) { cong += dem[n]; console.log(`  ${String(n).padStart(2)} sao: ${String(dem[n]).padStart(5)} cung, cộng dồn ${(100 * cong / tong).toFixed(1)}%`); }
console.log(`tạp diệu nhiều nhất trong một cung: ${maxTap}`);
kho.sort((a, b) => b.top - a.top || b.topTap - a.topTap);
// 6 lá số khó: lấy đủ các mức 14, 13, 12 nếu có.
const chon = [];
for (const muc of [14, 13, 12]) for (const x of kho.filter((x) => x.top === muc)) if (chon.length < 6 && chon.filter((c) => c.top === muc).length < (muc === 14 ? 3 : 2)) chon.push(x);
for (const x of kho) if (chon.length < 6 && !chon.includes(x)) chon.push(x);
console.log("6 lá số khó:", JSON.stringify(chon));
