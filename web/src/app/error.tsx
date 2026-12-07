"use client";
/* Trang lỗi trong khung chung (YEU_CAU_HAU_TRUONG.md A4): không hiện chi tiết kỹ thuật, có nút thử lại và lối về. */
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { LOI_TRANG } from "@/chu/vi";

export default function Loi({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="alt-page alt-page-he-thong">
      <title>{LOI_TRANG.loi.tieuDe}</title>
      <ThanhDau />
      <main className="alt-main alt-main-he-thong" id="noi-dung">
        <div className="loi-trang khung-kep">
          <h1>{LOI_TRANG.loi.tieuDe}</h1>
          <p>{LOI_TRANG.loi.cau}</p>
          <p className="loi-lo"><button type="button" className="go" onClick={() => retry()}>{LOI_TRANG.thuLai}</button><Link href="/tu-vi">Về trang Tử Vi</Link><Link href="/">{LOI_TRANG.trangChu}</Link></p>
        </div>
      </main>
      <ChanTrang />
    </div>
  );
}
