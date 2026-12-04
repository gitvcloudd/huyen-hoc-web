# Yêu cầu phương án giao diện thay thế: `alt-thien-ban` (Mức 3)

> **Ngày chốt:** 04/12/2026 · **Nhánh Git:** `alt-thien-ban` (trên kho riêng tư `huyen-hoc-web`, tách từ `main`).
> **Vị thế:** Phương án giao diện song song (alternative) theo phong cách **thư tịch Á Đông cổ điển**, giữ nguyên nhánh `main` cho hướng tối giản hiện đại (PA4 / Ouranic). Dùng chung toàn bộ dữ liệu `luan/goi/tu_vi/v1/`, bộ tính Bát Tự `engine/bat_tu/` và kiểm khớp tự động.

## 1. Mục tiêu và ranh giới bản quyền

- Xây dựng giao diện **Vấn Thiên Các** chỉn chu theo tinh thần giấy dó – mực than – đỏ son – vàng đồng (chế độ Sáng) và mực huyền – vàng kim (chế độ Tối), bố cục trang chủ kiểu **Thiên Bàn** và bộ tiện ích **Mức 3** do người dùng chốt ngày 04/12/2026.
- **Bắt buộc viết lại 100% mã Next.js / React / CSS / SVG gốc** (bất biến tại `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` mục 6):
  - Tuyệt đối **không** sao chép mã HTML/CSS WordPress (`wp-theme-tuvivansu`), ảnh bìa hotlink, câu chữ, logo hay mã quảng cáo từ `tuvivansu.com` hoặc `Van thien cac demo2.html`.
  - `Van thien cac demo2.html` đã được thêm vào `.gitignore`, không đưa lên bất kỳ nhánh Git nào.
- **Giữ nguyên các bất biến kỹ thuật:**
  - Không gọi Google Fonts hay dịch vụ ngoài lúc chạy (giữ CSP `font-src 'self'` và quy tắc `03` mục 2 & 8).
  - Thông tin sinh nằm ở phần `#` của URL, không gửi tên/nơi sinh/ngày sinh lên máy chủ tĩnh hay nhật ký.
  - Không sửa `engine/`, `goi_bat_tu/`; không dùng 3 ca người thật trong bản dựng, ảnh hay CI.
  - Toàn bộ chữ người đọc tuân thủ `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`, gom về `web/src/chu/`.

## 2. Phạm vi công cụ (Mức 3 đã chốt)

### 2.1 Các tuyến đường trên `alt-thien-ban`

| Nhóm | Tuyến đường | Nguồn tính toán | Ghi chú |
|---|---|---|---|
| **Trang chủ** | `/` | `@nhatnguyet/am-lich` + `@nhatnguyet/ziwei` | Thiên Bàn 12 cung Tử Vi, danh mục Mức 3, Lịch hôm nay & 12 canh giờ, lá số mẫu 4×4 tương tác. |
| **Lập lá số** | `/lap-la-so` | `@nhatnguyet/ziwei`, `mui-gio.ts`, `kiem-ngay.ts` | Form 3 bước đánh số chữ Hán `壹 貳 參`, hỗ trợ cả Tử Vi và Bát Tự. |
| **Tử Vi** | `/ho-so/[ma]/tu-vi` | `@nhatnguyet/ziwei` + `web/src/lib/luan/tu-vi/` (`WP7`) | Giữ nguyên bài nền 13 chương Nam phái + tải lười `can_cu/<cung>.json`, in PDF (≤ 40 trang), PNG. |
| **Bát Tự** | `/ho-so/[ma]/bat-tu` | `POST /api/bat-tu` (Python R12.2) + `GET /api/bat-tu/bai` | Giữ nguyên bàn tứ trụ, đường nối hợp xung, ngũ hành, thước vận 3 tầng, in PDF, PNG. |
| **Lịch vạn niên** | `/lich-van-nien` | `@nhatnguyet/am-lich` + `web/src/lib/lich/` | **1 trang gộp 3 chế độ:** Lịch ngày & 12 canh giờ, Lịch tháng, Đổi ngày âm–dương. |
| **Chọn ngày tốt** | `/chon-ngay-tot` | `@nhatnguyet/am-lich` + `web/src/lib/lich/` | **1 bộ lọc chung** theo việc (*Cưới hỏi, Khai trương, Động thổ, Nhập trạch, Xuất hành, Ký hợp đồng*), tháng/năm và năm sinh gia chủ. |
| **Xem tuổi nhanh** | `/xem-tuoi` | `@nhatnguyet/am-lich` + `web/src/lib/lich/` | **1 trang gộp:** Mệnh nạp âm (Lục thập hoa giáp), Sao hạn năm (Cửu diệu, 8 hạn, Thái Tuế), Tuổi làm nhà (Kim lâu, Hoang ốc, Tam tai), Tuổi xông đất. |
| **Hồ sơ** | `/ho-so` | `web/src/lib/ho-so.ts` (`localStorage`, tối đa 500) | Quản lý hồ sơ đã lưu, xóa/hoàn tác, xuất/nhập tệp, mở nhanh cả Tử Vi & Bát Tự cho cùng 1 người. |
| **Phương pháp** | `/phuong-phap` | Tĩnh + `phien-ban.ts` | Nguồn sách Tử Vi Nam phái, Bát Tự R12.2, nguồn lịch NASA/IMCCE, quy ước tra ngày/tuổi dân gian, phiên bản bản dựng. |
| **Hậu trường** | `/vao`, `/api/*`, `robots.ts`, `not-found`, `error` | Giữ nguyên từ `main` | Bảo toàn lớp `MA_VAO_TRANG` và đầu HTTP bảo vệ. |

### 2.2 Những thứ cố tình KHÔNG đưa vào (để giữ gọn & đúng chất học thuật)

- **Bỏ 20 mục SEO / lạc hệ / giải trí:** Tỉnh thành sau sáp nhập; Sim phong thủy, Biển số xe, Số tài khoản, Số nhà, Bói họ tên; Cung hoàng đạo, Bản đồ sao, Human Design, Thần số học, Ma trận định mệnh, Bói bài Tây, Tarot, Lenormand; Xin xăm, Giải mộng, Điềm báo theo giờ, Bói nốt ruồi, Văn khấn, Dâng hương online.
- **Không tách lẻ 6 trang xem ngày SEO:** gộp thành bộ lọc việc trong `/chon-ngay-tot`.
- **Chưa làm ở đợt này:** Tử vi theo con giáp/hằng ngày (vận hạn thật làm theo lá số cá nhân ở v1.1), Cân xương, Quẻ bản mệnh, Màu/xe hợp mệnh theo nạp âm (tránh mâu thuẫn với Dụng thần Bát Tự), Huyền không phi tinh, Đặt tên cho con, Bát trạch, Thước Lỗ Ban, Kinh Dịch, Thư phòng bài viết (mở sau khi chốt biên tập từ `tuvi-kb`).

## 3. Hệ thống thiết kế (viết mới, 3 tầng biến CSS)

- **Chế độ màu:**
  - **Sáng (mặc định — giấy dó ấm):** nền chính `#f3ede2`, nền xen kẽ `#ebe3d4`, nền thẻ `#fbf8f2`, chữ chính mực than `#231e1a`, chữ phụ nâu xám `#5a5047`, nhấn chính **đỏ son trầm** `#9a2a1e`, nhấn phụ **vàng đồng** `#9e7528`, chỉ báo giờ tốt **xanh ngọc trầm** `#1c5e40`, viền mảnh `#d9cebc` (khung lớn dùng **viền đôi lồng trong** gợi trang sách cổ), vân giấy mịn tạo bằng CSS/SVG nhẹ không cần ảnh ngoài.
  - **Tối (mực huyền):** nền chính `#0e0c0a`, nền xen kẽ `#15120e`, nền thẻ `#1b1712`, chữ chính ngà ấm `#f2e8d4`, chữ phụ `#c2b49b`, nhấn **vàng kim** `#d9b366`, nhấn son dịu `#cf5c4c`, xanh ngọc `#7cc49b`, viền `rgba(217, 179, 102, 0.24)`.
  - **Tương thích theme `Ấm` (nếu giữ 3 nút):** có thể giữ tùy chọn `Sáng (giấy trắng) / Ấm (giấy dó — mặc định) / Tối (mực huyền)` để không vỡ bộ kiểm 3 theme (`kiem_tuong_phan.mjs`, `kiem_in.mjs`), đồng thời vẫn đạt tương phản chữ `≥ 4,5:1` và nét `≥ 3:1` trên cả 3 chế độ.
- **Kiểu chữ tự chứa (`web/src/styles/fonts.css`):**
  - **Tiêu đề có chân:** `@fontsource/tinos` (400, 400 italic, 700 — hỗ trợ tiếng Việt đầy đủ); dùng nhịp *chữ đứng mực đậm + cụm nhấn nghiêng đỏ son* nhất quán ở `H1`, `H2`.
  - **Thân bài & UI:** `@fontsource/inter` (400, 500, 600, 700) hoặc `@fontsource/be-vietnam-pro` sẵn có (ưu tiên chọn bộ hiển thị dấu tiếng Việt sắc nét nhất).
  - **Số liệu / Can Chi thẳng hàng:** `@fontsource/ibm-plex-mono` (sẵn có) kết hợp `font-variant-numeric: tabular-nums lining-nums`.
  - **Chữ Hán (`"VTC Han"`):** mở rộng tập con trong `web/scripts/phong_han.mjs` (~60–70 chữ cần dùng: Can Chi, 問 Thiên Các, 壹 貳 參, 12 cung, biểu tượng nhóm công cụ) để giữ tệp `.woff2` nhẹ (~10–15 KB).
- **Biểu tượng thương hiệu:** Dấu triện đỏ son chữ `問` (tham khảo phương án `b` đã có trong `web/scripts/bieu_tuong.mjs`).
- **Thanh đầu (Header):**
  - Tầng tiện ích mỏng phía trên (`~38 px`, ẩn gọn bớt trên điện thoại): ngày dương, ngày âm, Can Chi ngày, trạng thái Hoàng đạo / Hắc đạo (tính thật theo giờ máy người dùng), 1–2 lối tắt (`Đổi ngày âm dương`, `Lá số mẫu`).
  - Thanh chính 1 hàng (`~68 px`): Ấn triện `問` + **Vấn Thiên Các** | Menu gọn **6 mục**: `Tử Vi` · `Bát Tự` · `Lịch vạn niên` · `Chọn ngày tốt` · `Xem tuổi` · `Hồ sơ` *(+ `Phương pháp` ở chân trang hoặc trong menu gọn)* | Đổi chế độ màu + nút `Lập lá số`. Không đăng nhập giả, không thanh quảng cáo, không mega-menu 51 link.

## 4. Chi tiết từng trang

1. **Trang chủ (`/`):**
   - **Hero 2 cột (`1440×900` vừa gọn màn đầu):** Trái gồm nhãn dẫn viết hoa có gạch đồng, `H1` (*Vấn Thiên Các* + dòng phụ nghiêng đỏ son), mô tả ngắn gọn trung thực, 2 nút CTA (*Lập lá số* phong cách thẻ bài tinh tế + *Xem lịch hôm nay* viền mảnh) và 3 chỉ số thật (*12 cung Tử Vi · 13 chương luận nền · 6 giờ hoàng đạo hôm nay*). Phải là **Vòng Thiên Bàn SVG vẽ mới** xoay chậm (tôn trọng `prefers-reduced-motion`): vòng ngoài gắn **12 cung Tử Vi** (*Mệnh, Phụ Mẫu, Phúc Đức...*), vòng trong ghi Can Chi, **tâm hiển thị lịch âm hôm nay**; rê chuột hoặc bấm bằng bàn phím vào cung nào thì tâm đổi sang ý nghĩa ngắn của cung đó và dẫn tới `/lap-la-so` hoặc lá số mẫu.
   - **Khối 1 — Danh mục công cụ:** Lưới thẻ bo mềm viền đôi gồm đúng các công cụ Mức 3 đang hoạt động (Tử Vi, Bát Tự, Lịch vạn niên, Chọn ngày tốt, Xem tuổi nhanh, Hồ sơ của tôi) — **0 liên kết rỗng**.
   - **Khối 2 — Lịch hôm nay & 12 canh giờ:** 1 khung viền đôi gồm số ngày âm lớn bên trái, lưới 3×2 thông số (*Can Chi ngày, Trực, Tiết khí, Sao Nhị thập bát tú, Nạp âm, Tuổi xung*) bên phải, cung Mặt Trời SVG đánh dấu giờ hiện tại, và hàng ngang 12 thẻ canh giờ (trên mobile xếp `6×2`; giờ Hoàng đạo có nhãn đồng, giờ hiện tại tô nền đỏ son).
   - **Khối 3 — Minh họa lá số Tử Vi 4×4:** Dùng lá số giả chuẩn (`19/09/1990 20:00`, nam). Trái giải thích ngắn *Tam phương tứ chính* + tóm tắt cung đang chọn; phải là lưới 4×4 tương tác bấm đổi cung và vẽ tia Tam hợp (nét liền son) – Xung chiếu (nét đứt).
   - **Chân trang:** Gọn, chỉ liệt kê đúng các trang có thật + lưu ý riêng tư (*lưu trên trình duyệt, không gửi dữ liệu sinh lên máy chủ*) + lối vào `/phuong-phap`.
2. **Trang lập lá số (`/lap-la-so`):**
   - Khung 1 thẻ lớn viền đôi chia 3 bước: `壹 Người xem` (chọn môn Tử Vi / Bát Tự, tên gọi tùy chọn, giới tính Nam/Nữ, nút điền nhanh từ hồ sơ đã lưu), `貳 Ngày giờ sinh` (thứ tự **Ngày → Tháng → Năm**, Dương/Âm + tháng nhuận, **lưới 6×2 chọn 12 canh giờ** kèm ô nhập giờ:phút chính xác, tùy chọn "Chưa rõ giờ sinh" và khối thu gọn múi giờ 1947–1975 / nước ngoài), `參 Năm xem & mở lá số` (năm xem hạn mặc định theo ngày hiện tại, nút CTA chính và lối "Xem lá số mẫu").
3. **Trang kết quả Tử Vi & Bát Tự (`/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`):**
   - Giữ bố cục đọc 2 cột thoáng (~38/62 cho Tử Vi ở `1440×900` để đủ 12 cung gọn trong màn), **thanh tab chương 2 hàng cân đối** (`6+7` Tử Vi, `6+5` Bát Tự) bỏ khung hộp xám, giữ trọn nút đổi môn, mở rộng `⤢`, tải PNG, in PDF (giữ quy tắc `moHet` ở `phan-tich.tsx` để PDF Tử Vi ≤ 40 trang), tab Đọc bài / Căn cứ sách và 3 tab điện thoại (`Lá số / Luận giải / Hỏi AI`).
   - Dọn các cụm chữ cứng trong `web/src/chu/vi.ts` (như đã ghi ở `BAN_GIAO.md` mục 9.1 Phần 4).
4. **Ba công cụ mới Mức 3 (`web/src/lib/lich/`):**
   - `lich.ts`: tính ngày âm–dương, Can Chi năm/tháng/ngày/giờ, 24 tiết khí, 28 sao, 12 giờ hoàng đạo (gọi `@nhatnguyet/am-lich`), bổ sung bảng tra chuẩn 12 Trực (Kiến Trừ thập nhị khách), 60 Nạp âm (Lục thập hoa giáp), Lục xung / Tam hợp, ngày Hoàng đạo – Hắc đạo (Thanh Long, Minh Đường, Kim Quỹ, Thiên Đức, Ngọc Đường, Tư Mệnh), ngày kỵ phổ thông (Tam nương, Nguyệt kỵ).
   - `chon-ngay.ts`: lọc ngày trong tháng/khoảng ngày theo 6 loại việc + tuổi gia chủ; mỗi ngày đều hiện **lý do minh bạch** (Trực gì, Hoàng đạo hay Hắc đạo, có xung tuổi không, giờ tốt nào) thay vì chấm điểm mơ hồ.
   - `xem-tuoi.ts`: tính Mệnh nạp âm, Cửu diệu chiếu mệnh (nam/nữ theo tuổi mụ), 8 niên hạn, Thái Tuế, Kim lâu, Hoang ốc, Tam tai, và gợi ý tuổi xông đất theo Can Chi/Ngũ hành. **Hiển thị rõ hộp chú thích học thuật** rằng đây là phép tra dân gian theo năm sinh, mang tính tham khảo nhanh và không thay thế lá số đủ ngày giờ sinh.

## 5. Lộ trình thực hiện đề xuất (5 giai đoạn)

- **Giai đoạn 1 — Nền thiết kế & thư viện lịch:** cài `@fontsource/tinos` (và kiểm tra `inter`/`be-vietnam-pro`), mở rộng `phong_han.mjs`, dựng hệ biến CSS giấy dó/son/đồng + tối mực huyền, viết `web/src/lib/lich/` kèm kiểm đơn vị Node (`web/scripts/lich/kiem_lich.mjs`).
- **Giai đoạn 2 — Khung trang & Trang chủ Thiên Bàn:** Header 2 tầng gọn, Footer, ấn triện `問`, Trang chủ `/` đủ 4 khối (Hero Thiên Bàn, Danh mục Mức 3, Lịch 12 canh giờ, Lá số mẫu 4×4).
- **Giai đoạn 3 — Công cụ Mức 3 & Hồ sơ:** dựng `/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`.
- **Giai đoạn 4 — Form 3 bước & đồng bộ trang kết quả:** dựng lại `/lap-la-so`, áp diện mạo mới + tab 2 hàng cho `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/phuong-phap`, rà chữ `web/src/chu/vi.ts` và CSS in PDF.
- **Giai đoạn 5 — Kiểm thử & báo cáo:** chạy `tsc`, `eslint`, `npm run build`, `kiem_lich.mjs`, `kiem_khop.mjs`, `kiem_khop_luan.mjs`, toàn bộ Playwright (Chromium & WebKit, cập nhật assert khớp giao diện mới + thêm test cho 3 tuyến mới), `kiem_tuong_phan.mjs`, `kiem_in.mjs`, chụp ảnh đối chiếu `1440` & `390` (Sáng/Tối) với lá số giả, viết `docs/thiet_ke/ALT_THIEN_BAN_BAO_CAO.md`.
