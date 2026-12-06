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
const HANH_TEN = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"] as const;
const HANH_CAN_MAP: Record<string, string> = { "Giáp": "Mộc", "Ất": "Mộc", "Bính": "Hỏa", "Đinh": "Hỏa", "Mậu": "Thổ", "Kỷ": "Thổ", "Canh": "Kim", "Tân": "Kim", "Nhâm": "Thủy", "Quý": "Thủy" };
const HANH_CHI_MAP: Record<string, string> = { "Tý": "Thủy", "Sửu": "Thổ", "Dần": "Mộc", "Mão": "Mộc", "Thìn": "Thổ", "Tỵ": "Hỏa", "Ngọ": "Hỏa", "Mùi": "Thổ", "Thân": "Kim", "Dậu": "Kim", "Tuất": "Thổ", "Hợi": "Thủy" };
const TRU_TEN_MAP: Record<string, Tru> = { "Năm": "nam", "Tháng": "thang", "Ngày": "ngay", "Giờ": "gio" };
const sachThe = (s: string) => s.replace(/\s*\((?:CC2-\d{2}|[A-Z]{1,3}-\d{1,2}|T[1-6]|K1)\)/g, "").trim();

/** Chữ được nhắc trong một đoạn ngắn, kèm trụ nếu có ("Nhâm tháng", "Ngọ ngày", "Đinh trong Ngọ ngày", "cung ngày", "trụ Giờ"). */
export function chuTrong(p: Phieu, s: string): string[] {
  const cleaned = sachThe(s)
    .replace(new RegExp(`(?:${CAN.join("|")})\\s+(?:${CHI.join("|")})\\s*\\((?:đại vận|lưu niên|lưu nguyệt|đại hạn)[^)]*\\)`, "gi"), "")
    .replace(new RegExp(`(?:đại vận|lưu niên|lưu nguyệt|tiểu vận)\\s+(?:${CAN.join("|")})\\s+(?:${CHI.join("|")})`, "gi"), "");
  const out = new Set<string>();
  // "Can trong Chi [trụ]" -> trỏ đúng tàng can trong chi đó
  const mTrong = cleaned.match(new RegExp(`(?<![A-Za-zÀ-ỹĐđ])(${CAN.join("|")})\\s+trong\\s+(${CHI.join("|")})(?:\\s+(?:trụ\\s+)?(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ]))?`, "i"));
  if (mTrong) {
    const t = mTrong[3] ? TRU_TEN_MAP[mTrong[3][0].toUpperCase() + mTrong[3].slice(1).toLowerCase()] : undefined;
    for (const tr of t ? [t] : TRU) {
      const x = p.tu_tru[TRU.indexOf(tr)];
      if (x.chi === mTrong[2]) {
        const idx = x.tang_can.findIndex((h) => h.can === mTrong[1]);
        if (idx >= 0) out.add(`${tr}-tang-${idx}`);
        else out.add(maO(tr, "chi"));
      }
    }
    if (out.size) return [...out];
  }
  for (const c of [...CAN, ...CHI]) {
    const m = cleaned.match(new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${c}(?![A-Za-zÀ-ỹĐđ])(?:\\s+(?:trụ\\s+)?(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ]))?`, "i"));
    if (!m) continue;
    const t = m[1] ? TRU_TU[m[1].toLowerCase()] : undefined;
    oCua(p, c, t).forEach((o) => out.add(o));
  }
  if (/cung\s+(?:ngày|phu|thê|phối\s+ngẫu)/i.test(cleaned)) out.add(maO("ngay", "chi"));
  const mTru = cleaned.match(/trụ\s+(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ])/i);
  if (mTru && !out.size) { const t = TRU_TU[mTru[1].toLowerCase()]; out.add(maO(t, "can")); out.add(maO(t, "chi")); }
  if (!out.size) {
    for (const h of HANH_TEN) {
      if (new RegExp(`(?:hỉ|kỵ|dụng|${h})\\s*.*(?:vượng|mạnh|dày|nhiều|suy|yếu|đơn độc|tạo lực)`, "i").test(cleaned) && new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${h}(?![A-Za-zÀ-ỹĐđ])`).test(cleaned)) {
        for (const tr of TRU) {
          const x = p.tu_tru[TRU.indexOf(tr)];
          if (HANH_CAN_MAP[x.can] === h) out.add(maO(tr, "can"));
          if (HANH_CHI_MAP[x.chi] === h) out.add(maO(tr, "chi"));
        }
      }
    }
  }
  return [...out];
}

/** Ô nguyên cục bị một đại vận / lưu niên nhắc trong chip tác động tới. */
function oCuaVan(p: Phieu, s: string): string[] {
  const mPar = s.match(new RegExp(`(${CAN.join("|")})\\s+(${CHI.join("|")})\\s*\\(\\s*(đại vận|lưu niên|đại hạn)([^)]*)\\)`, "i"));
  const mPre = !mPar && s.match(new RegExp(`(đại vận|lưu niên)\\s+(${CAN.join("|")})\\s+(${CHI.join("|")})(?:\\s*\\([^)]*\\))?`, "i"));
  const cc = mPar ? `${mPar[1]} ${mPar[2]}` : mPre ? `${mPre[2]} ${mPre[3]}` : "";
  if (!cc) return [];
  const loai = (mPar ? mPar[3] : mPre ? mPre[1] : "").toLowerCase();
  let lines: string[] = [];
  if (loai.includes("vận") || loai.includes("hạn")) {
    const dv = p.dai_van.find((d) => d.can_chi === cc);
    if (dv) lines = dv.quan_he_voi_nguyen_cuc;
  } else {
    const namM = s.match(/\b(\d{4})\b/);
    const ln = namM ? p.luu_nien.find((y) => y.nam === +namM[1]) : p.luu_nien.find((y) => y.can_chi === cc);
    if (ln) lines = ln.theo_dai_van.flatMap((t) => t.quan_he);
  }
  const out = new Set<string>();
  for (const line of lines) {
    const mt = line.match(/với\s+trụ\s+(Năm|Tháng|Ngày|Giờ)/i);
    if (!mt) continue;
    const tr = TRU_TEN_MAP[mt[1][0].toUpperCase() + mt[1].slice(1).toLowerCase()];
    const x = p.tu_tru[TRU.indexOf(tr)];
    if (new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${x.can}(?![A-Za-zÀ-ỹĐđ])`).test(line)) out.add(maO(tr, "can"));
    if (new RegExp(`(?<![A-Za-zÀ-ỹĐđ])${x.chi}(?![A-Za-zÀ-ỹĐđ])`).test(line)) out.add(maO(tr, "chi"));
    if (!out.has(maO(tr, "can")) && !out.has(maO(tr, "chi"))) { out.add(maO(tr, "can")); out.add(maO(tr, "chi")); }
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
    const sach = sachThe(nhan);
    const c = sach.match(/^C(\d+)\b/);
    if (c) { const cc = coChe.find((k) => k.ma === `C${c[1]}`); return { nhan, loai: "co-che", o: cc ? chuTrong(p, cc.kyThuat) : [] }; }
    if (/^(NC|NEN|KN)\b/.test(sach)) return { nhan, loai: "nen", o: [maO("ngay", "can")] };
    const q = qh.find((x) => khopQH(sach, x));
    if (q) return { nhan, loai: "quan-he", qh: q.id, o: q.chan.map((k) => maO(k.tru, k.vi)) };
    const oVan = oCuaVan(p, sach);
    if (oVan.length) return { nhan, loai: "chu", o: oVan };
    const o = chuTrong(p, sach);
    return { nhan, loai: o.length ? "chu" : "khac", o };
  });
}
