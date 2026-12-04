"use client";
/* Thanh đầu trang kết quả (YEU_CAU_VIEC2.md mục 4): ‹ Quay lại · tên và ngày sinh · công tắc Tử Vi / Bát tự ·
   tầng thời gian · Lá số đã lập · giao diện. Trên điện thoại thêm ba tab Lá số / Luận giải / Hỏi AI ngay dưới. */
import { KHUNG, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import AnTrien from "./AnTrien";
import ChiaSe from "./ChiaSe";
import DaLap from "./DaLap";
import ThemeMenu from "./ThemeMenu";
import { duongDan, duongDanSua, ngayHien, type HoSo, type Mon } from "@/lib/ho-so";

export type MTab = "laso" | "luan" | "ai";
const MTABS: [MTab, string][] = [["laso", KHUNG.tabLaSo], ["luan", KHUNG.tabLuan], ["ai", KHUNG.tabAI]];

export default function ThanhKetQua({ hs, mon, tang, mtab, onMTab }: { hs: HoSo; mon: Mon; tang: React.ReactNode; mtab: MTab; onMTab: (t: MTab) => void }) {
  const phim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-mt]")], k = it.indexOf(document.activeElement as HTMLButtonElement);
    if (k < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault(); const n = it[(k + (e.key === "ArrowRight" ? 1 : it.length - 1)) % it.length]; n.focus(); onMTab(n.dataset.mt as MTab);
  };
  return (
    <>
    <header className="top">
      <a className="bo-qua" href="#lcol">{KHUNG.boQuaLaSo}</a><a className="bo-qua" href="#rc">{KHUNG.boQuaLuan}</a>
      <Link className="alt-kq-home" href="/" aria-label={TEN_TRANG} title={TEN_TRANG}><AnTrien size={24} /></Link>
      <Link className="back" href="/lap-la-so" aria-label={KHUNG.quayLaiNhan}>‹<span> {KHUNG.quayLai}</span></Link>
      <span className="dt">{ngayHien(hs)}<small>{hs.ten && hs.ten !== "Lá số mẫu" ? hs.ten : ""}</small></span>
      <nav className="mon-sw" aria-label={KHUNG.mon}>
        <Link href={duongDan(hs, "tu-vi")} aria-current={mon === "tu-vi" ? "page" : undefined}>{KHUNG.monTuVi}</Link>
        <Link href={duongDan(hs, "bat-tu")} aria-current={mon === "bat-tu" ? "page" : undefined}>{KHUNG.monBatTu}</Link>
      </nav>
      {tang}
      <div className="acct"><ChiaSe hs={hs} /><DaLap /><ThemeMenu /></div>
      <div className="mtabs" role="tablist" aria-label={KHUNG.noiDung} onKeyDown={phim}>
        {MTABS.map(([k, t]) => <button key={k} type="button" role="tab" id={`mt-${k}`} data-mt={k} aria-controls={k === "laso" ? "lcol" : "rc"} aria-selected={mtab === k} onClick={() => onMTab(k)}>{t}</button>)}
      </div>
    </header>
    {!hs.gio ? (
      <p className="gio-ty" id="gio-ty">
        <span>{KHUNG.gioTy}</span>
        <Link href={duongDanSua(hs, mon)}>{KHUNG.nhapGio}</Link>
      </p>
    ) : null}
    </>
  );
}
