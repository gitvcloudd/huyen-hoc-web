/* Port chuẩn xác tầng khớp điều kiện từ nghien_cuu/tu_vi/tvdsl.py và chuyen_doi.py. */
import type { DacTrungTuVi, DieuKien, DieuKienAtom } from "./types.ts";

export const CHI = [
  "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ",
  "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi",
] as const;

export const PALACES = [
  "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
  "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ",
] as const;

export const CHINH_TINH = [
  "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
  "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
  "Thất Sát", "Phá Quân",
] as const;

const CHINH_TINH_SET = new Set<string>(CHINH_TINH);

export const GROUPS: Record<string, string[]> = {
  "sát tinh": ["Kình Dương", "Đà La", "Địa Kiếp", "Địa Không", "Hỏa Tinh", "Linh Tinh"],
  "lục sát": ["Kình Dương", "Đà La", "Địa Kiếp", "Địa Không", "Hỏa Tinh", "Linh Tinh"],
  "tứ sát": ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"],
  "lục bại tinh": ["Thiên Khốc", "Thiên Hư", "Đại Hao", "Tiểu Hao", "Tang Môn", "Bạch Hổ"],
  "bại tinh": ["Thiên Khốc", "Thiên Hư", "Đại Hao", "Tiểu Hao", "Tang Môn", "Bạch Hổ"],
  "cát tinh": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật"],
  "lục cát": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật"],
  "văn tinh": ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Hóa Khoa"],
};

export const PHU_TINH_DAC: Record<string, string[]> = {
  "Kình Dương": ["Thìn", "Tuất", "Sửu", "Mùi"],
  "Đà La": ["Thìn", "Tuất", "Sửu", "Mùi"],
  "Hỏa Tinh": ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ"],
  "Linh Tinh": ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ"],
  "Văn Xương": ["Thìn", "Tuất", "Sửu", "Mùi", "Tỵ", "Hợi"],
  "Văn Khúc": ["Thìn", "Tuất", "Sửu", "Mùi", "Tỵ", "Hợi"],
  "Địa Không": ["Dần", "Thân", "Tỵ", "Hợi"],
  "Địa Kiếp": ["Dần", "Thân", "Tỵ", "Hợi"],
  "Thiên Mã": ["Tỵ", "Dần"],
  "Thiên Hình": ["Dần", "Thân", "Mão", "Dậu"],
  "Thiên Diêu": ["Dần", "Mão", "Dậu", "Tuất"],
  "Thiên Khốc": ["Tý", "Ngọ", "Mão", "Dậu", "Sửu", "Mùi"],
  "Thiên Hư": ["Tý", "Ngọ", "Mão", "Dậu", "Sửu", "Mùi"],
  "Tang Môn": ["Dần", "Thân", "Mão", "Dậu"],
};

export const SANG_SUA = new Set(["Miếu", "Vượng", "Đắc"]);

export const ZIWEI_TO_TVDSL_STAR: Record<string, string> = {
  "Tả Phụ": "Tả Phù",
  "Thiên Riêu": "Thiên Diêu",
  "Tràng Sinh": "Tràng Sinh",
  "Trường Sinh": "Tràng Sinh",
  "Bác Sỹ": "Bác Sỹ",
  "Bác Sĩ": "Bác Sỹ",
};

function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

export class TvChart {
  pos = new Map<string, number>();
  bright = new Map<string, string>();
  hoa = new Map<string, string>();
  tuan = new Set<number>();
  triet = new Set<number>();
  menh: number;
  than: number;
  gioi: string;
  can: string;
  chi: string;
  amDuong: string;
  banMenh: string;
  cuc: string;
  gio: number;

  constructor(dacTrung: DacTrungTuVi) {
    for (const cu of dacTrung.cung) {
      if (cu.tuan) this.tuan.add(cu.vi_tri);
      if (cu.triet) this.triet.add(cu.vi_tri);
      for (const s of cu.sao) {
        const ten = ZIWEI_TO_TVDSL_STAR[s.ten] ?? s.ten;
        if (!this.pos.has(ten)) {
          this.pos.set(ten, cu.vi_tri);
        }
        if (s.trang_thai) {
          this.bright.set(ten, s.trang_thai);
        }
        if (s.tu_hoa) {
          this.hoa.set(ten, s.tu_hoa.replace("Hóa ", ""));
        }
      }
    }
    for (const [st, dac] of Object.entries(PHU_TINH_DAC)) {
      const p = this.pos.get(st);
      if (p !== undefined && !this.bright.has(st)) {
        this.bright.set(st, dac.includes(CHI[p]) ? "Đắc" : "Hãm");
      }
    }
    const tt = dacTrung.thong_tin;
    this.menh = tt.cung_menh;
    this.than = tt.cung_than;
    this.gioi = tt.gioi_tinh;
    const ccParts = tt.can_chi_nam.trim().split(/\s+/);
    this.can = ccParts[0] || "";
    this.chi = ccParts[1] || "";
    this.amDuong = tt.am_duong_menh;
    const bmParts = tt.ban_menh_nap_am.trim().split(/\s+/);
    this.banMenh = bmParts[bmParts.length - 1] || "";
    this.cuc = tt.ten_cuc.trim().split(/\s+/)[0] || "";
    this.gio = (CHI as readonly string[]).indexOf(tt.gio_sinh);
  }

  palaceIndex(name: string): number {
    if (name === "Thân") return this.than;
    return mod12(this.menh + (PALACES as readonly string[]).indexOf(name));
  }

  scope(p: number, kind: string): number[] {
    switch (kind) {
      case "xung":
        return [p + 6];
      case "tam_hop":
        return [p + 4, p + 8];
      case "hoi":
        return [p + 4, p + 6, p + 8];
      case "nhi_hop":
        return [mod12(1 - p)];
      case "gap":
        return [p, p + 4, p + 6, p + 8];
      case "toa":
        return [p];
      default:
        throw new Error(`Không hỗ trợ kind: ${kind}`);
    }
  }

  ev(a: DieuKienAtom, p: number): boolean | null {
    const op = a.op;
    if (op === "toa_thu") {
      return (a.stars || []).every((s) => this.pos.get(s) === p);
    }
    if (op === "don_thu") {
      const st = a.star || "";
      if (this.pos.get(st) !== p) return false;
      const majorsAtP = CHINH_TINH.filter((s) => this.pos.get(s) === p);
      if (CHINH_TINH_SET.has(st)) {
        return majorsAtP.length === 1;
      }
      if (majorsAtP.length !== 0) return false;
      if (st === "Lộc Tồn") {
        if (this.pos.get("Thiên Mã") === p) return false;
        for (const [s, t] of this.hoa.entries()) {
          if (this.pos.get(s) === p && t === "Lộc") return false;
        }
      }
      return true;
    }
    if (op === "vo_chinh_dieu") {
      return !CHINH_TINH.some((s) => this.pos.get(s) === p);
    }
    if (op === "chi") {
      return (a.in || []).includes(CHI[p]);
    }
    if (op === "trang_thai") {
      const b = this.bright.get(a.star || "");
      return b !== undefined && (a.in || []).includes(b);
    }
    if (op === "sang_sua_chinh_tinh") {
      const cs = CHINH_TINH.filter((s) => this.pos.get(s) === p);
      return cs.length > 0 && cs.every((s) => {
        const b = this.bright.get(s);
        return b !== undefined && SANG_SUA.has(b);
      });
    }
    if (op === "chieu") {
      const sc = new Set(this.scope(p, a.kind || "").map(mod12));
      const posSt = this.pos.get(a.star || "");
      return posSt !== undefined && sc.has(posSt);
    }
    if (op === "giap") {
      const sPrev = mod12(p - 1);
      const sNext = mod12(p + 1);
      const stars = a.stars || [];
      if (stars.length === 1) {
        const g0 = this.pos.get(stars[0]);
        return g0 === sPrev || g0 === sNext;
      }
      if (stars.length === 2) {
        const g0 = this.pos.get(stars[0]);
        const g1 = this.pos.get(stars[1]);
        return (g0 === sPrev && g1 === sNext) || (g0 === sNext && g1 === sPrev);
      }
      return false;
    }
    if (op === "nhom") {
      const sc = new Set(this.scope(p, a.kind || "").map(mod12));
      const minC = a.min_count ?? 1;
      const grp = GROUPS[a.group || ""] || [];
      let cnt = 0;
      for (const s of grp) {
        const q = this.pos.get(s);
        if (q !== undefined && sc.has(q)) cnt += 1;
      }
      return cnt >= minC;
    }
    if (op === "tuan") return this.tuan.has(p);
    if (op === "triet") return this.triet.has(p);
    if (op === "tuan_hoac_triet") return this.tuan.has(p) || this.triet.has(p);
    if (op === "hoa") return this.hoa.get(a.star || "") === a.type;
    if (op === "gap_hoa") {
      const sc = new Set(this.scope(p, a.kind || "").map(mod12));
      for (const [s, t] of this.hoa.entries()) {
        const q = this.pos.get(s);
        if (q !== undefined && sc.has(q) && t === a.type) return true;
      }
      return false;
    }
    if (op === "gioi") return this.gioi === a.is;
    if (op === "am_duong") return this.amDuong === a.is;
    if (op === "can_nam") return (a.in || []).includes(this.can);
    if (op === "chi_nam") return (a.in || []).includes(this.chi);
    if (op === "ban_menh") return this.banMenh === a.is;
    if (op === "cuc") return this.cuc === a.is;
    if (op === "gio") {
      const day = 3 <= this.gio && this.gio <= 8;
      return day === (a.is === "ngày");
    }
    if (op === "thuan_ly_nam_menh") {
      const chiIdx = (CHI as readonly string[]).indexOf(this.chi);
      return ((chiIdx % 2) === (this.menh % 2)) === a.is;
    }
    if (op === "than_cu") return this.than === this.palaceIndex(String(a.is || ""));
    if (op === "khong") {
      if (!a.atom) return null;
      const inner = this.ev(a.atom, p);
      return inner === null ? null : !inner;
    }
    if (op === "khung" || op === "luu" || op === "menh_cuc") {
      return null;
    }
    throw new Error(`Toán tử không hỗ trợ: ${op}`);
  }
}

export function matchCond(cond: DieuKien, chart: TvChart): number[] | null {
  if (cond.con_lai && cond.con_lai.length > 0) return null;
  let cands: number[];
  if (cond.palace) {
    cands = [chart.palaceIndex(cond.palace)];
  } else {
    const ts = cond.all.filter((a) => a.op === "toa_thu");
    const firstStar = ts[0]?.stars?.[0];
    if (firstStar && chart.pos.has(firstStar)) {
      cands = [chart.pos.get(firstStar)!];
    } else {
      cands = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    }
  }
  const out: number[] = [];
  for (const p of cands) {
    let hasNull = false;
    let allTrue = true;
    for (const a of cond.all) {
      const v = chart.ev(a, p);
      if (v === null) {
        hasNull = true;
        break;
      }
      if (!v) allTrue = false;
    }
    if (hasNull) return null;
    if (allTrue) out.push(p);
  }
  return out;
}
