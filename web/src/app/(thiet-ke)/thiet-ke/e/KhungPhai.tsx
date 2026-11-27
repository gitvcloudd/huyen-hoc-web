"use client";

import { findPatterns } from "@nhatnguyet/ziwei";
import { HOA_LABEL, relationsOf, type Chart } from "@/lib/tuvi";
import { rulesFor } from "@/lib/mau";
import ChatBox from "@/components/tuvi/ChatBox";
import { aspects, reading, TABS, THREE_CARDS } from "./noi-dung";
import { StarLine } from "./BangSo";
import Term from "./Term";
import { LEVEL_SHORT, type Level, type Van } from "./van";

function Hexagon({ chart, onPick }: { chart: Chart; onPick: (palace: number) => void }) {
  const data = aspects(chart);
  const R = 92, C = 150;
  const pt = (k: number, r: number) => {
    const a = (Math.PI * 2 * k) / data.length - Math.PI / 2;
    return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
  };
  const poly = (f: (k: number) => number) => data.map((_, k) => pt(k, f(k)).join(",")).join(" ");
  return (
    <figure className="e-hex">
      <svg viewBox="0 0 300 300" role="img" aria-label="Lục giác sáu mặt: độ mạnh tương đối suy từ sao">
        {[1, 0.75, 0.5, 0.25].map((f) => <polygon key={f} className="e-hex-ring" points={poly(() => R * f)} />)}
        {data.map((_, k) => { const [x, y] = pt(k, R); return <line key={k} className="e-hex-axis" x1={C} y1={C} x2={x} y2={y} />; })}
        <polygon className="e-hex-shape" points={poly((k) => R * data[k].value)} />
        {data.map((d, k) => { const [x, y] = pt(k, R * d.value); return <circle key={d.key} className="e-hex-dot" cx={x} cy={y} r="3.2" />; })}
      </svg>
      {data.map((d, k) => {
        const [x, y] = pt(k, R + 34);
        return (
          <button
            key={d.key}
            type="button"
            className="e-hex-label"
            style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%` }}
            onClick={() => d.palace !== undefined && onPick(d.palace)}
            disabled={d.palace === undefined}
          >
            <b>{d.label}</b>
            <span>{d.star}</span>
          </button>
        );
      })}
      <figcaption>Độ mạnh tương đối suy từ sao (độ sáng, cát sát, Tứ Hóa), không phải điểm số.</figcaption>
    </figure>
  );
}

function Fold({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="e-fold" open={open}>
      <summary>{title}</summary>
      <div className="e-fold-b">{children}</div>
    </details>
  );
}

export default function KhungPhai({
  chart, tab, onTab, panel, onPanel, onPickPalace, van, level,
}: {
  chart: Chart;
  tab: string;
  onTab: (id: string) => void;
  panel: "phan-tich" | "hoi-ai";
  onPanel: (p: "phan-tich" | "hoi-ai") => void;
  onPickPalace: (i: number) => void;
  van: Van;
  level: Level;
}) {
  const def = TABS.find((t) => t.id === tab) ?? TABS[0];
  const isOverview = !def.palace;
  const p = chart.palaces.find((x) => x.name === (def.palace ?? "Mệnh"))!;
  const r = reading(chart, p, isOverview);
  const life = chart.palaces[chart.lifePalace];
  const body = chart.palaces[chart.bodyPalace];
  const patterns = findPatterns(chart.raw);
  const myPatterns = isOverview ? patterns : patterns.filter((x) => x.palaceIndex === p.index);
  const rules = rulesFor(chart, p);
  const rel = [...relationsOf(p.index).entries()].filter(([, k]) => k !== "self");
  const relLabel = { xung: "Xung chiếu", "tam-hop": "Tam hợp", giap: "Giáp" } as const;
  const layerScope = level === "dai-han" ? van.decade : level === "tieu-han" ? van.minor : level === "luu-nien" ? van.luu : null;

  // Tứ Hóa gốc: tìm sao mang Hóa trên lá số.
  const natalHoa = chart.palaces.flatMap((q) => [...q.major, ...q.good, ...q.bad, ...q.misc].filter((s) => s.hoa).map((s) => ({ kind: s.hoa!, star: s.name, palace: q.name })));
  const order = ["loc", "quyen", "khoa", "ky"];
  natalHoa.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));

  return (
    <div className="e-right">
      <div className="e-panel-switch" role="tablist" aria-label="Khung phải">
        <button type="button" role="tab" aria-selected={panel === "phan-tich"} onClick={() => onPanel("phan-tich")}>Phân tích lá số</button>
        <button type="button" role="tab" aria-selected={panel === "hoi-ai"} onClick={() => onPanel("hoi-ai")}>Hỏi AI</button>
      </div>

      {panel === "hoi-ai" ? (
        <div className="e-ai">
          <p className="e-note">Chat chưa nối AI. Khi nối, câu hỏi sẽ gửi kèm lá số, tầng thời gian đang chọn và các luật khớp.</p>
          <ChatBox palaceName={p.name} suggestions={["Năm nay nên để ý điều gì?", `Cung ${p.name} mạnh ở đâu?`, "Đại hạn này hợp làm gì?"]} />
        </div>
      ) : (
        <>
          <div className="e-tabs" role="tablist" aria-label="Chủ đề">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => onTab(t.id)}>{t.label}</button>
            ))}
          </div>

          <div className="e-chips">
            <span className="e-chip e-chip-main">
              Chính tinh thủ {isOverview ? "Mệnh" : p.name}
              {(isOverview ? life : p).major.map((s) => <b key={s.name}> · {s.name}</b>)}
              {!(isOverview ? life : p).major.length && <b> · vô chính diệu</b>}
            </span>
            {myPatterns[0] && <span className="e-chip"><Term k="Cách cục">{myPatterns[0].name}</Term></span>}
            {myPatterns.length > 0 && <span className="e-chip e-chip-ghost">{myPatterns.length} cách cục trong sách</span>}
          </div>

          <h1 className="e-headline">{r.headline}</h1>
          <p className="e-summary">{r.summary}</p>

          {isOverview ? (
            <>
              <Hexagon chart={chart} onPick={onPickPalace} />
              <div className="e-three">
                {THREE_CARDS.map((c) => (
                  <article key={c.title}><h3>{c.title}</h3><p>{c.text}</p></article>
                ))}
              </div>
            </>
          ) : (
            <div className="e-palace-stars">
              <div className="e-majors">{p.major.length ? p.major.map((s) => <StarLine key={s.name} s={s} major />) : <span className="e-vcd"><Term k="Vô chính diệu" /></span>}</div>
              {(p.good.length > 0 || p.bad.length > 0) && (
                <div className="e-cols">
                  <span className="e-good">{p.good.map((s) => <StarLine key={s.name} s={s} />)}</span>
                  <span className="e-bad">{p.bad.map((s) => <StarLine key={s.name} s={s} />)}</span>
                </div>
              )}
            </div>
          )}

          <section className="e-layer">
            <h2>Tổng quan</h2>
            <p>{r.overview}</p>
            <h2>Lời khuyên</h2>
            <ul className="e-advice">{r.advice.map((a) => <li key={a}>{a}</li>)}</ul>
            <h2>Một câu định giọng</h2>
            <blockquote className="e-tone">{r.tone}</blockquote>
            <h2>Luận điểm chính</h2>
            <ol className="e-points">
              {r.points.map((pt) => <li key={pt.text}>{pt.text} <cite>〔{pt.cite}〕</cite></li>)}
            </ol>
            <h2>Suy luận chính</h2>
            <p>{r.reasoning}</p>
            <p className="e-terms">〔Từ ngữ〕 {r.terms.map((t, i) => <span key={t}>{i > 0 && " · "}<Term k={t} /></span>)}</p>
          </section>

          <div className="e-folds">
            <Fold title="Căn cứ">
              <p className="e-note">Các luật khớp với {isOverview ? "cung Mệnh" : `cung ${p.name}`}. Đoạn mẫu, nguồn sách giả định; bộ khớp luật thật sẽ thay.</p>
              <ul className="e-rules">
                {rules.map((x, i) => (
                  <li key={i}>
                    <q>{x.text}</q>
                    <span className="e-rule-meta"><span className="e-level" data-level={x.level}>{x.level}</span> {x.source}</span>
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title="Cung Thân">
              <p><Term k="Cung Thân" /> đóng ở {body.name} ({body.stemBranch}), có {body.major.map((s) => s.name).join(", ") || "vô chính diệu"}. Đoạn mẫu về hậu vận.</p>
            </Fold>
            <Fold title="Diễn giải lá số">
              <p>{chart.yinYang}, {chart.naYin}, <Term k="Cục">{chart.bureau}</Term>. Mệnh ở {life.stemBranch}. Đoạn mẫu giải thích các thông số này.</p>
            </Fold>
            <Fold title="Tam phương tứ chính">
              <table className="e-rel">
                <tbody>
                  {rel.map(([i, k]) => (
                    <tr key={i}>
                      <th scope="row">{relLabel[k as keyof typeof relLabel]}</th>
                      <td>{chart.palaces[i].name}</td>
                      <td>{chart.palaces[i].major.map((s) => <StarLine key={s.name} s={s} major />)}{!chart.palaces[i].major.length && <span className="e-vcd">vô chính diệu</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Fold>
            <Fold title="Đường đi của Tứ Hóa">
              <ul className="e-hoa-path">
                {natalHoa.map((h) => <li key={h.kind + h.star}><span className="e-hoa" data-hoa={h.kind} data-layer="goc">{HOA_LABEL[h.kind]}</span> {h.star} → {h.palace} <small>(gốc, năm {chart.yearPillar})</small></li>)}
                {layerScope && level !== "ban-menh" && layerScope.transformations.map((t) => (
                  <li key={`l${t.kind}`}><span className="e-hoa" data-hoa={t.kind} data-layer={level}><i>{LEVEL_SHORT[level]}</i>{HOA_LABEL[t.kind]}</span> {t.star} → {chart.palaces[t.palaceIndex].name} <small>({LEVEL_SHORT[level]} {layerScope.stemBranch})</small></li>
                ))}
              </ul>
            </Fold>
            <Fold title="Xuất xứ kinh điển">
              {myPatterns.length ? (
                <ul className="e-classic">
                  {myPatterns.map((x) => (
                    <li key={x.name}>
                      <b>{x.name}</b>: {x.condition}. {x.description}
                      {x.quote && <blockquote lang="zh">{x.quote}</blockquote>}
                    </li>
                  ))}
                </ul>
              ) : <p>Cung này chưa khớp cách cục nào có tên trong sách.</p>}
            </Fold>
            <Fold title="Lưu ý rủi ro">
              <p>Đoạn mẫu. Lá số cho xu hướng; hoàn cảnh sống quyết định hình thức. Phần chưa kiểm ngoài mẫu chỉ nói ở mức xu hướng.</p>
            </Fold>
          </div>
        </>
      )}
    </div>
  );
}
