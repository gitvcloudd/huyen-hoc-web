// Đo tỉ lệ chip căn cứ tra được tới chữ trên bàn tứ trụ, và đọc quan hệ nguyên cục, trên bài mẫu của lá số giả và ba ca mẫu.
//   node --no-warnings scripts/bat-tu/kiem_can_cu.mjs   (ba ca người thật chỉ chạy ở máy nhà; chỉ in số đếm)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import os from "node:os";
import { doiPhieuLuan } from "../../src/lib/bat-tu/doi.ts";
import { quanHeNguyenCuc } from "../../src/lib/bat-tu/phieu.ts";
import { chipCanCu } from "../../src/lib/bat-tu/can-cu.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url)), KHO = path.join(HERE, "..", "..", "..");
const PY = process.platform === "win32" ? "python" : "python3";
const phieuGia = () => { const f = path.join(os.tmpdir(), "bt_gia.json"); execFileSync(PY, ["-X", "utf8", path.join(KHO, "engine", "bat_tu", "scripts", "bazi_calc.py"), "--ngay", "1994-08-12", "--gio", "07:20", "--gioi", "nu", "--nam-xem", "2026", "--json", "--luu", f]); return JSON.parse(fs.readFileSync(f, "utf8")); };
const CA = [["lá số giả (bài mẫu)", phieuGia(), fs.readFileSync(path.join(KHO, "web", "src", "du-lieu", "bat-tu-mau", "phieu_luan.md"), "utf8")]];
for (const ca of ["ca1", "ca2", "ca3"]) { const g = path.join(KHO, "goi_bat_tu", "3_ca_mau_R12.0", ca); if (fs.existsSync(g)) CA.push([`ca ${ca.slice(2)}`, JSON.parse(fs.readFileSync(path.join(g, "phieu.json"), "utf8")), fs.readFileSync(path.join(g, "phieu_luan.md"), "utf8")]); }
let tong = 0, duoc = 0;
for (const [ten, p, md] of CA) {
  const pl = doiPhieuLuan(md), qh = quanHeNguyenCuc(p);
  const dem = { "co-che": [0, 0], "quan-he": [0, 0], chu: [0, 0], nen: [0, 0], khac: [0, 0] };
  for (const k of pl.chuong.flatMap((c) => c.k)) for (const ch of chipCanCu(k.canCu, p, qh, pl.coChe)) { dem[ch.loai][0]++; if (ch.o.length) dem[ch.loai][1]++; }
  const t = Object.values(dem).reduce((a, x) => a + x[0], 0), d = Object.values(dem).reduce((a, x) => a + x[1], 0);
  tong += t; duoc += d;
  console.log(`${ten}: ${qh.length} đường nối (${qh.filter((q) => q.tang === "can").length} thiên can, ${qh.filter((q) => q.tang === "chi").length} địa chi, ${qh.filter((q) => q.chan.length > 2).length} nhiều chân); chip căn cứ ${d}/${t} tra được (${Math.round((100 * d) / t)}%) · cơ chế ${dem["co-che"][1]}/${dem["co-che"][0]}, quan hệ ${dem["quan-he"][1]}/${dem["quan-he"][0]}, chữ ${dem.chu[1]}/${dem.chu[0]}, NC ${dem.nen[1]}/${dem.nen[0]}, khác (vận, lời chung) 0/${dem.khac[0]}`);
}
console.log(`\nTổng: ${duoc}/${tong} chip tra được (${Math.round((100 * duoc) / tong)}%)`);
