"use client";
/* Nội dung khung luận Bát tự (YEU_CAU_VIEC2.md mục 9, 10).
   - Đọc bài: đúng văn R12.2. Xem căn cứ: giữ nguyên văn, thêm lớp lý pháp kiểu R10.3 bên cạnh, không chen vào câu.
   - Phiếu R12.2 chưa nối đoạn → kết luận (K) và chưa có trường "ly:", nên ô căn cứ nằm cuối chương (hoặc ở lề phải khi khung đủ rộng),
     lý giải dùng trường "căn cứ" và lời kỹ thuật của cơ chế được trỏ tới.
   - Bài → lá số chỉ ở tab căn cứ: rê hoặc chạm chip, ô căn cứ, sợi chỉ thì chữ căn cứ sáng lên. */
import { createContext, useContext, useState } from "react";
import type { BaiLuan, ChuongBai, Khoi, KetLuan, MucBai, PhieuLuan } from "@/lib/bat-tu/doi";
import { CHUONG_TAB } from "@/lib/bat-tu/doi";
import { chipCanCu, chuTrong, khopQH, qhTrong, type Chip } from "@/lib/bat-tu/can-cu";
import { MA_HANH, TEN_TRU, TRU, hanhCua, hanChu, maO, type Phieu, type PhieuMay, type QuanHe } from "@/lib/bat-tu/phieu";
import { dvHienTai, namDV, ngayGon, thangCuaCuaSo } from "@/lib/bat-tu/van";
import type { Chon } from "./BanTuTru";
import type { ChonVan } from "./ThuocVan";

export type TrangThaiBai =
  | { trang_thai: "tai" }
  | { trang_thai: "xong"; phieu_luan: PhieuLuan; bai: BaiLuan; nguon?: string }
  | { trang_thai: "dang"; tien_do: TienDo; phieu_luan?: PhieuLuan; bai?: BaiLuan }
  | { trang_thai: "chua" }
  | { trang_thai: "loi"; loi: string };
export type TienDo = { xong: number; tong: number; chuong: { so: number; ten: string; trang_thai: "xong" | "dang" | "cho" }[]; cap_nhat?: string };
export type Che = "doc" | "cancu";
/** Câu miễn trừ cuối chương Sức khỏe, đúng nguyên văn skill (engine/bat_tu/domains/06_SUC_KHOE.md, scripts/kiem_bai.py). */
export const KHUYEN_CAO_7 = "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ.";

type NC = {
  p: Phieu; may: PhieuMay; qh: QuanHe[]; pl: PhieuLuan | null; che: Che; ma: string; hep: boolean;
  /** rê (ghim = false) hoặc chạm, bấm (ghim = true) vào căn cứ: làm sáng chữ trên bàn */
  onSang: (o: string[] | null, qh: string | null, ghim: boolean) => void;
  onChuong: (k: string, cuon?: string) => void;
  onChon: (c: Chon | null) => void;
};
const Ctx = createContext<NC | null>(null);
const useNC = () => useContext(Ctx)!;

/* ---------- chữ ---------- */
function Inl({ s }: { s: string }) {
  const phan = s.split(/(\*\*[^*]+\*\*)/g);
  return <>{phan.map((x, i) => (/^\*\*[^*]+\*\*$/.test(x) ? <strong key={i}>{x.slice(2, -2)}</strong> : x))}</>;
}
function Khois({ ds, bo }: { ds: Khoi[]; bo?: (s: string) => boolean }) {
  return (
    <>
      {ds.map((k, i) => {
        if (k.kieu === "doan") return bo?.(k.text) ? null : <p key={i}><Inl s={k.text} /></p>;
        if (k.kieu === "ds") { const L = k.so ? "ol" : "ul"; return <L key={i} className="bt-ds">{k.muc.map((m, j) => <li key={j}><Inl s={m} /></li>)}</L>; }
        return (
          <div key={i} className="bt-bang-w"><table className="bt-bang"><thead><tr>{k.dau.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
            <tbody>{k.hang.map((r, j) => <tr key={j}>{r.map((c, l) => <td key={l}><Inl s={c} /></td>)}</tr>)}</tbody></table></div>
        );
      })}
    </>
  );
}
function Muc({ m, bo, cap = 3 }: { m: MucBai; bo?: (s: string) => boolean; cap?: 3 | 4 }) {
  const H = cap === 3 ? "h3" : "h4";
  return <section className="bt-muc"><H>{m.ten}</H><Khois ds={m.khoi} bo={bo} />{m.con.map((c, i) => <Muc key={i} m={c} bo={bo} cap={4} />)}</section>;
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
            onClick={() => onSang(c.o, c.qh || null, true)} title="Làm sáng các chữ căn cứ trên lá số">{c.nhan}</button>
        ) : <span key={i} className={`bt-chip-c k-${c.loai} tat`} title="Căn cứ này không nằm trên bàn tứ trụ">{c.nhan}</span>;
      })}
    </span>
  );
}
/** Vùng rê để làm sáng một nhóm chữ (đoạn, sợi chỉ, ô căn cứ). Chỉ hoạt động ở tab căn cứ. */
function Vung({ o, qh, className, children, as = "div", id }: { o: string[]; qh?: string | null; className?: string; children: React.ReactNode; as?: "div" | "li" | "article"; id?: string }) {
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
    return (
      <aside className="bt-chon" aria-live="polite" tabIndex={-1} data-h={MA_HANH[hanhCua(chu)]}>
        <div className="bt-chon-h">
          <span className="bt-chon-o" lang="zh" aria-hidden="true">{hanChu(chu)}</span>
          <p><b>{tang ? `Tàng can ${chu}` : `Chữ ${chu}`} ở trụ {TEN_TRU[tru]}</b> · {hanhCua(chu)}{tt ? ` · ${tt}` : ""}{tang ? ` · ${tang.vi_tri} trong ${x.chi}` : ""}</p>
          <button type="button" className="bt-x" aria-label="Bỏ chọn (Esc)" onClick={onDong}>×</button>
        </div>
        {cc.length ? <><p className="bt-chon-l">Cơ chế có chữ này</p><ul className="bt-chon-ds">{cc.map((c) => <li key={c.ma}><b>{c.ma}</b> {c.doiThuong}</li>)}</ul></> : pl ? <p className="bt-chon-l">Chưa cơ chế nào của bài nhắc riêng chữ này.</p> : null}
        {ds.length ? <p className="bt-chon-q">{ds.map((q) => <button key={q.id} type="button" onClick={() => onChon({ kieu: "qh", id: q.id })}>{q.nhan}</button>)}</p> : null}
        {doc ? <button type="button" className="bt-doc" onClick={() => onChuong(doc[0])}>Đọc ở chương {doc[1]} →</button> : null}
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
        <button type="button" className="bt-x" aria-label="Bỏ chọn (Esc)" onClick={onDong}>×</button>
      </div>
      <p className="bt-chon-g">{q.goc.join(" · ")}</p>
      {cc.length ? <><p className="bt-chon-l">Cơ chế dùng quan hệ này</p><ul className="bt-chon-ds">{cc.map((c) => <li key={c.ma}><b>{c.ma}</b> {c.doiThuong}</li>)}</ul></> : null}
      {ks.length ? <><p className="bt-chon-l">Kết luận dựa vào quan hệ này</p><ul className="bt-chon-ds">{ks.slice(0, 6).map((k) => <li key={k.ma}><b>{k.ma}</b> {k.loi}</li>)}</ul></> : null}
      {!cc.length && !ks.length && pl ? <p className="bt-chon-l">Bài chưa dùng quan hệ này làm căn cứ.</p> : null}
      {doc ? <button type="button" className="bt-doc" onClick={() => onChuong(doc[0])}>Đọc ở chương {doc[1]} →</button> : null}
    </aside>
  );
}

/* ---------- ô căn cứ của một kết luận ---------- */
function OCanCu({ k }: { k: KetLuan }) {
  const { p, qh, pl } = useNC();
  const chips = chipCanCu(k.canCu, p, qh, pl?.coChe || []);
  const cRef = chips.filter((c) => c.loai === "co-che").map((c) => pl?.coChe.find((x) => x.ma === c.nhan.match(/^C\d+/)?.[0])).filter(Boolean);
  const ly = k.ly || (cRef.length ? cRef.map((c) => `${c!.ma}: ${c!.kyThuat}`).join(" ") : `Căn cứ: ${k.canCu}.`);
  return (
    <Vung as="li" className="bt-k" o={hop(chips)} qh={chips.find((c) => c.qh)?.qh} id={`k-${k.ma}`}>
      <p className="bt-k-h"><b>{k.ma}</b><span>{k.muc}</span>{k.doChac ? <em>{k.doChac}</em> : null}</p>
      <p className="bt-k-loi">{k.loi}</p>
      <p className="bt-k-ly">{ly}</p>
      <Chips ds={chips} nho />
    </Vung>
  );
}

/* ---------- Tổng quan ---------- */
function TongQuan({ bai }: { bai: BaiLuan }) {
  const { p, may, qh, pl, che, onChuong } = useNC();
  const tom = bai.mo.find((m) => /^Tóm tắt/i.test(m.ten));
  const doan = (tom?.khoi || []).filter((k): k is Extract<Khoi, { kieu: "doan" }> => k.kieu === "doan").map((k) => k.text);
  const dau = doan[0] || "";
  const cau = dau.match(/^(.+?[.!?])(\s|$)/)?.[1] || dau;
  const conLai = [dau.slice(cau.length).trim(), ...doan.slice(1)].filter(Boolean);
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
          <span>Nhật chủ <b>{nc.can} {nc.hanh}</b></span>
          {pl?.nc?.["thân"] || may.cach_may?.than ? <span>{pl?.nc?.["thân"] || may.cach_may.than}</span> : null}
          {may.cach_may?.cach ? <span>Cách <b>{may.cach_may.cach}</b>{nen?.["cách"] ? ` (${nen["cách"]})` : ""}</span> : null}
          {nen?.["dụng"] ? <span>Dụng <b>{nen["dụng"]}</b></span> : null}
          {nen?.["hỉ"] ? <span>Hỉ <b>{nen["hỉ"]}</b></span> : null}
          {nen?.["kỵ"] ? <span>Kỵ <b>{nen["kỵ"]}</b></span> : null}
          {dv ? <span>Đại vận <b>{dv.can_chi}</b> {namDV(dv).join("–")}</span> : null}
        </p>
        <h2 className="ttl">{cau}</h2>
      </header>
      <div className="bt-vb">{conLai.map((s, i) => <p key={i} className="sum"><Inl s={s} /></p>)}</div>
      {khac.map((m, i) => <div key={i} className="bt-vb"><Muc m={m} /></div>)}

      {pl?.chanDung.length ? (
        <section className="bt-blk">
          <h3>Nét riêng</h3>
          <div className="bt-net-r">
            {pl.chanDung.map((c) => {
              const chips = chipCanCu(c.tu.replace(/,\s*/g, "; "), p, qh, coChe);
              return (
                <Vung as="article" key={c.ma} className="bt-the" o={hop(chips)}>
                  <p className="bt-the-n">{c.net}</p>
                  {c.khongPhai ? <p className="bt-the-k"><b>Không phải:</b> {c.khongPhai}</p> : null}
                  {che === "cancu" ? <p className="bt-the-cc"><span>{c.ma} · từ</span><Chips ds={chips} nho /></p> : null}
                </Vung>
              );
            })}
          </div>
        </section>
      ) : null}

      {coChe.length ? (
        <section className="bt-blk">
          <h3>Những sợi chỉ chạy qua cả bài</h3>
          <ol className="bt-soi">
            {coChe.map((c) => {
              const o = chuTrong(p, c.kyThuat), q = qhTrong(c.kyThuat, qh);
              const t = CHUONG_TAB.find((x) => x[2] === c.chuongChu);
              return (
                <Vung as="li" key={c.ma} o={[...new Set([...o, ...q.flatMap((x) => x.chan.map((y) => maO(y.tru, y.vi)))])]} qh={q[0]?.id} className="bt-soi-i">
                  <p className="bt-soi-d">{c.doiThuong}</p>
                  {che === "cancu" ? <p className="bt-soi-k"><b>{c.ma}</b> {c.kyThuat}</p> : null}
                  {che === "cancu" && (o.length || q.length) ? <Chips nho ds={[...q.map((x): Chip => ({ nhan: x.nhan, o: x.chan.map((y) => maO(y.tru, y.vi)), qh: x.id, loai: "quan-he" })), ...(o.length ? [{ nhan: `Chữ trong ${c.ma}`, o, loai: "chu" } as Chip] : [])]} /> : null}
                  {t ? <button type="button" className="bt-doc" onClick={() => onChuong(t[0])}>Đọc ở chương {t[1]} →</button> : null}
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

/** "Bộ máy lá số" (chỉ ở tab căn cứ). Phiếu R12.2 chưa có khối này nên dựng từ dòng NỀN, NC và các dòng C. */
function BoMay() {
  const { qh, pl } = useNC();
  const nc = pl?.nc || {}, nen = pl?.nen || {};
  const coChe = pl?.coChe || [];
  const khoi = (tang: "can" | "chi") => qh.filter((q) => q.tang === tang).map((q) => ({ q, cc: coChe.filter((c) => khopQH(c.kyThuat, q)) }));
  const dong = (ds: [string, string | undefined][]) => ds.filter(([, v]) => v).map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>);
  return (
    <section className="bt-blk bt-bomay">
      <h3>Bộ máy lá số</h3>
      <p className="bt-ghi">Phiếu luận chưa có khối này; trang dựng từ dòng Nền và các cơ chế C.</p>
      <div className="bt-bm">
        <Vung as="article" className="bt-the" o={[maO("ngay", "can")]}>
          <h4>Nền</h4>
          {dong([["Nhật chủ", nc["nhật chủ"]], ["Thân", nc["thân"]], ["Dòng khí", nc["dòng khí"]], ["Đầu ra", nc["đầu ra"]], ["Vướng", nc["vướng"]], ["Điều hậu", nc["điều hậu"]], ["Cách", nen["cách"] ? `${nen["cách"]}, lấy theo ${nen["lấy theo"] || "?"}` : undefined], ["So với máy", nen["so máy"]]])}
          <Chips nho ds={[{ nhan: "Nhật chủ", o: [maO("ngay", "can")], loai: "nen" }]} />
        </Vung>
        {(["can", "chi"] as const).map((t) => (
          <article key={t} className="bt-the">
            <h4>{t === "can" ? "Nút thắt thiên can" : "Trục địa chi"}</h4>
            {khoi(t).length ? khoi(t).map(({ q, cc }) => (
              <Vung key={q.id} className="bt-bm-q" o={q.chan.map((c) => maO(c.tru, c.vi))} qh={q.id}>
                <Chips nho ds={[{ nhan: q.nhan, o: q.chan.map((c) => maO(c.tru, c.vi)), qh: q.id, loai: "quan-he" }]} />
                {cc.map((c) => <p key={c.ma}><b>{c.ma}</b> {c.kyThuat}</p>)}
              </Vung>
            )) : <p className="bt-ghi">Nguyên cục không có quan hệ {t === "can" ? "thiên can" : "địa chi"}.</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- thân chương 1–9 ---------- */
const TRUONG_D3: [string, string][] = [["môi trường hợp", "Môi trường"], ["sản phẩm", "Sản phẩm"], ["không gian", "Không gian"], ["nhịp", "Nhịp"], ["quan hệ", "Quan hệ"], ["tự chủ", "Tự chủ"], ["hình thức", "Hình thức"]];
function Chuong({ c }: { c: ChuongBai }) {
  const { pl, che, p, qh, ma } = useNC();
  const cp = pl?.chuong.find((x) => x.so === c.so);
  const bo = c.so === 7 ? (s: string) => s.trim() === KHUYEN_CAO_7 : undefined;
  const chips = (s: string) => chipCanCu(s, p, qh, pl?.coChe || []);
  return (
    <div className={`bt-ch${che === "cancu" && cp?.k.length ? " co-le" : ""}`}>
      <div className="bt-vb">
        <h2 className="bt-ch-t">{c.ten}</h2>
        <Khois ds={c.khoi} bo={bo} />
        {c.muc.map((m, i) => <Muc key={i} m={m} bo={bo} />)}
        {c.so === 3 && cp?.d3 ? (
          <div className="bt-d3">
            <article className="bt-the"><h4>Hợp, có điều kiện</h4>{TRUONG_D3.map(([k, t]) => (cp.d3![k] ? <p key={k}><b>{t}:</b> {cp.d3![k]}</p> : null))}</article>
            <article className="bt-the"><h4>Khó</h4><p>{cp.d3["môi trường khó"] || "Phiếu chưa ghi."}</p></article>
            {che === "cancu" && cp.d3["trục"] ? <p className="bt-ghi bt-d3-t">Trục: {cp.d3["trục"]}</p> : null}
          </div>
        ) : null}
        {c.so === 5 && cp?.t5 ? <TheT5 t5={cp.t5} ma={ma} chips={chips(cp.t5["căn cứ"] || "")} /> : null}
        {c.so === 7 ? (
          <div className="bt-h7">
            {che === "cancu" && cp?.h7 ? <p className="bt-ghi">Hướng chính: {cp.h7["hướng chính"]}{cp.h7["hệ"] ? ` · hệ: ${cp.h7["hệ"]}` : ""}{cp.h7["thiên lệch"] ? ` · thiên lệch: ${cp.h7["thiên lệch"]}` : ""}</p> : null}
            <p className="bt-mt">{KHUYEN_CAO_7}</p>
          </div>
        ) : null}
        {cp?.khongDu.map((s, i) => <p key={i} className="bt-kd">Lá số không trả lời được: {s.replace(/\.$/, "")}.</p>)}
      </div>
      {che === "cancu" && cp?.k.length ? (
        <aside className="bt-le" aria-label={`Căn cứ chương ${c.so}`}>
          <p className="bt-le-h">Căn cứ của chương <small>phiếu chưa ghi đoạn nào viết từ kết luận nào, nên các kết luận xếp ở đây</small></p>
          <ol className="bt-ks">{cp.k.map((k) => <OCanCu key={k.ma} k={k} />)}</ol>
        </aside>
      ) : null}
    </div>
  );
}

/** Thẻ khoảng năm tình cảm (T5) kèm ô "Kể một mốc thật": mốc lưu trong trình duyệt, để lần luận sau dùng. */
const LOAI_MOC = ["Quen người yêu", "Bắt đầu hẹn hò", "Kết hôn", "Chia tay", "Mốc khác"];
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
        <h4>Khoảng năm tình cảm</h4>
        <p className="bt-t5-n">{t5["khoảng năm"]}</p>
        {che === "cancu" ? <><p className="bt-ghi">{t5["chữ người yêu"] ? `Chữ người yêu: ${t5["chữ người yêu"]}. ` : ""}{t5["vận"] ? `Vận: ${t5["vận"]}.` : ""}</p><Chips nho ds={chips} /></> : null}
      </article>
      <form className="bt-the bt-moc" onSubmit={(e) => {
        e.preventDefault(); const n = +nam;
        if (!/^\d{4}$/.test(nam) || n < 1900 || n > 2100) { setLoi("Ghi năm bằng bốn chữ số, ví dụ 2019."); return; }
        setLoi(""); luu([...moc, { loai, nam: n }].sort((a, b) => a.nam - b.nam)); setNam("");
      }}>
        <h4>Kể một mốc thật</h4>
        <p className="bt-ghi">Mốc lưu trong trình duyệt này, để lần luận sau đối chiếu. Chưa gửi đi đâu.</p>
        <div className="bt-moc-r">
          <label><span>Loại mốc</span><select value={loai} onChange={(e) => setLoai(e.target.value)}>{LOAI_MOC.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label><span>Năm</span><input type="text" inputMode="numeric" maxLength={4} value={nam} onChange={(e) => setNam(e.target.value.replace(/\D/g, ""))} aria-describedby={loi ? "moc-loi" : undefined} aria-invalid={!!loi} /></label>
          <button type="submit">Lưu mốc</button>
        </div>
        {loi ? <p className="bt-loi-c" id="moc-loi" role="alert">{loi}</p> : null}
        {moc.length ? <ul className="bt-moc-ds">{moc.map((m, i) => <li key={i}><span>{m.loai}, {m.nam}</span><button type="button" onClick={() => luu(moc.filter((_, j) => j !== i))} aria-label={`Xóa mốc ${m.loai} ${m.nam}`}>Xóa</button></li>)}</ul> : null}
      </form>
    </section>
  );
}

/* ---------- Vận trình ---------- */
function VanTrinh({ bai, van }: { bai: BaiLuan; van: ChonVan }) {
  const { p, pl, che } = useNC();
  const c10 = bai.chuong.find((c) => c.so === 10);
  const bang = c10?.muc.find((m) => /Bảng/i.test(m.ten))?.khoi.find((k): k is Extract<Khoi, { kieu: "bang" }> => k.kieu === "bang");
  const yChinh = (cc: string) => bang?.hang.find((r) => r[0] === cc)?.[bang.dau.findIndex((h) => /Ý chính/i.test(h))] || "";
  const nam = c10?.muc.find((m) => /từng năm/i.test(m.ten));
  const khac = (c10?.muc || []).filter((m) => !/Bảng/i.test(m.ten) && !/từng năm/i.test(m.ten));
  const ht = dvHienTai(p, p.luu_nien[0]?.nam ?? 0);
  const dsNam = [...new Set([...p.luu_nien.map((x) => x.nam), ...(pl?.nam.map((x) => x.nam) || [])])].sort();
  return (
    <div className="bt-van">
      <div className="bt-vb"><h2 className="bt-ch-t">{c10?.ten || "Đại vận, lưu niên và tổng kết"}</h2>{c10 ? <Khois ds={c10.khoi} /> : null}</div>
      <section className="bt-blk">
        <h3>Các đại vận</h3>
        {che === "cancu" && pl?.dv ? <p className="bt-ghi">{pl.dv}</p> : null}
        <div className="bt-bang-w">
          <table className="bt-bang bt-dv">
            <thead><tr><th scope="col">Đại vận</th><th scope="col">Tuổi</th><th scope="col">Thời gian</th><th scope="col">Ý chính</th>{che === "cancu" ? <th scope="col">Quan hệ với nguyên cục</th> : null}</tr></thead>
            <tbody>
              {p.dai_van.map((d, i) => (
                <tr key={i} id={`dv-${i}`} className={`${i === ht ? "now" : ""}${van.dv === i ? " chon" : ""}`}>
                  <th scope="row" data-l="Đại vận">{d.can_chi}{i === ht ? <small> đang đi</small> : null}</th>
                  <td data-l="Tuổi">{d.tuoi.replace("-", "–")}</td><td data-l="Thời gian" className="so">{d.tu}–{d.den}</td><td data-l="Ý chính">{yChinh(d.can_chi)}</td>
                  {che === "cancu" ? <td data-l="Quan hệ" className="bt-qh-v">{d.quan_he_voi_nguyen_cuc.join("; ") || "không có"}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="bt-blk">
        <h3>Từng năm</h3>
        <div className="bt-nam-ds">
          {dsNam.map((y) => {
            const ln = p.luu_nien.find((x) => x.nam === y), n = pl?.nam.find((x) => x.nam === y);
            const doan = nam?.con.find((m) => m.ten.startsWith(`Năm ${y}`));
            return (
              <article key={y} className={`bt-nam${van.nam === y ? " chon" : ""}`} id={`nam-${y}`}>
                <h4>Năm {y}{ln ? <> · {ln.can_chi} · {ln.tuoi_duong_lich} tuổi</> : null}</h4>
                <div className="bt-vb">{doan ? <Khois ds={doan.khoi} /> : n ? <p>{n.chuDe}</p> : null}</div>
                {che === "cancu" && ln ? <p className="bt-ghi bt-tt-cc">Tương tác can chi: {ln.theo_dai_van.map((t) => `${t.dai_van}: ${t.quan_he.join("; ")}`).join(" · ")}{n && doan ? ` · Chủ đề trong phiếu: ${n.chuDe}` : ""}</p> : null}
                {n?.cuaSo.length ? (
                  <ul className="bt-cs">
                    {n.cuaSo.map((c, i) => {
                      const t = thangCuaCuaSo(p, y, c);
                      return (
                        <li key={i} id={t ? `cs-${y}-${t.thang}` : undefined} className={t && van.nam === y && van.thang === t.thang ? "chon" : undefined}>
                          <span className="so">{c.tu} – {c.den}</span><span>{c.y}</span>
                          {che === "cancu" && t ? <small className="bt-ghi">Tháng {t.tiet}, {t.can_chi} ({ngayGon(t.tu)}–{ngayGon(t.den)}): {t.quan_he.join("; ")}</small> : null}
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                {n?.viecNenLam ? <p className="bt-nen-l"><b>Nên làm:</b> {n.viecNenLam}</p> : null}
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
export function DangLuan({ td, mo, onMo }: { td: TienDo; mo: number | null; onMo: (so: number) => void }) {
  return (
    <section className="bt-dang" aria-live="polite">
      <h2>Đang luận lá số này</h2>
      <p>Lá số và ngũ hành đã sẵn. Bài luận viết từng chương; chương nào xong thì mở được ngay.</p>
      <div className="bt-dang-t" role="progressbar" aria-valuemin={0} aria-valuemax={td.tong} aria-valuenow={td.xong} aria-label="Tiến độ luận"><i style={{ width: `${(td.xong / td.tong) * 100}%` }} /></div>
      <p className="bt-dang-n">{td.xong}/{td.tong} chương đã xong</p>
      <ol className="bt-dang-ds">
        {td.chuong.map((c) => (
          <li key={c.so} data-tt={c.trang_thai}>
            {c.trang_thai === "xong" ? <button type="button" aria-pressed={mo === c.so} onClick={() => onMo(c.so)}><span>Chương {c.so}. {c.ten}</span><em>Xong, mở đọc</em></button>
              : <div><span>Chương {c.so}. {c.ten}</span><em>{c.trang_thai === "dang" ? "Đang viết" : "Chờ"}</em></div>}
          </li>
        ))}
      </ol>
    </section>
  );
}
export function LoiLuan({ loi, onThuLai }: { loi: string; onThuLai: () => void }) {
  return (
    <section className="bt-loi" role="alert">
      <h2>Chưa tải được bài luận</h2>
      <p>{loi} Lá số bên cạnh vẫn đúng vì tính riêng.</p>
      <button type="button" className="bt-thu" onClick={onThuLai}>Thử lại</button>
    </section>
  );
}
export function ChuaCo() {
  return (
    <section className="bt-chua">
      <h2>Lá số này chưa có bài luận</h2>
      <p>Bài luận Bát tự được viết riêng cho từng hồ sơ. Phần tự luận trên trang sẽ có ở bước sau; lúc này trang hiện lá số, ngũ hành theo máy đo và thước vận.</p>
    </section>
  );
}

/* ---------- khung ---------- */
export type KhungProps = NC & { chuong: string; bai: BaiLuan; van: ChonVan; chon: Chon | null; onBoChon: () => void };
export default function KhungLuan(props: KhungProps) {
  const { chuong, bai, van, chon, onBoChon } = props;
  const c = CHUONG_TAB.find((x) => x[0] === chuong);
  const cb = c && c[2] && c[2] <= 9 ? bai.chuong.find((x) => x.so === c[2]) : null;
  return (
    <Ctx.Provider value={props}>
      <div className="bt-noi" data-mode={props.che}>
        {chon ? <TheChon chon={chon} onDong={onBoChon} /> : null}
        {chuong === "tong" ? <TongQuan bai={bai} /> : chuong === "van" ? <VanTrinh bai={bai} van={van} /> : cb ? <Chuong c={cb} /> : <p className="bt-kd">Bài chưa có chương này.</p>}
      </div>
    </Ctx.Provider>
  );
}
export { Ctx as NguCanhLuan };
export type { NC as NguCanh };
