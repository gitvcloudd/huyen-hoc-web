"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BirthForm from "@/components/tuvi/BirthForm";
import ChartGrid from "@/components/tuvi/ChartGrid";
import PalaceList from "@/components/tuvi/PalaceList";
import PalaceDetail from "@/components/tuvi/PalaceDetail";
import { AspectRadar, ChartFacts, Legend } from "@/components/tuvi/Extras";
import { useChart } from "@/components/tuvi/useChart";
import { palaceOrder } from "@/lib/tuvi";
import { aspectScores, essayChapters, headline, THE_TOM_TAT } from "@/lib/mau";
import "./c.css";

export default function DesignC() {
  const { input, chart, selected, setSelected, apply, query } = useChart();
  const [rings, setRings] = useState(false);
  const [misc, setMisc] = useState(true);
  const [mview, setMview] = useState<"list" | "grid">("list");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSelected]);

  const chapters = chart ? essayChapters(chart, palaceOrder(chart)) : [];

  return (
    <div className="tk-c" data-mview={mview} data-drawer={selected !== null}>
      <header className="c-top">
        <Link href="/thiet-ke" className="c-brand">Tử Vi <span>bản lai</span></Link>
      </header>

      <section className="c-intro">
        <div className="c-intro-text">
          <h1>Lá số và bài luận Tử Vi</h1>
          <p>Nhập ngày giờ sinh. Lá số hiện ngay, bấm từng cung để đọc kỹ, rồi đọc bài luận trọn vẹn ở cuối trang.</p>
        </div>
        <div className="c-form">
          <BirthForm key={query} initial={input} onSubmit={apply} />
        </div>
      </section>

      {!chart ? (
        <p className="c-error">Không lập được lá số với ngày này. Kiểm lại ngày, tháng và năm.</p>
      ) : (
        <>
          <section className="c-summary" aria-label="Tóm tắt">
            <div className="c-summary-main">
              <p className="c-label">Tóm tắt</p>
              <p className="c-headline">{headline(chart)}</p>
              <ul className="c-insights">
                {THE_TOM_TAT.map((t) => (
                  <li key={t.title}>
                    <h2>{t.title}</h2>
                    <p>{t.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <AspectRadar data={aspectScores(chart)} onPick={setSelected} />
          </section>

          <section className="c-chart-sec" aria-label="Lá số">
            <div className="c-tools">
              <div className="tv-mtoggle c-seg" role="radiogroup" aria-label="Cách xem lá số">
                <button type="button" role="radio" aria-checked={mview === "list"} onClick={() => setMview("list")}>Danh sách</button>
                <button type="button" role="radio" aria-checked={mview === "grid"} onClick={() => setMview("grid")}>Lưới</button>
              </div>
              <label><input type="checkbox" checked={misc} onChange={(e) => setMisc(e.target.checked)} /> Tạp diệu</label>
              <label><input type="checkbox" checked={rings} onChange={(e) => setRings(e.target.checked)} /> Ba vòng sao</label>
            </div>
            <ChartGrid chart={chart} selected={selected} onSelect={(i) => setSelected(i === selected ? null : i)} showRings={rings} showMisc={misc}>
              <div className="c-center">
                <p className="c-center-life">Mệnh</p>
                <p className="c-center-stars">{chart.palaces[chart.lifePalace].major.map((s) => s.name).join(", ") || "Vô chính diệu"}</p>
                <ChartFacts chart={chart} />
              </div>
            </ChartGrid>
            <PalaceList chart={chart} selected={selected} onSelect={setSelected} />
            <div className="c-legend"><Legend /></div>
          </section>

          <aside className="c-drawer tv-sheet" data-open={selected !== null} aria-hidden={selected === null}>
            {selected !== null && <PalaceDetail chart={chart} index={selected} onClose={() => setSelected(null)} />}
          </aside>

          <section className="c-teaser" aria-labelledby="c-teaser-title">
            <p className="c-teaser-kicker">Bài luận</p>
            <h2 id="c-teaser-title">Mười hai cung, đọc lần lượt từ Mệnh</h2>
            <p className="c-teaser-deck">Bài luận trình bày như một số tạp chí: tóm tắt, mục lục, mỗi cung một chương, cuối bài là bảng đại hạn.</p>
            <ol className="c-teaser-toc">
              {chapters.map((c) => (
                <li key={c.id}>
                  <Link href={`/thiet-ke/c/bai-luan?${query}#${c.id}`}>
                    <span className="c-toc-name">{c.title}</span>
                    <span className="c-toc-stars">{c.palace.major.map((s) => s.name).join(", ") || "vô chính diệu"}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link className="c-teaser-cta" href={`/thiet-ke/c/bai-luan?${query}`}>Đọc bài luận</Link>
          </section>
        </>
      )}
    </div>
  );
}
