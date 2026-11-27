"use client";

import type { ReactNode } from "react";
import { GRID_POS, HOA_LABEL, relationsOf, type Chart, type HoaKind, type Palace, type Star } from "@/lib/tuvi";
import { LEVEL_SHORT, type Level, type Van } from "./van";

export type Mode = "du-sao" | "chinh-tinh" | "van-han";
export interface Layers { major: boolean; minor: boolean; misc: boolean }

const BRIGHT: Record<string, string> = { "Miếu": "M", "Vượng": "V", "Đắc": "Đ", "Bình": "B", "Hãm": "H" };

export function shortSB(sb: string) {
  const [can, chi] = sb.split(" ");
  return `${can[0]}. ${chi}`;
}

type LayerHoa = { layer: Exclude<Level, "ban-menh">; kind: HoaKind };

export function HoaChip({ kind, layer }: { kind: HoaKind; layer?: LayerHoa["layer"] }) {
  return (
    <span className="e-hoa" data-hoa={kind} data-layer={layer ?? "goc"} title={`${layer ? `${LEVEL_SHORT[layer]} ` : ""}Hóa ${HOA_LABEL[kind]}`}>
      {layer && <i>{LEVEL_SHORT[layer]}</i>}
      {HOA_LABEL[kind]}
    </span>
  );
}

export function StarLine({ s, major, extra }: { s: Star; major?: boolean; extra?: LayerHoa[] }) {
  return (
    <span className={major ? "e-star e-star-major" : "e-star"} data-dim={s.brightness === "Hãm" || undefined}>
      {s.name}
      {major && s.brightness && <small className="e-bright" title={s.brightness}>{BRIGHT[s.brightness]}</small>}
      {s.hoa && <HoaChip kind={s.hoa} />}
      {extra?.map((h, i) => <HoaChip key={i} kind={h.kind} layer={h.layer} />)}
    </span>
  );
}

function center(i: number) {
  const { row, col } = GRID_POS[i];
  return { x: col * 25 - 12.5, y: row * 25 - 12.5 };
}

function pairs(list: number[]) {
  const s = new Set(list);
  const out: [number, number][] = [];
  for (const i of list) if (s.has((i + 1) % 12)) out.push([i, (i + 1) % 12]);
  return out;
}

export default function BangSo({
  chart, mode, layers, level, van, foot, selected, onSelect, children,
}: {
  chart: Chart;
  mode: Mode;
  layers: Layers;
  level: Level;
  van: Van;
  foot: { minorYear: Record<number, string>; month: Record<number, number> };
  selected: number | null;
  onSelect: (i: number) => void;
  children?: ReactNode;
}) {
  const rel = selected !== null ? relationsOf(selected) : null;

  // Tứ Hóa của tầng thời gian đang chọn, gắn vào sao theo cung.
  const layerHoa = new Map<string, LayerHoa[]>();
  if (level !== "ban-menh") {
    const sc = level === "dai-han" ? van.decade : level === "tieu-han" ? van.minor : van.luu;
    for (const t of sc?.transformations ?? []) {
      const k = `${t.palaceIndex}|${t.star}`;
      layerHoa.set(k, [...(layerHoa.get(k) ?? []), { layer: level, kind: t.kind }]);
    }
  }
  const scopeNames = level === "dai-han" ? van.decade?.palaceNames : level === "tieu-han" ? van.minor.palaceNames : level === "luu-nien" ? van.luu.palaceNames : undefined;

  const tuan = pairs(chart.palaces.filter((p) => p.tuan).map((p) => p.index));
  const triet = pairs(chart.palaces.filter((p) => p.triet).map((p) => p.index));

  return (
    <div className="e-chart" data-mode={mode} data-sel={selected !== null || undefined}>
      <div className="e-grid">
        {chart.palaces.map((p) => (
          <Cell
            key={p.index}
            p={p}
            chart={chart}
            mode={mode}
            layers={layers}
            rel={rel?.get(p.index)}
            layerHoa={layerHoa}
            luuStars={level === "luu-nien" && mode === "du-sao" ? van.luu.stars.filter((s) => s.palaceIndex === p.index).map((s) => s.name) : []}
            scopes={{
              dh: van.decade?.palaceIndex === p.index && level !== "ban-menh",
              th: van.minor.palaceIndex === p.index && (level === "tieu-han" || level === "luu-nien"),
              ln: van.luu.palaceIndex === p.index && level === "luu-nien",
            }}
            scopeName={scopeNames?.[p.index]}
            scopeLabel={level === "ban-menh" ? undefined : LEVEL_SHORT[level]}
            minorYear={foot.minorYear[p.index]}
            month={foot.month[p.index]}
            onSelect={onSelect}
          />
        ))}
        <div className="e-center">{children}</div>
      </div>

      <svg className="e-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {selected !== null && rel && [...rel.entries()].filter(([, r]) => r === "tam-hop" || r === "xung").map(([i]) => {
          const a = center(selected), b = center(i);
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} vectorEffect="non-scaling-stroke" />;
        })}
        {selected !== null && <circle cx={center(selected).x} cy={center(selected).y} r="0.6" />}
      </svg>

      {[...tuan.map((pr) => ["Tuần", pr] as const), ...triet.map((pr) => ["Triệt", pr] as const)].map(([label, [i, j]], k) => {
        const a = center(i), b = center(j);
        const clamp = (n: number) => Math.max(25, Math.min(75, n));
        return (
          <span key={k} className="e-tt" data-kind={label === "Tuần" ? "tuan" : "triet"} style={{ left: `${clamp((a.x + b.x) / 2)}%`, top: `${clamp((a.y + b.y) / 2)}%` }} title={`${label} án ngữ ${chart.palaces[i].name} và ${chart.palaces[j].name}`}>
            {label}
          </span>
        );
      })}
    </div>
  );
}

function Cell({
  p, chart, mode, layers, rel, layerHoa, luuStars, scopes, scopeName, scopeLabel, minorYear, month, onSelect,
}: {
  p: Palace; chart: Chart; mode: Mode; layers: Layers; rel?: string;
  layerHoa: Map<string, LayerHoa[]>; luuStars: string[];
  scopes: { dh: boolean; th: boolean; ln: boolean };
  scopeName?: string; scopeLabel?: string; minorYear?: string; month?: number;
  onSelect: (i: number) => void;
}) {
  const { row, col } = GRID_POS[p.index];
  const opp = chart.palaces[(p.index + 6) % 12];
  const extra = (s: Star) => (mode === "chinh-tinh" ? layerHoa.get(`${p.index}|${s.name}`) : undefined);
  // Ở chế độ Chính tinh & Tứ Hóa, phụ tinh chỉ hiện khi mang Hóa (gốc hoặc của tầng đang chọn).
  const hoaMinors = [...p.good, ...p.bad, ...p.misc].filter((s) => s.hoa || layerHoa.has(`${p.index}|${s.name}`));
  return (
    <button
      type="button"
      className="e-cell"
      style={{ gridRow: row, gridColumn: col }}
      data-rel={rel ?? ""}
      data-dh={(mode === "van-han" && scopes.dh) || undefined}
      data-th={(mode === "van-han" && scopes.th) || undefined}
      data-ln={(mode === "van-han" && scopes.ln) || undefined}
      aria-pressed={rel === "self"}
      aria-label={`Cung ${p.name}, ${p.stemBranch}, ${p.major.map((s) => s.name).join(", ") || "vô chính diệu"}`}
      onClick={() => onSelect(p.index)}
    >
      <span className="e-top">
        <span className="e-sb">{shortSB(p.stemBranch)}</span>
        {p.decade && <span className="e-dage" title={`Đại hạn ${p.decade.fromAge}–${p.decade.toAge} tuổi`}>{p.decade.fromAge}</span>}
      </span>
      <span className="e-pname">
        <span data-life={p.isLife || undefined}>{p.name}</span>
        {p.isBody && <span className="e-than">Thân</span>}
      </span>

      {layers.major && (
        <span className="e-majors">
          {p.major.length
            ? p.major.map((s) => <StarLine key={s.name} s={s} major extra={extra(s)} />)
            : <span className="e-vcd">Vô chính diệu<small>mượn {opp.major.map((s) => s.name).join(", ") || opp.branch}</small></span>}
        </span>
      )}

      {mode === "du-sao" && (
        <>
          {layers.minor && (p.good.length > 0 || p.bad.length > 0) && (
            <span className="e-cols">
              <span className="e-good">{p.good.map((s) => <StarLine key={s.name} s={s} />)}</span>
              <span className="e-bad">{p.bad.map((s) => <StarLine key={s.name} s={s} />)}</span>
            </span>
          )}
          {layers.misc && (p.misc.length > 0 || luuStars.length > 0) && (
            <span className="e-misc">
              {p.misc.map((s) => <StarLine key={s.name} s={s} />)}
              {luuStars.map((n) => <span key={n} className="e-luu">L. {n.replace(/^Lưu /, "")}</span>)}
            </span>
          )}
        </>
      )}
      {mode === "chinh-tinh" && hoaMinors.length > 0 && (
        <span className="e-misc e-hoa-minors">{hoaMinors.map((s) => <StarLine key={s.name} s={s} extra={layerHoa.get(`${p.index}|${s.name}`)} />)}</span>
      )}

      {mode === "van-han" && scopeName ? (
        <span className="e-foot e-foot-van">
          <span className="e-scope-name"><i>{scopeLabel}</i> {scopeName}</span>
          <span className="e-scope-tags">
            {scopes.dh && <b data-s="dh">Đại hạn</b>}
            {scopes.th && <b data-s="th">Tiểu hạn</b>}
            {scopes.ln && <b data-s="ln">Lưu niên</b>}
          </span>
        </span>
      ) : (
        <span className="e-foot">
          <span className="e-foot-row">
            <span title="Tiểu hạn: năm có chi này đến cung">{minorYear ? `N. ${minorYear}` : ""}</span>
            <b title="Vòng Tràng Sinh">{p.growth}</b>
            <span title="Lưu nguyệt của năm đang xem">{month ? `Tháng ${month}` : ""}</span>
          </span>
          <span className="e-foot-rings" title="Vòng Bác Sĩ · vòng Thái Tuế">{p.scholar} · {p.yearRing}</span>
        </span>
      )}
    </button>
  );
}
