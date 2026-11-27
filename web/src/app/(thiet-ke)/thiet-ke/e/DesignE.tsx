"use client";

// Bản E: hiện đại kiểu Ouranic, nội dung lối Việt. Yêu cầu: docs/YEU_CAU_BAN_E_KIEU_OURANIC.md
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { dayPillar } from "@nhatnguyet/am-lich";
import { buildChart, fourPillars, HOA_LABEL, inputFromQuery, menhChu, thanChu, type BirthInput, type Chart, type HoaKind } from "@/lib/tuvi";
import BangSo, { type Layers, type Mode } from "./BangSo";
import { BanDo, TheCung } from "./BanDo";
import KhungPhai from "./KhungPhai";
import NhapLieu, { labelOf, saveRecent, useRecent } from "./NhapLieu";
import Term from "./Term";
import { tabOfPalace } from "./noi-dung";
import { footLabels, vanOf, yearStemBranch, type Level } from "./van";
import "./e.css";

// Mặc định: lá số đã đối chiếu với Ouranic (26/10/1998, 13:00, nam).
const DEFAULT_INPUT: BirthInput = { calendar: "solar", year: 1998, month: 10, day: 26, timeMode: "clock", time: "13:00", gender: "male" };

export default function DesignE() {
  const params = useSearchParams();
  const router = useRouter();
  const go = (q: string) => router.push(`/thiet-ke/e${q ? `?${q}` : ""}`);

  if (!params.get("d")) {
    return (
      <div className="tk-e">
        <TopBrand />
        <NhapLieu initial={DEFAULT_INPUT} onSubmit={go} />
      </div>
    );
  }
  return <ChartView key={params.toString()} params={params} go={go} />;
}

function TopBrand() {
  return <header className="e-brand"><Link href="/thiet-ke">Tử Vi</Link><span>bản E</span></header>;
}

function ChartView({ params, go }: { params: URLSearchParams; go: (q: string) => void }) {
  const input = useMemo(() => inputFromQuery(params), [params]);
  const chart = useMemo<Chart | null>(() => { try { return buildChart(input); } catch { return null; } }, [input]);
  const ten = params.get("ten") ?? "";
  const unknownHour = params.get("kb") === "1";
  const nowYear = new Date().getFullYear();

  const [level, setLevel] = useState<Level>("ban-menh");
  const [year, setYear] = useState(nowYear);
  const [mode, setMode] = useState<Mode>("du-sao");
  const [layers, setLayers] = useState<Layers>({ major: true, minor: true, misc: true });
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState("tong-quan");
  const [panel, setPanel] = useState<"phan-tich" | "hoi-ai">("phan-tich");
  const recent = useRecent();

  // Lá số đang mở vào danh sách gần đây (chỉ lưu trên máy người xem).
  useEffect(() => {
    saveRecent({ q: params.toString(), ten, label: labelOf(input, unknownHour) });
  }, [params, ten, input, unknownHour]);

  const van = useMemo(() => (chart ? vanOf(chart, year) : null), [chart, year]);
  const foot = useMemo(() => (chart ? footLabels(chart, year) : null), [chart, year]);

  if (!chart || !van || !foot) {
    return (
      <div className="tk-e"><TopBrand /><p className="e-error e-pad">Không lập được lá số với ngày này. <button type="button" onClick={() => go("")}>Nhập lại</button></p></div>
    );
  }

  const birthYear = chart.lunar.year;
  const age = (y: number) => y - birthYear + 1;
  const decadeOfYear = (y: number) => chart.decades.find((d) => age(y) >= d.fromAge && age(y) <= d.toAge) ?? null;
  const curDecade = decadeOfYear(nowYear);
  const selDecade = decadeOfYear(year) ?? chart.decades[0];
  const decadeYears = Array.from({ length: 10 }, (_, k) => birthYear + selDecade.fromAge - 1 + k);

  const pick = (i: number) => {
    const next = selected === i ? null : i;
    setSelected(next);
    if (next !== null) { setTab(tabOfPalace(chart.palaces[next].name)); setPanel("phan-tich"); }
  };
  const pickDecade = (fromAge: number, toAge: number) => {
    setLevel("dai-han");
    if (!(age(year) >= fromAge && age(year) <= toAge)) setYear(birthYear + fromAge - 1);
  };
  const pickYear = (y: number) => { setYear(y); setLevel("luu-nien"); };

  const day = dayPillar(chart.solarDate, { lang: "vi" });
  const pillars = fourPillars(chart, day.stemIndex, day.label);
  const [sy, sm, sd] = chart.solarDate.split("-");
  const title = ten || `${+sd}/${+sm}/${sy}`;

  return (
    <div className="tk-e">
      <header className="e-bar">
        <button type="button" className="e-back" onClick={() => go("")}>‹ Quay lại</button>
        <details className="e-switch">
          <summary><b>{title}</b> <span>{input.gender === "male" ? "Nam" : "Nữ"}</span></summary>
          <ul>
            {recent.map((r) => (
              <li key={r.q}><button type="button" onClick={() => go(r.q)} aria-current={r.q === params.toString() || undefined}><b>{r.ten || r.label.split(",")[0]}</b><span>{r.label}</span></button></li>
            ))}
            <li><button type="button" onClick={() => go("")}><b>Lập lá số mới</b></button></li>
          </ul>
        </details>
        <nav className="e-levels" aria-label="Tầng thời gian">
          <button type="button" aria-pressed={level === "ban-menh"} onClick={() => setLevel("ban-menh")}>Bản mệnh</button>
          <button type="button" aria-pressed={level === "dai-han"} onClick={() => setLevel("dai-han")} title="Vận mười năm">
            Đại hạn {van.decade ? `${van.decade.fromAge}–${van.decade.toAge}` : ""}
          </button>
          <button type="button" aria-pressed={level === "tieu-han"} onClick={() => setLevel("tieu-han")} title="Hạn từng năm theo chi năm sinh">Tiểu hạn {year}</button>
          <button type="button" aria-pressed={level === "luu-nien"} onClick={() => setLevel("luu-nien")} title="Năm đang xét, kèm Tứ Hóa và sao lưu của năm">Lưu niên {year}</button>
          <button type="button" disabled title="Sắp có">Lưu nguyệt</button>
          <button type="button" disabled title="Sắp có">Lưu nhật</button>
        </nav>
      </header>

      <main className="e-main">
        <section className="e-left" aria-label="Lá số">
          <div className="e-desk">
            <BangSo chart={chart} mode={mode} layers={layers} level={level} van={van} foot={foot} selected={selected} onSelect={pick}>
              <div className="e-center-in">
                <p className="e-center-t">Lá số Tử Vi</p>
                <p className="e-center-name">{title}</p>
                <p>{chart.yinYang} · <Term k="Cục">{chart.bureau}</Term> · {chart.naYin}</p>
                <dl className="e-pillars">
                  {["Năm", "Tháng", "Ngày", "Giờ"].map((k, i) => <div key={k}><dt>{k}</dt><dd>{pillars[i]}</dd></div>)}
                </dl>
                <p><Term k="Mệnh chủ" /> {menhChu(chart)} · <Term k="Thân chủ" /> {thanChu(chart)}</p>
                <p className="e-center-time">
                  Dương lịch {+sd}/{+sm}/{sy} {unknownHour ? "" : input.timeMode === "clock" ? input.time : ""} · Âm lịch {chart.lunar.day}/{chart.lunar.month}{chart.lunar.leap ? " nhuận" : ""}
                  <br />Giờ {chart.hourName} ({chart.hourRange}){unknownHour && " · chưa rõ giờ, tạm lập giờ Tý"}
                </p>
                {curDecade && <p className="e-pill-now">Đại hạn hiện tại {curDecade.fromAge}–{curDecade.toAge} · {curDecade.palace}</p>}
                <p className="e-center-legend">
                  {(["loc", "quyen", "khoa", "ky"] as HoaKind[]).map((k) => <span key={k} className="e-hoa" data-hoa={k} data-layer="goc">{HOA_LABEL[k]}</span>)}
                  <span>Tứ Hóa gốc năm {chart.yearPillar}</span>
                </p>
              </div>
            </BangSo>

            <div className="e-modes" role="radiogroup" aria-label="Chế độ xem">
              {([["du-sao", "Đủ sao"], ["chinh-tinh", "Chính tinh & Tứ Hóa"], ["van-han", "Vận hạn"]] as [Mode, string][]).map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k)}>{l}</button>
              ))}
            </div>
            {mode === "chinh-tinh" && (
              <p className="e-mode-note">
                Ô đặc: <Term k="Tứ Hóa" /> gốc. Ô viền có chữ ĐH, TH, LN: Tứ Hóa của tầng đang chọn
                {level === "ban-menh" ? " (chọn Đại hạn, Tiểu hạn hoặc Lưu niên ở thanh trên để hiện)." : "."} Không vẽ mũi tên phi hóa (lối Khâm Thiên).
              </p>
            )}
            {mode === "van-han" && (
              <p className="e-mode-note">
                <b data-s="dh">Đại hạn</b> <b data-s="th">Tiểu hạn</b> <b data-s="ln">Lưu niên</b> được tô theo tầng đang chọn; chân cung ghi tên cung theo hạn.
                {level === "ban-menh" && " Chọn một tầng ở thanh trên hoặc bấm thẻ đại hạn, lưu niên bên dưới."}
              </p>
            )}
          </div>

          <div className="e-mob">
            <BanDo chart={chart} selected={selected} onSelect={pick} />
            {selected !== null
              ? <TheCung chart={chart} index={selected} minorYear={foot.minorYear[selected]} month={foot.month[selected]} />
              : <p className="e-note e-mob-hint">Chạm vào một cung trên bản đồ để xem chi tiết.</p>}
          </div>

          <div className="e-runs">
            <div className="e-run">
              <p className="e-run-h"><b>Đại hạn</b> <span>bấm để chọn, thẻ đang chọn tô xanh</span></p>
              <ol className="e-cards">
                {chart.decades.map((d) => (
                  <li key={d.order}>
                    <button type="button" aria-pressed={selDecade.order === d.order && level !== "ban-menh"} data-now={curDecade?.order === d.order || undefined} onClick={() => pickDecade(d.fromAge, d.toAge)}>
                      <b>{d.fromAge}–{d.toAge}</b><span>{chart.palaces[d.palaceIndex].stemBranch}</span><small>{d.palace}</small>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="e-run">
              <p className="e-run-h"><b>Lưu niên</b> <span>mười năm của đại hạn {selDecade.fromAge}–{selDecade.toAge}</span></p>
              <ol className="e-cards e-cards-year">
                {decadeYears.map((y) => (
                  <li key={y}>
                    <button type="button" aria-pressed={year === y && level === "luu-nien"} data-now={y === nowYear || undefined} onClick={() => pickYear(y)}>
                      <b>{y}</b><span>{age(y)} tuổi</span><small>{yearStemBranch(y)}</small>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="e-run e-run-off"><p className="e-run-h"><b>Lưu nguyệt</b> <span>sắp có</span></p></div>
            <div className="e-run e-run-off"><p className="e-run-h"><b>Lưu nhật</b> <span>sắp có</span></p></div>
            <div className="e-layers" role="group" aria-label="Tầng sao">
              {([["major", "Chính tinh 14"], ["minor", "Phụ tinh, sát tinh"], ["misc", "Tạp diệu"]] as [keyof Layers, string][]).map(([k, l]) => (
                <label key={k}><input type="checkbox" checked={layers[k]} onChange={(e) => setLayers({ ...layers, [k]: e.target.checked })} /> {l}</label>
              ))}
            </div>
          </div>
        </section>

        <section className="e-right-col" aria-label="Phân tích">
          <KhungPhai chart={chart} tab={tab} onTab={setTab} panel={panel} onPanel={setPanel} onPickPalace={pick} van={van} level={level} />
        </section>
      </main>
    </div>
  );
}
