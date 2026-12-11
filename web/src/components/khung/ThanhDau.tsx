"use client";
/* Thanh đầu, ngăn điều hướng và chân trang dùng chung. */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KHUNG, TEN_TRANG, TRANG_CHU } from "@/chu/vi";
import { duongDan, GIA_TU_VI, ngayHien } from "@/lib/ho-so";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import AnTrien from "./AnTrien";
import { useDanhSach } from "@/lib/use-ho-so";
import ThemeMenu from "./ThemeMenu";

const THU_CAC = "Thư các";
const MO_TA_THU_CAC = "Thư các mệnh lý & lịch pháp";

export const MUC_CHINH = [
  { href: "/tu-vi", t: KHUNG.monTuVi, match: "/tu-vi" },
  { href: "/bat-tu", t: KHUNG.monBatTu, match: "/bat-tu" },
  { href: "/lich-van-nien", t: KHUNG.lichVanNien, match: "/lich-van-nien" },
  { href: "/chon-ngay-tot", t: KHUNG.chonNgayTot, match: "/chon-ngay-tot" },
  { href: "/xem-tuoi", t: KHUNG.xemTuoi, match: "/xem-tuoi" },
  { href: "/phuong-phap", t: KHUNG.phuongPhapGon, match: "/phuong-phap" },
] as const;

function dangChon(pathname: string | null, href: string) { return pathname === href || ((href === "/tu-vi" || href === "/bat-tu") && !!pathname?.endsWith(href)); }

function NavChinh() {
  const pathname = usePathname();
  return (
    <nav className="alt-mn" aria-label={KHUNG.menuMon}>
      <Link className="alt-mn-trang-chu" href="/" aria-current={pathname === "/" ? "page" : undefined}>{THU_CAC}</Link>
      {MUC_CHINH.map((x) => {
        const active = dangChon(pathname, x.href);
        return (
          <Link key={x.href} href={x.href} aria-current={active ? "page" : undefined}>
            {x.t}
          </Link>
        );
      })}
    </nav>
  );
}

export default function ThanhDau({ boQuaKetQua = false, toiGian = false }: { boQuaKetQua?: boolean; toiGian?: boolean }) {
  const pathname = usePathname();
  const { ngay, sanSang } = useHomNay();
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

  const ngayDuong = `${ngay.duong.day}/${ngay.duong.month}/${ngay.duong.year}`;
  const ngayAm = `${String(ngay.am.day).padStart(2, "0")}/${String(ngay.am.month).padStart(2, "0")}${ngay.am.leap ? " nhuận" : ""} âm`;
  const tiet = ngay.mocTietHienTai.ten;

  return (
    <header className="alt-hdr">
      {boQuaKetQua ? (
        <>
          <a className="bo-qua" href="#lcol">{KHUNG.boQuaLaSo}</a>
          <a className="bo-qua" href="#rc">{KHUNG.boQuaLuan}</a>
          <a className="bo-qua" href="#nhap-lieu">Tới khung nhập liệu</a>
        </>
      ) : (
        <a className="bo-qua" href="#noi-dung">{KHUNG.boQuaNoiDung}</a>
      )}

      <div className="alt-nav-bar">
        <div className="alt-in alt-nav-in">
          <Link className="alt-brand" href="/">
            <AnTrien size={42} />
            <span className="alt-brand-txt">
              <b>{TEN_TRANG}</b>
              <small>{MO_TA_THU_CAC}</small>
            </span>
          </Link>

          {!toiGian ? <NavChinh /> : null}

          <div className="alt-nav-act">
            {!toiGian ? <Link className="alt-nav-tiet" href="/lich-van-nien">
              {sanSang ? <>Tiết <b>{tiet}</b> · {ngayAm}</> : KHUNG.lichVanNien}
            </Link> : null}
            <ThemeMenu />
            {!toiGian ? <><Link
              className="alt-cta-vien"
              href="/ho-so"
              aria-current={pathname === "/ho-so" ? "page" : undefined}
            >
              <span>{KHUNG.hoSoCuaToi}</span>
              {ds.length > 0 ? <em className="alt-cta-cnt">{ds.length}</em> : null}
            </Link>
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
            </button></> : null}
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
          {sanSang ? (
            <div className="alt-sh-ngay">
              <b>{ngay.thuTen}, {ngayDuong}</b>
              <span>{ngayAm} · Ngày {ngay.canChiNgay.label}</span>
              <span>Tiết {tiet}</span>
              <span className={`alt-hd-tag ${ngay.hoangDao ? "is-tot" : "is-thuong"}`}>
                <i className="alt-hd-dot" aria-hidden="true" />
                {ngay.hoangDao ? KHUNG.hoangDao : KHUNG.hacDao}
              </span>
              <span>Giờ Hoàng đạo · {ngay.canhGio.filter((gio) => gio.hoangDao).map((gio) => gio.branch).join(", ")}</span>
              <div className="alt-sh-lich-lien-ket">
                <Link href="/lich-van-nien?che=thang" onClick={() => setMo(false)}>Lịch tháng</Link>
                <Link href={duongDan(GIA_TU_VI, "tu-vi")} onClick={() => setMo(false)}>{KHUNG.laSoMauTat}</Link>
              </div>
            </div>
          ) : null}
          <nav className="alt-sh-nav" aria-label={KHUNG.menuMon}>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setMo(false)}>{THU_CAC}</Link>
            {MUC_CHINH.map((x) => (
              <Link key={x.href} href={x.href} aria-current={dangChon(pathname, x.href) ? "page" : undefined} onClick={() => setMo(false)}>{x.t}</Link>
            ))}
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
            <Link className="alt-cta-vien" href="/ho-so" aria-current={pathname === "/ho-so" ? "page" : undefined} onClick={() => setMo(false)}>{KHUNG.hoSoNut}</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function ChanTrang() {
  return (
    <footer className="alt-ft">
      <span className="alt-ft-thoi" aria-hidden="true" />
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
          <Link href="/ho-so">{KHUNG.hoSoNut}</Link>
        </nav>
        <p className="pb alt-ft-pb">{DONG_PHIEN_BAN}</p>
      </div>
    </footer>
  );
}
