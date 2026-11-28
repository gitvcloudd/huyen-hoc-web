# BÀN GIAO TỔNG THỂ: WEBSITE "VẤN THIÊN CÁC" (TỬ VI VÀ BÁT TỰ)

Viết lại ngày 28/11/2026, sau Việc 2b và sau khi `web/` chuyển cho Antigravity. Thay bản 24/11 (bản cũ còn trong lịch sử git). Viết cho phiên làm việc mới của bất kỳ tác tử nào: Antigravity, Claude Code, Claude ở ứng dụng chat.

**Đọc theo thứ tự:** tệp này → `docs/chuyen_giao/00_DOC_TRUOC.md` (quyết định đang chờ) → `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` (ai làm gì, bất biến) → tài liệu của mảng mình làm (bảng ở mục 9). Sau mỗi lần nén ngữ cảnh, đọc lại `00` và `02`.

## 1. Người dùng và cách làm việc

- Vương Nguyễn, nói tiếng Việt, xưng "mình", gọi tác tử là "bạn". Thích văn xuôi, gọn. Không muốn làm tay nhiều bước, không muốn bị hỏi dồn từng câu.
- Người dùng không tự xem được Tử Vi hay Bát tự. Tác tử tự quyết phần chuyên môn và kỹ thuật; chỉ hỏi điều thuộc về người dùng (phong cách, phái, giọng luận, ai được xem, chi phí).
- Câu hỏi chưa được trả lời thì làm theo đề xuất đã ghi ở `00`, và nói rõ là đang theo đề xuất.
- Mọi chữ cho người đọc (giao diện, bài luận, báo cáo) theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`.

## 2. Mục tiêu

Một website cá nhân lập lá số và luận **Tử Vi** và **Bát tự**, cho người dùng và bạn bè. Không thương mại, không thu tiền, chỉ hai môn này. Tên trang: **Vấn Thiên Các** (chốt 28/11).

Website v1 (chi tiết ở `docs/chuyen_giao/01_TAM_NHIN_V1_VA_LO_TRINH.md`): nhập ngày giờ sinh → lá số → **bài nền tự sinh không cần AI**, có tab căn cứ dẫn về sách; AI chỉ là lớp làm bài sâu hơn và Hỏi AI. Xem hợp, Thư viện để sau v1.

## 3. Hiện trạng theo mảng (28/11/2026)

### 3.1 Website (`web/`): đã chạy ở máy nhà, chưa lên mạng

- **Đã có:** ứng dụng Next.js 16 với khung chung nhiều môn; trang chủ, trang nhập, "Lá số đã lập" (xóa, hoàn tác, xuất, nhập tệp); trang Tử Vi (giao diện PA4, lá số vẽ bằng `@nhatnguyet/ziwei`); trang Bát tự (bàn tứ trụ, đường nối hợp xung, ngũ hành, thước vận ba tầng, khung luận hai chế độ Đọc bài và Xem căn cứ); ba theme Sáng, Ấm, Tối; in A4 và lưu PDF; ảnh PNG.
- **Bộ tính:** Tử Vi tính trên trình duyệt. Bát tự chạy script Python thật của skill R12.2; lúc dựng được kiểm SHA-256 rồi chép vào `web/bo-tinh/`; kết quả qua web trùng từng byte với chạy tay.
- **Hậu trường (Việc 2b):** thông tin sinh nằm ở phần `#` của đường dẫn (không lên máy chủ); năm xem theo ngày hiện tại; múi giờ lịch sử Việt Nam 1947–1975 và sinh ở nước ngoài; đầu HTTP bảo vệ, `robots.txt` chặn; trang 404 và trang lỗi tiếng Việt; lớp mã vào trang tối thiểu (biến `MA_VAO_TRANG`); dòng phiên bản ở chân trang, bản in, ảnh.
- **Kiểm:** 12 bộ kiểm tự động và 2 script chụp ảnh (Playwright, Chromium và WebKit), danh sách và số đo ở `07` Phần 5. GitHub Actions chạy phần chính mỗi lần đẩy (khoảng 7 phút).
- **Chưa có:** bài luận thật. Tử Vi hiện chữ mẫu ghép từ từ điển sao ngắn; Bát tự có bài cho lá số giả (viết tay) và ba ca người thật (chỉ ở máy nhà), hồ sơ khác hiện "Phần luận tự động chưa nối". Hỏi AI chưa nối. Xem hợp, Thư viện, Phương pháp là trang "Sắp có". Chưa triển khai Vercel (D8 hoãn).
- **Chủ:** Antigravity, từ 28/11 (`02` mục 11). Claude Code không sửa `web/` trừ khi được giao lại.
- **Tài liệu:** `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` (cách chạy, sơ đồ mã, luồng dữ liệu, bẫy, nợ kỹ thuật, các bước triển khai dự kiến); `docs/thiet_ke/VIEC2_BAO_CAO.md`, `VIEC2B_BAO_CAO.md`; `docs/thiet_ke/THANH_PHAN.md`.

### 3.2 Tri thức và bộ luận nền Tử Vi: đang làm, chưa lên web

- Cơ sở tri thức ở `D:\AI AGENTS\Daily chat\tuvi-kb` (`tuvi_kb.sqlite`), Antigravity cầm. Số đo ngày 27/11: khoảng 19.000 luật có câu trích đã đối chiếu; Pha 3A đang chạy; Pha 4 (gộp luật) và Pha 5 (bộ luận) chưa làm. Số mới nhất xem `D:\AI AGENTS\Daily chat\Claude.md`.
- Bộ biên dịch điều kiện v0 (`nghien_cuu/tu_vi/tvdsl.py`) đọc được 82% luật bản mới mà không cần AI.
- Thiết kế bộ luận nền: `docs/chuyen_giao/04_KIEN_TRUC_BO_LUAN.md`. Thư mục `luan/` trong kho **chưa tạo** (WP2).
- Bộ lập lá số Tử Vi đã chốt: Nhật Nguyệt (`@nhatnguyet/ziwei`), kiểm trên 3.014 lá số, lịch Việt 0 lệch (`docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`).

### 3.3 Bát tự: skill R12.2, phần luận còn cần AI

- Bản gốc skill và tri thức ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` (dự án "Bát Tự"). Kho này chỉ có bản chép: `goi_bat_tu/` (danh mục ở `goi_bat_tu/DANH_MUC.md`) và `engine/bat_tu/` (bản giải nén, `NGUON.md` ghi phiên bản và SHA-256). **Không sửa hai thư mục này.**
- Máy tính được tứ trụ, đại vận, lưu niên, lưu nguyệt, lực ngũ hành, thập thần, quan hệ, lục thân. Phần luận (chốt cách, dụng, hỉ, kỵ; khớp thẻ; viết bài) còn cần AI, khoảng 13–14 phút một ca.
- Việc website cần từ skill (R12.3, nhóm A1–A11): `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`. Mục mới A11: ca tự kiểm trong bộ tính đang dùng ngày sinh người thật.
- Hướng bỏ AI ở lõi (đợt R13): viết lại điều kiện thẻ thành luật máy kiểm được, luật chọn nền theo thứ tự sách, đoạn văn mẫu cho từng thẻ. Cho v1, Bát tự dùng cách gọn ở `04` mục 5: luận phần máy đã tính chắc, không đòi chốt dụng thần.
- Các quy tắc nội dung viết trong skill R12 (tình cảm trước hôn nhân ngang hôn nhân, thời điểm nói thành khoảng năm, không chẩn bệnh, không nói tuổi thọ…) **chỉ là giới hạn của skill**, không phải chủ đích của người dùng, không tự động áp cho Tử Vi hay bài nền của website (đính chính 25/11).

## 4. Ai cầm gì

| Ai | Cầm |
|---|---|
| Người dùng | Quyết phong cách, phái, phạm vi, giọng luận, ai được xem, chi phí. Đọc thử bài mẫu. |
| Claude (ứng dụng chat) | Kiến trúc, đặc tả, soát, viết giao việc. Giữ `docs/chuyen_giao/` và `docs/thiet_ke/`. |
| Antigravity | `web/` (từ 28/11), `tuvi-kb`, bộ luận nền `luan/`, thư viện lời, soát chữ, bộ ca chuẩn, đường AI Bát tự, dự án "Bát Tự" ở `BAT_TU_WORKSPACE`. |
| Claude Code | Chỉ làm khi được giao một việc cụ thể có yêu cầu viết theo mẫu `docs/thiet_ke/YEU_CAU_VIEC2.md`. |

Chi tiết và phần "không đụng" ở `02` mục 1 và 2.

## 5. Kiến trúc đã dựng

- **Web:** Next.js 16.4, React 19.3, App Router, `cacheComponents`; CSS chép từ bản thiết kế PA4 (không dùng lớp Tailwind cho trang). Chữ giao diện gom ở `web/src/chu/vi.ts`.
- **Trang kết quả dựng ở trình duyệt:** `/ho-so/<mã>/<môn>#l=…&d=…&g=…&gio=…&nx=…`. Hồ sơ lưu trong localStorage của trình duyệt, có xuất và nhập tệp. Chưa có cơ sở dữ liệu máy chủ.
- **Bát tự:** `POST /api/bat-tu` chạy `web/api/bat_tu.py` → `bazi_calc.py`, `phieu_may.py` của bản chép. Bài luận qua `GET /api/bat-tu/bai` (trạng thái `xong`, `dang`, `chua`, `loi`).
- **Chỗ cắm bộ luận nền:** gói dữ liệu theo `04` mục 8, bộ ghép TypeScript phải khớp bản Python (chờ Antigravity chốt định dạng; đề xuất ở `07` Phần 4).
- **Triển khai dự kiến:** Vercel bản miễn phí, hàm Python cho bộ tính, dự phòng Vercel Services; các bước ở `07` Phần 10. Chưa làm.

## 6. Bản đồ kho

Kho git riêng tư `huyen-hoc-web` (GitHub), thư mục `D:\AI AGENTS\Antigravity\Huyen hoc cao cap`:

| Đường dẫn | Là gì |
|---|---|
| `AGENTS.md`, `CLAUDE.md` | lối vào cho tác tử |
| `PLAN.md` | trí nhớ chung: việc đã làm, có bằng chứng |
| `docs/BAN_GIAO.md` | tệp này |
| `docs/chuyen_giao/` | bộ chuyển giao `00`–`07`; báo cáo của Antigravity đặt tên `BAO_CAO_*.md` |
| `docs/thiet_ke/` | yêu cầu và báo cáo từng việc web, đặc tả giao diện, bản thiết kế PA4 (`phuong_an/`), ảnh |
| `docs/de_xuat/` | đề xuất cho dự án "Bát Tự" |
| `web/` | ứng dụng (Antigravity) |
| `engine/bat_tu/`, `goi_bat_tu/` | bản chép skill Bát tự, chỉ đọc; `goi_bat_tu/3_ca_mau_R12.0/` là ba ca người thật |
| `nghien_cuu/tu_vi/` | mã kiểm bộ lập lá số Tử Vi, bộ biên dịch điều kiện v0 |
| `.github/workflows/kiem-web.yml` | kiểm tự động trên GitHub |

Ngoài kho: `D:\AI AGENTS\Daily chat\tuvi-kb` (tri thức Tử Vi), `D:\AI AGENTS\Daily chat\Claude.md` (báo cáo trạng thái tri thức), `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` (skill Bát tự gốc, sách gốc, dữ kiện đời thật của các ca).

## 7. Riêng tư và bất biến (tóm tắt; đầy đủ ở `02` mục 6, 7)

- Kho để riêng tư. Ngày giờ sinh và bài luận của bạn bè là thông tin riêng.
- Ba ca người thật (`goi_bat_tu/3_ca_mau_R12.0/`) chỉ dùng ở máy nhà, bật bằng `BAT_TU_CA_MAU=1`; không vào bản dựng, ảnh, bộ ca chuẩn, máy kiểm GitHub (workflow tự thất bại nếu biến này được đặt). Lưu ý: bộ tính R12.2 có ngày giờ sinh ba ca trong ca tự kiểm, và `web/scripts/bat-tu/kiem_khop.mjs` cũng ghi chúng (nợ ở `07` Phần 8).
- Không ghi khóa API hay mã vào trang vào tệp nào; chỉ đặt bằng biến môi trường.
- Không sửa `engine/`, `goi_bat_tu/`, skill và tri thức Bát tự ở kho này.
- Ảnh và ca kiểm dùng lá số giả (12/08/1994 07:20 nữ cho Bát tự, 19/09/1990 20:00 nam cho Tử Vi).

## 8. Quyết định đang chờ người dùng

Bảng đầy đủ kèm đề xuất ở `00`. Tóm tắt:
1. Giọng luận (D1), phạm vi v1 (D3), riêng tư khi lên mạng (D4): đang theo đề xuất.
2. Gemini miễn phí hay trả phí cho phần AI (D5), trước khi chạy cho người thật.
3. Triển khai bản xem trước (D8): hoãn 28/11. Khi làm, người dùng tự đặt `MA_VAO_TRANG` trên Vercel.
4. Múi giờ và giờ Tý (D12): đang theo đề xuất; với giờ 23:00–23:59 can trụ giờ khác nhau giữa hai môn.
5. Biểu tượng trang: phương án (a) chữ "V" hay (b) dấu triện 問 (đang dùng a; ảnh ở `docs/thiet_ke/viec2b_anh/bieu_tuong_hai_phuong_an.png`).
6. Ngày sinh ba ca trong bộ tính: chờ dự án Bát Tự thay bằng ca giả (A11) trước khi triển khai, hay chấp nhận.
7. Bảo vệ nhánh `main` trên GitHub: chỉ bắt buộc được với gói GitHub Pro; hướng dẫn bật ở `VIEC2B_BAO_CAO.md` Giai đoạn 7.
8. Kiểm tay trên điện thoại thật (Zalo, Messenger, Safari): `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`.

## 9. Việc kế tiếp

| Ai | Việc | Đọc |
|---|---|---|
| Antigravity | Nhận `web/` (WP11): chạy lại `07` Phần 2 và 5 trên máy mình, ghi số đo vào báo cáo nhận việc; xử các mục nợ ở `07` Phần 8 khi cần | `07`, `VIEC2B_BAO_CAO.md`, `06` WP11 |
| Antigravity | Tri thức Tử Vi và bộ luận nền: WP0 (Pha 3A), WP1, WP2, WP4, WP5 (lát mỏng cung Mệnh), WP10 (sao lưu) | `06`, `04`, `05` |
| Antigravity | Dự án "Bát Tự": R12.3 (A1–A11, C1), rồi đưa sang website | `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`, `06` WP12 |
| Antigravity và Claude chat | Chốt định dạng gói luận (`04` mục 8), rồi mới làm khung bài nền và tab căn cứ cho Tử Vi trên web (Giai đoạn 9 của Việc 2b, đã hoãn) | `04`, `YEU_CAU_VIEC2B.md` mục 5 |
| Claude chat | Nghiệm thu Việc 2b và `07`; soạn bản nháp trang Phương pháp (Giai đoạn 10, đã hoãn) | `VIEC2B_BAO_CAO.md` |
| Người dùng | Trả lời các mục ở mục 8 khi tiện | `00` |

Hiệu năng (Giai đoạn 11) làm sau khi có bản xem trước đã triển khai.

## 10. Mốc đã qua

| Ngày | Mốc |
|---|---|
| 24–25/11 | Bàn giao ban đầu từ dự án "Bát Tự"; chép gói skill R12.2 và tri thức sang. Đính chính: quy tắc nội dung R12 chỉ là giới hạn của skill. |
| 26/11 | Tạo kho, khảo sát giao diện (`docs/KHAO_SAT_GIAO_DIEN.md`), các bản thiết kế A–E; chốt bộ lập lá số Nhật Nguyệt. |
| 26–27/11 | Bản thiết kế PA4 ba vòng (`docs/thiet_ke/YEU_CAU_PA4.md`), người dùng duyệt hướng. |
| 27/11 | Bộ chuyển giao `00`–`06`; Việc 2: ứng dụng Next.js, trang Tử Vi và Bát tự; bàn giao mã `07`, Claude chat nghiệm thu. |
| 28/11 | Việc 2b: hậu trường, tên "Vấn Thiên Các", mã vào trang, chép bộ tính có kiểm, GitHub Actions, in và PDF. `web/` chuyển cho Antigravity. |
