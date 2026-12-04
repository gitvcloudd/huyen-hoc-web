# Báo cáo nhận việc (WP11 và Tổng hợp Bộ chuyển giao 00–08)

Ngày lập: 2026-11-29 (`+07:00`).
Người nhận: Antigravity (giữ `web/`, `luan/`, `tuvi-kb`, và dự án Bát Tự tại `BAT_TU_WORKSPACE` khi được cấp quyền thư mục).

---

## 1. Kết quả
Đạt. Kho mã `web/` trên nhánh `main` sạch và đồng bộ với `origin/main` tại `9268353`; toàn bộ nhánh phụ của Việc 2b đều đã gộp đủ vào `main`; toàn bộ Phần 2 và Phần 5 của `07_BAN_GIAO_MA_WEB.md` đã chạy lại trên máy làm việc và khớp kết quả bàn giao.

### Xác nhận trạng thái Git khi nhận `web/`
- Nhánh hiện tại: `main` tại `9268353` ("Bàn giao tổng thể: viết lại docs/BAN_GIAO.md theo hiện trạng 28/11..."), `working tree` sạch, `git rev-list --left-right --count main...origin/main` = `0 0`.
- Kiểm tra `git branch --no-merged main`: rỗng. Các nhánh `viec2b-in` (`92cceb6`), `viec2b-ci` (`c52fedd`), `viec2b` (`87eb4f2`) và `pa4-hoan-thien` (`93ed94a`) đều đã gộp đủ vào `main`, không có nhánh nào còn dở.

## 2. Số đo chạy lại `07_BAN_GIAO_MA_WEB.md` (29/11/2026, máy Windows 11)

### Phần 2: Môi trường và lệnh dựng
- **Node:** `v26.8.2`, **npm:** `11.19.1`, **Python:** `3.15.1` (cả hệ thống và `tuvi-kb\.venv`).
- **Lưu ý PowerShell:** chính sách hệ thống chặn chạy `npm.ps1`/`npx.ps1`, nên chạy qua `npm.cmd` và `npx.cmd`.

| Việc | Lệnh | Số ở `07` | Kết quả đo 29/11 | Trạng thái |
|---|---|---|---|---|
| Dựng | `npm.cmd run build` | 7–12 s | **14,18 s** (`chep_bo_tinh`: 76 tệp, bộ tính R12.2 `d59ea815`, 0 cảnh báo mã) | Đạt |
| Lint | `npx.cmd eslint .` | 9 s (Phần 5: 21 s) | **28,43 s**, 0 lỗi, 0 cảnh báo | Đạt |
| Kiểu | `npx.cmd tsc --noEmit -p .` | 4 s (Phần 5: 6 s) | **5,40 s**, 0 lỗi | Đạt |

### Phần 5: Bộ kiểm tự động (chạy tuần tự trên `npx.cmd next start -p 3100`)

| Phép kiểm | Kết quả `07` (Việc 2b) | Kết quả đo 29/11 | Thời gian |
|---|---|---|---|
| Hậu trường (`kiem_hau_truong.mjs`) | 109/109, 100 s | Đạt (`EXIT=0`) | 107,35 s |
| Khớp bộ tính (`kiem_khop.mjs`, bản giả) | 4/4 (khi bật `BAT_TU_CA_MAU=1`), 6 s | 1/1 ca giả khớp từng byte (`phieu.json` 55.943 byte, `phieu_may.json` 5.821 byte) | 1,24 s |
| Bộ đổi bài luận (`kiem_doi.mjs`) | 3/3, < 1 s | 3/3 ca đổi đúng | 0,14 s |
| Căn cứ → chữ (`kiem_can_cu.mjs`) | 367/554 (66%) | 367/554 chip tra được (66%) | 0,41 s |
| Trợ năng Chromium (`kiem_tro_nang.mjs`) | đạt hết, 37 s | Đạt (`EXIT=0`) | 37,13 s |
| Trợ năng WebKit (`TRINH_DUYET=webkit`) | đạt hết, 49 s | Đạt (`EXIT=0`) | 48,91 s |
| Tương tác Bát tự Chromium | 55/55, 24 s | Đạt (`EXIT=0`) | 24,98 s |
| Tương tác Bát tự WebKit | 55/55, 35 s | Đạt (`EXIT=0`) | 33,28 s |
| Tương tác Tử Vi Chromium | 45/45, 22 s | Đạt (`EXIT=0`) | 20,34 s |
| Tương tác Tử Vi WebKit | 45/45, 32 s | Đạt (`EXIT=0`) | 27,76 s |
| Tương phản (`kiem_tuong_phan.mjs dong`) | đạt hết, 102 s | Đạt hết: 87/87 cặp × 3 theme, toàn bộ màn đạt | 102,23 s |
| Đường nối (`kiem_duong_noi.mjs`) | 105/105, 237 s | Đạt 105/105 ca (5 lá số × 7 khổ × 3 theme) | 240,83 s |
| Ô cung và Tuần/Triệt (`kiem_la_so_tu_vi.mjs`) | đạt hết, 214 s | Đạt hết (0 cắt chữ, 0 tràn ô, 21/21 Tuần/Triệt) | 216,87 s |
| So điểm ảnh Tử Vi (`so_tu_vi.mjs`) | 13/18 trùng, 72 s | 13/18 trùng, 5/18 khác đúng 5 ca đã ghi ở `07` (`2048/1440/390 toi laso`, `390 am/toi menh`) | 73,29 s |
| In và PDF (`kiem_in.mjs`) | 70 mục đạt, 160 s | Đạt toàn bộ (Tử Vi 39 trang × 3 theme, Bát tự 15 trang × 3 theme, 6 mục ẩn tên, 1 trang Bát tự chưa có bài) | 170,96 s |

## 3. Tóm tắt Website v1 và Đợt 1 bằng lời của mình
- **Website v1 ("Vấn Thiên Các"):** một trang web cá nhân lập lá số và luận cả hai môn Tử Vi và Bát tự từ một lần nhập thông tin sinh. Giá trị cốt lõi của v1 là **bài luận nền chạy ngay không cần AI**, câu văn tiếng Việt tự nhiên, không phán số phận, mọi câu đều có căn cứ dẫn ngược về sách hoặc phép tính qua tab "Xem căn cứ" tương tác hai chiều, chạy gọn gàng trên máy tính lẫn điện thoại và có bản in/PDF. AI chỉ là lớp làm hay hơn ở bước sau; phần Xem hợp, Thư viện và Hỏi AI để sau v1.
- **Đợt 1 gồm các việc:**
  1. Nhận bàn giao mã `web/` từ Claude Code (`WP11`), xác minh các phép kiểm nền tảng.
  2. Dựng ngay cơ chế sao lưu an toàn SQLite (`WP10`) trước khi nạp thêm dữ liệu hay sửa cấu trúc.
  3. Tiếp tục trích xuất Pha 3A trên `tuvi-kb` bằng mô hình lai API và Swarm, đo tỉ lệ biên dịch `tvdsl.py` (`WP0`).
  4. Soát độ trung thành của toàn bộ bảng `rules` so với `exact_quote` (`WP1`).
  5. Dựng thư mục `luan/` cùng bộ chuẩn tiếng Việt chạy được `lint_chu.py` (`WP2`) và bộ ca chuẩn 50 lá số giả + ca sách + script chấm cổng chất lượng (`WP4`).
  6. Thực hiện lát mỏng cung Mệnh (`WP5`): gom ý luận cung Mệnh, viết 132 đoạn lõi + 200 câu bổ sung, ghép bài tất định bằng Python, chấm đạt cổng chất lượng và xuất 5 bài mẫu HTML kèm 20 câu để người dùng đọc duyệt trước khi mở rộng ra cả 12 cung ở Đợt 2.

## 4. Điểm chưa khớp hoặc còn thiếu phát hiện khi đọc `00`–`08` (kèm đề xuất)
1. **Tên và vị trí tệp bàn giao `tuvi-kb`:** yêu cầu nhắc `08_BAN_GIAO_TUVI_KB.md`, nhưng tệp thực tế nằm ở `D:\AI AGENTS\Daily chat\BAN_GIAO_TUVI_KB.md` (không nằm trong `docs/chuyen_giao/`). Đề xuất giữ nguyên vị trí hiện tại ở thư mục gốc `Daily chat/` hoặc tạo bản liên kết/chép tham chiếu nếu cần đồng bộ tài liệu sau này.
2. **Số liệu `tuvi-kb` trong `00_DOC_TRUOC.md` bị cũ hơn đĩa:** `00` ghi `19.099 luật / 72 shard / 10 cuốn`, trong khi thực tế trên đĩa lúc nhận việc (sau khi nạp xong `doc 20`) là `23.188 luật / 80 shard / 11 cuốn` (khớp với `BAN_GIAO_TUVI_KB.md` và `Claude.md`).
3. **Định dạng đầu vào của `nghien_cuu/tu_vi/tvdsl.py`:** `tvdsl.Chart` đang đọc khóa từ cấu trúc `nhatnguyet.tu_vi_lap_so` (Python), khác tên trường so với đầu ra `@nhatnguyet/ziwei` (JS). Đề xuất trong WP4 viết `luan/tu_vi/dac_trung/DINH_DANG.md` và `chuyen_doi.py` để chuyển chuẩn dữ liệu từ `@nhatnguyet/ziwei` sang giao diện mà `tvdsl.Chart` đọc được, không sửa lõi `tvdsl.py` cũ.
4. **Quyền truy cập `BAT_TU_WORKSPACE` cho WP12:** Hiện tại trong phiên làm việc chỉ có hai thư mục workspace là `D:\AI AGENTS\Antigravity\Huyen hoc cao cap` và `D:\AI AGENTS\Daily chat`. Thư mục `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` chưa được gắn vào workspace nên chưa thể đọc/sửa để làm WP12.
5. **Tài liệu cũ vẫn còn cụm "hai workspace":** Theo chỉ thị mới của người dùng, Antigravity từ nay giữ tất cả (`web/`, `luan/`, `tuvi-kb`, và dự án Bát Tự). Khi rà lại tài liệu chuyển giao ở bước cuối Đợt 1 sẽ bỏ các đoạn chia hai workspace cũ.

## 5. Chưa xong và rủi ro
- Các ô của WP11 về bỏ trạng thái `ChuaCo` vẫn chờ WP8 (Đợt 2).
- `kiem_in.mjs` đạt trên máy nhà nhưng chưa nằm trong GitHub Actions (đã ghi ở `07` Phần 8).
- Việc chạy `npm`/`npx` qua PowerShell trên máy hiện tại cần gọi `npm.cmd`/`npx.cmd`.

## 6. Cần người dùng quyết (gộp một lần)
1. **Cấp quyền `BAT_TU_WORKSPACE` (WP12):** Xin người dùng thêm thư mục `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` vào workspace để mình kiểm tra hiện trạng R12.2 và triển khai các mục A1–A11, C1 cho R12.3.
2. **Các quyết định đang theo đề xuất ở `00_DOC_TRUOC.md` (chờ người dùng chốt chính thức khi tiện):**
   - **D1** (giọng luận hiện đại, trung tính, bỏ phán xét tuổi thọ/bệnh tật/nhân phẩm khỏi bài nền nhưng giữ ở tab Căn cứ): đang áp dụng theo đề xuất để làm WP2 và WP5.
   - **D3, D4, D6, D7, D12, D12b, D13, D14, D15:** giữ đúng theo bảng đề xuất ở `00` cho tới khi có chỉ đạo khác.
   - **WP10 sao lưu ngoài máy:** đề xuất đồng bộ định kỳ thư mục `D:\AI AGENTS\Daily chat\tuvi-kb\backups\` lên một nơi lưu thứ hai ngoài ổ D (ví dụ Google Drive hoặc ổ rời).
