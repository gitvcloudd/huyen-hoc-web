import type { Metadata } from "next";
import Link from "next/link";
import { KHUNG, PHUONG_PHAP } from "@/chu/vi";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";

export const metadata: Metadata = { title: PHUONG_PHAP.tieuDe };

export default function Page() {
  return (
    <>
      <ThanhDau />
      <main className="sc" id="noi-dung">
        <p className="n-eb">{PHUONG_PHAP.nhan}</p>
        <h1>{PHUONG_PHAP.tieuDe}</h1>
        {PHUONG_PHAP.muc.map((m) => (
          <section className="pp-muc" key={m.tieuDe}>
            <h2>{m.tieuDe}</h2>
            {m.doan.map((p, i) => <p key={i}>{p}</p>)}
          </section>
        ))}
        <section className="pp-kt">
          <h2>{PHUONG_PHAP.kyThuatTieuDe}</h2>
          <p>{PHUONG_PHAP.kyThuatMoTa}</p>
          <p className="pb">{DONG_PHIEN_BAN}</p>
        </section>
        <Link className="go" href="/lap-la-so">{KHUNG.lapLaSo}</Link>
      </main>
      <ChanTrang />
    </>
  );
}
