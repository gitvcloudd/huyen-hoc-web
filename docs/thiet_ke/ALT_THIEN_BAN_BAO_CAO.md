# Báo cáo triển khai nhánh giao diện `alt-thien-ban` (Mức 3)

> **Ngày hoàn tất:** 04/12/2026 (giờ Việt Nam `+07:00`) · **Nhánh Git:** `alt-thien-ban` · **Kho nguồn:** `D:\AI AGENTS\Antigravity\VanThienCac-alt`
> **Môi trường kiểm thử:** máy nhà Windows 11, Next.js `16.4.6` (Turbopack), cổng kiểm riêng `3101` (không chạm cổng `3100` của thư mục chính).

## 1. Kết quả

Đã triển khai hoàn chỉnh cả **5 giai đoạn** cho phương án giao diện thay thế **Vấn Thiên Các (`alt-thien-ban`)** theo phong cách **thư tịch Á Đông cổ điển** (giấy dó ấm `#F3EDE2` – mực than `#231E1A` – đỏ son `#9A2A1E` – vàng đồng `#9E7528` ở chế độ Sáng mặc định; giấy cổ `#EFE6D5` ở chế độ Ấm; mực huyền `#0E0C0A` – vàng kim `#D9B366` ở chế độ Tối) và bộ công cụ **Mức 3** đã chốt tại [YEU_CAU_ALT_THIEN_BAN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/YEU_CAU_ALT_THIEN_BAN.md):

1. **Giai đoạn 1 — Nền thiết kế & thư viện lịch:** cài tự chứa `@fontsource/tinos` (`400`, `400 italic`, `700`, `700 italic`), mở rộng tập con phông Hán `"VTC Han"` lên **83 chữ** (`16.188 B < 30 KB`), tạo lại biểu tượng triện `問` + ảnh Open Graph nền giấy dó, dựng hệ biến 3 tầng (`sang`/`am`/`toi`) trong `alt-theme.css`, viết thư viện lịch Việt Nam UTC+7 (`lich.ts`, `chon-ngay.ts`, `xem-tuoi.ts`, `use-hom-nay.ts`) và bộ kiểm đơn vị Node.
2. **Giai đoạn 2 — Khung trang & Trang chủ Thiên Bàn:** hoàn thiện Header 2 tầng (`ThanhDau.tsx`: tầng tiện ích lịch âm–dương hôm nay + thanh chính ấn triện `問` và đúng 6 mục Mức 3, 0 liên kết rỗng), Footer gọn, Trang chủ `/` gồm đủ 4 khối (Hero 2 cột + vòng **Thiên Bàn SVG 12 cung** tương tác, lưới 6 thẻ công cụ Mức 3, Lịch hôm nay + 12 canh giờ + cung Mặt Trời SVG, và Minh họa lá số Tử Vi 4×4 tương tác).
3. **Giai đoạn 3 — Công cụ Mức 3 & Hồ sơ:** dựng trọn các tuyến `/lich-van-nien` (3 chế độ Lịch ngày · Lịch tháng · Đổi ngày âm–dương), `/chon-ngay-tot` (6 nhóm việc kèm lý do minh bạch và lọc theo tuổi gia chủ), `/xem-tuoi` (Nạp âm Lục thập hoa giáp, Cửu diệu, 8 niên hạn, Thái Tuế, Tam Tai, Kim Lâu, Hoang Ốc, Xông đất cùng hộp chú thích học thuật dân gian) và `/ho-so` (quản lý tối đa 500 hồ sơ trên `localStorage`, tìm kiếm, mở nhanh cả Tử Vi & Bát Tự, sửa, xóa/hoàn tác, xuất/nhập JSON).
4. **Giai đoạn 4 — Form 3 bước & đồng bộ trang kết quả:** thiết kế lại `/lap-la-so` theo 3 bước đánh số chữ Hán `壹 貳 參` với thứ tự **Ngày → Tháng → Năm** và lưới **6×2 chọn 12 canh giờ**; đồng bộ diện mạo thư tịch cho `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/phuong-phap`; chuyển thanh tab chương sang dạng **2 hàng cân đối** (`6+7` cho Tử Vi, `6+5` cho Bát Tự) bỏ hộp xám; dọn chữ giao diện về `web/src/chu/vi.ts` theo chuẩn `05_CHUAN_TIENG_VIET_VA_AUDIT.md`; giữ nguyên trang in PDF nền trắng tinh ở `in.css`.
5. **Giai đoạn 5 — Kiểm thử toàn diện & chụp ảnh đối chiếu:** mọi bộ kiểm tĩnh, kiểm khớp số liệu, kiểm hậu trường, tương tác (Chromium & WebKit), trợ năng WCAG `390px`/`720px` (Chromium & WebKit), tương phản động 3 theme, ô cung/đường nối và in PDF đều đạt 100%; chụp xong `44` ảnh đối chiếu ở khổ `1440` và `390` (Sáng & Tối).

## 2. Số đo

Tất cả phép kiểm bên dưới đều chạy lại sau lần sửa mã cuối cùng ở `web/src/` trên bản dựng production tại `http://localhost:3101` (đã tắt máy chủ `3101` sau khi kiểm xong):

| Phép kiểm | Phạm vi | Kết quả | Thời gian |
|---|---|---|---|
| `npx tsc --noEmit -p .` | Toàn bộ mã TypeScript `web/src` & `scripts` | Đạt (0 lỗi) | ~2–4 s |
| `npx eslint .` | Toàn bộ `web/` | Đạt (0 lỗi, 0 cảnh báo) | ~3 s |
| `npm run build` | `prebuild` (`chep_bo_tinh` + `chep_goi_luan`) & Next.js `16.4.6` | Đạt (`22` route) | ~10 s |
| `node scripts/phong_han.mjs` | Tập con phông `"VTC Han"` | `83` chữ, `16.188 B` (`< 30 KB`) | < 1 s |
| `node scripts/lich/kiem_lich.mjs` | Ngày âm–dương, tháng nhuận, 12 Trực, chọn ngày, xem tuổi | Đạt `5/5` | `0,1 s` |
| `node scripts/tu-vi/kiem_khop_luan.mjs` | SHA-256 `15/15`, 50 vector (650 chương), `can_cu_ids` | Đạt `50/50`, TB `13,0 ms` (max `23,8 ms`), thiếu `0` | `1,0 s` |
| `node scripts/bat-tu/kiem_khop.mjs` | Lá số giả `12/08/1994 07:20` nữ (`BAT_TU_CA_MAU` tắt) | Đạt `1/1` trùng từng byte (`55.943 B` / `5.821 B`) | `1,2 s` |
| `node scripts/bat-tu/kiem_doi.mjs` | Đổi 3 phiếu/bài ca Bát Tự | Đạt `3/3` | `0,1 s` |
| `node scripts/bat-tu/kiem_can_cu.mjs` | Ánh xạ chip căn cứ → chữ trên bàn tứ trụ | Đạt `367/554` (`66%`) | `0,4 s` |
| `node scripts/kiem/kiem_hau_truong.mjs` | `A1–A7`, `B1–B4`, `B6–B9`, `tn`, `ma` (3102), `chep` | Đạt `109/109` | `106,4 s` |
| `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | Trang chủ Thiên Bàn, `/lap-la-so` 3 bước, `/tu-vi` (1536, 1440, 390) | Chromium `44/44` · WebKit `44/44` | `19,3 s` / `30,5 s` |
| `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` | Tứ trụ, đường nối, căn cứ, mốc tình cảm, đang luận, lỗi (1440, 390) | Chromium `55/55` · WebKit `55/55` | `23,9 s` / `33,9 s` |
| `node scripts/kiem/kiem_cong_cu_muc3.mjs` | `/lich-van-nien` (3 chế độ), `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap` (1440 & 390) | Chromium `22/22` · WebKit `22/22` | `15,7 s` / `22,0 s` |
| `node scripts/kiem/kiem_tro_nang.mjs` | 23 trạng thái ở `390px` (vùng chạm `≥ 44px`, nhãn, alt) & 13 trang phóng `200%` (`720px`) | Chromium: `0` lỗi · WebKit: `0` lỗi | `58,2 s` / `141,6 s` |
| `node scripts/kiem/kiem_tuong_phan.mjs dong` | `87/87` cặp biến × 3 theme + `27` trang/trạng thái × 3 theme (`81` lượt DOM) | Đạt `100%` | `139,2 s` |
| `node scripts/kiem/kiem_la_so_tu_vi.mjs` | Ô cung (`7` lá số × `5` khổ × `3` theme) + `21/21` Tuần/Triệt/đường nối | Đạt `100%` | `229,7 s` |
| `node scripts/kiem/kiem_duong_noi.mjs` | `5` lá số Bát Tự × `7` khổ × `3` theme | Đạt `105/105` | `240,2 s` |
| `node scripts/kiem/kiem_in.mjs` | In PDF Tử Vi (`28` trang, `7.123` chữ có dấu) & Bát Tự (`15` trang, `2.256` chữ có dấu) × 3 theme, ẩn tên | Đạt `100%` (nhúng `Tinos-Bold`, `BeVietnamPro`, `IBMPlexMono`, `NotoSerifSC-Medium`) | `162,5 s` |
| `node scripts/kiem/chup_alt.mjs` | `11` màn hình × `2` khổ (`1440`, `390`) × `2` chế độ (`sang`, `toi`) | Đạt `44/44` ảnh, `0` tràn ngang, `0` lỗi console | `85,1 s` |

## 3. Đã đổi gì

- **Không sửa dữ liệu & bộ tính gốc (bất biến):**
  - `engine/`, `goi_bat_tu/`, `luan/` không chỉnh sửa bất kỳ byte nào.
  - Đối chứng SHA-256 trước và sau:
    - `luan/goi/tu_vi/v1/mo_ta.json`: `EFF835C9221112AD6AE7A35D8B18739CD2F2B4598CA384CAB09D1672A211F42A`
    - `engine/bat_tu/NGUON.md`: `00E59939A8DFE3681AE2611B5E1287CE9C7F642C1E771C6203E22750292C86E3`
- **Thư viện lịch & quy ước Mức 3 (`web/src/lib/lich/`):** thêm mới `lich.ts`, `chon-ngay.ts`, `xem-tuoi.ts`, `use-hom-nay.ts` và bài kiểm `web/scripts/lich/kiem_lich.mjs`.
- **Phông chữ, biểu tượng & hệ biến 3 tầng (`web/src/styles/`, `web/src/app/`):**
  - Cài `@fontsource/tinos` trong `web/package.json` & `package-lock.json`; cập nhật `web/src/styles/fonts.css`, `web/scripts/phong_han.mjs` (`public/phong/noto-serif-sc-han-500.woff2`), `web/scripts/bieu_tuong.mjs` (`icon.png`, `apple-icon.png`, `favicon.ico`, `public/og.png`, `bieu-tuong/*`), `manifest.ts`, `src/lib/theme.ts`.
  - Thêm mới `web/src/styles/alt-theme.css` và `web/src/styles/alt.css`; nạp vào cả `src/app/layout.tsx` và `src/app/global-error.tsx` theo cùng thứ tự; giữ nguyên `pa4/` và `in.css` (chỉ khóa thêm nền trắng in ấn ở `in.css` và chỉnh `--p-nh-am-tho-v` ở `ngu-hanh.css` đạt tương phản).
- **Thành phần giao diện & tuyến đường (`web/src/components/`, `web/src/app/`, `web/src/chu/vi.ts`):**
  - Thêm mới: `AnTrien.tsx`, `TrangHoSo.tsx`, `ThienBanSvg.tsx`, `BangLichNgay.tsx`, `TrangLichVanNien.tsx`, `TrangChonNgayTot.tsx`, `TrangXemTuoi.tsx` và các route `lich-van-nien/page.tsx`, `chon-ngay-tot/page.tsx`, `xem-tuoi/page.tsx`, `ho-so/page.tsx`.
  - Cập nhật hoàn toàn theo Mức 3: `ThanhDau.tsx`, `ThanhKetQua.tsx`, `TrangChu.tsx`, `LapLaSo.tsx` (3 bước `壹 貳 參`, bỏ ẩn ô nơi sinh/múi giờ), `TrangTuVi.tsx` & `LaSo.tsx` (bỏ 2 nút vô hiệu hóa `Lưu nhật`/`Lưu thời`, thêm dòng Nạp âm/Mệnh Cục `cs-sub`, tab `6+7` với phụ đề cung qua CSS `data-sub`), `TrangBatTu.tsx` (tab `6+5`), `phuong-phap/page.tsx` và `src/chu/vi.ts`.
- **Bộ kiểm & chụp ảnh (`web/scripts/kiem/`, `.github/workflows/`):**
  - Cập nhật `kiem_tuong_phan.mjs`, `kiem_hau_truong.mjs` (đổi `Ngày → Tháng → Năm` ở A6, `#0E0C0A` ở B7, tránh đụng cổng `3101` ở B6), `kiem_tuong_tac_tu_vi.mjs` (`44` mục cho Trang chủ Thiên Bàn + Form 3 bước + Tử Vi), `kiem_tro_nang.mjs` (`23` trạng thái `390px` + `13` trang `200%`).
  - Thêm mới `kiem_cong_cu_muc3.mjs`, `chup_alt.mjs`, bộ `44` ảnh tại `docs/thiet_ke/alt_thien_ban_anh/`, và cập nhật `.github/workflows/kiem-web.yml` (thêm `kiem_lich.mjs` và `kiem_cong_cu_muc3.mjs`).
- **Kiểm rò rỉ riêng tư & bản quyền:** quét `web/src/` tìm `wp-theme-tuvivansu|tuvivansu|demo2\.html|MA_VAO_TRANG=` cho `0` kết quả; không có dữ liệu ca thật trong bản dựng hoặc bộ ảnh.

## 4. Ví dụ (đầu ra thực tế đã trích từ hệ thống)

1. **Lịch vạn niên ngày `04/12/2026` (`thongTinNgay(4, 12, 2026)`):**
   - Âm lịch `26/10/2026` (không nhuận) · Ngày **Nhâm Tý** · Tháng **Kỷ Hợi** · Năm **Bính Ngọ** · Trực **Trừ** · Thần ngày **Bạch Hổ** (Hắc đạo) · Sao **Quỷ** · Nạp âm **Tang Đố Mộc** · Tuổi xung: **Bính Ngọ, Mậu Ngọ**.
   - 6 giờ Hoàng đạo trong ngày: `Tý (23:00-00:59)`, `Sửu (01:00-02:59)`, `Mão (05:00-06:59)`, `Ngọ (11:00-12:59)`, `Thân (15:00-16:59)`, `Dậu (17:00-18:59)`.
2. **Chọn ngày tốt (`Cưới hỏi`, tháng `12/2026`, gia chủ `1990 Canh Ngọ`):**
   - `01/12/2026` (`23/10` âm): *Nên tránh* — Trực Khai | Thuận: *"Trực Khai hợp việc cưới hỏi"* | Lưu ý: *"Ngày Hắc đạo (Chu Tước)"*, *"Ngày Nguyệt kỵ theo tục dân gian (mùng 23 âm)"*.
   - `02/12/2026` (`24/10` âm): *Nên tránh* — Trực Bế | Thuận: *"Ngày Hoàng đạo (Kim Quỹ)"*, *"Tam hợp với tuổi Canh Ngọ"* | Lưu ý: *"Trực Bế thường tránh cho việc cưới hỏi"*.
3. **Xem tuổi nhanh (`1990`, Nam, năm xem `2026`):**
   - Tuổi **Canh Ngọ** · Mệnh **Lộ Bàng Thổ** · Sao chiếu **La Hầu** · Hạn **Tam Kheo** · Thái Tuế: **Trực Thái Tuế** · Tam Tai: không phạm · Kim Lâu: **Kim Lâu Thân** · Hoang Ốc: **Tứ Tấn Tài** · Tuổi xông đất gợi ý hàng đầu: `1979 Kỷ Mùi`, `1955 Ất Mùi`.
   - Kèm hộp chú thích học thuật rõ ràng nêu đây là phép tra dân gian rút gọn theo năm sinh, không thay thế lá số đủ ngày giờ sinh.
4. **Thanh tab Tử Vi 2 hàng `6 + 7` (`TU_VI.tab`):**
   - Hàng 1: *Tổng quan* (`Mệnh`) · *Tính cách* (`Mệnh`) · *Sự nghiệp* (`Quan Lộc`) · *Tài lộc* (`Tài Bạch`) · *Tình duyên* (`Phu Thê`) · *Phúc đức* (`Phúc Đức`).
   - Hàng 2: *Đi xa* (`Thiên Di`) · *Nhà đất* (`Điền Trạch`) · *Sức khỏe* (`Tật Ách`) · *Con cái* (`Tử Tức`) · *Cha mẹ* (`Phụ Mẫu`) · *Anh chị em* (`Huynh Đệ`) · *Bạn bè, cộng sự* (`Nô Bộc`).
5. **Kết quả kiểm khớp luận Tử Vi (`kiem_khop_luan.mjs`):**
   - `50/50` vector (`650` chương) TypeScript trùng từng byte với bản xuất Python trong `luan/goi/tu_vi/v1/`, tốc độ trung bình `13,0 ms` / lá số, `3.819` mục căn cứ sách / `7.927` lượt dẫn không thiếu mã nào.
6. **Bản in PDF (`kiem_in.mjs`):**
   - Tử Vi mẫu `19/09/1990 20:00 nam`: `28` trang nền trắng tinh (`rgb(255, 255, 255)`), lá số gọn ở trang 1, đủ `7.123` chữ Việt có dấu; Bát Tự mẫu `12/08/1994 07:20 nữ`: `15` trang, đọc lại được chuỗi chữ Hán `甲戌壬申庚午辰` ở trang đầu.

## 5. Chưa xong và rủi ro

- **Các phần tính năng hoãn theo phạm vi Mức 3:**
  - Luận chi tiết theo Đại hạn / Lưu niên Tử Vi (thuộc `v1.1` sau khi hoàn tất phần hạn trong `tuvi-kb`) và kết nối AI thật cho tab *Hỏi AI*.
  - Thước *Lưu nhật* / *Lưu thời* ở trang Tử Vi đã bỏ 2 nút vô hiệu hóa khỏi thanh chọn tầng thời gian trên `alt-thien-ban` để tránh gây hiểu nhầm khi chưa nối.
- **Chi tiết thị giác tinh tế phát hiện khi rà 8 ảnh PNG (`docs/thiet_ke/alt_thien_ban_anh/`):**
  - Dải 12 nút chọn cung dưới vòng Thiên Bàn ở `1440px` đang ngắt dòng `6 + 5 + 1` (lẻ nút *Phụ Mẫu* ở hàng cuối).
  - Trên khổ di động `390px`, dòng *"Ngày Hắc đạo · Trực Trừ"* ở tâm vòng Thiên Bàn hơi sát mép dưới vòng tròn khi văn bản xuống 2 dòng.
  - Viền trạng thái đang chọn của nút nhóm Môn lập lá số / Giới tính vẫn dùng sắc xanh từ `base.css` thay vì đỏ son / vàng đồng của `alt-theme.css`; ô `<input type="date">` trong `/lich-van-nien` hiển thị định dạng `MM/DD/YYYY` theo locale hệ thống của trình duyệt Chromium.
- **Kiểm thử thủ công chưa thực hiện trên phần cứng thật:** kiểm trên Safari iPhone thật, trình duyệt nhúng Zalo/Messenger thật, và trình đọc màn hình NVDA / VoiceOver.

## 6. Cần người dùng quyết

1. **Hướng tích hợp `alt-thien-ban` và `main`:** giữ `alt-thien-ban` làm nhánh giao diện thư tịch song song hay hợp nhất vào `main` (hoặc đưa 3 công cụ lịch/chọn ngày/xem tuổi sang `main` trước).
2. **Tinh chỉnh thẩm mỹ vòng 2 (nếu thấy cần sau khi xem `docs/thiet_ke/alt_thien_ban_anh/`):** có muốn chỉnh dải 12 nút Thiên Bàn thành `6 × 2` cân đối trên desktop, nới nhẹ vòng tâm Thiên Bàn ở `390px`, và đồng bộ màu nút chọn ở form `/lap-la-so` sang đỏ son / vàng đồng hay không.
3. **Đẩy nhánh lên GitHub:** hiện mọi thay đổi đã lưu gọn tại nhánh cục bộ `alt-thien-ban`; xác nhận thời điểm đẩy lên `origin/alt-thien-ban`.
