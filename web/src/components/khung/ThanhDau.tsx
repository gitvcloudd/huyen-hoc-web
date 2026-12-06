"use client";
/* Thanh đầu 2 tầng kính mờ & Chân trang chung cho toàn bộ website alt-thien-ban Vòng 2:
   - Tầng trên (min-height: 40px): ngày dương, ngày âm, Can Chi ngày, chấm sáng Hoàng đạo/Hắc đạo + 2 lối tắt.
   - Thanh chính dính (sticky 76px, backdrop-filter blur): ấn triện 問 hình thoi 45° + Vấn Thiên Các | 6 mục Mức 3 | Hồ sơ · Theme icon · CTA pill ánh lướt.
   - Hỗ trợ lối bỏ qua bàn phím cho cả trang thường (#noi-dung) lẫn trang kết quả (#lcol, #rc). */
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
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

function NavChinh({ monMacDinh = null }: { monMacDinh?: string | null }) {
  const pathname = usePathname();
  const sp = useSearchParams();
  const monSearch = sp.get("mon") ?? monMacDinh;
  return (
    <nav className="alt-mn" aria-label={KHUNG.menuMon}>
      {MUC_CHINH.map((x) => {
        const active =
          x.href === "/lap-la-so?mon=tu-vi"
            ? Boolean((pathname === "/lap-la-so" && monSearch === "tu-vi") || pathname?.endsWith("/tu-vi"))
            : x.href === "/lap-la-so?mon=bat-tu"
              ? Boolean((pathname === "/lap-la-so" && monSearch === "bat-tu") || pathname?.endsWith("/bat-tu"))
              : Boolean(x.match && (x.match === "/ho-so" ? pathname === "/ho-so" : pathname === x.match));
        return (
          <Link key={x.href} href={x.href} aria-current={active ? "page" : undefined}>
            {x.t}
          </Link>
        );
      })}
    </nav>
  );
}

function NavChinhFallback() {
  return (
    <nav className="alt-mn" aria-label={KHUNG.menuMon}>
      {MUC_CHINH.map((x) => (
        <Link key={x.href} href={x.href}>
          {x.t}
        </Link>
      ))}
    </nav>
  );
}

export default function ThanhDau({ boQuaKetQua = false }: { boQuaKetQua?: boolean }) {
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

  const ngayDuongNgan = `${String(ngay.duong.day).padStart(2, "0")}/${String(ngay.duong.month).padStart(2, "0")}`;
  const ngayAmLabel = `${ngay.am.day}/${ngay.am.month}${ngay.am.leap ? " nhuận" : ""} âm`;

  return (
    <header className="alt-hdr">
      {boQuaKetQua ? (
        <>
          <a className="bo-qua" href="#lcol">{KHUNG.boQuaLaSo}</a>
          <a className="bo-qua" href="#rc">{KHUNG.boQuaLuan}</a>
        </>
      ) : (
        <a className="bo-qua" href="#noi-dung">{KHUNG.boQuaNoiDung}</a>
      )}

      <div className="alt-util">
        <div className="alt-in alt-util-in">
          <div className="alt-util-l">
            <span className="alt-util-txt">
              <span className="alt-util-thu">{ngay.thuTen}, </span>
              {ngayDuongNgan}
              <span className="alt-util-nam">/{ngay.duong.year}</span>
              {" · "}
              {ngayAmLabel} · <span className="alt-util-ngay">Ngày </span>
              {ngay.canChiNgay.label}
            </span>
            <span className={`alt-hd-tag ${ngay.hoangDao ? "is-tot" : "is-thuong"}`}>
              <i className="alt-hd-dot" aria-hidden="true" />
              {ngay.hoangDao ? KHUNG.hoangDao : KHUNG.hacDao}
            </span>
          </div>
          <div className="alt-util-r">
            <Link href="/lich-van-nien?che=thang">Lịch tháng</Link>
            <Link href={duongDan(GIA_TU_VI, "tu-vi")}>{KHUNG.laSoMauTat}</Link>
          </div>
        </div>
      </div>

      <div className="alt-nav-bar">
        <div className="alt-in alt-nav-in">
          <Link className="alt-brand" href="/">
            <AnTrien size={48} />
            <span className="alt-brand-txt">
              <b>{TEN_TRANG}</b>
            </span>
          </Link>

          <Suspense fallback={<NavChinhFallback />}>
            <NavChinh />
          </Suspense>

          <div className="alt-nav-act">
            <DaLap />
            <ThemeMenu />
            <Link className="alt-cta alt-cta-shimmer" href="/lap-la-so">{KHUNG.lapLaSo}</Link>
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
  return (
    <footer className="alt-ft">
      <div className="alt-in alt-ft-in">
        <div className="alt-ft-brand">
          <AnTrien size={36} />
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
