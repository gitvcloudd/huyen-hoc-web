"use client";
/* Lá số Tử Vi 4×4 Vòng 2 (thư tịch Á Đông):
   - Mỗi ô cung là <button type="button" className="cell"> thật (>= 44×44px trên mọi khổ màn hình).
   - Chính tinh tô 5 màu Ngũ hành (data-h="moc|hoa|tho|kim|thuy"), ấn son 命 / viền 身.
   - Chữ Hán Địa Chi chìm góc phải dưới; dòng sao Lưu tách bằng gạch đứt mảnh trên chân ô.
   - Ô giữa 2×2 Thiên Bàn có vòng Địa Chi SVG chìm xoay chậm và chữ nằm TRÊN lớp tia svg.lines.
   - Mobile <= 767px: giữ nguyên HTML 4×4 thu phóng đều theo cqw (KHÔNG thay bằng ảnh PNG). */
import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { BR, GRID, HOA_CLS, SAO_VONG_CAT, TANG, TANG_NGAN, hanh, mod, type Cung, type Hoa, type HoaVan, type LaSo as TLaSo, type Sao, type Van } from "@/lib/tuvi/core";
import { chiHan, danhDauO, veDuong, veLai } from "@/lib/tuvi/hinh";
import { coNghiaSao, type ThongTinSaoMo } from "./PopoverSao";

const HANH_LEG = [
  { h: "moc", ten: "Mộc" },
  { h: "hoa", ten: "Hỏa" },
  { h: "tho", ten: "Thổ" },
  { h: "kim", ten: "Kim" },
  { h: "thuy", ten: "Thủy" },
] as const;

const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:767px)").matches;

const HANH_SLUG: Record<string, string> = {
  Mộc: "moc",
  Hỏa: "hoa",
  Thổ: "tho",
  Kim: "kim",
  Thủy: "thuy",
};
const hs = (name: string) => HANH_SLUG[hanh(name)] || "kim";
const DIA_CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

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
  const bCode = s.br ? BR[s.br] || "" : "";
  return (
    <span
      className={`s ${cls}`}
      data-sao={s.name}
      data-h={hs(s.name)}
      data-br={s.br || undefined}
      data-hoa={s.hoa || undefined}
      data-co-nghia={coNghiaSao(s.name) ? "1" : undefined}
    >
      {s.name}{bCode ? <i title={s.br}>({bCode})</i> : null}<Badges s={s} vh={vh} />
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
  const luuVan = van?.luu && van.tang !== "goc" ? van.luu.filter((s) => s.i === p.i).map((s) => s.name.replace(/^Lưu\s+/, "")) : [];
  const luuList = van && (van.tang === "nien" || van.tang === "nguyet") ? luuVan : (m.luuNam[p.i] || []);
  const vn = van && van.ten && van.tang !== "goc" ? Object.entries(van.ten) : [];
  const nhan = `Cung ${p.name}, ${p.cc}${p.major.length ? ", " + p.major.map((s) => s.name).join(", ") : ", vô chính diệu"}`;

  // Gộp vòng Bác Sỹ & Thái Tuế vào đúng cột Cát (trái) / Hung (phải) để chân cung gọn 1 hàng
  const vongCat: Sao[] = [];
  const vongSat: Sao[] = [];
  for (const ten of [p.scholar, p.yearRing]) {
    if (!ten) continue;
    if (SAO_VONG_CAT.has(ten)) vongCat.push({ name: ten });
    else vongSat.push({ name: ten });
  }
  const dsCat = [...p.good, ...vongCat];
  const dsSat = [...p.bad, ...vongSat];
  const hasStars = dsCat.length + dsSat.length + p.misc.length > 0;
  const active = sel === p.i;

  const curDh = m.curDecade >= 0 ? m.decades[m.curDecade] : undefined;
  const isDaiNow = curDh?.palaceIndex === p.i;
  const isTieuNow = m.tieuHanNamIdx === p.i;
  const ribText = isDaiNow && isTieuNow
    ? `Đại hạn ${curDh!.fromAge}–${curDh!.toAge} · Tiểu hạn ${m.viewYear}`
    : isDaiNow
      ? `Đại hạn ${curDh!.fromAge}–${curDh!.toAge} tuổi`
      : isTieuNow
        ? `Tiểu hạn năm ${m.viewYear}`
        : "";
  const thangAm = m.nguyet[p.i];

  const content = (
    <>
      <span className="cell-chi-bg han" lang="zh" aria-hidden="true">{chiHan(p.chi)}</span>

      {ribText ? (
        <span className={`c-rib ${isDaiNow ? "is-dai" : "is-tieu"}`}>{ribText}</span>
      ) : null}

      <span className="c-head">
        <span className="mcc">{p.cc}</span>
        <span className="tag">
          {p.name}
          {p.life ? <i className="an-menh han" lang="zh" aria-hidden="true">命</i> : null}
          {p.body ? <i className="an-than han" lang="zh" aria-hidden="true">身</i> : null}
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
              {s.br ? <span className="br" data-br={s.br} title={s.br}>({BR[s.br] || s.br})</span> : null}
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
          {dsCat.map((s) => <SaoO key={"c" + s.name} s={s} cls="cat" vh={vh} />)}
          {dsSat.map((s) => <SaoO key={"s" + s.name} s={s} cls="sat" vh={vh} />)}
          {p.misc.map((s) => <SaoO key={"t" + s.name} s={s} cls="tap" vh={vh} />)}
        </span>
      ) : null}

      <span className="tvls-luu">
        {thangAm ? <b className="tvls-th">Th. {thangAm}</b> : null}
        {luuList.length ? <span className="tvls-luu-txt">Lưu: {luuList.join(", ")}</span> : null}
      </span>

      <span className="pf">
        <span className="rings">
          <span>{p.growth || ""}</span>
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

  const cellCls = `cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}${ribText ? " has-rib" : ""}`;
  if (la) {
    return (
      <div className={cellCls} data-i={p.i}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={cellCls}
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

export function Center({ m, onReset }: { m: TLaSo; onReset?: () => void }) {
  const [y, mo, d] = m.date.split("-"), cur = m.decades[Math.max(0, m.curDecade)];
  return (
    <div
      className="center tvls-giua"
      onClick={(e) => {
        if (onReset && !(e.target as Element).closest("button,a,input,select")) onReset();
      }}
    >
      {/* Vòng tròn 12 Địa Chi chìm xoay chậm sau chữ Thiên Bàn */}
      <svg viewBox="0 0 360 360" className="tvls-giua-vong" aria-hidden="true">
        <circle cx="180" cy="180" r="158" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="180" cy="180" r="118" fill="none" stroke="var(--rule)" strokeWidth="1" />
        {DIA_CHI_HAN.map((ch, k) => {
          const a = ((k * 30 - 90) * Math.PI) / 180;
          const x = +(180 + 138 * Math.cos(a)).toFixed(1);
          const y2 = +(180 + 138 * Math.sin(a)).toFixed(1);
          return (
            <text
              key={ch}
              x={x}
              y={y2}
              textAnchor="middle"
              dominantBaseline="central"
              className="han"
              fontSize="16"
              fill="var(--gold-ink)"
              transform={`rotate(${k * 30} ${x} ${y2})`}
            >
              {ch}
            </text>
          );
        })}
      </svg>

      <div className="tvls-giua-in">
        <div className="cb"><span>Vấn Thiên Các</span></div>
        <div className="cb-sub">LÁ SỐ TỬ VI</div>
        <div className="cs">{m.namCC}</div>
        {m.ten && m.ten !== "Lá số mẫu" ? <div className="cs-ten">{m.ten}</div> : null}

        <dl className="cn-kv-2">
          <dt>Dương lịch</dt><dd>{`${d}/${mo}/${y}`}</dd>
          <dt>Âm lịch</dt><dd>{`${String(m.lunar.day).padStart(2, "0")}/${String(m.lunar.month).padStart(2, "0")} năm ${m.namCC}`}</dd>
          <dt>Giờ sinh</dt><dd>{`${m.gioChi} (${m.gioKhoang})`}</dd>
          <dt>Can chi</dt><dd>{`Tháng ${m.tuTru[1]}, ngày ${m.tuTru[2]}, giờ ${m.tuTru[3]}`}</dd>
          <dt>Âm dương</dt><dd>{`${m.amDuong} · ${m.thuanLy}`}</dd>
          <dt>Bản mệnh</dt><dd>{m.napAm || "—"}</dd>
          <dt>Cục</dt><dd>{`${m.cuc}${m.menhCuc ? ` · ${m.menhCuc}` : ""}`}</dd>
          <dt>Mệnh / Thân</dt><dd>{`Mệnh chủ ${m.menhChu} · Thân cư ${m.palaces[m.body].name}`}</dd>
          <dt>Năm xem</dt><dd>{`${m.viewYear} (${m.age} tuổi âm)`}</dd>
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

export default function LaSo({ m, van, sel, an = "", saoDangMo, onSelect, onChonSao, id, frId, dungId = "" }: Props) {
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
            <Center m={m} onReset={() => onSelect?.(null)} />
          </div>
        </div>
        <div className="tv-chart-leg" aria-label="Chú giải 5 màu Ngũ hành và độ sáng sao">
          <div className="tv-hanh-cg">
            <span className="tv-hanh-lbl">Màu sao theo hành:</span>
            {HANH_LEG.map((h) => (
              <span key={h.h} className="tv-hanh-muc" data-h={h.h}>
                <i aria-hidden="true" />{h.ten}
              </span>
            ))}
          </div>
          <span className="tv-br-cg">(M) miếu · (V) vượng · (Đ) đắc · (B) bình hòa · (H) hãm</span>
        </div>
      </div>
    </div>
  );
}
