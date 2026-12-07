/* Trang không tìm thấy (YEU_CAU_HAU_TRUONG.md A4): một câu nói chuyện gì xảy ra, một lối về. */
import type { Metadata } from "next";
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { LOI_TRANG } from "@/chu/vi";

export const metadata: Metadata = { title: LOI_TRANG.khongCo.tieuDe };

export default function KhongCo() {
  return (
    <div className="alt-page alt-page-he-thong">
      <ThanhDau />
      <main className="alt-main alt-main-he-thong" id="noi-dung">
        <div className="loi-trang khung-kep">
          <h1>{LOI_TRANG.khongCo.tieuDe}</h1>
          <p>{LOI_TRANG.khongCo.cau}</p>
          <p className="loi-lo"><Link className="go" href="/tu-vi">Về trang Tử Vi</Link><Link href="/">{LOI_TRANG.trangChu}</Link></p>
        </div>
      </main>
      <ChanTrang />
    </div>
  );
}
