import type { Metadata } from "next";
import { Suspense } from "react";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import TrangXemTuoi from "@/components/lich/TrangXemTuoi";
import { XEM_TUOI_UI } from "@/chu/vi";

export const metadata: Metadata = { title: XEM_TUOI_UI.tieuDe };

async function NoiDung({ searchParams }: { searchParams: Promise<{ nam?: string }> }) {
  const { nam } = await searchParams;
  const n = nam ? Number(nam) : undefined;
  return <TrangXemTuoi namDau={n && Number.isFinite(n) ? n : undefined} />;
}

export default function Page({ searchParams }: { searchParams: Promise<{ nam?: string }> }) {
  return (
    <div className="alt-page">
      <ThanhDau />
      <Suspense fallback={<TrangXemTuoi />}>
        <NoiDung searchParams={searchParams} />
      </Suspense>
      <ChanTrang />
    </div>
  );
}
