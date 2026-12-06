// Kiểm khớp 50/50 vector giữa bộ luận nền Bát Tự Python và bản thuần TypeScript,
// kèm kiểm SHA-256 gói nguồn & gói public/, tốc độ (< 50 ms/ca) và chipCanCu (>= 85%).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { chipCanCu } from "../../src/lib/bat-tu/can-cu.ts";
import { quanHeNguyenCuc } from "../../src/lib/bat-tu/phieu.ts";
import { luanBatTuNen } from "../../src/lib/luan/bat-tu/index.ts";

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const KHO = path.join(WEB, "..");
const NGUON = path.join(KHO, "luan", "goi", "bat_tu", "v1");
const CONG_KHAI = path.join(WEB, "public", "goi-luan", "bat_tu", "v1");

function sha256File(p) {
  return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
}

function canonical(val) {
  if (val === null || typeof val !== "object") return JSON.stringify(val);
  if (Array.isArray(val)) return "[" + val.map((v) => (v === undefined ? "null" : canonical(v))).join(",") + "]";
  const keys = Object.keys(val).filter((k) => val[k] !== undefined).sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonical(val[k])).join(",") + "}";
}

function fail(msg) {
  console.error(`kiem_khop_luan[bat-tu]: ${msg}`);
  process.exit(1);
}

// 1. Kiểm SHA-256 ở gói nguồn & gói public/
const moTaPath = path.join(NGUON, "mo_ta.json");
if (!fs.existsSync(moTaPath)) fail(`không thấy ${moTaPath}`);
const moTa = JSON.parse(fs.readFileSync(moTaPath, "utf8"));
const shaMap = moTa.sha256 || {};
for (const [rel, exp] of Object.entries(shaMap)) {
  const src = path.join(NGUON, rel);
  if (!fs.existsSync(src)) fail(`thiếu ${rel} trong nguồn`);
  const act = sha256File(src);
  if (act !== exp) fail(`SHA-256 nguồn sai tại ${rel}: ${act} != ${exp}`);
  if (!rel.startsWith("kiem/")) {
    const pub = path.join(CONG_KHAI, rel);
    if (!fs.existsSync(pub)) fail(`thiếu ${rel} ở web/public/goi-luan/bat_tu/v1`);
    const pubSha = sha256File(pub);
    if (pubSha !== exp) fail(`SHA-256 public sai tại ${rel}: ${pubSha} != ${exp}`);
  }
}
if (fs.existsSync(path.join(CONG_KHAI, "kiem"))) {
  fail("web/public/goi-luan/bat_tu/v1 không được chứa thư mục kiem/");
}

// 2. Nạp gói
const yLuanRaw = JSON.parse(fs.readFileSync(path.join(NGUON, "y_luan.json"), "utf8"));
const loiRaw = JSON.parse(fs.readFileSync(path.join(NGUON, "loi.json"), "utf8"));
const vecRaw = JSON.parse(fs.readFileSync(path.join(NGUON, "kiem", "vector.json"), "utf8"));

const goi = {
  moTa,
  yLuan: yLuanRaw.muc_y,
  loi: loiRaw.loi,
  hangSo: loiRaw.hang_so,
};
const KHUYEN_CAO_7 = goi.hangSo.KHUYEN_CAO_7;
const FORBIDDEN_TY = /\bTY-0[12349]\b/;

let matchedBytes = 0;
const timings = [];
let minChipPct = 100;

for (const vec of vecRaw.vector) {
  const t0 = performance.now();
  const res = luanBatTuNen(vec.phieu, vec.phieu_may, goi, { ma: vec.ma, namXem: vec.nam_xem });
  const dtMs = performance.now() - t0;
  timings.push(dtMs);

  const gotCanon = canonical(res);
  const expCanon = canonical(vec.ky_vong);
  if (gotCanon !== expCanon) {
    console.error(`KHÁC BIỆT TẠI ${vec.ma}:`);
    // Tìm điểm khác đầu tiên để chẩn đoán nhanh
    let diffIdx = 0;
    while (diffIdx < gotCanon.length && diffIdx < expCanon.length && gotCanon[diffIdx] === expCanon[diffIdx]) diffIdx++;
    console.error(`  got[${diffIdx - 40}..+120]:`, gotCanon.slice(Math.max(0, diffIdx - 40), diffIdx + 120));
    console.error(`  exp[${diffIdx - 40}..+120]:`, expCanon.slice(Math.max(0, diffIdx - 40), diffIdx + 120));
    fail(`lệch từng byte tại ${vec.ma}`);
  }
  matchedBytes += 1;

  if (res.phieu_luan.nen !== undefined || "nen" in res.phieu_luan) {
    fail(`${vec.ma}: phieu_luan.nen phải undefined`);
  }
  if (!Array.isArray(res.phieu_luan.thieu) || res.phieu_luan.thieu.length !== 0) {
    fail(`${vec.ma}: phieu_luan.thieu phải rỗng`);
  }
  if (FORBIDDEN_TY.test(gotCanon)) {
    fail(`${vec.ma}: lọt mã thẻ loại trừ TY-01..04/09`);
  }

  const ch7 = res.bai.chuong.find((c) => c.so === 7);
  const ch7AllText = (ch7?.muc || []).flatMap((m) => m.khoi).filter((k) => k.kieu === "doan").map((k) => k.text);
  if (!ch7AllText.includes(KHUYEN_CAO_7)) {
    fail(`${vec.ma}: thiếu KHUYEN_CAO_7 ở Chương 7`);
  }

  // Kiểm chipCanCu thực tế trên bàn Tứ Trụ
  const qh = quanHeNguyenCuc(vec.phieu);
  const allChipStrings = [
    ...res.phieu_luan.chuong.flatMap((ch) => ch.k.map((k) => k.canCu)),
    ...res.phieu_luan.chanDung.map((cd) => cd.tu),
  ];
  let tongChip = 0;
  let sangChip = 0;
  for (const ccStr of allChipStrings) {
    const ds = chipCanCu(ccStr, vec.phieu, qh, res.phieu_luan.coChe);
    for (const c of ds) {
      tongChip += 1;
      if (c.o.length > 0 || c.qh) sangChip += 1;
    }
  }
  const pct = (100 * sangChip) / Math.max(1, tongChip);
  if (pct < minChipPct) minChipPct = pct;
  if (pct < 85) fail(`${vec.ma}: chipCanCu chỉ đạt ${pct.toFixed(2)}% (< 85%)`);
}

const avgMs = timings.reduce((a, b) => a + b, 0) / Math.max(1, timings.length);
const maxMs = Math.max(...timings);
if (maxMs >= 50) {
  fail(`tốc độ max ${maxMs.toFixed(2)} ms >= 50 ms`);
}

console.log(
  `kiem_khop_luan[bat-tu]: ${matchedBytes}/${vecRaw.vector.length} vector khớp từng byte, ` +
    `chipMin=${minChipPct.toFixed(2)}%, tocDoTB=${avgMs.toFixed(2)}ms (max=${maxMs.toFixed(2)}ms), SHA-256 & KHUYEN_CAO_7 đạt.`,
);
