# HƯỚNG DẪN DÙNG SKILL LUẬN BÁT TỰ R12.2

Tài liệu cho người dùng, không nằm trong gói skill.

## 1. Chọn gói

| Nền tảng | Tệp | Ghi chú |
| --- | --- | --- |
| Gemini Web | `LUAN_BAT_TU_R12.2_CLAUDE_2026-11-24.zip` | Cài qua phần cài đặt skill (cách đã chạy tốt). Bản `GEMINI_WEB` chỉ dùng khi tải ZIP thẳng vào đầu một cuộc trò chuyện mới |
| Antigravity | giải nén `LUAN_BAT_TU_R12.2_GEMINI_WEB_2026-11-24.zip` vào một thư mục, bảo Antigravity coi đó là skill đã cài | Antigravity tự chạy được toàn bộ quy trình |
| Claude | tải `LUAN_BAT_TU_R12.2_CLAUDE_2026-11-24.zip` vào phần Skills | |

Gỡ bản cũ (R11.x, R12.0, R12.1) trước khi cài R12.2 để mô hình không dùng nhầm. Nếu tải ZIP vào cuộc trò chuyện, đoạn mã chuẩn bị trong skill chỉ nhận gói ghi đúng R12.2.

## 2. Câu lệnh mẫu

- Bài tổng quan: `Luận Bát Tự tổng quan cho nữ, sinh 14 giờ 45 ngày 01/03/1996 dương lịch tại Tiền Giang. Năm xem 2026.`
- Ngày âm lịch: `... sinh 14 giờ 45 ngày 12 tháng Giêng năm Bính Tý (âm lịch) ...`; nếu là tháng nhuận thì ghi rõ "tháng nhuận".
- Sinh ở Việt Nam từ 1947 đến 1975: ghi rõ miền Bắc hay miền Nam.
- Sinh ở nước ngoài: ghi rõ thành phố. Sinh ở Nam bán cầu (Úc, Nam Mỹ...): skill sẽ báo rằng có sách khuyên đảo tháng sinh, và nói rõ phần nào bị ảnh hưởng.
- Không nhớ giờ sinh: nói rõ "không biết giờ sinh"; bài sẽ bỏ qua những phần cần trụ giờ.
- Chỉ có Tứ Trụ: `Tứ Trụ của tôi là Bính Tý, Canh Dần, Đinh Dậu, Đinh Mùi, nữ.` Skill sẽ tra ra ngày sinh để bạn xác nhận.

## 3. Bài luận nói gì, nói mạnh đến đâu

- Bài nói mạnh nhất ở phần tả thế của lá số: tính cách, cách năng lượng vận hành, chỗ mạnh, chỗ vướng.
- Nghề nghiệp nói bằng kiểu công việc và môi trường hợp hay khó, luôn ít nhất hai hướng, không đoán tên nghề cụ thể.
- Tình cảm nói ngang hàng cho người đang yêu, độc thân hay đã lập gia đình; thời điểm nói bằng một khoảng năm chuyện tình cảm dễ được đặt lên bàn, không nói năm cưới.
- Chương 8 có đoạn môi trường sống hợp (khí hậu, cảnh quan) suy từ hỉ kỵ.
- Lá số cho xu hướng, hoàn cảnh sống quyết định hình thức: hai người cùng ngày giờ sinh vẫn có thể đi đường khác nhau. Bài luận theo đúng lý thuyết của sách gốc, không cố đoán trúng một người cụ thể.

## 4. Sau bài tổng quan

- Hỏi căn cứ: "Vì sao bạn nói ...? Giải thích căn cứ."
- Hỏi sâu một năm hoặc một mặt: "Năm 2028 cụ thể nên chuẩn bị gì?", "Phân tích kỹ chuyện tài chính."
- Cho thêm dữ kiện đời thật để tái luận: nghề đang làm, nơi đang sống, tình trạng tình cảm, các mốc đã qua (năm đổi việc, năm gặp người yêu, năm chuyển chỗ ở). Mốc thật giúp skill chọn đúng chữ trong lá số và luận các năm sau chắc hơn.
- Xuất Word: "Xuất bài thành tệp DOCX."
- Sang cuộc trò chuyện mới: "Xuất hồ sơ lá số gọn để tôi dán sang cuộc trò chuyện khác."

## 5. Những gì skill không làm

Xem hợp đôi, chọn ngày cưới, đặt tên, phong thủy nhà; đoán bệnh, tuổi thọ, số con, giới tính con, chuyện ngoại tình, năm cưới, năm mua bán nhà cụ thể; tư vấn đầu tư vào loại tài sản cụ thể.

## 6. Khi thấy bài có vấn đề

Ghi lại: nền tảng, model, câu lệnh, đoạn có vấn đề và vì sao (sai với đời thật, khó hiểu, lặp, chung chung). Lưu vào `04_CASES/feedback/` để Claude dùng cho phiên bản sau. Ca nào có dữ kiện đời thật đủ (nghề, các mốc có năm) là ca kiểm quý nhất.
