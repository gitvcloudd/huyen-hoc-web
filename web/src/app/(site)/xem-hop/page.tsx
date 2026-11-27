import type { Metadata } from "next";
import SapCo from "@/components/khung/SapCo";

export const metadata: Metadata = { title: "Xem hợp lá số" };
export default function Page() {
  return (
    <SapCo nhan="SẮP CÓ" tieuDe="Xem hợp lá số">
      <p>Đặt hai lá số cạnh nhau để xem chỗ hợp, chỗ vênh. Phần này đang được chuẩn bị.</p>
    </SapCo>
  );
}
