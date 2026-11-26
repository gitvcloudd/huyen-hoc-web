"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BirthForm from "@/components/tuvi/BirthForm";
import ChartGrid from "@/components/tuvi/ChartGrid";
import PalaceList from "@/components/tuvi/PalaceList";
import PalaceDetail from "@/components/tuvi/PalaceDetail";
import { ChartFacts, Legend } from "@/components/tuvi/Extras";
import { useChart } from "@/components/tuvi/useChart";
import "./a.css";

export default function DesignA() {
  const { input, chart, selected, setSelected, apply, query } = useChart();
  const [rings, setRings] = useState(false);
  const [misc, setMisc] = useState(true);
  const [mview, setMview] = useState<"list" | "grid">("list");
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selected !== null && window.matchMedia("(min-width: 761px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selected]);

  return (
    <div className="tk-a" data-mview={mview}>
      <header className="a-mast">
        <p className="a-kicker">Lối Nam phái, an sao theo Tân Biên</p>
        <h1>Lá số Tử Vi</h1>
        <span className="a-seal a-seal-lg" aria-hidden="true">Tử<br />Vi</span>
      </header>

      <section className="a-form" aria-label="Nhập ngày giờ sinh">
        <BirthForm key={query} initial={input} onSubmit={apply} submitLabel="An sao" />
      </section>

      {!chart ? (
        <p className="a-error">Không lập được lá số với ngày này. Kiểm lại ngày, tháng và năm.</p>
      ) : (
        <>
          <div className="a-toolbar">
            <div className="tv-mtoggle a-seg" role="radiogroup" aria-label="Cách xem lá số">
              <button type="button" role="radio" aria-checked={mview === "list"} onClick={() => setMview("list")}>Danh sách cung</button>
              <button type="button" role="radio" aria-checked={mview === "grid"} onClick={() => setMview("grid")}>Lưới 12 cung</button>
            </div>
            <label><input type="checkbox" checked={misc} onChange={(e) => setMisc(e.target.checked)} /> Tạp diệu</label>
            <label><input type="checkbox" checked={rings} onChange={(e) => setRings(e.target.checked)} /> Ba vòng Tràng Sinh, Bác Sĩ, Thái Tuế</label>
          </div>

          <div className="a-board">
            <ChartGrid chart={chart} selected={selected} onSelect={(i) => setSelected(i === selected ? null : i)} showRings={rings} showMisc={misc}>
              <div className="a-center">
                <p className="a-center-title">Thiên bàn</p>
                <ChartFacts chart={chart} />
                <p className="a-center-note">Bấm vào một cung để xem tam phương tứ chính.</p>
              </div>
            </ChartGrid>
            <PalaceList chart={chart} selected={selected} onSelect={setSelected} />
          </div>
          <div className="a-legend"><Legend /></div>

          <div ref={detailRef} className="a-sheet tv-sheet" data-open={selected !== null}>
            {selected !== null ? (
              <PalaceDetail chart={chart} index={selected} onClose={() => setSelected(null)} />
            ) : (
              <p className="a-empty">Chọn một cung trên lá số để mở tờ chi tiết.</p>
            )}
          </div>

          <nav className="a-next">
            <Link href={`/thiet-ke/a/bai-luan?${query}`}>Đọc bài luận mẫu</Link>
            <Link href="/thiet-ke">Ba bản thiết kế</Link>
          </nav>
        </>
      )}
    </div>
  );
}
