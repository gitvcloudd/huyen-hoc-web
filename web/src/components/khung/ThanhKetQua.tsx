"use client";
/* Dải tiêu đề & thao tác của trang kết quả thư tịch (nằm dưới ThanhDau chung, không dùng thanh 1 dòng Ouranic). */
import { KHUNG } from "@/chu/vi";
import Link from "next/link";
import ChiaSe from "./ChiaSe";
import ThanhDau from "./ThanhDau";
import { duongDan, duongDanSua, ngayHien, type HoSo, type Mon } from "@/lib/ho-so";

export type MTab = "laso" | "luan" | "ai";
const MTABS: [MTab, string][] = [["laso", KHUNG.tabLaSo], ["luan", KHUNG.tabLuan], ["ai", KHUNG.tabAI]];

export default function ThanhKetQua({
  hs,
  mon,
  tang,
  mtab,
  onMTab,
  hanhDong,
}: {
  hs: HoSo;
  mon: Mon;
  tang: React.ReactNode;
  mtab: MTab;
  onMTab: (t: MTab) => void;
  hanhDong?: React.ReactNode;
}) {
  const phim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-mt]")];
    const k = it.indexOf(document.activeElement as HTMLButtonElement);
    if (k < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    const n = it[(k + (e.key === "ArrowRight" ? 1 : it.length - 1)) % it.length];
    n.focus();
    onMTab(n.dataset.mt as MTab);
  };

  return (
    <>
      <ThanhDau boQuaKetQua />
      <div className="kq-subwrap">
        <div className="alt-in kq-subbar">
          <div className="kq-sub-left">
            <Link className="kq-back" href="/lap-la-so" aria-label={KHUNG.quayLaiNhan}>
              ‹ {KHUNG.lapLaSo}
            </Link>
            <div className="kq-ho-so">
              <span className="dt">
                {ngayHien(hs)}
                <small>{hs.ten && hs.ten !== "Lá số mẫu" ? hs.ten : ""}</small>
              </span>
            </div>
            <nav className="mon-sw" aria-label={KHUNG.mon}>
              <Link href={duongDan(hs, "tu-vi")} aria-current={mon === "tu-vi" ? "page" : undefined}>{KHUNG.monTuVi}</Link>
              <Link href={duongDan(hs, "bat-tu")} aria-current={mon === "bat-tu" ? "page" : undefined}>{KHUNG.monBatTu}</Link>
            </nav>
          </div>

          <div className="kq-sub-mid">{tang}</div>

          <div className="kq-sub-right">
            <Link className="kq-sua" href={duongDanSua(hs, mon)}>Sửa ngày sinh</Link>
            <ChiaSe hs={hs} />
            {hanhDong}
          </div>
        </div>

        <div className="alt-in kq-mtabs-wrap">
          <div className="mtabs" role="tablist" aria-label={KHUNG.noiDung} onKeyDown={phim}>
            {MTABS.map(([k, t]) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`mt-${k}`}
                data-mt={k}
                aria-controls={k === "laso" ? "lcol" : k === "ai" ? "hoi-ai" : "rc"}
                aria-selected={mtab === k}
                onClick={() => onMTab(k)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!hs.gio ? (
        <p className="gio-ty" id="gio-ty">
          <span className="alt-in kq-gioty-in">
            <span>{KHUNG.gioTy}</span>
            <Link href={duongDanSua(hs, mon)}>{KHUNG.nhapGio}</Link>
          </span>
        </p>
      ) : null}
    </>
  );
}
