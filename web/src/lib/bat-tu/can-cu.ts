/* Chỉ trỏ căn cứ tới chữ (YEU_CAU_VIEC2.md, giai đoạn 4): tách trường "căn cứ" của kết luận thành chip,
   tra tên can, chi, quan hệ trong phieu.json để gắn chip vào ô trên bàn tứ trụ (nam-can, ngay-chi, gio-tang-1…).
   Không tra được thì chip vẫn hiện nhưng không sáng chữ nào. */
import { CAN, CHI, TRU, maO, type Phieu, type QuanHe, type Tru } from "./phieu.ts";

export type Chip = { nhan: string; o: string[]; qh?: string; loai: "co-che" | "quan-he" | "chu" | "nen" | "khac" };
type CoCheMin = { ma: string; kyThuat: string };
const TRU_TU: Record<string, Tru> = { "năm": "nam", "tháng": "thang", "ngày": "ngay", "giờ": "gio" };
const re = (c: string) => new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${c}(?![A-Za-zÀ-ỹĐđ])`);

/** Mọi ô chứa chữ c (can, chi hoặc tàng can) ở trụ t; không nói trụ thì mọi trụ. */
function oCua(p: Phieu, c: string, t?: Tru): string[] {
  const out: string[] = [];
  const ds = t ? [t] : TRU;
  for (const tr of ds) {
    const x = p.tu_tru[TRU.indexOf(tr)];
    if (x.can === c) out.push(maO(tr, "can"));
    if (x.chi === c) out.push(maO(tr, "chi"));
  }
  if (!out.length && CAN.includes(c)) for (const tr of ds) p.tu_tru[TRU.indexOf(tr)].tang_can.forEach((h, k) => { if (h.can === c) out.push(`${tr}-tang-${k}`); });
  return out;
}
/** Chữ được nhắc trong một đoạn ngắn, kèm trụ nếu có ("Nhâm tháng", "Ngọ ngày", "trụ Giờ", "Thìn giờ"). */
export function chuTrong(p: Phieu, s: string): string[] {
  if (/(đại vận|lưu niên|lưu nguyệt|tiểu vận)/i.test(s)) return []; // chữ của vận, không nằm trên bàn tứ trụ
  const out = new Set<string>();
  for (const c of [...CAN, ...CHI]) {
    const m = s.match(new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${c}(?![A-Za-zÀ-ỹĐđ])(?:\\s+(?:trụ\\s+)?(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ]))?`, "i"));
    if (!m) continue;
    const t = m[1] ? TRU_TU[m[1].toLowerCase()] : undefined;
    oCua(p, c, t).forEach((o) => out.add(o));
  }
  return [...out];
}

/** Quan hệ nguyên cục được nhắc trong một câu (có đủ các chữ và đúng loại quan hệ). */
export const khopQH = (s: string, x: QuanHe) => {
  const chu = [...new Set(x.chan.map((k) => k.chu))];
  return chu.length >= 2 && chu.every((k) => re(k).test(s)) && new RegExp(x.loai === "hop" ? "hợp|củng|hội" : { xung: "xung", hinh: "hình", hai: "hại", pha: "phá" }[x.loai]).test(s);
};
export const qhTrong = (s: string, qh: QuanHe[]) => qh.filter((x) => khopQH(s, x));

export function chipCanCu(text: string, p: Phieu, qh: QuanHe[], coChe: CoCheMin[]): Chip[] {
  if (!text) return [];
  return text.split(/;\s*/).map((x) => x.trim()).filter(Boolean).map((nhan): Chip => {
    const c = nhan.match(/^C(\d+)\b/);
    if (c) { const cc = coChe.find((k) => k.ma === `C${c[1]}`); return { nhan, loai: "co-che", o: cc ? chuTrong(p, cc.kyThuat) : [] }; }
    if (/^NC\b/.test(nhan)) return { nhan, loai: "nen", o: [maO("ngay", "can")] };
    const q = qh.find((x) => khopQH(nhan, x));
    if (q) return { nhan, loai: "quan-he", qh: q.id, o: q.chan.map((k) => maO(k.tru, k.vi)) };
    const o = chuTrong(p, nhan);
    return { nhan, loai: o.length ? "chu" : "khac", o };
  });
}
