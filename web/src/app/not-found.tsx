/* Trang không tìm thấy (YEU_CAU_HAU_TRUONG.md A4): một câu nói chuyện gì xảy ra, một lối về. */
import type { Metadata } from "next";
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { LOI_TRANG } from "@/chu/vi";

export const metadata: Metadata = { title: LOI_TRANG.khongCo.tieuDe };

export default function KhongCo() {
  return (
    <>
      <ThanhDau />
      <main className="loi-trang" id="noi-dung">
        <h1>{LOI_TRANG.khongCo.tieuDe}</h1>
        <p>{LOI_TRANG.khongCo.cau}</p>
        <p className="loi-lo"><Link className="go" href="/lap-la-so">{LOI_TRANG.lapLaSo}</Link><Link href="/">{LOI_TRANG.trangChu}</Link></p>
      </main>
      <ChanTrang />
    </>
  );
}
