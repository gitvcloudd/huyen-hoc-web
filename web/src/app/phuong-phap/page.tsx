import type { Metadata } from "next";
import Link from "next/link";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { TieuDeCongCu } from "@/components/khung/DauTrang";
import { KHUNG, PHUONG_PHAP_UI as C } from "@/chu/vi";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";

export const metadata: Metadata = { title: KHUNG.phuongPhap };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <main id="noi-dung" className="alt-main alt-util-main">
        <TieuDeCongCu
          nhan={C.nhan}
          tieuDe="Phương pháp"
          tieuDeNghieng="và nguồn sách"
          moTa={C.moTa}
        />

        <section className="alt-util-stage">
          <div className="alt-in">
            <article className="alt-pp-card khung-kep">

              <section className="alt-pp-sec">
                <div className="alt-pp-head">
                  <span className="alt-pp-idx">Mục 01 · Tử Vi Nam phái</span>
                  <h2>1. Tử Vi Đẩu Số (Nam phái)</h2>
                </div>
                <div className="alt-pp-body">
                  <p>
                    Lá số Tử Vi an sao bằng bộ tính Nhật Nguyệt (<code>@nhatnguyet/ziwei</code>), đối chiếu lịch Việt Nam UTC+7 và đổi ngày âm dương theo thuật toán thiên văn Jean Meeus.
                  </p>
                  <p>
                    Bài luận nền 13 chương chạy hoàn toàn trên trình duyệt bằng bộ luật biên dịch từ 14 đầu sách trụ cột Nam phái (<em>Tử Vi Đẩu Số Tân Biên</em>, <em>Tử Vi Đẩu Số Toàn Thư</em>, <em>Tử Vi Nghiệm Lý</em> của Thiên Lương, <em>Tử Vi Hàm Số</em>, cùng các bộ phú giải cổ truyền). Trong mục <b>Căn cứ sách</b> của từng chương, bạn có thể mở đọc nguyên văn trích dẫn đã đối chiếu.
                  </p>
                  <ul className="alt-pp-tags" aria-label="Thông số Tử Vi">
                    <li>14 đầu sách Nam phái</li>
                    <li>13 chương luận nền tại chỗ</li>
                    <li>Trích dẫn nguyên văn theo từng câu</li>
                  </ul>
                </div>
              </section>

              <section className="alt-pp-sec">
                <div className="alt-pp-head">
                  <span className="alt-pp-idx">Mục 02 · Tứ Trụ Tiết khí</span>
                  <h2>2. Bát Tự Tứ Trụ</h2>
                </div>
                <div className="alt-pp-body">
                  <p>
                    Bốn trụ Năm, Tháng, Ngày, Giờ cùng Đại vận và Lưu niên được lập theo ranh 24 Tiết khí chính xác tới phút (bộ tính thiên văn NASA/IMCCE VSOP87D rút gọn). Lịch sử đổi múi giờ Việt Nam giai đoạn 1947–1975 và giờ sinh ở nước ngoài được quy đổi rõ ràng trước khi lập trụ.
                  </p>
                  <p>Bài Xem ngay gồm 10 chương với 145 thẻ căn cứ. Luận sâu và Hỏi AI sử dụng tóm tắt lá số ẩn danh để giải thích thêm theo câu hỏi của bạn.</p>
                  <ul className="alt-pp-tags" aria-label="Thông số Bát Tự">
                    <li>24 Tiết khí chuẩn phút (VSOP87D)</li>
                    <li>Quy đổi múi giờ 1947–1975</li>
                    <li>Tàng can &amp; Đại vận, lưu niên</li>
                  </ul>
                </div>
              </section>

              <section className="alt-pp-sec">
                <div className="alt-pp-head">
                  <span className="alt-pp-idx">Mục 03 · Lịch pháp Việt Nam</span>
                  <h2>3. Lịch vạn niên, Chọn ngày tốt và Xem tuổi</h2>
                </div>
                <div className="alt-pp-body">
                  <p>
                    Lịch âm dương, Can Chi, 24 Tiết khí, Nhị thập bát tú và 12 canh giờ hoàng đạo lấy từ lõi thiên văn <code>@nhatnguyet/am-lich</code> (giờ Việt Nam UTC+7). Bảng 12 Trực (Kiến Trừ thập nhị khách), 12 Thần trực ngày, 60 Nạp âm, Cửu diệu, 8 niên hạn, Kim lâu, Hoang ốc và Tam tai áp dụng theo quy ước truyền thống Việt Nam.
                  </p>
                  <p>
                    Các công cụ chọn ngày và xem tuổi theo năm sinh chỉ là tra cứu dân gian tham khảo cho kế hoạch sinh hoạt, không thay thế lá số đầy đủ ngày giờ sinh và không dùng để quyết định các vấn đề lớn về y tế, tài chính hay pháp lý.
                  </p>
                  <ul className="alt-pp-tags" aria-label="Thông số Lịch pháp">
                    <li>Lịch Việt Nam UTC+7</li>
                    <li>12 Trực · 28 Tú · 60 Nạp âm</li>
                    <li>Tra cứu dân gian tham khảo</li>
                  </ul>
                </div>
              </section>

              <section className="alt-pp-sec">
                <div className="alt-pp-head">
                  <span className="alt-pp-idx">Mục 04 · Bảo mật cục bộ</span>
                  <h2>4. Quyền riêng tư dữ liệu</h2>
                </div>
                <div className="alt-pp-body">
                  <p>
                    Tử Vi tính hoàn toàn trên trình duyệt. Khi lập Bát Tự, ngày giờ sinh được gửi ẩn danh tới máy chủ để tính trụ theo tiết khí, không kèm họ tên hoặc nơi sinh. Luận sâu và Hỏi AI chỉ gửi tóm tắt lá số ẩn danh. Thông tin trên đường dẫn nằm sau dấu #; danh sách hồ sơ lưu cục bộ trên trình duyệt và có thể xuất ra tệp JSON.
                  </p>
                  <ul className="alt-pp-tags" aria-label="Nguyên tắc bảo mật">
                    <li>Dữ liệu sinh nằm sau dấu #</li>
                    <li>Lưu cục bộ trên trình duyệt</li>
                    <li>Xuất / nhập tệp JSON chủ động</li>
                  </ul>
                </div>
              </section>

              <section className="alt-pp-sec alt-pp-ver">
                <div className="alt-pp-head">
                  <span className="alt-pp-idx">Mục 05 · Đối chiếu mã nguồn</span>
                  <h2>5. Phiên bản bản dựng</h2>
                </div>
                <div className="alt-pp-body">
                  <div className="alt-pp-ver-box">
                    <p className="pb">{DONG_PHIEN_BAN}</p>
                  </div>
                </div>
              </section>

              <div className="alt-pp-act">
                <p className="alt-pp-foot-note">
                  Mọi trích dẫn gốc đều mở xem trực tiếp tại mục <b>Căn cứ sách</b> của từng chương luận.
                </p>
                <div className="alt-pp-btns">
                  <Link className="alt-btn-pri" href="/tu-vi">Lập lá số Tử Vi →</Link>
                  <Link className="alt-btn-sec" href="/bat-tu">Lập Bát Tự →</Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <ChanTrang />
    </div>
  );
}
