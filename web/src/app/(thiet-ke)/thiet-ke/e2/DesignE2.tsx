"use client";

// Bản E2: hình ảnh "mực son" trên nền trắng, tương tác của bản D, cấu trúc trang tử vi Việt cuộn dọc.
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { dayPillar } from "@nhatnguyet/am-lich";
import { findPatterns, yearlyLuck } from "@nhatnguyet/ziwei";
import { buildChart, fourPillars, GRID_POS, inputFromQuery, menhChu, relationsOf, thanChu, type BirthInput, type Chart } from "@/lib/tuvi";
import NhapLieu, { labelOf, saveRecent } from "../e/NhapLieu";
import { footLabels, vanOf, yearStemBranch, type Level } from "../e/van";
import LaSo, { Dial, type Filters, type Mode } from "./LaSo";
import Luan, { SECTIONS } from "./Luan";
import { menhCuc, thuanNghich } from "./du-lieu";
import "../e/e.css";
import "./e2.css";

const DEFAULT_INPUT: BirthInput = { calendar: "solar", year: 1998, month: 10, day: 26, timeMode: "clock", time: "13:00", gender: "male" };

export default function DesignE2() {
  const params = useSearchParams();
  const router = useRouter();
  const go = (q: string) => router.push(`/thiet-ke/e2${q ? `?${q}` : ""}`);
  if (!params.get("d")) {
    return (
      <div className="tk-e">
        <header className="e-brand"><Link href="/thiet-ke">Tử Vi</Link><span>bản E2</span></header>
        <NhapLieu initial={DEFAULT_INPUT} onSubmit={go} />
      </div>
    );
  }
  return <View key={params.toString()} params={params} go={go} />;
}

const abbr = (n: string) => { const w = n.split(" "); return w.length > 1 ? `${w[0][0]}.${w[w.length - 1]}` : n; };

function View({ params, go }: { params: URLSearchParams; go: (q: string) => void }) {
  const input = useMemo(() => inputFromQuery(params), [params]);
  const chart = useMemo<Chart | null>(() => { try { return buildChart(input); } catch { return null; } }, [input]);
  const ten = params.get("ten") ?? "";
  const unknownHour = params.get("kb") === "1";
  const nowYear = new Date().getFullYear();

  const [level, setLevel] = useState<Level>("ban-menh");
  const [year, setYear] = useState(nowYear);
  const [mode, setMode] = useState<Mode>("du-sao");
  const [filters, setFilters] = useState<Filters>({ major: true, minor: true, misc: true, rings: true });
  const [selected, setSelected] = useState<number | null>(null);
  const [activeSec, setActiveSec] = useState("tong-luan");
  const [readingPalace, setReadingPalace] = useState<number | null>(null);
  const [inLuan, setInLuan] = useState(false);

  useEffect(() => { saveRecent({ q: params.toString(), ten, label: labelOf(input, unknownHour) }); }, [params, ten, input, unknownHour]);

  // Theo dõi cuộn: mục đang đọc, cung đang đọc, đã vào phần luận chưa.
  useEffect(() => {
    const secs = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const o1 = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActiveSec(vis.target.id);
    }, { rootMargin: "-20% 0px -70% 0px" });
    secs.forEach((s) => o1.observe(s));
    const o2 = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setReadingPalace(Number((e.target as HTMLElement).dataset.palace));
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll<HTMLElement>(".e2-cung").forEach((el) => o2.observe(el));
    const luan = document.querySelector(".e2-body");
    const o3 = new IntersectionObserver(([e]) => setInLuan(e.isIntersecting && e.boundingClientRect.top < window.innerHeight * 0.5), { threshold: [0, 0.05, 0.5, 1] });
    if (luan) o3.observe(luan);
    const onScroll = () => { const t = luan?.getBoundingClientRect(); if (t) setInLuan(t.top < window.innerHeight * 0.4 && t.bottom > window.innerHeight * 0.4); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { o1.disconnect(); o2.disconnect(); o3.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [chart]);

  const van = useMemo(() => (chart ? vanOf(chart, year) : null), [chart, year]);
  const foot = useMemo(() => (chart ? footLabels(chart, year) : null), [chart, year]);
  const months = useMemo(() => (chart ? yearlyLuck(chart.raw, year).months.map((m) => ({ month: m.month, index: m.index })) : []), [chart, year]);
  const vanNow = useMemo(() => (chart ? vanOf(chart, nowYear) : null), [chart, nowYear]);

  if (!chart || !van || !foot || !vanNow) {
    return <div className="tk-e2"><p className="e2-pad">Không lập được lá số với ngày này. <button type="button" onClick={() => go("")}>Nhập lại</button></p></div>;
  }

  const birthYear = chart.lunar.year;
  const age = (y: number) => y - birthYear + 1;
  const decOf = (y: number) => chart.decades.find((d) => age(y) >= d.fromAge && age(y) <= d.toAge) ?? null;
  const curDec = decOf(nowYear);
  const selDec = decOf(year) ?? chart.decades[0];
  const decYears = Array.from({ length: 10 }, (_, k) => birthYear + selDec.fromAge - 1 + k);
  const pickDecade = (order: number) => {
    const d = chart.decades.find((x) => x.order === order)!;
    setLevel("dai-han");
    if (!(age(year) >= d.fromAge && age(year) <= d.toAge)) setYear(birthYear + d.fromAge - 1);
  };
  const pickYear = (y: number) => { setYear(y); setLevel("luu-nien"); };
  const pick = (i: number) => setSelected(selected === i ? null : i);
  const jump = (i: number) => document.getElementById(`cung-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const day = dayPillar(chart.solarDate, { lang: "vi" });
  const pillars = fourPillars(chart, day.stemIndex, day.label);
  const [sy, sm, sd] = chart.solarDate.split("-");
  const title = ten || `${+sd}/${+sm}/${sy}`;
  const mc = menhCuc(chart);
  const tn = thuanNghich(chart);
  const body = chart.palaces[chart.bodyPalace];
  const patterns = findPatterns(chart.raw);
  const tuan = chart.palaces.filter((p) => p.tuan).map((p) => p.name);
  const triet = chart.palaces.filter((p) => p.triet).map((p) => p.name);
  const mapRel = selected !== null ? relationsOf(selected) : null;

  const center = (
    <div className="e2-center-in">
      <Dial chart={chart} selected={level === "ban-menh" ? -1 : selDec.order} nowAge={age(nowYear)} onPick={pickDecade} />
      <div className="e2-core">
        <p className="e2-core-t">{title}</p>
        <dl className="e2-pillars">
          {["Năm", "Tháng", "Ngày", "Giờ"].map((k, i) => <div key={k}><dt>{k}</dt><dd>{pillars[i]}</dd></div>)}
        </dl>
        <p>{chart.bureau} · {chart.yinYang}</p>
        <p>Mệnh chủ {menhChu(chart)} · Thân chủ {thanChu(chart)}</p>
        <p className="e2-core-dh">{level === "ban-menh" ? "Bấm một vạch trên vòng để xem đại hạn" : `Đại hạn ${selDec.fromAge}–${selDec.toAge} · ${selDec.palace}`}</p>
      </div>
    </div>
  );

  return (
    <div className="tk-e2">
      <header className="e2-bar">
        <Link href="/thiet-ke" className="e2-brand">Tử Vi</Link>
        <h1>{title}</h1>
        <span className="e2-mono e2-bar-meta">{input.gender === "male" ? "Nam" : "Nữ"} · {chart.hourName} ({chart.hourRange}){unknownHour && " · chưa rõ giờ"}</span>
        <button type="button" className="e2-bar-btn" onClick={() => go("")}>Lập lá số khác</button>
      </header>

      <div className="e2-top">
        <section className="e2-chart-wrap" aria-label="Lá số">
          <div className="e2-desk">
            <LaSo chart={chart} mode={mode} filters={filters} level={level} van={van} foot={foot} selected={selected} onSelect={pick}>{center}</LaSo>
          </div>
          <div className="e2-mob">
            <div className="e2-map">
              {chart.palaces.map((p) => {
                const { row, col } = GRID_POS[p.index];
                return (
                  <button key={p.index} type="button" style={{ gridRow: row, gridColumn: col }} data-rel={mapRel?.get(p.index) ?? ""} aria-pressed={selected === p.index} onClick={() => pick(p.index)}>
                    <b data-life={p.isLife || undefined}>{p.name}</b>
                    <span>{p.major.map((s) => abbr(s.name)).join(" ") || "VCD"}</span>
                    {(p.tuan || p.triet) && <i>{p.tuan ? "Tuần" : "Triệt"}</i>}
                  </button>
                );
              })}
              <div className="e2-map-c"><b>{chart.bureau}</b><span className="e2-mono">{pillars.join(" · ")}</span></div>
            </div>
            {selected !== null && (() => {
              const p = chart.palaces[selected];
              return (
                <div className="e2-map-card">
                  <p><b>Cung {p.name}</b> <span className="e2-mono">{p.stemBranch}</span></p>
                  <p className="e2-c-maj">{p.major.map((s) => `${s.name} (${s.brightness})`).join(", ") || "Vô chính diệu"}</p>
                  {p.good.length > 0 && <p className="e2-c-good">{p.good.map((s) => s.name).join(", ")}</p>}
                  {p.bad.length > 0 && <p className="e2-c-bad">{p.bad.map((s) => s.name).join(", ")}</p>}
                  <button type="button" onClick={() => jump(selected)}>Đọc luận cung {p.name}</button>
                </div>
              );
            })()}
          </div>
        </section>

        <aside className="e2-info" aria-label="Thông tin nhanh">
          <dl>
            <div><dt>Bản mệnh</dt><dd>{chart.naYin}</dd></div>
            <div><dt>Cục</dt><dd>{chart.bureau}</dd></div>
            <div><dt>Mệnh và Cục</dt><dd><span data-tone={mc.tone}>{mc.rel}</span> <small>({mc.menh} – {mc.cuc})</small></dd></div>
            <div><dt>Âm dương</dt><dd><span data-tone={tn.thuan ? "thuan" : "nghich"}>{tn.thuan ? "Thuận lý" : "Nghịch lý"}</span> <small>{tn.text.split(":")[0]}</small></dd></div>
            <div><dt>Mệnh chủ</dt><dd>{menhChu(chart)}</dd></div>
            <div><dt>Thân chủ</dt><dd>{thanChu(chart)}</dd></div>
            <div><dt>Thân cư</dt><dd>{body.name} <small className="e2-mono">{body.stemBranch}</small></dd></div>
            <div><dt>Tuần</dt><dd>{tuan.join(", ") || "Không"}</dd></div>
            <div><dt>Triệt</dt><dd>{triet.join(", ") || "Không"}</dd></div>
            <div className="e2-wide"><dt>Cách cục</dt><dd className="e2-cc-chips">{patterns.length ? patterns.map((x) => <span key={x.name}>{x.name}</span>) : "Chưa thấy"}</dd></div>
            <div className="e2-wide"><dt>Đại hạn hiện tại</dt><dd>{curDec ? <>{curDec.fromAge}–{curDec.toAge} tuổi · {curDec.palace} <small className="e2-mono">{chart.palaces[curDec.palaceIndex].stemBranch}</small></> : "Chưa vào"}</dd></div>
            <div className="e2-wide"><dt>Lưu niên {nowYear}</dt><dd>{chart.palaces[vanNow.luu.palaceIndex].name} <small className="e2-mono">{vanNow.luu.stemBranch}</small> · tiểu hạn ở {chart.palaces[vanNow.minor.palaceIndex].name}</dd></div>
          </dl>
          <div className="e2-ctl">
            <p className="e2-ctl-h">Tầng thời gian</p>
            <div className="e2-seg" role="radiogroup" aria-label="Tầng thời gian">
              {([["ban-menh", "Bản mệnh"], ["dai-han", "Đại hạn"], ["tieu-han", "Tiểu hạn"], ["luu-nien", `Lưu niên ${year}`]] as [Level, string][]).map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={level === k} onClick={() => setLevel(k)}>{l}</button>
              ))}
            </div>
            <p className="e2-ctl-h">Chế độ xem</p>
            <div className="e2-seg" role="radiogroup" aria-label="Chế độ xem">
              {([["du-sao", "Đủ sao"], ["chinh-tinh", "Chính tinh & Tứ Hóa"], ["van-han", "Vận hạn"]] as [Mode, string][]).map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k)}>{l}</button>
              ))}
            </div>
            <p className="e2-ctl-h">Lọc sao</p>
            <div className="e2-filters">
              {([["major", "Chính tinh"], ["minor", "Cát tinh, sát tinh"], ["misc", "Tạp diệu"], ["rings", "Vòng sao"]] as [keyof Filters, string][]).map(([k, l]) => (
                <label key={k} data-k={k}><input type="checkbox" checked={filters[k]} onChange={(e) => setFilters({ ...filters, [k]: e.target.checked })} /> {l}</label>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="e2-runs" aria-label="Vận hạn">
        <div className="e2-run">
          <h2>Đại hạn</h2>
          <ol className="e2-cards e2-cards-12">
            {chart.decades.map((d) => (
              <li key={d.order}>
                <button type="button" aria-pressed={level !== "ban-menh" && selDec.order === d.order} data-now={curDec?.order === d.order || undefined} onClick={() => pickDecade(d.order)}>
                  <b className="e2-mono">{d.fromAge}–{d.toAge}</b><span className="e2-mono">{chart.palaces[d.palaceIndex].stemBranch}</span><small>{d.palace}</small>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="e2-run">
          <h2>Lưu niên <small>đại hạn {selDec.fromAge}–{selDec.toAge}</small></h2>
          <ol className="e2-cards e2-cards-10">
            {decYears.map((y) => (
              <li key={y}>
                <button type="button" aria-pressed={level === "luu-nien" && year === y} data-now={y === nowYear || undefined} onClick={() => pickYear(y)}>
                  <b className="e2-mono">{y}</b><span>{age(y)} tuổi</span><small className="e2-mono">{yearStemBranch(y)}</small>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="e2-run">
          <h2>Lưu nguyệt <small>năm {year}</small></h2>
          <ol className="e2-cards e2-cards-12">
            {months.map((m) => (
              <li key={m.month}><div className="e2-card-static"><b>Tháng {m.month}</b><span>{chart.palaces[m.index].name}</span><small className="e2-mono">{chart.palaces[m.index].stemBranch}</small></div></li>
            ))}
          </ol>
        </div>
      </section>

      <div className="e2-body">
        <nav className="e2-toc" aria-label="Mục lục">
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={activeSec === s.id || undefined}>{s.label}</a>
                {s.id === "luan-cung" && (
                  <ol className="e2-toc-sub">
                    {chart.palaces.map((_, k) => chart.palaces[(chart.lifePalace - k + 12) % 12]).map((p) => (
                      <li key={p.index}><a href={`#cung-${p.index}`} aria-current={activeSec === "luan-cung" && readingPalace === p.index || undefined}>{p.name}</a></li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Luan chart={chart} van={vanNow} months={yearlyLuck(chart.raw, nowYear).months.map((m) => ({ month: m.month, index: m.index }))} nowYear={nowYear} />
      </div>

      <div className="e2-mini" data-show={inLuan || undefined} aria-hidden={!inLuan}>
        <LaSo chart={chart} mode="du-sao" filters={filters} level="ban-menh" van={van} foot={foot} selected={null} onSelect={jump} highlight={activeSec === "luan-cung" ? readingPalace : null} compact>
          <span className="e2-mini-c">{chart.palaces[readingPalace ?? chart.lifePalace].name}</span>
        </LaSo>
      </div>
    </div>
  );
}
