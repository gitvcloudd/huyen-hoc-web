# 08. BƯỚC BIÊN TẬP VÀ KIỂM TRA CUỐI

Biên tập là một lượt riêng sau khi viết xong, không gộp với lúc viết. Đọc lại bài như một biên tập viên tiếng Việt chưa từng thấy lá số, không như người đã viết ra nó.

## 1. Năm câu hỏi cho từng đoạn

1. **Người Việt có nói như vậy không?** Mỗi cụm từ có phải là cách nói thông thường trên báo, sách phổ thông không? Có từ nào là chữ tự đặt để thay một thuật ngữ mệnh lý không? Có từ đơn nào cần đổi thành từ ghép không? Có câu nào thiếu chủ ngữ, thiếu quan hệ từ, thiếu bổ ngữ không? Sửa ngay.
2. **Nói về cái gì, cụ thể ra sao?** Mỗi danh từ ("chuyện", "khoản", "phần", "thứ") có chỉ rõ đối tượng không? Người đọc có hỏi lại "cái gì?" không?
3. **Có đúng với người khác không?** Câu nào đúng với phần lớn mọi người thì bỏ hoặc thay bằng điều riêng trong Phiếu luận.
4. **Ý này đã nói ở chương khác chưa?** Một cơ chế bị giải thích lại, hay một khung câu bị dùng lại, thì xóa bản lặp; chỉ giữ biểu hiện riêng của chương.
5. **Câu này nối với câu trước bằng gì?** Mỗi kết luận quan trọng có lý do đời thường đi kèm không? Hai vế so sánh có cùng loại không? Đoạn có nhảy chủ thể không?

Sau năm câu hỏi, làm thêm **lượt đọc chéo** cho cả bài: gom mọi câu nói về cùng một kiểu hành vi (phản ứng khi bất đồng, cách tiêu tiền, cách đối xử với người thân, người ngang hàng, cấp trên) ở các chương khác nhau và đặt cạnh nhau. Hai câu mâu thuẫn mà không có điều kiện tách bạch thì sửa cho thống nhất theo Phiếu luận.

Rồi làm **lượt cắt lặp** cho cả bài: với mỗi chương, ghi ra năm sáu ý chính trong một dòng; đọc lần lượt từ Chương 1 tới Chương 9, ý nào đã có ở chương trước thì xóa ở chương sau, trừ khi chương sau nói một biểu hiện mới hẳn. Lượt này thường cắt được 10 đến 20 phần trăm độ dài, và đó là việc tốt. Cuối cùng đọc riêng năm đoạn Lưu Niên liền nhau: năm nào cũng nói "nhịp nhanh, cạnh tranh, chi tiêu, nóng trong" thì năm đó chưa có chủ đề riêng.

Sửa ở mức câu và đoạn. Không mở lại bước Luận trừ khi phát hiện kết luận mâu thuẫn với Phiếu lá số.

## 2. Kiểm bằng script

Sau khi biên tập, chạy:

```
python3 scripts/kiem_bai.py bai_luan.md --phieu phieu.json --phieu-luan phieu_luan.md
```

Sửa hết các mục PHẢI SỬA rồi chạy lại đến khi có dòng "ĐẠT CÁC KIỂM TRA MÁY". Với mục NÊN XEM LẠI, xem từng chỗ và chỉ sửa khi thật sự là lỗi. Script chỉ bắt lỗi đo được; nó không thay cho năm câu hỏi ở mục 1. Độ dài script báo chỉ để tham khảo theo `engine/06` mục 3; không thêm câu để đạt số từ.

## 3. Viết vào tệp, trả bài và xuất tệp

Khi có công cụ Python, viết bài vào `bai_luan.md` theo từng chương (ghi nối tiếp từng chương bằng Python), để không phải sinh lại cả bài lần thứ hai. Sau khi `kiem_bai.py` đạt:

- trình bày bài cho người xem bằng cách in nội dung tệp, hoặc đưa tệp DOCX nếu nền tảng cho tải tệp về;
- khi cần tệp Word: `python3 scripts/xuat_docx.py bai_luan.md "Luan Bat Tu <ngày sinh>.docx"`.

Nếu việc ghi tệp làm bài vượt giới hạn độ dài một lượt trả lời, viết bài trực tiếp trong câu trả lời theo `engine/06` mục 4, rồi tự kiểm theo bảng ở mục 4 dưới đây thay cho script.

Không chép tay bài sang định dạng khác, không tóm tắt lại khi xuất.

## 4. Bảng kiểm cuối

1. **Dữ kiện:** bảng đầu bài đủ 14 dòng theo `engine/06` mục 2 và khớp Phiếu lá số. Mọi năm, tuổi và Can Chi trong bài khớp script.
2. **Thời vận:** mỗi năm Lưu Niên chỉ dùng quan hệ script đã in cho năm đó và có cửa sổ tháng với ngày đúng bảng Lưu Nguyệt; năm năm có năm chủ đề khác nhau; không xếp hạng năm; mở khố chỉ khi đủ điều kiện.
3. **Ranh giới nhận định:** không vi phạm bảy nhóm ở `engine/04` mục 2; Chương 7 không triệu chứng hẹp, không tên bệnh, có câu khuyến cáo cuối chương đúng nguyên văn.
4. **Khung bài:** đúng 10 chương, đúng tiêu đề ở `engine/06`; Chương 7, 8, 9 không có tiểu mục; Chương 10 đúng 3 tiểu mục; không có đoạn căn cứ mệnh lý trong chương; mọi đoạn viết từ kết luận ở Chương 1–9 có thẻ ẩn `<!-- K... -->` hợp lệ và mọi kết luận mức Riêng đều có mặt; không có thuật ngữ Thập Thần, tên cung, tên trụ trong thân bài ngoài bảng dữ kiện và tên Can Chi ở Chương 10.
5. **Văn phong:** xưng "bạn"; không gạch ngang dài, không ngoặc đơn giữa câu, không dấu "/"; không câu nào quá 60 từ; không dấu phẩy trước "và" nối hai vế ngắn; không từ phóng đại như "chắc chắn", "thời điểm vàng", "đỉnh cao".
6. **Xuất tệp:** khi xuất DOCX hoặc PDF, giữ nguyên nội dung, không rút gọn quá 10%, không thêm biểu đồ điểm số hay phần trăm.
