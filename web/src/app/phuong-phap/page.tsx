import type { Metadata } from "next";
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { KHUNG, PHUONG_PHAP_UI as C } from "@/chu/vi";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";

export const metadata: Metadata = { title: KHUNG.phuongPhap };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <main id="noi-dung" className="alt-page-in">
        <div className="alt-in alt-pp-wrap">
          <header className="alt-pg-head">
            <p className="alt-eyebrow">{C.nhan}</p>
            <h1>{C.tieuDe}</h1>
            <p className="alt-pg-sub">{C.moTa}</p>
          </header>

          <article className="alt-pp-card khung-kep">
            <section>
              <h2>1. Tử Vi Đẩu Số (Nam phái)</h2>
              <p>
                Lá số Tử Vi an sao bằng bộ tính Nhật Nguyệt (<code>@nhatnguyet/ziwei</code>), đối chiếu lịch Việt Nam UTC+7 và đổi ngày âm dương theo thuật toán thiên văn Jean Meeus.
              </p>
              <p>
                Bài luận nền 13 chương chạy hoàn toàn trên trình duyệt bằng bộ luật biên dịch từ 14 đầu sách trụ cột Nam phái (<em>Tử Vi Đẩu Số Tân Biên</em>, <em>Tử Vi Đẩu Số Toàn Thư</em>, <em>Tử Vi Nghiệm Lý</em> của Thiên Lương, <em>Tử Vi Hàm Số</em>, cùng các bộ phú giải cổ truyền). Trong mục <b>Căn cứ sách</b> của từng chương, bạn có thể mở đọc nguyên văn trích dẫn đã đối chiếu.
              </p>
            </section>

            <section>
              <h2>2. Bát Tự Tứ Trụ</h2>
              <p>
                Bốn trụ Năm, Tháng, Ngày, Giờ cùng Đại vận và Lưu niên được lập theo ranh 24 Tiết khí chính xác tới phút (NASA/IMCCE VSOP87D rút gọn, nạp qua hàm Python R12.2). Lịch sử đổi múi giờ Việt Nam giai đoạn 1947–1975 và giờ sinh ở nước ngoài được quy đổi rõ ràng trước khi lập trụ.
              </p>
            </section>

            <section>
              <h2>3. Lịch vạn niên, Chọn ngày tốt và Xem tuổi</h2>
              <p>
                Lịch âm dương, Can Chi, 24 Tiết khí, Nhị thập bát tú và 12 canh giờ hoàng đạo lấy từ lõi thiên văn <code>@nhatnguyet/am-lich</code> (giờ Việt Nam UTC+7). Bảng 12 Trực (Kiến Trừ thập nhị khách), 12 Thần trực ngày, 60 Nạp âm, Cửu diệu, 8 niên hạn, Kim lâu, Hoang ốc và Tam tai áp dụng theo quy ước truyền thống Việt Nam.
              </p>
              <p>
                Các công cụ chọn ngày và xem tuổi theo năm sinh chỉ là tra cứu dân gian tham khảo cho kế hoạch sinh hoạt, không thay thế lá số đầy đủ ngày giờ sinh và không dùng để quyết định các vấn đề lớn về y tế, tài chính hay pháp lý.
              </p>
            </section>

            <section>
              <h2>4. Quyền riêng tư dữ liệu</h2>
              <p>
                Toàn bộ thông tin ngày giờ sinh của bạn nằm sau dấu <code>#</code> trên đường dẫn trình duyệt, nên máy chủ lưu trữ và hệ thống tạo ô xem trước của ứng dụng nhắn tin không nhận được dữ liệu cá nhân của bạn. Danh sách <b>Hồ sơ đã lập</b> chỉ lưu cục bộ trong trình duyệt hiện tại và có thể xuất ra tệp JSON bất cứ lúc nào.
              </p>
            </section>

            <section className="alt-pp-ver">
              <h2>5. Phiên bản bản dựng</h2>
              <p className="pb">{DONG_PHIEN_BAN}</p>
            </section>

            <div className="alt-pp-act">
              <Link className="alt-btn-pri" href="/lap-la-so">{KHUNG.lapLaSo}</Link>
              <Link className="alt-btn-sec" href="/">{KHUNG.quayLai} Trang chủ</Link>
            </div>
          </article>
        </div>
      </main>
      <ChanTrang />
    </div>
  );
}
