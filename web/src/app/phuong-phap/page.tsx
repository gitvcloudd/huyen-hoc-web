import type { Metadata } from "next";
import SapCo from "@/components/khung/SapCo";

export const metadata: Metadata = { title: "Phương pháp và nguồn sách" };
export default function Page() {
  return (
    <SapCo nhan="SẮP VIẾT" tieuDe="Phương pháp và nguồn sách">
      <p>Trang này sẽ nói ngắn gọn cách lập lá số (lịch Việt Nam UTC+7, bộ lập số Nhật Nguyệt cho Tử Vi, bộ tính R12 cho Bát Tự) và các bộ sách mà phần luận dựa vào.</p>
      <p>Luận Tử Vi và Bát Tự nói về xu hướng, không phán chắc. Đừng dựa vào đây để quyết định việc lớn về sức khỏe, tiền bạc hay pháp lý.</p>
    </SapCo>
  );
}
