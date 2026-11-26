"use client";

import { GRID_POS, relationsOf, type Chart } from "@/lib/tuvi";
import { StarLine, shortSB } from "./BangSo";
import Term from "./Term";

// Viết tắt tên sao cho bản đồ: "Thiên Cơ" → "T.Cơ", "Tử Vi" → "T.Vi".
const abbr = (n: string) => {
  const w = n.split(" ");
  return w.length > 1 ? `${w[0][0]}.${w[w.length - 1]}` : n;
};

// Điện thoại: lưới 4×4 thu nhỏ làm bản đồ (tên cung, chính tinh viết tắt, dấu Tuần Triệt).
export function BanDo({ chart, selected, onSelect }: { chart: Chart; selected: number | null; onSelect: (i: number) => void }) {
  const rel = selected !== null ? relationsOf(selected) : null;
  return (
    <div className="e-map" role="group" aria-label="Bản đồ 12 cung">
      {chart.palaces.map((p) => {
        const { row, col } = GRID_POS[p.index];
        return (
          <button
            key={p.index}
            type="button"
            className="e-map-cell"
            style={{ gridRow: row, gridColumn: col }}
            data-rel={rel?.get(p.index) ?? ""}
            data-life={p.isLife || undefined}
            aria-pressed={selected === p.index}
            onClick={() => onSelect(p.index)}
          >
            <span className="e-map-name">{p.name}{p.isBody && <i>·T</i>}</span>
            <span className="e-map-stars">{p.major.length ? p.major.map((s) => abbr(s.name)).join(" ") : "VCD"}</span>
            {(p.tuan || p.triet) && (
              <span className="e-map-tt">
                {p.tuan && <b data-kind="tuan">Tuần</b>}
                {p.triet && <b data-kind="triet">Triệt</b>}
              </span>
            )}
          </button>
        );
      })}
      <div className="e-map-center">
        <b>{chart.palaces[chart.lifePalace].major.map((s) => s.name).join(", ") || "Mệnh vô chính diệu"}</b>
        <span>{chart.bureau}</span>
      </div>
    </div>
  );
}

// Thẻ chi tiết một cung (hiện dưới bản đồ trên điện thoại).
export function TheCung({ chart, index, minorYear, month }: { chart: Chart; index: number; minorYear?: string; month?: number }) {
  const p = chart.palaces[index];
  const rel = [...relationsOf(index).entries()].filter(([, r]) => r !== "self");
  const label = { xung: "Xung chiếu", "tam-hop": "Tam hợp", giap: "Giáp" } as const;
  return (
    <section className="e-card-cung" aria-label={`Chi tiết cung ${p.name}`}>
      <header>
        <span className="e-sb">{shortSB(p.stemBranch)}</span>
        <h3>{p.name}{p.isBody && <span className="e-than">Thân</span>}</h3>
        {p.decade && <span className="e-dage">{p.decade.fromAge}–{p.decade.toAge}</span>}
      </header>
      <div className="e-majors">
        {p.major.length ? p.major.map((s) => <StarLine key={s.name} s={s} major />) : <span className="e-vcd"><Term k="Vô chính diệu" /></span>}
      </div>
      {(p.good.length > 0 || p.bad.length > 0) && (
        <div className="e-cols">
          <span className="e-good">{p.good.map((s) => <StarLine key={s.name} s={s} />)}</span>
          <span className="e-bad">{p.bad.map((s) => <StarLine key={s.name} s={s} />)}</span>
        </div>
      )}
      {p.misc.length > 0 && <p className="e-misc">{p.misc.map((s) => s.name).join(" · ")}</p>}
      <p className="e-card-foot">
        {(p.tuan || p.triet) && <><Term k={p.tuan ? "Tuần" : "Triệt"} /> · </>}
        Tràng Sinh {p.growth} · Bác Sĩ {p.scholar} · Thái Tuế {p.yearRing}
        {minorYear && ` · tiểu hạn năm ${minorYear}`}{month && ` · tháng ${month}`}
      </p>
      <ul className="e-card-rel">
        {rel.map(([i, r]) => (
          <li key={i} data-rel={r}>
            <span>{label[r as keyof typeof label]}</span> {chart.palaces[i].name}: {chart.palaces[i].major.map((s) => s.name).join(", ") || "vô chính diệu"}
          </li>
        ))}
      </ul>
    </section>
  );
}
