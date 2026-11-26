"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import BirthForm from "@/components/tuvi/BirthForm";
import ChartGrid from "@/components/tuvi/ChartGrid";
import PalaceList from "@/components/tuvi/PalaceList";
import PalaceDetail from "@/components/tuvi/PalaceDetail";
import { AspectRadar, Legend } from "@/components/tuvi/Extras";
import { useChart } from "@/components/tuvi/useChart";
import { aspectScores, headline, THE_TOM_TAT } from "@/lib/mau";
import "./b.css";

export default function DesignB() {
  const { input, chart, selected, setSelected, apply, query } = useChart();
  const [rings, setRings] = useState(false);
  const [misc, setMisc] = useState(false);
  const [mview, setMview] = useState<"list" | "grid">("list");
  const params = useSearchParams();
  const [formOpen, setFormOpen] = useState(() => !params.get("d"));

  const [y, m, d] = chart?.solarDate.split("-") ?? [];
  return (
    <div className="tk-b" data-mview={mview}>
      <header className="b-top">
        <Link href="/thiet-ke" className="b-mark">Lá số</Link>
        {chart && (
          <button type="button" className="b-who" aria-expanded={formOpen} onClick={() => setFormOpen((o) => !o)}>
            {+d}/{+m}/{y}, giờ {chart.hourName}, {input.gender === "male" ? "Nam" : "Nữ"}
            <span className="b-who-edit">{formOpen ? "Đóng" : "Sửa"}</span>
          </button>
        )}
      </header>

      {formOpen && (
        <section className="b-form" aria-label="Nhập ngày giờ sinh">
          <BirthForm key={query} initial={input} onSubmit={(i) => { apply(i); setFormOpen(false); }} />
        </section>
      )}

      {!chart ? (
        <p className="b-error">Không lập được lá số với ngày này. Kiểm lại ngày, tháng và năm.</p>
      ) : (
        <main className="b-app">
          <div className="b-left">
            <div className="b-tools">
              <div className="tv-mtoggle b-seg" role="radiogroup" aria-label="Cách xem lá số">
                <button type="button" role="radio" aria-checked={mview === "list"} onClick={() => setMview("list")}>Danh sách</button>
                <button type="button" role="radio" aria-checked={mview === "grid"} onClick={() => setMview("grid")}>Lưới</button>
              </div>
              <label className="b-switch"><input type="checkbox" role="switch" checked={misc} onChange={(e) => setMisc(e.target.checked)} /> Tạp diệu</label>
              <label className="b-switch"><input type="checkbox" role="switch" checked={rings} onChange={(e) => setRings(e.target.checked)} /> Ba vòng sao</label>
            </div>
            <ChartGrid chart={chart} selected={selected} onSelect={(i) => setSelected(i === selected ? null : i)} showRings={rings} showMisc={misc}>
              <div className="b-center">
                <p className="b-center-big">{chart.palaces[chart.lifePalace].major.map((s) => s.name).join(" · ") || "Vô chính diệu"}</p>
                <p className="b-center-sub">Mệnh ở {chart.palaces[chart.lifePalace].branch}, Thân ở {chart.palaces[chart.bodyPalace].name}</p>
                <p className="b-center-sub">{chart.naYin} · {chart.bureau}</p>
                <p className="b-center-sub">Âm lịch {chart.lunar.day}/{chart.lunar.month} năm {chart.yearPillar}</p>
              </div>
            </ChartGrid>
            <PalaceList chart={chart} selected={selected} onSelect={setSelected} />
            <div className="b-legend"><Legend /></div>
          </div>

          <aside className="b-right">
            <div className="tv-sheet b-sheet" data-open={selected !== null}>
              {selected !== null && <PalaceDetail chart={chart} index={selected} onClose={() => setSelected(null)} />}
            </div>
            {selected === null && (
              <div className="b-summary">
                <h1 className="b-headline">{headline(chart)}</h1>
                <AspectRadar data={aspectScores(chart)} onPick={setSelected} />
                <ul className="b-notes">
                  {THE_TOM_TAT.map((t) => (
                    <li key={t.title}>
                      <h2>{t.title}</h2>
                      <p>{t.text}</p>
                    </li>
                  ))}
                </ul>
                <Link className="b-cta" href={`/thiet-ke/b/bai-luan?${query}`}>Đọc bài luận đầy đủ</Link>
                <p className="b-hint">Bấm một cung trên lá số, hoặc một mặt trên biểu đồ, để xem chi tiết.</p>
              </div>
            )}
          </aside>
        </main>
      )}
    </div>
  );
}
