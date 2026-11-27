"use client";

import { useState, type FormEvent } from "react";
import { findPatterns } from "@nhatnguyet/ziwei";
import { palaceOrder, type Chart } from "@/lib/tuvi";
import { rulesFor } from "@/lib/mau";
import { aspects, reading, THREE_CARDS } from "../e/noi-dung";
import Term from "../e/Term";
import type { Van } from "../e/van";
import { Hoa } from "./LaSo";
import { starTable } from "./du-lieu";

export const SECTIONS = [
  { id: "tong-luan", label: "Tổng luận" },
  { id: "luan-cung", label: "Luận 12 cung" },
  { id: "cach-cuc", label: "Cách cục" },
  { id: "van-han", label: "Vận hạn" },
  { id: "bang-sao", label: "Bảng sao" },
  { id: "hoi-ai", label: "Hỏi AI" },
];

function Hexagon({ chart }: { chart: Chart }) {
  const data = aspects(chart);
  const R = 92, C = 150;
  const pt = (k: number, r: number) => {
    const a = (Math.PI * 2 * k) / data.length - Math.PI / 2;
    return [Math.round((C + r * Math.cos(a)) * 100) / 100, Math.round((C + r * Math.sin(a)) * 100) / 100] as const;
  };
  const poly = (f: (k: number) => number) => data.map((_, k) => pt(k, f(k)).join(",")).join(" ");
  return (
    <figure className="e2-hex">
      <svg viewBox="0 0 300 300" role="img" aria-label="Lục giác sáu mặt">
        {[1, 0.75, 0.5, 0.25].map((f) => <polygon key={f} className="e2-hex-ring" points={poly(() => R * f)} />)}
        {data.map((_, k) => { const [x, y] = pt(k, R); return <line key={k} className="e2-hex-ring" x1={C} y1={C} x2={x} y2={y} />; })}
        <polygon className="e2-hex-shape" points={poly((k) => R * data[k].value)} />
      </svg>
      {data.map((d, k) => {
        const [x, y] = pt(k, R + 36);
        return (
          <span key={d.key} className="e2-hex-l" style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%` }}>
            <b>{d.label}</b><span>{d.star}</span>
          </span>
        );
      })}
      <figcaption>Độ mạnh tương đối suy từ sao, không phải điểm số.</figcaption>
    </figure>
  );
}

function Chat() {
  const [msgs, setMsgs] = useState<{ who: "ban" | "may"; text: string }[]>([]);
  const [text, setText] = useState("");
  const ask = (q: string) => {
    if (!q.trim()) return;
    setMsgs((m) => [...m, { who: "ban", text: q.trim() }, { who: "may", text: "Câu hỏi đã được ghi lại. Phần trả lời sẽ có ở bản sau." }]);
    setText("");
  };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); };
  return (
    <div className="e2-chat">
      {msgs.length === 0 ? (
        <div className="e2-chips">
          {["Năm nay nên để ý điều gì?", "Đại hạn này hợp làm gì?", "Cung Phu Thê nói gì?"].map((q) => <button key={q} type="button" onClick={() => ask(q)}>{q}</button>)}
        </div>
      ) : (
        <ul className="e2-chat-log" aria-live="polite">{msgs.map((m, i) => <li key={i} data-who={m.who}>{m.text}</li>)}</ul>
      )}
      <form onSubmit={submit}>
        <label className="e2-sr" htmlFor="e2-ask">Câu hỏi về lá số</label>
        <input id="e2-ask" value={text} onChange={(e) => setText(e.target.value)} placeholder="Hỏi thêm về lá số…" />
        <button type="submit">Gửi</button>
      </form>
    </div>
  );
}

export default function Luan({ chart, van, months, nowYear }: { chart: Chart; van: Van; months: { month: number; index: number }[]; nowYear: number }) {
  const life = chart.palaces[chart.lifePalace];
  const r = reading(chart, life, true);
  const patterns = findPatterns(chart.raw);
  const rows = starTable(chart);
  const dec = van.decade;

  return (
    <div className="e2-luan">
      <section id="tong-luan" className="e2-sec">
        <h2>Tổng luận</h2>
        <blockquote className="e2-tone">{r.tone}</blockquote>
        <p className="e2-lead">{r.summary}</p>
        <div className="e2-three">
          {THREE_CARDS.map((c) => <article key={c.title}><h3>{c.title}</h3><p>{c.text}</p></article>)}
        </div>
        <div className="e2-tl-grid">
          <Hexagon chart={chart} />
          <div className="e2-gon">
            <h3>Bản gọn</h3>
            <p>{r.overview}</p>
            <ul>{r.advice.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="luan-cung" className="e2-sec">
        <h2>Luận 12 cung</h2>
        {palaceOrder(chart).map((p) => {
          const rp = reading(chart, p, false);
          return (
            <article key={p.index} id={`cung-${p.index}`} className="e2-cung" data-palace={p.index}>
              <header>
                <h3>Cung {p.name}{p.isBody && <span className="e2-than">Thân</span>}</h3>
                <span className="e2-mono">{p.stemBranch}{p.decade && ` · ${p.decade.fromAge}–${p.decade.toAge} tuổi`}</span>
                {(p.tuan || p.triet) && <span className="e2-tt-inline">{p.tuan ? "Tuần" : "Triệt"}</span>}
              </header>
              <dl className="e2-cung-stars">
                <div><dt>Chính tinh</dt><dd className="e2-c-maj">{p.major.length ? p.major.map((s) => <span key={s.name}>{s.name} <small>{s.brightness}</small>{s.hoa && <Hoa kind={s.hoa} />}</span>) : <Term k="Vô chính diệu" />}</dd></div>
                {p.good.length > 0 && <div><dt>Cát tinh</dt><dd className="e2-c-good">{p.good.map((s) => s.name).join(", ")}</dd></div>}
                {p.bad.length > 0 && <div><dt>Sát tinh</dt><dd className="e2-c-bad">{p.bad.map((s) => s.name).join(", ")}</dd></div>}
                {p.misc.length > 0 && <div><dt>Tạp diệu</dt><dd className="e2-c-misc">{p.misc.map((s) => s.name).join(", ")}</dd></div>}
                <div><dt>Vòng sao</dt><dd className="e2-c-ring">{p.growth} · {p.scholar} · {p.yearRing}</dd></div>
              </dl>
              <p className="e2-cung-lead">{rp.summary}</p>
              <ol className="e2-points">
                {rulesFor(chart, p).map((x, i) => (
                  <li key={i}>
                    <span>{x.text}</span>
                    <span className="e2-src"><span className="e2-lv" data-lv={x.level}>{x.level}</span> 〔{x.source}〕</span>
                  </li>
                ))}
              </ol>
            </article>
          );
        })}
      </section>

      <section id="cach-cuc" className="e2-sec">
        <h2>Cách cục trong lá số</h2>
        {patterns.length ? (
          <ul className="e2-cc">
            {patterns.map((x) => (
              <li key={x.name}>
                <h3>{x.name} <span className="e2-mono">cung {x.palace}</span></h3>
                <p>{x.condition}. {x.description}</p>
                {x.quote && <blockquote lang="zh">{x.quote}</blockquote>}
              </li>
            ))}
          </ul>
        ) : <p>Lá số chưa khớp cách cục nào có tên trong sách.</p>}
      </section>

      <section id="van-han" className="e2-sec">
        <h2>Vận hạn</h2>
        <div className="e2-vh">
          <article>
            <h3>Đại hạn đang chạy</h3>
            {dec ? (
              <>
                <p className="e2-big">{dec.fromAge}–{dec.toAge} tuổi · cung {chart.palaces[dec.palaceIndex].name} <span className="e2-mono">{dec.stemBranch}</span></p>
                <p>Tứ Hóa đại hạn: {dec.transformations.map((t) => <span key={t.kind} className="e2-hoa-line"><Hoa kind={t.kind} layer="dai-han" /> {t.star} → {chart.palaces[t.palaceIndex].name}</span>)}</p>
                <p>Đoạn mẫu luận đại hạn: chỗ thuận, chỗ cần để ý trong mười năm này.</p>
              </>
            ) : <p>Chưa vào đại hạn đầu.</p>}
          </article>
          <article>
            <h3>Năm {van.year}</h3>
            <p className="e2-big">Lưu niên ở cung {chart.palaces[van.luu.palaceIndex].name} <span className="e2-mono">{van.luu.stemBranch}</span></p>
            <p>Tiểu hạn ở cung {chart.palaces[van.minor.palaceIndex].name}. Tứ Hóa năm: {van.luu.transformations.map((t) => <span key={t.kind} className="e2-hoa-line"><Hoa kind={t.kind} layer="luu-nien" /> {t.star} → {chart.palaces[t.palaceIndex].name}</span>)}</p>
            <p>Sao lưu: {van.luu.stars.map((s) => `${s.name} (${chart.palaces[s.palaceIndex].name})`).join(", ")}.</p>
          </article>
        </div>
        <h3 className="e2-sub">Mười hai tháng năm {nowYear}</h3>
        <ol className="e2-months">
          {months.map((m) => (
            <li key={m.month}><b>Tháng {m.month}</b><span>{chart.palaces[m.index].name}</span><small>{chart.palaces[m.index].major.map((s) => s.name).join(", ") || "vô chính diệu"}</small></li>
          ))}
        </ol>
      </section>

      <section id="bang-sao" className="e2-sec">
        <h2>Bảng sao đầy đủ</h2>
        <div className="e2-table-wrap">
          <table className="e2-table">
            <thead><tr><th>Cung</th><th>Sao</th><th>Miếu hãm</th><th>Loại</th></tr></thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={i} data-first={i === 0 || rows[i - 1].palace.index !== x.palace.index || undefined}>
                  <td>{i === 0 || rows[i - 1].palace.index !== x.palace.index ? <><b>{x.palace.name}</b> <span className="e2-mono">{x.palace.stemBranch}</span></> : ""}</td>
                  <td data-kind={x.kind}>{x.name}{x.hoa && <span className="e2-mono"> · {x.hoa}</span>}</td>
                  <td>{x.brightness}</td>
                  <td>{x.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="hoi-ai" className="e2-sec">
        <h2>Hỏi AI</h2>
        <Chat />
      </section>
    </div>
  );
}
