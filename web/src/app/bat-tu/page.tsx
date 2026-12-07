import type { Metadata } from "next";
import { Suspense } from "react";
import TrangMonBatTu from "@/components/bat-tu/TrangMonBatTu";

export const metadata: Metadata = { title: "Lá số Tứ Trụ Bát Tự" };

export default function Page() {
  return (
    <Suspense fallback={<div className="dang-tai">Đang mở trang Bát Tự…</div>}>
      <TrangMonBatTu />
    </Suspense>
  );
}
