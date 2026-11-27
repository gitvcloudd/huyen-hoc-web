"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { GRID_POS, HOA_LABEL, type Chart, type HoaKind, type Palace, type Star } from "@/lib/tuvi";
import { clearOverlay, drawRelationships } from "../d/al/rel-overlay";
import { LEVEL_SHORT, type Level, type Van } from "../e/van";

export type Mode = "du-sao" | "chinh-tinh" | "van-han";
export interface Filters { major: boolean; minor: boolean; misc: boolean; rings: boolean }

type LayerHoa = { layer: Exclude<Level, "ban-menh">; kind: HoaKind };

export function Hoa({ kind, layer }: { kind: HoaKind; layer?: LayerHoa["layer"] }) {
  return (
    <span className="e2-hoa" data-goc={!layer || undefined} title={`${layer ? `${LEVEL_SHORT[layer]} ` : ""}Hóa ${HOA_LABEL[kind]}`}>
      {layer && <i>{LEVEL_SHORT[layer]}</i>}{HOA_LABEL[kind]}
    </span>
  );
}

function Major({ s, extra }: { s: Star; extra?: LayerHoa[] }) {
  return (
    <span className="e2-maj">
      <span className="e2-maj-n">
        {s.name}
        {s.hoa && <Hoa kind={s.hoa} />}
        {extra?.map((h, i) => <Hoa key={i} kind={h.kind} layer={h.layer} />)}
      </span>
      {s.brightness && <span className="e2-br" data-h={s.brightness === "Hãm" || undefined}>{s.brightness}</span>}
    </span>
  );
}

function Minor({ s, extra }: { s: Star; extra?: LayerHoa[] }) {
  return (
    <span className="e2-min">
      {s.name}
      {s.hoa && <Hoa kind={s.hoa} />}
      {extra?.map((h, i) => <Hoa key={i} kind={h.kind} layer={h.layer} />)}
    </span>
  );
}

function center(i: number) {
  const { row, col } = GRID_POS[i];
  return { x: col * 25 - 12.5, y: row * 25 - 12.5 };
}
function pairs(list: number[]) {
  const s = new Set(list);
  return list.filter((i) => s.has((i + 1) % 12)).map((i) => [i, (i + 1) % 12] as const);
}

// Vòng đại hạn kiểu bản D, nét ngà trên nền son; bấm một vạch là đổi đại hạn.
const CX = 190, CY = 172, R = 150, LR = 166, GAP = 3;
function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  const round = (n: number) => Math.round(n * 100) / 100;
  return [round(CX + r * Math.cos(a)), round(CY + r * Math.sin(a))] as const;
}
function arc(r: number, a0: number, a1: number) {
  const [x0, y0] = polar(r, a0), [x1, y1] = polar(r, a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

export function Dial({ chart, selected, nowAge, onPick }: {
  chart: Chart; selected: number; nowAge: number; onPick: (order: number) => void;
}) {
  const ds = chart.decades;
  const seg = 360 / ds.length;
  const cur = ds.findIndex((d) => nowAge >= d.fromAge && nowAge <= d.toAge);
  return (
    <svg className="e2-dial" viewBox="0 0 380 344" role="group" aria-label="Vòng đại hạn">
      <circle className="e2-dial-rg" cx={CX} cy={CY} r={122} />
      <circle className="e2-dial-rg" cx={CX} cy={CY} r={100} />
      {ds.map((d, i) => {
        const a0 = i * seg + GAP / 2, a1 = (i + 1) * seg - GAP / 2;
        const [lx, ly] = polar(LR, i * seg + seg / 2);
        const state = d.order === selected ? "sel" : i === cur ? "now" : cur >= 0 && i < cur ? "past" : "fut";
        return (
          <g key={d.order} className={`e2-dial-seg is-${state}`} onClick={() => onPick(d.order)} role="button" tabIndex={0}
            aria-label={`Đại hạn ${d.fromAge}–${d.toAge}, cung ${d.palace}`}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(d.order); } }}>
            <path className="e2-dial-hit" d={arc(R, a0, a1)} />
            <path className="e2-dial-arc" d={arc(R, a0, a1)} />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle">{d.fromAge}</text>
          </g>
        );
      })}
      {cur >= 0 && (() => {
        const d = ds[cur];
        const f = Math.min(0.95, Math.max(0.05, (nowAge - d.fromAge + 0.5) / (d.toAge - d.fromAge + 1)));
        const [mx, my] = polar(R, cur * seg + GAP / 2 + (seg - GAP) * f);
        return <circle className="e2-dial-mk" cx={mx} cy={my} r={5} />;
      })()}
    </svg>
  );
}

export default function LaSo({
  chart, mode, filters, level, van, foot, selected, onSelect, highlight, compact, children,
}: {
  chart: Chart;
  mode: Mode;
  filters: Filters;
  level: Level;
  van: Van;
  foot: { minorYear: Record<number, string>; month: Record<number, number> };
  selected: number | null;
  onSelect: (i: number) => void;
  highlight?: number | null; // cung đang đọc (lá số thu nhỏ)
  compact?: boolean;
  children?: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const ovRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? selected;

  useEffect(() => {
    const ov = ovRef.current, el = boxRef.current;
    if (!ov || !el || compact) return;
    if (active === null) { clearOverlay(ov); return; }
    drawRelationships(el, ov, active, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [active, compact, chart]);

  const layerHoa = new Map<string, LayerHoa[]>();
  if (level !== "ban-menh") {
    const sc = level === "dai-han" ? van.decade : level === "tieu-han" ? van.minor : van.luu;
    for (const t of sc?.transformations ?? []) {
      const k = `${t.palaceIndex}|${t.star}`;
      layerHoa.set(k, [...(layerHoa.get(k) ?? []), { layer: level, kind: t.kind }]);
    }
  }
  const scopeNames = level === "dai-han" ? van.decade?.palaceNames : level === "tieu-han" ? van.minor.palaceNames : level === "luu-nien" ? van.luu.palaceNames : undefined;
  const rel = (i: number) => {
    if (active === null) return "";
    if (i === active) return "self";
    const d = (i - active + 12) % 12;
    return d === 6 ? "xung" : d === 4 || d === 8 ? "hop" : d === 1 || d === 11 ? "giap" : "";
  };
  const tt = [...pairs(chart.palaces.filter((p) => p.tuan).map((p) => p.index)).map((pr) => ["Tuần", pr] as const), ...pairs(chart.palaces.filter((p) => p.triet).map((p) => p.index)).map((pr) => ["Triệt", pr] as const)];

  return (
    <div className="e2-chart" data-mode={mode} data-compact={compact || undefined} data-active={active !== null || undefined} onMouseLeave={() => setHover(null)}>
      <div className="e2-grid" ref={boxRef}>
        {chart.palaces.map((p) => (
          <Cell key={p.index} p={p} chart={chart} mode={mode} filters={filters} rel={rel(p.index)} compact={compact}
            reading={highlight === p.index}
            layerHoa={layerHoa}
            luu={level === "luu-nien" && mode === "du-sao" ? van.luu.stars.filter((s) => s.palaceIndex === p.index).map((s) => s.name) : []}
            scope={{
              dh: level !== "ban-menh" && van.decade?.palaceIndex === p.index,
              th: (level === "tieu-han" || level === "luu-nien") && van.minor.palaceIndex === p.index,
              ln: level === "luu-nien" && van.luu.palaceIndex === p.index,
            }}
            scopeName={scopeNames?.[p.index]}
            scopeLabel={level === "ban-menh" ? undefined : LEVEL_SHORT[level]}
            minorYear={foot.minorYear[p.index]} month={foot.month[p.index]}
            onHover={() => !compact && setHover(p.index)}
            onSelect={onSelect}
          />
        ))}
        <div className="e2-center">{children}</div>
        {!compact && <svg className="e2-ov rel-ov" ref={ovRef} aria-hidden="true" />}
        {!compact && tt.map(([label, [i, j]], k) => {
          const a = center(i), b = center(j);
          return (
            <span key={k} className="e2-tt" style={{ left: `${(a.x + b.x) / 2}%`, top: `${(a.y + b.y) / 2}%` }} title={`${label} án ngữ ${chart.palaces[i].name} và ${chart.palaces[j].name}`}>{label}</span>
          );
        })}
      </div>
    </div>
  );
}

function Cell({
  p, chart, mode, filters, rel, compact, reading, layerHoa, luu, scope, scopeName, scopeLabel, minorYear, month, onHover, onSelect,
}: {
  p: Palace; chart: Chart; mode: Mode; filters: Filters; rel: string; compact?: boolean; reading?: boolean;
  layerHoa: Map<string, LayerHoa[]>; luu: string[];
  scope: { dh: boolean; th: boolean; ln: boolean }; scopeName?: string; scopeLabel?: string;
  minorYear?: string; month?: number;
  onHover: () => void; onSelect: (i: number) => void;
}) {
  const { row, col } = GRID_POS[p.index];
  const opp = chart.palaces[(p.index + 6) % 12];
  const ex = (s: Star) => (mode === "chinh-tinh" ? layerHoa.get(`${p.index}|${s.name}`) : undefined);
  const hoaMinors = [...p.good, ...p.bad, ...p.misc].filter((s) => s.hoa || layerHoa.has(`${p.index}|${s.name}`));

  if (compact) {
    return (
      <button type="button" className="e2-cell e2-cell-mini" data-b={p.index} style={{ gridRow: row, gridColumn: col }} data-reading={reading || undefined} onClick={() => onSelect(p.index)} aria-label={`Đến mục cung ${p.name}`}>
        {p.name}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="e2-cell"
      data-b={p.index}
      data-rel={rel}
      data-dh={(mode === "van-han" && scope.dh) || undefined}
      data-th={(mode === "van-han" && scope.th) || undefined}
      data-ln={(mode === "van-han" && scope.ln) || undefined}
      style={{ gridRow: row, gridColumn: col }}
      aria-pressed={rel === "self"}
      aria-label={`Cung ${p.name}, ${p.stemBranch}, ${p.major.map((s) => s.name).join(", ") || "vô chính diệu"}`}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={() => onSelect(p.index)}
    >
      <span className="e2-ctop">
        <span className="e2-sb">{p.stemBranch}</span>
        {p.decade && <span className="e2-dr">{p.decade.fromAge}–{p.decade.toAge}</span>}
      </span>
      <span className="e2-pn">
        <b data-life={p.isLife || undefined}>{p.name}</b>
        {p.isBody && <span className="e2-than">Thân</span>}
      </span>

      {filters.major && (
        <span className="e2-majors">
          {p.major.length ? p.major.map((s) => <Major key={s.name} s={s} extra={ex(s)} />) : (
            <span className="e2-vcd">Vô chính diệu, mượn {opp.major.map((s) => s.name).join(", ") || opp.branch}</span>
          )}
        </span>
      )}

      {mode === "du-sao" && (
        <>
          {filters.minor && (p.good.length > 0 || p.bad.length > 0) && (
            <span className="e2-cols">
              <span className="e2-good">{p.good.map((s) => <Minor key={s.name} s={s} />)}</span>
              <span className="e2-bad">{p.bad.map((s) => <Minor key={s.name} s={s} />)}</span>
            </span>
          )}
          {filters.misc && (p.misc.length > 0 || luu.length > 0) && (
            <span className="e2-misc">
              {p.misc.map((s) => <Minor key={s.name} s={s} />)}
              {luu.map((n) => <span key={n} className="e2-luu">L. {n.replace(/^Lưu /, "")}</span>)}
            </span>
          )}
        </>
      )}
      {mode === "chinh-tinh" && hoaMinors.length > 0 && (
        <span className="e2-misc">{hoaMinors.map((s) => <Minor key={s.name} s={s} extra={layerHoa.get(`${p.index}|${s.name}`)} />)}</span>
      )}

      {mode === "van-han" && scopeName ? (
        <span className="e2-foot e2-foot-van">
          <span><i>{scopeLabel}</i> {scopeName}</span>
          <span className="e2-tags">
            {scope.dh && <b data-s="dh">Đại hạn</b>}
            {scope.th && <b data-s="th">Tiểu hạn</b>}
            {scope.ln && <b data-s="ln">Lưu niên</b>}
          </span>
        </span>
      ) : filters.rings ? (
        <span className="e2-foot">
          <span className="e2-rings">{p.growth} · {p.scholar} · {p.yearRing}</span>
          <span className="e2-foot-r">{minorYear && <>Tiểu hạn {minorYear}</>}{month && <> · Tháng {month}</>}</span>
        </span>
      ) : null}
    </button>
  );
}
