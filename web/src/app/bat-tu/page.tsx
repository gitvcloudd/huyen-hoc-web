import type { Metadata } from "next";
import { Suspense } from "react";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import LapLaSo from "@/components/nhap/LapLaSo";

export const metadata: Metadata = { title: "Lập bản Bát Tự Tứ Trụ" };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <Suspense fallback={<LapLaSo monDau="bat-tu" />}>
        <LapLaSo monDau="bat-tu" />
      </Suspense>
      <ChanTrang />
    </div>
  );
}
