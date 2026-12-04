# Bảng soát chữ giao diện và lời luận (WP3)

> **Phạm vi:** Rà toàn bộ chữ người đọc nhìn thấy trong `web/src/chu/vi.ts`, `web/src/`, `luan/chung/cau_noi.yaml`, tài liệu thiết kế `03`/`05`, và 5 bài mẫu HTML cung Mệnh (WP5).
> **Nguyên tắc:** Theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`. Không sửa `docs/thiet_ke/phuong_an/nguon/*.js` để giữ nguyên phép so điểm ảnh PA4. Khối sinh câu mẫu trong `web/src/lib/tuvi/luan.ts` (và `pa4_luan.js`) sẽ được **thay toàn bộ** bằng bộ luận nền khi nối web (WP7), nên không viết lại từng câu mẫu cũ.

---

## 1. Bảng soát thay đổi chính

| Vị trí | Chữ cũ | Chữ mới | Lý do | Mức |
|---|---|---|---|---|
| `03`, `viet.py`, HTML mẫu | `Nói thẳng` / `Có điều kiện` / `Xu hướng` | **`Rõ nét`** / **`Tùy điều kiện`** / **`Xu hướng`** | `"Nói thẳng"` mang giọng tranh luận, không hợp văn luận; `"Tùy điều kiện"` tự nhiên hơn | Chặn |
| Cột Đọc bài HTML mẫu | Hiện nhãn `Đoạn lõi · Nói thẳng`, `Câu bổ sung · gia_dinh · Xu hướng` | **Ẩn khỏi cột Đọc bài**, chỉ hiện văn xuôi; nhãn độ chắc & chủ đề tiếng Việt đặt ở cột **Xem căn cứ** | Không lộ thuật ngữ lắp ghép nội bộ ra bài đọc | Chặn |
| Toàn bộ `web/src/` | `Bát tự` (xen với `Tử Vi`) | **`Bát Tự`** | Thống nhất cách viết hoa tên hai môn học | Cảnh báo |
| `vi.ts` (`LUAN.chua`) | `Phần luận tự động chưa nối.` | **`Chưa có bài luận cho hồ sơ này.`** | Bỏ giọng kỹ thuật lập trình viên | Chặn |
| `vi.ts` (`BAT_TU.luuNguyetGhi`, `nutThang`) | `phiếu luận ghi cửa sổ` / `có cửa sổ` | **`dấu chấm đánh dấu tháng đáng chú ý`** / **`tháng đáng chú ý`** | Dịch đen từ tiếng Anh `"window"` | Chặn |
| `vi.ts` (`LUAN.soiChi`) | `Những sợi chỉ chạy qua cả bài` | **`Mạch xuyên suốt`** | Dịch đen từ tiếng Anh `"threads running through"` | Chặn |
| `vi.ts` (`LUAN.boMay`, `boMayGhi`) | `Bộ máy lá số` · `Phiếu luận chưa có khối này; trang dựng từ dòng Nền và các cơ chế C.` | **`Cấu trúc lá số`** · **`Tóm lược nền và các tương tác chính của lá số.`** | Lộ ký hiệu nội bộ skill R12 | Chặn |
| `vi.ts` (`LUAN.nenDong`, `BAT_TU.mayDo`) | `Đầu ra`, `Vướng`, `So với máy`, `máy đo`, `theo phiếu luận` | **`Biểu hiện`**, **`Điểm nghẽn`**, **`Đối chiếu tính toán`**, **`tính tự động`**, **`theo bản luận`** | Ngôn ngữ debug nội bộ | Chặn |
| `vi.ts` (`LUAN.coCheCoChu`, `coCheQuanHe`) | `Cơ chế có chữ này` / `Cơ chế dùng quan hệ này` | **`Điểm luận liên quan tới chữ này`** / **`Điểm luận dùng quan hệ này`** | Dịch đen từ `"mechanism"` | Chặn |
| `vi.ts` (`LUAN.lamSang`, `DOC_SANG.het`) | `Làm sáng các chữ căn cứ trên lá số` / `Đã gỡ chữ đang sáng.` | **`Đánh dấu vị trí căn cứ trên lá số`** / **`Đã bỏ đánh dấu.`** | Dịch đen từ `"highlight"` | Chặn |
| `vi.ts` (`LUAN.t5`, `canCuGhi`, `dang.moDoc`) | `Chữ người yêu:`, `Kể một mốc thật`, `phiếu chưa ghi đoạn nào...`, `Xong, mở đọc` | **`Dấu hiệu bạn đời:`**, **`Ghi lại một mốc thực tế`**, **`Các luận điểm căn cứ của chương này được liệt kê bên dưới.`**, **`Đã xong · Mở đọc`** | Lời tự nhiên, bỏ giọng ghi chú lập trình | Cảnh báo |
| `vi.ts` (`TRANG_CHU`, `KET_QUA`, `TU_VI`, `BAT_TU`) | `chỗ hợp, chỗ vênh`, `Thu về`, `Hội về ... sao tốt, ... sao xấu`, `Máy chủ trả dữ liệu lạ.` | **`điểm hợp và điểm khác biệt`**, **`Thu gọn`**, **`Có ... sao tốt và ... sao cần lưu ý.`**, **`Dữ liệu trả về chưa đúng định dạng. Vui lòng thử lại.`** | Sửa lỗi khẩu ngữ / từ cấm `tu_dien_thay.yaml` | Chặn |
| `phan-tich.tsx` (`TERM` & tiêu đề) | `Một câu định giọng`, `Xuất xứ kinh điển`, `Sao đóng ở chỗ sáng nhất`, `chỗ tối, khó phát huy` | **`Tóm lược`**, **`Trích dẫn sách cổ`**, **`Sao ở vị trí thuận lợi nhất, thể hiện rõ mặt mạnh.`**, **`Sao ở vị trí kém thuận, dễ bộc lộ mặt trái.`** | Bỏ thuật ngữ & câu dịch đen trong `05` mục 3 | Chặn |
| `cau_noi.yaml` & `viet.py` | `Nói đi cũng phải nói lại,`, `Chưa hết,`, `Rốt cuộc,`, `Chừng nào còn giữ được nhịp ổn định,`...; nối câu nối ở mọi chủ đề | Thay bằng câu nối trang nhã (`Tuy nhiên,`, `Bên cạnh đó,`, `Nhờ vậy,`...); **chỉ chèn câu nối đầu đoạn khi cùng chủ đề** | Học cách tách mạch rõ ràng của web Tử Vi Việt Nam, tránh nhồi câu nối giả khi sang chủ đề mới | Cảnh báo |

---

## 2. Bảng nhãn tab Tử Vi chuẩn (`05` mục 4)

| Khóa | Nhãn hiển thị (lời thường) | Cung Hán-Việt (hiện phụ / khi rê chuột) |
|---|---|---|
| `tong` | Tổng quan | Mệnh |
| `tai` | Tài lộc | Tài Bạch |
| `nghiep` | Sự nghiệp | Quan Lộc |
| `tinh` | Tình duyên | Phu Thê |
| `tc` | Tính cách | Mệnh |
| `sk` | Sức khỏe | Tật Ách |
| `hd` | Anh chị em | Huynh Đệ |
| `tt` | Con cái | Tử Tức |
| `td` | Đi xa | Thiên Di |
| `nb` | Bạn bè, cộng sự | Nô Bộc |
| `dt` | Nhà đất | Điền Trạch |
| `pd` | Phúc đức | Phúc Đức |
| `pm` | Cha mẹ | Phụ Mẫu |
