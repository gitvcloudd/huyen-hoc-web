# 06. KHUNG BÀI LUẬN TỔNG QUAN VÀ CÁCH VIẾT TỪNG CHƯƠNG

## 1. Cách viết một chương

1. Lấy các kết luận của chương trong Phiếu luận, kết luận mức Riêng trước. Đoạn đầu chương mở bằng nét chân dung riêng liên quan nhất tới chương, không mở bằng nhận xét chung như "bạn là người có ý chí".
2. Mỗi kết luận quan trọng thành một đoạn, hoặc hai kết luận gần nhau gom thành một đoạn. Đoạn được dựng quanh **cảnh** của kết luận: điều gì xảy ra, ở đâu, với ai, vì sao nó lặp lại ở người này. Lý do viết bằng lời đời thường. Ở Chương 1 đến Chương 9, cuối mỗi đoạn viết từ kết luận trong Phiếu luận ghi thẻ ẩn `<!-- K1.2 -->` hoặc `<!-- K1.2 K1.4 -->`; đoạn chuyển ý hoặc câu miễn trừ không viết từ kết luận nào thì không gắn thẻ.
3. Đổi cách dựng đoạn. Có đoạn đi từ cảnh tới kết luận, có đoạn đi từ kết luận tới cảnh, có đoạn so hai giai đoạn tuổi. Không lặp một khuôn cho mọi đoạn (nêu nét tính cách, "tuy nhiên, mặt trái là...", "hệ quả là...", rồi lời khuyên). Không phải đoạn nào cũng cần mặt trái, và không phải đoạn nào cũng cần lời khuyên: lời khuyên chỉ viết khi Phiếu luận ghi một việc làm cụ thể cho đúng cơ chế đó, và tối đa khoảng một phần ba số đoạn kết bằng lời khuyên.
4. Mỗi câu thêm một thông tin mới. Không diễn một ý thành nhiều câu đồng nghĩa. Chiều sâu đến từ cảnh và điều kiện cụ thể, không đến từ độ dài.
5. Trước khi viết một ý, xem Sổ ý: ý đó có chương chủ ở chương khác thì không viết lại. Cơ chế mạnh nhất của lá số dễ bị kể lại ở mọi chương; chỉ chương chủ được kể nó.
6. Câu hỏi đời thường mà Phiếu luận ghi "không đủ căn cứ" thì nói ngắn và thẳng trong một hai câu.
7. Viết theo `engine/07`.

## 2. Khung 10 chương và định dạng tệp bài luận

Bài luận viết thành một tệp Markdown đúng định dạng dưới đây, để `scripts/kiem_bai.py` kiểm và `scripts/xuat_docx.py` xuất DOCX được. Tiêu đề phải đúng từng chữ.

```
# LUẬN BÁT TỰ TỔNG QUAN
Nữ mệnh sinh 07 giờ 20 ngày 12/08/1994, nơi sinh Đà Nẵng
Giáp Tuất · Nhâm Thân · Canh Ngọ · Canh Thìn

## Dữ kiện đã khóa
| Hạng mục | Dữ kiện |
| --- | --- |
| ... | ... |

## Tóm tắt tổng quan
(văn xuôi, viết sau cùng)

# Chương 1. Bản thể, tính cách và con đường học tập
## Tính cách, cách ra quyết định và phản ứng khi gặp áp lực
## Học tập, thi cử và cách sử dụng kiến thức

# Chương 2. Gia đình, cha mẹ và các mối quan hệ xã hội
## Gia đình, sự hỗ trợ từ cha mẹ và vai trò của bạn theo thời gian
## Bạn bè, đồng nghiệp, cộng sự và người nâng đỡ

# Chương 3. Sự nghiệp, vị thế và cách tạo ra giá trị
## Cách tạo ra giá trị và hướng công việc phù hợp
## Môi trường làm việc, quyền hạn thực tế và những điểm vướng
## Những bước chuyển trong sự nghiệp theo đại vận

# Chương 4. Tài chính, thu nhập và tích lũy
## Nguồn thu nhập và mức chênh lệch giữa tiền làm ra với tiền giữ lại
## Những khoản dễ hao hụt và nguyên tắc giữ tiền
## Khả năng tích lũy qua các giai đoạn

# Chương 5. Tình cảm, bạn đời và gia đình riêng
## Đời sống tình cảm, cách yêu và lựa chọn sống độc thân
## Đời sống chung lâu dài với bạn đời

# Chương 6. Con cái, thế hệ sau và hậu vận
## Con cái và mối quan hệ với thế hệ sau
## Hậu vận và hai mặt của tuổi trung niên, cao niên

# Chương 7. Sức khỏe
# Chương 8. Di chuyển, nơi ở và tài sản cư trú
# Chương 9. Nguyên tắc làm việc, giấy tờ và trách nhiệm

# Chương 10. Đại vận, lưu niên và tổng kết
## Bảng tóm tắt các đại vận
| Thời gian | Tuổi | Đại vận | Mặt thuận | Thách thức |
## Diễn giải từng năm
### Năm 2026, Bính Ngọ, 30 tuổi, 31 tuổi mụ
## Tổng kết
```

Quy định từng phần:

- **Dữ kiện đã khóa:** bảng hai cột, đủ các dòng sau theo đúng thứ tự: Giới tính; Ngày giờ sinh dương lịch; Ngày sinh âm lịch Việt Nam; Nơi sinh và múi giờ; Quy ước đổi ngày; Năm xem và độ tuổi; Tiết khí; Khoảng cách tới mốc đổi canh; Tứ Trụ; Tàng can bốn trụ; Không Vong; Dịch Mã; Khởi vận; Đại vận hiện hành. Khoảng thời gian trong mọi bảng viết bằng chữ "đến", không dùng gạch nối.
- **Tóm tắt tổng quan:** viết sau cùng, dựng từ chân dung riêng trong Phiếu luận và giai đoạn hiện tại. Không mở bằng nhận xét ai cũng nhận được. Không giới thiệu lại phương pháp.
- **Chương 5:** hai tiểu mục ngang hàng nhau. Gọi người kia là "người yêu", "bạn đời" hoặc "người đồng hành"; không mặc định kết hôn hay sinh con. Tiểu mục đầu có một đoạn nói khoảng năm chuyện tình cảm dễ có bước tiến hoặc thay đổi đáng chú ý (dòng `T5`), kèm lý do bằng lời thường và lời mềm; nếu `T5` ghi "không nổi rõ" thì nói giai đoạn này chuyện tình cảm không phải trục chính. Câu cuối Chương 5 mời người xem kể một mốc thật (năm gặp người yêu, năm chia tay, năm về sống chung) để lần sau luận chắc hơn.
- **Chương 7, 8, 9:** văn xuôi liền mạch, không tiểu mục. Chương 7 có một hướng chính theo thiên lệch toàn cục, tối đa một hướng phụ, kèm mốc thời vận; câu cuối chương đúng nguyên văn: "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ." Chương 7 không nêu triệu chứng hẹp hay tên bệnh (xem `domains/06_SUC_KHOE.md` mục 3), kể cả khi viết từ một Phiếu luận có sẵn. Chương 9 chỉ thêm chữ "tranh chấp" vào tiêu đề khi lá số có xung khắc pháp lý mạnh. Ba chương này mỗi chương dựa trên ít nhất một cơ chế khác nhau.
- **Chương 10:** đúng ba tiểu mục. Bảng đại vận một bảng cho cả đời, mỗi đại vận nêu cả mặt thuận lẫn thách thức bằng lời thường, không thêm đoạn văn giải thích dưới bảng. Mỗi năm Lưu Niên một tiêu đề cấp ba đúng mẫu và hai đến ba đoạn văn xuôi, tổng khoảng 250 đến 450 từ: đoạn đầu nói chủ đề năm và điều năm này khác năm liền trước; đoạn sau đi qua các mốc tháng trong Phiếu luận, mỗi mốc tháng ghi rõ khoảng ngày theo tiết, mặt đời sống chịu tác động và biểu hiện dự kiến; câu cuối là một hai việc nên làm trong năm. Không mở đầu các năm bằng cùng một khung câu, không lặp nguyên văn kết luận các chương trên. Tổng kết gồm ba phần: những mối liên hệ nhân quả thật giữa các mặt đời sống (phân biệt với chuyện chỉ chạy song song); trọng tâm đời sống dịch chuyển qua các giai đoạn; năm nguyên tắc hành động đánh số, mỗi nguyên tắc gắn với một cơ chế riêng của lá số.
- **Không thêm phần nào khác:** không có lời chào, lời kết, phần "Lưu ý", phụ lục, câu hỏi gợi ý, biểu tượng cảm xúc.
- **Trình bày trong chương:** văn xuôi theo đoạn. Không dùng gạch đầu dòng trong thân chương; danh sách đánh số chỉ dùng ở năm nguyên tắc cuối bài. Chữ đậm chỉ dùng cho tiêu đề phần trong Tổng kết.

Chương 3, 4, 5 chỉ phân tích bước chuyển quanh tuổi hiện tại (giai đoạn vừa qua, đại vận đang đi, mốc giao vận kế tiếp). Bảng ở Chương 10 là nơi duy nhất liệt kê đủ các đại vận. Phân tích tuổi trung niên và cao niên để ở Chương 6.

## 3. Độ dài

Độ dài đi theo nội dung. Một bài có chân dung riêng rõ và mọi kết luận Riêng được dựng thành cảnh thường dài khoảng 8.000 đến 11.000 từ, trong đó phần từng năm khoảng 1.500 đến 2.200 từ. Không có mức tối thiểu phải đạt: bài ngắn mà ý nào cũng mới tốt hơn bài dài lặp ý. Khi bài ngắn bất thường, kiểm Phiếu luận xem có câu hỏi có tín hiệu nào chưa trả lời; khi bài dài bất thường, kiểm Sổ ý xem có cơ chế nào bị kể lại ở nhiều chương. Không bao giờ kéo dài bằng câu chung chung.

## 4. Khi vượt giới hạn độ dài đầu ra

Trên nền tảng giới hạn độ dài mỗi lượt trả lời (thường là Gemini Web), chỉ chia hai lượt khi thật sự cần. Lượt 1 dừng sau khi viết xong Chương 5 và chỉ ghi một dòng mời người xem gõ "tiếp". Lượt 2 vào thẳng Chương 6, không tóm tắt lại. Chia lượt không phải lý do để viết dài hơn.

## 5. Hai chế độ trình bày

- **Mặc định cho người xem:** chỉ có bảng dữ kiện, tóm tắt và 10 chương bằng lời đời thường. Không có đoạn giải thích căn cứ mệnh lý trong các chương, không có phụ lục kỹ thuật, không có tên phiên bản hay mã nội bộ.
- **Khi người xem hỏi căn cứ:** mở phần lý pháp cho đúng câu hỏi, dùng lại kết luận đã khóa (xem `engine/05`).
