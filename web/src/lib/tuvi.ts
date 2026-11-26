// Chuẩn hóa lá số của @nhatnguyet/ziwei thành dữ liệu để tự vẽ (không dùng toSvg).
import { castZiWei, decadeLuck } from "@nhatnguyet/ziwei";
import { toSolar } from "@nhatnguyet/am-lich";

export type Gender = "male" | "female";

export interface BirthInput {
  calendar: "solar" | "lunar";
  day: number;
  month: number;
  year: number;
  leap?: boolean; // tháng nhuận (chỉ với âm lịch)
  timeMode: "clock" | "branch";
  time?: string; // "HH:MM" 24 giờ
  hourBranch?: number; // 0 = Tý ... 11 = Hợi
  gender: Gender;
}

export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export const GIO_CHI = [
  "23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59", "07:00–08:59", "09:00–10:59",
  "11:00–12:59", "13:00–14:59", "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59",
];

export type HoaKind = "loc" | "quyen" | "khoa" | "ky";
export const HOA_LABEL: Record<HoaKind, string> = { loc: "Lộc", quyen: "Quyền", khoa: "Khoa", ky: "Kỵ" };

export interface Star {
  name: string;
  brightness?: string; // Miếu, Vượng, Đắc, Bình, Hãm
  hoa?: HoaKind;
}

export interface Palace {
  index: number; // vị trí theo chi, 0 = Tý
  branch: string;
  stemBranch: string;
  name: string; // tên cung: Mệnh, Phụ Mẫu...
  isLife: boolean;
  isBody: boolean;
  tuan: boolean;
  triet: boolean;
  major: Star[];
  good: Star[]; // cát tinh
  bad: Star[]; // sát tinh
  misc: Star[]; // tạp diệu
  growth?: string; // vòng Tràng Sinh
  scholar?: string; // vòng Bác Sĩ
  yearRing?: string; // vòng Thái Tuế
  decade?: { fromAge: number; toAge: number; fromYear: number; toYear: number };
}

export interface Chart {
  input: BirthInput;
  solarDate: string;
  lunar: { day: number; month: number; year: number; leap: boolean };
  hourName: string;
  hourRange: string;
  yearPillar: string;
  yinYang: string;
  bureau: string;
  naYin: string;
  lifePalace: number;
  bodyPalace: number;
  palaces: Palace[]; // theo index chi
  decades: { order: number; palaceIndex: number; palace: string; fromAge: number; toAge: number; fromYear: number; toYear: number; majorStars: string[] }[];
  notes: string[];
  currentDecade?: number; // palaceIndex của đại hạn năm xem
  viewYear: number;
  raw: ReturnType<typeof castZiWei>; // đối tượng gốc của Nhật Nguyệt (horoscope, findPatterns...)
}

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];

// Tứ trụ theo lối Tử Vi: năm và tháng theo âm lịch, ngày theo can chi ngày dương, giờ theo can ngày.
export function fourPillars(c: Chart, dayStemIndex: number, dayLabel: string): string[] {
  const yearStem = CAN.indexOf(c.yearPillar.split(" ")[0]);
  const monthStem = ((yearStem % 5) * 2 + 2 + (c.lunar.month - 1)) % 10;
  const monthBranch = (c.lunar.month + 1) % 12;
  const hourBranch = CHI.indexOf(c.hourName);
  const hourStem = ((dayStemIndex % 5) * 2 + hourBranch) % 10;
  return [c.yearPillar, `${CAN[monthStem]} ${CHI[monthBranch]}`, dayLabel, `${CAN[hourStem]} ${CHI[hourBranch]}`];
}

// Mệnh chủ theo chi cung Mệnh, thân chủ theo chi năm sinh (bảng chuẩn; quy ước mệnh chủ còn để ngỏ).
const MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc", "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
const THAN_CHU = ["Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ", "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];
export const menhChu = (c: Chart) => MENH_CHU[c.lifePalace];
export const thanChu = (c: Chart) => THAN_CHU[CHI.indexOf(c.yearPillar.split(" ")[1])];

function hoaOf(t?: string): HoaKind | undefined {
  if (!t) return undefined;
  if (t.includes("Lộc")) return "loc";
  if (t.includes("Quyền")) return "quyen";
  if (t.includes("Khoa")) return "khoa";
  if (t.includes("Kỵ")) return "ky";
  return undefined;
}

export function solarDateOf(input: BirthInput): string {
  if (input.calendar === "lunar") {
    return toSolar({ year: input.year, month: input.month, day: input.day, leap: !!input.leap }).date;
  }
  const p = (n: number) => String(n).padStart(2, "0");
  return `${input.year}-${p(input.month)}-${p(input.day)}`;
}

export function buildChart(input: BirthInput, viewYear = new Date().getFullYear()): Chart {
  const date = solarDateOf(input);
  const c = castZiWei({
    date,
    ...(input.timeMode === "branch" ? { hourBranch: input.hourBranch ?? 0 } : { time: input.time ?? "12:00" }),
    gender: input.gender,
    lang: "vi",
    viewYear,
  });
  const decades = decadeLuck(c);
  const palaces: Palace[] = c.palaces.map((p) => {
    const pal: Palace = {
      index: p.index,
      branch: p.branch,
      stemBranch: p.stemBranch,
      name: p.name,
      isLife: p.isLife,
      isBody: p.isBody,
      tuan: p.tuan,
      triet: p.triet,
      major: [],
      good: [],
      bad: [],
      misc: [],
    };
    for (const s of p.stars) {
      const star: Star = { name: s.name, brightness: s.brightness, hoa: hoaOf(s.transformation) };
      if (s.kind === "major") pal.major.push(star);
      else if (s.kind === "growth") pal.growth = s.name;
      else if (s.kind === "scholar") pal.scholar = s.name;
      else if (s.kind === "year-ring") pal.yearRing = s.name;
      else if (s.group === "auspicious") pal.good.push(star);
      else if (s.group === "malefic") pal.bad.push(star);
      else pal.misc.push(star);
    }
    const d = decades.find((x) => x.palaceIndex === p.index);
    if (d) pal.decade = { fromAge: d.fromAge, toAge: d.toAge, fromYear: d.fromYear, toYear: d.toYear };
    return pal;
  });
  const age = viewYear - c.lunar.year + 1;
  const cur = decades.find((d) => age >= d.fromAge && age <= d.toAge);
  return {
    input,
    solarDate: c.solarDate,
    lunar: c.lunar,
    hourName: c.hour.name,
    hourRange: c.hour.range,
    yearPillar: c.yearPillar,
    yinYang: c.yinYang,
    bureau: c.bureau.name,
    naYin: c.naYin,
    lifePalace: c.lifePalace,
    bodyPalace: c.bodyPalace,
    palaces,
    decades: decades.map((d) => ({ order: d.order, palaceIndex: d.palaceIndex, palace: d.palace, fromAge: d.fromAge, toAge: d.toAge, fromYear: d.fromYear, toYear: d.toYear, majorStars: d.majorStars })),
    notes: c.notes,
    currentDecade: cur?.palaceIndex,
    viewYear,
    raw: c,
  };
}

// Hình học lá số: chi → ô trên lưới 4×4 (Tỵ ở góc trên trái, Hợi ở góc dưới phải).
export const GRID_POS: Record<number, { row: number; col: number }> = {
  5: { row: 1, col: 1 }, 6: { row: 1, col: 2 }, 7: { row: 1, col: 3 }, 8: { row: 1, col: 4 },
  4: { row: 2, col: 1 }, 9: { row: 2, col: 4 },
  3: { row: 3, col: 1 }, 10: { row: 3, col: 4 },
  2: { row: 4, col: 1 }, 1: { row: 4, col: 2 }, 0: { row: 4, col: 3 }, 11: { row: 4, col: 4 },
};

const mod = (n: number) => ((n % 12) + 12) % 12;

export type Relation = "self" | "xung" | "tam-hop" | "giap";

// Tam phương tứ chính (cung xung chiếu + hai cung tam hợp) và hai cung giáp.
export function relationsOf(i: number): Map<number, Relation> {
  const m = new Map<number, Relation>();
  m.set(mod(i - 1), "giap");
  m.set(mod(i + 1), "giap");
  m.set(mod(i + 4), "tam-hop");
  m.set(mod(i + 8), "tam-hop");
  m.set(mod(i + 6), "xung");
  m.set(i, "self");
  return m;
}

// Thứ tự đọc cung trong danh sách (bắt đầu từ Mệnh, đi ngược chiều kim đồng hồ như thứ tự 12 cung).
export function palaceOrder(chart: Chart): Palace[] {
  const out: Palace[] = [];
  for (let k = 0; k < 12; k++) out.push(chart.palaces[mod(chart.lifePalace - k)]);
  return out;
}

export const SAMPLE_INPUT: BirthInput = {
  calendar: "solar",
  day: 19,
  month: 9,
  year: 1990,
  timeMode: "clock",
  time: "20:00",
  gender: "male",
};

// Mã hóa đầu vào lên URL để trang bài luận dựng lại cùng lá số.
export function inputToQuery(i: BirthInput): string {
  const q = new URLSearchParams({
    l: i.calendar === "lunar" ? "am" : "duong",
    d: `${i.year}-${i.month}-${i.day}`,
    g: i.gender === "male" ? "nam" : "nu",
  });
  if (i.leap) q.set("nhuan", "1");
  if (i.timeMode === "branch") q.set("chi", String(i.hourBranch ?? 0));
  else q.set("gio", i.time ?? "12:00");
  return q.toString();
}

export function inputFromQuery(q: URLSearchParams | null): BirthInput {
  if (!q || !q.get("d")) return SAMPLE_INPUT;
  const [year, month, day] = (q.get("d") ?? "").split("-").map(Number);
  const chi = q.get("chi");
  return {
    calendar: q.get("l") === "am" ? "lunar" : "solar",
    day, month, year,
    leap: q.get("nhuan") === "1",
    timeMode: chi !== null ? "branch" : "clock",
    hourBranch: chi !== null ? Number(chi) : undefined,
    time: q.get("gio") ?? undefined,
    gender: q.get("g") === "nu" ? "female" : "male",
  };
}
