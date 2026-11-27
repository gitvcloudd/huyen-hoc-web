# Đánh giá PA4 so với Ouranic (27/11/2026)

Chạy theo khung của skill `design:design-critique` trên các ảnh `gop_y/pa4_*`, `anh/pa4_*`, đặt cạnh `gop_y/ouranic_*`. Số đo tương phản do script đo theo công thức WCAG.

## Ấn tượng chung

PA4 đã bắt đúng khung của Ouranic: lá số dính bên trái, khung phân tích bên phải, thẻ chủ đề, lục giác. Nhưng bản này còn thua ở ba chỗ người dùng nhìn thấy đầu tiên:
- lá số cắt sao (ô ghi "+n", tên rút "Thi…", chân ô "Hỷ Th…");
- chữ và đường kẻ nhạt;
- phần luận đọc như danh sách câu rời, chưa thành bài văn.

## Dùng được không

| Điều thấy | Mức | Cách sửa |
|---|---|---|
| Ô cung giấu tạp diệu thành "+2", "+8" và cắt tên sao, tên vòng sao bằng "…". Ouranic hiện đủ, kể cả cung 14 sao. | 🔴 nặng | Xếp sao thành lưới hai cột, độ sáng ghi dòng nhỏ dưới tên; phông hẹp; nới cột lá số; ô cao theo nội dung (mục 1.2). |
| Bấm thẻ chủ đề ở khung phải cũng chọn cung và vẽ đường, tức là tương tác hai chiều. Người xem mất chỗ đang đứng trên lá số. | 🔴 nặng | Chỉ một chiều: bấm cung thì đổi thẻ; bấm thẻ chỉ đổi phần luận (mục 1.4). |
| Bấm cung ở 10_pa4: chân ô bị cắt ("Tài Bạ", "M"), nhãn tầng vận chen lên chính tinh. | 🔴 nặng | Như trên; chân ô xuống dòng thay vì cắt. |
| Trang chủ có nút "Lập lá số" thừa dưới tranh. Ouranic dùng chính tấm tranh làm nút. Trang không cuộn, chỉ đổi khi bấm menu. | 🟡 vừa | Bỏ nút, tranh có tên mục, phụ đề, câu mời; trang cuộn từng màn có snap (mục 1.1). |
| Hỏi AI chỉ là một bong bóng và ô nhập; không có lịch sử, không có trạng thái trống; hàng thẻ chủ đề vẫn hiện. | 🟡 vừa | Khung hai cột: lịch sử 280 px, vùng trò chuyện có trạng thái trống và ô nhập dính đáy (mục 1.6). |
| Ba thẻ đầu trang Tổng quan chỉ có một mẩu câu viết thường ("tinh tế, chu đáo…"); thẻ "Cách quan hệ" lấy nhầm nghĩa, ra "Nóng vội, độc đoán". | 🟡 vừa | Hai, ba câu đầy đủ, có biểu tượng; lấy từ Nô Bộc và Phu Thê (mục 1.5). |
| Tuần, Triệt trên điện thoại bị đẩy ra ngoài khung. | 🟡 vừa | Ở màn hẹp, nhãn đè lên biên chung, nằm trong khung (mục 1.2). |
| Giao diện tối nền gần đen `#0F1115`, nhiều mảng xanh bão hòa ở thẻ vận, gây chói. | 🟡 vừa | Nền than `#16181C`–`#1B1D21`, bề mặt nổi sáng hơn một bậc, màu nhấn dịu đi (mục 1.7). |

## Thứ bậc nhìn

- **Mắt chạm đầu tiên**:
  - ở trang lá số là các nhãn tên cung đỏ trong ô màu và các khối Hóa đặc, chứ chưa phải tên chính tinh;
  - ở Ouranic, mắt chạm cụm sao trước, nhãn cung đỏ nhỏ ở chân ô.
- **Nhịp đọc ở khung phải**:
  - tiêu đề lớn, rồi tóm tắt, lục giác, ba thẻ, các mục;
  - thứ tự này đúng, nhưng tiêu đề các mục (17 px) gần bằng chữ thân, không có vạch dưới, nên các phần dính vào nhau. Ouranic dùng tiêu đề lớn hơn và kẻ một đường mảnh.
- **Nhấn sai chỗ**: ô cung đang chọn và các cung tam phương đều viền giống nhau. Ouranic viền xám đậm cho tam phương, đường nét đứt xám có chấm đầu.

## Nhất quán

| Thành phần | Vấn đề | Cách sửa |
|---|---|---|
| Màu | Mã màu cứng rải trong thành phần (`#9A7B4F`, `#7A5B33`, `#FBE9E7`, `#9A63D0`…) nên theme tối phải vá từng chỗ. | Dựng ba tầng biến: gốc, vai trò, thành phần. Thành phần chỉ dùng biến (mục 1.8). |
| Chữ | Cỡ chữ trong ô đặt ở `.cell`, nên quy tắc phóng chữ cho màn lớn của `base.css` (đặt ở `.chart`) không có tác dụng với PA4. | Đặt cỡ chữ PA4 theo bề rộng ô, đo thật. |
| Thẻ chủ đề | Mười ba thẻ cùng một trọng lượng; Ouranic tách sáu thẻ chính với các cung còn lại. | Giữ một hàng, nhưng ẩn hàng thẻ khi đang ở Hỏi AI. |

## Trợ năng (số đo)

- **Đường kẻ ô** `#CDD1D8` trên trắng chỉ đạt 1,53:1, cần từ 2,5:1 trở lên.
- **Chữ phụ trong ô** `--ink3 #8A909B` trên trắng đạt 3,21:1, dưới mức 4,5:1 cho chữ nhỏ.
  - Chữ tạp diệu `#7A808B` đạt 3,97:1.
  - Chữ vàng nâu `#9A7B4F` ở trang nhập đạt 3,95:1.
  - Vòng Tràng Sinh màu xanh `#2F8A4E` đạt 4,32:1, đều chưa đạt.
- **Theme tối:** đường kẻ `#323743` trên `#0F1115` chỉ 1,59:1, các ô gần như dính vào nhau.
- **Vùng chạm trên điện thoại:** chip menu và nút tầng thời gian cao khoảng 30–34 px, dưới 44 px.
- **Chữ luận:** 15 px, màu `--ink2`, xám trung tính. Ouranic dùng khoảng 18 px và gần đen. PA4 trông mảnh và nhạt hơn.

## Chỗ đã tốt

- Bố cục hai cột, lá số dính, khung phải cuộn riêng: đúng nhịp Ouranic.
- Làm mờ cung không liên quan khi bấm: người dùng thích, giữ lại.
- Thẻ đại hạn, lưu niên, lưu nguyệt đặt ngay dưới lá số, đổi là lá số đổi theo.
- Bản điện thoại: bản đồ thu nhỏ và thẻ chi tiết cung dưới bản đồ dùng tốt.
- Hướng quanh khung và chân ô có ba vòng sao: đúng tinh thần Ouranic.

## Ưu tiên sửa

1. **Lá số hiện đủ sao, không cắt chữ.** Đây là chỗ hỏng lớn nhất và là lý do người dùng mở trang. Làm theo bốn bước của mục 1.2, đo trên các lá số khó.
2. **Độ rõ:** viền ngoài, đường kẻ, cỡ và màu chữ trong ô, chữ phần luận. Sửa theo biến, đo bằng script.
3. **Tương tác một chiều và trạng thái bấm cung tinh tế hơn.** Sau đó đến trang chủ cuộn từng màn, Hỏi AI, ba theme.
