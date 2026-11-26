"use client";

import type { ReactNode } from "react";
import { GRID_POS, HOA_LABEL, relationsOf, type Chart, type Palace, type Star } from "@/lib/tuvi";

// Lá số 12 cung tự vẽ từ dữ liệu @nhatnguyet/ziwei. Cấu trúc dùng chung, giao diện do CSS từng bản (lớp tv-...).
// Tầng: chính tinh (to, kèm miếu hãm) → Tứ Hóa (nhãn màu) → cát tinh, sát tinh → tạp diệu → ba vòng (dải đáy, gập được).

const BRIGHT_SHORT: Record<string, string> = { "Miếu": "M", "Vượng": "V", "Đắc": "Đ", "Bình": "B", "Hãm": "H" };

export function StarName({ s, major }: { s: Star; major?: boolean }) {
  return (
    <span className={major ? "tv-star tv-star-major" : "tv-star"}>
      <span className="tv-star-name">{s.name}</span>
      {major && s.brightness && (
        <abbr className="tv-bright" data-b={BRIGHT_SHORT[s.brightness] ?? ""} title={s.brightness}>
          {BRIGHT_SHORT[s.brightness] ?? s.brightness}
        </abbr>
      )}
      {s.hoa && <span className={`tv-hoa tv-hoa-${s.hoa}`} title={`Hóa ${HOA_LABEL[s.hoa]}`}>{HOA_LABEL[s.hoa]}</span>}
    </span>
  );
}

function anchor(i: number) {
  const { row, col } = GRID_POS[i];
  const clamp = (n: number) => Math.max(100, Math.min(300, n));
  return { x: clamp(col * 100 - 50), y: clamp(row * 100 - 50) };
}

function center(i: number) {
  const { row, col } = GRID_POS[i];
  return { x: col * 25 - 12.5, y: row * 25 - 12.5 }; // phần trăm
}

// Gom các cung bị Tuần (hoặc Triệt) thành cặp liền nhau để đặt nhãn trên đường giáp ranh.
function pairs(list: number[]) {
  const s = new Set(list);
  const out: [number, number][] = [];
  for (const i of list) {
    const j = (i + 1) % 12;
    if (s.has(j)) out.push([i, j]);
  }
  if (!out.length && list.length === 1) out.push([list[0], list[0]]);
  return out;
}

export default function ChartGrid({
  chart,
  selected,
  onSelect,
  showRings,
  showMisc = true,
  children,
}: {
  chart: Chart;
  selected: number | null;
  onSelect: (i: number) => void;
  showRings: boolean;
  showMisc?: boolean;
  children?: ReactNode; // nội dung ô giữa
}) {
  const rel = selected !== null ? relationsOf(selected) : null;
  const tuan = pairs(chart.palaces.filter((p) => p.tuan).map((p) => p.index));
  const triet = pairs(chart.palaces.filter((p) => p.triet).map((p) => p.index));

  return (
    <div className="tv-chart" data-rings={showRings ? "on" : "off"} data-misc={showMisc ? "on" : "off"} data-has-selection={selected !== null}>
      <div className="tv-grid">
        {chart.palaces.map((p) => (
          <Cell key={p.index} p={p} chart={chart} rel={rel?.get(p.index)} onSelect={onSelect} />
        ))}
        <div className="tv-center">{children}</div>
      </div>

      <svg className="tv-lines" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        {selected !== null && rel && (() => {
          const a = anchor(selected);
          const th = [...rel.entries()].filter(([, r]) => r === "tam-hop").map(([i]) => anchor(i));
          const x = anchor((selected + 6) % 12);
          return (
            <g>
              <polygon className="tv-line-tamhop-fill" points={[a, ...th].map((q) => `${q.x},${q.y}`).join(" ")} />
              {th.map((b, k) => (
                <line key={k} className="tv-line tv-line-tamhop" x1={a.x} y1={a.y} x2={b.x} y2={b.y} vectorEffect="non-scaling-stroke" />
              ))}
              {th.length === 2 && <line className="tv-line tv-line-tamhop" x1={th[0].x} y1={th[0].y} x2={th[1].x} y2={th[1].y} vectorEffect="non-scaling-stroke" />}
              <line className="tv-line tv-line-xung" x1={a.x} y1={a.y} x2={x.x} y2={x.y} vectorEffect="non-scaling-stroke" />
            </g>
          );
        })()}
      </svg>

      {[...tuan.map((pr) => ["Tuần", pr] as const), ...triet.map((pr) => ["Triệt", pr] as const)].map(([label, [i, j]], k) => {
        const a = center(i);
        const b = center(j);
        // Đặt trên đường giáp ranh hai cung, kéo vào mép trong (phía ô giữa) để không đè lên sao.
        const clamp = (n: number) => Math.max(25, Math.min(75, n));
        return (
          <span
            key={k}
            className={`tv-tt-badge tv-tt-${label === "Tuần" ? "tuan" : "triet"}`}
            style={{ left: `${clamp((a.x + b.x) / 2)}%`, top: `${clamp((a.y + b.y) / 2)}%` }}
            title={`${label} án ngữ cung ${chart.palaces[i].name} và ${chart.palaces[j].name}`}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

function Cell({ p, chart, rel, onSelect }: { p: Palace; chart: Chart; rel?: string; onSelect: (i: number) => void }) {
  const { row, col } = GRID_POS[p.index];
  const opp = chart.palaces[(p.index + 6) % 12];
  const isCurrentDecade = chart.currentDecade === p.index;
  return (
    <button
      type="button"
      className="tv-cell"
      style={{ gridRow: row, gridColumn: col }}
      data-rel={rel ?? ""}
      data-life={p.isLife || undefined}
      data-body={p.isBody || undefined}
      data-decade-now={isCurrentDecade || undefined}
      aria-pressed={rel === "self"}
      aria-label={`Cung ${p.name}, ${p.stemBranch}${p.major.length ? `, ${p.major.map((s) => s.name).join(", ")}` : ", vô chính diệu"}`}
      onClick={() => onSelect(p.index)}
    >
      <span className="tv-cell-head">
        <span className="tv-palace-name">{p.name}</span>
        {p.isBody && <span className="tv-body-mark" title="Cung Thân">Thân</span>}
        <span className="tv-stembranch">{p.stemBranch}</span>
      </span>

      <span className="tv-major">
        {p.major.length ? (
          p.major.map((s) => <StarName key={s.name} s={s} major />)
        ) : (
          <span className="tv-vcd" title={`Mượn sao cung ${opp.name}`}>
            Vô chính diệu
            <span className="tv-borrow">mượn {opp.major.map((s) => s.name).join(", ") || opp.branch}</span>
          </span>
        )}
      </span>

      <span className="tv-minor">
        {p.good.map((s) => (
          <span key={s.name} className="tv-good"><StarName s={s} /></span>
        ))}
        {p.bad.map((s) => (
          <span key={s.name} className="tv-bad"><StarName s={s} /></span>
        ))}
      </span>
      <span className="tv-misc">
        {p.misc.map((s) => (
          <span key={s.name} className="tv-misc-star"><StarName s={s} /></span>
        ))}
      </span>

      <span className="tv-rings">
        <span className="tv-ring" title="Vòng Tràng Sinh">{p.growth}</span>
        <span className="tv-ring" title="Vòng Bác Sĩ">{p.scholar}</span>
        <span className="tv-ring" title="Vòng Thái Tuế">{p.yearRing}</span>
      </span>
      {p.decade && (
        <span className="tv-decade" title={`Đại hạn ${p.decade.fromYear}–${p.decade.toYear}`}>
          {p.decade.fromAge}–{p.decade.toAge}
        </span>
      )}
    </button>
  );
}
