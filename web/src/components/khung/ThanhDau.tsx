"use client";
/* Thanh đầu 2 tầng & Chân trang cho giao diện alt-thien-ban:
   - Tầng tiện ích mỏng: ngày dương, ngày âm, Can Chi ngày, trạng thái Hoàng đạo, lối tắt.
   - Thanh chính: Ấn triện 問 + Vấn Thiên Các | 6 mục Mức 3 | Lá số đã lập · Theme · CTA Lập lá số.
   - Mobile (≤ 760px): nút mở tấm ngăn kéo #menuB / #menuS đạt vùng chạm 44×44 px. */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KHUNG, TEN_TRANG, TRANG_CHU } from "@/chu/vi";
import { duongDan, GIA_TU_VI, ngayHien } from "@/lib/ho-so";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import AnTrien from "./AnTrien";
import DaLap, { useDanhSach } from "./DaLap";
import ThemeMenu from "./ThemeMenu";

export const MUC_CHINH = [
  { href: "/lap-la-so?mon=tu-vi", t: KHUNG.monTuVi, match: "/lap-la-so" },
  { href: "/lap-la-so?mon=bat-tu", t: KHUNG.monBatTu, match: "" },
  { href: "/lich-van-nien", t: KHUNG.lichVanNien, match: "/lich-van-nien" },
  { href: "/chon-ngay-tot", t: KHUNG.chonNgayTot, match: "/chon-ngay-tot" },
  { href: "/xem-tuoi", t: KHUNG.xemTuoi, match: "/xem-tuoi" },
  { href: "/ho-so", t: KHUNG.hoSoCuaToi, match: "/ho-so" },
] as const;

const reduce = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ThanhDau() {
  const pathname = usePathname();
  const { ngay } = useHomNay();
  const { ds } = useDanhSach();
  const [mo, setMo] = useState(false);
  const sh = useRef<HTMLDivElement>(null);
  const mb = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("zm-on", mo);
    if (mo) (sh.current?.querySelector("a, button") as HTMLElement | null)?.focus();
    return () => document.documentElement.classList.remove("zm-on");
  }, [mo]);

  const dong = () => {
    setMo(false);
    mb.current?.focus();
  };

  const giuPhim = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      dong();
      return;
    }
    if (e.key !== "Tab" || !sh.current) return;
    const f = [...sh.current.querySelectorAll<HTMLElement>("button,a[href]")].filter((x) => x.getClientRects().length);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault();
      f[f.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
      e.preventDefault();
      f[0].focus();
    }
  };

  const ngayDuongText = `${ngay.thuTen}, ${String(ngay.duong.day).padStart(2, "0")}/${String(ngay.duong.month).padStart(2, "0")}/${ngay.duong.year}`;
  const ngayAmText = `${ngay.am.day}/${ngay.am.month}${ngay.am.leap ? " nhuận" : ""} âm · Ngày ${ngay.canChiNgay.label}`;

  return (
    <header className="alt-hdr">
      <a className="bo-qua" href="#noi-dung">{KHUNG.boQuaNoiDung}</a>
      <div className="alt-util">
        <div className="alt-in alt-util-in">
          <div className="alt-util-l">
            <span>{ngayDuongText}</span>
            <span className="alt-sep" aria-hidden="true">·</span>
            <span>{ngayAmText}</span>
            <span className={`alt-hd-tag ${ngay.hoangDao ? "is-tot" : "is-thuong"}`}>
              {ngay.hoangDao ? KHUNG.hoangDao : KHUNG.hacDao}
            </span>
          </div>
          <div className="alt-util-r">
            <Link href="/lich-van-nien?che=doi-ngay">{KHUNG.doiNgayTat}</Link>
            <Link href={duongDan(GIA_TU_VI, "tu-vi")}>{KHUNG.laSoMauTat}</Link>
          </div>
        </div>
      </div>

      <div className="alt-nav-bar">
        <div className="alt-in alt-nav-in">
          <Link className="alt-brand" href="/">
            <AnTrien size={34} />
            <span className="alt-brand-txt">
              <b>{TEN_TRANG}</b>
              <small>{TRANG_CHU.phuDe}</small>
            </span>
          </Link>

          <nav className="alt-mn" aria-label={KHUNG.menuMon}>
            {MUC_CHINH.map((x) => {
              const active = x.match && pathname === x.match;
              return (
                <Link key={x.href} href={x.href} aria-current={active ? "page" : undefined}>
                  {x.t}
                </Link>
              );
            })}
          </nav>

          <div className="alt-nav-act">
            <DaLap />
            <ThemeMenu />
            <Link className="alt-cta" href="/lap-la-so">{KHUNG.lapLaSo}</Link>
            <button
              ref={mb}
              type="button"
              className="alt-menu-b"
              id="menuB"
              aria-expanded={mo}
              aria-controls="menuS"
              aria-label={TRANG_CHU.moDanhSach}
              onClick={() => setMo(true)}
            >
              <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
                <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className="hm-sheet"
        id="menuS"
        role="dialog"
        aria-modal="true"
        aria-label={TRANG_CHU.danhSachMuc}
        hidden={!mo}
        ref={sh}
        onKeyDown={giuPhim}
        onClick={(e) => { if (e.target === sh.current) dong(); }}
      >
        <div className="hm-sh-in">
          <div className="hm-sh-h">
            <b>{TEN_TRANG}</b>
            <button type="button" className="hm-x" aria-label={TRANG_CHU.dongDanhSach} onClick={dong}>×</button>
          </div>
          <nav className="alt-sh-nav" aria-label={KHUNG.menuMon}>
            {MUC_CHINH.map((x) => (
              <Link key={x.href} href={x.href} onClick={() => setMo(false)}>{x.t}</Link>
            ))}
            <Link href="/phuong-phap" onClick={() => setMo(false)}>{KHUNG.phuongPhap}</Link>
          </nav>
          {ds.length ? (
            <div className="hm-sh-ds">
              <b>{TRANG_CHU.daLap}</b>
              <ul>
                {ds.slice(0, 5).map((h) => (
                  <li key={h.ma}>
                    <span>{h.ten || ngayHien(h)}</span>
                    <Link href={duongDan(h, "tu-vi")} onClick={() => setMo(false)}>{KHUNG.monTuVi}</Link>
                    <Link href={duongDan(h, "bat-tu")} onClick={() => setMo(false)}>{KHUNG.monBatTu}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="alt-sh-foot">
            <Link className="alt-cta" href="/lap-la-so" onClick={() => setMo(false)}>{KHUNG.lapLaSo}</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function ChanTrang() {
  void reduce;
  return (
    <footer className="alt-ft">
      <div className="alt-in alt-ft-in">
        <div className="alt-ft-brand">
          <AnTrien size={28} />
          <div>
            <b>{TEN_TRANG}</b>
            <p>{KHUNG.chanTrang}</p>
          </div>
        </div>
        <nav className="alt-ft-nav" aria-label={KHUNG.lienKet}>
          {MUC_CHINH.map((x) => (
            <Link key={x.href} href={x.href}>{x.t}</Link>
          ))}
          <Link href="/phuong-phap">{KHUNG.phuongPhap}</Link>
        </nav>
        <p className="pb alt-ft-pb">{DONG_PHIEN_BAN}</p>
      </div>
    </footer>
  );
}
