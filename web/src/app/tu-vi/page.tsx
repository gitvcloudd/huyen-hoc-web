import type { Metadata } from "next";
import { Suspense } from "react";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import LapLaSo from "@/components/nhap/LapLaSo";

export const metadata: Metadata = { title: "Lập lá số Tử Vi" };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <Suspense fallback={<LapLaSo monDau="tu-vi" />}>
        <LapLaSo monDau="tu-vi" />
      </Suspense>
      <ChanTrang />
    </div>
  );
}
