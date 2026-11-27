import type { Metadata } from "next";
import SapCo from "@/components/khung/SapCo";

export const metadata: Metadata = { title: "Thư viện sách" };
export default function Page() {
  return (
    <SapCo nhan="SẮP CÓ" tieuDe="Thư viện sách">
      <p>Đọc các câu sách mà phần luận trích dẫn, theo từng bộ sách đã số hóa. Phần này đang được chuẩn bị.</p>
    </SapCo>
  );
}
