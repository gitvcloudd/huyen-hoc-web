# 01. KIỂM KÊ TÀI LIỆU SẴN CÓ

Ngày 24/11/2026. Phạm vi: những gì đang nằm trong skill (`references/`, `evidence/`, `rules/`) và chỉ mục kho sách gốc (`05_SOURCES/SOURCES_INDEX.md`).

## 1. Kết luận chính

**Tài liệu hiện có chủ yếu dạy mô hình điều không được suy ra, rất ít dạy điều được suy ra.** Trong khoảng 90 đơn vị nguồn ở `evidence/`, phần "Project inference" của gần như tất cả là ranh giới: không quy năng lực nữ qua chồng, không suy tử vong từ quan hệ yếu, không gộp xuất thân với thành tựu, Kiếp có thể là trợ lực... Những ranh giới này đúng và cần giữ. Nhưng khi mô hình cần nói một điều tích cực và cụ thể ("người này thế nào"), nó không có bảng nào để tra, nên phải tự suy, và đó là chỗ Gemini đếm nhãn hoặc mặc định.

Cơ sở tri thức R12 phải bù đúng chỗ thiếu này: tầng tri thức tích cực có điều kiện (mẫu cấu trúc nào cho ra biểu hiện nào, trong điều kiện nào), đặt bên cạnh tầng ranh giới đã có.

## 2. Tài sản dùng được

| Nguồn | Khối lượng | Dùng cho |
| --- | --- | --- |
| `evidence/SOURCE_REAUDIT.md` (RA01 đến RA24) | khoảng 12.900 từ, trích Trích Thiên Tủy bản dịch có số trang PDF | Tầng B: tính tình (chương 24, tr.173 đến 179 gần như đủ), nguyên lưu, cương nhu, phấn ức, lục thân, hôn nhân, điều hậu |
| `evidence/SOURCE_DIFFERENTIATION.md` (DF01 đến DF14) | khoảng 11.900 từ | Tầng B: chức năng trợ lực, Ấn, Tỷ Kiếp, tính tình đổi theo vận |
| `evidence/SOURCE_A3` đến `SOURCE_E_CROSS_AUDIT` | khoảng 22.000 từ | Ranh giới theo miền (học, gia đình, con cái, địa vị, sức khỏe, pháp lý, di chuyển, vận) và mệnh lệ có kết quả |
| `references/02` đến `11`, `15`, `16`, `19` | khoảng 19.000 từ | Tầng C: thứ tự luận, điều kiện tương tác can chi, cách cục thành bại, dụng thần phân hệ, Manh Phái khách chủ, tố công |
| `rules/nen/*.csv` | 10 bảng đã kiểm | Nền tính toán, đã nằm trong `bazi_calc.py` |
| `rules/dung_than/BANG_TRA_120_DIEU_HAU.csv` | 120 ô, 116 ô `SOURCE_PENDING` | Chưa dùng được làm căn cứ chắc |

**Phát hiện quan trọng:** chương Tính Tình của Trích Thiên Tủy (bản trong `evidence`, tr.173 đến 179) có sẵn một hệ thống đọc tính cách theo chiều sinh tiết ngũ hành, gồm khoảng 20 mệnh lệ (ca 401 đến 422). Quy tắc mình đưa vào R11.7 cho một ca mẫu (hỏa quá mạnh được thấp thổ Sửu thu thì tính tình điềm tĩnh, không phô trương) chính là câu "hỏa liệt mà tính táo... dụng thấp thổ để nhuận" kèm ca 405 và 416 trong chương này. Nghĩa là quy tắc đó có nguồn sách rõ ràng, không phải suy đoán riêng một ca. Tầng tính cách của R12 sẽ dựng từ toàn bộ chương này.

## 3. Kho sách gốc

`05_SOURCES/SOURCES_INDEX.md` liệt kê 16 tài liệu (Trích Thiên Tủy Nhậm Thiết Tiều, Tử Bình Chân Thuyên bình chú Từ Nhạc Ngô, Manh phái sơ trung cao cấp, Thiên Lý Mệnh Cảo, Thiệu Vĩ Hoa, Lục thân cao cấp, Khí thế lưu thông...). Bản gốc nằm ở `Bat-tu/Input/BAT_TU_V2_FULL_HANDOFF_2026-11-15/03_SOURCE_CORPUS/`, ngoài các thư mục phiên này được phép đọc. Yêu cầu truy cập trong phiên chạy tự động bị từ chối.

Cách xử lý tạm thời:

- Dùng phần trích có sẵn trong `evidence/` (có số trang, đối chiếu lại được).
- Dùng bản Hán văn công khai của Trích Thiên Tủy trên Wikisource tiếng Trung để đối chiếu phần còn thiếu.
- Khi chủ dự án cấp quyền đọc thư mục `03_SOURCE_CORPUS`, Claude đọc trực tiếp Tử Bình Chân Thuyên (luận Thập Thần, luận cách cục, luận hành vận) và sách Manh phái cho các miền nghề, tài, lục thân.

## 4. Khoảng trống phải lấp

1. **Tri thức tích cực có điều kiện** cho chín miền (xem mục 1).
2. **Không gian kết quả hiện đại:** sách cổ nói khoa cử, làm quan, binh nghiệp; người đọc hôm nay có hàng chục kiểu nghề, kiểu gia đình, kiểu quan hệ. Phải có bảng chuyển từ chức năng cổ sang các khả năng hiện đại (Tầng A).
3. **Đặc trưng cấu trúc tính được bằng máy:** điểm lực ngũ hành theo mùa và vị trí, hành vượng nhất, đường sinh tiết, hành khắc xung vào khối vượng, thấp thổ hay táo thổ, biểu hiện thấu can hay ẩn tàng trong chi. Hiện `bazi_calc.py` chưa tính những phần này, nên mô hình phải tự ước lượng.
4. **Chuyển lời cổ sang lời hiện đại trung tính:** sách cổ dùng nhãn đạo đức ("hung bạo vô lễ", "tiểu nhân", "lòng dạ đàn bà"). Thẻ phải chuyển thành hành vi quan sát được và bỏ phán xét.
