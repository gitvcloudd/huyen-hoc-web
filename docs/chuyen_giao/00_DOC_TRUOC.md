# 00. Đọc trước: bộ chuyển giao dự án Huyền học

Claude soạn ngày 27/11/2026 theo yêu cầu của người dùng (Vương Nguyễn) để Antigravity cầm phần phát triển lâu dài. Các tác tử khác (Claude Code, Claude ở ứng dụng chat) cũng theo bộ này.

## Bộ này để làm gì

Người dùng muốn ba điều:
1. Có **bộ luận chạy không cần AI**: bài luận đầu tiên đã phải tự nhiên và đủ thông tin. AI chỉ là lớp làm hay hơn.
2. **Soát lại phần chữ** trong cơ sở dữ liệu và trên web. Văn hiện tại khô, dịch từng chữ (ví dụ tab "Ra ngoài" cho cung Thiên Di, hay câu "Về con người bạn, Tử Vi tọa thủ cho thấy…").
3. **Mọi tác tử theo cùng một bộ quy tắc** thiết kế, vận hành và phát triển, hướng tới làm trọn **website v1**.

Người dùng chưa rõ còn thiếu gì để xong v1. Tài liệu `01` trả lời câu đó.

## Thứ tự đọc

| Tệp | Nội dung | Khi nào đọc lại |
|---|---|---|
| `00_DOC_TRUOC.md` | Tệp này: bức tranh hiện tại, quyết định đang chờ | đầu mỗi phiên |
| `01_TAM_NHIN_V1_VA_LO_TRINH.md` | v1 là gì, còn thiếu gì, các mốc | khi lên kế hoạch |
| `02_QUY_TAC_VAN_HANH.md` | ai làm gì, tài liệu, báo cáo, bất biến, riêng tư | đầu mỗi phiên |
| `03_QUY_TAC_THIET_KE_WEB.md` | nguyên tắc giao diện, thứ đã chốt, cách đề xuất thay đổi | trước khi đụng vào web |
| `04_KIEN_TRUC_BO_LUAN.md` | bộ luận không cần AI cho cả Tử Vi và Bát tự | trước khi đụng vào dữ liệu luận |
| `05_CHUAN_TIENG_VIET_VA_AUDIT.md` | cách viết tiếng Việt tự nhiên, quy trình soát chữ | **trước khi viết bất kỳ chữ nào cho người đọc** |
| `06_GOI_VIEC_DOT_1.md` | các gói việc đầu tiên, có ô đánh dấu và tiêu chí đạt | khi làm việc |
| `07_BAN_GIAO_MA_WEB.md` | Claude Code viết cuối Việc 2, cập nhật cuối Việc 2b (28/11). Sơ đồ mã web, cách chạy, kiểm, nợ kỹ thuật, các bước triển khai dự kiến | trước khi đụng vào `web/` |

Sau mỗi lần nén ngữ cảnh: đọc lại `00`, `02` và tài liệu của gói việc đang làm, rồi mới làm tiếp.

## Bức tranh hiện tại (28/11/2026, cuối ngày)

Bản tổng thể, kèm bản đồ kho và việc kế tiếp theo từng người: `docs/BAN_GIAO.md` (viết lại 28/11).

**Website** (kho riêng tư `huyen-hoc-web`, thư mục `D:\AI AGENTS\Antigravity\Huyen hoc cao cap`):
- Tên trang: **Vấn Thiên Các** (chốt 28/11).
- **Việc 2 (27/11)**: ứng dụng Next.js trong `web/`, khung chung nhiều môn, trang Tử Vi chuyển từ PA4, trang Bát tự đủ giao diện với bộ tính thật. Báo cáo `docs/thiet_ke/VIEC2_BAO_CAO.md`.
- **Việc 2b (28/11)**: phần hậu trường (thông tin sinh ở phần `#`, năm xem theo hôm nay, múi giờ lịch sử, đầu HTTP, trang lỗi, danh sách đã lập không mất âm thầm), tên trang, lớp mã vào trang, chép bộ tính có kiểm SHA-256, kiểm tự động trên GitHub Actions, in A4 và PDF. Giai đoạn 9–11 (khung bài nền Tử Vi, trang Phương pháp, hiệu năng) hoãn. Báo cáo `docs/thiet_ke/VIEC2B_BAO_CAO.md`.
- **`web/` đã chuyển cho Antigravity (28/11)**, người dùng xác nhận. Claude Code không sửa `web/` nữa trừ khi được giao lại. Việc đầu của Antigravity với `web/` là WP11 ở `06`.
- Chưa triển khai lên mạng (D8 hoãn). Phần luận Tử Vi trên web vẫn là **chữ mẫu**; Bát tự chỉ có bài cho lá số giả và ba ca người thật (máy nhà). Chưa có bài luận thật cho hồ sơ mới.

**Cơ sở tri thức Tử Vi** (`D:\AI AGENTS\Daily chat\tuvi-kb`, Antigravity đang làm):
- 2.205 tài liệu, 13.381 đoạn, **19.099 luật** (100% có câu trích đã đối chiếu).
- Pha 3A: 72/266 shard đã nạp; 10 cuốn xong 100%. Đang chạy lai API và swarm theo `DE_XUAT_CLAUDE_2026-11-26/06_CHAY_LAI_API_SWARM.md`.
- Pha 3B (kho web, 8.557 đoạn) chưa chạy. Pha 4 (gộp luật) và Pha 5 (bộ luận) chưa làm.
- **Đo ngày 27/11:** bộ biên dịch điều kiện v0 (`nghien_cuu/tu_vi/tvdsl.py`) đọc trọn được **82%** luật v2 (9.779/11.875) mà không cần AI, nhưng chỉ 26% luật v1 cũ.
- Luật v2 biên dịch được rải ra thành **8.358 tổ hợp điều kiện khác nhau**; chỉ 248 tổ hợp có từ 3 luật trở lên. Nghĩa là gộp theo khóa điều kiện gần như không gộp được gì (xem `04`).

**Bát tự** (skill R12.2, bản gốc ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE`, bản chép ở `goi_bat_tu/` và `engine/bat_tu/`):
- Máy tính được: tứ trụ, đại vận, lưu niên, lưu nguyệt, lực ngũ hành, thập thần, quan hệ, lục thân, một số thẻ tính cách.
- **Phần luận vẫn cần AI**: chốt nền (cách, dụng, hỉ, kỵ), khớp khoảng 130 thẻ viết bằng lời, viết bài. Một ca chạy khoảng 13–14 phút với Antigravity.
- Kế hoạch bỏ AI ở lõi (đợt R13) đã có ở mục 5c của `docs/BAN_GIAO.md`, chưa làm.
- Kiểm ngoài mẫu cho thấy máy và mô hình đều chưa chọn đúng nghề và thời điểm hơn đoán bừa. Bài phải nói những phần này ở mức xu hướng.

## Việc đầu tiên khi nhận bộ này

1. Đọc hết tám tệp (`00`–`07`).
2. Viết `docs/chuyen_giao/BAO_CAO_NHAN_VIEC.md`, gồm:
   - tóm lại bằng lời của mình v1 là gì và đợt 1 làm gì;
   - chỗ nào thấy chưa hợp lý hoặc thiếu, kèm đề xuất;
   - câu hỏi cho người dùng, gộp một lần.
3. **Không dừng Pha 3A đang chạy.** Gói việc WP0 ở `06` là tiếp tục đúng như file `06_CHAY_LAI_API_SWARM.md`.
4. Các gói việc khác bắt đầu khi người dùng hoặc Claude đã đọc báo cáo nhận việc và trả lời.

## Quyết định đang chờ người dùng

Mỗi mục có đề xuất của Claude. Người dùng chưa trả lời thì làm theo đề xuất, và ghi rõ là đang theo đề xuất.

| Mã | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| D1 | Lời luận cho người đọc giữ nguyên giọng sách cổ, hay viết lại thành lời hiện đại, trung tính? (ví dụ "chủ về hình ngục", "tứ chi thương tàn") | Viết lại thành lời hiện đại, nói xu hướng, không phán số phận, không nói tuổi thọ, không chẩn bệnh. Lời sách gốc vẫn xem được ở tab "Căn cứ". Chi tiết ở `05` mục 6. |
| D2 | Ai cầm mảng nào? | **Đã chốt 27/11, thực hiện 28/11:** Antigravity cầm cơ sở tri thức, bộ luận, thư viện lời, soát chữ, và cả `web/` (nhận ngày 28/11 sau Việc 2b). Claude Code chỉ làm khi được giao. Claude chat: kiến trúc, đặc tả, soát. Xem `02` mục 1 và 11. |
| D3 | Phạm vi v1 như `01` mục 3? | Đồng ý như đề xuất: Tử Vi và Bát tự có bài nền không cần AI; AI là bài sâu và Hỏi AI. Xem hợp, Thư viện để sau v1. |
| D4 | Riêng tư khi đưa lên mạng: một mã chung cho cả trang, hay đường dẫn khó đoán cho từng hồ sơ? | Cả hai: một mã vào trang cho bạn bè, cộng đường dẫn khó đoán cho từng bài. |
| D5 | Gemini bản miễn phí hay trả phí cho phần AI? | Bản miễn phí cho thử nghiệm với lá số giả. Trước khi chạy cho người thật thì người dùng quyết, vì Google dùng dữ liệu bản miễn phí để cải thiện sản phẩm. |
| D6 | Có chạy Pha 3B (kho web 8.557 đoạn) không? | Chưa. Chạy hết Đợt A, B sách trước, đo độ phủ ý; chỉ chạy 3B cho những mảng còn thiếu. |
| D7 | Đợt C (sách Trung Châu, phi tinh)? | Để sau v1, làm thành lớp riêng có ghi phái. **Đã chốt 29/11:** Có 2 phái cho cả an sao và luận giải là Nam phái (Tam hợp) và Phi Tinh Tứ Hóa (Bắc phái); v1 chỉ tập trung Nam phái, gắn sẵn trường `phai: nam_phai` trong dữ liệu luận để mở khóa Phi Tinh ở v1.1. |
| D8 | Chạy bộ tính Bát tự (Python) trên Vercel thế nào? | **Đã chốt 27/11, theo đề xuất:** Lúc dựng, chép `engine/bat_tu` vào `web/` bằng một script có kiểm SHA-256 với `engine/bat_tu/NGUON.md`, rồi thử trên một bản xem trước (preview) chỉ có lá số giả, có mã vào trang. Không chạy được thì dùng Vercel Services. Người dùng đã cho phép triển khai thử bản xem trước này. **28/11: hoãn triển khai.** Script chép có kiểm đã làm; các bước dự kiến ở `07` Phần 10. |
| D9 | Xóa hay giữ các trang cũ `/thiet-ke/*`? | **Đã chốt 27/11, đã làm ở Việc 2b:** Xóa khỏi `web/` (lịch sử git vẫn giữ, bản HTML PA4 vẫn ở `docs/thiet_ke/phuong_an/`). Bớt mã thừa cho người nhận. |
| D10 | Nhãn đường nối Bát tự cao 28–32 px thay vì 44 px? | **Đã chốt 27/11, đã làm:** Giữ. Đạt chuẩn AA mới (24 px), và mỗi quan hệ vẫn chọn được qua thẻ chữ và bàn phím. |
| D11 | Đẩy commit Việc 2 lên kho riêng tư? | **Đã làm 27/11.** Việc 2b cũng đã gộp vào `main` và đẩy. |
| D12 | Giờ sinh: có quy về múi giờ lịch sử (miền Nam trước 1975, sinh ở nước ngoài) không, có chỉnh theo giờ Mặt Trời không? | v1 chỉ quy giờ đồng hồ về giờ chuẩn của nơi sinh theo múi giờ lịch sử, có hỏi trước khi đổi; không chỉnh theo giờ Mặt Trời. Cách tính giờ Tý giữ như bộ tính hiện dùng. Chi tiết ở `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md` mục B9. |
| D12b | Với giờ 23:00–23:59, can trụ giờ đang khác giữa hai môn (Bát tự lấy can theo ngày hôm sau, Tử Vi theo ngày đang ghi). Giữ như bộ tính của từng môn hay thống nhất? | Giữ như bộ tính của từng môn, ghi rõ trên trang nhập. Đang theo đề xuất. |
| D13 | Biểu tượng trang: (a) chữ "V" chấm sao màu đồng hay (b) dấu triện 問? | Đang dùng (a). Ảnh hai phương án: `docs/thiet_ke/viec2b_anh/bieu_tuong_hai_phuong_an.png`. |
| D14 | Bộ tính R12.2 có ngày giờ sinh ba ca người thật trong ca tự kiểm; bản chép đi theo bản triển khai (chỉ phía máy chủ). Chờ dự án Bát Tự thay bằng ca giả (A11) hay chấp nhận? | Chờ A11 trước khi triển khai cho người ngoài. |
| D15 | Bảo vệ nhánh `main` (bắt buộc kiểm đạt mới gộp) cần gói GitHub Pro với kho riêng tư. Nâng gói không? | Chưa cần: kiểm vẫn chạy và báo ở mỗi commit. Bật khi có nhiều người cùng đẩy. Hướng dẫn ở `VIEC2B_BAO_CAO.md` Giai đoạn 7. |
