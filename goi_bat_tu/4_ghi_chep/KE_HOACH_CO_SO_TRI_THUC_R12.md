# KẾ HOẠCH NGHIÊN CỨU: CƠ SỞ TRI THỨC LUẬN BÁT TỰ (hướng tới R12)

Người lập: Claude. Ngày: 24/11/2026. Trạng thái: nghiên cứu, chưa sửa skill.

## 1. Vì sao cần

Qua R11.1 đến R11.7, phần tính toán và phần văn đã ổn, nhưng phần luận vẫn lệch theo ba kiểu:

- **Đếm nhãn thay cho đọc cơ chế.** Ca Vũ Quang Trung: thấy nhiều Tỷ Kiếp thì viết "hiếu thắng, hay bật lại", trong khi lá số đọc theo dòng khí cho ra một người kín, tập trung sâu. Chủ dự án xác nhận bản R10.3 (đọc theo dòng khí) đúng hơn.
- **Mặc định khi thiếu dữ kiện.** Không biết nghề thì mặc định văn phòng; tương tự, có thể mặc định người xem đã có gia đình, sống ở thành phố, có thu nhập lương.
- **Nói chung chung khi thiếu cơ chế cụ thể.**

Vá theo từng ca (R11.6, R11.7) dễ thành cục bộ: quy tắc khớp một lá số mà không chắc đúng cho lá số khác. Hướng đúng là dựng từ khung lý thuyết một cơ sở tri thức đủ rộng, để mô hình tra cứu và chọn nhánh thay vì tự nghĩ ra cơ chế.

## 2. Kiến trúc ba tầng

### Tầng A: Không gian kết quả (các biến số đời sống)

Với mỗi miền đời sống, liệt kê đầy đủ các khả năng có thể xảy ra trong xã hội Việt Nam hiện nay, để mô hình chọn trong một không gian rộng thay vì rơi vào mặc định. Ví dụ:

- **Nghề:** mười kiểu môi trường (cơ quan nhà nước, doanh nghiệp nhiều cấp, tổ chức nhỏ, nhà máy và công trường, lực lượng vũ trang, tự làm bằng tay nghề, buôn bán riêng, dịch vụ trực tiếp, tự do theo dự án, nghề gắn đất đai) nhân với sáu chiều công việc (sản phẩm, không gian, nhịp, quan hệ, tự chủ, quy trình hay tay nghề).
- **Tài chính:** các nguồn thu (lương cố định, theo sản phẩm, hoa hồng, lợi nhuận kinh doanh, thu từ tài sản, hỗ trợ gia đình) và các kênh hao (chi cho người thân, góp vốn, chi để giữ vị trí, chi theo cảm hứng, rủi ro hợp đồng).
- **Tình cảm:** đến sớm hay muộn, chủ động hay bị động, khoảng cách địa lý, chênh lệch hoàn cảnh, nhiều mối hay một mối dài, sống chung không cưới, độc thân chủ động.
- **Tính cách:** các trục độc lập (hướng năng lượng ra ngoài hay vào trong, tốc độ quyết định, tự chủ hay dựa vào khung, nguyên tắc hay linh hoạt, cách phản ứng khi bị ép, khi bị so sánh, khi bị bỏ quên).
- Tương tự cho gia đình gốc, bạn bè và cộng sự, con cái, hậu vận, sức khỏe, nơi ở và di chuyển, giấy tờ và tranh chấp.

### Tầng B: Thẻ tín hiệu

Mỗi thẻ gồm:

1. **Mẫu cấu trúc** viết dưới dạng máy kiểm được: chữ nào, ở trụ nào, lực thế nào, quan hệ gì, trong mùa nào.
2. **Chức năng** của mẫu đó trong toàn cục.
3. **Các nhánh biểu hiện** trên Tầng A, mỗi nhánh có điều kiện tách (ví dụ đầu ra tĩnh hay động, có Tài lộ hay không, đại vận nào).
4. **Phản điều kiện:** khi nào thẻ không áp dụng.
5. **Độ chắc và nguồn:** sách cổ (Tử Bình Chân Thuyên, Trích Thiên Tủy và lời bình của Nhâm Thiết Tiều, Cùng Thông Bảo Giám, Tam Mệnh Thông Hội, Uyên Hải Tử Bình), Manh phái (Đoàn Kiến Nghiệp và các mệnh lệ), mệnh lệ có kết quả đời thật trong sách.

### Tầng C: Luật kết hợp

- Thứ tự ưu tiên: toàn cục và mùa, rồi dòng khí và đầu ra, rồi cách cục, rồi Thập Thần theo vị trí và lực, rồi quan hệ hợp xung hình hại, cuối cùng là thần sát.
- Cách xử lý khi hai thẻ cho kết quả ngược nhau: thẻ ở tầng cao hơn thắng, hoặc tách bằng điều kiện (với ai, giai đoạn nào).
- Cách đại vận và năm làm thẻ bật hay tắt.

## 3. Phần việc của script

- **Tính đặc trưng cấu trúc** trong `bazi_calc.py`: điểm lực ngũ hành có trọng số theo mùa và vị trí, Thập Thần nào thấu và có gốc, khí vượng nhất và chữ nhận khí đó, đầu ra tĩnh hay động, đầu ra bị vướng ở đâu.
- **Script mới khớp thẻ:** đối chiếu đặc trưng với Tầng B, in ra Phiếu tín hiệu gồm các thẻ khớp, nhánh khả dĩ và điều kiện tách.
- **Bước luận của mô hình đổi vai:** không còn tự nghĩ ra cơ chế, chỉ chọn nhánh theo điều kiện đã in, kết hợp theo Tầng C, rồi viết. `kiem_phieu.py` buộc mỗi kết luận dẫn mã thẻ.

Cách này hợp với đặc điểm của Gemini mà chủ dự án đã nhận xét: tuân thủ rất tốt những gì có cấu trúc và có máy chặn, hay trượt ở những chỗ phải tự phán đoán.

## 4. Chống cục bộ

- Thẻ dựng từ khung lý thuyết và nguồn, không dựng từ các ca đã thử.
- Năm ca hiện có chỉ dùng làm bộ kiểm hồi quy ở cuối, không dùng để sinh thẻ.
- Thêm một bộ kiểm độc lập gồm các mệnh lệ có kết quả đời thật trong sách cổ và sách Manh phái.
- Mỗi thẻ phải có ít nhất một nguồn lý thuyết; thẻ chỉ có một mệnh lệ đỡ thì ghi độ chắc thấp.

## 5. Các giai đoạn

1. **Kiểm kê tài liệu sẵn có:** `references/`, `evidence/` (khoảng 60 thẻ nguồn và 24 đơn vị rà soát), `rules/`; trích những gì dùng được cho Tầng A, B, C.
2. **Dựng Tầng A** cho đủ chín miền.
3. **Dựng phần đặc trưng cấu trúc** trong script và kiểm bằng mệnh lệ.
4. **Viết thẻ Tầng B theo miền,** ưu tiên tính cách và nghề, rồi tài chính, tình cảm, gia đình, sức khỏe, các miền còn lại.
5. **Viết Tầng C và script khớp thẻ.**
6. **Kiểm bằng mệnh lệ sách,** rồi bằng năm ca hồi quy.
7. **Tích hợp vào skill thành R12:** đổi bước Luận sang tra thẻ, cập nhật `kiem_phieu.py`.

## 6. Rủi ro

- **Khối lượng lớn,** cần nhiều phiên. Làm theo miền, mỗi miền xong là dùng được.
- **Thành bảng tra máy móc.** Giữ nhánh và điều kiện trong mỗi thẻ; thẻ chỉ mở khả năng, kết luận vẫn qua bước chọn nhánh.
- **Ngữ cảnh của Gemini có hạn.** Chỉ nạp thẻ khớp với lá số đang luận, không nạp toàn bộ cơ sở.
- **Khác biệt giữa các trường phái.** Thẻ ghi rõ trường phái; khi các phái cho kết quả khác nhau, giữ cả hai nhánh kèm điều kiện, không ép chọn một phái (đúng định hướng chủ dự án đã nêu).

## 7. Nguyên tắc làm việc

- Chưa sửa skill. R11.7 giữ nguyên làm bản dùng hiện tại.
- Kết quả nghiên cứu ghi vào `3_PHAT_TRIEN/co_so_tri_thuc/` theo từng giai đoạn.
- Mỗi giai đoạn xong, Claude báo ngắn những gì đã có và những gì đổi trong kế hoạch.
