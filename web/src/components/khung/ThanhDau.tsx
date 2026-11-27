/* Thanh đầu dùng chung cho các trang chung (trang nhập, Phương pháp, Sắp có):
   tên trang · menu môn · "Lá số đã lập" · bộ chọn theme. */
import { KHUNG, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import DaLap from "./DaLap";
import ThemeMenu from "./ThemeMenu";

export const MUC = [
  { href: "/lap-la-so?mon=tu-vi", t: KHUNG.monTuVi },
  { href: "/lap-la-so?mon=bat-tu", t: KHUNG.monBatTu },
  { href: "/xem-hop", t: KHUNG.xemHop, sapCo: true },
  { href: "/thu-vien", t: KHUNG.thuVien, sapCo: true },
];

export default function ThanhDau() {
  return (
    <header className="n-top">
      <a className="bo-qua" href="#noi-dung">{KHUNG.boQuaNoiDung}</a>
      <Link className="wm" href="/"><b>{TEN_TRANG}</b></Link>
      <nav className="mn" aria-label={KHUNG.menuMon}>
        {MUC.map((x) => <Link key={x.href} href={x.href}>{x.t}{x.sapCo ? <small> · {KHUNG.sapCo}</small> : null}</Link>)}
      </nav>
      <div className="acct"><DaLap /><ThemeMenu /></div>
    </header>
  );
}

export function ChanTrang() {
  return (
    <footer className="ct">
      <nav aria-label={KHUNG.lienKet}><Link href="/phuong-phap">{KHUNG.phuongPhap}</Link><Link href="/xem-hop">{KHUNG.xemHopDai}</Link><Link href="/thu-vien">{KHUNG.thuVienDai}</Link></nav>
      <p>{TEN_TRANG} · {KHUNG.chanTrang}</p>
      <p className="pb">{DONG_PHIEN_BAN}</p>
    </footer>
  );
}
