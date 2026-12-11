/* Tiện ích chương luận và câu giải thích Tứ Hóa dùng chung. */
import { TU_VI } from "@/chu/vi";
import { allStars, type LaSo, type Cung } from "./core";
export const va = (a: string[]) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1]);
export const TABS: [string, string, string][] = TU_VI.tab;
export const cungCuaThe = (m: LaSo, tab: string) => { const t = TABS.find((x) => x[0] === tab); return m.palaces.find((p) => p.name === (t ? t[2] : "Mệnh")) as Cung; };
export const tabOf = (name: string) => (TABS.find((t) => t[2] === name && t[0] !== "tc") || TABS[0])[0];
export function tuHoaCau(m: LaSo) {
  const out: { loai: string; t: string }[] = [];
  for (const q of m.palaces) for (const s of allStars(q)) if (s.hoa) out.push({ loai: s.hoa, t: `${s.name} hóa ${s.hoa} ở ${q.name}` });
  const thu = ["Lộc", "Quyền", "Khoa", "Kỵ"];
  out.sort((a, b) => thu.indexOf(a.loai) - thu.indexOf(b.loai));
  return out.length ? `Tứ Hóa năm sinh: ${va(out.map((x) => x.t))}. Lộc và Khoa gợi ý những mặt thuận lợi; Kỵ chỉ những việc cần đọc kỹ và chuẩn bị thêm.` : "Lá số này không ghi được Tứ Hóa năm sinh.";
}
