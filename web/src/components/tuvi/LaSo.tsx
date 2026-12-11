"use client";
/* Lá số Tử Vi 4×4 Vòng 2 (thư tịch Á Đông):
   - Mỗi ô cung là <button type="button" className="cell"> thật (>= 44×44px trên mọi khổ màn hình).
   - Chính tinh tô 5 màu Ngũ hành (data-h="moc|hoa|tho|kim|thuy"), ấn son 命 / viền 身.
   - Chữ Hán Địa Chi chìm góc phải dưới; dòng sao Lưu tách bằng gạch đứt mảnh trên chân ô.
   - Ô giữa 2×2 Thiên Bàn có vòng Địa Chi SVG chìm xoay chậm và chữ nằm TRÊN lớp tia svg.lines.
   - Mobile <= 767px: giữ nguyên HTML 4×4 thu phóng đều theo cqw (KHÔNG thay bằng ảnh PNG). */
import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { BR, GRID, HOA_CLS, TANG, TANG_NGAN, hanh, mod, type Cung, type Hoa, type HoaVan, type LaSo as TLaSo, type Sao, type Van } from "@/lib/tuvi/core";
import { danhDauO, veDuong, veLai } from "@/lib/tuvi/hinh";
import { coNghiaSao, type ThongTinSaoMo } from "./PopoverSao";

const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:767px)").matches;

const HANH_SLUG: Record<string, string> = {
  Mộc: "moc",
  Hỏa: "hoa",
  Thổ: "tho",
  Kim: "kim",
  Thủy: "thuy",
};
const hs = (name: string) => HANH_SLUG[hanh(name)] || "kim";

export function HoaNhan({ loai, tang }: { loai: Hoa; tang?: string }) {
  return (
    <span className={`hoa hoa-${HOA_CLS[loai]}${tang ? ` hoa-van hoa-${tang}` : ""}`} title={`${tang ? TANG[tang] + " " : ""}hóa ${loai}`}>
      {tang ? <i>{TANG_NGAN[tang]}</i> : null}{loai}
    </span>
  );
}

function Badges({ s, vh }: { s: Sao; vh: HoaVan[] }) {
  return (
    <>
      {s.hoa ? <HoaNhan loai={s.hoa} /> : null}
      {vh.filter((h) => h.sao === s.name && h.loai).map((h, k) => <HoaNhan key={k} loai={h.loai as Hoa} tang={h.tang} />)}
    </>
  );
}

function SaoO({ s, cls, vh }: { s: Sao; cls: string; vh: HoaVan[] }) {
  return (
    <span
      className={`s ${cls}`}
      data-sao={s.name}
      data-h={hs(s.name)}
      data-br={s.br || undefined}
      data-hoa={s.hoa || undefined}
      data-co-nghia={coNghiaSao(s.name) ? "1" : undefined}
    >
      {s.name}{s.br ? <i title={s.br}>{BR[s.br] || ""}</i> : null}<Badges s={s} vh={vh} />
    </span>
  );
}

export function Cell({
  m,
  p,
  van,
  la,
  sel,
  saoDangMo,
  onSelect,
  onChonSao,
}: {
  m: TLaSo;
  p: Cung;
  van: Van | null;
  la?: boolean;
  sel?: number | null;
  saoDangMo?: string | null;
  onSelect?: (i: number | null) => void;
  onChonSao?: (info: ThongTinSaoMo | null) => void;
}) {
  const vh = (van?.hoa || []).filter((h) => h.i === p.i);
  const tags = van && van.tang !== "goc" ? (["dai", "nien", "nguyet"] as const).filter((k) => van.ten[k]) : [];
  const luu = van?.luu ? van.luu.filter((s) => s.i === p.i) : [];
  const vn = van && van.ten && van.tang !== "goc" ? Object.entries(van.ten) : [];
  const nhan = `Cung ${p.name}, ${p.cc}${p.major.length ? ", " + p.major.map((s) => s.name).join(", ") : ", vô chính diệu"}`;
  const hasStars = p.good.length + p.bad.length + p.misc.length > 0;
  const active = sel === p.i;

  const content = (
    <>

      <span className="c-head">
        <span className="mcc">{p.cc}</span>
        <span className="tag">
          {p.name}

          {p.body ? <i className="an-than" aria-hidden="true">Thân</i> : null}
        </span>
        <span className="ma">{p.dh ? `${p.dh.from}–${p.dh.to}` : ""}</span>
      </span>

      {tags.length ? (
        <span className="c-van">
          {tags.map((k) => (
            <span key={k} className={`vt vt-${k}${van!.menh[k] === p.i ? " vt-menh" : ""}`}>
              <i>{TANG_NGAN[k]}</i>{van!.ten[k]![p.i]}
            </span>
          ))}
        </span>
      ) : null}

      <span className="c-major">
        {p.major.length ? (
          p.major.map((s) => (
            <span className="maj" key={s.name}>
              <span
                className="maj-n"
                data-sao={s.name}
                data-h={hs(s.name)}
                data-br={s.br || ""}
                data-hoa={s.hoa || undefined}
                data-co-nghia={coNghiaSao(s.name) ? "1" : undefined}
              >{s.name}</span>
              {s.br ? <span className="br" data-br={s.br} title={s.br}>{BR[s.br] || s.br}</span> : null}
              <Badges s={s} vh={vh} />
            </span>
          ))
        ) : (
          <span className="vcd">
            Vô chính diệu
            <span>mượn {m.palaces[mod(p.i + 6)].major.map((s) => s.name).join(", ") || "không"}</span>
          </span>
        )}
      </span>

      {hasStars ? (
        <span className="o-sao">
          {p.good.map((s) => <SaoO key={"c" + s.name} s={s} cls="cat" vh={vh} />)}
          {p.bad.map((s) => <SaoO key={"s" + s.name} s={s} cls="sat" vh={vh} />)}
          {p.misc.map((s) => <SaoO key={"t" + s.name} s={s} cls="tap" vh={vh} />)}
        </span>
      ) : null}

      {luu.length ? (
        <span className="tvls-luu">
          {luu.map((s) => (
            <span
              key={"l" + s.name}
              className="s luu"
              data-h={hs(s.name)}
              data-sao={s.name}
              data-co-nghia={coNghiaSao(s.name) ? "1" : undefined}
            >
              {s.name}
            </span>
          ))}
        </span>
      ) : null}

      <span className="pf">
        <span className="rings">
          <span>{p.scholar || ""}</span>
          <span>{p.growth || ""}</span>
          <span>{p.yearRing || ""}</span>
        </span>
        <span className="meta">
          {vn.length ? (
            <span className="vn-list">
              {vn.map(([k, n], j) => (
                <Fragment key={k}>
                  {j ? " " : ""}
                  <span className={`vn vn-${k}`}>{n![p.i]}</span>
                </Fragment>
              ))}
            </span>
          ) : null}
          {m.tieuHan[p.i] ? <span className="th-badge">Tiểu hạn {m.tieuHan[p.i]}</span> : null}
        </span>
      </span>
    </>
  );

  if (la) {
    return (
      <div className={`cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}`} data-i={p.i}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}`}
      data-i={p.i}
      aria-pressed={active}
      aria-label={nhan}
      style={{ gridRow: GRID[p.i][0], gridColumn: GRID[p.i][1] }}
      onClick={(e) => {
        const saoEl = !laMobile() ? (e.target as HTMLElement).closest<HTMLElement>('[data-co-nghia="1"]') : null;
        const tenSao = saoEl?.dataset.sao || null;
        if (!active) {
          onSelect?.(p.i);
          if (saoEl && tenSao && onChonSao) {
            const r = saoEl.getBoundingClientRect();
            onChonSao({
              ten: tenSao,
              br: saoEl.dataset.br || undefined,
              hoa: (saoEl.dataset.hoa as Hoa) || undefined,
              cung: p.name,
              rect: { top: r.top, left: r.left, bottom: r.bottom, right: r.right },
              el: saoEl,
            });
          } else {
            onChonSao?.(null);
          }
        } else if (saoEl && tenSao && tenSao !== saoDangMo && onChonSao) {
          const r = saoEl.getBoundingClientRect();
          onChonSao({
            ten: tenSao,
            br: saoEl.dataset.br || undefined,
            hoa: (saoEl.dataset.hoa as Hoa) || undefined,
            cung: p.name,
            rect: { top: r.top, left: r.left, bottom: r.bottom, right: r.right },
            el: saoEl,
          });
        } else {
          onChonSao?.(null);
          onSelect?.(null);
        }
      }}
    >
      {content}
    </button>
  );
}

export function Center({ m, onReset, anNgay }: { anNgay?: boolean; m: TLaSo; onReset?: () => void }) {
  const [y, mo, d] = m.date.split("-"), cur = m.decades[Math.max(0, m.curDecade)];
  return (
    <div
      className="center tvls-giua"
      onClick={(e) => {
        if (onReset && !(e.target as Element).closest("button,a,input,select")) onReset();
      }}
    >


      <div className="tvls-giua-in tvls-diep">
        <span className="tvls-ke" aria-hidden="true" /><div className="cb"><span>VẤN THIÊN CÁC · MỆNH BÀN TỬ VI</span></div>
        <div className="cs">{!anNgay && m.ten && m.ten !== "Lá số mẫu" ? m.ten : `Năm ${m.namCC} · ${m.amDuong}`}</div>
        <div className="cs-sub">
          {m.cuc}{m.napAm ? ` · ${m.napAm}` : ""}{m.menhCuc ? ` · ${m.menhCuc}` : ""} · {m.thuanLy}
        </div>

        <div className="cn-tt">
          <span>Tứ trụ</span>
          <table className="tutru">
            <thead><tr><th>Năm</th><th>Tháng</th><th>Ngày</th><th>Giờ</th></tr></thead>
            <tbody>
              <tr>
                {m.tuTru.map((t, k) => (
                  <td key={k}>{t.split(" ").map((x,j)=><span key={j} data-h={(j===0?{Giáp:"moc",Ất:"moc",Bính:"hoa",Đinh:"hoa",Mậu:"tho",Kỷ:"tho",Canh:"kim",Tân:"kim",Nhâm:"thuy",Quý:"thuy"}:{Dần:"moc",Mão:"moc",Tỵ:"hoa",Ngọ:"hoa",Thìn:"tho",Tuất:"tho",Sửu:"tho",Mùi:"tho",Thân:"kim",Dậu:"kim",Hợi:"thuy",Tý:"thuy"} as Record<string,string>)[x]}>{x}</span>)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <dl className="cn-kv">
          <dt>Dương lịch</dt><dd>{anNgay ? "Đã ẩn" : `${d}/${mo}/${y} ${m.inp.gio || ""}`}</dd>
          <dt>Âm lịch</dt><dd>{anNgay ? "Đã ẩn" : `${m.lunar.day}/${m.lunar.month} ${m.namCC}, ${m.gioChi}`}</dd>
          <dt>Mệnh chủ</dt><dd>{m.menhChu} ({m.palaces[m.life].chi})</dd>
          <dt>Thân chủ</dt><dd>{m.thanChu} (tuổi {m.namCC.split(" ")[1]})</dd>
        </dl>

        <span className="pill">Đại hạn hiện tại <b>{cur.fromAge}–{cur.toAge} tuổi</b> · {cur.palace}</span>
        <div className="cn-lg">
          Tứ Hóa <HoaNhan loai="Lộc" /><HoaNhan loai="Quyền" /><HoaNhan loai="Khoa" /><HoaNhan loai="Kỵ" />
        </div>
      </div>
    </div>
  );
}

type Props = {
  anNgay?: boolean;
  m: TLaSo;
  van: Van;
  sel: number | null;
  an?: string;
  saoDangMo?: string | null;
  onSelect?: (i: number | null) => void;
  onChonSao?: (info: ThongTinSaoMo | null) => void;
  id?: string;
  frId?: string;
  dungId?: string;
};

export default function LaSo({ anNgay, m, van, sel, an = "", saoDangMo, onSelect, onChonSao, id, frId, dungId = "" }: Props) {
  const fr = useRef<HTMLDivElement>(null), ch = useRef<HTMLDivElement>(null);
  const selRef = useRef(sel);
  useEffect(() => { selRef.current = sel; });

  useLayoutEffect(() => {
    if (fr.current && ch.current) veLai(fr.current, ch.current, m, selRef.current, true);
  }, [m, dungId, an]);

  useLayoutEffect(() => {
    if (!ch.current) return;
    danhDauO(ch.current, sel);
    veDuong(ch.current, sel);
  }, [sel]);

  useEffect(() => {
    const c = ch.current, f = fr.current;
    if (!c || !f) return;
    let last = 0, raf = 0;
    const ro = new ResizeObserver(() => {
      const w = c.getBoundingClientRect().width;
      if (Math.abs(w - last) < 0.5) return;
      last = w;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => veLai(f, c, m, selRef.current, false));
    });
    ro.observe(c);
    const phong = () => veLai(f, c, m, selRef.current, true);
    document.fonts.ready.then(phong);
    document.fonts.addEventListener("loadingdone", phong);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      document.fonts.removeEventListener("loadingdone", phong);
    };
  }, [m]);

  return (
    <div className="fr-c">
      <div className="frame" id={frId} ref={fr}>
        <div className="chart" id={id} ref={ch} data-mode="du" data-an={an}>
          <div className="grid" key={dungId}>
            {m.palaces.map((p) => <Cell key={p.i} m={m} p={p} van={van} sel={sel} saoDangMo={saoDangMo} onSelect={onSelect} onChonSao={onChonSao} />)}
            <Center anNgay={anNgay} m={m} onReset={() => onSelect?.(null)} />
          </div>
        </div>
      </div>
    </div>
  );
}
