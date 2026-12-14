# BƯỚC 1A — ĐỊNH CỤC, CẤU TRÚC LÁ SỐ, CƠ CHẾ VÀ CHÂN DUNG RIÊNG

Đọc kỹ `Phiếu lá số (ẩn danh)`, `Phiếu máy bước 1` và các tài liệu tri thức đính kèm, rồi trả về **DUY NHẤT phần đầu của Phiếu luận** gồm đúng 4 đề mục Markdown dưới đây (không viết Chương 1–10 hay lời chào):

## Định dạng bắt buộc

```
# PHIẾU LUẬN

## Nền
NC | nhật chủ: <can ngày và cách năng lượng vận hành> | thân: <vượng hay nhược, vì sao> | hướng sinh hóa: <hành vượng chảy về đâu> | biểu hiện: <phải ghi rõ chữ "tĩnh" hoặc "động", ở trụ nào, vì sao> | điểm vướng: <xung, hại, hợp, cản trở cụ thể hoặc nói rõ không vướng> | hỉ kỵ: <hướng điều tiết> | điều hậu: <nhu cầu hàn nhiệt táo thấp>
NEN | cách: <ĐÚNG MỘT MÃ trong bảng Vận của THE_R12.md, ví dụ LK-3, CQ-1, TA-4> | lấy theo: <thấu hay bản khí; nếu Phiếu máy có "ban_khi" khác "cach" thì BẮT BUỘC giải thích >= 8 từ vì sao chọn> | dụng: <ĐÚNG 1 hành trong: Mộc, Hỏa, Thổ, Kim, Thủy> | hỉ: <1 hoặc nhiều hành cách bằng dấu phẩy> | kỵ: <ít nhất 1 hành, không trùng dụng hay hỉ> | so máy: <đồng ý với ứng viên phieu_may hoặc lý do khác>
DG | câu: <ĐÚNG 1 câu định giọng riêng tóm người này bằng lời đời thường, 12 đến 32 từ>

## Cấu trúc lá số
BM_NEN | lời: <1-2 câu đời thường tóm nền và hướng sinh hóa, >= 8 từ> | căn cứ: <chip chuẩn A5>
BM_CAN | lời: <1-2 câu về tương tác thiên can hoặc thiên can thông suốt, >= 8 từ> | căn cứ: <chip chuẩn A5>
BM_CHI | lời: <1-2 câu về trục địa chi, >= 8 từ> | căn cứ: <chip chuẩn A5>

## Cơ chế
C1 | kỹ thuật: <mô tả kỹ thuật thật trong lá số> | đời thường: <1 câu đời thường ngắn gọn> | chương chủ: <1..9> | biểu hiện riêng: <Ch.x ... hoặc ->
(tổng cộng 3 đến 6 cơ chế: C1..C3 tối thiểu, C4..C6 nếu lá số có)

## Chân dung riêng
P1 | <1 câu nét chân dung riêng hoàn chỉnh> | không phải: <nét trái ngược người này không có> | từ: NC, C1
(tổng cộng 5 đến 7 nét P1..P5/P6/P7; mỗi dòng trường "từ:" trỏ >= 2 căn cứ gồm C# có thật hoặc NC; ít nhất 2 dòng P# phải trỏ tới NC)
```

## Quy tắc chặt (script sẽ kiểm ngay)
1. **Không dùng ký tự `|` bên trong giá trị của trường.** Chip trong `căn cứ:` ngăn bởi dấu chấm phẩy `;`.
2. **Chuẩn chip `A5` cho `căn cứ:`:** mỗi chip chỉ dùng 1 trong các mẫu sau (CẤM dùng `P1..P7` hay `<Chi> (cung)`, CẤM viết mã thẻ đứng rời một mình):
   - `NC`, `C1`..`C6` hoặc `C1 (TT-09)`
   - `<Can/Chi> năm|tháng|ngày|giờ` (ví dụ `Canh ngày`, `Thân tháng`, `Đinh trong Ngọ ngày`, hoặc `Ngọ ngày (HN-16)`)
   - Chuỗi quan hệ **nguyên văn** có thật trong `Quan hệ nguyên cục` (ví dụ `Tuất Ngọ bán tam hợp`, `Thân Thìn củng hợp`; KHÔNG rút gọn thành `Tuất hợp Ngọ` hay `Thân hợp Thìn`)
   - `<Can Chi> (đại vận YYYY–YYYY)` hoặc `<Can Chi> (lưu niên YYYY)`
3. **Danh sách cụm ĐẠI TRÀ bị cấm** trong `DG` và `P1..P7`:
   `ý chí vững vàng`, `tư duy thực tế`, `đầu óc thực tế`, `tinh thần tự chủ`, `bản lĩnh vững vàng`, `đứng mũi chịu sào`, `chính kiến rõ ràng`, `coi trọng gia đình`, `sống tình cảm`, `cân bằng công việc`, `nỗ lực không ngừng`, `thành công rực rỡ`, `may mắn bất ngờ`, `quý nhân giúp đỡ`, `cơ hội và thách thức`.
4. Chưa cần viết dòng `KN` (script sẽ chạy `phieu_may.py` bước 2 ngay sau bước này). Đọc kỹ dòng Điều Hậu đã xác minh `TEXT_VERIFIED` trong Phiếu lá số khi chốt trường `điều hậu:` và `hỉ kỵ:`.
