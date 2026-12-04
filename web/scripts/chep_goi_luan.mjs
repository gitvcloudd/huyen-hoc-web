// Chép gói dữ liệu luận Tử Vi (luan/goi/tu_vi/v1) vào web/public/goi-luan/tu_vi/v1 lúc dựng,
// kèm kiểm SHA-256 mọi tệp với mo_ta.json. Không chép kiem/vector.json ra public/.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const KHO = path.join(WEB, "..");
const NGUON = path.join(KHO, "luan", "goi", "tu_vi", "v1");
const DICH = path.join(WEB, "public", "goi-luan", "tu_vi", "v1");

const dung = (s) => {
  console.error(`chep_goi_luan: ${s}`);
  process.exit(1);
};

const moTaPath = path.join(NGUON, "mo_ta.json");
if (!fs.existsSync(moTaPath)) {
  dung(`không thấy ${moTaPath}. Chạy python luan/tu_vi/ghep/xuat_goi.py trước.`);
}

const moTa = JSON.parse(fs.readFileSync(moTaPath, "utf8"));
const shaEntries = Object.entries(moTa.sha256 || {});
if (shaEntries.length === 0) {
  dung("mo_ta.json không có danh sách sha256");
}

for (const [rel, expectedSha] of shaEntries) {
  const srcPath = path.join(NGUON, rel);
  if (!fs.existsSync(srcPath)) {
    dung(`thiếu tệp ${rel} trong gói nguồn`);
  }
  const actualSha = crypto.createHash("sha256").update(fs.readFileSync(srcPath)).digest("hex");
  if (actualSha !== String(expectedSha).toLowerCase()) {
    dung(`SHA-256 của ${rel} là ${actualSha}, mo_ta.json ghi ${expectedSha}`);
  }
}

fs.rmSync(DICH, { recursive: true, force: true });
fs.mkdirSync(DICH, { recursive: true });
fs.copyFileSync(moTaPath, path.join(DICH, "mo_ta.json"));

let copied = 1;
for (const [rel] of shaEntries) {
  if (rel.startsWith("kiem/")) continue;
  const srcPath = path.join(NGUON, rel);
  const dstPath = path.join(DICH, rel);
  fs.mkdirSync(path.dirname(dstPath), { recursive: true });
  fs.copyFileSync(srcPath, dstPath);
  copied += 1;
}

console.log(
  `chep_goi_luan: ${copied} tệp (${moTa.phien_ban}, ${moTa.so_y_luan} ý, ${moTa.so_doan_loi} lõi, ${moTa.so_cau_bo_sung} bổ sung), đã kiểm SHA-256 ${shaEntries.length}/${shaEntries.length} tệp → web/public/goi-luan/tu_vi/v1`,
);
