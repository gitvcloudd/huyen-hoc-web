"use client";

import { HOA_LABEL, type Chart } from "@/lib/tuvi";

// Biểu đồ lục giác các mặt đời sống (điểm mẫu).
export function AspectRadar({ data, onPick }: { data: { label: string; score: number; palace: number }[]; onPick?: (i: number) => void }) {
  const R = 80;
  const pt = (k: number, r: number) => {
    const a = (Math.PI * 2 * k) / data.length - Math.PI / 2;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  };
  const ring = (f: number) => data.map((_, k) => pt(k, R * f).join(",")).join(" ");
  return (
    <figure className="tv-radar">
      <svg viewBox="-30 -10 260 220" role="img" aria-label="Biểu đồ các mặt đời sống, điểm mẫu">
        {[0.25, 0.5, 0.75, 1].map((f) => <polygon key={f} className="tv-radar-ring" points={ring(f)} />)}
        {data.map((_, k) => {
          const [x, y] = pt(k, R);
          return <line key={k} className="tv-radar-axis" x1={100} y1={100} x2={x} y2={y} />;
        })}
        <polygon className="tv-radar-shape" points={data.map((d, k) => pt(k, (R * d.score) / 100).join(",")).join(" ")} />
        {data.map((d, k) => {
          const [x, y] = pt(k, R + 16);
          return (
            <text
              key={d.label}
              className="tv-radar-label"
              x={x}
              y={y}
              textAnchor={x < 95 ? "end" : x > 105 ? "start" : "middle"}
              dominantBaseline="middle"
              onClick={() => onPick?.(d.palace)}
              style={{ cursor: onPick ? "pointer" : undefined }}
            >
              {d.label}
            </text>
          );
        })}
      </svg>
      <figcaption>Điểm mẫu, chưa phải kết quả luận.</figcaption>
    </figure>
  );
}

export function DecadeTable({ chart, onPick }: { chart: Chart; onPick?: (i: number) => void }) {
  return (
    <table className="tv-decades">
      <thead>
        <tr>
          <th scope="col">Tuổi</th>
          <th scope="col">Năm</th>
          <th scope="col">Cung</th>
          <th scope="col">Chính tinh</th>
        </tr>
      </thead>
      <tbody>
        {chart.decades.map((d) => {
          const p = chart.palaces[d.palaceIndex];
          const hoa = p.major.filter((s) => s.hoa).map((s) => `${s.name} hóa ${HOA_LABEL[s.hoa!]}`);
          return (
            <tr key={d.order} data-now={chart.currentDecade === d.palaceIndex || undefined}>
              <td>{d.fromAge}–{d.toAge}</td>
              <td>{d.fromYear}–{d.toYear}</td>
              <td>
                {onPick ? <button type="button" onClick={() => onPick(d.palaceIndex)}>{d.palace}</button> : d.palace}
              </td>
              <td>
                {d.majorStars.join(", ") || "vô chính diệu"}
                {hoa.length > 0 && <span className="tv-dec-hoa"> · {hoa.join(", ")}</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function ChartFacts({ chart }: { chart: Chart }) {
  const l = chart.lunar;
  const [y, m, d] = chart.solarDate.split("-");
  return (
    <dl className="tv-facts">
      <dt>Dương lịch</dt><dd>{`${+d}/${+m}/${y}`}</dd>
      <dt>Âm lịch</dt><dd>{`${l.day}/${l.month}${l.leap ? " nhuận" : ""}, năm ${chart.yearPillar}`}</dd>
      <dt>Giờ</dt><dd>{`${chart.hourName} (${chart.hourRange})`}</dd>
      <dt>Âm dương</dt><dd>{chart.yinYang}</dd>
      <dt>Bản mệnh</dt><dd>{chart.naYin}</dd>
      <dt>Cục</dt><dd>{chart.bureau}</dd>
    </dl>
  );
}

export function Legend() {
  return (
    <ul className="tv-legend">
      <li><span className="tv-hoa tv-hoa-loc">Lộc</span><span className="tv-hoa tv-hoa-quyen">Quyền</span><span className="tv-hoa tv-hoa-khoa">Khoa</span><span className="tv-hoa tv-hoa-ky">Kỵ</span> Tứ Hóa</li>
      <li><span className="tv-leg-line tv-leg-solid" /> Tam hợp</li>
      <li><span className="tv-leg-line tv-leg-dash" /> Xung chiếu</li>
      <li><span className="tv-leg-giap" /> Hai cung giáp</li>
      <li>M V Đ B H: Miếu, Vượng, Đắc, Bình, Hãm</li>
    </ul>
  );
}
