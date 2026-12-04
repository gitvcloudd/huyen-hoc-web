/**
 * Sinh 50 lá số giả tất định bằng @nhatnguyet/ziwei (hạt giống cố định),
 * trải đều 12 vị trí sao Tử Vi, cân bằng hai giới, nhiều năm sinh.
 *
 * Xuất:
 *   - luan/tu_vi/kiem/ca/la_so_gia_50.json
 *   - luan/tu_vi/dac_trung/dac_trung_50.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "../../..");
const ziweiPath = pathToFileURL(
  path.join(REPO_ROOT, "web/node_modules/@nhatnguyet/ziwei/index.js")
).href;
const { castZiWei } = await import(ziweiPath);

const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
// Ngày sinh bị cấm trùng với dữ liệu người thật trong repo
const NGAY_CAM = new Set(["1996-05-16", "1996-03-01", "1998-05-30", "1994-08-12", "1990-09-19"]);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function chuanHoaLoai(s) {
  if (s.kind === "major") return "chinh";
  if (s.kind === "growth") return "trang_sinh";
  if (s.kind === "scholar") return "bac_sy";
  if (s.kind === "year-ring") return "thai_tue";
  return "phu";
}

function xuatDacTrung(ma, inp, chart) {
  let tuViPos = -1;
  const cung = chart.palaces.map((p) => {
    const sao = p.stars.map((s) => {
      if (s.name === "Tử Vi") tuViPos = p.index;
      return {
        ten: s.name,
        loai: chuanHoaLoai(s),
        nhom: s.group || null,
        trang_thai: s.brightness || null,
        tu_hoa: s.transformation || null,
      };
    });
    return {
      vi_tri: p.index,
      chi: p.branch,
      can_chi: p.stemBranch,
      ten: p.name,
      la_menh: !!p.isLife,
      la_than: !!p.isBody,
      tuan: !!p.tuan,
      triet: !!p.triet,
      sao,
    };
  });

  return {
    ma,
    dau_vao: inp,
    thong_tin: {
      cung_menh: chart.lifePalace,
      cung_menh_chi: CHI[chart.lifePalace],
      cung_than: chart.bodyPalace,
      cung_than_ten: chart.palaces.find((p) => p.isBody)?.name || "",
      gioi_tinh: inp.gt === "nu" ? "Nữ" : "Nam",
      can_chi_nam: chart.yearPillar,
      am_duong_menh: chart.yinYang,
      ban_menh_nap_am: chart.naYin,
      ten_cuc: chart.bureau.name,
      gio_sinh: chart.hour.name,
      am_lich: {
        nam: chart.lunar.year,
        thang: chart.lunar.month,
        ngay: chart.lunar.day,
        nhuan: !!chart.lunar.isLeap,
      },
      tu_vi_vi_tri: tuViPos,
      tu_vi_chi: CHI[tuViPos] || "",
    },
    cung,
  };
}

const rng = mulberry32(20261129);
// Thu thập ứng viên trải đều theo 12 vị trí Tử Vi (mỗi vị trí 4-5 lá, tổng 50 lá)
const theoTuVi = Array.from({ length: 12 }, () => []);
const seenInputs = new Set();

let thuTu = 0;
while (theoTuVi.some((arr) => arr.length < 4) || theoTuVi.reduce((s, a) => s + a.length, 0) < 50) {
  thuTu += 1;
  const year = 1958 + Math.floor(rng() * 52); // 1958..2009
  const month = 1 + Math.floor(rng() * 12);
  const maxDay = month === 2 ? 28 : [4, 6, 9, 11].includes(month) ? 30 : 31;
  const day = 1 + Math.floor(rng() * maxDay);
  const dStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  if (NGAY_CAM.has(dStr)) continue;

  const hourIdx = Math.floor(rng() * 12);
  const hh = String((hourIdx * 2) % 24).padStart(2, "0");
  const gio = `${hh}:30`;
  const gt = thuTu % 2 === 0 ? "nu" : "nam";
  const key = `${dStr}|${hourIdx}|${gt}`;
  if (seenInputs.has(key)) continue;
  seenInputs.add(key);

  const inp = { lich: "duong", d: dStr, gio, chi: hourIdx, gt, nam_xem: 2026 };
  const c = castZiWei({ date: dStr, hourBranch: hourIdx, gender: gt === "nu" ? "female" : "male", lang: "vi", viewYear: 2026 });
  let tv = -1;
  for (const p of c.palaces) {
    if (p.stars.some((s) => s.name === "Tử Vi")) {
      tv = p.index;
      break;
    }
  }
  if (tv < 0) continue;
  const targetMax = tv < 2 ? 5 : 4; // 2*5 + 10*4 = 50
  if (theoTuVi[tv].length < targetMax) {
    theoTuVi[tv].push({ inp, c, tv });
  }
}

const danhSachDauVao = [];
const danhSachDacTrung = [];
let idx = 0;
for (let tv = 0; tv < 12; tv++) {
  for (const item of theoTuVi[tv]) {
    idx += 1;
    const ma = `TV_GIA_${String(idx).padStart(2, "0")}`;
    danhSachDauVao.push({ ma, ...item.inp, tu_vi_vi_tri: tv, tu_vi_chi: CHI[tv] });
    danhSachDacTrung.push(xuatDacTrung(ma, item.inp, item.c));
  }
}

const caPath = path.join(HERE, "ca/la_so_gia_50.json");
const dtPath = path.resolve(HERE, "../dac_trung/dac_trung_50.json");
fs.mkdirSync(path.dirname(caPath), { recursive: true });
fs.mkdirSync(path.dirname(dtPath), { recursive: true });
fs.writeFileSync(caPath, JSON.stringify({ seed: 20261129, count: danhSachDauVao.length, ca: danhSachDauVao }, null, 2) + "\n", "utf8");
fs.writeFileSync(dtPath, JSON.stringify({ phien_ban: "1.0", nguon: "@nhatnguyet/ziwei@0.4.0", count: danhSachDacTrung.length, la_so: danhSachDacTrung }, null, 2) + "\n", "utf8");

const demNam = danhSachDacTrung.filter((x) => x.thong_tin.gioi_tinh === "Nam").length;
const demNu = danhSachDacTrung.filter((x) => x.thong_tin.gioi_tinh === "Nữ").length;
const phanBoTv = CHI.map((chi, i) => `${chi}:${theoTuVi[i].length}`).join(" ");
console.log(`SINH_LA_SO_GIA_OK: count=${danhSachDacTrung.length} Nam=${demNam} Nu=${demNu}`);
console.log(`PHAN_BO_TU_VI: ${phanBoTv}`);
