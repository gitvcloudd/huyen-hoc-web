"use client";
/* Khung phân tích Tử Vi (PA4: luanHTML, radarSVG, aiHTML). Chữ luận là bản mẫu. */
import { Fragment, type ReactNode } from "react";
import { CUNG, giaiThich, mod, luanCung, type Cung, type LaSo } from "@/lib/tuvi/core";
import { luan, tuHoaCau, va, type Doan } from "@/lib/tuvi/luan";

const TERM: Record<string, string> = { "tam phương tứ chính": "Bốn cung đọc cùng nhau: cung đang xem, cung đối diện và hai cung tam hợp.", "vô chính diệu": "Cung không có chính tinh nào trong 14 chính tinh.", "hóa Kỵ": "Một trong Tứ Hóa, chỉ chỗ vướng mắc, lo nghĩ.", "miếu địa": "Sao đóng ở chỗ sáng nhất.", "hãm địa": "Sao đóng ở chỗ tối, khó phát huy mặt tốt." };
/** Gắn giải nghĩa thuật ngữ (rê chuột) vào câu. */
export function term(s: string): ReactNode {
  let parts: (string | { k: string })[] = [s];
  for (const k of Object.keys(TERM)) parts = parts.flatMap((x) => (typeof x === "string" ? x.split(k).flatMap((y, i) => (i ? [{ k }, y] : [y])) : [x]));
  return parts.map((x, i) => (typeof x === "string" ? <Fragment key={i}>{x}</Fragment> : <span key={i} className="term" title={TERM[x.k]}>{x.k}</span>));
}
const ICON = {
  manh: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5l2.2 4.7 5.1.6-3.8 3.5 1 5.1L10 13.9l-4.5 2.5 1-5.1-3.8-3.5 5.1-.6z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>,
  quanHe: <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="7" cy="7" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="14" cy="8" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M2 16.5c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M12.5 12.2c2.4-.4 4.5.9 5.1 3.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  baiHoc: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16V11M10 16V6M16 16V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
};

function diem(m: LaSo, p: Cung) {
  const g = giaiThich(m, p.i), sao = p.major.length ? p.major : g.muon;
  let s = 52 + 7 * g.cat.length - 7 * g.sat.length;
  sao.forEach((x) => { if (["Miếu", "Vượng", "Đắc"].includes(x.br || "")) s += 6; if (x.br === "Hãm") s -= 8; });
  return Math.max(18, Math.min(94, s));
}
export function Radar({ m, hep }: { m: LaSo; hep: boolean }) {
  const ax: [string, string][] = [["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"], ["Tính cách", "Mệnh"], ["Sức khỏe", "Tật Ách"]];
  const vals = ax.map(([, n]) => { const p = m.palaces.find((x) => x.name === n) as Cung; return { p, v: diem(m, p), tong: false }; });
  const all = [...vals, { p: vals[0].p, v: Math.round(vals.reduce((a, b) => a + b.v, 0) / vals.length), tong: true }];
  const L = ["Sự nghiệp", "Tài lộc", "Tình cảm", "Tính cách", "Sức khỏe", "Tổng hợp"];
  const cx = 230, cy = 200, R = 130, pt = (k: number, r: number) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const ring = (f: number) => Array.from({ length: 6 }, (_, k) => pt(k, R * f).map((n) => n.toFixed(1)).join(",")).join(" ");
  const sub = (o: (typeof all)[number]) => (o.tong ? "trung bình năm mặt" : o.p.major.length ? o.p.major.map((s) => s.name).join(" · ") : "mượn " + m.palaces[mod(o.p.i + 6)].major.map((s) => s.name).join(" · "));
  const poly = all.map((o, k) => pt(k, (R * o.v) / 100).map((n) => n.toFixed(1)).join(",")).join(" ");
  return (
    <svg viewBox={hep ? "-95 -6 650 412" : "0 0 460 400"} role="img" aria-label={`Độ mạnh tương đối của sáu mặt: ${all.map((o, k) => `${L[k]} ${o.v}`).join(", ")}`}>
      {[0.25, 0.5, 0.75, 1].map((f) => <polygon key={f} points={ring(f)} fill="none" stroke="var(--rule)" />)}
      {Array.from({ length: 6 }, (_, k) => { const [x, y] = pt(k, R); return <line key={k} x1={cx} y1={cy} x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="var(--rule)" />; })}
      <polygon points={poly} fill="var(--c-radar-fill)" fillOpacity=".16" stroke="var(--c-radar)" strokeWidth="2.2" />
      {all.map((o, k) => { const [x, y] = pt(k, (R * o.v) / 100); return <circle key={k} cx={x.toFixed(1)} cy={y.toFixed(1)} r="4" fill="var(--c-radar)" />; })}
      {all.map((o, k) => { const [x, y] = pt(k, R + 38); const anc = Math.abs(x - cx) < 5 ? "middle" : x > cx ? "start" : "end"; return (
        <Fragment key={k}><text className="ax" x={x.toFixed(1)} y={(y - 4).toFixed(1)} textAnchor={anc}>{L[k]}</text><text className="sv" x={x.toFixed(1)} y={(y + 13).toFixed(1)} textAnchor={anc}>{sub(o)}</text></Fragment>
      ); })}
    </svg>
  );
}

const DoanP = ({ d }: { d: Doan }) => <p><strong>{term(d.dam)}</strong> {term(d.than)}</p>;

/** Thân bài luận của một chủ đề. moHet: mở mọi mục gập (trang in). */
export function BaiLuan({ m, tab, sel, moHet = false, hep = false }: { m: LaSo; tab: string; sel: number | null; moHet?: boolean; hep?: boolean }) {
  const R = luan(m, tab), p = R.p, g = R.g, L = luanCung(m, p.i), tong = tab === "tong";
  const sao = p.major.length ? p.major : g.muon;
  return (
    <>
      <div className="chips2"><span className="k">Chính tinh ở {p.name} · {sao.length ? sao.map((s) => s.name).join(" · ") : "vô chính diệu"}{p.major.length ? "" : " (mượn)"}</span>
        {g.patterns.slice(0, 1).map((x) => <span key={x.name} className="c">{x.name}</span>)}
        {tong && m.patterns.length ? <span className="c">{m.patterns.length} cách cục trong sách</span> : null}</div>
      <h1 className="ttl">{R.tieuDe}</h1><p className="sum">{term(R.tomTat)}</p>
      {tong && R.ba ? (
        <>
          <div className="radar"><Radar m={m} hep={hep} /></div><p className="radar-n">Độ mạnh tương đối suy từ sao hội về mỗi cung, chỉ để hình dung, không phải điểm số.</p>
          <div className="three"><div><h4>{ICON.manh}Điểm mạnh cốt lõi</h4><p>{R.ba.manh}</p></div><div><h4>{ICON.quanHe}Cách quan hệ</h4><p>{R.ba.quanHe}</p></div><div><h4>{ICON.baiHoc}Bài học trưởng thành</h4><p>{R.ba.baiHoc}</p></div></div>
        </>
      ) : null}
      <section className="blk"><h3>{tong ? "Tổng quan" : `Luận cung ${p.name}`}</h3>{R.doan.map((d, k) => <DoanP key={k} d={d} />)}</section>
      <section className="blk"><h3>Lời khuyên</h3><DoanP d={R.khuyen} /></section>
      <section className="blk"><h3>Một câu định giọng</h3><p className="one">{L.ketLuan}</p></section>
      <section className="blk"><h3>Luận điểm chính</h3><p>{L.cau.length ? L.cau.map((c, k) => <Fragment key={k}>{k ? " " : ""}{c.t} <span className="cite">〔{c.n}〕</span></Fragment>) : "Cung này chưa có câu sách nào khớp."}</p></section>
      <p className="ins-mau">Bản mẫu: câu chữ do máy ghép từ tính chất sao; tên sách là giả định. Bài thật lấy từ bộ luật đã số hóa.</p>
      <div style={{ marginTop: 26 }}>
        <details className="fold" open={sel != null || moHet}><summary>Tam phương tứ chính</summary><div className="in">
          {g.rel.map((r) => <p key={r.loai}><strong>{r.ten}.</strong> {term(r.y)}{r.sao.length ? ` Sao mang tới gồm ${va(r.sao.map((s) => s.name + (s.hoa ? ` hóa ${s.hoa}` : "")))}.` : ""}</p>)}
          <p>Tính trên bốn cung, {p.name} hội về {g.cat.length} sao tốt{g.cat.length ? ` (${va(g.cat)})` : ""} và {g.sat.length} sao xấu{g.sat.length ? ` (${va(g.sat)})` : ""}.</p></div></details>
        {tong ? <details className="fold" open={moHet}><summary>Cung Thân</summary><div className="in"><p>Thân cư {m.palaces[m.body].name} ({m.palaces[m.body].cc}), nghĩa là về sau người ta sống nghiêng về chuyện {CUNG[m.palaces[m.body].name]}. {luanCung(m, m.body).ketLuan}</p></div></details> : null}
        <details className="fold" open={moHet}><summary>Đường đi của Tứ Hóa</summary><div className="in"><p>{tuHoaCau(m)}</p></div></details>
        <details className="fold" open={moHet}><summary>Căn cứ</summary><div className="in">{L.cau.length ? L.cau.map((c, k) => <p key={k}>{c.t} Câu này dựa theo {c.n}, ở mức {c.muc}.</p>) : <p>Chưa có căn cứ cho cung này.</p>}</div></details>
        <details className="fold" open={moHet}><summary>Xuất xứ kinh điển</summary><div className="in">
          {(tong ? m.patterns : g.patterns).length ? (tong ? m.patterns : g.patterns).map((x) => {
            const o = x as unknown as { name: string; nameHan?: string; description: string; quote?: string };
            return <p key={o.name}><strong>{o.name}</strong> <span className="han">{o.nameHan || ""}</span>. {o.description}{o.quote ? <> Sách viết: <span className="han">{o.quote}</span></> : null}</p>;
          }) : <p>Cung này chưa có câu sách nào khớp.</p>}</div></details>
        <details className="fold" open={moHet}><summary>Lưu ý</summary><div className="in"><p>Luận Tử Vi nói về xu hướng, không phán chắc. Đừng dựa vào đây để quyết định việc lớn về sức khỏe, tiền bạc hay pháp lý.</p></div></details>
      </div>
    </>
  );
}
