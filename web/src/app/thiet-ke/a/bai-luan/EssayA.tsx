"use client";

import Link from "next/link";
import { useChart } from "@/components/tuvi/useChart";
import { StarName } from "@/components/tuvi/ChartGrid";
import { DecadeTable } from "@/components/tuvi/Extras";
import { palaceOrder } from "@/lib/tuvi";
import { essayChapters, headline, THE_TOM_TAT } from "@/lib/mau";
import "../a.css";

export default function EssayA() {
  const { chart, query } = useChart();
  if (!chart) return <p className="a-error">Không lập được lá số với ngày này.</p>;
  const chapters = essayChapters(chart, palaceOrder(chart));
  const [y, m, d] = chart.solarDate.split("-");
  return (
    <div className="tk-a a-essay">
      <article className="a-book">
        <header className="a-book-head">
          <span className="a-seal a-book-seal" aria-hidden="true">Tử<br />Vi</span>
          <p className="a-kicker">Bài luận mẫu</p>
          <h1>Luận giải lá số Tử Vi</h1>
          <p className="a-book-meta">
            Sinh ngày {+d}/{+m}/{y}, giờ {chart.hourName}, {chart.yinYang}. {chart.naYin}, {chart.bureau}.
          </p>
        </header>

        <section className="a-abstract" aria-labelledby="tom-tat">
          <h2 id="tom-tat">Tóm tắt</h2>
          <p className="a-abstract-lead">{headline(chart)}</p>
          <dl>
            {THE_TOM_TAT.map((t) => (
              <div key={t.title}>
                <dt>{t.title}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav className="a-toc" aria-labelledby="muc-luc">
          <h2 id="muc-luc">Mục lục</h2>
          <ol>
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <span>{c.title}</span>
                  <span className="a-toc-stars">{c.palace.major.map((s) => s.name).join(", ") || "vô chính diệu"}</span>
                </a>
              </li>
            ))}
            <li><a href="#dai-han"><span>Bảng đại hạn</span></a></li>
          </ol>
        </nav>

        {chapters.map((c, k) => (
          <section key={c.id} id={c.id} className="a-chapter">
            <p className="a-ch-no">Chương {k + 1}</p>
            <h2>{c.title}</h2>
            <p className="a-ch-stars">
              {c.palace.major.length ? c.palace.major.map((s) => <StarName key={s.name} s={s} major />) : <span className="tv-vcd">Vô chính diệu</span>}
            </p>
            <p className="a-ch-lead">{c.lead}</p>
            {c.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
            <p className="a-basis">Căn cứ: {c.basis}</p>
          </section>
        ))}

        <section id="dai-han" className="a-chapter">
          <h2>Bảng đại hạn</h2>
          <DecadeTable chart={chart} />
        </section>

        <nav className="a-next">
          <Link href={`/thiet-ke/a?${query}`}>Về lá số</Link>
        </nav>
      </article>
    </div>
  );
}
