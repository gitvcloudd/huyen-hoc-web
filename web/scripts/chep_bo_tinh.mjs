// Chép bộ tính Bát tự (engine/bat_tu) vào web/bo-tinh/bat_tu lúc dựng, để bản triển khai mang theo bộ tính (YEU_CAU_VIEC2B.md mục 3).
//   node scripts/chep_bo_tinh.mjs          (npm run build tự chạy trước next build)
// Trước khi chép, kiểm:
//   1. SHA-256 của tệp zip gốc ghi trong engine/bat_tu/NGUON.md khớp với tệp zip trong goi_bat_tu/;
//   2. mọi tệp trong engine/bat_tu (trừ NGUON.md) trùng từng byte với tệp cùng tên trong zip (thư mục luan-bat-tu-r12/).
// Sai một điều là dừng, không chép. Ra: web/bo-tinh/bat_tu/ và web/bo-tinh/bat_tu/CHEP.json (phiên bản, SHA-256, số tệp).
// Không chép gì từ goi_bat_tu/3_ca_mau_R12.0 (ba ca người thật).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const KHO = path.join(WEB, "..");
const NGUON = path.join(KHO, "engine", "bat_tu");
const DICH = path.join(WEB, "bo-tinh", "bat_tu");
const dung = (s) => { console.error(`chep_bo_tinh: ${s}`); process.exit(1); };

const nguonMd = fs.readFileSync(path.join(NGUON, "NGUON.md"), "utf8");
const shaGhi = nguonMd.match(/\*\*SHA-256:\*\*\s*`?([0-9A-Fa-f]{64})/)?.[1]?.toLowerCase();
const tepZip = nguonMd.match(/\*\*Tệp gốc:\*\*\s*`([^`]+)`/)?.[1];
const phienBan = nguonMd.match(/\*\*Phiên bản gói:\*\*\s*([^\s(]+)/)?.[1];
if (!shaGhi || !tepZip) dung("không đọc được SHA-256 hoặc tệp gốc trong NGUON.md");
const zipBuf = fs.readFileSync(path.join(KHO, tepZip));
const shaThat = crypto.createHash("sha256").update(zipBuf).digest("hex");
if (shaThat !== shaGhi) dung(`SHA-256 của ${tepZip} là ${shaThat}, NGUON.md ghi ${shaGhi}`);

// Đọc thư mục trung tâm của zip (đủ cho zip thường: không mã hóa, nén deflate hoặc lưu nguyên)
function docZip(b) {
  let e = b.length - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) dung("tệp zip hỏng");
  const n = b.readUInt16LE(e + 10); let o = b.readUInt32LE(e + 16);
  const out = new Map();
  for (let i = 0; i < n; i++) {
    const nen = b.readUInt16LE(o + 10), coNen = b.readUInt32LE(o + 20), dTen = b.readUInt16LE(o + 28), dThem = b.readUInt16LE(o + 30), dGhi = b.readUInt16LE(o + 32), vt = b.readUInt32LE(o + 42);
    const ten = b.toString("utf8", o + 46, o + 46 + dTen);
    const dl = vt + 30 + b.readUInt16LE(vt + 26) + b.readUInt16LE(vt + 28);
    if (!ten.endsWith("/")) out.set(ten, () => { const raw = b.subarray(dl, dl + coNen); return nen === 0 ? raw : zlib.inflateRawSync(raw); });
    o += 46 + dTen + dThem + dGhi;
  }
  return out;
}
const zip = docZip(zipBuf);
const goc = [...zip.keys()].find((k) => k.endsWith("SKILL.md"))?.replace(/SKILL\.md$/, "") ?? "";
const tatCa = (d, tien = "") => fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? tatCa(path.join(d, x.name), `${tien}${x.name}/`) : [`${tien}${x.name}`]));
const tep = tatCa(NGUON).filter((t) => !t.includes("__pycache__"));
const lech = [];
for (const t of tep) {
  if (t === "NGUON.md") continue;
  const z = zip.get(goc + t);
  if (!z) { lech.push(`${t}: không có trong zip`); continue; }
  if (!Buffer.from(z()).equals(fs.readFileSync(path.join(NGUON, t)))) lech.push(`${t}: khác zip`);
}
if (lech.length) dung(`engine/bat_tu khác bản gốc:\n  ${lech.slice(0, 10).join("\n  ")}`);

fs.rmSync(DICH, { recursive: true, force: true });
for (const t of tep) { const d = path.join(DICH, t); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(path.join(NGUON, t), d); }
fs.writeFileSync(path.join(DICH, "CHEP.json"), JSON.stringify({ phien_ban: phienBan, tep_goc: tepZip, sha256: shaGhi, so_tep: tep.length, luc: new Date().toISOString() }, null, 1));
console.log(`chep_bo_tinh: ${tep.length} tệp, bộ tính ${phienBan} (${shaGhi.slice(0, 8)}), đã kiểm SHA-256 và từng tệp với zip gốc → web/bo-tinh/bat_tu`);
