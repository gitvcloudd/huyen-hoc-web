/* Ghép thời vận của phiếu luận (N<năm>, cửa sổ tháng) với lưu niên, lưu nguyệt của phieu.json.
   Ngày trong phieu.json: "04/02/2026 03:02"; ngày cửa sổ trong phiếu luận: "05/05" (năm lấy từ N<năm>, tháng nhỏ hơn thì sang năm sau). */
import type { CuaSo, PhieuLuan } from "./doi.ts";
import type { DaiVan, Phieu, ThangLuu } from "./phieu.ts";

export const NAM_XEM = 2026;
const ngay = (s: string, namGoc?: number) => {
  const m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/); if (!m) return NaN;
  return Date.UTC(m[3] ? +m[3] : namGoc || NAM_XEM, +m[2] - 1, +m[1]);
};
/** Khoảng [đầu, cuối] của một cửa sổ, theo mili giây. */
export function khoangCuaSo(c: CuaSo, nam: number): [number, number] {
  const a = ngay(c.tu, nam); let b = ngay(c.den, nam);
  if (b < a) b = ngay(c.den, nam + 1);
  return [a, b];
}
const khoangThang = (t: ThangLuu): [number, number] => [ngay(t.tu), ngay(t.den)];
/** Phần chung của hai khoảng, theo ngày. */
const chung = (x: [number, number], y: [number, number]) => Math.max(0, Math.min(x[1], y[1]) - Math.max(x[0], y[0])) / 864e5;

/** Tháng lưu nguyệt trùng nhiều nhất với cửa sổ (ít nhất nửa tháng). */
export function thangCuaCuaSo(p: Phieu, nam: number, c: CuaSo): ThangLuu | null {
  const ln = p.luu_nien.find((x) => x.nam === nam); if (!ln) return null;
  const k = khoangCuaSo(c, nam);
  let tot: ThangLuu | null = null, d = 14;
  for (const t of ln.luu_nguyet) { const v = chung(k, khoangThang(t)); if (v > d) { d = v; tot = t; } }
  return tot;
}
/** Các cửa sổ của phiếu luận rơi vào tháng t của năm. */
export function cuaSoTrongThang(pl: PhieuLuan | null, p: Phieu, nam: number, t: ThangLuu): CuaSo[] {
  const n = pl?.nam.find((x) => x.nam === nam); if (!n) return [];
  return n.cuaSo.filter((c) => thangCuaCuaSo(p, nam, c)?.thang === t.thang);
}
export const namDV = (d: DaiVan) => [+(d.tu.split("/")[1] || 0), +(d.den.split("/")[1] || 0)];
export const dvHienTai = (p: Phieu, nam = NAM_XEM) => p.dai_van.findIndex((d) => { const [a, b] = namDV(d); return a <= nam && nam < b; });
/** "2026–2028" → [2026, 2028]. */
export function khoangNam(s?: string): [number, number] | null {
  const m = (s || "").match(/(\d{4})\s*[–-]\s*(\d{4})/); if (m) return [+m[1], +m[2]];
  const m1 = (s || "").match(/(\d{4})/); return m1 ? [+m1[1], +m1[1]] : null;
}
/** Ngày theo tiết gọn: "04/02/2026 03:02" → "04/02". */
export const ngayGon = (s: string) => s.slice(0, 5);
