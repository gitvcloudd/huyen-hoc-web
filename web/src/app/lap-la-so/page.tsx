import type { Metadata } from "next";
import { Suspense } from "react";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import LapLaSo, { type MonChon } from "@/components/nhap/LapLaSo";

export const metadata: Metadata = { title: "Lập lá số" };

/** Môn mặc định theo tranh vừa bấm (?mon=). */
async function TheoMon({ searchParams }: { searchParams: Promise<{ mon?: string }> }) {
  const { mon } = await searchParams;
  const m: MonChon = mon === "bat-tu" || mon === "ca-hai" ? mon : "tu-vi";
  return <LapLaSo key={m} monDau={m} />;
}
export default function Page({ searchParams }: { searchParams: Promise<{ mon?: string }> }) {
  return (
    <>
      <ThanhDau />
      <Suspense fallback={<LapLaSo />}><TheoMon searchParams={searchParams} /></Suspense>
      <ChanTrang />
    </>
  );
}
