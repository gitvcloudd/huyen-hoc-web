"use client";
/* Trang kết quả của một hồ sơ: đọc mã trên đường dẫn và ngày giờ sinh trên URL, rồi dựng trang của môn.
   Chỉ dựng trong trình duyệt (lá số đo theo kích thước thật, danh sách hồ sơ ở localStorage). */
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { use, useMemo } from "react";
import { browser } from "react-dom";
import TrangTuVi from "@/components/tuvi/TrangTuVi";
import TrangBatTu from "@/components/bat-tu/TrangBatTu";
import { DS, docThamSo, type HoSo, type Mon } from "@/lib/ho-so";

export default function KetQua({ mon }: { mon: Mon }) {
  use(browser("Lá số dựng theo kích thước thật của màn hình và đọc danh sách hồ sơ trong trình duyệt."));
  const { ma } = useParams<{ ma: string }>();
  const sp = useSearchParams();
  const hs = useMemo<HoSo | null>(() => docThamSo(ma, new URLSearchParams(sp.toString())) || DS.lay().find((x) => x.ma === ma) || null, [ma, sp]);
  if (!hs) return (
    <main className="loi-hs"><h1>Không mở được lá số</h1><p>Đường dẫn thiếu ngày giờ sinh hoặc mã hồ sơ không đúng. Lập lại lá số hoặc chọn trong danh sách đã lập.</p><Link href="/lap-la-so">Lập lá số</Link></main>
  );
  return mon === "tu-vi" ? <TrangTuVi key={hs.ma + sp.toString()} hs={hs} /> : <TrangBatTu key={hs.ma + sp.toString()} hs={hs} />;
}
