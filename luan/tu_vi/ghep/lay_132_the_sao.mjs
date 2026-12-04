/**
 * Trích xuất chính xác 132 thế sao cung Mệnh (120 có chính tinh + 12 Vô Chính Diệu)
 * từ @nhatnguyet/ziwei và lưu ra luan/tu_vi/loi/132_the_sao.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "../../..");
const ziweiPath = pathToFileURL(path.join(REPO_ROOT, "web/node_modules/@nhatnguyet/ziwei/index.js")).href;
const { castZiWei } = await import(ziweiPath);

const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const CHINH = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
  "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"];
const SLUG_MAP = new Map([
  ["Tử Vi", "TU_VI"], ["Thiên Cơ", "THIEN_CO"], ["Thái Dương", "THAI_DUONG"], ["Vũ Khúc", "VU_KHUC"],
  ["Thiên Đồng", "THIEN_DONG"], ["Liêm Trinh", "LIEM_TRINH"], ["Thiên Phủ", "THIEN_PHU"], ["Thái Âm", "THAI_AM"],
  ["Tham Lang", "THAM_LANG"], ["Cự Môn", "CU_MON"], ["Thiên Tướng", "THIEN_TUONG"], ["Thiên Lương", "THIEN_LUONG"],
  ["Thất Sát", "THAT_SAT"], ["Phá Quân", "PHA_QUAN"],
]);
const CHI_SLUG = {
  "Tý": "TY", "Sửu": "SUU", "Dần": "DAN", "Mão": "MAO", "Thìn": "THIN", "Tỵ": "TY_RAN",
  "Ngọ": "NGO", "Mùi": "MUI", "Thân": "THAN", "Dậu": "DAU", "Tuất": "TUAT", "Hợi": "HOI",
};

// Quét nhiều ngày giờ sinh (2000 ngày) cho tới khi thu đủ đúng 132 tổ hợp (chinh_tinh_sorted, chi) ở Mệnh
const found = new Map();
for (let y = 1970; y <= 2005 && found.size < 132; y++) {
  for (let m = 1; m <= 12 && found.size < 132; m++) {
    for (let d = 1; d <= 28 && found.size < 132; d += 3) {
      for (let h = 0; h < 12 && found.size < 132; h += 2) {
        const dStr = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const c = castZiWei({ date: dStr, hourBranch: h, gender: "male", lang: "vi", viewYear: 2026 });
        const menh = c.palaces[c.lifePalace];
        const doi = c.palaces[(c.lifePalace + 6) % 12];
        const chi = menh.branch;
        const majors = menh.stars.filter((s) => s.kind === "major").map((s) => ({
          ten: s.name,
          trang_thai: s.brightness || null,
        }));
        majors.sort((a, b) => CHINH.indexOf(a.ten) - CHINH.indexOf(b.ten));
        const doiMajors = doi.stars.filter((s) => s.kind === "major").map((s) => ({
          ten: s.name,
          trang_thai: s.brightness || null,
        }));
        doiMajors.sort((a, b) => CHINH.indexOf(a.ten) - CHINH.indexOf(b.ten));

        const starNames = majors.map((x) => x.ten);
        const key = `${starNames.length ? starNames.join("+") : "VCD"}|${chi}`;
        if (!found.has(key)) {
          const sSlug = starNames.length ? starNames.map((n) => SLUG_MAP.get(n)).join("_") : "VO_CHINH_DIEU";
          found.set(key, {
            id: `TV.MENH.LOI.${sSlug}.${CHI_SLUG[chi]}`,
            chi,
            vo_chinh_dieu: starNames.length === 0,
            chinh_tinh: majors,
            doi_cung_chi: doi.branch,
            doi_cung_chinh_tinh: doiMajors,
          });
        }
      }
    }
  }
}

const list = [...found.values()].sort((a, b) => {
  if (a.vo_chinh_dieu !== b.vo_chinh_dieu) return a.vo_chinh_dieu ? 1 : -1;
  return CHI.indexOf(a.chi) - CHI.indexOf(b.chi) || a.id.localeCompare(b.id);
});
const outPath = path.resolve(HERE, "../loi/132_the_sao.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify({ count: list.length, the_sao: list }, null, 2) + "\n", "utf8");
console.log(`THE_SAO_OK: count=${list.length}, vcd=${list.filter((x) => x.vo_chinh_dieu).length}, co_ct=${list.filter((x) => !x.vo_chinh_dieu).length}`);
