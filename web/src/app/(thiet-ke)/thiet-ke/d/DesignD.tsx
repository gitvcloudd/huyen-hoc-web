"use client";

// Bản D: nguyên mẫu giao diện astro-lens (src/app/result/page.tsx), dữ liệu an sao theo Nhật Nguyệt.
// Khác bản gốc: không gọi Gemini (bài luận, chat là mẫu), không có xuất ảnh/PDF bằng html2canvas,
// thêm Tuần, Triệt và mục "các luật khớp".
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import BirthForm from "@/components/tuvi/BirthForm";
import { useChart } from "@/components/tuvi/useChart";
import { rulesFor } from "@/lib/mau";
import Header from "./al/Header";
import Footer from "./al/Footer";
import ChartGrid from "./al/ChartGrid";
import ChartSummary from "./al/ChartSummary";
import PalaceDetail from "./al/PalaceDetail";
import Interpretation from "./al/Interpretation";
import DecadalView from "./al/DecadalView";
import ChatPanel from "./al/ChatPanel";
import { isSoulPalace } from "./al/branches";
import { natalMutagens, palaceAt, starsOrBorrowed } from "./al/chart-derived";
import { toAstro } from "./al/adapter";
import { useI18n } from "./al/i18n";
import type { ChartData, HoroscopeItem, StarData } from "./al/types";
import "./astro.css";
import "./d.css";

type TabId = "overview" | "chart" | "daivan" | "interpretation" | "horoscope";
type V = (value: string | undefined | null, domain?: string) => string;

function mutagenChips(mutagen: string[], none: string, v: V) {
  if (!mutagen.length) return <span style={{ color: "var(--tx4)" }}>{none}</span>;
  return mutagen.map((m, i) => {
    const [tag, ...rest] = m.split(" ");
    const isKy = tag === "Kỵ";
    return (
      <span key={i}>
        {i > 0 && " · "}
        <span className={isKy ? "mut ky" : "mut"}>{v(tag, "mutagen")}</span>
        {rest.length > 0 && ` ${v(rest.join(" "))}`}
      </span>
    );
  });
}

function HoroscopeCard({ glyph, title, meta, item, chart, stars: mode = "natal" }: {
  glyph: string; title: string; meta?: string; item: HoroscopeItem; chart: ChartData; stars?: "borrow" | "natal" | "none";
}) {
  const { t, v } = useI18n();
  const natal = mode === "none" ? null : palaceAt(chart, item.earthlyBranch);
  const borrowed = mode === "borrow" && natal && !natal.majorStars.length ? starsOrBorrowed(chart, item.earthlyBranch) : null;
  const stars = borrowed?.stars ?? natal?.majorStars ?? [];
  const borrowedFrom = borrowed?.borrowedFrom ?? null;
  const showEmpty = mode !== "none" && !stars.length;
  return (
    <div className="card">
      <div className="card-h">
        <span className="ix" aria-hidden="true">{glyph}</span>
        <h3>{title}</h3>
        {meta && <span className="sp">{meta}</span>}
      </div>
      <div className="card-b">
        <div className="kv">
          <div>
            <div className="k">{t.result.kvPalace}</div>
            <div className="v">{v(item.name, "palace")}{borrowedFrom && ` · ${v("vô chính diệu", "relation")}`}</div>
          </div>
          <div>
            <div className="k">{t.result.kvCanChi}</div>
            <div className="v mono">{v(item.heavenlyStem, "stem")} {v(item.earthlyBranch, "branch")}</div>
          </div>
          {(stars.length > 0 || showEmpty) && (
            <div>
              <div className="k">{borrowedFrom ? t.result.kvBorrowedStars : t.result.kvMajorStars}</div>
              <div className="v">
                {stars.length
                  ? stars.map((s, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        <span className="star-a">{v(s.name, "majorStar")}</span>
                        {s.mutagen && <> <span className={s.mutagen === "Kỵ" ? "mut ky" : "mut"}>{v(s.mutagen, "mutagen")}</span></>}
                      </span>
                    ))
                  : <span style={{ color: "var(--tx4)", fontStyle: "italic" }}>{v("Vô chính diệu", "relation")}</span>}
              </div>
            </div>
          )}
          {item.mutagen.length > 0 && (
            <div>
              <div className="k">{t.result.kvMutagen}</div>
              <div className="v">{mutagenChips(item.mutagen, t.result.none, v)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DesignD() {
  const { input, chart: nn, apply, query } = useChart();
  const params = useSearchParams();
  const { t, v } = useI18n();
  const [activePalace, setActivePalace] = useState<number | null>(null);
  // Tab nằm trên URL (?tab=chart) như astro-lens, để chụp ảnh và chia sẻ đúng tab.
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const tab = params.get("tab");
    return tab && ["overview", "chart", "daivan", "interpretation", "horoscope"].includes(tab) ? (tab as TabId) : "overview";
  });
  const [chatOpen, setChatOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(() => !params.get("d"));

  const view = useMemo(() => (nn ? toAstro(nn) : null), [nn]);

  if (!nn || !view) {
    return (
      <div className="tk-d">
        <div className="app"><main className="res-body"><div className="err">Không lập được lá số với ngày này.</div></main></div>
      </div>
    );
  }

  const { chart, periods: decadalPeriods, birthYear } = view;
  const tabs: { id: TabId; label: string; glyph: string }[] = [
    { id: "overview", label: t.result.tabs.overview, glyph: "☰" },
    { id: "chart", label: t.result.tabs.chart, glyph: "◇" },
    { id: "daivan", label: t.result.tabs.daivan, glyph: "⟳" },
    { id: "interpretation", label: t.result.tabs.interpretation, glyph: "✦" },
    { id: "horoscope", label: t.result.tabs.horoscope, glyph: "☯" },
  ];
  const selectedPalace = activePalace !== null ? chart.palaces.find((p) => p.index === activePalace) ?? null : null;
  const nowYear = new Date().getFullYear();
  const nowMonth = new Date().getMonth() + 1;
  const soulPalace = chart.palaces.find(isSoulPalace);
  const currentDecadal = decadalPeriods.find((p) => p.isCurrentDecadal);
  const mutagens = natalMutagens(chart);
  const yearStem = chart.chineseDate.split(/[\s·]+/)[0] || "";
  const decadalStars = currentDecadal ? starsOrBorrowed(chart, currentDecadal.earthlyBranch) : { stars: [], borrowedFrom: null };
  const docMeta = [chart.solarDate, chart.time, chart.gender, chart.fiveElementsClass, `${t.result.menhAt} ${chart.earthlyBranchOfSoulPalace}`].join(" · ");

  const starList = (stars: StarData[]) =>
    stars.map((s, i) => (
      <span key={i}>
        {i > 0 && <>&nbsp;</>}
        <span className="star-a">{v(s.name, "majorStar")}</span>
        {s.brightness && <> <span className="bl">{v(s.brightness, "brightness")}</span></>}
        {s.mutagen && <> <span className={s.mutagen === "Kỵ" ? "mut ky" : "mut"}>{v(s.mutagen, "mutagen")}</span></>}
      </span>
    ));

  return (
    <div className="tk-d">
      <div className="app">
        <Header
          actions={<button type="button" className="btn" onClick={() => setFormOpen((o) => !o)}>{t.result.newChart}</button>}
          primary={<button type="button" className="btn gh" onClick={() => window.print()}>{t.result.exportPdf}</button>}
        />

        <main className="flex-1">
          {formOpen && (
            <div className="d-form">
              <div className="card">
                <div className="card-h">
                  <span className="ix" aria-hidden="true">✦</span>
                  <h3>Lập lá số</h3>
                  <span className="sp">An sao theo Nhật Nguyệt, lịch Việt UTC+7</span>
                </div>
                <div className="card-b">
                  <BirthForm key={query} initial={input} onSubmit={(i) => { apply(i); setFormOpen(false); setActivePalace(null); }} />
                </div>
              </div>
            </div>
          )}

          <div className="res-head">
            <h1>{t.result.title}</h1>
            <div className="metaline">
              <span>{chart.solarDate}</span><s>|</s>
              <span>{chart.time} ({chart.timeRange})</span><s>|</s>
              <span>{chart.zodiac}</span><s>|</s>
              <span>{chart.fiveElementsClass}</span><s>|</s>
              <span>{chart.gender}</span>
            </div>
          </div>

          <div className="tabs" role="tablist">
            {tabs.map((tb) => (
              <button key={tb.id} type="button" role="tab" aria-selected={activeTab === tb.id} className={activeTab === tb.id ? "on" : ""} onClick={() => setActiveTab(tb.id)}>
                <span className="g" aria-hidden="true">{tb.glyph}</span>{tb.label}
              </button>
            ))}
          </div>

          <div className="res-body">
            {activeTab === "overview" && (
              <div className="res-cols">
                <ChartSummary chart={chart} />
                <div className="card">
                  <div className="card-h">
                    <span className="ix" aria-hidden="true">◈</span>
                    <h3>{t.result.highlights}</h3>
                  </div>
                  <div className="card-b">
                    {soulPalace && (
                      <div className="hl">
                        <div className="k">{t.result.menhPalace} · {soulPalace.earthlyBranch}</div>
                        <div className="v">{soulPalace.majorStars.length ? starList(soulPalace.majorStars) : <span className="empty">vô chính diệu</span>}</div>
                      </div>
                    )}
                    {mutagens.length > 0 && (
                      <div className="hl">
                        <div className="k">{t.result.mutagenOfYear} {yearStem}</div>
                        <div className="v">
                          {mutagens.map((m, i) => (
                            <span key={i}>{i > 0 && " · "}<span className={m.mutagen === "Kỵ" ? "mut ky" : "mut"}>{m.mutagen}</span> {m.star}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {(view.tuan.length > 0 || view.triet.length > 0) && (
                      <div className="hl">
                        <div className="k">Tuần · Triệt</div>
                        <div className="v">
                          <span className="bl">Tuần</span> {view.tuan.map((i) => chart.palaces[i].name).join(", ")} ·{" "}
                          <span className="bl">Triệt</span> {view.triet.map((i) => chart.palaces[i].name).join(", ")}
                        </div>
                      </div>
                    )}
                    {currentDecadal && (
                      <div className="hl cy">
                        <div className="k">{t.result.currentDecadal} · {currentDecadal.range[0]}–{currentDecadal.range[1]} {t.result.age}</div>
                        <div className="v">
                          {currentDecadal.palaceName} ({currentDecadal.earthlyBranch}) —{" "}
                          {decadalStars.stars.length && decadalStars.borrowedFrom
                            ? <span className="borrow">vô chính diệu, mượn {decadalStars.borrowedFrom}</span>
                            : starList(currentDecadal.majorStars)}
                        </div>
                      </div>
                    )}
                    {chart.horoscope && (
                      <div className="hl cy" style={{ marginBottom: 0 }}>
                        <div className="k">{t.result.yearly} {nowYear} · {chart.horoscope.yearly.heavenlyStem} {chart.horoscope.yearly.earthlyBranch}</div>
                        <div className="v">
                          {chart.horoscope.yearly.name} ({chart.palaces[chart.horoscope.yearly.index].earthlyBranch})
                          {currentDecadal && (
                            <> · <span className="bl">{t.result.yearOfDecadalPre} {nowYear - birthYear + 1 - currentDecadal.range[0] + 1} {t.result.yearOfDecadalPost}</span></>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "chart" && (
              <>
                <ChartGrid
                  palaces={chart.palaces}
                  onPalaceClick={(idx) => setActivePalace(activePalace === idx ? null : idx)}
                  chart={chart}
                  periods={decadalPeriods}
                  birthYear={birthYear}
                  tuan={view.tuan}
                  triet={view.triet}
                />
                {selectedPalace && (
                  <PalaceDetail
                    palace={selectedPalace}
                    palaces={chart.palaces}
                    onClose={() => setActivePalace(null)}
                    rules={rulesFor(nn, nn.palaces[selectedPalace.index])}
                  />
                )}
              </>
            )}

            {activeTab === "daivan" && <DecadalView periods={decadalPeriods} birthYear={birthYear} chart={chart} />}

            {activeTab === "interpretation" && (
              <Interpretation content={view.interpretation} solarDate={chart.solarDate} meta={docMeta} onExportPdf={() => window.print()} onExportImage={() => window.print()} />
            )}

            {activeTab === "horoscope" && (
              <div className="res-cols" style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,440px)", gap: 22, alignItems: "start" }}>
                <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {chart.horoscope && (
                    <>
                      <HoroscopeCard glyph="⟳" title={t.result.decadalNow} meta={currentDecadal ? `${currentDecadal.range[0]}–${currentDecadal.range[1]}` : undefined} item={chart.horoscope.decadal} chart={chart} stars="borrow" />
                      <HoroscopeCard glyph="☯" title={`${t.result.yearly} ${nowYear}`} item={chart.horoscope.yearly} chart={chart} />
                      <HoroscopeCard glyph="☾" title={t.result.monthly} meta={`${t.result.month} ${nowMonth}`} item={chart.horoscope.monthly} chart={chart} stars="none" />
                    </>
                  )}
                </div>
                <ChatPanel chart={chart} variant="inline" />
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />

      {activeTab !== "horoscope" && !chatOpen && (
        <button type="button" className="fab" onClick={() => setChatOpen(true)} title={t.result.askFab} aria-label={t.result.askFabAria}>✦</button>
      )}
      {activeTab !== "horoscope" && chatOpen && <ChatPanel chart={chart} variant="floating" onClose={() => setChatOpen(false)} />}
    </div>
  );
}
