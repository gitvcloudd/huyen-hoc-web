import type { Metadata } from "next";
import { Suspense } from "react";
import TrangMonTuVi from "@/components/tuvi/TrangMonTuVi";

export const metadata: Metadata = { title: "Lá số Tử Vi" };

export default function Page() {
  return (
    <Suspense fallback={<div className="dang-tai">Đang mở trang Tử Vi…</div>}>
      <TrangMonTuVi />
    </Suspense>
  );
}
