/* Trang "Sắp có" dùng chung (Xem hợp, Thư viện) và trang chữ ngắn. */
import Link from "next/link";
import ThanhDau, { ChanTrang } from "./ThanhDau";

export default function SapCo({ nhan, tieuDe, children }: { nhan: string; tieuDe: string; children: React.ReactNode }) {
  return (
    <>
      <ThanhDau />
      <main className="sc">
        <p className="n-eb">{nhan}</p>
        <h1>{tieuDe}</h1>
        {children}
        <Link className="go" href="/lap-la-so">Lập lá số</Link>
      </main>
      <ChanTrang />
    </>
  );
}
