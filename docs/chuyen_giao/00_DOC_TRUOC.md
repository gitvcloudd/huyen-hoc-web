# 00. Đọc trước: bộ chuyển giao dự án Huyền học

> **Đã cập nhật 04/12/2026:** Hiện trạng tổng thể mới nhất và việc kế tiếp nằm tập trung tại [docs/BAN_GIAO.md](../BAN_GIAO.md) (mục 3 và mục 9). Từ ngày 04/12/2026, dự án do một đầu mối duy nhất là **Antigravity** phụ trách toàn bộ kỹ thuật và tài liệu, không còn Claude chat / Claude Code tham gia.

## Bộ này để làm gì

Người dùng (Vương Nguyễn) muốn ba điều:
1. Có **bộ luận chạy không cần AI**: bài luận đầu tiên đã phải tự nhiên và đủ thông tin. AI chỉ là lớp làm hay hơn.
2. **Soát lại phần chữ** trong cơ sở dữ liệu và trên web, tự nhiên theo chuẩn tiếng Việt hiện đại.
3. **Giữ cùng một bộ quy tắc** thiết kế, vận hành và phát triển để hoàn thiện **website Vấn Thiên Các v1**.

## Thứ tự đọc

| Tệp | Nội dung | Khi nào đọc lại |
|---|---|---|
| [docs/BAN_GIAO.md](../BAN_GIAO.md) | Bức tranh hiện tại, cấu trúc kho, việc kế tiếp | đầu mỗi phiên |
| `02_QUY_TAC_VAN_HANH.md` | Quy tắc vận hành, báo cáo, bất biến, riêng tư | đầu mỗi phiên & sau nén ngữ cảnh |
| `00_DOC_TRUOC.md` | Tệp này: mục lục bộ chuyển giao và bảng quyết định | sau mỗi lần nén ngữ cảnh |
| `01_TAM_NHIN_V1_VA_LO_TRINH.md` | v1 là gì, các mốc lớn | khi lên kế hoạch |
| `03_QUY_TAC_THIET_KE_WEB.md` | nguyên tắc giao diện, thứ đã chốt | trước khi sửa giao diện `web/` |
| `04_KIEN_TRUC_BO_LUAN.md` | kiến trúc bộ luận không cần AI cho Tử Vi & Bát Tự | trước khi đụng vào `luan/` |
| `05_CHUAN_TIENG_VIET_VA_AUDIT.md` | cách viết tiếng Việt tự nhiên, quy trình soát chữ | **trước khi viết chữ cho người đọc** |
| `06_GOI_VIEC_DOT_1.md` | các gói việc (`WP0`–`WP13`), ô đánh dấu và số đo | khi thực hiện gói việc |
| `07_BAN_GIAO_MA_WEB.md` | sơ đồ mã `web/`, lệnh kiểm, bẫy kỹ thuật, triển khai | trước khi đụng vào `web/` |

## Quyết định đang chờ và đã chốt

Mỗi mục chưa có người dùng trả lời thì làm theo đề xuất ghi sẵn, và nói rõ là đang theo đề xuất.

| Mã | Câu hỏi | Trạng thái / Đề xuất |
|---|---|---|
| D1 | Lời luận giữ giọng sách cổ hay viết lại hiện đại, trung tính? | Đang theo đề xuất: viết lại hiện đại, nói xu hướng, không phán số phận/tuổi thọ/chẩn bệnh; lời sách gốc xem ở mục "Căn cứ sách" (`05` mục 6). |
| D2 | Ai cầm mảng nào? | **Đã cập nhật 04/12:** Antigravity phụ trách toàn bộ kỹ thuật, dữ liệu, giao diện và tài liệu (`web/`, `luan/`, `docs/`, `tuvi-kb`, `BAT_TU_WORKSPACE`), làm việc trực tiếp với người dùng (`02` mục 1). |
| D3 | Phạm vi v1 như `01` mục 3? | Đang theo đề xuất: Tử Vi và Bát Tự có bài nền không cần AI; AI là bài sâu và Hỏi AI. Xem hợp, Thư viện để sau v1. |
| D4 | Riêng tư khi đưa lên mạng: một mã chung hay đường dẫn khó đoán từng hồ sơ? | Đang theo đề xuất: cả hai (mã vào trang `MA_VAO_TRANG` + mã hồ sơ khó đoán). |
| D5 | Gemini bản miễn phí hay trả phí cho phần AI? | **Đã chốt 06/12/2026:** dùng **Gemini API miễn phí (`$0`)**; vẫn giữ nghiêm ẩn danh kỹ thuật **B4** (không gửi tên, nơi sinh, ngày giờ sinh dương/âm) khi gọi API (`BAO_CAO_WP9.md`). |
| D6 | Có chạy Pha 3B (kho web 8.557 đoạn) không? | **Tạm gác sang v1.1:** 14 sách Đợt A đã phủ đủ bộ nền Tử Vi v1 (`WP6–WP7`). |
| D7 | Đợt C (Trung Châu, Phi Tinh)? | **Đã chốt 29/11:** v1 chỉ làm Nam phái (Tam hợp), gắn `phai: nam_phai` để mở lớp Phi Tinh ở v1.1. |
| D8 | Chạy bộ tính Bát Tự (Python) trên Vercel thế nào? | **Đã chốt 27/11 (đang hoãn triển khai):** `prebuild` chép `engine/bat_tu` có kiểm SHA-256; triển khai thử bản xem trước khi xong phần nền v1 (`07` Phần 10). |
| D9 | Xóa hay giữ các trang cũ `/thiet-ke/*`? | **Đã xong ở Việc 2b:** đã xóa khỏi `web/` (bản HTML PA4 giữ ở `docs/thiet_ke/phuong_an/`). |
| D10 | Nhãn đường nối Bát Tự cao 28–32 px thay vì 44 px? | **Đã chốt và xong:** giữ (vẫn chọn được qua thẻ chữ và bàn phím). |
| D11 | Đẩy commit lên kho riêng tư? | **Đã làm:** Việc 2, Việc 2b và mốc `WP0–WP7` (`c12c1c7`) đều đã đẩy lên `origin/main`. |
| D12 | Giờ sinh: quy về múi giờ lịch sử hay chỉnh giờ Mặt Trời? | Đang theo đề xuất: quy giờ đồng hồ về giờ chuẩn theo múi giờ lịch sử, hỏi trước khi đổi; không chỉnh theo giờ Mặt Trời (`YEU_CAU_HAU_TRUONG.md` mục B9). |
| D12b | Giờ 23:00–23:59 can trụ giờ khác nhau giữa Tử Vi và Bát Tự? | Giữ như bộ tính của từng môn, ghi rõ trên trang nhập. |
| D13 | Biểu tượng trang: chữ "V" chấm sao (a) hay dấu triện 問 (b)? | Đang dùng phương án (a). |
| D14 | Bộ tính R12.2 còn ngày giờ sinh 3 ca người thật trong ca tự kiểm? | Thay bằng ca giả (`A11` ở `WP12`) trước khi triển khai cho người ngoài. |
| D15 | Bật bảo vệ nhánh `main` (cần GitHub Pro)? | Chưa cần; kiểm tự động vẫn chạy mỗi lần đẩy (`07` Phần 5). |
