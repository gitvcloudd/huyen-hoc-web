# Yêu cầu bản thiết kế E: hiện đại kiểu Ouranic, nội dung lối Việt

Claude (ứng dụng chat), ngày 26/11/2026. Viết cho Claude Code.

## Bối cảnh

- Người dùng đã xem bốn bản `/thiet-ke/a…d`. Hai bản **b (hiện đại tối giản)** và **c (lai, tạp chí)** không hợp phong cách Tử Vi, nên bỏ. Bản **a** và **d** giữ lại để so.
- Người dùng muốn một bản hiện đại theo kiểu **Ouranic**. Claude đã đăng nhập Ouranic (tài khoản người dùng) và xem lá số 26/10/1998, 13:00, nam, cũng là lá số người dùng đã thử ở trang `/`. Ảnh chụp ở `docs/khao_sat/ouranic_*.jpg`.
- Đọc kèm `Báo cáo giao diện lá số Tử Vi.docx` ở gốc kho. Đây là nghiên cứu độc lập của người dùng; mục "Nguyên tắc thiết kế rút ra cho web Việt" trong đó là ràng buộc chung.

## Ouranic làm gì (đã quan sát trực tiếp)

**Bố cục máy tính.** Nền trắng, chữ đen, gần như không có viền trang trí. Trang chia đôi: lá số bên trái (khoảng 45%, dính khi cuộn), phần luận bên phải.

**Thanh trên cùng:**
- nút "Quay lại";
- tên lá số kèm menu chuyển lá số;
- một dãy nút dạng viên thuốc chọn tầng thời gian: Bản mệnh · Đại hạn 22–31 · Lưu niên · Tiểu hạn · Lưu nguyệt · Lưu nhật · Lưu thời. Tầng chưa có dữ liệu thì để mờ.

**Lá số 12 cung:**
- Viền mảnh. Sao tô màu theo loại: chính tinh đậm, phụ tinh nhạt hơn, tạp diệu xám. Miếu hãm là chữ nhỏ ngay cạnh tên sao.
- Tứ Hóa là ô vuông nhỏ tô đặc màu.
- Chân mỗi cung, ba dòng nhỏ: vòng Bác Sĩ, vòng Tướng Tinh, vòng Thái Tuế. Bên phải là khoảng đại hạn, can chi và tên cung. Cung Mệnh và cung Thân có nhãn đóng khung.
- Ô giữa: tên trang, âm dương, Cục, Tứ Trụ, Mệnh chủ và Thân chủ, giờ đồng hồ, giờ âm lịch, viên thuốc "Đại hạn hiện tại 22–31 · Phúc Đức", chú giải tự hóa.

**Bấm vào một cung:** các cung không liên quan mờ đi, đường nét đứt nối cung đó với tam phương tứ chính.

**Ba chế độ xem trên cùng một lưới** (nút dưới lá số):
- Tam Hợp: đủ sao;
- Phi Tinh: chỉ chính tinh;
- Tứ Hóa: lưới tối giản chỉ còn chính tinh, chữ A, B, C, D đỏ và mũi tên giữa các cung. Chân cung ghi đồng thời tên cung gốc và tên cung theo đại hạn đang chọn.

**Dưới lá số:**
- hàng thẻ đại hạn (12 thẻ: tuổi, can chi, tên cung; thẻ đang chọn tô xanh);
- hàng thẻ lưu niên (10 năm của đại hạn: năm, tuổi, can chi);
- tiếp theo là lưu nguyệt, lưu nhật, lưu thời;
- công tắc "Chính tinh 14 · Phụ tinh/Sát tinh · Tạp diệu" để bật tắt từng tầng sao.

**Bên phải:**
- hai nút lớn "Phân tích lá số" và "Hỏi AI";
- hàng tab chủ đề: Tổng quan, Tài lộc, Sự nghiệp, Tình cảm, Tính cách, Sức khỏe, rồi các cung còn lại. Tab nâng cao có biểu tượng khóa; ta không khóa gì cả;
- chip "Chính tinh thủ Mệnh · Thiên Cơ · Cự Môn", chip cách cục ("Cơ Nguyệt Đồng Lương"), chip "4 cách cục trong sách";
- **một câu tiêu đề lớn tóm người** ("Truy đến tận gốc, nói dễ hiểu");
- một đoạn tóm tắt ba câu;
- **biểu đồ lục giác 6 mặt** (Sự nghiệp, Tài lộc, Tình cảm, Tính cách, Sức khỏe, Tổng hợp). Mỗi đỉnh ghi sao chủ của mặt đó. Có dòng chú thích: đây là độ mạnh tương đối suy từ sao, không phải điểm số;
- **ba thẻ**: Điểm mạnh cốt lõi · Cách quan hệ · Bài học trưởng thành;
- **phần luận theo tầng:** Tổng quan (đoạn văn) → Lời khuyên → "Một câu định giọng" → "Luận điểm chính", mỗi câu có trích nguồn dạng 〔sách, trang〕 → "Suy luận chính", truy được về sách, kèm giải nghĩa thuật ngữ (〔Từ ngữ〕 …);
- **các mục gập lại, mở khi muốn đọc sâu:** Cung Thân, Diễn giải lá số, Tam phương tứ chính, Đường đi của Tứ Hóa, Căn cứ, Xuất xứ kinh điển, Lưu ý rủi ro.

**Hai điểm đáng học nhất cho dự án này:**
1. **Mỗi luận điểm trích nguồn cụ thể** và có phần "suy luận truy được về sách". Bộ khớp luật của ta làm đúng việc này: mỗi luật khớp có nguồn sách và câu trích.
2. **Đọc nông trước, sâu sau:** câu tiêu đề, ba thẻ, lục giác, rồi mới đến các mục gập.

## Yêu cầu bản E (`/thiet-ke/e`, kèm `/thiet-ke/e/bai-luan` nếu cần)

Giữ cấu trúc và nhịp của Ouranic. Đổi nội dung sang lối Việt và tiếng Việt:

1. **Chữ ngang, không viết dọc.** Tên sao tiếng Việt nhiều âm tiết, viết dọc không đọc được. Bố trí trong cung như tuvihuyenkhong.vn (xem báo cáo .docx):
   - chính tinh to, có miếu hãm;
   - phụ tinh chia hai cột: cát tinh bên trái, sát tinh bên phải;
   - chân cung là các vòng sao, tiểu hạn, đại hạn.
2. **Tuần và Triệt là nhãn nhỏ nằm trên biên giữa hai cung**, như bản a đã làm.
3. **Ba chế độ xem** (đổi cho hợp Nam phái):
   - **Đủ sao**;
   - **Chính tinh & Tứ Hóa**: chỉ chính tinh, Tứ Hóa gốc và Tứ Hóa của tầng thời gian đang chọn, mỗi lớp một màu;
   - **Vận hạn**: tô cung đại hạn, tiểu hạn, lưu niên đang chọn; chân cung ghi tên cung theo hạn.

   Không vẽ mũi tên phi hóa, vì đó là lối Khâm Thiên.
4. **Thanh tầng thời gian:** Bản mệnh · Đại hạn · Tiểu hạn · Lưu niên là bắt buộc, lấy từ `horoscope` hoặc `yearlyLuck` của Nhật Nguyệt. Lưu nguyệt, lưu nhật để mờ ("sắp có"). Dưới lá số có hàng thẻ đại hạn và hàng thẻ lưu niên; bấm vào thẻ là đổi tầng.
5. **Bấm vào cung:** làm mờ các cung khác, vẽ nét đứt tới tam phương tứ chính và tô hai cung giáp. Khung phải chuyển sang tab của cung đó.
6. **Khung phải:** làm như mô tả ở trên, tiếng Việt. Thứ tự tab: Tổng quan, Tính cách, Sự nghiệp, Tài lộc, Tình cảm, Sức khỏe, Gia đạo (Điền Trạch), Phúc Đức, Phụ Mẫu, Huynh Đệ, Tử Tức, Thiên Di, Nô Bộc.
   - Nội dung tạm dùng chữ mẫu ở `web/src/lib/mau.ts`.
   - Phần "Căn cứ" hiện các luật khớp: câu trích, nguồn sách, nhãn độ chắc ("theo sách", "xu hướng").
   - Từ chuyên môn có giải nghĩa khi rê chuột hoặc chạm.
   - Tab "Hỏi AI" là ô chat chưa nối AI.
7. **Màu:**
   - nền trắng hoặc trung tính, không ngả vàng be;
   - chính tinh đen đậm, Hãm thì xám;
   - cát tinh xanh, sát tinh đỏ trầm, tạp diệu xám;
   - Tứ Hóa: Lộc xanh lá, Quyền tím, Khoa xanh dương, Kỵ đỏ, dạng ô vuông nhỏ tô đặc;
   - màu chỉ dùng khi có nghĩa.

   Phông Be Vietnam Pro. Tiêu đề lớn đậm như Ouranic.
8. **Điện thoại:** không co lưới 4×4. Làm theo nguyên tắc trong báo cáo .docx:
   - phía trên là một lưới 4×4 thu nhỏ làm bản đồ: tên cung, chính tinh viết tắt, dấu Tuần, Triệt;
   - chạm vào ô thì hiện thẻ chi tiết cung bên dưới, và tô tam phương tứ chính trên bản đồ;
   - khung phân tích xếp dưới.
9. **Ô nhập liệu:** học Ouranic, gồm:
   - chọn năm, tháng, ngày;
   - công tắc Dương lịch / Âm lịch;
   - giờ và phút, kèm con dấu tròn hiện tên giờ theo chi và khoảng giờ;
   - giới tính;
   - "Không biết giờ sinh";
   - danh sách "lá số gần đây" lưu ở `localStorage`.

   Dùng lại logic đã có của form chung.

## Dọn dẹp và giao

- Xóa `/thiet-ke/b` và `/thiet-ke/c`, cùng mã chỉ hai bản đó dùng. Cập nhật trang mục lục `/thiet-ke`.
- Chụp bản E (máy tính 1440 px, điện thoại 390 px; lúc mới mở, lúc chọn cung, ba chế độ xem, lúc chọn một đại hạn) vào `docs/thiet_ke/e_*.png`.
- Cập nhật `PLAN.md`, commit, đẩy lên GitHub, đưa đường dẫn localhost cho người dùng.
- Không đụng `engine/`, `goi_bat_tu/`, `nghien_cuu/`.
