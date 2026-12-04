/* Port tầng khớp (1 & 2) từ luan/tu_vi/ghep/khop.py. */
import { matchCond, TvChart } from "./tvdsl.ts";
import type {
  CauBoSungMuc,
  CungMeta,
  DacTrungTuVi,
  DoanLoiMuc,
  GoiLoi,
  GoiYLuan,
  YLuan,
} from "./types.ts";

export const CHINH_ORDER = [
  "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
  "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
  "Thất Sát", "Phá Quân",
] as const;

const CHINH_SET = new Set<string>(CHINH_ORDER);

export const SLUG_MAP: Record<string, string> = {
  "Tử Vi": "TU_VI",
  "Thiên Cơ": "THIEN_CO",
  "Thái Dương": "THAI_DUONG",
  "Vũ Khúc": "VU_KHUC",
  "Thiên Đồng": "THIEN_DONG",
  "Liêm Trinh": "LIEM_TRINH",
  "Thiên Phủ": "THIEN_PHU",
  "Thái Âm": "THAI_AM",
  "Tham Lang": "THAM_LANG",
  "Cự Môn": "CU_MON",
  "Thiên Tướng": "THIEN_TUONG",
  "Thiên Lương": "THIEN_LUONG",
  "Thất Sát": "THAT_SAT",
  "Phá Quân": "PHA_QUAN",
};

export const CHI_SLUG: Record<string, string> = {
  "Tý": "TY",
  "Sửu": "SUU",
  "Dần": "DAN",
  "Mão": "MAO",
  "Thìn": "THIN",
  "Tỵ": "TY_RAN",
  "Ngọ": "NGO",
  "Mùi": "MUI",
  "Thân": "THAN",
  "Dậu": "DAU",
  "Tuất": "TUAT",
  "Hợi": "HOI",
};

export function xacDinhMaLoiCung(dacTrung: DacTrungTuVi, cungTen: string, idSlug: string): string {
  let idx = -1;
  let cungObj = null;
  for (let i = 0; i < dacTrung.cung.length; i++) {
    if (dacTrung.cung[i].ten === cungTen) {
      idx = i;
      cungObj = dacTrung.cung[i];
      break;
    }
  }
  if (!cungObj) {
    throw new Error(`Không tìm thấy cung '${cungTen}' trong dac_trung`);
  }
  const chi = cungObj.chi;
  const majors = cungObj.sao
    .filter((s) => s.loai === "chinh" || CHINH_SET.has(s.ten))
    .map((s) => s.ten)
    .sort((a, b) => (CHINH_ORDER as readonly string[]).indexOf(a) - (CHINH_ORDER as readonly string[]).indexOf(b));

  if (majors.length > 0) {
    const sSlug = majors.map((n) => SLUG_MAP[n]).join("_");
    return `TV.${idSlug}.LOI.${sSlug}.${CHI_SLUG[chi]}`;
  }

  const doiIdx = (idx + 6) % 12;
  const doiCung = dacTrung.cung[doiIdx];
  const doiMajors = doiCung.sao
    .filter((s) => s.loai === "chinh" || CHINH_SET.has(s.ten))
    .map((s) => s.ten)
    .sort((a, b) => (CHINH_ORDER as readonly string[]).indexOf(a) - (CHINH_ORDER as readonly string[]).indexOf(b));
  const doiSlug = doiMajors.map((n) => SLUG_MAP[n]).join("_");
  return `TV.${idSlug}.LOI.VO_CHINH_DIEU.${CHI_SLUG[chi]}.MUON_${doiSlug}`;
}

export type SupMatchedItem = {
  y_luan: YLuan;
  loi: CauBoSungMuc;
};

export type KhopCungResult = {
  core_id: string;
  core_loi: DoanLoiMuc;
  sup_matched: SupMatchedItem[];
};

export function khopCung(
  dacTrung: DacTrungTuVi,
  meta: CungMeta,
  goiYLuan: GoiYLuan,
  goiLoi: GoiLoi,
  chart: TvChart,
): KhopCungResult {
  const pIdx = chart.palaceIndex(meta.ten);
  const coreId = xacDinhMaLoiCung(dacTrung, meta.ten, meta.id_slug);
  const coreLoi = goiLoi.doan_loi[coreId];
  if (!coreLoi) {
    throw new Error(`Thiếu đoạn lõi cho thế sao ${coreId}`);
  }

  const dsY = goiYLuan.theo_cung[meta.slug] || [];
  const supMatched: SupMatchedItem[] = [];
  for (const y of dsY) {
    const loiItem = goiLoi.cau_bo_sung[y.id];
    if (!loiItem) continue;
    const res = matchCond(y.dieu_kien, chart);
    if (res && res.includes(pIdx)) {
      supMatched.push({ y_luan: y, loi: loiItem });
    }
  }

  return {
    core_id: coreId,
    core_loi: coreLoi,
    sup_matched: supMatched,
  };
}
