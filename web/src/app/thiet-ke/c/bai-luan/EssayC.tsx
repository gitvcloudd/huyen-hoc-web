"use client";

import Link from "next/link";
import { useChart } from "@/components/tuvi/useChart";
import { StarName } from "@/components/tuvi/ChartGrid";
import { DecadeTable } from "@/components/tuvi/Extras";
import { palaceOrder } from "@/lib/tuvi";
import { essayChapters, headline, THE_TOM_TAT } from "@/lib/mau";
import "../c.css";
import "./essay-c.css";

export default function EssayC() {
  const { chart, query } = useChart();
  if (!chart) return <p className="c-error">Không lập được lá số với ngày này.</p>;
  const chapters = essayChapters(chart, palaceOrder(chart));
  const [y, m, d] = chart.solarDate.split("-");
  return (
    <div className="tk-c ce">
      <header className="c-top ce-top">
        <Link href={`/thiet-ke/c?${query}`} className="c-brand">Tử Vi <span>bản lai</span></Link>
        <Link href={`/thiet-ke/c?${query}`} className="ce-back">Về lá số</Link>
      </header>

      <header className="ce-cover">
        <p className="ce-issue">Bài luận mẫu · sinh {+d}/{+m}/{y}, giờ {chart.hourName}</p>
        <h1>{chart.palaces[chart.lifePalace].major.map((s) => s.name).join(" và ") || "Mệnh vô chính diệu"}</h1>
        <p className="ce-deck">{headline(chart)}</p>
        <p className="ce-meta">{chart.yinYang}, {chart.naYin}, {chart.bureau}. Âm lịch {chart.lunar.day}/{chart.lunar.month} năm {chart.yearPillar}.</p>
      </header>

      <section className="ce-abstract" aria-label="Tóm tắt">
        {THE_TOM_TAT.map((t) => (
          <div key={t.title}>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </div>
        ))}
      </section>

      <nav className="ce-toc" aria-labelledby="ce-toc-title">
        <h2 id="ce-toc-title">Trong bài này</h2>
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>
                <span className="ce-toc-name">{c.title}</span>
                <span className="ce-toc-stars">{c.palace.major.map((s) => s.name).join(", ") || "vô chính diệu"}</span>
              </a>
            </li>
          ))}
          <li><a href="#dai-han"><span className="ce-toc-name">Bảng đại hạn</span></a></li>
        </ol>
      </nav>

      {chapters.map((c, k) => (
        <article key={c.id} id={c.id} className="ce-chapter">
          <header className="ce-ch-head">
            <span className="ce-ch-no">{String(k + 1).padStart(2, "0")}</span>
            <div>
              <h2>{c.title}</h2>
              <p className="ce-ch-stars">
                {c.palace.major.length ? c.palace.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">Vô chính diệu</span>}
              </p>
            </div>
          </header>
          <div className="ce-ch-body">
            <div className="ce-text">
              {c.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
            </div>
            <aside className="ce-margin">
              <blockquote className="ce-pull">{c.lead}</blockquote>
              <p className="ce-basis"><span>Căn cứ</span>{c.basis}</p>
            </aside>
          </div>
        </article>
      ))}

      <section id="dai-han" className="ce-chapter ce-decades">
        <header className="ce-ch-head">
          <span className="ce-ch-no">{String(chapters.length + 1).padStart(2, "0")}</span>
          <div><h2>Bảng đại hạn</h2></div>
        </header>
        <DecadeTable chart={chart} />
      </section>
    </div>
  );
}
