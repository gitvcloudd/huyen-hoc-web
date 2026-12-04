// Kiểm bộ luận nền TypeScript khớp từng byte với bản Python tham chiếu trên 50 lá số giả,
// kiểm SHA-256 gói dữ liệu, kiểm 100% can_cu_ids và kiểm khớp trích đặc trưng từ @nhatnguyet/ziwei.
//   node scripts/tu-vi/kiem_khop_luan.mjs
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { castZiWei } from "@nhatnguyet/ziwei";
import { tuZiWeiSangDacTrung } from "../../src/lib/luan/tu-vi/dac-trung.ts";
import { canonicalJson, luanTuViNen } from "../../src/lib/luan/tu-vi/index.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(HERE, "..", "..");
const KHO = path.resolve(WEB, "..");
const GOI_DIR = path.join(KHO, "luan", "goi", "tu_vi", "v1");

let truot = 0;
const ok = (dk, ten, chi = "") => {
  console.log(`  ${dk ? "đạt " : "TRƯỢT"} ${ten}${chi ? " " + chi : ""}`);
  if (!dk) truot += 1;
};

console.log("== 1. Kiểm SHA-256 gói dữ liệu luan/goi/tu_vi/v1");
const moTa = JSON.parse(fs.readFileSync(path.join(GOI_DIR, "mo_ta.json"), "utf8"));
const shaEntries = Object.entries(moTa.sha256 || {});
let shaOk = 0;
for (const [rel, expected] of shaEntries) {
  const actual = crypto
    .createHash("sha256")
    .update(fs.readFileSync(path.join(GOI_DIR, rel)))
    .digest("hex");
  if (actual === String(expected).toLowerCase()) shaOk += 1;
  else console.log(`    lệch SHA-256 ${rel}: got=${actual} expected=${expected}`);
}
ok(shaEntries.length > 0 && shaOk === shaEntries.length, "SHA-256 khớp mo_ta.json", `${shaOk}/${shaEntries.length}`);

const yLuan = JSON.parse(fs.readFileSync(path.join(GOI_DIR, "y_luan.json"), "utf8"));
const loi = JSON.parse(fs.readFileSync(path.join(GOI_DIR, "loi.json"), "utf8"));
const vecFile = JSON.parse(fs.readFileSync(path.join(GOI_DIR, "kiem", "vector.json"), "utf8"));

const canCuByTen = {};
for (const meta of yLuan.cung_meta) {
  canCuByTen[meta.ten] = JSON.parse(
    fs.readFileSync(path.join(GOI_DIR, "can_cu", `${meta.slug}.json`), "utf8"),
  );
}

console.log("\n== 2. Kiểm khớp Python vs TypeScript trên 50 lá số giả (650 chương)");
const vectors = vecFile.vectors || [];
let matchCount = 0;
let firstDiff = "";
const timings = [];

for (const v of vectors) {
  const t0 = performance.now();
  const tsBai = luanTuViNen(v.dac_trung, yLuan, loi);
  const dtMs = performance.now() - t0;
  timings.push(dtMs);

  const sTs = canonicalJson(tsBai);
  const sPy = canonicalJson(v.bai);
  if (sTs === sPy) {
    matchCount += 1;
  } else if (!firstDiff) {
    for (let i = 0; i < tsBai.chuong.length; i++) {
      const cTs = canonicalJson(tsBai.chuong[i]);
      const cPy = canonicalJson(v.bai.chuong[i]);
      if (cTs !== cPy) {
        firstDiff = `${v.ma} chương '${v.bai.chuong[i]?.cung}': TS=${cTs.slice(0, 180)} vs PY=${cPy.slice(0, 180)}`;
        break;
      }
    }
    if (!firstDiff) {
      firstDiff = `${v.ma}: khác cấu trúc ngoài chuong`;
    }
  }
}

const avgMs = timings.reduce((a, b) => a + b, 0) / Math.max(1, timings.length);
const maxMs = Math.max(0, ...timings);
ok(
  vectors.length >= 50 && matchCount === vectors.length,
  "50/50 vector khớp từng byte",
  `${matchCount}/${vectors.length}${firstDiff ? " | " + firstDiff : ""}`,
);
ok(maxMs < 1000, "thời gian chạy mỗi lá số < 1.000 ms", `TB ${avgMs.toFixed(1)} ms, max ${maxMs.toFixed(1)} ms`);

console.log("\n== 3. Kiểm 100% can_cu_ids & trích đặc trưng từ @nhatnguyet/ziwei");
let totalMuc = 0;
let totalCanCuRefs = 0;
let missingCanCu = 0;
for (const v of vectors) {
  for (const ch of v.bai.chuong) {
    for (const m of ch.cac_muc) {
      totalMuc += 1;
      const ccSourceTen = ch.cung === "Tổng quan" ? m.cung_dich : ch.cung;
      const ccMap = canCuByTen[ccSourceTen] || {};
      for (const rid of m.can_cu_ids || []) {
        totalCanCuRefs += 1;
        const entry = ccMap[String(rid)];
        if (!entry || !entry.exact_quote || !String(entry.exact_quote).trim()) {
          missingCanCu += 1;
        }
      }
    }
  }
}
ok(
  totalMuc > 0 && totalCanCuRefs > 0 && missingCanCu === 0,
  "100% can_cu_ids tra được trích gốc",
  `${totalMuc} mục, ${totalCanCuRefs} lượt dẫn, thiếu=${missingCanCu}`,
);

let dtMatch = 0;
const nSample = Math.min(10, vectors.length);
for (let i = 0; i < nSample; i++) {
  const v = vectors[i];
  const dv = v.dac_trung.dau_vao;
  const c = castZiWei({
    date: dv.d,
    hourBranch: dv.chi,
    gender: dv.gt === "nu" ? "female" : "male",
    lang: "vi",
    viewYear: dv.nam_xem,
  });
  const tsDt = tuZiWeiSangDacTrung(v.ma, dv, c);
  if (canonicalJson(tsDt) === canonicalJson(v.dac_trung)) {
    dtMatch += 1;
  }
}
ok(dtMatch === nSample, "trích đặc trưng @nhatnguyet/ziwei khớp 100%", `${dtMatch}/${nSample}`);

console.log(truot ? `\nTRƯỢT ${truot}` : "\nTất cả đạt");
process.exit(truot ? 1 : 0);
