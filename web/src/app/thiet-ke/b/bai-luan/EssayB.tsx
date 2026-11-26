"use client";

import Link from "next/link";
import { useChart } from "@/components/tuvi/useChart";
import { StarName } from "@/components/tuvi/ChartGrid";
import { AspectRadar, DecadeTable } from "@/components/tuvi/Extras";
import { palaceOrder } from "@/lib/tuvi";
import { aspectScores, essayChapters, headline, THE_TOM_TAT } from "@/lib/mau";
import "../b.css";
import "./essay-b.css";

export default function EssayB() {
  const { chart, query } = useChart();
  if (!chart) return <p className="b-error">Không lập được lá số với ngày này.</p>;
  const chapters = essayChapters(chart, palaceOrder(chart));
  const [y, m, d] = chart.solarDate.split("-");
  return (
    <div className="tk-b">
      <header className="b-top">
        <Link href={`/thiet-ke/b?${query}`} className="b-mark">Lá số</Link>
        <span className="b-who-static">{+d}/{+m}/{y}, giờ {chart.hourName}</span>
      </header>

      <div className="be-wrap">
        <nav className="be-toc" aria-label="Mục lục">
          <p className="be-toc-title">Mục lục</p>
          <ol>
            <li><a href="#tom-tat">Tóm tắt</a></li>
            {chapters.map((c) => (
              <li key={c.id}><a href={`#${c.id}`}>{c.title}</a></li>
            ))}
            <li><a href="#dai-han">Đại hạn</a></li>
          </ol>
        </nav>

        <article className="be-main">
          <section id="tom-tat" className="be-hero">
            <p className="be-eyebrow">Bài luận mẫu</p>
            <h1>{headline(chart)}</h1>
            <div className="be-hero-grid">
              <AspectRadar data={aspectScores(chart)} />
              <ul className="b-notes">
                {THE_TOM_TAT.map((t) => (
                  <li key={t.title}>
                    <h2>{t.title}</h2>
                    <p>{t.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {chapters.map((c) => (
            <section key={c.id} id={c.id} className="be-chapter">
              <header>
                <h2>{c.title}</h2>
                <span className="be-sb">{c.palace.stemBranch}</span>
              </header>
              <p className="be-stars">
                {c.palace.major.length ? c.palace.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">Vô chính diệu</span>}
              </p>
              {c.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
              <p className="be-basis">{c.basis}</p>
            </section>
          ))}

          <section id="dai-han" className="be-chapter">
            <header><h2>Đại hạn</h2></header>
            <ol className="be-timeline" aria-hidden="true">
              {chart.decades.map((dd) => (
                <li key={dd.order} data-now={chart.currentDecade === dd.palaceIndex || undefined} title={`${dd.fromAge}–${dd.toAge}: ${dd.palace}`}>
                  <span>{dd.fromAge}</span>
                </li>
              ))}
            </ol>
            <DecadeTable chart={chart} />
          </section>
        </article>
      </div>
    </div>
  );
}
