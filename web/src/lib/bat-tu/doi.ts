/* Bộ đổi tài liệu luận Bát tự R12 sang JSON (YEU_CAU_VIEC2.md mục 3, "Dữ liệu bài luận").
   - phieu_luan.md: dòng định dạng cố định "MÃ | trường: … | trường: …", đọc theo đúng cách kiem_phieu.py đọc.
   - bai_luan.md: chương → mục → đoạn (bảng Markdown giữ thành hàng, cột).
   Không phụ thuộc mô-đun nào khác, để chạy được cả trong trình duyệt, trên máy chủ và trong script kiểm (Node chạy thẳng .ts). */

import { CHUONG_BAT_TU } from "../../chu/vi.ts";

export type Truong = Record<string, string>;
export type KetLuan = {
  ma: string; chuong: number; muc: string; loi: string; canCu: string; canh: string; dieuKien: string;
  viecNenLam?: string; moc?: string; doChac?: string; ly?: string; truong: Truong;
};
export type CoChe = { ma: string; kyThuat: string; doiThuong: string; chuongChu: number | null; bieuHien: string };
export type ChanDung = { ma: string; net: string; khongPhai: string; tu: string };
export type CuaSo = { tu: string; den: string; y: string };
export type NamVan = { nam: number; chuDe: string; cuaSo: CuaSo[]; viecNenLam: string };
export type ChuongPL = { so: number; k: KetLuan[]; khongDu: string[]; d3?: Truong; t5?: Truong; h7?: Truong };
export type MucBoMay = { loi: string; canCu: string };
export type BoMayLaSo = { nen?: MucBoMay; can?: MucBoMay; chi?: MucBoMay };
export type PhieuLuan = {
  nc?: Truong; nen?: Truong; kn?: Truong; dv?: string; dinhGiong?: string; boMay?: BoMayLaSo;
  coChe: CoChe[]; chanDung: ChanDung[]; soY: string[]; chuong: ChuongPL[]; nam: NamVan[];
  /** trường giao diện cần mà phiếu chưa có (để báo "Cần dự án Bát Tự làm") */
  thieu: string[];
};

const DO_CHAC_MAP: Record<string, string> = {
  "nói thẳng": "Rõ nét",
  "nói kèm điều kiện": "Tùy điều kiện",
  "xu hướng": "Xu hướng",
};
export const doChacHienThi = (s?: string) => (s ? DO_CHAC_MAP[s.trim().toLowerCase()] || s : "");

/** Tách các ô "trường: giá trị" (giống fields() của kiem_phieu.py: tên trường 1–20 ký tự, viết thường). */
export function truong(parts: string[]): Truong {
  const out: Truong = {};
  for (const p of parts) { const m = p.match(/^\s*([^:]{1,20}):\s*(.*)$/); if (m) out[m[1].trim().toLowerCase()] = m[2].trim(); }
  return out;
}
const tach = (l: string) => l.split("|").map((p) => p.trim());

/** Chia văn bản theo tiêu đề "## ..." (cấp 2), như kiem_phieu.py. */
function theoMuc(txt: string) {
  const sec: Record<string, string[]> = {}; let cur: string | null = null;
  for (const l of txt.split(/\r?\n/)) {
    const m = l.match(/^##\s+(.*)$/);
    if (m) { cur = m[1].trim(); sec[cur] = []; } else if (cur != null && l.trim()) sec[cur].push(l.trim());
  }
  return sec;
}

export function doiPhieuLuan(txt: string, bai?: BaiLuan): PhieuLuan {
  const sec = theoMuc(txt);
  const lay = (ten: string) => Object.entries(sec).find(([k]) => k.toLowerCase().startsWith(ten.toLowerCase()))?.[1];
  const dongMa = (ds: string[] | undefined, ma: string) => (ds || []).find((l) => new RegExp(`^${ma}\\s*\\|`).test(l));
  const nen = lay("Nền") || [];
  const tr = (l?: string) => (l ? truong(tach(l).slice(1)) : undefined);
  const bmLines = lay("Cấu trúc lá số") || lay("Bộ máy lá số") || lay("Bộ máy");
  const bmMuc = (ma: string): MucBoMay | undefined => {
    const f = tr(dongMa(bmLines, ma));
    return f ? { loi: f["lời"] || "", canCu: f["căn cứ"] || "" } : undefined;
  };
  const boMay: BoMayLaSo | undefined = bmLines ? { nen: bmMuc("BM_NEN"), can: bmMuc("BM_CAN"), chi: bmMuc("BM_CHI") } : undefined;
  const ncRaw = tr(dongMa(nen, "NC"));
  if (ncRaw) {
    if (ncRaw["hướng sinh hóa"] && !ncRaw["dòng khí"]) ncRaw["dòng khí"] = ncRaw["hướng sinh hóa"];
    if (ncRaw["dòng khí"] && !ncRaw["hướng sinh hóa"]) ncRaw["hướng sinh hóa"] = ncRaw["dòng khí"];
    if (ncRaw["biểu hiện"] && !ncRaw["đầu ra"]) ncRaw["đầu ra"] = ncRaw["biểu hiện"];
    if (ncRaw["đầu ra"] && !ncRaw["biểu hiện"]) ncRaw["biểu hiện"] = ncRaw["đầu ra"];
    if (ncRaw["điểm vướng"] && !ncRaw["vướng"]) ncRaw["vướng"] = ncRaw["điểm vướng"];
    if (ncRaw["vướng"] && !ncRaw["điểm vướng"]) ncRaw["điểm vướng"] = ncRaw["vướng"];
  }
  const out: PhieuLuan = {
    nc: ncRaw, nen: tr(dongMa(nen, "NEN")), kn: tr(dongMa(nen, "KN")),
    dinhGiong: tr(dongMa(nen, "DG"))?.["câu"], boMay,
    coChe: [], chanDung: [], soY: lay("Sổ ý") || [], chuong: [], nam: [], thieu: [],
  };
  for (const l of lay("Cơ chế") || []) {
    const m = l.match(/^(C\d+)\s*\|/); if (!m) continue;
    const f = truong(tach(l).slice(1));
    out.coChe.push({ ma: m[1], kyThuat: f["kỹ thuật"] || "", doiThuong: f["đời thường"] || "", chuongChu: f["chương chủ"] ? parseInt(f["chương chủ"], 10) || null : null, bieuHien: f["biểu hiện riêng"] || "" });
  }
  for (const l of lay("Chân dung riêng") || []) {
    const m = l.match(/^(P\d+)\s*\|/); if (!m) continue;
    const p = tach(l), f = truong(p.slice(1));
    out.chanDung.push({ ma: m[1], net: p.slice(1).find((x) => !/^[^:]{1,20}:/.test(x)) || "", khongPhai: f["không phải"] || "", tu: f["từ"] || "" });
  }
  for (let so = 1; so <= 9; so++) {
    const dong = Object.entries(sec).filter(([k]) => new RegExp(`^Chương ${so}(\\D|$)`).test(k)).flatMap(([, v]) => v);
    const c: ChuongPL = { so, k: [], khongDu: [] };
    for (const l of dong) {
      const mk = l.match(new RegExp(`^(K${so}\\.\\d+)\\s*\\|`));
      if (mk) {
        const p = tach(l), f = truong(p.slice(2));
        c.k.push({ ma: mk[1], chuong: so, muc: p[1] || "", loi: f["lời"] || "", canCu: f["căn cứ"] || "", canh: f["cảnh"] || "", dieuKien: f["điều kiện"] || "", viecNenLam: f["việc nên làm"], moc: f["mốc"], doChac: f["độ chắc"], ly: f["lý"] || f["ly"], truong: f });
        continue;
      }
      if (/^không đủ căn cứ/i.test(l)) { c.khongDu.push(l.replace(/^không đủ căn cứ\s*:?\s*/i, "")); continue; }
      if (/^D3\s*\|/.test(l)) {
        const fd3 = truong(tach(l).slice(1));
        if (fd3["nhịp"] && !fd3["cách làm"]) fd3["cách làm"] = fd3["nhịp"];
        if (fd3["cách làm"] && !fd3["nhịp"]) fd3["nhịp"] = fd3["cách làm"];
        c.d3 = fd3;
      }
      if (/^T5\s*\|/.test(l)) c.t5 = truong(tach(l).slice(1));
      if (/^H7\s*\|/.test(l)) c.h7 = truong(tach(l).slice(1));
    }
    out.chuong.push(c);
  }
  const tv = lay("Thời vận") || [];
  const dv = tv.find((l) => /^DV\s*\|/.test(l)); if (dv) out.dv = tach(dv).slice(1).join(" | ");
  for (const l of tv) {
    const m = l.match(/^N(\d{4})\s*\|/); if (!m) continue;
    const f = truong(tach(l).slice(1));
    const cuaSo: CuaSo[] = [];
    for (const x of (f["mốc tháng"] || f["cửa sổ"] || "").split(/;\s*(?=\d{1,2}\/\d{1,2})/)) {
      const c = x.match(/^\s*(\d{1,2}\/\d{1,2}(?:\/\d{4})?)\s*đến\s*(\d{1,2}\/\d{1,2}(?:\/\d{4})?)\s*:?\s*(.*)$/);
      if (c) cuaSo.push({ tu: c[1], den: c[2], y: c[3].trim() });
    }
    out.nam.push({ nam: +m[1], chuDe: f["chủ đề"] || "", cuaSo, viecNenLam: f["việc nên làm"] || "" });
  }
  // Kiểm tra các trường R12.3 giao diện cần (giữ ghi nhận phần còn thiếu trên phiếu R12.0 cũ)
  const tatCaK = out.chuong.flatMap((c) => c.k);
  if (!tatCaK.some((k) => k.ly)) out.thieu.push('Kết luận chưa có trường lý giải "ly:" (giao diện dùng trường "căn cứ").');
  const coMaK = bai
    ? bai.chuong.some((c) => c.khoi.some((k) => k.kieu === "doan" && !!k.maK?.length) || c.muc.some((m) => m.khoi.some((k) => k.kieu === "doan" && !!k.maK?.length)))
    : !!out.boMay;
  if (!coMaK) out.thieu.push("Phiếu chưa ghi đoạn nào của bài viết từ kết luận nào (giao diện để ô căn cứ ở cuối mỗi chương).");
  if (!out.boMay) out.thieu.push('Chưa có khối "Cấu trúc lá số" (Nền, Quan hệ thiên can, Quan hệ địa chi); giao diện dùng dòng NỀN và các dòng C.');
  if (!out.nen) out.thieu.push("Thiếu dòng NEN (Dụng, Hỉ, Kỵ): không vẽ vòng ngoài của vòng ngũ hành.");
  return out;
}

/* ---------------- Bài luận ---------------- */
export type Khoi = { kieu: "doan"; text: string; maK?: string[] } | { kieu: "ds"; so: boolean; muc: string[] } | { kieu: "bang"; dau: string[]; hang: string[][] };
export type MucBai = { ten: string; khoi: Khoi[]; con: MucBai[] };
export type ChuongBai = { so: number; ten: string; khoi: Khoi[]; muc: MucBai[] };
export type BaiLuan = { tieuDe: string; mo: MucBai[]; chuong: ChuongBai[] };

function khoiTu(dong: string[]): Khoi[] {
  const out: Khoi[] = [];
  for (let i = 0; i < dong.length; i++) {
    const l = dong[i];
    if (!l.trim()) continue;
    if (l.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < dong.length && dong[i].trim().startsWith("|")) { rows.push(dong[i].trim().replace(/^\||\|$/g, "").split("|").map((x) => x.trim())); i++; }
      i--;
      const body = rows.filter((r) => !r.every((x) => /^:?-{2,}:?$/.test(x)));
      out.push({ kieu: "bang", dau: body[0] || [], hang: body.slice(1) });
      continue;
    }
    const ds = l.match(/^\s*(?:([-*])|(\d+)\.)\s+(.*)$/);
    if (ds) {
      const so = !!ds[2], muc: string[] = [];
      while (i < dong.length) { const x = dong[i].match(/^\s*(?:([-*])|(\d+)\.)\s+(.*)$/); if (!x || !!x[2] !== so) break; muc.push(x[3]); i++; }
      i--; out.push({ kieu: "ds", so, muc }); continue;
    }
    const raw = l.replace(/^>\s?/, "").trim();
    const maK: string[] = [];
    const text = raw.replace(/\s*<!--\s*([^>]+?)\s*-->/g, (_, inner: string) => {
      for (const m of inner.matchAll(/\bK\d+\.\d+\b/g)) maK.push(m[0]);
      return "";
    }).trim();
    if (text) out.push(maK.length ? { kieu: "doan", text, maK } : { kieu: "doan", text });
  }
  return out;
}

export function doiBaiLuan(txt: string): BaiLuan {
  const lines = txt.split(/\r?\n/);
  const bai: BaiLuan = { tieuDe: "", mo: [], chuong: [] };
  let ch: ChuongBai | null = null, m2: MucBai | null = null, m3: MucBai | null = null, dem: string[] = [];
  const xa = () => {
    const k = khoiTu(dem); dem = [];
    if (m3) m3.khoi.push(...k); else if (m2) m2.khoi.push(...k); else if (ch) ch.khoi.push(...k);
  };
  for (const l of lines) {
    const h = l.match(/^(#{1,3})\s+(.*)$/);
    if (!h) { dem.push(l); continue; }
    xa();
    const cap = h[1].length, ten = h[2].trim();
    if (cap === 1) {
      const c = ten.match(/^Chương\s+(\d+)\.?\s*(.*)$/);
      if (c) { ch = { so: +c[1], ten: c[2], khoi: [], muc: [] }; bai.chuong.push(ch); } else { bai.tieuDe = ten; ch = null; }
      m2 = m3 = null;
    } else if (cap === 2) {
      m2 = { ten, khoi: [], con: [] }; m3 = null;
      if (ch) ch.muc.push(m2); else bai.mo.push(m2);
    } else { m3 = { ten, khoi: [], con: [] }; if (m2) m2.con.push(m3); else if (ch) ch.muc.push(m3); }
  }
  xa();
  return bai;
}

/** Tên tab chương của trang Bát tự ứng với chương R12. */
export const CHUONG_TAB: [string, string, number | null][] = CHUONG_BAT_TU;
