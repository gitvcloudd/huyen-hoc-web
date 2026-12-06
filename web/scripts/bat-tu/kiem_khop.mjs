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

const nenTuPhieu = (mdPath) => {
  const l = fs.readFileSync(mdPath, "utf8").split("\n").find((x) => /^NEN\s*\|/.test(x));
  if (!l) return undefined;
  const f = Object.fromEntries(l.split("|").slice(1).map((p) => p.trim().match(/^([^:]{1,20}):\s*(.*)$/)).filter(Boolean).map((m) => [m[1].trim().toLowerCase(), m[2].trim()]));
  const ds = (s) => s.split(/[,;]/).map((x) => x.trim()).filter(Boolean).join(",");
  return `cach=${f["cách"]};dung=${ds(f["dụng"])};hi=${ds(f["hỉ"])};ky=${ds(f["kỵ"])}`;
};

const CA = [
  { ten: "lá số giả 12/08/1994 07:20 nữ", hs: { lich: "duong", d: "1994-08-12", gio: "07:20", gt: "nu", nam_xem: 2026, nen: nenTuPhieu(path.join(KHO, "web", "src", "du-lieu", "bat-tu-mau", "phieu_luan.md")) } },
  { ten: "lá số giả 18/05/1992 09:30 nam (Dương Nam thuận)", hs: { lich: "duong", d: "1992-05-18", gio: "09:30", gt: "nam", nam_xem: 2026 } },
  { ten: "lá số giả 14/09/1995 14:20 nữ (Âm Nữ thuận)", hs: { lich: "duong", d: "1995-09-14", gio: "14:20", gt: "nu", nam_xem: 2026 } },
  { ten: "lá số giả 04/02/2001 03:30 nam (sát tiết khí)", hs: { lich: "duong", d: "2001-02-04", gio: "03:30", gt: "nam", nam_xem: 2026 } },
];
if (process.env.BAT_TU_CA_MAU && (process.env.CI || process.env.GITHUB_ACTIONS)) { console.error("BAT_TU_CA_MAU đang đặt trên máy kiểm tự động: ba ca người thật chỉ chạy ở máy nhà."); process.exit(1); }
const GOI_CA = path.join(KHO, "goi_bat_tu", "3_ca_mau_R12.0");
if (process.env.BAT_TU_CA_MAU === "1" && fs.existsSync(GOI_CA)) {
  for (const ca of ["ca1", "ca2", "ca3"]) {
    const dir = path.join(GOI_CA, ca);
    const pf = path.join(dir, "phieu.json");
    if (!fs.existsSync(pf)) continue;
    const pj = JSON.parse(fs.readFileSync(pf, "utf8"));
    const [ngay, gio] = String(pj.dau_vao?.gio_dia_phuong || "").split(/\s+/);
    const [dd, mm, yyyy] = (ngay || "").split("/");
    const gt = pj.dau_vao?.gioi_tinh === "nam" ? "nam" : "nu";
    if (!dd || !mm || !yyyy || !gio) continue;
    CA.push({ ten: `ca ${ca.slice(2)}`, ca, hs: { lich: "duong", d: `${yyyy}-${mm}-${dd}`, gio, gt, nam_xem: 2026, nen: nenTuPhieu(path.join(dir, "phieu_luan.md")) } });
  }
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
