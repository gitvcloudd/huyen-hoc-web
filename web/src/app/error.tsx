"use client";
/* Trang lỗi trong khung chung (YEU_CAU_HAU_TRUONG.md A4): không hiện chi tiết kỹ thuật, có nút thử lại và lối về. */
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { LOI_TRANG } from "@/chu/vi";

export default function Loi({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <>
      <title>{LOI_TRANG.loi.tieuDe}</title>
      <ThanhDau />
      <main className="loi-trang" id="noi-dung">
        <h1>{LOI_TRANG.loi.tieuDe}</h1>
        <p>{LOI_TRANG.loi.cau}</p>
        <p className="loi-lo"><button type="button" className="go" onClick={() => retry()}>{LOI_TRANG.thuLai}</button><Link href="/lap-la-so">{LOI_TRANG.lapLaSo}</Link><Link href="/">{LOI_TRANG.trangChu}</Link></p>
      </main>
      <ChanTrang />
    </>
  );
}
