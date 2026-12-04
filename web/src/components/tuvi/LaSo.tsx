"use client";
/* Lá số Tử Vi PA4: một bản vẽ gốc (W0 = 831 px), thu phóng đều theo bề ngang khung chứa.
   Ô cung và ô giữa giữ đúng cấu trúc thẻ và lớp CSS của PA4 (pa4_o.js: cellHTML, pa4.html: centerHTML) để so điểm ảnh được.
   Sau khi dựng, các hàm trong lib/tuvi/hinh.ts đo cho vừa ô ở cỡ gốc, đặt Tuần/Triệt, vẽ đường nối, đặt hướng. */
import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { BR, GRID, HOA_CLS, TANG, TANG_NGAN, hanh, mod, type Cung, type Hoa, type HoaVan, type LaSo as TLaSo, type Sao, type Van } from "@/lib/tuvi/core";
import { danhDauO, veDuong, veLai } from "@/lib/tuvi/hinh";

const VAN_MAU: Record<string, string> = { dai: "var(--c-van-dai)", nien: "var(--c-van-nien)", nguyet: "var(--c-van-nguyet)" };

export function HoaNhan({ loai, tang }: { loai: Hoa; tang?: string }) {
  return (
    <span className={`hoa hoa-${HOA_CLS[loai]}${tang ? ` hoa-van hoa-${tang}` : ""}`} title={`${tang ? TANG[tang] + " " : ""}hóa ${loai}`}>
      {tang ? <i>{TANG_NGAN[tang]}</i> : null}{loai}
    </span>
  );
}
function Badges({ s, vh }: { s: Sao; vh: HoaVan[] }) {
  return (<>{s.hoa ? <HoaNhan loai={s.hoa} /> : null}{vh.filter((h) => h.sao === s.name && h.loai).map((h, k) => <HoaNhan key={k} loai={h.loai as Hoa} tang={h.tang} />)}</>);
}
function SaoO({ s, cls, vh }: { s: Sao; cls: string; vh: HoaVan[] }) {
  return (
    <span className={`s ${cls}`} data-sao={s.name} data-h={hanh(s.name)}>
      {s.name}{s.br ? <i title={s.br}>{BR[s.br] || ""}</i> : null}<Badges s={s} vh={vh} />
    </span>
  );
}

export function Cell({ m, p, van, la }: { m: TLaSo; p: Cung; van: Van | null; la?: boolean }) {
  const vh = (van?.hoa || []).filter((h) => h.i === p.i);
  const tags = van && van.tang !== "goc" ? (["dai", "nien", "nguyet"] as const).filter((k) => van.ten[k]) : [];
  const luu = van?.luu ? van.luu.filter((s) => s.i === p.i) : [];
  const vn = van && van.ten && van.tang !== "goc" ? Object.entries(van.ten) : [];
  const nhan = `Cung ${p.name}, ${p.cc}${p.major.length ? ", " + p.major.map((s) => s.name).join(", ") : ", vô chính diệu"}`;
  const hasStars = p.good.length + p.bad.length + p.misc.length + luu.length > 0;
  return (
    <div className={`cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}`} data-i={p.i} style={la ? undefined : { gridRow: GRID[p.i][0], gridColumn: GRID[p.i][1] }}
      {...(la ? {} : { tabIndex: 0, role: "button", "aria-label": nhan })}>
      {tags.length ? <div className="c-van">{tags.map((k) => <span key={k} className={`vt vt-${k}${van!.menh[k] === p.i ? " vt-menh" : ""}`}><i>{TANG_NGAN[k]}</i>{van!.ten[k]![p.i]}</span>)}</div> : null}
      <div className="c-major">
        {p.major.length ? p.major.map((s) => (
          <div className="maj" key={s.name}><span className="maj-n" data-sao={s.name} data-h={hanh(s.name)}>{s.name}</span>{s.br ? <span className="br" data-br={s.br} title={s.br}>{BR[s.br] || s.br}</span> : null}<Badges s={s} vh={vh} /></div>
        )) : <div className="vcd">Vô chính diệu<span>mượn {m.palaces[mod(p.i + 6)].major.map((s) => s.name).join(", ") || "không"}</span></div>}
      </div>
      {hasStars ? (
        <div className="o-sao">
          {p.good.map((s) => <SaoO key={"c" + s.name} s={s} cls="cat" vh={vh} />)}
          {p.bad.map((s) => <SaoO key={"s" + s.name} s={s} cls="sat" vh={vh} />)}
          {p.misc.map((s) => <SaoO key={"t" + s.name} s={s} cls="tap" vh={vh} />)}
          {luu.map((s) => <span key={"l" + s.name} className="s luu" data-sao={s.name}>{s.name}</span>)}
        </div>
      ) : null}
      <div className="pf">
        <div className="rings"><span>{p.scholar || ""}</span><span>{p.growth || ""}</span><span>{p.yearRing || ""}</span></div>
        <div className="meta"><span className="ma">{p.dh ? `${p.dh.from}–${p.dh.to}` : ""}</span><br /><span className="mcc">{p.cc}</span><br />
          {vn.length ? <>{vn.map(([k, n], j) => <Fragment key={k}>{j ? " " : ""}<span className="vn" style={{ color: VAN_MAU[k] }}>{n![p.i]}</span></Fragment>)}{" "}</> : null}
          <span className="tag">{p.name}{p.body ? " · Thân" : ""}</span></div>
      </div>
    </div>
  );
}

export function Center({ m }: { m: TLaSo }) {
  const [y, mo, d] = m.date.split("-"), cur = m.decades[Math.max(0, m.curDecade)];
  const ly = [m.thuanLy, m.menhCuc].filter(Boolean).join(" · ");
  return (
    <div className="center">
      <div className="cb">TỬ VI</div><div className="cs">{`${m.amDuong} · ${m.cuc}${m.napAm ? ` · ${m.napAm}` : ""}`}</div>
      {ly ? <div className="cn-ly">{ly}</div> : null}
      <div className="cn-tt"><span>Tứ trụ</span>
        <table className="tutru"><thead><tr><th>Năm</th><th>Tháng</th><th>Ngày</th><th>Giờ</th></tr></thead>
          <tbody><tr>{m.tuTru.map((t, k) => <td key={k}>{t.split(" ").map((x, j) => <span key={j}>{x}</span>)}</td>)}</tr></tbody></table></div>
      <dl className="cn-kv"><dt>Mệnh chủ</dt><dd>{m.menhChu}</dd><dt>Thân chủ</dt><dd>{m.thanChu}</dd><dt>Mệnh cung</dt><dd>{m.palaces[m.life].chi}</dd><dt>Thân cung</dt><dd>{m.palaces[m.body].chi}</dd></dl>
      <div className="cn-time"><span>Dương lịch</span><b>{`${y}.${mo}.${d} ${m.inp.gio || ""}`}</b><span>Âm lịch</span><b>{`${m.lunar.day}/${m.lunar.month} ${m.namCC}, giờ ${m.gioChi}`}</b></div>
      <span className="pill">Đại hạn hiện tại <b>{cur.fromAge}–{cur.toAge} tuổi</b> · {cur.palace}</span>
      <div className="cn-lg">Tứ Hóa <HoaNhan loai="Lộc" /><HoaNhan loai="Quyền" /><HoaNhan loai="Khoa" /><HoaNhan loai="Kỵ" /></div>
    </div>
  );
}

type Props = { m: TLaSo; van: Van; sel: number | null; an?: string; onSelect?: (i: number | null) => void; id?: string; frId?: string; dungId?: string };
/** Khung lá số (.fr-c > .frame > .chart). dungId đổi thì dựng lại toàn bộ ô và đo lại. */
export default function LaSo({ m, van, sel, an = "", onSelect, id, frId, dungId = "" }: Props) {
  const fr = useRef<HTMLDivElement>(null), ch = useRef<HTMLDivElement>(null);
  const selRef = useRef(sel);
  useLayoutEffect(() => { selRef.current = sel; });
  // Dựng mới: đo cho vừa ô ở cỡ gốc, Tuần/Triệt, đường nối, hướng.
  useLayoutEffect(() => {
    if (fr.current && ch.current) veLai(fr.current, ch.current, m, selRef.current, true);
  }, [m, dungId, an]);
  // Chọn cung: chỉ đánh dấu ô và vẽ đường, không dựng lại.
  useLayoutEffect(() => {
    if (!ch.current) return;
    danhDauO(ch.current, sel); veDuong(ch.current, sel);
  }, [sel]);
  // Đổi cỡ (khung, xoay máy, phóng to): vẽ lại theo kích thước thật, giữ quyết định cho vừa ô. Phông tải xong: đo lại.
  useEffect(() => {
    const c = ch.current, f = fr.current; if (!c || !f) return;
    let last = 0, raf = 0;
    const ro = new ResizeObserver(() => {
      const w = c.getBoundingClientRect().width; if (Math.abs(w - last) < 0.5) return; last = w;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => veLai(f, c, m, selRef.current, false));
    });
    ro.observe(c);
    const phong = () => veLai(f, c, m, selRef.current, true);
    document.fonts.ready.then(phong);
    document.fonts.addEventListener("loadingdone", phong);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); document.fonts.removeEventListener("loadingdone", phong); };
  }, [m]);
  const bam = (e: React.MouseEvent) => {
    if (!onSelect) return;
    const c = (e.target as Element).closest(".cell") as HTMLElement | null;
    if (c) { const i = +(c.dataset.i as string); onSelect(i === selRef.current ? null : i); return; }
    if ((e.target as Element).closest(".center") && !(e.target as Element).closest("button,a,input,select")) onSelect(null);
  };
  const phim = (e: React.KeyboardEvent) => {
    if (!onSelect) return;
    const c = (e.target as Element).closest(".cell") as HTMLElement | null;
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const i = +(c.dataset.i as string); onSelect(i === selRef.current ? null : i); }
  };
  return (
    <div className="fr-c">
      <div className="frame" id={frId} ref={fr}>
        <div className="chart" id={id} ref={ch} data-mode="du" data-an={an} onClick={bam} onKeyDown={phim}>
          <div className="grid" key={dungId}>
            {m.palaces.map((p) => <Cell key={p.i} m={m} p={p} van={van} />)}
            <Center m={m} />
          </div>
        </div>
      </div>
    </div>
  );
}
