/* Trang "Sắp có" dùng chung (Xem hợp, Thư viện) và trang chữ ngắn. */
import { KHUNG } from "@/chu/vi";
import Link from "next/link";
import ThanhDau, { ChanTrang } from "./ThanhDau";

export default function SapCo({ nhan, tieuDe, children }: { nhan: string; tieuDe: string; children: React.ReactNode }) {
  return (
    <>
      <ThanhDau />
      <main className="sc" id="noi-dung">
        <p className="n-eb">{nhan}</p>
        <h1>{tieuDe}</h1>
        {children}
        <Link className="go" href="/lap-la-so">{KHUNG.lapLaSo}</Link>
      </main>
      <ChanTrang />
    </>
  );
}
