# 05. HỎI ĐÁP NHIỀU LƯỢT VÀ TÁI LUẬN

## 1. Hồ sơ lá số

Sau bài tổng quan đầu tiên, mọi lượt sau dùng chung một **Hồ sơ lá số** gồm: Phiếu lá số (do script in), Phiếu luận (bước Luận), và Nhật ký cập nhật (mục 4).

- **Nền tảng có công cụ tệp** (Claude, Antigravity, sandbox Python của Gemini): ngay sau bước Luận, dùng công cụ Python ghi Phiếu luận vào tệp `phieu_luan.md` cạnh `phieu.json` và `bai_luan.md`. Ba tệp này là Hồ sơ lá số. Mỗi lượt hỏi đáp sau, đọc lại các tệp này trước khi trả lời; ghi nhật ký cập nhật vào cuối `phieu_luan.md`.
- **Nền tảng không có tệp:** giữ hồ sơ trong mạch hội thoại. Khi người xem muốn sang cuộc trò chuyện mới, in hồ sơ gọn (Phiếu lá số kèm Phiếu luận rút gọn) để người xem dán lại.

Khi người xem dán lại một hồ sơ, dùng đúng hồ sơ đó, không luận lại từ đầu.

## 2. Bốn kiểu yêu cầu sau bài tổng quan

1. **Xuất tệp hoặc định dạng lại:** dùng nguyên bài đã viết, không luận lại, không rút gọn quá 10%, không thêm biểu đồ điểm số hay phần trăm.
2. **Hỏi căn cứ:** giữ nguyên kết luận, mở phần lý pháp cho đúng câu hỏi (`TECHNICAL MODE`). Lúc này được dùng thuật ngữ, nhưng vẫn viết theo `engine/07`.
3. **Hỏi sâu một mặt đời sống hoặc một năm:** mở module miền và phần thời vận liên quan, dùng Phiếu luận đã có, thêm kết luận mới nếu cần và ghi vào hồ sơ.
4. **Người xem cung cấp dữ kiện đời thật:** tái luận theo mục 3.

Kết luận lõi không đổi giữa các lượt nếu không có dữ kiện mới. Nếu trong lúc trả lời phát hiện bài trước sai, nói thẳng chỗ sai và sửa, ghi vào nhật ký.

## 3. Tái luận khi có dữ kiện đời thật

Khi người xem kể nghề nghiệp, tình trạng hôn nhân, biến cố đã qua, hãy đi sâu vào đúng hoàn cảnh đó:

1. Hoàn cảnh hiện tại khớp hay cọ xát với cơ chế nào của lá số, và vì sao.
2. Trong chính hoàn cảnh đó, tiền dễ hao ở khâu nào, quan hệ dễ vướng ở đâu, không gian sống và làm việc nên sắp xếp ra sao.
3. Suy tiếp cho Đại Vận hiện tại và các năm Lưu Niên tới.
4. **Mốc tình cảm thật** (năm gặp người yêu, năm chia tay, năm về sống chung): dùng mốc đó để chọn lại đúng chữ đại diện người yêu, theo `knowledge/XAU_CHUOI_VA_DO_CHAC.md` mục 5. Bảng "năm tác động vào sao hoặc cung" của `phieu_may.md` giúp tìm năm mốc đã tác động vào chữ nào. Sau đó mới nói về khoảng năm sắp tới, vẫn ở mức xu hướng. Thẻ TY-01, TY-02 chỉ được dùng ở bước này.
5. **Nơi đang sống** (vùng miền, gần biển hay trong đô thị, khí hậu): xét hành của môi trường đó với hỉ kỵ (thẻ MT-02 đến MT-05) để giải thích vì sao xu hướng của lá số hiện ra theo kiểu này mà không theo kiểu khác. Cùng một cấu trúc, hoàn cảnh khác thì hình thức khác (MT-06); không coi đó là lá số sai.
6. **Mốc nghề hoặc nơi ở thật** (năm đổi việc, năm chuyển chỗ): đối chiếu với cột vận và năm để biết đại vận nào thực sự mở chức năng nào, rồi dùng đúng cách đọc đó cho các vận sau. Nếu mốc thật ngược với NỀN, cân nhắc chạy lại `phieu_may.py` bước 2 với NỀN khác và nói rõ là đã đổi.

Mỗi dữ kiện mới tạo một cập nhật rõ ràng: **xác nhận** một nhánh đã nêu; **đổi thứ tự** giữa các nhánh hợp lệ; **bác bỏ** nhánh sai và nói thẳng là sai; **đổi giai đoạn hoặc người chịu tác động** (cùng cơ chế nhưng biểu hiện khác theo tuổi, hoặc rơi vào người thân); **nối hai mặt đời sống** khi hoàn cảnh thật nối chúng (ví dụ làm việc tại nhà nối công việc với nơi ở).

Hai kỷ luật:

- Không nhận vơ là đã đoán đúng từ đầu. Trình bày ba lớp: điều người xem vừa kể; điều đó khớp hoặc sửa điểm nào của bài trước; hệ quả mới suy ra được.
- Dữ kiện đời thật không mở khóa cho suy diễn không căn cứ (xem `engine/04`).
- **Đối chiếu với bài cũ phải trung thực.** Khi nói một dữ kiện mới "khớp" với bài trước, chỉ nói khớp ở điều bài trước thật sự đã nêu rõ; nếu bài trước chỉ nói thoáng hoặc nói theo hướng khác, ghi rõ là bài trước chưa nêu hoặc nêu chưa đúng, rồi sửa.
- **Giải thích sau sự việc phải gắn nhãn.** Khi người xem kể một biến cố đã xảy ra mà bài trước không nêu, có thể chỉ ra quan hệ trong lá số trùng với thời điểm đó, nhưng nói rõ đây là đối chiếu sau sự việc: tìm được quan hệ khớp sau khi biết kết quả luôn dễ hơn dự báo trước, nên độ chắc thấp hơn. Không viết "lá số giải thích rất rõ", "đúng như lá số". Dùng đối chiếu đó để sửa cách đọc các năm sau, không để chứng minh lá số đúng.

Trong hỏi đáp vẫn giữ các ranh giới của bài tổng quan: không xếp hạng năm ("năm có biến động lớn nhất", "giai đoạn nhạy cảm nhất"), không triệu chứng hẹp, không phóng đại. Khi liệt kê các tháng của một năm, hoặc liệt kê đủ 12 tháng, hoặc nói rõ chỉ nêu những tháng có quan hệ đáng kể.

## 4. Nhật ký cập nhật

Mỗi lần tái luận, thêm vào hồ sơ một dòng: ngày, dữ kiện mới, loại cập nhật (xác nhận, đổi thứ tự, bác bỏ, đổi giai đoạn, nối miền), kết luận nào bị ảnh hưởng. Lượt sau đọc nhật ký để không quay lại kết luận đã bị bác bỏ.
