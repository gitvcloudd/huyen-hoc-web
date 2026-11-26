"use client";

import { palaceOrder, type Chart } from "@/lib/tuvi";
import { StarName } from "./ChartGrid";

// Dạng danh sách cung cho điện thoại: mỗi dòng một cung, bắt đầu từ Mệnh.
export default function PalaceList({ chart, selected, onSelect }: { chart: Chart; selected: number | null; onSelect: (i: number) => void }) {
  return (
    <ol className="tv-plist">
      {palaceOrder(chart).map((p) => (
        <li key={p.index}>
          <button type="button" className="tv-prow" aria-pressed={selected === p.index} data-life={p.isLife || undefined} onClick={() => onSelect(p.index)}>
            <span className="tv-prow-head">
              <span className="tv-palace-name">{p.name}</span>
              {p.isBody && <span className="tv-body-mark">Thân</span>}
              <span className="tv-stembranch">{p.stemBranch}</span>
              {p.tuan && <span className="tv-tt-inline tv-tt-tuan">Tuần</span>}
              {p.triet && <span className="tv-tt-inline tv-tt-triet">Triệt</span>}
              {p.decade && <span className="tv-decade">{p.decade.fromAge}–{p.decade.toAge}</span>}
            </span>
            <span className="tv-major">
              {p.major.length ? p.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">Vô chính diệu</span>}
            </span>
            <span className="tv-minor">
              {p.good.map((s) => <span key={s.name} className="tv-good"><StarName s={s} /></span>)}
              {p.bad.map((s) => <span key={s.name} className="tv-bad"><StarName s={s} /></span>)}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}
