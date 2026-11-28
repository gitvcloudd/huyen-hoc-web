// Kiểm khớp bộ tính Bát tự (YEU_CAU_VIEC2.md mục 3): kết quả qua trang web phải giống từng byte với khi chạy thẳng script.
//   node scripts/bat-tu/kiem_khop.mjs              → lá số giả 12/08/1994 07:20 nữ
//   BAT_TU_CA_MAU=1 node scripts/bat-tu/kiem_khop.mjs → thêm ba ca trong goi_bat_tu/3_ca_mau_R12.0 (người thật: chỉ chạy ở máy nhà, chỉ in số ca)
// Chạy thẳng: python bazi_calc.py ... --json --luu phieu.json; python phieu_may.py --phieu phieu.json --luu phieu_may.json [--nen ...]
// Qua web: POST <BASE>/api/bat-tu với cùng hồ sơ. So từng byte phieu.json và phieu_may.json.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KHO = path.join(HERE, "..", "..", "..");
const ENGINE = path.join(KHO, "engine", "bat_tu", "scripts");
const BASE = process.env.BASE || "http://localhost:3100";
const PY = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");

const CA = [{ ten: "lá số giả 12/08/1994 07:20 nữ", hs: { lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026 } }];
if (process.env.BAT_TU_CA_MAU && (process.env.CI || process.env.GITHUB_ACTIONS)) { console.error("BAT_TU_CA_MAU đang đặt trên máy kiểm tự động: ba ca người thật chỉ chạy ở máy nhà."); process.exit(1); }
if (process.env.BAT_TU_CA_MAU === "1") {
  const nenCua = (ca) => {
    const l = fs.readFileSync(path.join(KHO, "goi_bat_tu", "3_ca_mau_R12.0", ca, "phieu_luan.md"), "utf8").split("\n").find((x) => /^NEN\s*\|/.test(x));
    const f = Object.fromEntries(l.split("|").slice(1).map((p) => p.trim().match(/^([^:]{1,20}):\s*(.*)$/)).filter(Boolean).map((m) => [m[1].trim().toLowerCase(), m[2].trim()]));
    const ds = (s) => s.split(/[,;]/).map((x) => x.trim()).filter(Boolean).join(",");
    return `cach=${f["cách"]};dung=${ds(f["dụng"])};hi=${ds(f["hỉ"])};ky=${ds(f["kỵ"])}`;
  };
  // Ngày giờ lấy từ goi_bat_tu/3_ca_mau_R12.0/BAO_CAO.md (đề bài nguyên văn), năm xem 2026.
  CA.push({ ten: "ca 1", ca: "ca1", hs: { lich: "duong", d: "1998-05-30", gio: "11:30", gt: "nam", nam_xem: 2026, nen: nenCua("ca1") } });
  CA.push({ ten: "ca 2", ca: "ca2", hs: { lich: "duong", d: "1996-03-01", gio: "14:45", gt: "nu", nam_xem: 2026, nen: nenCua("ca2") } });
  CA.push({ ten: "ca 3", ca: "ca3", hs: { lich: "duong", d: "1996-05-16", gio: "11:30", gt: "nu", nam_xem: 2026, nen: nenCua("ca3") } });
}

let truot = 0;
for (const { ten, hs, ca } of CA) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bt-khop-"));
  const phieu = path.join(tmp, "phieu.json"), may = path.join(tmp, "phieu_may.json");
  execFileSync(PY, ["-X", "utf8", path.join(ENGINE, "bazi_calc.py"), "--ngay", hs.d, "--gio", hs.gio, "--gioi", hs.gt, "--nam-xem", String(hs.nam_xem), "--json", "--luu", phieu], { cwd: tmp });
  execFileSync(PY, ["-X", "utf8", path.join(ENGINE, "phieu_may.py"), "--phieu", phieu, "--luu", may, ...(hs.nen ? ["--nen", hs.nen] : [])], { cwd: tmp });
  const r = await fetch(BASE + "/api/bat-tu", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(hs) });
  const j = await r.json();
  if (!r.ok) { truot++; console.log(`✗ ${ten}: trang web báo lỗi ${r.status} ${j.loi}`); continue; }
  const a1 = fs.readFileSync(phieu), a2 = fs.readFileSync(may), b1 = Buffer.from(j.phieu, "utf8"), b2 = Buffer.from(j.phieu_may, "utf8");
  const k1 = a1.equals(b1), k2 = a2.equals(b2);
  if (!k1 || !k2) truot++;
  console.log(`${k1 && k2 ? "  khớp" : "✗ KHÁC"}  ${ten}: phieu.json ${k1 ? "trùng" : "khác"} (${a1.length} byte), phieu_may.json ${k2 ? "trùng" : "khác"} (${a2.length} byte)`);
  if (ca) {
    // Đối chiếu thêm với tệp đã lưu của ca (bản R12.0 chạy ngày 24/11): chỉ để ghi nhận, không tính là trượt.
    const luu = (f) => fs.readFileSync(path.join(KHO, "goi_bat_tu", "3_ca_mau_R12.0", ca, f));
    console.log(`         so với tệp đã lưu của ${ten}: phieu.json ${luu("phieu.json").equals(a1) ? "trùng" : "khác"}, phieu_may.json ${luu("phieu_may.json").equals(a2) ? "trùng" : "khác"}`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(truot ? `\n${truot} ca khác` : `\n${CA.length}/${CA.length} ca khớp từng byte`);
process.exit(truot ? 1 : 0);
