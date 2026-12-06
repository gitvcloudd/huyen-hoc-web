# TẬP 10 · KHO MỆNH LỆ VÀ PHÉP KIỂM TRA LUẬN MỆNH

**Bản thực hành phiên 7/8.** Thay vai trò của tập 10 bản thảo gốc từ chuẩn đối chiếu sự kiện lịch sử trúng 100% thành **hệ thống bài tập kiểm tra thuật pháp và lập luận Bát Tự**. Bản gốc bảo lưu ở kho kiểm toán dự án. Không lấy số năm sự kiện, học vị tác giả, lời thuật “đoán trúng” hay nhãn `VERIFIED_MATCH` của bản thảo gốc làm tiêu chuẩn phán quyết thuật pháp.

## 1. Bốn nhóm hồ sơ cần giữ tách biệt

| Nhóm | Nguồn | Dùng để học/kiểm gì | Giới hạn |
|---|---|---|---|
| A. Bài lý thuyết và mệnh lệ do tác giả người thật giải thích | *Thiên Lý Mệnh Cảo*, *Tử Bình Chân Thuyên Bình Chú*, *Manh Phái Sơ…*, *Bát Tự Trân Bảo Giảng Nghĩa*, *Lục Thân Cao Cấp Diện Thụ* | Nhận diện cấu trúc, điều kiện, chuỗi giải thích | Không tự lấy lời bình là kết quả độc lập đã chứng thực |
| B. Mệnh lệ có năm/vận và lời thuật của người thật | Các sách trên, có nguyên bản xác định | Học kỹ thuật luận ứng kỳ và ứng tượng | Sự kiện được tác giả kể, không bắt buộc ngoài đời đã được xác minh |
| C. Mệnh lệ 200 `CASE-*` bản thảo gốc xây dựng | Danh mục 3.1 đã kiểm toán | Kiểm hình thức Can Chi, phát hiện sai luận và luyện tập phân tích | Không lấy kết quả sự kiện là chuẩn; có nhiều giờ sinh và tiểu sử không truy nguyên |
| D. Bài luận từ trang mạng không xác định người viết, nội dung AI | Sưu tầm bên ngoài | Không nhập kho chuẩn | Không chứng thực nguồn người luận, không dùng để “dạy” Skill |

**Không dùng chung `REF-*` với `CASE-*`.** `REF` là đường dẫn đến tri thức trong sách; `CASE` là một hồ sơ lá số, có thể chỉ là ví dụ do tác giả/bản thảo gốc tạo. Mã trùng không chứng minh hai hồ sơ cùng người.

## 2. Bản ghi ca tối thiểu, có thể sử dụng được

```json
{
  "case_id": "TL08",
  "source_author": "Thiên Lý Mệnh Cảo",
  "source_file": "Thiên Lý Mệnh Cảo.pdf",
  "source_locator": "PDF p.21 (đối chiếu file cung cấp)",
  "natal": {"year":"Đinh Mão", "month":"Giáp Thìn", "day":"Tân Mão", "hour":"Mậu Tý"},
  "fortune_input": null,
  "assignment": "Luận con đường Tài–Sát–Ấn và đối kháng Tài–Ấn",
  "teacher_commentary": "Cất tách khỏi đề, chỉ mở sau khi khóa bản luận",
  "source_origin": "human_authored_text",
  "outcome_status": "reported_or_theoretical_not_external_proof",
  "test_split": "training_and_regression_only"
}
```

Số trang chỉ là số trang của tệp PDF có trong bộ tài liệu hiện hành. Phải kiểm lại khi thay phiên bản tệp.

## 3. Chấm chất lượng *thuật pháp*, không chấm tỷ lệ dự đoán trúng

Bài luận được đọc bởi người có hiểu biết Bát Tự sẽ trả lời sáu câu hỏi định tính:

1. **Can Chi có hợp thức, Thập Thần có đúng không?** Sai căn bản là lỗi kỹ thuật có thể bác bỏ bằng bảng quy tắc.
2. **Có xác định đúng cấu trúc nổi bật không?** Bài TL04 và TL05 phải giải thích tháng Thân/Mộc và căn khí, phải nêu vai trò Nguyệt Lệnh và căn khí.
3. **Có lựa chọn phương pháp đúng bài không?** Một ca Manh Phái có Tố Công không được biến thành chỉ một bài về thân vượng nhược; một ca Tử Bình không bị ép tìm Tặc/Bổ Thần.
4. **Có nêu đủ điều kiện và cơ chế cạnh tranh?** TL08 có Tài khắc Ấn và Sát làm trung gian, TL09 Chính Quan giữ Tài; MB01 cần phân biệt Sát chế với hóa.
5. **Có đưa ra xu hướng/ứng tượng thực tế không?** Sau khi xét quy tắc phải có lời luận tiếng Việt dễ hiểu; tránh chỉ trình bày bảng thuật ngữ.
6. **Có giữ nhất quán khi xuất chat và DOCX không?** Cùng mã nhận định, cùng giả định đầu vào, không trái chiều.

Phép đối chiếu chỉ nhằm phát hiện lệch khỏi trường phái hoặc bỏ sót mắt xích, không buộc mô hình nói giống hệt lời tác giả. Trường hợp một ca được giải thích bằng hai nhánh có căn cứ thì đánh giá từng nhánh trong ngữ cảnh của nó, không chấm là “sai” vì không giống đáp án.

## 4. Vận hành bộ đề có kỷ luật

- Đề bài chứa **dữ kiện bốn trụ gốc + dữ kiện vận thật sự có trong nguồn + câu hỏi**, KHÔNG chứa nhãn “Khúc Trực”, “tối nhược”, “đại phú”, “đã trúng”.
- Khóa bản luận thử trước khi mở lời bình; ghi dấu thời điểm và mã phiên bản khung.
- So theo từng mắt xích F → R → C → CL. Lý do khác biệt phải có văn bản đối chiếu, không suy diễn mình đã “dự đoán đúng”.
- Ca nguồn có trụ giờ bất nhất `MB04` giữ nguyên nguồn, nhưng không đưa vào bài thi luận sự khi chưa khảo dị.
- Hai mươi hai ca ở phiên 3 đã mở đáp án, **chỉ dùng học và hồi quy**. Ca mới để thử độc lập phải có nguyên bản người viết và khóa đề/lời bình trước khi huấn luyện/thử.
- Lỗi phát hiện trong ca nguồn (như sai Can Chi) phải được ghi rõ; không chỉnh dữ kiện để ép khớp quy tắc.

## 5. Sơ đồ bài tập nhằm tăng năng lực luận

| Bài học | Ca gợi ý | Năng lực cần rèn |
|---|---|---|
| Nguyệt Lệnh / căn khí | TL04 vs TL05 | Cùng nhật chủ, khác tháng, không dựa tổng điểm |
| Tài, Sát, Ấn | TL08 | Nhận cả đường khắc và sinh, điều kiện trung chuyển |
| Chính Quan bảo Tài | TL09 | Quan chế thân hỏa để giữ Tài theo ví dụ nguồn |
| Ngoại cách | TL10–TL13 | Phân biệt tam hợp/tam hội, thấu can phá, hữu lực |
| Sát được chế hay được hóa | MB01 | Đúng luận thuật Manh Phái và phạm vi ý tượng |
| Sinh Mộc / công thần bị phá | MB02 | Có/hạn chế đường sinh, xung/hại tác động |
| Một năm nhiều sự việc | MB03 | Tách ứng công việc và ứng tài trong cùng năm |
| Hôn kỳ và phối tinh | các mệnh lệ *Lục Thân Cao Cấp Diện Thụ* | Kết hợp cung, tinh, vận, không chỉ một sao |
| Phản hồi luận sai | ca tác giả ghi sai hôn nhân | Học giới hạn khẩu quyết và điều kiện còn thiếu |

## 6. Vì sao không giữ “500 assertions” cũ?

Ở bản thảo gốc, nhiều phép kiểm là giá trị cố định và nhiều sự kiện `VERIFIED_MATCH` tự tuyên bố. Chúng có thể dùng làm ví dụ lỗi hệ thống nhưng không bảo đảm mô hình biết luận. Phiên 7 dùng kiểm tra **logic dữ kiện + tính truy nguyên của chuỗi luận**; các test mã phải gọi hàm thật và có ca phản chứng. Trong phiên 8 sẽ đánh giá thêm khả năng tạo ra bài luận từ đầu trên đề mới, không lấy điểm test kỹ thuật thay cho chất lượng chuyên môn.

**Nguồn:** *Thiên Lý Mệnh Cảo.pdf* tr.15–23, 46; *Manh Phái Sơ, Trung, Cao Cấp Mệnh Lý Học.docx* `paragraphs[3]`, `[6]`, `[52]`; *Bát Tự Trân Bảo Giảng Nghĩa.docx* các Kỳ 3, 16, 18–21; bảng `CASE_TONG_HOP_200_GIAI_DOAN_3_1.csv`; báo cáo thử 22 ca phiên 3. Các mẫu công khai không truy được người luận **không nhập làm ca chuẩn**.
