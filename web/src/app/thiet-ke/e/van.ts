// Tầng thời gian cho bản E, lấy thẳng từ Nhật Nguyệt (chart.horoscope, yearlyLuck).
import { yearlyLuck } from "@nhatnguyet/ziwei";
import { yearPillar } from "@nhatnguyet/am-lich";
import { CHI, type Chart, type HoaKind } from "@/lib/tuvi";

export type Level = "ban-menh" | "dai-han" | "tieu-han" | "luu-nien";
export const LEVEL_SHORT: Record<Exclude<Level, "ban-menh">, string> = { "dai-han": "ĐH", "tieu-han": "TH", "luu-nien": "LN" };

export interface Scope {
  palaceIndex: number;
  stemBranch: string;
  palaceNames: string[]; // tên cung theo hạn, xếp theo index chi
  transformations: { kind: HoaKind; star: string; palaceIndex: number }[];
}

export interface Van {
  year: number;
  age: number;
  decade: (Scope & { fromAge: number; toAge: number }) | null;
  minor: Scope;
  luu: Scope & { stars: { name: string; palaceIndex: number }[] };
}

const HOA: Record<string, HoaKind> = { "Hóa Lộc": "loc", "Hóa Quyền": "quyen", "Hóa Khoa": "khoa", "Hóa Kỵ": "ky" };

type RawScope = { palaceIndex: number; stemBranch: string; palaceNames: string[]; transformations: { type: string; star: string; palaceIndex: number | null }[] };
const scope = (s: RawScope): Scope => ({
  palaceIndex: s.palaceIndex,
  stemBranch: s.stemBranch,
  palaceNames: s.palaceNames,
  transformations: s.transformations.filter((t) => t.palaceIndex !== null).map((t) => ({ kind: HOA[t.type], star: t.star, palaceIndex: t.palaceIndex as number })),
});

// Giữa năm dương lịch luôn nằm trong năm âm cùng số.
export function vanOf(c: Chart, year: number): Van {
  const h = c.raw.horoscope({ date: `${year}-07-01` });
  return {
    year,
    age: h.age,
    decade: h.decade ? { ...scope(h.decade as RawScope), fromAge: h.decade.fromAge, toAge: h.decade.toAge } : null,
    minor: scope(h.minorLimit as RawScope),
    luu: { ...scope(h.year as RawScope), stars: h.year.stars.map((s) => ({ name: s.name, palaceIndex: s.palaceIndex })) },
  };
}

// Chân cung: năm tiểu hạn đến cung (ghi theo chi năm, như "N. Mão") và tháng lưu nguyệt của năm đang xem.
export function footLabels(c: Chart, year: number) {
  const minorYear: Record<number, string> = {};
  for (let y = year; y < year + 12; y++) {
    const h = c.raw.horoscope({ date: `${y}-07-01` });
    minorYear[h.minorLimit.palaceIndex] = CHI[(((y - 4) % 12) + 12) % 12];
  }
  const month: Record<number, number> = {};
  for (const m of yearlyLuck(c.raw, year).months) month[m.index] = m.month;
  return { minorYear, month };
}

export const yearStemBranch = (y: number) => yearPillar(y, { lang: "vi" }).label;
