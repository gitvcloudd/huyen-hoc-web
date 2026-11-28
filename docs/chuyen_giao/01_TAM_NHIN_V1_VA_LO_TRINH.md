# 01. Tầm nhìn, website v1 và lộ trình

## 1. Trang web này để làm gì

Đây là trang cá nhân để Vương Nguyễn lập lá số và đọc luận Tử Vi, Bát tự cho mình và bạn bè. Không bán, không quảng cáo, không mở đại trà. Ba điều quyết định chất lượng:

1. **Đúng**: lá số tính đúng, luận bám sách, không bịa.
2. **Đọc được**: người không biết huyền học đọc vẫn hiểu, thấy câu chữ tự nhiên như người viết. Không phải danh sách sao và câu sách cổ ghép lại.
3. **Kiểm được**: ai muốn biết vì sao bài nói vậy thì mở tab căn cứ ra xem, lần được về tận câu sách.

Hai môn đang đi ngược nhau: Bát tự có bài luận đầy đủ (qua AI) nhưng chưa có giao diện; Tử Vi có giao diện đẹp nhưng chưa có bài luận thật. v1 là lúc cả hai cùng đứng được.

## 2. Nguyên tắc dài hạn

- **Bộ luận nền không cần AI.** Lá số nào cũng có bài nền trong vài giây, chạy tại chỗ, không mất phí, không gửi dữ liệu đi đâu. AI đến sau để viết sâu hơn, trả lời câu hỏi, và chỉ khi người dùng chọn.
- **Dữ liệu tách khỏi chữ.** Luật lấy từ sách là căn cứ. Lời người đọc thấy là một lớp riêng, viết và soát riêng. Sửa giọng văn không làm hỏng căn cứ, và ngược lại.
- **Mọi câu trong bài nền đều có nguồn.** Câu nào không truy được về luật, thẻ hay phép tính thì không được vào bài nền.
- **Đo trước khi tin.** Bộ luận nào cũng chạy trên bộ ca chuẩn (ca sách, lá số giả), có điểm số. Thay đổi làm điểm tụt thì không nhận.
- **Ít mà chắc.** Một bài 1.500 chữ đúng và tự nhiên tốt hơn 5.000 chữ ghép máy.
- **Mở rộng được.** Khung web làm cho nhiều môn (Tử Vi, Bát tự, sau này có thể thêm môn khác), cùng một hồ sơ người.

## 3. Website v1: định nghĩa

v1 xong khi **tất cả** các dòng dưới đây đều đạt.

### 3.1 Chức năng

| # | Chức năng | Đạt khi |
|---|---|---|
| F1 | Nhập thông tin sinh một lần, dùng cho cả hai môn | Một hồ sơ: tên gọi, giới tính, ngày giờ sinh dương lịch (hoặc âm lịch), nơi sinh, múi giờ. Tử Vi và Bát tự đọc cùng hồ sơ. |
| F2 | Lá số Tử Vi | Đúng như hiện tại (đã đối chiếu `nghien_cuu/tu_vi/compare_result.json`), giao diện PA4 trên ứng dụng thật, ba giao diện màu. |
| F3 | Lá số Bát tự | Bảng tứ trụ, lực ngũ hành, vượng nhược, đại vận, lưu niên, quan hệ can chi, đúng byte với `bazi_calc.py`. |
| F4 | **Bài luận nền Tử Vi, không cần AI** | Mỗi cung có đoạn luận tự nhiên, có căn cứ, qua cổng chất lượng ở `04` mục 9. |
| F5 | **Bài luận nền Bát tự, không cần AI** | Tính cách, lục thân, sự nghiệp và tài lộc ở mức xu hướng, đại vận hiện tại, có căn cứ, qua cổng chất lượng. Không cần chốt dụng thần bằng AI (xem `04` mục 5). |
| F6 | Tab "Xem căn cứ" hai chiều | Bấm câu trong bài thì sáng căn cứ; bấm căn cứ thì sáng câu. Cho cả hai môn. |
| F7 | Bài luận sâu bằng AI (không bắt buộc) | Bát tự: đường R12.2 chạy được ngoài máy người dùng hoặc tại máy, kết quả đưa lên web. Tử Vi: AI viết lại bài nền cho mượt, không thêm ý ngoài căn cứ. |
| F8 | Riêng tư | Có mã vào trang; mỗi hồ sơ một đường dẫn khó đoán; không có danh sách công khai; không gửi tên và nơi sinh cho AI. |
| F9 | Lưu và xuất | Lưu hồ sơ (phía máy chủ hoặc tệp); xuất bài ra PDF hoặc in đẹp. |
| F10 | Trang Phương pháp | Giải thích ngắn trang đọc sách nào, theo phái nào, máy làm gì và AI làm gì, giới hạn của luận. |
| F11 | Lên mạng | Chạy trên Vercel (bản miễn phí), tên miền nếu người dùng muốn. |

### 3.2 Không thuộc v1

- Xem hợp hai người, chọn ngày, Thư viện sao và thần sát dạng bách khoa. Đường dẫn có thể đặt sẵn nhưng để trống, ghi "sắp có".
- Hỏi AI dạng trò chuyện. Để ngay sau v1 (v1.1), vì cần bài nền làm ngữ cảnh trước.
- Tử Vi phái Trung Châu, phi tinh.
- Tài khoản người dùng, đăng nhập.
- Ứng dụng điện thoại riêng (web phải chạy tốt trên điện thoại là đủ).

## 4. Còn thiếu gì để xong v1

Đây là câu người dùng hỏi. Xếp theo độ lớn của việc.

### Lớn (mỗi mục vài tuần)

1. **Bộ luận nền Tử Vi chưa có.** Có 19.099 luật nhưng mới là nguyên liệu. Còn thiếu:
   - gộp các luật cùng ý;
   - cách chọn luật khi lá số khớp hàng trăm luật cùng lúc, và cách xử khi các luật nói ngược nhau;
   - lớp lời cho người đọc;
   - cách ghép đoạn thành bài.
   Thiết kế ở `04`.
2. **Lời văn chưa đạt.** `claim_text` trong cơ sở dữ liệu là lời sách cổ rút gọn. Lời trên web là mẫu câu máy ghép. Cả hai đều chưa đưa thẳng cho người đọc được. Cần một thư viện lời viết riêng và quy trình soát. Xem `05`.
3. **Bát tự chưa có đường luận không cần AI.** Kế hoạch R13 có rồi nhưng chưa làm. v1 dùng cách gọn hơn ở `04` mục 5: luận phần máy đã tính chắc, không đòi chốt dụng thần.
4. **Chưa có bộ ca chuẩn để chấm luận.** Bảng `cases` mới có 70 ca, chưa có điểm số, chưa có cách chấm. Không có bộ này thì không biết bộ luận tốt lên hay xấu đi.

### Vừa (mỗi mục vài ngày)

5. Ứng dụng web thật. **Đã có** (Việc 2, Việc 2b; `07`).
6. Đưa dữ liệu luận lên web: định dạng gói dữ liệu, kích thước, cách tải (xem `04` mục 8).
7. Lớp riêng tư và lên mạng. Đã có lớp mã vào trang tối thiểu và các bước triển khai dự kiến (`07` Phần 10); chưa triển khai, chưa có lớp riêng tư đầy đủ (F8).
8. Đường chạy AI cho Bát tự ngoài máy người dùng (Gemini tách bước, hoặc GitHub Actions). Phải đo thời gian thật.
9. Xuất PDF. **Đã có** bản in A4 lưu được PDF từ trình duyệt (Việc 2b Giai đoạn 8).
10. Trang Phương pháp, trang giới thiệu, trang lỗi, trang trống. Trang lỗi và trang trống đã có; trang Phương pháp chờ Claude chat soạn chữ.

### Nhỏ nhưng dễ quên

11. Soát toàn bộ chữ trên giao diện: tên tab, nút, thông báo, chú thích (ví dụ "Ra ngoài"). Chữ đã gom về `web/src/chu/vi.ts`, nhãn tab Tử Vi đã đổi; soát toàn bộ theo `05` vẫn là WP3.
12. Dữ liệu mẫu để thử: vài lá số giả công khai được, thay cho ba ca người thật. Web đã dùng lá số giả cho ảnh và kiểm; bộ tính vẫn còn ngày sinh ba ca trong ca tự kiểm (A11).
13. Giờ sinh không rõ: cho chọn "không rõ giờ", Bát tự chạy ba trụ, Tử Vi báo không lập được. Hiện web lập theo giờ Tý và nhắc rõ; Bát tự ba trụ chờ skill.
14. Năm nhuận âm lịch, giờ Tý đầu và giờ Tý cuối, giờ mùa hè trước 1975 ở Việt Nam, sinh ở nước ngoài. **Đã làm** ở Việc 2b (B9), theo đề xuất D12.
15. Ghi phiên bản: bài luận ghi rõ được tạo bằng bộ luật phiên bản nào, để sau này tái tạo được. Dòng phiên bản đã có (bản dựng, bộ tính, bộ luật "chưa có").
16. Sao lưu cơ sở dữ liệu và thư viện lời (hiện chỉ có trên một máy).

## 5. Lộ trình

Các mốc nối tiếp nhau. Trong mỗi mốc các mảng chạy song song. Không ghi ngày cố định; mỗi mốc xong khi đạt tiêu chí.

### M0. Nền móng (đang chạy)
- Antigravity: chạy tiếp Pha 3A (Đợt A, B) theo file 06.
- Claude Code: Việc 2 (ứng dụng web, Bát tự giao diện). **Xong 28/11** cùng Việc 2b; `web/` đã chuyển cho Antigravity.
- **Xong khi:** Việc 2 báo cáo đạt; Pha 3A hết Đợt A, B.

### M1. Lời và căn cứ
- Viết chuẩn tiếng Việt thành bảng kiểm chạy được (WP2).
- Soát và sửa chữ trên giao diện hiện có (WP3).
- Dựng bộ ca chuẩn và cách chấm (WP4).
- Thử nghiệm lớp lời trên một lát mỏng: **cung Mệnh, 14 chính tinh**, đủ các trạng thái miếu, vượng, hãm (WP5).
- **Xong khi:** lát mỏng cung Mệnh đọc lên người dùng thấy tự nhiên; bộ ca chuẩn chấm được.

### M2. Bộ luận nền Tử Vi
- Gộp luật (Pha 4) theo cách ở `04` mục 3.
- Lớp lời cho 12 cung.
- Bộ chọn và ghép bài.
- Đưa lên web, tab căn cứ.
- **Xong khi:** đạt F4 và F6 (phần Tử Vi).

### M3. Bộ luận nền Bát tự
- Bài nền từ các phép tính chắc (`04` mục 5).
- Đường AI R12.2 chạy được và đưa lên web.
- **Xong khi:** đạt F5, F6 (Bát tự), F7.

### M4. Hoàn thiện và lên mạng
- Riêng tư, xuất PDF, trang Phương pháp, các trường hợp đặc biệt ở mục 4.
- Soát toàn bộ lần cuối theo `05`.
- **Xong khi:** đạt F8 đến F11; người dùng mở cho một người bạn dùng thử.

### Sau v1
- v1.1: Hỏi AI dựa trên bài nền và căn cứ.
- v1.2: Xem hợp, Thư viện.
- Pha 3B có chọn lọc, Đợt C, Trung Châu thành lớp riêng.
- Bát tự R13 đầy đủ: máy chốt nền.
- Tái luận: người dùng ghi sự kiện đã xảy ra, bộ luận điều chỉnh. Chỉ khi người được luận đồng ý, và không dùng để chỉnh luật chung.

## 6. Rủi ro lớn và cách giữ

| Rủi ro | Cách giữ |
|---|---|
| Bộ luận ghép ra bài dài, lủng củng, nói ngược nhau | Giới hạn số ý mỗi cung; xử mâu thuẫn trước khi viết; chấm bằng bộ ca chuẩn; người dùng đọc lát mỏng trước khi mở rộng. |
| Viết lại lời làm sai ý sách | Lời người đọc luôn gắn với luật gốc; soát độ trung thành bằng bảng kiểm ở `05` mục 5; lời sách vẫn xem được. |
| Ba tác tử làm chồng chéo, ghi đè nhau | Mỗi thư mục một chủ; giao tiếp qua tệp đánh số; xem `02`. |
| Hết hạn mức Gemini giữa chừng | Bộ nền không cần AI; mọi bước AI phải dừng giữa chừng và chạy tiếp được. |
| Lộ dữ liệu bạn bè | Kho riêng tư; không đưa ca thật vào bản dựng; không gửi tên và nơi sinh cho AI; mã vào trang. |
| Phạm vi phình mãi không xong | Bảng mục 3 là hợp đồng v1. Thêm gì thì phải ghi vào "Sau v1" hoặc người dùng đồng ý đổi bảng. |
