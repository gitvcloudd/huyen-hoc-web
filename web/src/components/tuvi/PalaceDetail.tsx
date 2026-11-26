"use client";

import { relationsOf, type Chart } from "@/lib/tuvi";
import { rulesFor } from "@/lib/mau";
import { StarName } from "./ChartGrid";
import ChatBox from "./ChatBox";

const REL_LABEL = { xung: "Xung chiếu", "tam-hop": "Tam hợp", giap: "Giáp" } as const;

// Khung chi tiết một cung: sao, hội sao, các luật khớp (đoạn mẫu), ô chat.
export default function PalaceDetail({ chart, index, onClose }: { chart: Chart; index: number; onClose?: () => void }) {
  const p = chart.palaces[index];
  const rel = [...relationsOf(index).entries()].filter(([, r]) => r !== "self") as [number, keyof typeof REL_LABEL][];
  const order: (keyof typeof REL_LABEL)[] = ["xung", "tam-hop", "giap"];
  rel.sort((a, b) => order.indexOf(a[1]) - order.indexOf(b[1]));
  const rules = rulesFor(chart, p);

  return (
    <section className="tv-detail" aria-labelledby={`d-${index}`}>
      <header className="tv-detail-head">
        <h2 id={`d-${index}`}>
          Cung {p.name}
          {p.isBody && <span className="tv-body-mark">Thân</span>}
        </h2>
        <p className="tv-detail-sub">
          {p.stemBranch}
          {p.decade && ` · đại hạn ${p.decade.fromAge}–${p.decade.toAge} tuổi (${p.decade.fromYear}–${p.decade.toYear})`}
          {p.tuan && " · gặp Tuần"}
          {p.triet && " · gặp Triệt"}
        </p>
        {onClose && <button type="button" className="tv-close" onClick={onClose} aria-label="Đóng khung chi tiết">Đóng</button>}
      </header>

      <div className="tv-detail-main">
      <div className="tv-detail-stars">
        <div className="tv-major">
          {p.major.length ? p.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">Vô chính diệu</span>}
        </div>
        {(p.good.length > 0 || p.bad.length > 0) && (
          <p className="tv-minor">
            {p.good.map((s) => <span key={s.name} className="tv-good"><StarName s={s} /></span>)}
            {p.bad.map((s) => <span key={s.name} className="tv-bad"><StarName s={s} /></span>)}
          </p>
        )}
        {p.misc.length > 0 && <p className="tv-misc">{p.misc.map((s) => s.name).join(", ")}</p>}
        <p className="tv-rings-line">Tràng Sinh: {p.growth} · Bác Sĩ: {p.scholar} · Thái Tuế: {p.yearRing}</p>
      </div>

      <h3>Hội sao</h3>
      <table className="tv-rel-table">
        <tbody>
          {rel.map(([i, r]) => {
            const q = chart.palaces[i];
            return (
              <tr key={i} data-rel={r}>
                <th scope="row">{REL_LABEL[r]}</th>
                <td>
                  <span className="tv-rel-palace">{q.name}</span>{" "}
                  {q.major.length ? q.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">vô chính diệu</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      <div className="tv-detail-side">
      <h3>Các luật khớp</h3>
      <p className="tv-sample-note">Đoạn mẫu, nguồn sách giả định. Bộ khớp luật thật sẽ thay phần này.</p>
      <ol className="tv-rules">
        {rules.map((r, k) => (
          <li key={k}>
            <p>{r.text}</p>
            <p className="tv-rule-meta">
              <span className="tv-level" data-level={r.level}>{r.level}</span> {r.source}
            </p>
          </li>
        ))}
      </ol>

      <h3>Hỏi thêm</h3>
      <ChatBox key={index} palaceName={p.name} />
      </div>
    </section>
  );
}
