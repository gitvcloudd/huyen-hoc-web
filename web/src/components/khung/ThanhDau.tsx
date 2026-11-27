/* Thanh đầu dùng chung cho các trang chung (trang nhập, Phương pháp, Sắp có):
   tên trang · menu môn · "Lá số đã lập" · bộ chọn theme. */
import { TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import DaLap from "./DaLap";
import ThemeMenu from "./ThemeMenu";

export const MUC = [
  { href: "/lap-la-so?mon=tu-vi", t: "Tử Vi" },
  { href: "/lap-la-so?mon=bat-tu", t: "Bát tự" },
  { href: "/xem-hop", t: "Xem hợp", sapCo: true },
  { href: "/thu-vien", t: "Thư viện", sapCo: true },
];

export default function ThanhDau() {
  return (
    <header className="n-top">
      <Link className="wm" href="/"><b>{TEN_TRANG}</b></Link>
      <nav className="mn" aria-label="Các môn">
        {MUC.map((x) => <Link key={x.href} href={x.href}>{x.t}{x.sapCo ? <small> · Sắp có</small> : null}</Link>)}
      </nav>
      <div className="acct"><DaLap /><ThemeMenu /></div>
    </header>
  );
}

export function ChanTrang() {
  return (
    <footer className="ct">
      <nav aria-label="Liên kết"><Link href="/phuong-phap">Phương pháp và nguồn sách</Link><Link href="/xem-hop">Xem hợp lá số</Link><Link href="/thu-vien">Thư viện sách</Link></nav>
      <p>{TEN_TRANG} · Trang cá nhân, dùng cho bạn bè, không thương mại · Lịch Việt Nam UTC+7 · bộ lập số Nhật Nguyệt</p>
      <p className="pb">{DONG_PHIEN_BAN}</p>
    </footer>
  );
}
