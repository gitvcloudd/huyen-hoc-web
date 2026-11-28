import type { Metadata } from "next";
import { Suspense } from "react";
import KetQua from "@/components/khung/KetQua";

export const metadata: Metadata = { title: "Bát tự" };
export default function Page() {
  return (
    <Suspense fallback={<div className="dang-tai">Đang lập lá số…</div>}>
      <KetQua mon="bat-tu" />
    </Suspense>
  );
}
