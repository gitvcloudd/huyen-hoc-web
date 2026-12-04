import type { Metadata } from "next";
import { Suspense } from "react";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import TrangLichVanNien, { type CheDoLich } from "@/components/lich/TrangLichVanNien";
import { LICH_UI } from "@/chu/vi";

export const metadata: Metadata = { title: LICH_UI.tieuDe };

async function TheoCheDo({ searchParams }: { searchParams: Promise<{ che?: string }> }) {
  const { che } = await searchParams;
  const c: CheDoLich = che === "thang" || che === "doi-ngay" ? che : "ngay";
  return <TrangLichVanNien key={c} cheDau={c} />;
}

export default function Page({ searchParams }: { searchParams: Promise<{ che?: string }> }) {
  return (
    <div className="alt-page">
      <ThanhDau />
      <Suspense fallback={<TrangLichVanNien />}>
        <TheoCheDo searchParams={searchParams} />
      </Suspense>
      <ChanTrang />
    </div>
  );
}
