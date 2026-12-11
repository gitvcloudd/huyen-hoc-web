"use client";
/* Nội dung khung luận Bát tự (YEU_CAU_VIEC2.md mục 9, 10).
   - Đọc bài: đúng văn R12.2. Xem căn cứ: giữ nguyên văn, thêm lớp lý pháp kiểu R10.3 bên cạnh, không chen vào câu.
   - Phiếu R12.2 chưa nối đoạn → kết luận (K) và chưa có trường "ly:", nên ô căn cứ nằm cuối chương (hoặc ở lề phải khi khung đủ rộng),
     lý giải dùng trường "căn cứ" và lời kỹ thuật của cơ chế được trỏ tới.
   - Bài → lá số chỉ ở tab căn cứ: rê hoặc chạm chip, ô căn cứ, sợi chỉ thì chữ căn cứ sáng lên. */
import { BAT_TU as BT_C, LUAN as L } from "@/chu/vi";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { BaiLuan, ChuongBai, Khoi, KetLuan, MucBai, PhieuLuan } from "@/lib/bat-tu/doi";
import { CHUONG_TAB, doChacHienThi } from "@/lib/bat-tu/doi";
import { chipCanCu, chuTrong, khopQH, qhTrong, type Chip } from "@/lib/bat-tu/can-cu";
import { MA_HANH, TEN_TRU, TRU, hanhCua, hanChu, maO, type Phieu, type PhieuMay, type QuanHe } from "@/lib/bat-tu/phieu";
import { MO_TA_CHI, MO_TA_NHAT_CHU, MO_TA_QUAN_HE, MO_TA_THAP_THAN, MO_TA_TRUONG_SINH, giaiNghiaCungVi } from "@/lib/bat-tu/tu-dien";
import { dvHienTai, namDV, ngayGon, thangCuaCuaSo } from "@/lib/bat-tu/van";
import type { Chon } from "./BanTuTru";
import type { ChonVan } from "./ThuocVan";

export type TrangThaiBai =
  | { trang_thai: "tai" }
  | { trang_thai: "xong"; phieu_luan: PhieuLuan; bai: BaiLuan; nguon?: string }
  | { trang_thai: "dang"; tien_do: TienDo; phieu_luan?: PhieuLuan; bai?: BaiLuan; che_do?: "buoc" }
  | { trang_thai: "nen"; co_ai?: boolean; loi_ai?: string }
  | { trang_thai: "loi"; loi: string };
export type TienDo = { xong: number; tong: number; chuong: { so: number; ten: string; trang_thai: "xong" | "dang" | "cho" }[]; cap_nhat?: string };
export type Che = "doc" | "cancu";
/** Câu miễn trừ cuối chương Sức khỏe, đúng nguyên văn skill (engine/bat_tu/domains/06_SUC_KHOE.md, scripts/kiem_bai.py). */
export const KHUYEN_CAO_7 = "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ.";

export type NC = {
  p: Phieu; may: PhieuMay; qh: QuanHe[]; pl: PhieuLuan | null; che: Che; ma: string; hep: boolean;
  /** rê (ghim = false) hoặc chạm, bấm (ghim = true) vào căn cứ: làm sáng chữ trên bàn */
  onSang: (o: string[] | null, qh: string | null, ghim: boolean) => void;
  onChuong: (k: string, cuon?: string) => void;
  onChon: (c: Chon | null) => void;
};
const Ctx = createContext<NC | null>(null);
const useNC = () => useContext(Ctx)!;
export function NCProvider({ value, children }: { value: NC; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/* ---------- chữ ---------- */
const laMaBang = (s?: string) => /^[A-ZĐ]{2,4}-\d+[a-z]?$/i.test((s || "").trim());
const sachMaBang = (s: string) => s.replace(/\s*\([A-ZĐ]{2,4}-\d+[a-z]?\)/g, "");
function Inl({ s }: { s: string }) {
  const phan = sachMaBang(s).split(/(\*\*[^*]+\*\*)/g);
  return <>{phan.map((x, i) => (/^\*\*[^*]+\*\*$/.test(x) ? <strong key={i}>{x.slice(2, -2)}</strong> : x))}</>;
}
function bocDamCauDau(s: string): string {
  const t = s.trim();
  if (!t || t.includes("**")) return t;
  const m = t.match(/^(.+?[.!?])(\s+[\s\S]+)$/);
  return m ? `**${m[1]}**${m[2]}` : `**${t}**`;
}

function gopKhoiDoan(ds: Khoi[], bo?: (s: string) => boolean, damMoDau = false): Khoi[] {
  const out: Khoi[] = [];
  for (const k of ds) {
    if (k.kieu === "doan" && bo?.(k.text)) continue;
    if (k.kieu === "doan" && out.length > 0) {
      const prev = out[out.length - 1];
      if (prev.kieu === "doan" && prev.text.length < 280 && !(prev.maK?.length && k.maK?.length)) {
        const gopMaK = [...new Set([...(prev.maK || []), ...(k.maK || [])])];
        out[out.length - 1] = {
          kieu: "doan",
          text: `${prev.text.trim()} ${k.text.trim()}`,
          ...(gopMaK.length ? { maK: gopMaK } : {}),
        };
        continue;
      }
    }
    out.push(k.kieu === "doan" ? { ...k, text: k.text.trim() } : k);
  }
  if (damMoDau) {
    const idxDau = out.findIndex((x) => x.kieu === "doan");
    if (idxDau >= 0 && out[idxDau].kieu === "doan") {
      const d0 = out[idxDau] as Extract<Khoi, { kieu: "doan" }>;
      out[idxDau] = { ...d0, text: bocDamCauDau(d0.text) };
    }
  }
  return out;
}

function Khois({ ds, bo, tinhO, damMoDau = false }: { ds: Khoi[]; bo?: (s: string) => boolean; tinhO?: (maK?: string[]) => { o: string[]; qh?: string } | null; damMoDau?: boolean }) {
  const dsGop = gopKhoiDoan(ds, bo, damMoDau);
  return (
    <>
      {dsGop.map((k, i) => {
        if (k.kieu === "doan") {
          const v = tinhO?.(k.maK);
          return v && (v.o.length || v.qh) ? <Vung key={i} as="p" o={v.o} qh={v.qh}><Inl s={k.text} /></Vung> : <p key={i}><Inl s={k.text} /></p>;
        }
        if (k.kieu === "ds") { const L = k.so ? "ol" : "ul"; return <L key={i} className="bt-ds">{k.muc.map((m, j) => <li key={j}><Inl s={m} /></li>)}</L>; }
        return (
          <div key={i} className="bt-bang-w"><table className="bt-bang"><thead><tr>{k.dau.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
            <tbody>{k.hang.map((r, j) => <tr key={j}>{r.map((c, l) => <td key={l}><Inl s={c} /></td>)}</tr>)}</tbody></table></div>
        );
      })}
    </>
  );
}
function Muc({ m, bo, tinhO, cap = 3 }: { m: MucBai; bo?: (s: string) => boolean; tinhO?: (maK?: string[]) => { o: string[]; qh?: string } | null; cap?: 3 | 4 }) {
  const H = cap === 3 ? "h3" : "h4";
  return <section className="bt-muc"><H>{m.ten}</H><Khois ds={m.khoi} bo={bo} tinhO={tinhO} damMoDau={cap === 3} />{m.con.map((c, i) => <Muc key={i} m={c} bo={bo} tinhO={tinhO} cap={4} />)}</section>;
}

/* ---------- chip căn cứ ---------- */
function Chips({ ds, nho }: { ds: Chip[]; nho?: boolean }) {
  const { onSang } = useNC();
  if (!ds.length) return null;
  return (
    <span className={`bt-chips${nho ? " nho" : ""}`}>
      {ds.map((c, i) => {
        const co = c.o.length > 0 || !!c.qh;
        return co ? (
          <button key={i} type="button" className={`bt-chip-c k-${c.loai}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") onSang(c.o, c.qh || null, false); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") onSang(null, null, false); }} onFocus={() => onSang(c.o, c.qh || null, false)} onBlur={() => onSang(null, null, false)}
            onClick={() => onSang(c.o, c.qh || null, true)} title={L.lamSang}>{c.nhan}</button>
        ) : <span key={i} className={`bt-chip-c k-${c.loai} tat`} title={L.khongTrenBan}>{c.nhan}</span>;
      })}
    </span>
  );
}
/** Vùng rê để làm sáng một nhóm chữ (đoạn, sợi chỉ, ô căn cứ). Chỉ hoạt động ở tab căn cứ. */
function Vung({ o, qh, className, children, as = "div", id }: { o: string[]; qh?: string | null; className?: string; children: React.ReactNode; as?: "div" | "li" | "article" | "p"; id?: string }) {
  const { che, onSang } = useNC();
  const T = as;
  if (che !== "cancu" || (!o.length && !qh)) return <T className={className} id={id}>{children}</T>;
  return (
    <T className={`${className || ""} bt-vung`} id={id} onPointerEnter={(e: React.PointerEvent) => { if (e.pointerType === "mouse") onSang(o, qh || null, false); }}
      onPointerLeave={(e: React.PointerEvent) => { if (e.pointerType === "mouse") onSang(null, null, false); }}>{children}</T>
  );
}
const hop = (ds: Chip[]) => [...new Set(ds.flatMap((c) => c.o))];

/* ---------- thẻ chữ hoặc đường đang chọn ---------- */
export function TheChon({ chon, onDong }: { chon: Chon; onDong: () => void }) {
  const { p, qh, pl, onChuong, onChon } = useNC();
  const coChe = pl?.coChe || [];
  const tenCh = (so: number | null) => CHUONG_TAB.find((x) => x[2] === so);
  if (chon.kieu === "o") {
    const [tru, vi, k] = chon.o.split("-") as [typeof TRU[number], string, string?];
    const x = p.tu_tru[TRU.indexOf(tru)];
    const tang = vi === "tang" ? x.tang_can[+(k || 0)] : null;
    const chu = tang ? tang.can : vi === "can" ? x.can : x.chi;
    const tt = tang ? tang.thap_than : vi === "can" ? (tru === "ngay" ? "Nhật chủ" : x.thap_than_can) : "";
    const cc = coChe.filter((c) => chuTrong(p, c.kyThuat).includes(chon.o));
    const ds = qh.filter((q) => q.chan.some((c) => maO(c.tru, c.vi) === chon.o));
    const doc = tenCh(cc[0]?.chuongChu ?? null);
    const ncInfo = vi === "can" && tru === "ngay" ? MO_TA_NHAT_CHU[chu] : null;
    const thapThanDesc = tt && MO_TA_THAP_THAN[tt] ? MO_TA_THAP_THAN[tt] : null;
    const chiInfo = vi === "chi" ? MO_TA_CHI[chu] : null;
    const tsTen = vi === "chi" ? x.truong_sinh_nhat_chu.he_duong_thuan_am_nghich : "";
    const tsDesc = tsTen && MO_TA_TRUONG_SINH[tsTen] ? MO_TA_TRUONG_SINH[tsTen] : null;
    return (
      <aside className="bt-chon" aria-live="polite" tabIndex={-1} data-h={MA_HANH[hanhCua(chu)]}>
        <div className="bt-chon-h">
          <span className="bt-chon-o" lang="zh" aria-hidden="true">{hanChu(chu)}</span>
          <p><b>{L.chuChon(!!tang, chu, TEN_TRU[tru])}</b> · {hanhCua(chu)}{tt ? ` · ${tt}` : ""}{tang ? L.viTriTrong(tang.vi_tri, x.chi) : ""}</p>
          <button type="button" className="bt-x" aria-label={L.boChon} onClick={onDong}>×</button>
        </div>
        <div className="bt-chon-td">
          {ncInfo ? <p><b>Nhật chủ {chu}:</b> {ncInfo.hinhAnh}. {ncInfo.netChinh} {ncInfo.diemCanLuuY}</p> : null}
          {!ncInfo && thapThanDesc ? <p><b>{tt}:</b> {thapThanDesc}</p> : null}
          {chiInfo ? <p><b>Địa chi {chu}:</b> {chiInfo.mua}. {chiInfo.netKhi}</p> : null}
          {tsDesc ? <p><b>Vòng khí {tsTen}:</b> {tsDesc}</p> : null}
          <p className="bt-chon-cv"><b>Cung vị trụ {TEN_TRU[tru]}:</b> {giaiNghiaCungVi(tru)}</p>
        </div>
        {cc.length ? <><p className="bt-chon-l">{L.coCheCoChu}</p><ul className="bt-chon-ds">{cc.map((c) => <li key={c.ma}><b>{c.ma}</b> {c.doiThuong}</li>)}</ul></> : pl ? <p className="bt-chon-l">{L.chuaCoChe}</p> : null}
        {ds.length ? <p className="bt-chon-q">{ds.map((q) => <button key={q.id} type="button" onClick={() => onChon({ kieu: "qh", id: q.id })}>{q.nhan}</button>)}</p> : null}
        {doc ? <button type="button" className="bt-doc" onClick={() => onChuong(doc[0])}>{L.docChuong(doc[1])}</button> : null}
      </aside>
    );
  }
  const q = qh.find((y) => y.id === chon.id); if (!q) return null;
  const cc = coChe.filter((c) => khopQH(c.kyThuat, q));
  const ks = (pl?.chuong || []).flatMap((c) => c.k).filter((k) => chipCanCu(k.canCu, p, qh, coChe).some((c) => c.qh === q.id) || cc.some((c) => k.canCu.includes(c.ma)));
  const doc = tenCh(cc[0]?.chuongChu ?? ks[0]?.chuong ?? null);
  return (
    <aside className="bt-chon" aria-live="polite" tabIndex={-1}>
      <div className="bt-chon-h">
        <p><b>{q.nhan}</b> · trụ {[...new Set(q.chan.map((c) => TEN_TRU[c.tru]))].join(", ")}</p>
        <button type="button" className="bt-x" aria-label={L.boChon} onClick={onDong}>×</button>
      </div>
      <p className="bt-chon-g">{q.goc.join(" · ")}</p>
      <p className="bt-chon-td-qh">{MO_TA_QUAN_HE[q.loai]}</p>
      {cc.length ? <><p className="bt-chon-l">{L.coCheQuanHe}</p><ul className="bt-chon-ds">{cc.map((c) => <li key={c.ma}><b>{c.ma}</b> {c.doiThuong}</li>)}</ul></> : null}
      {ks.length ? <><p className="bt-chon-l">{L.ketLuanQuanHe}</p><ul className="bt-chon-ds">{ks.slice(0, 6).map((k) => <li key={k.ma}><b>{k.ma}</b> {k.loi}</li>)}</ul></> : null}
      {!cc.length && !ks.length && pl ? <p className="bt-chon-l">{L.chuaDungQuanHe}</p> : null}
      {doc ? <button type="button" className="bt-doc" onClick={() => onChuong(doc[0])}>{L.docChuong(doc[1])}</button> : null}
    </aside>
  );
}

/* ---------- ô căn cứ của một kết luận ---------- */
function OCanCu({ k }: { k: KetLuan }) {
  const { p, qh, pl } = useNC();
  const chips = chipCanCu(k.canCu, p, qh, pl?.coChe || []);
  const cRef = chips.filter((c) => c.loai === "co-che").map((c) => pl?.coChe.find((x) => x.ma === c.nhan.match(/^C\d+/)?.[0])).filter(Boolean);
  const ly = k.ly || (cRef.length ? cRef.map((c) => `${c!.ma}: ${c!.kyThuat}`).join(" ") : L.canCuLy(k.canCu));
  return (
    <Vung as="li" className="bt-k" o={hop(chips)} qh={chips.find((c) => c.qh)?.qh} id={`k-${k.ma}`}>
      <p className="bt-k-h"><b>{k.ma}</b><span>{k.muc}</span>{k.doChac ? <em>{doChacHienThi(k.doChac)}</em> : null}</p>
      <p className="bt-k-loi">{k.loi}</p>
      <p className="bt-k-ly">{ly}</p>
      <Chips ds={chips} nho />
    </Vung>
  );
}

/* ---------- Tổng quan ---------- */
function TongQuan({ bai, nguon, onChayAi, nhanNutAi, dangBatAi, loiBatAi, anNetRieng }: { bai: BaiLuan; nguon?: string; onChayAi?: () => void; nhanNutAi?: string; dangBatAi?: boolean; loiBatAi?: string | null; anNetRieng?: boolean }) {
  const { p, may, qh, pl, che, onChuong } = useNC();
  const tom = bai.mo.find((m) => /^Tóm tắt/i.test(m.ten));
  const doan = (tom?.khoi || []).filter((k): k is Extract<Khoi, { kieu: "doan" }> => k.kieu === "doan").map((k) => k.text);
  const dau = doan[0] || "";
  const cau = pl?.dinhGiong || dau.match(/^(.+?[.!?])(\s|$)/)?.[1] || dau;
  const conLai = pl?.dinhGiong ? doan : [dau.slice(cau.length).trim(), ...doan.slice(1)].filter(Boolean);
  const khoa = bai.mo.find((m) => /Dữ kiện/i.test(m.ten));
  const khac = bai.mo.filter((m) => m !== tom && m !== khoa);
  const nc = p.nhat_chu, nen = pl?.nen;
  const dv = p.dai_van[dvHienTai(p, p.luu_nien[0]?.nam ?? 0)];
  const coChe = pl?.coChe || [];
  return (
    <>
      <header className="bt-dau" data-h={MA_HANH[nc.hanh]}>
        <span className="bt-dau-han" lang="zh" aria-hidden="true">{hanChu(nc.can)}</span>
        <p className="bt-dau-c">
          <span>{L.nhatChu} <b>{nc.can} {nc.hanh}</b></span>
          {pl?.nc?.["thân"] || may.cach_may?.than ? <span>{pl?.nc?.["thân"] || may.cach_may.than}</span> : null}
          {may.cach_may?.cach ? <span>{L.cach} <b>{may.cach_may.cach}</b>{nen?.["cách"] && !laMaBang(nen["cách"]) && nen["cách"] !== may.cach_may.cach ? ` (${nen["cách"]})` : ""}</span> : null}
          {nen?.["dụng"] ? <span>{L.dung} <b>{nen["dụng"]}</b></span> : null}
          {nen?.["hỉ"] ? <span>{L.hi} <b>{nen["hỉ"]}</b></span> : null}
          {nen?.["kỵ"] ? <span>{L.ky} <b>{nen["kỵ"]}</b></span> : null}
          {dv ? <span>{L.daiVan} <b>{dv.can_chi}</b> {namDV(dv).join("–")}</span> : null}
        </p>
        {cau ? <h2 className="ttl">{cau}</h2> : null}
      </header>
      {nguon === "nen" ? (
        <div className="bt-nen-hang">
          <p className="bt-nen-ghi">{L.ghiChuNen}</p>
          {onChayAi ? <button type="button" className="bt-chay-ai" disabled={dangBatAi} onClick={onChayAi}>{dangBatAi ? BT_C.dangKichHoatAi : (nhanNutAi || BT_C.chayAi)}</button> : null}
          {loiBatAi ? <p className="bt-loi-c" role="alert">{loiBatAi}</p> : null}
        </div>
      ) : null}
      <div className="bt-vb">{conLai.map((s, i) => <p key={i} className="sum"><Inl s={bocDamCauDau(s)} /></p>)}</div>
      {khac.map((m, i) => <div key={i} className="bt-vb"><Muc m={m} /></div>)}

      {!anNetRieng && pl?.chanDung.length ? (
        <section className="bt-blk">
          <h3>{L.netRieng}</h3>
          <div className="bt-net-r">
            {pl.chanDung.map((c) => {
              const chips = chipCanCu(c.tu.replace(/,\s*/g, "; "), p, qh, coChe);
              return (
                <Vung as="article" key={c.ma} className="bt-the" o={hop(chips)}>
                  <p className="bt-the-n">{c.net}</p>
                  {c.khongPhai ? <p className="bt-the-k"><b>{L.khongPhai}</b> {c.khongPhai}</p> : null}
                  {che === "cancu" ? <p className="bt-the-cc"><span>{c.ma} · {L.tu}</span><Chips ds={chips} nho /></p> : null}
                </Vung>
              );
            })}
          </div>
        </section>
      ) : null}

      {coChe.length ? (
        <section className="bt-blk">
          <h3>{L.soiChi}</h3>
          <ol className="bt-soi">
            {coChe.map((c) => {
              const o = chuTrong(p, c.kyThuat), q = qhTrong(c.kyThuat, qh);
              const t = CHUONG_TAB.find((x) => x[2] === c.chuongChu);
              return (
                <Vung as="li" key={c.ma} o={[...new Set([...o, ...q.flatMap((x) => x.chan.map((y) => maO(y.tru, y.vi)))])]} qh={q[0]?.id} className="bt-soi-i">
                  <p className="bt-soi-d">{c.doiThuong}</p>
                  {che === "cancu" ? <p className="bt-soi-k"><b>{c.ma}</b> {c.kyThuat}</p> : null}
                  {che === "cancu" && (o.length || q.length) ? <Chips nho ds={[...q.map((x): Chip => ({ nhan: x.nhan, o: x.chan.map((y) => maO(y.tru, y.vi)), qh: x.id, loai: "quan-he" })), ...(o.length ? [{ nhan: L.chuTrong(c.ma), o, loai: "chu" } as Chip] : [])]} /> : null}
                  {t ? <button type="button" className="bt-doc" onClick={() => onChuong(t[0])}>{L.docChuong(t[1])}</button> : null}
                </Vung>
              );
            })}
          </ol>
        </section>
      ) : null}

      {che === "cancu" ? <BoMay /> : null}

      {khoa ? <section className="bt-blk"><h3>{khoa.ten}</h3><Khois ds={khoa.khoi} /></section> : null}
    </>
  );
}

/** "Cấu trúc lá số" (chỉ ở tab căn cứ). R12.4 đọc trực tiếp khối ## Cấu trúc lá số (tương thích ngược ## Bộ máy lá số, BM_NEN, BM_CAN, BM_CHI); R12.0 dựng dự phòng từ NỀN, NC và các dòng C. */
function BoMay() {
  const { p, may, qh, pl } = useNC();
  const nc = pl?.nc || {}, nen = pl?.nen || {}, bm = pl?.boMay;
  const coChe = pl?.coChe || [];
  const chips = (s?: string) => (s ? chipCanCu(s, p, qh, coChe) : []);
  const khoi = (tang: "can" | "chi") => qh.filter((q) => q.tang === tang).map((q) => ({ q, cc: coChe.filter((c) => khopQH(c.kyThuat, q)) }));
  const dong = (ds: [string, string | undefined][]) => ds.filter(([, v]) => v).map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>);
  const cachHien = nen["cách"] && laMaBang(nen["cách"]) ? (may.cach_may?.cach || "") : nen["cách"];
  const soMayHien = nen["so máy"] ? nen["so máy"].replace(/\b[A-ZĐ]{2,4}-\d+[a-z]?\b/g, may.cach_may?.cach || "cách này") : undefined;
  const nenChips = bm?.nen?.canCu ? chips(bm.nen.canCu) : [{ nhan: L.nhatChu, o: [maO("ngay", "can")], loai: "nen" } as Chip];
  return (
    <section className="bt-blk bt-bomay">
      <h3>{L.boMay}</h3>
      <p className="bt-ghi">{L.boMayGhi}</p>
      <div className="bt-bm">
        <Vung as="article" className="bt-the" o={hop(nenChips)}>
          <h4>{L.nen}</h4>
          {bm?.nen?.loi ? <p>{bm.nen.loi}</p> : null}
          {dong([[L.nenDong.nhatChu, nc["nhật chủ"]], [L.nenDong.than, nc["thân"]], [L.nenDong.dongKhi, nc["hướng sinh hóa"] || nc["dòng khí"]], [L.nenDong.dauRa, nc["biểu hiện"] || nc["đầu ra"]], [L.nenDong.vuong, nc["điểm vướng"] || nc["vướng"]], [L.nenDong.dieuHau, nc["điều hậu"]], [L.nenDong.cach, cachHien ? L.layTheo(cachHien, nen["lấy theo"] || "?") : undefined], [L.nenDong.soMay, soMayHien]])}
          <Chips nho ds={nenChips} />
        </Vung>
        {(["can", "chi"] as const).map((t) => {
          const muc = t === "can" ? bm?.can : bm?.chi;
          const dsQ = khoi(t);
          const dsC = muc?.canCu ? chips(muc.canCu) : [];
          return (
            <article key={t} className="bt-the">
              <h4>{t === "can" ? L.nutThat : L.trucDiaChi}</h4>
              {muc?.loi ? <p>{muc.loi}</p> : null}
              {dsC.length ? <Chips nho ds={dsC} /> : null}
              {dsQ.length ? dsQ.map(({ q, cc }) => (
                <Vung key={q.id} className="bt-bm-q" o={q.chan.map((c) => maO(c.tru, c.vi))} qh={q.id}>
                  <Chips nho ds={[{ nhan: q.nhan, o: q.chan.map((c) => maO(c.tru, c.vi)), qh: q.id, loai: "quan-he" }]} />
                  {cc.map((c) => <p key={c.ma}><b>{c.ma}</b> {c.kyThuat}</p>)}
                </Vung>
              )) : !muc?.loi ? <p className="bt-ghi">{L.khongQuanHe(t === "can")}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- thân chương 1–9 ---------- */
const TRUONG_D3 = L.d3.truong;
function Chuong({ c }: { c: ChuongBai }) {
  const { pl, che, p, qh, ma } = useNC();
  const cp = pl?.chuong.find((x) => x.so === c.so);
  const bo = c.so === 7 ? (s: string) => s.trim() === KHUYEN_CAO_7 : undefined;
  const chips = (s: string) => chipCanCu(s, p, qh, pl?.coChe || []);
  const tinhO = (maK?: string[]) => {
    if (che !== "cancu" || !maK?.length || !cp) return null;
    const ks = maK.map((m) => cp.k.find((x) => x.ma === m)).filter((x): x is KetLuan => !!x);
    if (!ks.length) return null;
    const cs = ks.flatMap((k) => chips(k.canCu));
    return { o: hop(cs), qh: cs.find((x) => x.qh)?.qh };
  };
  return (
    <div className={`bt-ch${che === "cancu" && cp?.k.length ? " co-le" : ""}`}>
      <div className="bt-vb">
        <h2 className="bt-ch-t">{c.ten}</h2>
        <Khois ds={c.khoi} bo={bo} tinhO={tinhO} />
        {c.muc.map((m, i) => <Muc key={i} m={m} bo={bo} tinhO={tinhO} />)}
        {c.so === 3 && cp?.d3 ? (
          <div className="bt-d3">
            <article className="bt-the"><h4>{L.d3.hop}</h4>{TRUONG_D3.map(([k, t]) => (cp.d3![k] ? <p key={k}><b>{t}:</b> {cp.d3![k]}</p> : null))}</article>
            <article className="bt-the"><h4>{L.d3.kho}</h4><p>{cp.d3["môi trường khó"] || L.d3.chuaGhi}</p></article>
            {che === "cancu" && cp.d3["trục"] ? <p className="bt-ghi bt-d3-t">{L.d3.truc(cp.d3["trục"])}</p> : null}
          </div>
        ) : null}
        {c.so === 5 && cp?.t5 ? <TheT5 t5={cp.t5} ma={ma} chips={chips(cp.t5["căn cứ"] || "")} /> : null}
        {c.so === 7 ? (
          <div className="bt-h7">
            {che === "cancu" && cp?.h7 ? <p className="bt-ghi">{L.h7(cp.h7["hướng chính"], cp.h7["hệ"], cp.h7["thiên lệch"])}</p> : null}
            <p className="bt-mt">{KHUYEN_CAO_7}</p>
          </div>
        ) : null}
        {cp?.khongDu.map((s, i) => <p key={i} className="bt-kd">{L.khongTraLoi(s.replace(/\.$/, ""))}</p>)}
      </div>
      {che === "cancu" && cp?.k.length ? (
        <aside className="bt-le" aria-label={L.canCuChuong(c.so)}>
          <p className="bt-le-h">{L.canCuCuaChuong} <small>{L.canCuGhi}</small></p>
          <ol className="bt-ks">{cp.k.map((k) => <OCanCu key={k.ma} k={k} />)}</ol>
        </aside>
      ) : null}
    </div>
  );
}

/** Thẻ khoảng năm tình cảm (T5) kèm ô "Kể một mốc thật": mốc lưu trong trình duyệt, để lần luận sau dùng. */
const LOAI_MOC = L.t5.loaiMoc;
type Moc = { loai: string; nam: number };
const docMoc = (ma: string): Moc[] => { try { return JSON.parse(localStorage.getItem(`hh-moc:${ma}`) || "[]"); } catch { return []; } };
function TheT5({ t5, ma, chips }: { t5: Record<string, string>; ma: string; chips: Chip[] }) {
  const { che } = useNC();
  const [moc, setMoc] = useState<Moc[]>(() => docMoc(ma));
  const [loai, setLoai] = useState(LOAI_MOC[0]);
  const [nam, setNam] = useState("");
  const [loi, setLoi] = useState("");
  const luu = (ds: Moc[]) => { setMoc(ds); try { localStorage.setItem(`hh-moc:${ma}`, JSON.stringify(ds)); } catch { /* trình duyệt chặn lưu: vẫn giữ trong phiên */ } };
  return (
    <section className="bt-t5c">
      <article className="bt-the">
        <h4>{L.t5.tieuDe}</h4>
        <p className="bt-t5-n">{t5["khoảng năm"]}</p>
        {che === "cancu" ? <><p className="bt-ghi">{t5["chữ người yêu"] ? L.t5.chuNguoiYeu(t5["chữ người yêu"]) : ""}{t5["vận"] ? L.t5.van(t5["vận"]) : ""}</p><Chips nho ds={chips} /></> : null}
      </article>
      <form className="bt-the bt-moc" onSubmit={(e) => {
        e.preventDefault(); const n = +nam;
        if (!/^\d{4}$/.test(nam) || n < 1900 || n > 2100) { setLoi(L.t5.loiNam); return; }
        setLoi(""); luu([...moc, { loai, nam: n }].sort((a, b) => a.nam - b.nam)); setNam("");
      }}>
        <h4>{L.t5.keMoc}</h4>
        <p className="bt-ghi">{L.t5.keMocGhi}</p>
        <div className="bt-moc-r">
          <label><span>{L.t5.loai}</span><select value={loai} onChange={(e) => setLoai(e.target.value)}>{LOAI_MOC.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label><span>{L.t5.nam}</span><input type="text" inputMode="numeric" maxLength={4} value={nam} onChange={(e) => setNam(e.target.value.replace(/\D/g, ""))} aria-describedby={loi ? "moc-loi" : undefined} aria-invalid={!!loi} /></label>
          <button type="submit">{L.t5.luu}</button>
        </div>
        {loi ? <p className="bt-loi-c" id="moc-loi" role="alert">{loi}</p> : null}
        {moc.length ? <ul className="bt-moc-ds">{moc.map((m, i) => <li key={i}><span>{m.loai}, {m.nam}</span><button type="button" onClick={() => luu(moc.filter((_, j) => j !== i))} aria-label={L.t5.xoaMoc(m.loai, m.nam)}>{L.t5.xoa}</button></li>)}</ul> : null}
      </form>
    </section>
  );
}

/* ---------- Vận trình ---------- */
function VanTrinh({ bai, van, thuocVan }: { bai: BaiLuan; van: ChonVan; thuocVan?: ReactNode }) {
  const { p, pl, che } = useNC();
  const c10 = bai.chuong.find((c) => c.so === 10);
  const bang = c10?.muc.find((m) => /Bảng/i.test(m.ten))?.khoi.find((k): k is Extract<Khoi, { kieu: "bang" }> => k.kieu === "bang");
  const yChinh = (cc: string) => {
    if (!bang) return "";
    const cotDv = Math.max(0, bang.dau.findIndex((h) => /Đại vận/i.test(h)));
    const row = bang.hang.find((r) => r[cotDv] === cc);
    if (!row) return "";
    const idxY = bang.dau.findIndex((h) => /Ý chính/i.test(h));
    if (idxY >= 0) return row[idxY] || "";
    const idxThuan = bang.dau.findIndex((h) => /Mặt thuận/i.test(h));
    const idxKho = bang.dau.findIndex((h) => /Thách thức/i.test(h));
    return [idxThuan >= 0 ? row[idxThuan] : "", idxKho >= 0 ? row[idxKho] : ""].filter(Boolean).join(" · ");
  };
  const nam = c10?.muc.find((m) => /từng năm/i.test(m.ten));
  const khac = (c10?.muc || []).filter((m) => !/Bảng/i.test(m.ten) && !/từng năm/i.test(m.ten));
  const ht = dvHienTai(p, p.luu_nien[0]?.nam ?? 0);
  const dsNam = [...new Set([...p.luu_nien.map((x) => x.nam), ...(pl?.nam.map((x) => x.nam) || [])])].sort();
  return (
    <div className="bt-van">
      <div className="bt-vb"><h2 className="bt-ch-t">{c10?.ten || L.van.tieuDe}</h2>{thuocVan}{c10 ? <Khois ds={c10.khoi} /> : null}</div>
      <section className="bt-blk">
        <h3>{L.van.cacDaiVan}</h3>
        {che === "cancu" && pl?.dv ? <p className="bt-ghi">{pl.dv}</p> : null}
        <div className="bt-bang-w">
          <table className="bt-bang bt-dv">
            <thead><tr><th scope="col">{L.van.cot.daiVan}</th><th scope="col">{L.van.cot.tuoi}</th><th scope="col">{L.van.cot.thoiGian}</th><th scope="col">{L.van.cot.yChinh}</th>{che === "cancu" ? <th scope="col">{L.van.cot.quanHe}</th> : null}</tr></thead>
            <tbody>
              {p.dai_van.map((d, i) => (
                <tr key={i} id={`dv-${i}`} className={`${i === ht ? "now" : ""}${van.dv === i ? " chon" : ""}`}>
                  <th scope="row" data-l={L.van.cot.daiVan}>{d.can_chi}{i === ht ? <small>{L.van.dangDi}</small> : null}</th>
                  <td data-l={L.van.cot.tuoi}>{d.tuoi.replace("-", "–")}</td><td data-l={L.van.cot.thoiGian} className="so">{d.tu}–{d.den}</td><td data-l={L.van.cot.yChinh}>{yChinh(d.can_chi)}</td>
                  {che === "cancu" ? <td data-l={L.van.cot.quanHeNgan} className="bt-qh-v">{d.quan_he_voi_nguyen_cuc.join("; ") || L.van.khongCo}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="bt-blk">
        <h3>{L.van.tungNam}</h3>
        <div className="bt-nam-ds">
          {dsNam.map((y) => {
            const ln = p.luu_nien.find((x) => x.nam === y), n = pl?.nam.find((x) => x.nam === y);
            const doan = nam?.con.find((m) => m.ten.startsWith(`Năm ${y}`));
            return (
              <article key={y} className={`bt-nam${van.nam === y ? " chon" : ""}`} id={`nam-${y}`}>
                <h4>Năm {y}{ln ? <> · {ln.can_chi} · {ln.tuoi_duong_lich} tuổi</> : null}</h4>
                <div className="bt-vb">{doan ? <Khois ds={doan.khoi} /> : n ? <p>{n.chuDe}</p> : null}</div>
                {che === "cancu" && ln ? <p className="bt-ghi bt-tt-cc">{L.van.tuongTac}{ln.theo_dai_van.map((t) => `${t.dai_van}: ${t.quan_he.join("; ")}`).join(" · ")}{n && doan ? L.van.chuDePhieu(n.chuDe) : ""}</p> : null}
                {n?.cuaSo.length ? (
                  <ul className="bt-cs">
                    {n.cuaSo.map((c, i) => {
                      const t = thangCuaCuaSo(p, y, c);
                      return (
                        <li key={i} id={t ? `cs-${y}-${t.thang}` : undefined} className={t && van.nam === y && van.thang === t.thang ? "chon" : undefined}>
                          <span className="so">{c.tu} – {c.den}</span><span>{c.y}</span>
                          {che === "cancu" && t ? <small className="bt-ghi">{L.van.thang(t.tiet, t.can_chi, ngayGon(t.tu), ngayGon(t.den))}{t.quan_he.join("; ")}</small> : null}
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                {n?.viecNenLam ? <p className="bt-nen-l"><b>{L.van.nenLam}</b> {n.viecNenLam}</p> : null}
              </article>
            );
          })}
        </div>
      </section>
      {khac.map((m, i) => <div key={i} className="bt-vb"><Muc m={m} /></div>)}
    </div>
  );
}

/* ---------- trạng thái ---------- */
export function DangLuan({ td, mo, onMo, onDocNen, onDung }: { td: TienDo; mo: number | null; onMo: (so: number) => void; onDocNen?: () => void; onDung?: () => void }) {
  return (
    <section className="bt-dang" aria-live="polite">
      <h2>{L.dang.tieuDe}</h2>
      <p>{L.dang.moTa}</p>
      {onDocNen || onDung ? (
        <div className="bt-dang-act">
          {onDocNen ? <button type="button" className="bt-dang-nen" onClick={onDocNen}>{L.dang.docBaiNen}</button> : null}
          {onDung ? <button type="button" className="bt-dang-dung" onClick={onDung}>{L.dang.dungAi}</button> : null}
        </div>
      ) : null}
      <div className="bt-dang-t" role="progressbar" aria-valuemin={0} aria-valuemax={td.tong} aria-valuenow={td.xong} aria-label={L.dang.tienDo}><i style={{ width: `${(td.xong / td.tong) * 100}%` }} /></div>
      <p className="bt-dang-n">{L.dang.daXong(td.xong, td.tong)}</p>
      <ol className="bt-dang-ds">
        {td.chuong.map((c) => (
          <li key={c.so} data-tt={c.trang_thai}>
            {c.trang_thai === "xong" ? <button type="button" aria-pressed={mo === c.so} onClick={() => onMo(c.so)}><span>{L.dang.chuong(c.so, c.ten)}</span><em>{L.dang.moDoc}</em></button>
              : <div><span>{L.dang.chuong(c.so, c.ten)}</span><em>{c.trang_thai === "dang" ? L.dang.dangViet : L.dang.cho}</em></div>}
          </li>
        ))}
      </ol>
    </section>
  );
}
export function LoiLuan({ loi, onThuLai }: { loi: string; onThuLai: () => void }) {
  return (
    <section className="bt-loi" role="alert">
      <h2>{L.loi.tieuDe}</h2>
      <p>{loi} {L.loi.laSoVanDung}</p>
      <button type="button" className="bt-thu" onClick={onThuLai}>{L.loi.thuLai}</button>
    </section>
  );
}

/* ---------- khung ---------- */
export type KhungProps = NC & { chuong: string; bai: BaiLuan; van: ChonVan; chon: Chon | null; nguon?: string; onChayAi?: () => void; nhanNutAi?: string; dangBatAi?: boolean; loiBatAi?: string | null; onBoChon: () => void; thuocVan?: ReactNode; anNetRieng?: boolean };
export default function KhungLuan(props: KhungProps) {
  const { chuong, bai, van, nguon, onChayAi, nhanNutAi, dangBatAi, loiBatAi, thuocVan, anNetRieng } = props;
  const c = CHUONG_TAB.find((x) => x[0] === chuong);
  const cb = c && c[2] && c[2] <= 9 ? bai.chuong.find((x) => x.so === c[2]) : null;
  return (
    <Ctx.Provider value={props}>
      <div className="bt-noi" data-mode={props.che}>
        {chuong === "tong" ? <TongQuan bai={bai} nguon={nguon} onChayAi={onChayAi} nhanNutAi={nhanNutAi} dangBatAi={dangBatAi} loiBatAi={loiBatAi} anNetRieng={anNetRieng} /> : chuong === "van" ? <VanTrinh bai={bai} van={van} thuocVan={thuocVan} /> : cb ? <Chuong c={cb} /> : <p className="bt-kd">{L.chuaCoChuong}</p>}
      </div>
    </Ctx.Provider>
  );
}
export { Ctx as NguCanhLuan };
export type { NC as NguCanh };
