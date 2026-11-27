"use client";
/* Thanh đầu trang kết quả (YEU_CAU_VIEC2.md mục 4): ‹ Quay lại · tên và ngày sinh · công tắc Tử Vi / Bát tự ·
   tầng thời gian · Lá số đã lập · giao diện. Trên điện thoại thêm ba tab Lá số / Luận giải / Hỏi AI ngay dưới. */
import Link from "next/link";
import ChiaSe from "./ChiaSe";
import DaLap from "./DaLap";
import ThemeMenu from "./ThemeMenu";
import { duongDan, duongDanSua, ngayHien, type HoSo, type Mon } from "@/lib/ho-so";

export type MTab = "laso" | "luan" | "ai";
const MTABS: [MTab, string][] = [["laso", "Lá số"], ["luan", "Luận giải"], ["ai", "Hỏi AI"]];

export default function ThanhKetQua({ hs, mon, tang, mtab, onMTab }: { hs: HoSo; mon: Mon; tang: React.ReactNode; mtab: MTab; onMTab: (t: MTab) => void }) {
  const phim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-mt]")], k = it.indexOf(document.activeElement as HTMLButtonElement);
    if (k < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault(); const n = it[(k + (e.key === "ArrowRight" ? 1 : it.length - 1)) % it.length]; n.focus(); onMTab(n.dataset.mt as MTab);
  };
  return (
    <>
    <header className="top">
      <Link className="back" href="/lap-la-so" aria-label="Quay lại trang nhập">‹<span> Quay lại</span></Link>
      <span className="dt">{ngayHien(hs)}<small>{hs.ten && hs.ten !== "Lá số mẫu" ? hs.ten : ""}</small></span>
      <nav className="mon-sw" aria-label="Môn">
        <Link href={duongDan(hs, "tu-vi")} aria-current={mon === "tu-vi" ? "page" : undefined}>Tử Vi</Link>
        <Link href={duongDan(hs, "bat-tu")} aria-current={mon === "bat-tu" ? "page" : undefined}>Bát tự</Link>
      </nav>
      {tang}
      <div className="acct"><ChiaSe hs={hs} /><DaLap /><ThemeMenu /></div>
      <div className="mtabs" role="tablist" aria-label="Nội dung" onKeyDown={phim}>
        {MTABS.map(([k, t]) => <button key={k} type="button" role="tab" id={`mt-${k}`} data-mt={k} aria-controls={k === "laso" ? "lcol" : "rc"} aria-selected={mtab === k} onClick={() => onMTab(k)}>{t}</button>)}
      </div>
    </header>
    {!hs.gio ? (
      <p className="gio-ty" id="gio-ty">
        <span>Lập theo giờ Tý vì chưa rõ giờ sinh. Phần cung Mệnh (Tử Vi) và trụ Giờ (Bát tự) có thể khác.</span>
        <Link href={duongDanSua(hs, mon)}>Nhập giờ sinh</Link>
      </p>
    ) : null}
    </>
  );
}
