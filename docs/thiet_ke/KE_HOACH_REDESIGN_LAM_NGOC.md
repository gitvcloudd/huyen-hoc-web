# KẾ HOẠCH TỔNG THỂ RE-DESIGN VẤN THIÊN CÁC · LAM NGỌC YÊN VŨ & HUYỀN DẠ TINH HÀ

> **Phiên bản:** `v1.0` (07/12/2026) · **Trạng thái:** Sẵn sàng thi công có kiểm soát đa tác tử (Multi-AI)
> **Điều phối & Giám sát kỹ thuật:** Antigravity (Phiên điều phối gốc `d6299ace-7dd8-47ef-b296-187e5fe61092`)
> **Phạm vi:** Toàn bộ 17 tuyến đường (`routes`), 36 component giao diện, 8 tệp CSS, hệ thống biểu tượng/phông chữ tự chứa, bản in A4 PDF, xuất ảnh PNG, tệp HTML độc lập ngoại tuyến và 12 cổng kiểm thử tự động của **Vấn Thiên Các**.

---

## 1. Định Hướng Thẩm Mỹ Đã Chốt & Nguồn Tài Sản Chuẩn

Đợt Re-design này đưa **Vấn Thiên Các** thoát dứt điểm khỏi hình thái thị giác của cả `ouranic` (đã đóng băng tại nhánh `origin-archived`) lẫn `tuvivansu` (ấn thoi đỏ xoay `45°`, thanh đầu 2 tầng kèm dải lịch âm tách rời, bánh xe 12 bong bóng trắng, hộp công cụ kiểu siêu thị, nút viên thuốc đỏ gắn tua rua, chữ nghiêng đỏ cuối tiêu đề và nền giấy ngà/vàng be `#F3EDE2` / `#EAE4DA`).

### 1.1 Hai chế độ hiển thị đã được người dùng duyệt trực quan

1. **Giao diện Sáng (Mặc định) — Lam Ngọc Yên Vũ (`国风蓝绿水墨`):**
   - **Tinh thần:** Tranh lụa thủy mặc khoáng sắc Đông Á — bố cục thoáng đạt gồm tùng cổ thụ bên trái, lầu các mái cong ẩn giữa vách núi sương mù bên phải, khoảng không sương lam ngọc rộng mở ở trung tâm.
   - **Chất liệu (`0%` giấy ngà / vàng be):** Nền sương băng ngọc `#E4EFF4` (`B > G > R` tuyệt đối), khay sương thứ cấp `#D7E8F0`, mặt thẻ băng ngọc `#F5FAFC`, mực chữ `#0E2433` / `#284354`, sắc chủ đạo **Lam Khổng Tước (`#0F3145` → `#1F647D`)**, điểm xuyết ánh nắng **Hổ Phách / Nê Kim (`#C08E40` / `#6E4A10`)** và duy nhất sắc **Ấn Chu Sa (`#A62B20`)** dành riêng cho con dấu `問天`, cung Mệnh, trụ Nhật chủ và cảnh báo lỗi.
2. **Giao diện Tối — Huyền Dạ Tinh Hà (`玄夜星河`):**
   - **Tinh thần:** Đêm tĩnh trên lầu sơn các — giữ nguyên cực sáng–tối tự nhiên của cảnh đêm (**cành tùng và vách núi là bóng mực trầm `#070D15` in trên nền sương trăng mờ `#1A2E40`**, tuyệt đối **không** dùng phép đảo âm bản làm lá tùng phát sáng xanh lạnh như phim X-quang).
   - **Chất liệu:** Nền đêm trầm tĩnh `#0D141C`, mặt thẻ đá đêm `#131D28`, chữ ngọc trăng `#EAECEF` / `#BCC6D0`, thắp điểm nhấn ấm áp bằng **Ánh Sao / Đèn Lầu Vàng Kim (`#D8B46A` / `#EAD096`)**.

### 1.2 Tệp ảnh mẫu & Tranh nền gốc đã duyệt (Mọi AI bắt buộc đối chiếu trước khi code)

Toàn bộ tài sản chuẩn đã kết xuất sẵn tại thư mục phiên điều phối (sẽ được chép vào kho trong **Gói R0**):
- **Ảnh chụp chuẩn toàn trang Sáng (`1440px`):** `C:/Users/admin/.gemini/antigravity/brain/d6299ace-7dd8-47ef-b296-187e5fe61092/preview_a_ket_hop_sang_full.png`
- **Ảnh chụp chuẩn toàn trang Tối v2 (`1440px`):** `C:/Users/admin/.gemini/antigravity/brain/d6299ace-7dd8-47ef-b296-187e5fe61092/preview_a_ket_hop_toi_v2_full.png`
- **Tranh nền Hero Sáng (gốc chưa nén WebP):** `C:/Users/admin/.gemini/antigravity/brain/d6299ace-7dd8-47ef-b296-187e5fe61092/bg_lam_ngoc_sang.jpg`
- **Tranh nền Hero Tối v2 (gốc chưa nén WebP):** `C:/Users/admin/.gemini/antigravity/brain/d6299ace-7dd8-47ef-b296-187e5fe61092/bg_lam_ngoc_toi_v2.jpg`

---

## 2. Giao Thức Phối Hợp Đa AI & Ghi Nhật Ký Tiến Trình (Bắt Buộc Tuân Thủ)

Tài liệu này được thiết kế để **nhiều phiên/tác tử AI khác nhau** có thể cùng tham gia thi công mà không giẫm chân lên tệp của nhau, không phá vỡ kiểm thử tự động, và để phiên Điều phối có thể kiểm toán, nắn chỉnh từng bước.

### 2.1 Quy tắc bàn giao & Khóa tệp cho AI tham gia

1. **Đọc bắt buộc đầu phiên:** Mọi AI trước khi sửa bất kỳ tệp nào phải đọc:
   - `AGENTS.md` → `docs/BAN_GIAO.md` → `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` → `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md` → **Tệp kế hoạch này (`docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md`)**.
   - Đọc trực tiếp 2 ảnh mẫu ở Mục 1.2 để nắm chính xác tỷ lệ, độ thoáng và sắc độ đã được người dùng duyệt.
2. **Cơ chế nhận việc chống xung đột (Packet Claiming):**
   - Công việc được chia thành **9 gói độc lập (`R0` → `R8`)** có danh sách tệp sở hữu riêng (xem Bảng 2.3).
   - Trước khi bắt đầu một gói `Rn`, AI thực thi **phải cập nhật ngay cột `Trạng thái` và `AI đảm nhận`** trong Bảng 2.3 sang `ĐANG LÀM (<Nhãn AI / ID phiên> · <HH:mm DD/MM>)`.
   - **Không bao giờ** sửa tệp thuộc gói đang có nhãn `ĐANG LÀM` của một AI khác.
   - Thứ tự phụ thuộc cứng:
     - `R0` (Khóa Git Vòng 7 & mở nhánh) → bắt buộc chạy **đầu tiên**.
     - `R1` (Hệ biến màu & nền tảng CSS) → chạy ngay sau `R0`.
     - `R2` (Thanh đầu 1 tầng, Ấn đứng, Khai Môn, `/vao`, Icon/Font) và `R3` (Dựng ảnh Preview 2 trang `/tu-vi` & `/bat-tu`) → chạy ngay sau `R1`.
     - **`R4` (Trang chủ), `R5` (Tử Vi), `R6` (Bát Tự), `R7` (5 Tiện ích + Ngóc ngách + In/Xuất)** → có thể chia cho **nhiều AI chạy song song** sau khi `R1 + R2` hoàn tất (lưu ý: để `R4` và `R7` không đụng nhau trên `alt.css`, `R4` tách riêng CSS Trang chủ mới ra tệp `web/src/styles/alt-trang-chu.css` và nạp trong `layout.tsx` + `global-error.tsx`!).
     - `R8` (Đồng bộ kiểm thử 12 cổng, xuất HTML độc lập & bàn giao) → chạy **cuối cùng** khi `R4–R7` đều đạt `XONG`.
3. **Bất biến dự án không bao giờ được vi phạm (`02_QUY_TAC_VAN_HANH.md` §6):**
   - Không ghi khóa API hay `MA_VAO_TRANG` vào bất kỳ tệp nào.
   - Tuyệt đối không đưa dữ liệu người thật (`goi_bat_tu/3_ca_mau_R12.0/`) vào mã, ảnh chụp hay kịch bản kiểm (chỉ dùng hồ sơ giả chuẩn: Tử Vi `19/09/1990 20:00 nam`, Bát Tự `12/08/1994 07:20 nu`).
   - Không sửa `engine/` và `goi_bat_tu/` trong kho này; không commit `Van thien cac demo2.html` lên Git.
   - Mọi biến màu nằm trong danh sách kiểm tĩnh của `kiem_tuong_phan.mjs` tại `alt-theme.css` và `ngu-hanh.css` **bắt buộc viết ở dạng mã hex 6 ký tự `#RRGGBB` thuần** (không dùng `rgb()`, `rgba()`, `color-mix()`, `oklch()` hay mã tắt 3 ký tự `#FFF` vì trình phân tích tĩnh sẽ báo lỗi).
   - Trên Windows PowerShell 5.1: dùng `npm.cmd`, `npx.cmd`; nối lệnh bằng `; if ($LASTEXITCODE -eq 0)` (cấm dùng `&&`).
4. **Nghĩa vụ ghi Nhật ký sau mỗi gói việc:**
   - Ngay khi hoàn thành 1 gói `Rn`, AI thực thi **bắt buộc**:
     1. Chạy lệnh kiểm cục bộ được chỉ định riêng cho gói đó (`npx.cmd tsc --noEmit`, `npx.cmd eslint`, `node scripts/kiem/kiem_tuong_phan.mjs`, `lint_chu.py`).
     2. Cập nhật dòng tương ứng ở Bảng 2.3 sang `CHỜ RÀ SOÁT` (hoặc `XONG` nếu tự qua đủ cổng kiểm).
     3. Ghi nối một biên bản đầy đủ vào **Mục 7 (Sổ Nhật Ký Thực Thi Đa AI)** ở cuối tệp này theo đúng mẫu 6 trường đã quy định để AI Điều phối và người dùng theo dõi, nghiệm thu hoặc yêu cầu tinh chỉnh.

### 2.2 Sơ đồ luồng phụ thuộc & phân luồng song song

```mermaid
flowchart LR
  R0["R0: Khóa mốc Git Vòng 7 & Nhánh redesign-lam-ngoc"] --> R1["R1: Hệ biến màu 174/174 WCAG AA & alt-base.css"]
  R1 --> R2["R2: Ấn đứng, Header 1 tầng, Khai Môn, /vao, Icon & Font"]
  R1 --> R3["R3: Preview trực quan /tu-vi & /bat-tu (Sáng/Tối)"]
  R2 --> R4["R4: Trang chủ Lam Ngọc & Thiên Viên Địa Phương"]
  R2 --> R5["R5: Trang Tử Vi /tu-vi (4 tầng + Zoom + Popover)"]
  R2 --> R6["R6: Trang Bát Tự /bat-tu (4 trụ + 5 hành + AI)"]
  R2 --> R7["R7: 5 Trang tiện ích + 404/Lỗi + Ngăn nổi + In/PNG"]
  R3 -.->|"Đối chiếu mắt"| R5
  R3 -.->|"Đối chiếu mắt"| R6
  R4 --> R8["R8: 12 Cổng kiểm tự động, Standalone HTML & Bàn giao"]
  R5 --> R8
  R6 --> R8
  R7 --> R8
```

### 2.3 Bảng điều phối trạng thái 9 gói việc (`Cập nhật trực tiếp tại đây`)

| Mã | Tên gói việc | Phụ thuộc | Ranh giới tệp độc quyền | Trạng thái | AI đảm nhận & Giờ (+07:00) | Commit |
|---|---|---|---|---|---|---|
| **R0** | Khóa mốc Git Vòng 7 & chuẩn bị tài sản tranh WebP | Không | Git branch + `web/public/tranh/nen-lam-ngoc-{sang,toi}.webp` + `docs/thiet_ke/anh_mau_lam_ngoc/` | `XONG` | Codex · 18:07 07/12 (+07:00) *(Antigravity đã duyệt)* | `e1a93ea` |
| **R1** | Hệ biến Thiết kế Lam Ngọc / Huyền Dạ & Chuẩn nút/form gốc | `R0` | `alt-theme.css`, `ngu-hanh.css`, `alt-base.css`, `alt.css` (L1–101) | `XONG` | Codex · 18:12 07/12 (+07:00) *(Antigravity đã duyệt)* | `b4d28f8` |
| **R2** | Ấn đứng `問天`, Thanh đầu 1 tầng, Khai Môn, `/vao`, Font & Icon | `R1` | `AnTrien.tsx`, `ThanhDau.tsx`, `ThemeMenu.tsx`, `KhaiMon.tsx`, `NhapMa.tsx`, `vao/page.tsx`, `theme.ts`, `layout.tsx`, `manifest.ts`, `phong_han.mjs`, `bieu_tuong.mjs`, `alt.css` (L102–227, L1933–2057) | `XONG` | Codex · 19:06 07/12 (+07:00) *(Antigravity đã duyệt)* | `2b65552` |
| **R3** | Dựng Preview kiểm mắt 2 màn chuyên môn (`/tu-vi` & `/bat-tu`) | `R1` | Thư mục `scratch/` hoặc `docs/thiet_ke/anh_mau_lam_ngoc/preview_{tuvi,battu}_{sang,toi}.png` | `XONG` | Codex · 19:58 07/12 (+07:00) *(Antigravity đã duyệt)* | `2b43a29` |
| **R4** | Trang chủ Lam Ngọc, Thiên Viên Địa Phương, 24 Tiết khí & Song Quyển | `R2` | `TrangChu.tsx`, `ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css` (tạo mới, gỡ CSS cũ L228–613 khỏi `alt.css`) | `XONG` | Codex · 21:31 07/12 (+07:00) *(Antigravity đã duyệt)* | `b34b174` |
| **R5** | Đồng bộ trọn luồng Trang Tử Vi `/tu-vi` & mọi lớp nổi | `R2`, `R3` | `src/components/tuvi/*`, `alt-tu-vi.css` | `XONG` | Codex · 22:39 07/12 (+07:00) *(Antigravity đã duyệt)* | `e7ef4e9` |
| **R6** | Đồng bộ trọn luồng Trang Bát Tự `/bat-tu` & 4 trạng thái dữ liệu | `R2`, `R3` | `src/components/bat-tu/*`, `bat-tu.css` | `XONG` | Codex · 22:39 07/12 (+07:00) *(Antigravity đã duyệt)* | `5669c11` |
| **R7** | 5 Trang tiện ích, Trang lỗi/404/Sắp có, Ngăn công cụ nổi, WebView, In A4 & PNG | `R2` | `src/components/lich/*`, `TrangHoSo.tsx`, `phuong-phap/page.tsx`, `SapCo.tsx`, `DauTrang.tsx`, `FormMonRieng.tsx`, `DaiTuDienHoSo.tsx`, `ThanhCongCuNoi.tsx`, `ChiaSe.tsx`, `DaLap.tsx`, `HoiAI.tsx`, `GhiChuUngDung.tsx`, `KetQua.tsx`, `lap-la-so/page.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx`, `in.css`, `in.ts`, `alt.css` (L614–1932) | `XONG` | Codex · 22:55 07/12 (+07:00) *(Antigravity đã duyệt)* | `ac53042` |
| **R8** | Đồng bộ bộ kiểm Playwright, chạy 12 cổng, xuất HTML độc lập & tài liệu | `R4–R7` | `web/scripts/kiem/*`, `web/scripts/xuat_standalone_alt.mjs`, `alt_thien_ban_standalone.html`, `PLAN.md`, `BAN_GIAO.md`, `03`, `07` | `CẦN CHỈNH` | Codex · 23:29 07/12 (+07:00) *(Người dùng kiểm mắt chưa đạt cách đổ màu & chiều sâu — chuyển sang nghiên cứu độc lập R9/R10 rồi thi công R11)* | `5be756a` |
| **R9** | **Nghiên cứu độc lập (Antigravity):** Cách đổ màu, chiều sâu bề mặt, tiểu tiết & bộ ảnh phương án toàn trang *(chưa sửa mã `web/`)* | `R8` | `docs/thiet_ke/nghien_cuu_r9_antigravity.md` + `docs/thiet_ke/anh_mau_lam_ngoc/r9_antigravity/*` | `XONG` | Antigravity · 17:33 08/12 (+07:00) | *(chưa commit)* |
| **R10** | **Nghiên cứu độc lập (Codex / ChatGPT):** Cách đổ màu, chiều sâu bề mặt, tiểu tiết & bộ ảnh phương án toàn trang *(độc lập, không chép R9, chưa sửa mã `web/`)* | `R8` | `docs/thiet_ke/nghien_cuu_r10_codex.md` + `docs/thiet_ke/anh_mau_lam_ngoc/r10_codex/*` | `XONG` | Codex · 17:30 08/12 (+07:00) *(Antigravity đã xem)* | `0c7bc58` |
| **R11** | **Thi công tổng hợp (Hợp nhất R9 + R10 + Hero Thiên Bàn 4 lớp full-viewport + Nhịp Sáng–Trầm)** + chạy đủ 12 cổng kiểm & xuất `alt_thien_ban_standalone.html` | `R9`, `R10` | `ThienVienDiaPhuongSvg.tsx` (hoặc khôi phục `ThienBanSvg` nâng cấp), `TrangChu.tsx`, `alt-trang-chu.css`, `alt-tu-vi.css`, `bat-tu.css`, `alt-base.css`, `alt.css`, `alt-theme.css`, `web/scripts/xuat_standalone_alt.mjs`, `web/scripts/kiem/*`, `alt_thien_ban_standalone.html`, `PLAN.md`, `BAN_GIAO.md` | `CẦN CHỈNH` | Codex · 19:08 08/12 (+07:00) *(Người dùng kiểm mắt chỉ ra 9 lỗi sắc độ/tỷ lệ/lá số + Antigravity audit thêm 6 điểm → chuyển sang Gói R12)* | *(chưa commit)* |
| **R12** | **Tái thiết Sắc độ Minh–Ám, Thiên Bàn 3D Vàng Kim, Song Quyển Hội Họa, Hiệu ứng cuộn, Lá số `1060px` 5 màu sao, Mệnh Điệp & Dọn chữ Hán trang trí** ([KE_HOACH_R12_THI_CONG.md](KE_HOACH_R12_THI_CONG.md)) | `R11` | `alt-theme.css`, `ngu-hanh.css`, `alt.css`, `alt-base.css`, `alt-trang-chu.css`, `alt-tu-vi.css`, `bat-tu.css`, `ThienVienDiaPhuongSvg.tsx`, `TrangChu.tsx`, `HieuUngCuon.tsx`, `LaSo.tsx`, `ThanhCongCuNoi.tsx`, `FormMonRieng.tsx`, `TrangChonNgayTot.tsx`, `TrangLichVanNien.tsx`, `DaiTuDienHoSo.tsx`, `DauTrang.tsx`, `layout.tsx`, `xuat_standalone_alt.mjs`, `kiem_r12.mjs`, `alt_thien_ban_standalone.html` | `CHỜ LÀM` | Codex *(sẵn sàng thi công — Antigravity duyệt & chỉnh cuối)* | — |

*(Các giá trị cột Trạng thái hợp lệ: `CHỜ LÀM` → `ĐANG LÀM` → `CHỜ RÀ SOÁT` → `XONG` / `CẦN CHỈNH`.)*

---

## 3. Hệ Thống Thiết Kế Chuẩn Hóa (Đã Kiểm Chứng Toán Học `174/174` Cặp WCAG AA)

### 3.1 Quy chuẩn hình học, chất liệu & phân vai màu sắc ("Màu luôn có nghĩa")

1. **Phân vai màu tuyệt đối rõ ràng (`03_QUY_TAC_THIET_KE_WEB.md` §1):**
   - **Lam Khổng Tước (`--indigo: #0F3145`, `--jade: #1F647D` ở Sáng; Ánh Sao Vàng Kim `#D8B46A` / `#EAD096` ở Tối):** Dùng cho khung trang, tiêu đề nhấn (`h1 em`, `h2 em`), nút hành động chính (Primary CTA), thanh điều hướng đang chọn và đường viền thư tịch.
   - **Hổ Phách / Nê Kim (`--gold: #C08E40`, `--gold-ink: #6E4A10` ở Sáng; `#D8B46A` / `#EAD096` ở Tối):** Dùng cho viền mảnh khung sách, vạch chia độ thiên văn, chòm sao Bắc Đẩu, nhãn phụ đề (`eyebrow` / `kicker`) và huy hiệu tiết khí.
   - **Ấn Chu Sa (`--son: #A62B20` ở Sáng; `#EC8478` ở Tối):** **Cấm dùng tràn lan!** Chỉ xuất hiện tại đúng 4 vị trí có ý nghĩa nghi lễ hoặc cảnh báo: (a) Ấn đá đứng `問天`, (b) Hạt thoi `5×5px` đánh dấu trang hiện tại dưới menu và dấu Cung Mệnh / Trụ Nhật chủ, (c) Sao Hóa Kỵ / Sát tinh / hành Hỏa, (d) Thông báo lỗi nhập liệu (`[aria-invalid="true"]`).
   - **Tách sắc Hành Thủy khỏi Màu Khung Lam:** Hành Thủy trong `ngu-hanh.css` dùng **Hải Lam tươi (`#0D558F` / `#1B6FB3` trên nền `#DCEEFF` ở Sáng; `#86C2F4` trên `#17293C` ở Tối)** — có sắc xanh biển sáng tách hẳn khỏi màu chàm trầm `#0F3145` của khung sách.
2. **Hình học thẻ khắc mộc bản (Thoát hoàn toàn kiểu viên thuốc + tua rua của `tuvivansu`):**
   - **Gỡ bỏ vĩnh viễn** `.alt-btn-pri::before`, `.alt-btn-pri::after` (lỗ khuyết và tua rua đỏ lủng lẳng bên trái nút), `margin-left: 11px` và `border-radius: 999px 8px 8px 999px`.
   - **Thang bo góc thống nhất toàn trang:**
     - Nút hành động chính & phụ (`.alt-btn-pri`, `.alt-btn-sec`, `.alt-cta`, `.go`, `.cs-go`, `.bt-chay-ai`, `.bt-thu`, `.ai-o button`): **`border-radius: 4px`** (thẻ lệnh vuông vắn thanh lịch, nút chính có viền lồng mảnh `box-shadow: inset 0 0 0 1px rgba(255,255,255,.16)`).
     - Ô nhập liệu, `<select>`, nút công cụ nhỏ (`.tv-pill-btn`, `.cc-btn`, `.lay button`, `.alt-subtabs`, `.tl`): **`border-radius: 6px`**.
     - Thẻ nội dung, tờ sách luận, hộp đối thoại, popover (`.khung-kep`, `.book-card`, `.tv-phieu`, `.dl-m`, `.tv-sao-pop`, `.ai-c`, `.bt-nh`, `.bt-tv`): **`border-radius: 8px–12px`** (tờ sớ Bát Tự `.bt-tru` và `.bt-phieu` giữ góc vuông `0px` kèm ke góc chữ L vàng kim đặc trưng).
     - Chỉ giữ `border-radius: 50%` hoặc `999px` cho chấm tròn chỉ báo (`dot`), huy hiệu đếm số lượng (`20px`) và vòng thiên văn.

### 3.2 Bảng mã màu chuẩn cho `web/src/styles/alt-theme.css` (`87/87` cặp Sáng & `87/87` cặp Tối đạt WCAG AA)

> **Lưu ý sống còn cho AI thi công Gói R1:** Sao chép đúng các mã `#RRGGBB` dưới đây vào `alt-theme.css`. Toàn bộ 174 phép đo của `node scripts/kiem/kiem_tuong_phan.mjs` đã được kiểm chứng đạt `0` lỗi với bộ số này.

```css
/* ---------- Sáng (Mặc định: Sương Băng Ngọc #E4EFF4 · Mặt Băng Ngọc #F5FAFC · Lam Khổng Tước #0F3145 / #1F647D · Hổ Phách #C08E40 · Ấn Chu Sa #A62B20) ---------- */
[data-theme="sang"]{
  color-scheme:light;
  --bg:#E4EFF4; --bg-tb:#E4EFF4; --bg-2:#D7E8F0; --tb-nen-2:#D7E8F0; --soft:#D7E8F0; --card:#F5FAFC; --paper:#F5FAFC; --raise:#FFFFFF; --tray:#CCE0EA;
  --bg-rgb:228,239,244; --hdr-rgb:241,247,250; --util-bg:#DAEBF2; --hero-bg:#E4EFF4;
  --vien-mo:rgba(15,49,69,.12);
  --vien-kim:rgba(163,120,48,.36);
  --quang-vang:rgba(31,100,125,.10);
  --grid-line:rgba(15,49,69,.055);
  --card-sheen:radial-gradient(70% 80% at 100% 0%,rgba(31,100,125,.05),transparent 60%);
  --ink:#0E2433; --ink2:#284354; --ink3:#3E5869;
  --rule:#BFD5DF; --line:#5D798A; --edge:#4B6677;
  --indigo:#0F3145; --indigo-rgb:15,49,69; --indigo-s:#D7E8F0;
  --jade:#1F647D; --jade-rgb:31,100,125; --jade-s:#DAEBF2;
  --son:#A62B20; --son-rgb:166,43,32; --son-s:#FADFD9;
  --gold:#C08E40; --gold-rgb:192,142,64; --gold-ink:#6E4A10; --gold-s:#F2E7CF; --gold-hi:#6E4A10;
  --accent-rgb:19,64,87;
  --ngoc:#155C40; --ngoc-s:#DFF0E8;
  --cat:#155C40; --sat:#A62B20; --tap:#3A5262; --maj:#0F3145;
  --blue:#0D558F; --blue-s:#DCEEFF; --green:#155C40; --green-s:#DFF0E8; --purple:#5E2F78; --purple-s:#EFE4F6;
  --hoa-loc:#155C40; --hoa-quyen:#5E2F78; --hoa-khoa:#0D558F; --hoa-ky:#A62B20; --on-hoa:#F5FAFC;
  --sel:#A62B20; --rel:#9E7224;
  --shadow:rgba(14,36,51,.07); --shadow-2:rgba(14,36,51,.15);
  --dark-btn:#134057; --on-dark:#F5FAFC;
  --flash:rgba(31,100,125,.18); --focus:#184E68;
  --line-vach:rgba(31,100,125,.28);
  --vien-doi:rgba(163,120,48,.34);
  --gold-grad:linear-gradient(115deg,#0F3145 0%,#1F647D 52%,#14455C 100%);

  --c-rel-edge:#9E7224; --c-rel-line:#1F647D; --c-rel-dot:#A62B20;
  --c-radar:#1F647D; --c-radar-fill:#1F647D; --c-card-ico:#184E68; --c-chip-k:#6E4A10;
  --c-seg-track:#D7E8F0; --c-seg-on:#F5FAFC; --c-seg-on-fg:#0E2433; --c-seg-edge:#B5CEDB; --c-seg-mark:#184E68;
  --c-btn-dark:#134057; --c-btn-dark-fg:#F5FAFC;
  --c-btn-grad:linear-gradient(135deg,#174B66 0%,#10354A 100%);
  --c-btn-ring:rgba(192,142,64,.52);
  --c-pick-bg:#DAEBF2; --c-pick-edge:#1F647D; --c-pick-fg:#0F3145;
  --c-accent-ink:#184E68;
  --c-tt-bg:#0F3145; --c-tt-fg:#F5FAFC;
  --c-tag-bg:#D7E8F0; --c-tag-fg:#0E2433;
  --c-life-bg:#A62B20; --c-life-fg:#F5FAFC; --c-life-edge:#A62B20;
  --c-tuan-bg:#F2E7CF; --c-tuan-fg:#6E4A10; --c-triet-bg:#A62B20; --c-triet-fg:#F5FAFC;
  --c-orn:#C08E40; --c-card-bg:#F5FAFC; --c-card-edge:#BFD5DF;
  --c-van-dai:#155C40; --c-van-nien:#0D558F; --c-van-nguyet:#5E2F78;
  --c-art-veil:rgba(242,249,252,.86);
  --bt-nen:#D7E8F0; --bt-nhan:#A62B20;
  --p-g0:#E4EFF4; --p-kem-tray:#CCE0EA; --p-t800:#0E2433; --p-dong-net:#6E4A10;
}

/* ---------- Tối (Huyền Dạ Tinh Hà: Đêm Sơn Các #0D141C · Thẻ Đá Đêm #131D28 · Chữ Ngọc Trăng #EAECEF · Ánh Sao Vàng Kim #D8B46A) ---------- */
[data-theme="toi"]{
  color-scheme:dark;
  --bg:#0D141C; --bg-tb:#0D141C; --bg-2:#111A24; --tb-nen-2:#111A24; --soft:#182432; --card:#131D28; --paper:#131D28; --raise:#1D2B3B; --tray:#111A24;
  --bg-rgb:13,20,28; --hdr-rgb:13,20,28; --util-bg:#101822; --hero-bg:#0D141C;
  --vien-mo:rgba(216,180,106,.14);
  --vien-kim:rgba(216,180,106,.36);
  --quang-vang:rgba(216,180,106,.11);
  --grid-line:rgba(216,180,106,.055);
  --card-sheen:radial-gradient(70% 80% at 100% 0%,rgba(216,180,106,.065),transparent 60%);
  --ink:#EAECEF; --ink2:#BCC6D0; --ink3:#93A2B1;
  --rule:#233140; --line:#5E7387; --edge:#748A9E;
  --indigo:#D8B46A; --indigo-rgb:216,180,106; --indigo-s:#182432;
  --jade:#EAD096; --jade-rgb:234,208,150; --jade-s:#1A2735;
  --son:#EC8478; --son-rgb:236,132,120; --son-s:#341E1E;
  --gold:#D8B46A; --gold-rgb:216,180,106; --gold-ink:#EAD096; --gold-s:#2A2518; --gold-hi:#EAD096;
  --accent-rgb:216,180,106;
  --ngoc:#7AC89B; --ngoc-s:#172B23;
  --cat:#7AC89B; --sat:#EC8478; --tap:#BCC6D0; --maj:#F0F3F6;
  --blue:#86C2F4; --blue-s:#17293C; --green:#7AC89B; --green-s:#172B23; --purple:#CCA6EB; --purple-s:#2A2036;
  --hoa-loc:#7AC89B; --hoa-quyen:#CCA6EB; --hoa-khoa:#86C2F4; --hoa-ky:#EC8478; --on-hoa:#0D141C;
  --sel:#EAD096; --rel:#D8B46A;
  --shadow:rgba(0,0,0,.46); --shadow-2:rgba(0,0,0,.66);
  --dark-btn:#D8B46A; --on-dark:#0D141C;
  --flash:rgba(216,180,106,.22); --focus:#EAD096;
  --line-vach:rgba(216,180,106,.28);
  --vien-doi:rgba(216,180,106,.26);
  --gold-grad:linear-gradient(115deg,#C89F52 0%,#EAD096 50%,#C49A4C 100%);

  --c-rel-edge:#D8B46A; --c-rel-line:#D8B46A; --c-rel-dot:#F0F3F6;
  --c-radar:#D8B46A; --c-radar-fill:#D8B46A; --c-card-ico:#EAD096; --c-chip-k:#EAD096;
  --c-seg-track:#111A24; --c-seg-on:#1D2B3B; --c-seg-on-fg:#EAECEF; --c-seg-edge:#283848; --c-seg-mark:#EAD096;
  --c-btn-dark:#D8B46A; --c-btn-dark-fg:#0D141C;
  --c-btn-grad:linear-gradient(135deg,#DEC07D 0%,#C69E52 100%);
  --c-btn-ring:rgba(13,20,28,.28);
  --c-pick-bg:#2A2518; --c-pick-edge:#D8B46A; --c-pick-fg:#EAD096;
  --c-accent-ink:#EAD096;
  --c-tt-bg:#D8B46A; --c-tt-fg:#0D141C;
  --c-tag-bg:#182432; --c-tag-fg:#EAECEF;
  --c-life-bg:#EC8478; --c-life-fg:#0D141C; --c-life-edge:#EC8478;
  --c-tuan-bg:#2A2518; --c-tuan-fg:#EAD096; --c-triet-bg:#EC8478; --c-triet-fg:#0D141C;
  --c-orn:#D8B46A; --c-card-bg:#131D28; --c-card-edge:#233140;
  --c-van-dai:#7AC89B; --c-van-nien:#86C2F4; --c-van-nguyet:#CCA6EB;
  --c-art-veil:rgba(13,20,28,.82);
  --bt-nen:#182432; --bt-nhan:#EAD096;
  --p-g0:#E4EFF4; --p-kem-tray:#CCE0EA; --p-t800:#131D28; --p-dong-net:#EAD096;
}
```

### 3.3 Bảng mã màu Ngũ hành chuẩn cho `web/src/styles/ngu-hanh.css`

```css
:root{
  /* Sáng (trên mặt thẻ Băng Ngọc #F5FAFC và khay Sương Lam #D7E8F0) */
  --p-nh-sa-moc-d:#155C40; --p-nh-sa-moc-v:#237A57; --p-nh-sa-moc-n:#DFF0E8;
  --p-nh-sa-hoa-d:#A62B20; --p-nh-sa-hoa-v:#C23F32; --p-nh-sa-hoa-n:#FADFD9;
  --p-nh-sa-tho-d:#704A08; --p-nh-sa-tho-v:#9E6B14; --p-nh-sa-tho-n:#F3E7CC;
  --p-nh-sa-kim-d:#3E5060; --p-nh-sa-kim-v:#607385; --p-nh-sa-kim-n:#E6EEF4;
  --p-nh-sa-thuy-d:#0D558F; --p-nh-sa-thuy-v:#1B6FB3; --p-nh-sa-thuy-n:#DCEEFF;
  /* Tối (trên mặt thẻ Đá Đêm #131D28 và khay #182432) */
  --p-nh-to-moc-d:#7AC89B; --p-nh-to-moc-v:#4C9E70; --p-nh-to-moc-n:#172B23;
  --p-nh-to-hoa-d:#EC8478; --p-nh-to-hoa-v:#D15E50; --p-nh-to-hoa-n:#341E1E;
  --p-nh-to-tho-d:#DFB968; --p-nh-to-tho-v:#B5862E; --p-nh-to-tho-n:#2D2517;
  --p-nh-to-kim-d:#CAD4DE; --p-nh-to-kim-v:#7F8E9D; --p-nh-to-kim-n:#212B35;
  --p-nh-to-thuy-d:#86C2F4; --p-nh-to-thuy-v:#4B82C8; --p-nh-to-thuy-n:#17293C;
}
```

### 3.4 Chuẩn nền tảng Web hiện đại (`Modern Web Guidance` Baseline)

1. **`color-scheme` chống chớp trắng (FOUC) & đồng bộ UI hệ điều hành:** Đặt `<meta name="color-scheme" content="light dark" />` trong `<head>` (`layout.tsx` và `global-error.tsx`), kết hợp `color-scheme: light` / `dark` ngay trên `[data-theme]` để menu xổ xuống của `<select>`, thanh cuộn gốc và nền trình duyệt tự ăn khớp tức thì.
2. **Thanh cuộn & Bôi đen văn bản (`browser-ui-theming`):**
   - Đặt `::selection { background: rgba(31,100,125,.20); color: var(--ink); }` (Tối: `rgba(216,180,106,.26)`).
   - Đặt `scrollbar-color: var(--line) var(--bg-2)` trên `:root` (tương phản con trượt `>= 3:1`), giữ `scrollbar-width: auto` (gỡ `scrollbar-width: thin` ở `.bt-tv-r` tại `bat-tu.css` L341 để không thu hẹp vùng kéo chuột của người dùng), và **cấm đặt `transition` lên `scrollbar-color`** để tránh lỗi nháy thanh cuộn trên WebKit/Safari (`#311752`).
3. **Trạng thái ô nhập liệu (`:user-invalid`):** Chỉ tô viền đỏ cảnh báo khi có `[aria-invalid="true"]` hoặc `:user-invalid`, không bao giờ dùng `:invalid` thô khiến ô trống vừa mở trang đã đỏ. Giữ cỡ chữ mọi `<input>` và `<select>` trên di động `>= 16px` (hoặc khóa `maximum-scale` không cần thiết bằng cỡ chữ chuẩn) ở ô nhập văn bản tự do (`#ten`, `#noi`, `#ma-vao`, `#hs-tim`, `#aiI`) để iOS Safari không tự động giật phóng to màn hình khi người dùng chạm gõ chữ!

---

## 4. Đặc Tả Thi Công Chi Tiết Theo 9 Gói Việc (`R0 → R8`)

### Gói R0 · Khóa mốc Git Vòng 7 & Chuẩn bị Tranh nền WebP

- **Mục tiêu:** Bảo toàn tuyệt đối 46 tệp tách trang Vòng 5–7 đang chưa commit trong working tree trước khi đụng vào giao diện mới.
- **Các bước thực hiện:**
  1. Kiểm tra `git status` không lọt tệp cấm (`Van thien cac demo2.html`, `.env`, dữ liệu thật).
  2. Commit sạch hiện trạng Vòng 5–7 lên `main` với thông điệp tiếng Việt rõ ràng; tạo nhánh lưu trữ dự phòng `vong7-truoc-redesign` tại đúng commit đó.
  3. Tạo và chuyển sang nhánh thi công mới `redesign-lam-ngoc`.
  4. Chép 2 ảnh mẫu toàn trang (`preview_a_ket_hop_sang_full.png`, `preview_a_ket_hop_toi_v2_full.png`) vào `docs/thiet_ke/anh_mau_lam_ngoc/` làm mốc đối chiếu chung cho mọi AI.
  5. Chuyển đổi 2 tệp tranh nền gốc (`bg_lam_ngoc_sang.jpg`, `bg_lam_ngoc_toi_v2.jpg`) sang định dạng WebP tối ưu dung lượng (`<= 85 KB`/tệp, giữ độ mịn dải màu sương mù) lưu tại `web/public/tranh/nen-lam-ngoc-sang.webp` và `web/public/tranh/nen-lam-ngoc-toi.webp`.

---

### Gói R1 · Hệ Biến Thiết Kế (`alt-theme.css`, `ngu-hanh.css`) & Chuẩn Hóa `alt-base.css`

- **Tệp sửa:** `web/src/styles/alt-theme.css`, `web/src/styles/ngu-hanh.css`, `web/src/styles/alt-base.css`, `web/src/styles/alt.css` (L1–101).
- **Chi tiết thực hiện:**
  1. **`alt-theme.css`:** Áp nguyên văn bảng biến Mục 3.2; giảm độ đục lớp nhiễu hạt `body::after` xuống `.028` (Sáng) và `.022` (Tối) để mặt băng ngọc `#F5FAFC` trong trẻo, không bị sạn như giấy cũ; cập nhật lớp `.an-nen`, `.an-vien`, `.an-chu` cho Ấn chữ nhật đứng `問天` (giữ nền chu sa `#A62B20` viền trắng sứ `#F5FAFC` ở cả Sáng và Tối, ở Tối hạ nhẹ độ chói sang `#96281E` viền kim mảnh `#EAD096` để con dấu luôn ra chất ấn chu sa thật).
  2. **`ngu-hanh.css`:** Áp nguyên văn bảng biến Mục 3.3.
  3. **`alt-base.css`:**
     - Đổi màu mũi tên SVG inline của `select` (L21 & L29): Sáng dùng `stroke='%231F4E68'`, Tối dùng `stroke='%23BCC6D0'`.
     - Đổi `scroll-margin-top` mặc định (L17) từ `120px` xuống `90px` khớp với thanh đầu 1 tầng `74px`.
     - Đổi nền mờ lớp phủ `.hm-sheet` (L189) từ nâu đen `rgba(14,12,10,.52)` sang đêm lam trầm `rgba(7,16,24,.56)`.
     - Đổi `accent-color` của `.ck input` (L234) từ `var(--son)` sang `var(--indigo)`.
     - Chuyển các nút hành động `.cs-go`, `.loi-lo .go`, `.sc .go`, `.loi-hs a`, `.vao-f .go`, `.ai-o button`, `.zm-h [data-z="x"]` từ `border-radius: 99px` sang thẻ mộc bản `border-radius: 4px` (và các ô chọn `.sx button`, `.tg button`, `.dl-b`, `.cs-b`, `.tai-b`, `.ai-new`, `.ai-copy-btn`, `.ai-goi button`, `.ai-o input`, `.zm-h button` sang `border-radius: 6px`).
     - Bảo đảm `font-size: 16px` cho `.ai-o input` trên màn `< 768px` (chống iOS tự zoom khi mở bàn phím ảo).
  4. **`alt.css` (L1–101):**
     - Xóa bỏ hoàn toàn khối CSS nút tua rua đỏ (`.alt-btn-pri::before`, `.alt-btn-pri::after`, `.alt-hero-cta .alt-btn-pri:first-child { margin-left: 11px }` và các ghi đè `border-radius: 999px 8px 8px 999px` ở L46–93).
     - Chuẩn hóa `.alt-btn-pri`, `.alt-btn-sec`, `.alt-cta` thành thẻ lệnh `border-radius: 4px`, viền chỉ lồng mảnh tinh tế, đồng nhất trên mọi màn hình.
     - Đổi `.alt-link-line` từ đỏ `var(--son)` sang `var(--jade)`.
- **Cổng kiểm gói R1:** `node scripts/kiem/kiem_tuong_phan.mjs` đạt `87/87` ở cả Sáng và Tối (`0` trượt).

---

### Gói R2 · Ấn Đứng `問天`, Thanh Đầu 1 Tầng, Đại Môn `KhaiMon`, Cổng `/vao`, Phông Hán & Favicon

- **Tệp sửa:** `AnTrien.tsx`, `ThanhDau.tsx`, `KhaiMon.tsx`, `NhapMa.tsx`, `vao/page.tsx`, `theme.ts`, `layout.tsx`, `manifest.ts`, `phong_han.mjs`, `bieu_tuong.mjs`, `alt.css` (L102–227, L1933–2057).
- **Chi tiết thực hiện:**
  1. **`AnTrien.tsx`:** Chuyển từ SVG hình thoi xoay `45°` một chữ `問` sang **Ấn đá chu sa chữ nhật đứng 2 chữ `問天`** (tỷ lệ khung `viewBox="0 0 32 46"`, `rx="2"`, khung viền khắc mảnh bên trong, 2 chữ `問` trên – `天` dưới căn trục dọc chuẩn xác; nhận prop `size` tính theo chiều cao để gắn vừa cả Header `42px`, Footer `36px` và Khai Môn `76px`).
  2. **`ThanhDau.tsx` & `ChanTrang` (`alt.css` L102–215):**
     - **Gộp thành 1 tầng duy nhất cao `74px`** (`backdrop-filter: blur(12px)` trên nền `rgba(var(--hdr-rgb), .88)`), gỡ bỏ thanh tầng trên `.alt-util` kiểu `tuvivansu`.
     - **Cụm trái:** `<AnTrien size={42} />` + `Vấn Thiên Các` + dòng phụ nhỏ `THƯ CÁC MỆNH LÝ & LỊCH PHÁP` (`10.5px`, `letter-spacing: .15em`, màu `var(--jade)`).
     - **Cụm giữa (`.alt-mn`):** Mục mở đầu `Thư các` (`/`, chỉ hiện trên màn rộng `>= 1220px` hoặc dùng chấm thoi active chuẩn) + 6 mục `MUC_CHINH` (`Tử Vi`, `Bát Tự`, `Lịch vạn niên`, `Chọn ngày tốt`, `Xem tuổi`, `Phương pháp`). Mục đang mở (`aria-current="page"`) mang chữ đậm `var(--indigo)` và **hạt thoi nhỏ chu sa `5×5px` xoay `45°`** điểm ngay dưới chân chữ (thay cho gạch chân đỏ dài kiểu cũ).
     - **Cụm phải (`.alt-nav-act`):** Huy hiệu lịch tiết khí gọn `Tiết <tên> · <dd/mm> Âm` (tự ẩn mềm ở màn `< 1160px` để thanh menu không bao giờ rớt dòng; toàn bộ thông tin ngày âm dương + Hoàng đạo hôm nay được hiển thị đầy đủ ở đầu ngăn kéo `#menuS` trên màn nhỏ!) + `<ThemeMenu />` (nút vuông bo nhẹ `6px` hoặc tròn mảnh đồng bộ) + `<Link className="alt-cta-vien" href="/ho-so">` *(giữ đúng selector `.alt-nav-act .alt-cta-vien[href="/ho-so"]` cho bài kiểm `kiem_tuong_tac_tu_vi.mjs` L109!)*.
     - **Chân trang `ChanTrang`:** Thay nền vàng kem cũ (`#F6ECD6 → #EADBBB`) bằng dải sương lam trầm (`linear-gradient(180deg, #DAEBF2 0%, #CCE0EA 100%)` ở Sáng; `linear-gradient(180deg, #101822 0%, #0A1017 100%)` ở Tối); thay hình thoi xoay `.alt-ft-thoi` bằng thẻ ngang chỉ kim mảnh; giữ `.pb.alt-ft-pb`.
  3. **`KhaiMon.tsx` & `.khai-mon` (`alt.css` L1933–2056):**
     - Đổi màu ván cửa từ gỗ nâu đỏ `#2B1912` sang **Gỗ Sơn Lam Huyền (`--km-nen: #0E2231`, `--km-pano: #0A1925`, `--km-xa: #142D40`)**, đinh đồng nhạt ánh trăng, biển khóa trung tâm mặt băng ngọc (`#EEF6FA → #DCEBF2`, viền kim `#C08E40`), gắn Ấn đứng `問天` và chữ `VẤN THIÊN CÁC` màu `#0F3145`.
     - **Giữ nguyên 100% hợp đồng kiểm thử:** `#khai-mon`, `2` `.km-canh`, `20` `.km-dinh`, `2` `.km-vong-cua`, cờ `sessionStorage("hh-khai-mon")` và `display: none` sau khi mở xong.
  4. **Cổng mật khẩu `/vao` (`vao/page.tsx` & `NhapMa.tsx`):**
     - Đây là màn hình đầu tiên bạn bè thấy trên Vercel khi bật `MA_VAO_TRANG`! Bọc `<div className="alt-page">` chuẩn, dựng thẻ **Ấn Môn Thư Các** đặt chính giữa sân khấu sương lam: trên đỉnh có Ấn đứng `問天`, tiêu đề trang nhã, ô mật khẩu `#ma-vao` (`font-size: 16px`, có nút mắt Hiện/Ẩn mã `min-width: 44px; min-height: 44px` không làm ảnh hưởng submit), nút thẻ lệnh `.go` Lam Ngọc. Giữ nguyên `#ma-vao`, `#vao-loi`, `#vao-ghi`, `.vao-f`, `.go`.
  5. **Phông chữ Hán, Meta & Bộ biểu tượng (`phong_han.mjs`, `bieu_tuong.mjs`, `theme.ts`, `layout.tsx`, `manifest.ts`):**
     - Quét bổ sung mọi chữ Hán mới (`天`, `閣`, `曆`, `吉`, `歲`...) vào `phong_han.mjs` và chạy sinh lại `public/phong/noto-serif-sc-han-500.woff2` (kiểm dung lượng `< 30 KB`).
     - Cập nhật `MAU_THANH` trong `theme.ts` (`{ sang: "#E4EFF4", toi: "#0D141C" }`), `layout.tsx` (`theme-color` + `<meta name="color-scheme" content="light dark" />`), và `manifest.ts` (`background_color: "#E4EFF4"`, `theme_color: "#0F3145"`).
     - Cập nhật `bieu_tuong.mjs` và chạy sinh mới `favicon.ico`, `icon.png`, `apple-icon.png`, `public/bieu-tuong/icon-192.png`, `icon-512.png` (nền Lam Khổng Tước `#0F3145` viền chỉ kim, chính giữa là Ấn chu sa đứng `問天`) và ảnh chia sẻ mạng xã hội `public/og.png` (`1200×630` mang phong cách Lam Ngọc Yên Vũ).

---

### Gói R3 · Cổng Preview Kiểm Mắt 2 Trang Chuyên Môn (`/tu-vi` & `/bat-tu`)

- **Mục tiêu:** Trước (hoặc ngay khi bắt đầu) `R5` và `R6`, kết xuất 4 ảnh chụp mẫu (`1440px`, Sáng & Tối) của **Trang Tử Vi** (Hero + Bàn 12 cung + Tờ sách luận) và **Trang Bát Tự** (Hero + 4 thẻ sớ Tứ Trụ băng ngọc + Khối Ngũ hành) lưu vào `docs/thiet_ke/anh_mau_lam_ngoc/` để Điều phối viên / Người dùng kiểm mắt sự ăn khớp giữa màu khung Lam Ngọc và 5 màu Ngũ hành dữ liệu.

---

### Gói R4 · Trang Chủ Lam Ngọc Yên Vũ & Đồ Hình "Thiên Viên Địa Phương"

- **Tệp sở hữu:** `web/src/components/trang-chu/TrangChu.tsx`, `web/src/components/trang-chu/ThienVienDiaPhuongSvg.tsx` (thay thế `ThienBanSvg.tsx`), `web/src/styles/alt-trang-chu.css` (tạo mới và import vào `layout.tsx` + `global-error.tsx`; xóa CSS trang chủ cũ L228–613 khỏi `alt.css`).
- **Cấu trúc 4 khối tinh gọn, khoáng đạt (khớp 100% bản duyệt ở Mục 1.2):**
  1. **Khối 1 — Hero Sơn Thủy Tràn Viền & Thước Hoàng Đạo 24 Tiết Khí:**
     - Nền lụa thủy mặc tràn toàn chiều ngang (`nen-lam-ngoc-sang.webp` cho Sáng, `nen-lam-ngoc-toi.webp` cho Tối) phủ lớp sương mờ radial-gradient bảo đảm chữ đạt tương phản `> 10:1`; thẻ `<link rel="preload" as="image">` hoặc ảnh ưu tiên cao để giữ `LCP < 1,2s` và `CLS = 0`.
     - Kicker `THIÊN VIÊN ĐỊA PHƯƠNG · KHẢO CỨU CỔ THƯ`, tiêu đề mở `<h1>Ngước nhìn tinh đẩu, <em>cúi xét tứ thời</em></h1>` (`em` màu `var(--jade)`), dòng dẫn ngắn gọn.
     - Chính giữa: Đồ hình tương tác **`ThienVienDiaPhuongSvg.tsx`**:
       - **Vòng Trời Tròn (Thiên Viên):** Vành 72 vạch kinh độ, chòm **Bắc Đẩu Thất Tinh** nối chỉ kim, và 12 nút Địa chi (`.tb-cc > li > button.tb-nut`, bên trong có `.tb-nut-thu` & `.tb-trien-chi` từ `linh-thu-trien.tsx`).
       - **Khung Đất Vuông (Địa Phương — `.tb-tam`):** Mặc định hiển thị **Nhật Ấn Hôm Nay** (Tiết khí hiện hành, Can Chi ngày/tháng/năm từ `useHomNay()`, ngày âm lịch, giờ Hoàng đạo và dấu triện nhỏ `問天閣`). Khi người dùng rê chuột, bấm hoặc `Tab + Enter` vào một cung Địa chi (ví dụ `Ngọ`), khung vuông `.tb-tam` chuyển mượt sang thông tin `Tuổi Ngọ · Ngựa`, Tam hợp / Xung chiếu và lối tắt tra cứu; bấm `Escape` hoặc bấm lại để trở về Nhật Ấn Hôm Nay. *(Thiết kế này vừa đúng triết lý Trời Tròn Đất Vuông, vừa bảo toàn nguyên vẹn tương tác 12 con giáp cho người dùng và bộ kiểm!)*
     - Hai nút thẻ lệnh dưới đồ hình (`Khởi lập Lá số Tử Vi →` dẫn tới `/tu-vi`, `Khởi lập Bàn Tứ Trụ Bát Tự →` dẫn tới `/bat-tu`).
     - Neo sát chân Hero: **Dải thước Hoàng Đạo 24 Tiết Khí** hiển thị kinh độ Mặt Trời hiện tại và 7 tiết khí lân cận (tiết khí hiện hành sáng viền Hổ Phách trên nền sương lam).
  2. **Khối 2 — Song Quyển Trụ Cột & Tam Điệp Lịch Pháp:**
     - Hai thẻ sách lớn `.book-card`: **Quyển Giáp · Tinh Đẩu (`Tử Vi Đẩu Số Nam Phái`)** kèm banner SVG tinh đồ Tam phương Bắc Đẩu nền Lam Khổng Tước, câu trích mẫu thực tế và lối vào `/tu-vi`; **Quyển Ất · Khí Hậu (`Bát Tự Tử Bình Điều Hậu`)** kèm banner SVG núi mờ và 4 thẻ Tứ Trụ khoáng sắc, câu trích mẫu và lối vào `/bat-tu`.
     - Ngay bên dưới là dải **Tam Điệp Lịch Pháp** 3 ngăn ngang gọn gàng dẫn vào `/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi` (thay cho 3 hộp công cụ siêu thị cũ).
  3. **Khối 3 — Nhật Lịch & Cung Mặt Trời Bézier 12 Canh Giờ Hôm Nay (`BangLichNgay`):**
     - Đặt trên thẻ băng ngọc `#F5FAFC` viền `#BFD5DF`; ô giờ hiện tại `.alt-gio-o.is-now` ở chế độ Sáng đổi từ nền đỏ chói sang nền **Lam Khổng Tước `#134057` chữ trắng sứ `#F5FAFC`** viền chỉ kim (chấm chỉ báo giờ hiện tại giữ chấm son nhỏ để phân biệt với chấm vàng Hoàng đạo).
  4. **Khối 4 — Thập Nhị Linh Thú Niên Vận (12 thẻ lật 3D `.cg-card`):**
     - Mặt trước nền băng ngọc, hình linh thú mộc bản Việt Nam (*Mão = Mèo*) màu `var(--jade)` (riêng con giáp năm hiện hành điểm viền/huy hiệu Chu Sa).
     - Mặt sau `.cg-sau` (khi bấm lật): bỏ hoàn toàn nền nâu đen `#16100B` cũ; chuyển sang **Gác Đêm Lam Khổng Tước (`linear-gradient(160deg, #153E54 0%, #0B2130 100%)`, viền `#C08E40`, chữ trắng băng `#F2F8FB`, nút hành động nền `#DFB968` chữ `#0E2433`)** bảo đảm qua 100% bài đo tương phản động `chu lật con giáp`!
     - Bỏ khối minh họa bàn 4×4 thứ hai ở cuối trang chủ để trang chủ dừng lại ở 4 khối thanh thoát, không trùng lặp với trang `/tu-vi`.

---

### Gói R5 · Đồng Bộ Trọn Luồng Trang Tử Vi `/tu-vi` & Các Lớp Phủ

- **Tệp sở hữu:** `src/components/tuvi/*` (`TrangMonTuVi.tsx`, `TrangTuVi.tsx`, `LaSo.tsx`, `PopoverSao.tsx`, `phan-tich.tsx`), `web/src/styles/alt-tu-vi.css`.
- **Chi tiết thực hiện & các tiểu tiết UX bắt buộc xử lý:**
  1. **Màn đầu `/tu-vi` & Thẻ Lá mẫu 12 cung (`.alt-hb-tv`):**
     - Chữ nghiêng tiêu đề `Lá số <em>Tử Vi</em>` chuyển sang `var(--jade)`.
     - Lưới lá mẫu 12 cung trên mặt băng ngọc `#F5FAFC`, viền mảnh chỉ kim, riêng ô cung Mệnh điểm vạch đỉnh Chu Sa `#A62B20`; tâm Thiên Bàn mẫu gọn sạch.
  2. **Bàn Lá Số 4×4 chính thức (`LaSo.tsx` & `alt-tu-vi.css`):**
     - Khung `.frame` mặt `#F5FAFC` (Sáng) / `#131D28` (Tối), đường kẻ lưới `var(--rule)`, viền bao `.chart` màu `var(--gold)`.
     - Đổi màu chữ cứng `#FBF8F2` / `#120F0C` trên `.vt-menh` (L86–89) sang biến `var(--on-hoa)` để không sót mã màu giấy ngà.
     - Tia Tam hợp (`svg.lines .ln.tamhop`) giữ nét Chu Sa thanh mảnh cho cung gốc, tia Xung chiếu nét đứt Hổ Phách; đảm bảo luôn nằm dưới lớp chữ Thiên Bàn (`z-index` chuẩn).
     - Các nút công cụ dưới lá số (`.lay button`, `.tv-pill-btn`, `.tv-ve-laso`): chuyển từ viên thuốc `99px` sang thẻ bo `6px` tinh gọn; nút chính `Tải ảnh lá số` (`#taiM`) dùng nền Lam Khổng Tước `--c-btn-dark`.
  3. **3 Tiểu tiết / Lớp nổi dễ bị sót trên trang Tử Vi:**
     - **Hộp phóng đại toàn màn hình 2× (`#zoom`):** Kiểm tra thanh đỉnh `.zm-h` và các nút `−`, `+`, `Đóng` ở cả Sáng & Tối, kéo chạm 2 ngón tay trên màn `390px` mượt, bấm `Escape` đóng gọn.
     - **Popover Từ điển giải nghĩa sao (`#tv-sao-pop` & `.tv-sao-bg`):** Trên máy tính là thẻ nổi viền chỉ kim (`border-radius: 10px`); trên điện thoại (`<= 767px`) là ngăn trượt đáy màn hình (`bottom-sheet`) với lớp mờ `rgba(7,16,24,.46)` thay cho màu nâu cũ `rgba(14,12,10,.38)`.
     - **Tờ sách luận 13 chương (`.kq-luan-sheet` & `phan-tich.tsx`):** Tiêu đề `.tv-luan-head em` đổi sang `var(--jade)`; câu đúc kết `.blk .one` dùng vạch dọc trái `3px solid var(--jade)`; mục lục dính `.tabs-tv` đổi `top: 108px → 92px` khớp Header 1 tầng; **bảo toàn tuyệt đối** vị trí `<details className="fold">Tam phương tứ chính</details>` đứng đầu tiên và không tự gọi `napCanCu` khi `moHet === true` để bản in PDF luôn gọn ~28 trang (`< 40` trang).

---

### Gói R6 · Đồng Bộ Trọn Luồng Trang Bát Tự `/bat-tu` & 4 Trạng Thái Dữ Liệu

- **Tệp sở hữu:** `src/components/bat-tu/*` (`TrangMonBatTu.tsx`, `TrangBatTu.tsx`, `BanTuTru.tsx`, `KhoiNguHanh.tsx`, `ThuocVan.tsx`, `KhungLuan.tsx`, `KhoiKet.tsx`), `web/src/styles/bat-tu.css`.
- **Chi tiết thực hiện & các bẫy ngầm đã phát hiện trong `bat-tu.css`:**
  1. **Thay toàn bộ gradient vàng kem / nâu đen đóng cứng ở đầu `bat-tu.css` (L5–24 & L72–110):**
     - **Chế độ Sáng:**
       - `--bt-tru-bg: linear-gradient(180deg, #E7F2F7 0%, #F5FAFC 26%, #F5FAFC 100%);` (tờ sớ băng ngọc sạch trong, làm nổi bật 5 màu chữ Ngũ hành!).
       - `--bt-ngay-bg: linear-gradient(180deg, #F8E5E1 0%, #F9FCFD 28%, #F5FAFC 100%);` (riêng trụ Ngày — Nhật Chủ giữ phớt sắc Chu Sa trên đỉnh và huy hiệu `Nhật chủ` nền `#A62B20` chữ trắng).
       - `--bt-vien: rgba(31,100,125,.22); --bt-ke: rgba(14,36,51,.08);`
       - Đổi bóng đổ nâu `rgba(20,16,10,.28)` (L65) sang bóng lam trầm `rgba(14,36,51,.14)`.
     - **Chế độ Tối:**
       - `--bt-tru-bg: linear-gradient(180deg, #182534 0%, #131D28 28%, #111A24 100%);`
       - `--bt-ngay-bg: linear-gradient(180deg, #2B1D1E 0%, #15202C 30%, #121B25 100%);`
       - `--bt-vien: rgba(216,180,106,.24); --bt-ke: rgba(234,236,239,.08);`
  2. **Sửa lỗi biến CSS gãy sẵn trong kho (`bat-tu.css` L537):**
     - Đổi `.bt-dk-col.is-nen { border-top: 3px solid var(--nh-m-v) }` thành `var(--nh-moc-v)` (biến `--nh-m-v` không tồn tại khiến cột *"Nên phát huy"* trong khối Đúc kết bị mất vạch đỉnh màu Mộc!).
  3. **Chuẩn hóa cuộn, thanh cuộn & tiêu đề (`bat-tu.css`):**
     - Gỡ `scrollbar-width: thin` trên `.bt-tv-r` (L341) theo chuẩn `Modern Web Guidance`.
     - Cập nhật `scroll-margin-top` (`116px / 124px → 92px`) và vị trí dính `.bt-ch.co-le .bt-le` (`top: 124px → 92px`).
     - Đổi `.bt-h1 em` và `.bt-luan-head em` từ đỏ `var(--son)` sang `var(--jade)`.
     - Chuyển các nút `.bt-chay-ai`, `.bt-dang-nen`, `.bt-dang-dung`, `.bt-thu`, `.bt-moc button[type="submit"]` sang phom thẻ lệnh `border-radius: 4px–6px`.
  4. **Kiểm đủ 6 trạng thái vi mô riêng có của Bát Tự:**
     - Khung xương tải `.bt-xuong` (`XuongBan`) khi chờ API Python trả phiếu: dải nhấp nháy màu `#CFE2EC` (Sáng) / `#1E2D3D` (Tối) dịu mắt.
     - Hộp tiến độ luận sâu AI tách bước `.bt-dang` (`DangLuan`, kiểm bằng `?gia=dang`): chấm nhịp thở, thanh tiến độ, nút *"Đọc bài nền trong lúc chờ"* và nút *"Tạm dừng"* / *"Tiếp tục luận"*.
     - Hộp lỗi `.bt-loi` (`LoiLuan`, kiểm bằng `?gia=loi`): câu báo tiếng Việt tự nhiên + nút *"Thử lại"*.
     - Thẻ giải thích ô Can Chi / Tàng can / Đường nối đang chọn `.bt-chon` (`TheChon`) + tương tác sáng hai chiều `.sang` giữa tab **Xem căn cứ** và bàn 4 trụ.
     - Khung nhập **Mốc sự kiện đời thực** `.bt-moc` (trong chương Vận trình) để đối chiếu năm ứng nghiệm.

---

### Gói R7 · 5 Trang Tiện Ích, Trang Lỗi/404/Sắp Có, Thanh Công Cụ Nổi, WebView, Xuất PNG & In PDF A4

- **Tệp sở hữu:** Toàn bộ tệp liệt kê ở dòng `R7` Bảng 2.3.
- **Chi tiết từng ngóc ngách bắt buộc phủ kín:**
  1. **Đầu trang chuyên môn & Khung nhập riêng (`DauTrang.tsx`, `FormMonRieng.tsx`, `DaiTuDienHoSo.tsx`, `alt.css` L614–1500):**
     - Thay lưới nền và quầng đỏ `rgba(var(--son-rgb), .065)` trên `.alt-hero-band` & `.alt-tc-head` bằng quầng sương Lam Ngọc `rgba(31,100,125,.08)` kết hợp ánh Hổ Phách nhẹ góc phải trên.
     - Đổi toàn bộ `h1 em`, `h2 em` trong `.alt-hb-l`, `.alt-tc-l`, `.kq-h2`, `.alt-hs-count` sang `var(--jade)`.
     - Dấu tròn số bước `壹 · 貳 · 參` (`.tv-seal-num`) và biểu tượng `.hs-dai-an` trên dải tự điền Hồ sơ chuyển sang nền `var(--jade-s)` viền `var(--jade)` chữ `var(--indigo)` thanh nhã (giữ sắc Chu Sa cho các cảnh báo thật sự).
     - Ô nhập focus (`.alt-fc input:focus`, `.alt-fc select:focus`): viền `var(--jade)` + quầng `rgba(31,100,125,.14)`; chỉ khi lỗi (`[aria-invalid="true"]`) mới tô đỏ `var(--son)`.
     - Hộp cảnh báo đổi múi giờ lịch sử Việt Nam 1947–1975 (`.mg-canh`, L1498): viền Hổ Phách `--gold`, nền `--gold-s`, nút chọn giờ chuẩn bo `4px` rõ ràng.
  2. **5 Trang tiện ích (`/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`):**
     - Thay các mã màu `#9A2A1E` đóng cứng còn sót trong `alt.css` (L786, L787, L836, L837, L845, L882, L906, L907, L954, L955, L1156, L1163) sang biến ngữ nghĩa (`var(--son)`, `var(--jade)`, `var(--indigo)`).
     - Trên `/chon-ngay-tot`: thẻ lọc 6 việc `.alt-viec-pills button[aria-pressed="true"]` dùng vạch đỉnh `var(--jade)` và huy hiệu chữ Hán nền `var(--indigo)` chữ trắng (thay cho đỏ `#9A2A1E` để không nhầm với mức *"Nên tránh"* màu đỏ ở danh sách ngày bên dưới!).
     - Trên `/ho-so`: thanh hoàn tác 10 giây `.ds-bao`, cảnh báo trình duyệt ẩn danh chặn `localStorage` `.ds-chan`, trạng thái danh sách rỗng `.alt-empty` và tìm kiếm không ra kết quả đều đồng bộ phông, viền và nút bo `6px`.
  3. **Thanh công cụ nổi & Ngăn kéo phải (`ThanhCongCuNoi.tsx` & `ChiaSe.tsx` — `alt.css` L1501–1605):**
     - Đổi huy hiệu tròn chữ `冊` trên `.cc-pill-an` và `.cc-pill-ngang .han` từ đỏ cứng `#9A2A1E` sang **Lam Khổng Tước `#134057`** (Tối: `#D8B46A` chữ `#0D141C`); đổi lớp mờ `.cc-backdrop` sang `rgba(7,16,24,.52)`.
     - **Tiểu tiết UX quan trọng trong ngăn kéo `.cc-ngan`:** Nút `<ChiaSe />` nằm ở hàng cuối cùng của `.cc-export-grid` trong ngăn kéo phải. Khi bấm mở hộp thoại `.cs-m` bên trong `.cc-ngan`, đặt `.cc-export-grid .cs-m { bottom: calc(100% + 8px); top: auto; left: 0; right: auto; }` để hộp thoại chia sẻ **mở bật lên trên** thay vì xổ xuống dưới bị khuất đáy màn hình điện thoại!
  4. **Các trang hệ thống & trạng thái trung chuyển hay bị bỏ quên:**
     - **`error.tsx` & `not-found.tsx` (`404`):** Bọc ngoài bằng `<div className="alt-page">` để nền `#E4EFF4` / `#0D141C` và chân trang luôn neo khít đáy màn hình; trình bày trong thẻ `.khung-kep` trang nhã thay vì chữ trôi lơ lửng.
     - **`global-error.tsx`:** Bổ sung `<meta name="color-scheme" content="light dark" />` và trình bày thẻ lỗi đồng bộ.
     - **`SapCo.tsx` (`/xem-hop`, `/thu-vien`):** Đồng bộ khung thẻ mộc bản và cặp nút thẻ lệnh `4px`.
     - **Màn chuyển hướng `/lap-la-so` & `/ho-so/[ma]/[mon]` (`KetQua.tsx`):** Làm đẹp khối `.dang-tai` và khối đường dẫn hỏng `.loi-hs` (bỏ `border-radius: 99px`).
     - **Thông báo WebView trong Zalo / Messenger / Facebook (`GhiChuUngDung.tsx` — `.ud-note`):** Khi người dùng mở link lá số trực tiếp trong khung chat Zalo/Messenger (nơi WebView thường chặn tải ảnh PNG và in PDF), hộp nhắc `.ud-note` hiện rõ với vạch trái `var(--jade)` trên nền `var(--soft)` dễ đọc.
  5. **Xuất ảnh PNG lá số (`.xuat`) & Bản in A4 PDF (`in.css`, `in.ts`):**
     - Trong `in.css` (L13): đổi `--soft: #F6F4EF` (kem ngà cũ) sang `--soft: #EDF4F7` (sương lam cực nhạt sạch mắt trên nền giấy in trắng `#FFFFFF`), giữ chữ đen–lam đậm rõ nét khi in đen trắng lẫn xuất PDF màu.
     - Kiểm tra ảnh xuất PNG (`1662px` cho Tử Vi và `1440px` cho khay Bát Tự) lấy đúng màu nền Sáng `#E4EFF4` hoặc Tối `#0D141C`, không bị viền răng cưa hay mất chữ Hán.

---

### Gói R8 · Đồng Bộ Bộ Kiểm Tự Động, Nghiệm Thu 12 Cổng, Xuất HTML Độc Lập & Tài Liệu

- **Tệp sở hữu:** `web/scripts/kiem/*`, `web/scripts/xuat_standalone_alt.mjs`, `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html`, `PLAN.md`, `docs/BAN_GIAO.md`, `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md`, `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`.
- **Chi tiết cập nhật đồng bộ kịch bản kiểm (chỉ ở các câu assert gắn với cấu trúc Trang chủ mới):**
  1. `kiem_tuong_phan.mjs`: Thêm `--indigo` và `--jade` (ở chế độ Sáng dùng trên nền sáng, chế độ Tối dùng trên nền tối) vào mảng kiểm tĩnh `PAIRS` để khóa cứng chuẩn tương phản về lâu dài.
  2. `kiem_tuong_tac_tu_vi.mjs` (L144–172 & L190–196): Cập nhật câu kiểm Trang chủ từ *"3 thẻ `.alt-tool-card` + bàn phụ `.alt-mini-cell`"* sang *"2 thẻ Song Quyển `.book-card` + dải 3 tiện ích `.trio-cell` + dải 24 Tiết khí `.ecliptic-bar` + đồ hình Thiên Viên Địa Phương `.tb-nut` / `.tb-tam`"*, giữ nguyên 100% các câu kiểm trang `/tu-vi`, `/bat-tu`, Khai Môn, Ngăn công cụ nổi, Tải PNG, In PDF và Hỏi AI.
  3. `xuat_standalone_alt.mjs`: Gỡ vòng lặp chụp `.alt-mini-cell` cũ (L166–185) nếu Trang chủ đã bỏ khối bàn 4×4 lặp lại ở đáy; nhúng đầy đủ `nen-lam-ngoc-sang.webp` và `nen-lam-ngoc-toi.webp` dạng Data URI để tệp `alt_thien_ban_standalone.html` mở ngoại tuyến `file:///` hiện đầy đủ tranh thủy mặc ở cả hai chế độ Sáng/Tối.
  4. `chup_alt.mjs`: Chụp bộ ảnh bằng chứng ở đủ các khổ màn hình (`320px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `2048px`) × 2 chế độ Sáng/Tối bằng hồ sơ giả chuẩn.

---

## 5. Danh Mục 25 Tiểu Tiết & Ngóc Ngách Bắt Buộc Soát Trước Khi Báo Cáo Xong

Danh sách kiểm cuối đợt. Mục 01 còn một mã màu trong chú thích ngoài ranh giới R8. Mục 20 đã kiểm 404, lỗi kết quả, các tuyến Sắp có và trung chuyển trên bản dựng. Lỗi bố cục gốc đã rà mã, chưa kích hoạt trên trình duyệt.

- [ ] **01.** Không còn bất kỳ mã màu giấy ngà/nâu cũ nào (`#F1EFEB`, `#F3EDE2`, `#EAE4DA`, `#EBE3D4`, `#FBFAF8`, `#F6ECD6`, `#EADBBB`, `#F5EFE2`, `#F6F4EF`, `#2B1912`, `#16100B`, `#0E0C0A`) trong `web/src/`.
- [x] **02.** Không còn nút tua rua đỏ giả cổ (`.alt-btn-pri::before/::after`) ở bất kỳ độ rộng màn hình nào.
- [x] **03.** Toàn bộ `h1 em`, `h2 em` dùng sắc `var(--jade)` thanh nhã, không còn chữ nghiêng đỏ cuối câu.
- [x] **04.** Mũi tên SVG của thẻ `<select>` đã chuyển sang sắc Lam Khổng Tước (Sáng) / Ngân Trăng (Tối), không còn màu nâu `#463D35`.
- [x] **05.** Cỡ chữ của mọi `<input>` gõ chữ tự do (`#ten`, `#noi`, `#ma-vao`, `#hs-tim`, `#aiI`) đạt `>= 16px` trên điện thoại để iOS Safari không tự giật phóng to trang.
- [x] **06.** Ô nhập ngày sinh lúc mới mở trang để trống không bị viền đỏ; chỉ hiện viền đỏ khi bấm Lập mà thiếu hoặc dùng `:user-invalid` / `[aria-invalid="true"]`.
- [x] **07.** Hộp cảnh báo đổi múi giờ lịch sử Việt Nam `1947–1975` (`.mg-canh`) hiển thị đẹp ở cả Sáng & Tối.
- [x] **08.** Dòng nhắc *"Lập theo giờ Tý vì chưa rõ giờ sinh"* (`#gio-ty`) hiển thị rõ và bấm *"Nhập giờ sinh"* cuộn mượt đúng vị trí (`scroll-margin-top: 90px`).
- [x] **09.** Cổng mật khẩu `/vao` (màn đón khách đầu tiên trên Vercel) có khung thẻ Ấn Môn trang trọng, nút Hiện/Ẩn mã `>= 44×44px` và giữ nguyên phần `#hash` sau khi đăng nhập.
- [x] **10.** Hoạt cảnh Đại môn `KhaiMon` khoác gỗ sơn Lam Huyền + Ấn đứng `問天`, mở mượt lần đầu phiên, tự tắt hẳn khi bật `prefers-reduced-motion: reduce`.
- [x] **11.** Tranh nền Hero chế độ Tối giữ đúng bóng tùng màu mực trầm trên nền sương trăng (không đảo âm bản X-quang).
- [x] **12.** Mặt sau của 12 thẻ lật con giáp (`.cg-sau`) đã chuyển từ nâu đen sang Lam Khổng Tước và đạt tương phản chữ `>= 4,5:1`.
- [x] **13.** Hộp thoại `Chia sẻ` (`.cs-m`) khi bấm từ bên trong ngăn kéo phải `ThanhCongCuNoi` mở bật lên trên, không bị cắt khuất ở đáy màn hình thấp.
- [x] **14.** Hộp giải nghĩa sao `#tv-sao-pop` không tràn mép phải trên màn `1024px–1440px` và chuyển thành bottom-sheet gọn trên màn `<= 767px`.
- [x] **15.** Hộp phóng đại lá số 2× (`#zoom`) kéo/chụm mượt, bẫy phím `Tab` đúng chuẩn và đóng bằng `Escape` trả lại tiêu điểm.
- [x] **16.** Bốn thẻ sớ Bát Tự `.bt-tru` đã bỏ hẳn gradient kem vàng `#F5EFE2` / nâu `#1E1914`; sắc Hải Lam của hành Thủy tách biệt rõ khỏi màu khung trang.
- [x] **17.** Đã sửa lỗi biến `--nh-m-v` → `--nh-moc-v` ở cột *"Nên phát huy"* của khối Đúc kết Bát Tự (`bat-tu.css` L537).
- [x] **18.** Khung tiến độ AI tách bước Bát Tự (`.bt-dang`) hiển thị mượt cả khi đang chạy, tạm dừng lẫn khi gặp lỗi mạng (`.bt-loi`).
- [x] **19.** Thông báo mở trong trình duyệt nhúng Zalo / Messenger (`.ud-note`) hiển thị sạch sẽ trong menu Tải về.
- [ ] **20.** Các trang `404` (`not-found.tsx`), `error.tsx`, `global-error.tsx`, `/xem-hop`, `/thu-vien` và màn chuyển hướng `/ho-so/[ma]/[mon]` đều bọc `.alt-page` chuẩn, không vỡ chân trang.
- [x] **21.** `manifest.webmanifest`, `<meta name="theme-color">`, `<meta name="color-scheme">`, `favicon.ico`, `apple-icon.png` và ảnh chia sẻ link `og.png` đồng bộ 100% sang Lam Ngọc & Ấn đứng `問天`.
- [x] **22.** Tập con phông chữ Hán `noto-serif-sc-han-500.woff2` chứa đủ 100% chữ Hán xuất hiện trên giao diện mới và có dung lượng `< 30 KB` (0 gọi Google Fonts).
- [x] **23.** Ảnh tải về PNG của cả Tử Vi (`1662px`) và Bát Tự (`1440px`) sắc nét ở cả chế độ Sáng và Tối, tuân thủ tùy chọn *"Ẩn tên khi in và tải"*.
- [x] **24.** Bản in PDF A4 (`@media print`) nền trắng tinh, không dính lớp vân `body::after`, không cắt đôi thẻ trụ hay đoạn văn, tổng số trang Tử Vi `< 40` trang.
- [x] **25.** Toàn bộ 8 khổ màn hình (`320px`, `390px`, `540px`, `768px`, `1024px`, `1280px`, `1440px`, `2048px`) và mức phóng chữ `200%` không có bất kỳ thanh cuộn ngang nào (`scrollWidth <= clientWidth`).

---

## 6. Hợp Đồng DOM (Cấm Đổi Tên Selector) & 12 Cổng Kiểm Chứng Bắt Buộc

### 6.1 Các Selector hợp đồng phải giữ nguyên khi sửa JSX/CSS

- **Khung chung & Điều hướng:** `#khai-mon`, `.km-canh` (2), `.km-dinh` (20), `.km-vong-cua` (2), `.thm-b`, `.alt-mn a[aria-current="page"]`, `.alt-nav-act .alt-cta-vien[href="/ho-so"]`, `#menuB`, `#menuS`, `.bo-qua`, `#noi-dung`, `.pb`.
- **Biểu mẫu nhập & Hồ sơ:** `#nhap-lieu`, `[aria-label="Ngày sinh"]`, `[aria-label="Tháng sinh"]`, `[aria-label="Năm sinh"]`, `[aria-label="Giờ sinh"]`, `[aria-label="Phút"]`, `#ten`, `#noi`, `.phieu-more-btn`, `.sx`, `.tg`, `.ck`, `.go`, `#loi-nhap`, `.alt-canh-grid`, `.gio-r`, `.hs-dai-chip`, `#hs-tim`, `.alt-hs-item`, `.alt-hs-tools`, `.ds-x`, `.ds-bao`, `.ds-chan`.
- **Tử Vi (`/tu-vi`):** `#ket-qua`, `#gio-ty`, `#lcol`, `#fr`, `#ch`, `#ch .cell`, `.cell.is-life`, `svg.lines .ln`, `#tv-xem`, `.tv-sao-btn`, `#tv-sao-pop`, `.tv-sao-hanh`, `.tv-dai-12`, `.tv-tuhoa-4 .tv-th-box`, `.tv-hanh-muc`, `#lay2`, `#zoomB`, `#zoom`, `#chz`, `.zm-k`, `#taiB`, `.tai-m`, `[data-tai="png"]`, `[data-tai="in"]`, `#chepAiB`, `#rc`, `.tabs [role="tab"][data-tab]`, `details.fold`, `#hoi-ai`, `#hoiAiB`, `#aiI`, `.ai-o`, `.ai-h`, `.msg`, `.cc-le`, `.cc-pill-doc`, `.cc-ngan`, `.cc-backdrop`, `#in`, `.xuat`.
- **Bát Tự (`/bat-tu`):** `#ban`, `.bt-ban`, `.bt-tru`, `.bt-o`, `.bt-tg`, `.bt-nhan`, `.bt-khay`, `.bt-nh`, `.bt-tv-dai`, `.bt-tv-nien`, `.bt-tv-ng`, `.bt-v`, `.bt-luan`, `[data-che="cancu"]`, `[data-chuong]`, `.bt-chon`, `.bt-dang`, `.bt-loi`, `.bt-chay-ai`, `.bt-xk`.
- **Lịch pháp & Hệ thống:** `.alt-gio-o`, `.alt-sun-orb`, `.alt-cal-cell`, `.alt-doi-card`, `.alt-doi-res`, `.alt-doi-ck`, `.alt-viec-pills`, `.alt-muc-pill`, `.alt-note-box`, `.alt-xt-card`, `.alt-pp-card`, `.alt-pp-ver .pb`, `.loi-trang`, `.loi-lo`, `.vao-f`, `#ma-vao`, `#vao-loi`.

### 6.2 Quy trình chạy đủ 12 Cổng Kiểm Tự Động (Trong thư mục `web/`, máy chủ cổng `3100`)

Trước khi khởi động bản dựng cổng `3100`, dừng mọi tiến trình `node.exe` cũ đang giữ cổng `3100`:

```powershell
# Cổng 1: Kiểm chuẩn tiếng Việt giao diện
python -X utf8 ..\luan\chung\lint_chu.py src\chu\vi.ts

# Cổng 2: Kiểm kiểu TypeScript, ESLint và Bản dựng Production Next.js
npx.cmd tsc --noEmit -p .
npx.cmd eslint .
npm.cmd run build

# Cổng 3: Kiểm khớp từng byte bộ luận Python <-> TypeScript (50/50 vector Tử Vi & Bát Tự)
node scripts\tu-vi\kiem_khop_luan.mjs
node scripts\bat-tu\kiem_khop_luan.mjs
node scripts\bat-tu\kiem_khop.mjs

# Cổng 4: Kiểm tương phản tĩnh (178/178 cặp) & động trên DOM thật (Sáng & Tối, 1440px & 390px)
# (Bật máy chủ nền: npx.cmd next start -p 3100)
node scripts\kiem\kiem_tuong_phan.mjs dong

# Cổng 5 & 6: Kiểm tương tác Tử Vi trên CẢ Chromium VÀ WebKit (Safari engine)
node scripts\kiem\kiem_tuong_tac_tu_vi.mjs
$env:TRINH_DUYET="webkit"; node scripts\kiem\kiem_tuong_tac_tu_vi.mjs; Remove-Item Env:TRINH_DUYET

# Cổng 7 & 8: Kiểm tương tác Bát Tự trên CẢ Chromium VÀ WebKit (Safari engine)
node scripts\kiem\kiem_tuong_tac_bat_tu.mjs
$env:TRINH_DUYET="webkit"; node scripts\kiem\kiem_tuong_tac_bat_tu.mjs; Remove-Item Env:TRINH_DUYET

# Cổng 9: Kiểm 5 trang công cụ Mức 3 (/lich-van-nien, /chon-ngay-tot, /xem-tuoi, /ho-so, /phuong-phap)
node scripts\kiem\kiem_cong_cu_muc3.mjs

# Cổng 10: Kiểm hình học lá số 12 cung, đường nối dây ngoặc Bát Tự & Trợ năng (390px + zoom 200%)
node scripts\kiem\kiem_la_so_tu_vi.mjs
node scripts\kiem\kiem_duong_noi.mjs
node scripts\kiem\kiem_tro_nang.mjs

# Cổng 11: Kiểm hậu trường bảo mật, ẩn danh URL #, phông Hán < 30KB, 404/lỗi & In PDF A4 (< 40 trang)
node scripts\kiem\kiem_hau_truong.mjs
node scripts\kiem\kiem_in.mjs

# Cổng 12: Chụp bộ ảnh nghiệm thu đa thiết bị & Xuất + tự kiểm tệp HTML độc lập ngoại tuyến
node scripts\kiem\chup_alt.mjs
$env:BASE="http://localhost:3100"; node scripts\xuat_standalone_alt.mjs; Remove-Item Env:BASE
node scripts\kiem\kiem_standalone_alt.mjs
```

---

## 7. Sổ Nhật Ký Thực Thi Đa AI (Live Execution Log)

> **Hướng dẫn bắt buộc cho mọi AI tham gia:** Mỗi khi hoàn tất (hoặc tạm dừng) một gói việc `Rn`, hãy ghi nối một mục mới ngay bên dưới theo đúng khuôn mẫu sau — **tuyệt đối không xóa nhật ký của gói trước**:
>
> ```markdown
> ### [Gói R<n>] — <Tên gói> · <TRẠNG THÁI: CHỜ RÀ SOÁT / XONG / CẦN CHỈNH>
> - **AI thực hiện & Thời gian:** `<Tên/ID phiên AI>` · `<YYYY-MM-DD HH:mm +07:00>`
> - **Tệp đã tạo / sửa:** `<danh sách tệp>`
> - **Kết quả chạy kiểm & Số đo:** `<lệnh đã chạy + số cặp đạt/trượt, dung lượng tệp>`
> - **Ảnh chụp bằng chứng (nếu có):** `<đường dẫn ảnh Sáng/Tối · 1440px/390px>`
> - **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** `<ghi rõ mọi chỗ khác biệt hoặc vướng mắc>`
> - **Commit Git:** `<mã SHA ngắn hoặc "chưa commit">`
> ```

### [Khởi tạo Kế hoạch] — Lập Master Plan & Kiểm chứng trước hệ màu · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-07 17:16 +07:00`
- **Tệp đã tạo:** `docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md` (chưa đụng vào bất kỳ tệp mã nào trong `web/`).
- **Kết quả chạy kiểm & Số đo:** Đã chạy kiểm chứng toán học trước toàn bộ `174/174` cặp tương phản màu của `kiem_tuong_phan.mjs` (`87/87` Sáng Lam Ngọc Yên Vũ + `87/87` Tối Huyền Dạ Tinh Hà) đạt `0` lỗi WCAG AA; đã kết xuất xong 2 bản mẫu toàn trang Sáng/Tối và 2 tệp tranh nền gốc tại thư mục phiên điều phối.
- **Điểm lưu ý:** Kho hiện có 46 tệp của đợt Vòng 5–7 chưa commit; AI nào nhận **Gói R0** bắt buộc phải commit mốc Vòng 7 và lập nhánh `vong7-truoc-redesign` trước khi mở nhánh `redesign-lam-ngoc`.

### [Gói R0] — Lưu mốc Vòng 7 và chuẩn bị ảnh Lam Ngọc · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 18:10 +07:00`.
- **Tệp đã tạo / sửa:** Hai ảnh mẫu `docs/thiet_ke/anh_mau_lam_ngoc/preview_a_ket_hop_sang_full.png` và `docs/thiet_ke/anh_mau_lam_ngoc/preview_a_ket_hop_toi_v2_full.png`. Hai tranh nền `web/public/tranh/nen-lam-ngoc-sang.webp` và `web/public/tranh/nen-lam-ngoc-toi.webp`. Cập nhật Bảng 2.3 và Mục 7 trong tệp kế hoạch này.
- **Kết quả chạy kiểm & Số đo:** Git kiểm khoảng trắng đạt trên cả hai mốc đã lưu. Rà 51 tệp Vòng 5–7 cho kết quả 0 đường dẫn cấm và 0 dòng mới khớp mẫu khóa đã kiểm. Hai ảnh mẫu khớp từng byte với nguồn. Tranh WebP giải mã được, giữ khổ 1.376 × 768 px và qua kiểm bằng mắt. Sáng từ 226.008 xuống 84.256 byte, Tối từ 89.704 xuống 42.158 byte. Cả hai đạt ngưỡng 85.000 byte. `npx.cmd tsc --noEmit --incremental false -p .` và `npx.cmd eslint .` đạt. `node scripts/kiem/kiem_tuong_phan.mjs` trên hệ màu hiện tại đạt 87/87 cặp Sáng và 87/87 cặp Tối. `python -X utf8 ..\luan\chung\lint_chu.py src\chu\vi.ts` báo 5 lỗi chặn và 6 cảnh báo trong tệp chữ khớp mốc Vòng 7.
- **Ảnh chụp bằng chứng:** Hai ảnh mẫu toàn trang Sáng và Tối v2 ở khổ thiết kế 1.440 px, tệp PNG 2.880 × 2.918 px, lưu tại [thư mục ảnh mẫu](anh_mau_lam_ngoc/).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Mốc Git gồm 46 tệp đã theo dõi và 5 tệp mới của Vòng 5–7. Bản kế hoạch được lưu trên nhánh thiết kế lại. Chuyển 5 lỗi soát chữ từ mốc Vòng 7 cho phiên Điều phối vì tệp chữ nằm ngoài ranh giới R0. Các mốc Git hiện ở máy cục bộ.
- **Commit Git:** Mốc Vòng 7 `20c4544` trên `main` và nhánh lưu `vong7-truoc-redesign`. Ảnh R0 `e1a93ea` trên `redesign-lam-ngoc`.

### [Gói R1] — Hệ màu Lam Ngọc, Ngũ hành và kiểu điều khiển dùng chung · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 18:17 +07:00`.
- **Tệp đã tạo / sửa:** `web/src/styles/alt-theme.css`, `web/src/styles/ngu-hanh.css`, `web/src/styles/alt-base.css` và phần đầu `web/src/styles/alt.css`. Cập nhật Bảng 2.3 và Mục 7 trong tệp kế hoạch này.
- **Kết quả chạy kiểm & Số đo:** Hai bảng màu khớp từng dòng với Mục 3.2 và 3.3. `node scripts/kiem/kiem_tuong_phan.mjs` đạt 87/87 cặp Sáng và 87/87 cặp Tối. Thanh cuộn đạt 3,65:1 (Sáng) và 3,57:1 (Tối). Kiểm trên bản dựng bằng Chromium đạt 4/4 tổ hợp Sáng/Tối tại 390 và 1.440 px, gồm màu hệ thống, nền, bôi đen chữ, độ đục lớp vân, màu ấn thanh đầu, nút 4 px và ô Hỏi AI 16 px trên điện thoại. `tsc`, `eslint`, `npm.cmd run build` và `git diff --check` đạt. Bản dựng báo cảnh báo `metadataBase`. `lint_chu.py` báo 5 lỗi chặn và 6 cảnh báo đã thấy ở mốc Vòng 7.
- **Ảnh chụp bằng chứng:** Đối chiếu với [hai ảnh mẫu Sáng/Tối của R0](anh_mau_lam_ngoc/). Kết quả R1 ghi theo phép kiểm trực tiếp trên Chromium.
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Phần `alt.css` từ thanh đầu trở đi khớp mốc trước R1. R2 phụ trách hình học ấn đứng, màu ấn riêng trong Khai Môn và siêu dữ liệu. R7 phụ trách các quy tắc riêng của biểu mẫu, ngăn công cụ và trang tiện ích, gồm các chỗ ghi đè màu ô đánh dấu hoặc bo góc nút trong `alt.css`.
- **Commit Git:** `b4d28f8` trên `redesign-lam-ngoc`.

### [Rà soát Điều phối] — Nghiệm thu Gói R0 & R1 · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-07 18:20 +07:00`.
- **Kết quả kiểm độc lập:** Xác nhận đủ nhánh `vong7-truoc-redesign` (`20c4544`) và `redesign-lam-ngoc` (`a94a7aa`), kho làm việc sạch; 2 tranh WebP đạt ngưỡng (`84.256 B` và `42.158 B`); `kiem_tuong_phan.mjs` đạt `87/87` Sáng + `87/87` Tối; `tsc` và `eslint` `0` lỗi; ranh giới tệp R1 sạch tuyệt đối (đã gỡ toàn bộ nút tua rua đỏ ở `alt.css` L1–101).
- **Quyết định mở khóa:** Chuyển **R0** và **R1** sang `XONG`. Mở khóa cho **R2** và **R3** chạy song song ngay lập tức; 5 lỗi tồn đọng của `lint_chu.py` trên `src/chu/vi.ts` từ mốc Vòng 7 sẽ được dọn dứt điểm ở `R8` (hoặc bởi phiên Điều phối).

### [Gói R2] — Ấn đứng, thanh đầu một tầng, Khai Môn và cổng vào · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 19:18 +07:00`.
- **Tệp đã tạo / sửa:** `AnTrien.tsx`, `ThanhDau.tsx`, `KhaiMon.tsx`, `NhapMa.tsx`, `vao/page.tsx`, `theme.ts`, `layout.tsx`, `manifest.ts`, `alt.css` (các khối thanh đầu, chân trang, cổng vào và Khai Môn), `phong_han.mjs`, `bieu_tuong.mjs`, `favicon.ico`, `icon.png`, `apple-icon.png`, `public/bieu-tuong/icon-192.png`, `public/bieu-tuong/icon-512.png`, `public/og.png` và tệp kế hoạch. Tệp phông sinh lại trùng từng byte với bản trong Git.
- **Kết quả chạy kiểm & Số đo:** TypeScript, ESLint, bản dựng Next.js và `git diff --check` đạt. Tương phản tĩnh đạt 87/87 cặp Sáng và 87/87 cặp Tối. Kiểm trên Chromium đạt 18/18 tổ hợp (9 khổ × 2 chế độ) cho thanh đầu cao 74 px, nút đổi màu, huy hiệu tiết khí và ngăn kéo theo khổ. Cổng vào qua kiểm trên cả Sáng và Tối: nút Hiện/Ẩn tối thiểu 44 × 44 px, ô mã 16 px, báo mã thiếu hoặc sai, giữ phần `#` qua đăng nhập. Khai Môn có 2 cánh, 20 đinh, 2 vòng cửa, mở một lần mỗi phiên và ẩn khi giảm chuyển động. Tập phông có 108/108 chữ, 21.236 byte và 0 lượt tải phông Google khi mở trang. Manifest và 6 tệp biểu tượng/ảnh qua kiểm, ảnh Open Graph đúng 1.200 × 630 px. Tương tác Tử Vi đạt 46/46 trên Chromium trong chế độ trả lời mẫu của Hỏi AI.
- **Ảnh chụp bằng chứng:** [Thanh đầu Sáng 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r2/thanh-dau-sang-1440.png>), [thanh đầu Tối 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r2/thanh-dau-toi-1440.png>), [cổng vào Sáng 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r2/cong-vao-sang-390.png>) và [cổng vào Tối 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r2/cong-vao-toi-390.png>).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Phép kiểm B7 hiện đạt 6/7 vì vẫn đòi màu Tối `#0E0C0A`. Trình duyệt đã xác nhận mã mới `#0D141C` và chỉ một thẻ `theme-color` sau khi đổi chế độ. Chuyển cập nhật câu kiểm B7 cho R8 cùng 5 lỗi chặn và 6 cảnh báo soát chữ từ Vòng 7. Màu và đồng bộ thẻ meta của trang lỗi gốc theo phần R7. Căn cứ phạm vi CSS theo tên khối vì R1 đã làm dịch số dòng.
- **Commit Git:** `2b65552` trên `redesign-lam-ngoc`.

### [Rà soát Điều phối] — Nghiệm thu Gói R2 · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-07 19:45 +07:00`.
- **Kết quả kiểm độc lập:** Kho làm việc sạch trên `redesign-lam-ngoc` (`2b65552`, nhật ký `30fa5ef`), toàn bộ 18 tệp thay đổi nằm trọn trong ranh giới R2. Đã rà trực tiếp mã `AnTrien.tsx` (ấn đứng `32×46`, chữ `問天`), `ThanhDau.tsx` (1 tầng `74px`, huy hiệu tiết khí, ngăn kéo `#menuS` giữ đủ thông tin âm lịch/Hoàng Đạo), `NhapMa.tsx` & `vao/page.tsx` (`.alt-page` + `.khung-kep.vao-the` + `AnTrien size={62}` + nút Hiện/Ẩn `>= 44×44px`, ô nhập `16px`), `theme.ts` (`#E4EFF4` / `#0D141C`), `layout.tsx` (`metadataBase`, `colorScheme: "light dark"`). Phông `noto-serif-sc-han-500.woff2` đạt `21.236 B` (`< 30 KB`, `108/108` chữ, `0` Google Fonts); đủ 6 tệp biểu tượng (`favicon.ico`, `icon.png`, `apple-icon.png`, `icon-192.png`, `icon-512.png`, `og.png` `1200×630`). Chạy độc lập: `kiem_tuong_phan.mjs` đạt `87/87` Sáng + `87/87` Tối (`174/174`), `tsc --noEmit` và `eslint .` đều `0` lỗi.
- **Quyết định mở khóa:** Chuyển **R2** sang `XONG`. Đồng ý chuyển câu kiểm `B7` (`#0E0C0A` → `#0D141C` trong `kiem_hau_truong.mjs`) sang **R8** cùng 5 lỗi `lint_chu.py` tồn đọng từ Vòng 7. Chính thức mở khóa **R3, R4, R5, R6, R7** chạy song song (lưu ý `R5` và `R6` chỉ bắt đầu sau khi có ảnh kiểm mắt từ `R3`).

### [Gói R3] — Bốn ảnh xem trước Tử Vi và Bát Tự · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 20:04 +07:00`.
- **Tệp đã tạo / sửa:** Bốn ảnh PNG `preview_tuvi_sang.png`, `preview_tuvi_toi.png`, `preview_battu_sang.png`, `preview_battu_toi.png` trong `docs/thiet_ke/anh_mau_lam_ngoc/`. Cập nhật Bảng 2.3 và Mục 7 trong tệp kế hoạch.
- **Kết quả chạy kiểm & Số đo:** `npm.cmd run build` đạt. Chromium chụp đủ 4/4 tổ hợp Sáng/Tối ở chiều ngang 1.440 px. Kiểm 0 lỗi trang, 0 phản hồi HTTP lỗi và 0 tràn ngang. Hai ảnh Tử Vi `1440 × 6208`, lần lượt 1.193.988 và 1.200.203 byte, có 12 cung, 13 thẻ chương và toàn bộ nội dung chương Tổng quan. Hai ảnh Bát Tự `1440 × 4010`, lần lượt 985.502 và 981.957 byte, có 4 trụ, 5 hành và vòng Ngũ hành. Cả bốn PNG giải mã được và khớp SHA-256 với bản chụp đã kiểm. Bộ kiểm tương phản tĩnh của bảng màu nền tảng đạt 174/174 cặp.
- **Ảnh chụp bằng chứng:** [Tử Vi Sáng](anh_mau_lam_ngoc/preview_tuvi_sang.png), [Tử Vi Tối](anh_mau_lam_ngoc/preview_tuvi_toi.png), [Bát Tự Sáng](anh_mau_lam_ngoc/preview_battu_sang.png) và [Bát Tự Tối](anh_mau_lam_ngoc/preview_battu_toi.png).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Chụp bản dựng `30fa5ef` bằng hồ sơ giả chuẩn của hai môn. Lớp màu theo R5–R7 chỉ được nạp trong phiên chụp. Thanh đầu đặt ở đầu ảnh và thanh công cụ nổi được ẩn để thấy rõ nội dung các khối. Tử Vi dừng sau chương Tổng quan ở chế độ Từng cung. Bát Tự dừng sau Khối Ngũ hành. Khi đối chiếu R5 và R6, có thể nhìn trực tiếp vạch Chu Sa của cung Mệnh và trụ Ngày, nền băng ngọc của bốn thẻ sớ và sắc Hải Lam riêng của hành Thủy.
- **Commit Git:** `2b43a29` trên `redesign-lam-ngoc`.

### [Rà soát Điều phối] — Nghiệm thu Gói R3 · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-07 20:45 +07:00`.
- **Kết quả kiểm độc lập:** Kho làm việc sạch trên `redesign-lam-ngoc` (`2b43a29`, nhật ký `d11041e`), ranh giới tệp R3 sạch tuyệt đối (chỉ 4 ảnh PNG trong `docs/thiet_ke/anh_mau_lam_ngoc/` + tệp kế hoạch). Đã kiểm mắt trực tiếp cả 4 ảnh (`preview_tuvi_sang.png`, `preview_tuvi_toi.png`, `preview_battu_sang.png`, `preview_battu_toi.png`):
  - Bảng màu Lam Ngọc Yên Vũ (Sáng) & Huyền Dạ Tinh Hà (Tối) nhất quán 100%, sạch hoàn toàn nền ngà ấm (`#FBF8F2`, `#F5EFE2`) và nâu bùn (`#16100B`, `#1E1914`), không tràn ngang hay cắt chữ.
  - Bàn 12 cung Tử Vi, 13 tab chương, 4 thẻ sớ Tứ Trụ (vạch đỉnh Chu Sa ở cung Mệnh & trụ Ngày), sắc Hải Lam riêng cho hành Thủy và vòng tròn Ngũ hành đều sắc nét, tách bạch tốt trên cả Sáng lẫn Tối.
- **Lưu ý tinh chỉnh chuyển tiếp sang R5 & R7 (không chặn R3):**
  1. **Cho R5 (`alt-tu-vi.css` Tối):** Nhích sáng nhẹ các nhãn phụ cỡ nhỏ nhất trong ô cung (dòng `Tiểu hạn ...` ở đáy ô và mốc tuổi góc trên) để đọc rõ hơn trên màn hình độ sáng thấp.
  2. **Cho R7 (`FormMonRieng.tsx` / `alt.css`):** Các liên kết phụ trong biểu mẫu như `+ Ghi nơi sinh`, `Nơi sinh / Múi giờ`, `Xem thử tứ trụ mẫu` ở ảnh chụp bản `30fa5ef` vẫn còn màu đỏ cũ — khi làm R7 nhớ chuyển về `var(--jade)` / `var(--indigo)` theo nguyên tắc "Màu luôn có nghĩa" (Mục 3.1).
- **Quyết định mở khóa:** Chuyển **R3** sang `XONG`. Chính thức mở khóa toàn bộ 4 gói thi công chính **R4, R5, R6, R7**.

### [Gói R4] — Trang chủ Lam Ngọc và Thiên Viên Địa Phương · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 21:49 +07:00`.
- **Tệp đã tạo / sửa:** `TrangChu.tsx`, `ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css`, các khối CSS trang chủ cũ trong `alt.css`, chỗ nạp CSS ở `layout.tsx` và `global-error.tsx`, cùng tệp kế hoạch. Gỡ `ThienBanSvg.tsx` sau khi thay đồ hình. Kiểu khung lịch dùng chung tiếp tục ở `alt.css`.
- **Kết quả chạy kiểm & Số đo:** TypeScript, ESLint, bản dựng Next.js và 174/174 cặp tương phản tĩnh đều đạt. Kiểm trang chủ trên Chromium đạt 18/18 tổ hợp Sáng/Tối ở 9 khổ từ 320 đến 2.048 px, cùng mức phóng chữ 200%. Đủ 72 vạch, 7 sao Bắc Đẩu, 12 nút địa chi, 7 tiết khí lân cận, 2 thẻ sách, 3 tiện ích, 12 canh giờ và 12 thẻ con giáp. Chuột, chạm, Tab, Enter và Escape qua kiểm. Đạt 48/48 lượt lật thẻ, 0 chữ dưới ngưỡng WCAG AA trong bốn tổ hợp kiểm động và cả hai trạng thái thẻ. Năm tuyến đích mở được. Khi tải lần đầu chỉ yêu cầu tranh của chế độ đang dùng. LCP cục bộ ở bốn ảnh từ 320 đến 684 ms, CLS ở 390 px bằng 0 và ở 1.440 px từ 0,00071 đến 0,00075.
- **Ảnh chụp bằng chứng:** [Sáng 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r4/trang-chu-sang-1440.png>), [Tối 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r4/trang-chu-toi-1440.png>), [Sáng 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r4/trang-chu-sang-390.png>) và [Tối 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r4/trang-chu-toi-390.png>).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Đo trực tiếp trên tranh ở khổ 1.440 px, chữ chính và dòng dẫn đạt ít nhất 13,14:1. Ở chế độ Sáng, chữ nhấn Lam Ngọc đạt 5,82:1 và nhãn Hổ Phách đạt 7,06:1, đạt AA nhưng dưới mục tiêu 10:1 nếu áp ngưỡng đó cho mọi chữ. CLS trên máy tính còn một phần nhỏ lúc đổi phông hoặc cập nhật lịch. R8 tiếp nhận câu kiểm cũ còn tìm ba thẻ công cụ và bàn minh họa 4×4, đồng thời cập nhật bản HTML ngoại tuyến.
- **Commit Git:** `b34b174` trên `redesign-lam-ngoc`.

### [Gói R5] — Trang Tử Vi, bàn lá số và tờ sách Lam Ngọc · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 22:39–22:54 +07:00`.
- **Tệp đã tạo / sửa:** `web/src/styles/alt-tu-vi.css`, `web/src/components/tuvi/PopoverSao.tsx`, `web/src/components/tuvi/TrangTuVi.tsx` và tệp kế hoạch.
- **Kết quả chạy kiểm & Số đo:** TypeScript, ESLint, bản dựng Next.js và 174/174 cặp tương phản tĩnh đạt. Chromium đạt 32/32 phép tương tác thuộc trang Tử Vi. Kiểm 70 tổ hợp ô cung (7 lá số giả × 5 khổ × 2 chế độ) cho kết quả 0 chữ bị cắt, 0 ô tràn và 0 vùng chạm dưới 44 px. Kiểm bổ sung ở 390 px cho cả Sáng và Tối xác nhận mở ở 2×, chụm hai ngón lên 2,5×, kéo ngang 90 px, Escape trả tiêu điểm về nút mở. Thẻ sao viền 10 px vừa khung 1.440 px và chuyển thành ngăn đáy ở 390 px. Bản in Sáng và Tối đều 29 trang, dưới ngưỡng 40 trang. Mục gập Tam phương tứ chính vẫn đứng đầu.
- **Ảnh chụp bằng chứng:** Lá mẫu [Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/la-mau-sang.png>) và [Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/la-mau-toi.png>). Bàn lá số [Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/ban-la-so-sang.png>) và [Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/ban-la-so-toi.png>). Điện thoại 390 px có [ngăn sao Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/ngan-sao-390-sang.png>), [ngăn sao Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/ngan-sao-390-toi.png>) và [phóng to Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r5/phong-to-390-toi.png>).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Chỉnh sáng nhẹ mốc tuổi và dòng Tiểu hạn trong chế độ Tối. Ảnh cắt riêng bàn lá số ẩn thanh đầu để quan sát đủ các cung. Phiên kiểm chạy trên Chromium và bỏ khối kiểm trang chủ cũ trong bộ kiểm tương tác Tử Vi ngay lúc chạy, giữ tệp kiểm nguyên trạng cho R8. `lint_chu.py` vẫn báo 5 lỗi chặn và 6 cảnh báo tồn từ Vòng 7 trong `vi.ts`, đã giao R8.
- **Commit Git:** `e7ef4e9` trên `redesign-lam-ngoc`.

### [Gói R6] — Trang Bát Tự, bốn trụ và trạng thái bài luận Lam Ngọc · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 22:39–22:54 +07:00`.
- **Tệp đã tạo / sửa:** `web/src/styles/bat-tu.css` và tệp kế hoạch.
- **Kết quả chạy kiểm & Số đo:** TypeScript, ESLint, bản dựng Next.js và 174/174 cặp tương phản tĩnh đạt. Chromium đạt 79/79 phép tương tác sau khi ổn định hai thao tác cuộn và chạm trong phiên kiểm. Hình học đường nối và ngưỡng tương phản 3:1 đạt 70/70 ca (5 lá số giả × 7 khổ × 2 chế độ). Kiểm khung xương tải, hộp tiến độ, tạm dừng và tiếp tục, lỗi và Thử lại, giải thích ô và đường nối, làm sáng hai chiều, mốc sự kiện lưu qua tải lại. Ở 390 px, nút Tiếp tục nằm trong khung và khôi phục đúng 1/10 chương qua API giả lập. Bản in mẫu Sáng và Tối đều 26 trang, Bài nền hồ sơ giả mới 17 trang.
- **Ảnh chụp bằng chứng:** Bàn bốn trụ [Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/ban-bon-tru-sang.png>) và [Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/ban-bon-tru-toi.png>). [Khung tải Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/khung-tai-sang.png>), [tiến độ Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/tien-do-toi.png>), [lỗi Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/loi-toi.png>) và [tiếp tục ở 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r6/tam-dung-toi-390.png>).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Bản kiểm tương tác nguyên trạng đạt 78/79, với phép rê sợi chỉ hoặc phép chọn chip trên điện thoại thay đổi theo thời điểm cuộn và con trỏ. Khi chạy lại, chờ cuộn xong trước khi rê trên máy tính, dùng sự kiện chạm cho chip trên điện thoại. Gói R8 tiếp nhận thay đổi tệp kiểm. Hai gói chạy bằng Chromium, dùng hồ sơ giả. Luồng Bát Tự chờ Python cục bộ và giả lập bước AI. Kiểm WebKit thuộc đợt kiểm tổng thể R8.
- **Commit Git:** `5669c11` trên `redesign-lam-ngoc`.

### [Gói R7] — Khung tiện ích, ngăn công cụ và xuất lá số Lam Ngọc · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 22:55–23:08 +07:00`.
- **Tệp đã tạo / sửa:** `web/src/styles/alt.css`, `web/src/styles/in.css`, `web/src/components/khung/ThanhCongCuNoi.tsx`, `web/src/components/khung/KetQua.tsx`, `web/src/app/error.tsx`, `web/src/app/global-error.tsx`, `web/src/app/not-found.tsx`, `web/src/app/lap-la-so/page.tsx` và tệp kế hoạch.
- **Kết quả chạy kiểm & Số đo:** Next.js build, TypeScript, ESLint và 174/174 cặp tương phản tĩnh đạt. Chromium đạt 22/22 phép kiểm năm tiện ích và 19/19 phép kiểm hậu trường nhóm A4, B2, B8, B9. Tám tuyến tiện ích và trang hệ thống × tám khổ 320–2.048 px × hai chế độ đạt 128/128 tổ hợp không tràn ngang. Thêm 32 phép kiểm khi tăng cỡ chữ gốc lên 200% tại 390 và 1.440 px. Chia sẻ mở lên trên và Escape đóng từng lớp ở 6/6 tổ hợp, nhỏ nhất 320 × 450 px. Cảnh báo hiện với 3/3 chuỗi nhận diện Zalo, Messenger, Facebook. Thử xóa, hoàn tác, hết hạn 10 giây, chặn lưu, tìm không thấy và đổi rồi hoàn lại giờ sinh đều đạt. Bốn PNG mẫu đúng bề ngang 1.662 px (Tử Vi) và 1.440 px (Bát Tự), đúng màu điểm ảnh nền `#E4EFF4` / `#0D141C`. Kiểm 228 cặp nhãn trong bản dựng ảnh cho kết quả 0 chồng chữ. PDF nền trắng, Tử Vi 29 trang ở cả hai chế độ, Bát Tự 26 trang và Bài nền 17 trang.
- **Ảnh chụp bằng chứng:** [Chọn ngày tốt Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/chon-ngay-tot-sang-1440.png>), [cảnh báo múi giờ Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/mui-gio-sang.png>), [hoàn tác Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/hoan-tac-toi.png>), [trang 404 Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/kiem-r7-khong-co-sang-390.png>), [trang lỗi Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/loi-trang-toi-390.png>), [Chia sẻ Tối ở 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/chia-se-ngan-keo-toi-390.png>) và [cảnh báo Zalo Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/webview-zalo-toi.png>). PNG xuất trực tiếp [Tử Vi Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/tu-vi-sang.png>), [Tử Vi Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/tu-vi-toi.png>), [Bát Tự Sáng](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/bat-tu-sang.png>) và [Bát Tự Tối](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r7/bat-tu-toi.png>).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Đã dành thêm chỗ cho nhãn sao, dòng Tiểu hạn, đầu ảnh Bát Tự, Trường sinh và các nhãn Ngũ hành trong bản sao dùng để xuất PNG. Đã kích hoạt lỗi trang kết quả qua ca thử có sẵn. Trang lỗi gốc được kiểm qua bản dựng và mã giao diện, chưa mô phỏng lỗi layout gốc. Các kiểm tra WebView dùng chuỗi nhận diện trong Chromium. Kiểm WebKit và 5 lỗi chặn cùng 6 cảnh báo tiếng Việt tồn từ Vòng 7 thuộc R8.
- **Commit Git:** `ac53042` trên `redesign-lam-ngoc`.

### [Rà soát Điều phối] — Nghiệm thu Gói R4, R5, R6 & R7 · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-07 23:22 +07:00`.
- **Kết quả kiểm độc lập:** Kho làm việc sạch trên `redesign-lam-ngoc` (`HEAD = d640c53`, 18 tệp thay đổi gọn trong ranh giới R4–R7). Chạy độc lập: `kiem_tuong_phan.mjs` đạt `174/174` (`87/87` Sáng + `87/87` Tối), `tsc --noEmit` `0` lỗi, `eslint .` `0` lỗi. Đã rà mã nguồn (`ThienVienDiaPhuongSvg.tsx`, `ThanhCongCuNoi.tsx`, `in.css`, `error.tsx`, `not-found.tsx`) và kiểm mắt 10 ảnh bằng chứng đại diện cả 4 gói R4–R7:
  - **R4 (`b34b174`):** Đủ 4 khối Trang chủ Lam Ngọc (Hero Thiên Viên Địa Phương + 24 Tiết khí, Song Quyển + Tam Điệp, Nhật lịch 12 canh giờ, 12 thẻ linh thú), đã gỡ sạch bàn 4×4 trùng ở cuối trang; bản `390px` gọn, không tràn ngang.
  - **R5 (`e7ef4e9`):** Bàn Tử Vi 12 cung Tối rõ nét (mốc tuổi đại hạn đọc tốt), ngăn sao `390px` chuyển thành bottom sheet sắc nét, không cắt mép.
  - **R6 (`5669c11`):** 4 thẻ sớ Tứ Trụ băng ngọc sạch hoàn toàn gradient be/nâu cũ, trụ Ngày nhấn Chu Sa rõ, hộp tạm dừng/tiếp tục AI ở `390px` gọn đẹp.
  - **R7 (`ac53042`):** Tiện ích Chọn ngày tốt sạch, hộp Chia sẻ trong ngăn kéo `390px` mở lên trên không bị cắt mép, PNG xuất trực tiếp sắc nét `0` chồng chữ, `in.css` đổi `--soft: #EDF4F7`, `error.tsx` & `not-found.tsx` đã bọc `.alt-page`.
- **2 vết màu cũ rất nhỏ còn sót trong `web/src/styles/alt.css` (không chặn R4–R7, giao dọn dứt điểm trong R8):**
  1. `web/src/styles/alt.css` L275–293 (`.alt-gio-o.is-now` dùng chung cho `/lich-van-nien`): Trang chủ đã ghi đè bằng `.alt-home .alt-gio-o.is-now`, nhưng `/lich-van-nien` vẫn đang kế thừa nền đỏ `var(--son)` / `#FBF8F2` ở Sáng và nền nâu `#2D2213` / `#F3E2C0` ở Tối → đồng bộ sang Lam Khổng Tước (`var(--c-btn-dark)` / `var(--c-btn-dark-fg)`) như Trang chủ.
  2. `web/src/styles/alt.css` L491–492 & L553–562 (`.alt-hb-tv .c.is-menh`, `.alt-hb-tru.is-chu`): đổi mã cứng `#9A2A1E` và `rgba(154,42,30,.32)` sang `var(--son)` và `rgba(var(--son-rgb),.32)`.
- **Quyết định mở khóa:** Chuyển toàn bộ **R4, R5, R6, R7** sang `XONG`. Chính thức mở khóa **Gói R8 (Gói cuối cùng)** — đồng bộ bộ kiểm Playwright (gồm `B7`, `kiem_tuong_tac_tu_vi.mjs`, `kiem_bat_tu.mjs`), dọn 5 lỗi `lint_chu.py` ở `vi.ts` + 2 vết màu nhỏ `alt.css` ở trên, chạy đủ 12 cổng kiểm (Chromium + WebKit), xuất lại `alt_thien_ban_standalone.html` và cập nhật tài liệu trước khi duyệt hợp nhất về `main`.

### [Gói R8] — Nghiệm thu Lam Ngọc và bản HTML ngoại tuyến · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-07 23:29–23:41 +07:00`.
- **Tệp đã tạo / sửa:** Bộ kiểm trong `web/scripts/kiem/`, `web/scripts/xuat_standalone_alt.mjs`, `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html`, hai tệp được Điều phối giao bổ sung `web/src/chu/vi.ts` và `web/src/styles/alt.css`, cùng `PLAN.md`, `BAN_GIAO.md`, tài liệu chuyển giao 03, 07 và tệp kế hoạch.
- **Kết quả chạy kiểm & Số đo:** Đã chạy đủ 12 cổng theo Mục 6.2. Soát chữ còn 0 lỗi chặn, 4 cảnh báo. TypeScript, ESLint và bản dựng đạt. Hai bộ luận đạt 50/50 vector mỗi môn và bộ tính Bát Tự đạt 4/4 ca giả, khớp từng byte. Tương phản đạt 178/178 cặp tĩnh và 60/60 ca động. Tương tác Chromium và WebKit đều đạt Tử Vi 46/46, Bát Tự 79/79. Tiện ích 22/22, hình học Tử Vi 70 ca ô cung và 10 ca đường nối, hình học Bát Tự 70/70, trợ năng 0 lỗi trong bộ kiểm. Hậu trường 111/111, phông Hán 21.236 byte và danh sách 107 chữ khớp dải Unicode công bố. PDF Tử Vi 29 trang, Bát Tự 26 trang và Bài nền 17 trang. Chụp 240 ảnh ở tám khổ 320–2.048 px, hai chế độ, 0 lỗi và 0 tràn ngang. Bản HTML 4.041.438 byte, SHA-256 `d61a7966fcb881c20794e791defe7de2611dbc77296331b3eb37c0df002ccb55`. Chromium kiểm `file:///` khi ngắt mạng đạt 4/4 tổ hợp, cả hai ảnh WebP khớp tệp đã duyệt, đổi chế độ được và không phát sinh yêu cầu mạng.
- **Ảnh chụp bằng chứng:** [Trang chủ Sáng 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/anh/alt_390_sang_trang_chu.png>), [Trang chủ Tối 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/anh/alt_1440_toi_trang_chu.png>), [Tử Vi Tối 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/anh/alt_1440_toi_tu_vi_full.png>), [Bát Tự Sáng 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/anh/alt_1440_sang_bat_tu_full.png>), [HTML ngoại tuyến Tối 390 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/offline/ngoai-tuyen-390-toi.png>) và [HTML ngoại tuyến Sáng 1.440 px](<C:/Users/admin/.codex/visualizations/2026/12/07/01a2502b-b940-7862-8ecd-68ae38bab994/r8/offline/ngoai-tuyen-1440-sang.png>). Xem [bản HTML](phuong_an/alt_thien_ban_standalone.html).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Dải đủ 24 tiết theo lịch và hiển thị 7 tiết lân cận theo thiết kế R4 đã duyệt. WebKit trên Windows báo lỗi nội bộ khi thử mở `file:///`. Hai bộ kiểm tương tác trên bản dựng HTTP vẫn đạt bằng WebKit. WebView được mô phỏng qua chuỗi nhận diện. Hộp lỗi của trang kết quả và 404 đã được kích hoạt thật, lỗi ở bố cục gốc được rà mã và dựng. Mã màu cũ chỉ còn trong chú thích tại `TrangBatTu.tsx` ngoài ranh giới R8. Bản HTML chứa dữ liệu giả và các trạng thái xem thử đã nhúng. Nhánh đang chờ Điều phối duyệt hợp nhất.
- **Commit Git:** `5be756a` trên `redesign-lam-ngoc`.

### [Rà soát Điều phối] — Nghiệm thu Gói R8 (Toàn dự án 9/9 gói `XONG`) · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-08 16:44 +07:00`.
- **Kết quả kiểm độc lập:** Kho làm việc sạch trên `redesign-lam-ngoc` (`5be756a`, nhật ký `72defbe`). Xác nhận đã dọn sạch 2 vết màu cũ trong `web/src/styles/alt.css` (`0` khớp `#2D2213`/`#F3E2C0`/`#FBF8F2`/`#9A2A1E`). Chạy độc lập 7/7 kiểm tra cốt lõi đều **ĐẠT**:
  - `lint_chu.py src/chu/vi.ts`: `chan=0`, `canh_bao=4` (đã xóa sạch 5 lỗi chặn từ Vòng 7).
  - `kiem_tuong_phan.mjs`: **178/178** (`89/89` Sáng + `89/89` Tối).
  - `tsc --noEmit` và `eslint .`: **0 lỗi**.
  - `tu-vi/kiem_khop_luan.mjs`: **50/50** vector khớp từng byte (SHA-256 `15/15`, `3.809` căn cứ `thiếu=0`).
  - `bat-tu/kiem_khop_luan.mjs`: **50/50** vector khớp từng byte (`chipMin=96.61%`, TB `4.98 ms`).
  - `alt_thien_ban_standalone.html`: `4.041.438 B`, SHA-256 `d61a7966fcb881c20794e791defe7de2611dbc77296331b3eb37c0df002ccb55` khớp tuyệt đối.
- **Kết luận tổng dự án:** Toàn bộ **9/9 gói (`R0 → R8`) đã hoàn tất và qua nghiệm thu độc lập**. Nhánh `redesign-lam-ngoc` đã sẵn sàng chờ Vương Nguyễn mở kiểm thử bản HTML độc lập (hoặc xem trực tiếp) và xác nhận hợp nhất về `main` / đẩy lên Vercel.

### [Phản hồi Người dùng & Đổi hướng sang Nghiên cứu Độc lập R9 & R10] · `ĐÃ CẬP NHẬT KẾ HOẠCH`
- **Thời gian:** `2026-12-08 17:27 +07:00` (theo yêu cầu trực tiếp của Vương Nguyễn).
- **Bối cảnh cốt lõi:** Vương Nguyễn **ưng hệ màu Lam Ngọc Yên Vũ (Sáng) & Huyền Dạ Tinh Hà (Tối v2)**, nhưng **chưa hài lòng với cách đang đổ màu, phân tầng chiều sâu, xử lý khoảng trống hai biên và độ chỉn chu tiểu tiết trên tổng thể toàn trang web** (đặc biệt lộ rõ qua 3 ảnh chụp thực tế: nền ngoài Hero mục 1 bị xanh trơn phẳng thiếu chiều sâu; mục lục chương chế độ Đọc liền `/tu-vi` bị vỡ lưới 42 cột trong hộp `196px`; ô lọc & huy hiệu ở `/chon-ngay-tot` và `/xem-tuoi` bị phủ nền vàng nhờ nhờ; cùng nhiều chi tiết khác rải rác trên 17 tuyến).
- **Quyết định quy trình mới (Chưa sửa mã `web/` ở bước này):**
  - **Gói R9 (Antigravity thực hiện độc lập)** và **Gói R10 (Codex / ChatGPT thực hiện độc lập)** cùng nghiên cứu rộng rãi, khách quan về **cách đổ màu, nghệ thuật tạo chiều sâu, bố cục tiểu tiết và thẩm mỹ tổng thể toàn trang**, xuất báo cáo đầy đủ kèm **bộ ảnh dựng trực quan mang tính thuyết phục cao** để Vương Nguyễn đối chiếu trực tiếp và chọn phương án (hoặc kết hợp ưu điểm cả hai) trước khi bước vào **Gói R11 (Thi công)**.

#### Khung Nghiên cứu Độc lập Bắt buộc (Áp dụng chung cho cả R9 & R10)

1. **Nguyên tắc Độc lập & Ranh giới tuyệt đối:**
   - **Không sửa mã nguồn sản phẩm trong `web/src/`** trong quá trình làm R9 và R10 (mọi mẫu thử dựng tách biệt trong thư mục tạm hoặc script chụp ảnh).
   - **Độc lập thực chất (Blind Research):** R10 (Codex) **không đọc để chép lại hay phụ thuộc vào kết luận của R9** (và ngược lại), nhằm bảo đảm Vương Nguyễn nhận được 2 góc nhìn thẩm mỹ độc lập, sâu sắc và khách quan nhất.
   - **Đầu ra riêng biệt:**
     - **R9 (Antigravity):** Báo cáo tại `docs/thiet_ke/nghien_cuu_r9_antigravity.md` + bộ ảnh minh họa tại `docs/thiet_ke/anh_mau_lam_ngoc/r9_antigravity/`.
     - **R10 (Codex):** Báo cáo tại `docs/thiet_ke/nghien_cuu_r10_codex.md` + bộ ảnh minh họa tại `docs/thiet_ke/anh_mau_lam_ngoc/r10_codex/`.

2. **6 Trụ cột Bắt buộc trong Báo cáo Nghiên cứu:**
   - **Trụ cột 1 — Kiểm toán toàn diện "Cách đổ màu & Tiểu tiết" trên đủ 7 nhóm màn hình hiện hành:**
     (1) Trang chủ (cả 4 khối), (2) `/tu-vi` (Lá mẫu, Bàn 12 cung, 13 tab & Đọc liền — lưu ý lỗi vỡ lưới 42 cột ở `.tv-sach-grid.co-lien`, Popover & Phóng to), (3) `/bat-tu` (Lá mẫu, 4 trụ, Ngũ hành, Thước vận, Bài luận & 4 trạng thái AI), (4) `/lich-van-nien`, (5) `/chon-ngay-tot` & `/xem-tuoi` (lưu ý nền vàng nhờ ở `.alt-so-panel` / `.alt-viec-pills` / `.bt-phieu`), (6) `/ho-so` & `/phuong-phap`, (7) `/vao`, `404`/`error`, Ngăn công cụ nổi & Chân trang. Chỉ rõ từng điểm phẳng, đơn điệu, lạc tông, thiếu điểm nhấn hoặc lỗi bố cục.
   - **Trụ cột 2 — Tham chiếu Thẩm mỹ Khách quan (External Benchmarking):**
     Phân tích ít nhất **4–6 hệ thẩm mỹ / sản phẩm tham chiếu bên ngoài** (tranh thủy mặc Lam Ngọc / Thanh Lục đương đại, thư tịch cổ bản khắc, cổng triển lãm số của các bảo tàng Á Đông như Cố Cung/Bảo tàng Mỹ thuật, giao diện biên tập web hiện đại có chiều sâu bề mặt & ánh sáng — tuyệt đối không chép `tuvivansu`) để rút ra quy luật thực chứng về tỷ lệ đổ màu **60–30–10**, nhịp sáng–tối, chất liệu giấy/lụa/đá/gốm và kỹ thuật xử lý khoảng trống (*Lưu Bạch* / 留白).
   - **Trụ cột 3 — Kiến trúc Chiều sâu Không gian, Chất liệu Nền & Xử lý 2 Khoảng biên Màn rộng:**
     Đề xuất lời giải trọn vẹn cho việc xóa cảm giác "xanh trơn phẳng" trên toàn bộ trang (ngoài Hero mục 1), cách tạo chiều sâu khí quyển và nhịp phân tầng giữa các Section, cách xử lý **2 khoảng biên trái/phải ở khổ `1440px–1920px`** tinh tế theo đúng chủ đề Tử Vi / Bát Tự / Sơn Thủy mà không gây rối mắt hay nặng tải, và giữ nguyên sự thanh thoát trên điện thoại `390px` & bản in A4.
   - **Trụ cột 4 — Ngữ pháp "Đổ màu theo Vai trò" (Color Application Grammar):**
     Giữ đúng bảng màu Lam Ngọc Yên Vũ (Sáng) & Huyền Dạ Tinh Hà (Tối v2) người dùng đã ưng, nhưng quy định chặt chẽ **cách đổ màu từng tầng**: mặt nền, dải mục luân phiên, thẻ/khung sớ, nút chính/phụ, trạng thái active/hover/focus, huy hiệu/nhãn/chip, bảng biểu, đường viền kim `#C08E40` (chỉ dùng như chỉ kim loại mảnh/điểm sáng, **cấm pha loãng thành nền vàng nhờ**), và điểm nhấn Chu Sa `#A62B20` (đắt giá, tiết chế).
   - **Trụ cột 5 — Danh mục Sửa Tiểu tiết Micro-UI & Bố cục Toàn trang:**
     Liệt kê cụ thể mọi tiểu tiết cần chuẩn hóa lại (mục lục Đọc liền `/tu-vi`, hộp lọc & nút chọn `/chon-ngay-tot` + `/xem-tuoi`, thẻ mẫu 12 cung & 4 trụ, ô nhập/select/checkbox, dấu phân mục, chân trang, độ rõ nhãn nhỏ ở chế độ Tối...).
   - **Trụ cột 6 — Bộ Ảnh Dựng Trực quan Thuyết phục (Bắt buộc có hình ảnh đối chứng):**
     Mỗi gói (R9 và R10) bắt buộc xuất tối thiểu **6 ảnh dựng độ phân giải cao (`1600px+` thấy rõ cả 2 khoảng biên trái/phải, đủ cả Sáng & Tối)** bao phủ tối thiểu 3 nhóm màn hình trọng yếu (ví dụ: Trang chủ phần dưới Section 2–4, `/chon-ngay-tot` hoặc `/xem-tuoi`, `/tu-vi` gồm bàn lá số + chế độ Đọc liền, hoặc `/bat-tu`), kèm **so sánh trực diện Hiện trạng vs. Đề xuất** và giữ nguyên chuẩn tương phản WCAG AA (`>= 4,5:1` cho chữ, `>= 3:1` cho thành phần UI).

3. **Bước tiếp theo sau khi R9 & R10 hoàn tất:**
   - Vương Nguyễn đối chiếu song song báo cáo và bộ ảnh của **R9 (Antigravity)** và **R10 (Codex)**, chốt phương án chọn (hoặc yêu cầu gộp điểm mạnh từng phần) → mở **Gói R11** để thi công trên `web/`, chạy lại đủ 12 cổng kiểm + xuất lại `alt_thien_ban_standalone.html` rồi mới hợp nhất vào `main`.

### [Gói R9] — Hoàn tất Nghiên cứu Độc lập (Antigravity) · `XONG`
- **AI thực hiện & Thời gian:** `Antigravity (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-08 17:33 +07:00`.
- **Tệp đã tạo (tuyệt đối không sửa `web/src/`):** Báo cáo đầy đủ 6 trụ cột tại `docs/thiet_ke/nghien_cuu_r9_antigravity.md` và bộ **6 ảnh dựng `1640px` (1,5× Retina, phông thật của dự án)** tại `docs/thiet_ke/anh_mau_lam_ngoc/r9_antigravity/` (`01`→`06`).
- **Phát hiện cốt lõi nổi bật:**
  1. Phát hiện thêm lỗi đặc hiệu CSS tương tự `/tu-vi` ở chế độ **Đọc liền của `/bat-tu`** (`.bt-sach-grid.co-lien .tabs-bt` trong `bat-tu.css` L400–406 bị `alt-base.css` L307–309 đè).
  2. Truy ra đủ **35 vị trí** đang pha nền vàng nhờ (`var(--gold-s)` `#F2E7CF`, `color-mix(gold)`, `rgba(gold,.08–.14)`) trên 5 tệp CSS.
  3. Đề xuất **Hệ nền Sơn Thủy 4 lớp** (thủy ấn Tường Vân & lưới tinh đồ + họa tiết 2 khoảng biên trái/phải cho màn rộng `>= 1280px` + nối tranh sơn thủy phai sương lên đầu trang con + dải nền luân phiên & độ nổi thẻ 3 tầng) cùng **Ngữ pháp Đổ màu 60–30–10** giữ nguyên bảng màu Lam Ngọc Yên Vũ & Huyền Dạ Tinh Hà.
- **Trạng thái chờ:** Chờ Codex thực hiện độc lập **Gói R10** (`docs/thiet_ke/nghien_cuu_r10_codex.md` + `docs/thiet_ke/anh_mau_lam_ngoc/r10_codex/*`) để Vương Nguyễn đối chiếu trực tiếp hai phương án trước khi mở **Gói R11**.

### [Gói R10] — Nghiên cứu độc lập chiều sâu và cách đổ màu · `CHỜ RÀ SOÁT`
- **AI thực hiện & Thời gian:** Codex · `2026-12-08 17:30–17:40 +07:00`.
- **Tệp đã tạo / sửa:** [Báo cáo R10](nghien_cuu_r10_codex.md), 18 ảnh trong `anh_mau_lam_ngoc/r10_codex/` và Bảng 2.3, Mục 7 của kế hoạch. Bản thử dùng CSS nạp trong phiên Chromium.
- **Kết quả chạy kiểm & Số đo:** Kiểm toán 50 cảnh hiện trạng thuộc bảy nhóm màn hình và đối chiếu sáu tham chiếu bên ngoài. Bản dựng Next.js cục bộ đạt. Kiểm 16/16 cảnh đề xuất không tràn ngang, 18/18 cặp màu đại diện đạt ngưỡng chữ hoặc viền điều khiển. HTML ngoại tuyến tại 1.120–1.920 px tái hiện lưới 42 cột. Ở 1.920 px, vùng mục lục 194 px chứa 272 px nội dung, nút hẹp nhất 30 px. Bản thử cho cột trong 240 px, nội dung 240 px, nút hẹp nhất 224 px, đạt 8/8 tổ hợp tại 1.060, 1.120, 1.440 và 1.920 px ở hai chế độ.
- **Ảnh chụp bằng chứng:** [Kiểm toán Tối](anh_mau_lam_ngoc/r10_codex/00-kiem-toan-toi-1920.jpg), [Song Quyển Sáng](anh_mau_lam_ngoc/r10_codex/01-song-quyen-sang-1920.png), [mục lục ngoại tuyến Tối](anh_mau_lam_ngoc/r10_codex/04-tu-vi-doc-lien-toi-1920.png), [bộ lọc Sáng ở 390 px](anh_mau_lam_ngoc/r10_codex/06-chon-ngay-sang-390.png). Danh mục đủ 18 ảnh nằm ở Mục 6 của báo cáo R10.
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Ưu tiên khóa CSS mục lục Đọc liền và sửa thứ tự gom CSS trong HTML, sau đó chốt mặt lọc lam và mức vân hai biên. Mẫu dùng hồ sơ giả, không thay đổi `web/`. Các kiểm tra WebKit, in và tương phản động trên bản thi công thuộc R11. Đã giữ nguyên nội dung Điều phối cùng tệp đang làm của R9 trong vùng làm việc.
- **Commit Git:** `0c7bc58` trên `redesign-lam-ngoc` chứa báo cáo riêng và bộ ảnh. Dòng trạng thái và biên bản lưu cùng bản kế hoạch Điều phối đang cập nhật.

### [Chốt đặc tả Hợp nhất Gói R11] — Phương án tổng hợp R9 + R10 + Nâng cấp Hero Thiên Bàn · `SẴN SÀNG THI CÔNG`
- **Tài liệu thi công chi tiết (đọc bắt buộc trước khi làm R11):** [KE_HOACH_R11_THI_CONG.md](KE_HOACH_R11_THI_CONG.md) (gồm đủ 5 giai đoạn `11A → 11E`, ranh giới tệp, thông số CSS/DOM cụ thể và danh sách ảnh kiểm mắt bắt buộc).
- **Thời gian:** `2026-12-08 19:03 +07:00` (chốt theo phản hồi trực tiếp của Vương Nguyễn: chưa dùng `shadcn/ui`; kết hợp họa tiết 2 biên của R9 + kỷ luật nút/điện thoại của R10 + 2 mảnh ghép chiều sâu + đại tu Hero Section 1).
- **6 hạng mục bắt buộc trong Gói R11 (Codex thi công, Antigravity kiểm định cuối):**
  1. **Đại tu Hero Section 1 — Full-Viewport & Khôi phục Bàn Xoay Thiên Bàn 4 lớp hoành tráng (`TrangChu.tsx`, `ThienVienDiaPhuongSvg.tsx` / `ThienBanSvg`, `alt-trang-chu.css`):**
     - Khóa khung màn đầu desktop (`>= 1024px`) chiếm trọn viewport (`min-height: calc(100svh - 74px)`, flex/grid căn dọc cân đối) với dải **Hoàng Đạo 24 Tiết Khí** neo sát mép đáy — **tuyệt đối không để Section 2 lòi lên màn hình đầu tiên**.
     - Nâng kích thước bàn xoay lên uy nghi (`clamp(420px, 50vh, 520px)` trên desktop, co mượt trên laptop `768px` và mobile `390px`) và **khôi phục trọn vẹn 4 lớp vòng đồng tâm đối xoay** từ mốc `d11041e` (`tb-q3` 96 vạch chia độ thuận, `tb-q2` 12 chữ Triện Địa Chi ngược, `tb-q1` 10 chữ Triện Thiên Can thuận, `tb-q4` điểm sao chu du) kết hợp **tia Tam giác Tam hợp + đường Xung chiếu + kim chỉ** phát sáng khi rê/chọn cung.
     - Nâng màu sắc & tiện dụng cho bàn xoay theo hệ Lam Ngọc / Huyền Dạ Tinh Hà: vành ngoài ánh lam bán trong mờ viền chỉ kim kép, 12 huy hiệu con giáp sứ băng ngọc nổi khối (rê chuột/chọn tự tạm dừng xoay để dễ bấm; ghim cung giữ đứng yên; nhấn `Escape` hoặc bấm lại để mở xoay; tôn trọng `prefers-reduced-motion`), tâm giữa chuyển mượt giữa **Nhật Ấn Hôm Nay** và **thông tin con giáp + Nạp âm + lối tắt `/xem-tuoi`**.
  2. **Hệ nền Sơn Thủy 4 lớp & Họa tiết 2 biên trái/phải (từ R9):**
     - Thủy ấn Tường Vân & lưới tinh đồ chìm toàn nền (`opacity ~4–6%`).
     - Họa tiết 2 khoảng biên trái/phải cho màn rộng `>= 1280px` (biên trái: bán cung Tinh Bàn 24 vạch + Tường Vân + hồi văn; biên phải: chòm Bắc Đẩu + bán cung + đường chỉ dọc), hiển thị tinh tế ở **cả Sáng lẫn Tối**, tự ẩn ở `< 1280px` và `@media print`.
     - Nối tranh sơn thủy `nen-lam-ngoc-{sang,toi}.webp` phai sương mềm lên đầu mọi trang con (`.alt-sub-hero`, `.alt-hb-hero`, `.alt-util-hero`) và thêm **bóng núi mờ phai sương ở Chân trang** để khép vòng sơn thủy từ đầu đến cuối trang.
  3. **Nhịp đối trọng Sáng–Trầm & Thẻ sứ trong mờ nhẹ (theo 2 mảnh ghép người dùng chọn):**
     - Ở Chế độ Sáng, bổ sung **nhịp dải Mực Lam Khổng Tước trầm (`#0F3145` → `#16425A` điểm ánh sao kim mảnh)** cho dải *Chân trang Thư Các* và/hoặc dải *Nhật lịch & Cung Mặt Trời* trên Trang chủ để phá thế toàn màu nhạt, làm các dải Băng Ngọc xung quanh nổi bật như men sứ.
     - Các thẻ chính mang chất liệu **sứ băng ngọc trong mờ nhẹ** (`backdrop-filter: blur(8px)`, bóng đổ 2 tầng, viền sáng mép trên `inset 0 1px 0`), phân rõ 3 cao độ bề mặt (`nền` → `mặt thẻ` → `mặt nâng #FFFFFF / #1A2938`).
  4. **Kỷ luật Nút, Trạng thái, Điện thoại `390px` & Khử vàng nhờ/đỏ thừa (gộp R9 + R10):**
     - Dọn sạch toàn bộ `35` vị trí pha nền vàng nhờ (`--gold-s` `#F2E7CF`, `color-mix(gold)`, `rgba(gold,.08–.14)`) trên 5 tệp CSS; chuyển hộp lọc `/chon-ngay-tot` và `/xem-tuoi` sang mặt gốm sáng sắc nét + nút chọn Lam Ngọc.
     - Trên `/xem-tuoi`: chuyển tiêu đề `Canh Ngọ` và linh thú thẻ `01` từ đỏ Chu Sa sang màu mực/Lam Ngọc (giữ Chu Sa cho cảnh báo/kiêng kỵ).
     - Giữ chặt chuẩn R10 cho điện thoại `390px` (bo góc `6px` đồng nhất trong biểu mẫu, vùng chạm `>= 44px`, ô nhập `>= 16px`, vòng focus `2px` lệch `2px`, nhãn nhỏ Tối đủ tương phản).
  5. **Sửa dứt điểm lỗi vỡ Mục lục Đọc liền trên CẢ `/tu-vi` và `/bat-tu` + Thứ tự CSS trong HTML ngoại tuyến:**
     - Khóa cứng quy tắc 1 cột dọc (`display: flex; flex-direction: column; grid-template-columns: none`) và reset `grid-column: auto` cho cả `.tv-sach-grid.co-lien .tabs.tabs-2h.tabs-tv` (`alt-tu-vi.css`) và `.bt-sach-grid.co-lien .tabs.tabs-2h.tabs-bt` (`bat-tu.css`).
     - Sửa `web/scripts/xuat_standalone_alt.mjs` để gom CSS theo đúng thứ tự tải thực tế của Next.js thay vì xếp theo tên tệp băm, kiểm chứng tại `1059, 1060, 1119, 1120, 1440, 1920px`.
  6. **Chạy lại đủ 12 cổng kiểm (Chromium + WebKit), xuất lại `alt_thien_ban_standalone.html` & bộ ảnh kiểm mắt sau R11** (bắt buộc có ảnh Hero `1440×900` & `1920×1080` chứng minh không lòi Section 2, ảnh Trang chủ phần dưới có nhịp Sáng–Trầm, `/chon-ngay-tot` & `/xem-tuoi`, `/tu-vi` & `/bat-tu` Đọc liền ở cả Next.js lẫn HTML ngoại tuyến).

### [Gói R11] — Thiên Bàn bốn vòng, bề mặt Lam Ngọc và bản HTML ngoại tuyến · `CHỜ RÀ SOÁT`

- **AI thực hiện & Thời gian:** Codex · `2026-12-08 19:08–20:01 +07:00`.
- **Tệp đã tạo / sửa:** `ThienVienDiaPhuongSvg.tsx`, `TrangChu.tsx`, `alt-trang-chu.css`, `alt-theme.css`, `alt.css`, `alt-base.css`, `alt-tu-vi.css`, `bat-tu.css`, `xuat_standalone_alt.mjs`, các bộ kiểm `kiem_r11`, `kiem_standalone_alt`, `kiem_tuong_phan`, `kiem_tuong_tac_tu_vi`, `kiem_tuong_tac_bat_tu`, bản HTML, bộ ảnh R11, `PLAN.md`, `BAN_GIAO.md`, tài liệu chuyển giao 03 và 07, Bảng 2.3 và Mục 7.
- **Kết quả chạy kiểm & Số đo:** Đạt **12/12 cổng** theo Mục 6.2. Các phép kiểm trang chạy trên bản production cục bộ ở cổng `3100`.

  | Cổng | Lệnh kiểm | Kết quả |
  |---|---|---|
  | 1 | `lint_chu.py src/chu/vi.ts` | 0 lỗi chặn, 4 cảnh báo |
  | 2 | `tsc --noEmit`, `eslint .`, `npm.cmd run build` | Đạt cả ba |
  | 3 | Hai `kiem_khop_luan.mjs` và `bat-tu/kiem_khop.mjs` | Tử Vi 50/50, Bát Tự 50/50 và bộ tính Bát Tự 4/4 ca giả, khớp từng byte |
  | 4 | `kiem_tuong_phan.mjs dong`, phép đo ảnh của `kiem_r11.mjs` | 178/178 cặp tĩnh, 64/64 ca động. Chữ đầu trang tiện ích đạt trên 10:1, chữ dải Nhật lịch và liên kết chân trang đạt trên 7:1, viền nút việc được chọn đạt trên 3:1 |
  | 5 | `kiem_tuong_tac_tu_vi.mjs` · Chromium | 46/46 |
  | 6 | `kiem_tuong_tac_tu_vi.mjs` · WebKit | 46/46 |
  | 7 | `kiem_tuong_tac_bat_tu.mjs` · Chromium | 79/79 |
  | 8 | `kiem_tuong_tac_bat_tu.mjs` · WebKit | 79/79 |
  | 9 | `kiem_cong_cu_muc3.mjs` | 22/22 |
  | 10 | `kiem_la_so_tu_vi.mjs`, `kiem_duong_noi.mjs`, `kiem_tro_nang.mjs` | Tử Vi 70 ca ô cung và 10 lượt nối cung/Tuần Triệt đạt. Bát Tự 70/70. Trợ năng 0 lỗi ở 390 px và khi phóng 200% |
  | 11 | `kiem_hau_truong.mjs`, `kiem_in.mjs` | Hậu trường 111/111, phông Hán 21.236 byte. PDF nền trắng, Tử Vi 29 trang, Bát Tự 26 trang, Bài nền 17 trang. Họa tiết biên ẩn khi in |
  | 12 | `chup_alt.mjs`, `xuat_standalone_alt.mjs`, `kiem_standalone_alt.mjs`, `kiem_r11.mjs` | 240 ảnh theo lô ở tám khổ từ 320 đến 2.048 px, 0 lỗi và 0 tràn ngang. 36 ảnh kiểm mắt. Chromium và WebKit mỗi trình duyệt đạt 4/4 lượt mở HTML với 0 yêu cầu mạng. [HTML ngoại tuyến](phuong_an/alt_thien_ban_standalone.html) có 4.068.391 byte, SHA-256 `0964247912331568fd204e0fc3d12a4d64f5da1cb54829b4f1ad786a6705c9bb` |

  Hero chạm đáy đúng 900, 900 và 1.080 px ở ba khổ quy định trong hai chế độ màu và hai trình duyệt. Mục lục Đọc liền đạt 112/112 tổ hợp ở các mốc 1.059, 1.060, 1.119, 1.120, 1.440, 1.680 và 1.920 px trên Next.js và HTML ngoại tuyến. Nút hẹp nhất 214 px, 0 thanh cuộn ngang và 0 đè chữ. Trình xuất nhúng ba stylesheet theo đúng thứ tự DOM của tám trang.
- **Ảnh chụp bằng chứng:** [Danh mục đủ 36 ảnh](anh_mau_lam_ngoc/r11/README.md). [Hero Tối 1.920 px khi chọn Ngọ](anh_mau_lam_ngoc/r11/02-hero-chon-ngo-1920-toi.jpg), [nhịp Sáng ở phần dưới](anh_mau_lam_ngoc/r11/03-trang-chu-phan-duoi-1680-sang.jpg), [Chọn ngày tốt ở 390 px](anh_mau_lam_ngoc/r11/04-chon-ngay-tot-390-sang.jpg), [mục lục Bát Tự Tối ngoại tuyến](anh_mau_lam_ngoc/r11/05-muc-luc-bat-tu-ngoai-tuyen-1920-toi.jpg).
- **Điểm lưu ý / Đề xuất điều chỉnh gửi Điều phối viên:** Dùng mốc 1.059 px để đáp ứng cả mốc nghiệm thu nhỏ nhất của mục lục. Ở Windows, Chromium kiểm với chế độ ngoại tuyến, WebKit mở `file:///` trong khi Playwright chặn toàn bộ HTTP(S). Khi chấm thao tác chạm chip căn cứ Bát Tự, bộ kiểm đợi cuộn về lá số để đo vùng đã ghim. Kiểm lại nút dừng xoay ở 390, 480, 519 và 520 px trên cả hai trình duyệt sau khi sửa mốc. Chỉ dùng hai hồ sơ giả trong HTML và ảnh, soát dấu của dữ liệu ca riêng trong HTML và tệp dựng. Gói chờ Antigravity nghiệm thu cuối trên `redesign-lam-ngoc`.
- **Commit Git:** chưa commit.

### [Rà soát Điều phối] — Nghiệm thu Gói R11 · `XONG (Chờ người dùng duyệt mắt cuối)`
- **AI thực hiện & Thời gian:** `Antigravity Coordinator (d6299ace-7dd8-47ef-b296-187e5fe61092)` · `2026-12-08 20:14 +07:00`.
- **Kết quả kiểm độc lập:**
  - **Mã nguồn & CSS:** `0` vết `var(--gold-s)` hay `color-mix(in srgb, var(--gold))` trên toàn bộ `web/src/styles/`; đã xác nhận nút `Dừng xoay / Xoay tiếp` (`tb-dung`) có mặt trong `ThienVienDiaPhuongSvg.tsx` L152.
  - **7/7 phép kiểm chạy độc lập ĐẠT:** `lint_chu.py` (`chan=0, canh_bao=4`), `kiem_tuong_phan.mjs` (`178/178` đạt), `tsc --noEmit` (`0` lỗi), `eslint .` (`0` lỗi), `tu-vi/kiem_khop_luan.mjs` (`50/50`), `bat-tu/kiem_khop_luan.mjs` (`50/50`), SHA-256 `alt_thien_ban_standalone.html` (`09642479…c9bb`, `4.068.391 B`) khớp tuyệt đối.
  - **Kiểm mắt 10 ảnh trọng yếu trong `anh_mau_lam_ngoc/r11/`:** Đạt đủ **6/6 tiêu chí R11** (Hero phủ 100% viewport ở `1440×900` & `1920×1080` không lòi Section 2; Thiên Bàn 4 lớp viền vàng kim sang trọng, rõ tia Tam Hợp & Xung Chiếu khi chọn Ngọ; họa tiết 2 biên tinh tế ở cả Sáng & Tối; nhịp Sáng–Trầm rõ ràng với dải Nhật lịch & Chân trang Lam Khổng Tước trầm có bóng núi mờ; `/chon-ngay-tot` & `/xem-tuoi` sạch 100% vàng nhờ và hết đỏ lỗi ở `Canh Ngọ`; mục lục Đọc liền Tử Vi & Bát Tự trên HTML ngoại tuyến xếp 1 cột dọc gọn sạch).
- **2 tiểu tiết nhỏ ghi nhận (không chặn nghiệm thu):** Ở `1440×900` dòng `Ngày Bính Thìn · Tháng Kỷ Hợi` trong tâm `#tb-tam` hơi sát mép cung tròn khi rớt chữ; thẻ `03` và `04` trên `/xem-tuoi` chênh chiều cao nội dung nhẹ.
- **Bước kế tiếp:** Chờ Vương Nguyễn tự mở kiểm mắt [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) (hoặc xem trực tiếp) rồi xác nhận để commit sạch R9+R11 và hợp nhất `redesign-lam-ngoc` vào `main`.

### [Mở Gói R12 — Đặc tả Tái thiết Chi tiết cho Codex] · `CHỜ RÀ SOÁT`
- **Thời gian:** `2026-12-08 21:57 +07:00` (Vương Nguyễn đã duyệt kế hoạch tái thiết toàn diện và chỉ định Codex thi công trước theo đặc tả chi tiết, Antigravity duyệt và tinh chỉnh sau).
- **Tài liệu thi công bắt buộc đọc từng mục (không tự lược bớt):** [KE_HOACH_R12_THI_CONG.md](KE_HOACH_R12_THI_CONG.md) — khóa cứng thông số cho đủ **7 hạng mục (`12A → 12G`)**: hệ sắc độ Minh–Ám & trục lưới `1260px` thống nhất, Thiên Bàn 3D vành Mực Lam Khổng Tước thẫm khảm Vàng Kim sáng + nút dừng kim khí tròn `28×28px` + Ấn Triện Việt Điền Thể, cả 2 bìa Song Quyển hội họa đậm sắc độ, hiệu ứng cuộn `animation-timeline: view()`, bàn Tử Vi `1060px` tô đủ 5 màu Ngũ hành cho mọi sao + Thiên Bàn giữa kiểu Mệnh Điệp 3 tầng, dọn chữ Hán trang trí trên nút UI sang icon nét khắc SVG, kèm cổng kiểm hình học/màu sao `kiem_r12.mjs` và bộ ảnh nghiệm thu `anh_mau_lam_ngoc/r12/`.

### [Biên bản thi công R12 · Codex bàn giao Antigravity] · `CẦN CHỈNH (CHUYỂN SANG R13)`

- **AI thực hiện:** Codex, chốt biên bản lúc `08/12/2026 22:38 +07:00`, trên nhánh `redesign-lam-ngoc`.
- **Phạm vi:** Thi công đủ `12A–12G` theo [đặc tả R12](KE_HOACH_R12_THI_CONG.md). Giữ các thay đổi R11 có sẵn trong thư mục làm việc. Chưa tạo commit hay gộp vào `main`; Antigravity duyệt mắt và tinh chỉnh cuối trên bản bàn giao này.

#### Kết quả và số đo

Đã dựng lại bản production tại cổng `3100`, xuất lại [HTML ngoại tuyến](phuong_an/alt_thien_ban_standalone.html), chụp đủ bộ ảnh Mục 7.3 và chạy toàn bộ danh sách kiểm của 12 cổng Mục 6.2. Các ca tính số, ảnh và bài in đều dùng hồ sơ giả của dự án.

| Phép đo trên cả Sáng và Tối | 1440×900 | 1600×900 | 1920×1080 |
|---|---:|---:|---:|
| Đường kính Thiên Bàn | 486 px | 486 px | 560 px |
| Mép trên Song Quyển | 900 px | 900 px | 1080 px |
| Đường kính tâm, `38,5%` của bàn | 187,11 px | 187,11 px | 215,59 px |
| Chiều cao dòng Can Chi | 14,22 px | 14,30 px | 14,30 px |
| Khoảng hở nhỏ nhất từ góc hộp chữ tới biên trong chữ Triện vòng `q1` | 7,57 px | 7,54 px | 15,11 px |
| Lệch tâm ngang của nút dừng | 0 px | 0 px | 0 px |

- Toàn bộ bảy khối `.alt-in` của trang chủ cùng rộng `1260px`; các trang con giữ cùng trục. Lá số Tử Vi ở màn 1920 px rộng `1060px`, khay Bát Tự rộng `1080px`. Không áp giới hạn này vào vùng in hay bản sao xuất PNG.
- Nút dừng có mặt tròn `28×28px`, vùng chạm `44×44px` nhờ `::after`; nhãn trợ năng giữ cố định. Đã gỡ phép dịch chuyển cũ gây lệch `8,68px`, đo lại sau production build đạt `0px` trên cả hai trình duyệt.
- Vành đĩa là một hình khuyên tô gradient lam đặc, bán kính trong `128`, ngoài `294`, có bóng đổ. Chữ Triện Địa Chi là `rgb(232,196,118)` (`#E8C476`), Thiên Can là `rgb(212,174,98)` (`#D4AE62`) ở cả hai chế độ.
- Bốn vòng giữ thời gian `110s / 150s / 240s / 20s`; kiểm dừng, tiếp tục, chọn bằng bàn phím, giảm chuyển động và bản in. Đã kiểm riêng cơ chế `IntersectionObserver` bằng cách giả lập trình duyệt không hỗ trợ `animation-timeline`, trên cả web và HTML ngoại tuyến.
- Phụ tinh có **8 màu kết xuất khác nhau** trong mỗi chế độ, gồm các sắc pha nhẹ của tạp diệu. Năm màu hành gốc trên mặt thẻ đạt tối thiểu **6,88:1 ở Sáng** và **6,39:1 ở Tối**, cao hơn ngưỡng `4,5:1`.
- `.tvls-giua-vong` và `.cell-chi-bg` đều có số lượng `0` trong DOM. Mệnh Điệp có ba tầng, bốn ke góc, Tứ Trụ kẻ chỉ và lưới lịch hai cột.
- Đầu khung nhập nằm ở `780,45px` trên `/tu-vi`, `760,67px` trên `/bat-tu` tại `1440×900`, đã hiện trong màn đầu.

Số liệu chi tiết: [Chromium](anh_mau_lam_ngoc/r12/so_do_chromium.json), [WebKit](anh_mau_lam_ngoc/r12/webkit/so_do_webkit.json).

**Cách xử lý thông số không thống nhất trong bản đặc tả:** lấy mục chi tiết 2.1–2.2 làm chuẩn (`clamp(460px,54svh,560px)`, `q1 r=148`, tâm `38,5%`). Dòng tóm tắt ghi `470px / r=154 / đệm 36px` khác mục chi tiết. Đường SVG minh họa dùng lỗ `r=172` cũng khác bán kính trong `128` được ghi bằng lời và đường chỉ `r=128`; mã thi công dùng hình khuyên đúng `128–294`. Phép nghiệm thu khoảng hở thực hiện theo Mục 7.1: hộp chữ không chồng vòng. Không ghi nhận sai thành “đệm 36px”.

#### Đã đổi gì

| Hạng mục | Thi công |
|---|---|
| 12A | Sắc nền sương và mặt sứ, màu Kim đậm/sáng, trục `1260px`, họa tiết biên rộng và màn đầu hai môn gọn hơn trong `alt-theme.css`, `ngu-hanh.css`, `alt.css`. |
| 12B | Vành lam đặc, năm đường chỉ kim, 96 vạch, chữ Triện vàng, tia Tam Hợp/Xung Chiếu, huy hiệu giờ hiện tại, tâm sứ, ấn Việt `VT` và nút kim khí trong `ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css`. |
| 12C | Cả hai bìa có nền đậm, tinh đồ, mây cuộn/tán tùng hoặc ba lớp núi/trúc và bốn thẻ trụ trầm; Tam Điệp dùng SVG; dải Nhật lịch có chỉ kim và bóng nội vi; chân thẻ con giáp dùng đường đứt mảnh. |
| 12D | `HieuUngCuon.tsx` gắn một lần ở layout, tự nhận cả khối tải sau; CSS timeline và cơ chế dự phòng trong `use-reveal.ts`. Trình xuất HTML giữ cùng cơ chế và điều kiện bật. Bản in/giảm chuyển động luôn thấy nội dung. |
| 12E | Sao lưu có `data-h`, sao phụ và sao lưu lấy đủ năm hành; Mệnh Điệp ba tầng thay vòng xoay giữa; khổ Tử Vi/Bát Tự được giới hạn riêng cho màn hình. |
| 12F | `NetKhac.tsx` dùng chung cho công cụ, lịch, việc cần chọn, hồ sơ và thẻ mẫu; bước nhập là `01/02/03`, huy hiệu Mệnh/Thân là `M/T`, Địa Chi trên lá mẫu Tử Vi viết tiếng Việt. Giữ biểu trưng gốc `AnTrien`, đối chiếu Can Chi học thuật và trích sách. |
| 12G | Viết `kiem_r12.mjs`, thêm bộ điều phối kiểm và lưu nhật ký; cập nhật kiểm vùng chạm để đo cả phần mở rộng bằng pseudo-element; cố định phản hồi giả cho phép thử giao diện Hỏi AI, giữ API thật ở bộ kiểm hậu trường. |

#### Đủ 12 cổng kiểm

| Cổng | Lệnh/nhóm kiểm | Kết quả |
|---|---|---|
| 1 | `lint_chu.py src/chu/vi.ts` | 0 lỗi chặn, 4 cảnh báo có sẵn. |
| 2 | `tsc --noEmit`, `eslint .`, `npm.cmd run build` | Đạt cả ba; bản dựng 26/26 tuyến. |
| 3 | Hai `kiem_khop_luan.mjs`, `bat-tu/kiem_khop.mjs` | Tử Vi 50/50, Bát Tự 50/50, bộ tính 4/4 ca giả; khớp từng byte. |
| 4 | `kiem_tuong_phan.mjs dong` | 178/178 cặp tĩnh và 64/64 ca động đạt. Kiểm thêm 5 màu sao trực tiếp trên mặt thẻ bằng R12. |
| 5 | Tương tác Tử Vi · Chromium | 46/46; ảnh PNG `1662px` (`2×831`). |
| 6 | Tương tác Tử Vi · WebKit | 46/46; ảnh PNG `1662px`. |
| 7 | Tương tác Bát Tự · Chromium | 79/79. |
| 8 | Tương tác Bát Tự · WebKit | 79/79. |
| 9 | `kiem_cong_cu_muc3.mjs` | 22/22. |
| 10 | Lá số Tử Vi, đường nối Bát Tự, trợ năng | 70 ca ô cung và 10 lượt nối/Tuần Triệt đạt; đường nối 70/70; trợ năng 0 lỗi ở 390 px và khi phóng 200%. |
| 11 | Hậu trường và in PDF | 111/111; PDF Tử Vi 29 trang, Bát Tự 26 trang, bài nền 17 trang; nền trắng, nhúng phông, không trang trắng. |
| 12 | R12, ảnh đa khổ, xuất HTML và kiểm ngoại tuyến | R12 đạt trên Chromium/WebKit; 240 ảnh ở tám khổ, 0 tràn ngang, 0 lỗi trang. Mỗi trình duyệt đạt 4/4 lượt HTML ngoại tuyến, 0 yêu cầu mạng. |

Nhật ký đầy đủ ở [thư mục kiểm](anh_mau_lam_ngoc/r12/kiem/), bảng kết quả máy ở [ket_qua.json](anh_mau_lam_ngoc/r12/kiem/ket_qua.json), bản xác minh cuối ở [nghiem_thu.json](anh_mau_lam_ngoc/r12/kiem/nghiem_thu.json). [Build](anh_mau_lam_ngoc/r12/kiem/build.log), [R12 Chromium](anh_mau_lam_ngoc/r12/kiem/r12_chromium.log), [R12 WebKit](anh_mau_lam_ngoc/r12/kiem/r12_webkit.log), [ngoại tuyến Chromium](anh_mau_lam_ngoc/r12/kiem/ngoai_tuyen_chromium.log), [ngoại tuyến WebKit](anh_mau_lam_ngoc/r12/kiem/ngoai_tuyen_webkit.log).

Lượt cuối chỉ gỡ thuộc tính dịch chuyển cũ của nút dừng. Sau lượt đó đã dựng lại production, chạy lại kiểu/lint/trợ năng, đo lại R12 ở hai trình duyệt và xuất/kiểm lại HTML. Các cổng còn lại đã đạt toàn bộ trước lượt sửa vị trí này. Phép kiểm khung xương Bát Tự giữ API chờ bằng một tín hiệu chủ động thay cho chờ cố định 1,5 giây, tránh mất trạng thái cần đo. Máy chủ kiểm bỏ khóa Gemini trong môi trường tiến trình để kiểm được nhánh chưa bật AI, không dùng hạn mức dịch vụ ngoài.

#### Bộ ảnh Mục 7.3 và ví dụ đầu ra

18 ảnh chính trong `anh_mau_lam_ngoc/r12/`, gồm đủ tên yêu cầu và ba ảnh bổ sung để thấy rõ từng trang. Bản cùng bộ bằng WebKit nằm trong [webkit/](anh_mau_lam_ngoc/r12/webkit/). 240 ảnh rộng `320,390,540,768,1024,1280,1440,2048px` nằm trong [da_kho/](anh_mau_lam_ngoc/r12/da_kho/).

| Ảnh | Sáng | Tối |
|---|---|---|
| 01 · Thiên Bàn 1440 | [Ảnh](anh_mau_lam_ngoc/r12/01-hero-1440-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/01-hero-1440-toi.jpg) |
| 01 · Thiên Bàn 1920 | [Ảnh](anh_mau_lam_ngoc/r12/01-hero-1920-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/01-hero-1920-toi.jpg) |
| 02 · Chọn Ngọ, tia Tam Hợp và Xung Chiếu | [Ảnh](anh_mau_lam_ngoc/r12/02-hero-chon-ngo-1920-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/02-hero-chon-ngo-1920-toi.jpg) |
| 03 · Song Quyển, Nhật lịch, đủ 12 thẻ con giáp | [Ảnh](anh_mau_lam_ngoc/r12/03-song-quyen-va-duoi-1680-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/03-song-quyen-va-duoi-1680-toi.jpg) |
| 04 · Toàn bộ lá số 1060 px trong khổ ảnh 1440 | [Ảnh](anh_mau_lam_ngoc/r12/04-la-so-tu-vi-1440-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/04-la-so-tu-vi-1440-toi.jpg) |
| 04 · Mệnh Điệp ở giữa | [Ảnh](anh_mau_lam_ngoc/r12/04-menh-diep-giua-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/04-menh-diep-giua-toi.jpg) |
| 05 · Chọn ngày, sáu icon việc | [Ảnh](anh_mau_lam_ngoc/r12/05-chon-ngay-xem-tuoi-1680-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/05-chon-ngay-xem-tuoi-1680-toi.jpg) |
| 05b · Trang Xem tuổi, cặp thẻ 03–04 | [Ảnh](anh_mau_lam_ngoc/r12/05b-xem-tuoi-1680-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r12/05b-xem-tuoi-1680-toi.jpg) |
| 06 · Màn đầu Tử Vi gọn, hiện khung nhập | [Ảnh](anh_mau_lam_ngoc/r12/06-tu-vi-bat-tu-hero-gon-1440-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 06b · Màn đầu Bát Tự gọn, hiện khung nhập | [Ảnh](anh_mau_lam_ngoc/r12/06b-bat-tu-hero-gon-1440-sang.jpg) | Ảnh bổ sung |

Ảnh 01–05 dùng chế độ chuyển động bình thường để nút dừng vẫn hiện; chỉ cố định vòng xoay và hiệu ứng xuất hiện trong lúc chụp ảnh tĩnh. Không lược hiệu ứng trong ứng dụng hay HTML. Ảnh lá số lấy toàn bộ chiều cao khay; riêng lúc chụp cận khay, ẩn thanh đầu cố định và nút nổi để không che hàng cung đầu. Hai trang Chọn ngày và Xem tuổi được lưu riêng để giữ nguyên bố cục thật, không ghép giả thành một trang.

**Bản HTML:** `4.091.352 byte`; SHA-256 `cbe289abeb9fc143a9fdc3c8e0772f69f309751ac9ee698613198f49fb9be2f4`.

#### Chưa xong và bước duyệt cuối

Antigravity cần duyệt mắt sắc độ và nét khắc, đặc biệt hai bìa Song Quyển, ấn Việt nhỏ và mật độ chữ Mệnh Điệp, rồi tinh chỉnh cuối theo vai trò đã chốt. Không còn lỗi chặn trong các cổng kiểm đã chạy. Bốn cảnh báo chữ giao diện có sẵn được giữ nguyên, có ghi trong `kiem/chu.log`.

Không cần người dùng thao tác kỹ thuật hay quyết định thêm để nhận bản bàn giao này. Chưa đưa các thay đổi lên nhánh chính.

---

### [Biên bản Kiểm định Thị giác R12 & Mở gói R13 · Antigravity giao Codex] · `SẴN SÀNG THI CÔNG R13`

- **Thời gian:** `2026-12-10 01:42 +07:00` (Antigravity hoàn tất kiểm định khắt khe R12 trên cả Desktop & Mobile `390px`, nghiên cứu 3 kiến trúc + 3 phổ sắc độ Thiên Bàn bằng ảnh thật và Vương Nguyễn đã chốt **Sắc độ 1 — Lam Băng Tinh Hà**).
- **Kết luận kiểm định R12 (`CẦN CHỈNH`):** Đạt nền tảng trục `1260px`/`1060px`/`1080px`, màu sao Ngũ hành Tử Vi, chế độ Tối và 12 cổng kiểm kỹ thuật; **chưa đạt thẩm mỹ** ở Thiên Bàn (hộp vuông đâm 4 góc cắt chữ Triện trên `<= 640px`, vành lam đặc + 12 nút trắng chói gắt, dấu `[VT]` chữ Latin, nút dừng dính đáy Ngọ) cùng **8 lỗi thị giác toàn trang** (cắt chữ `...` trên 2 thẻ Lá Mẫu Hero `/tu-vi` & `/bat-tu`; tranh bìa SVG Song Quyển vẽ tam giác cây thông & núi răng cưa; bộ icon `NetKhac.tsx` quá sơ sài; trùng ký hiệu `Mệnh [M]` với `M` Miếu địa & sai màu Ngũ hành Địa Chi trong Tứ Trụ Mệnh Điệp; rớt chữ Địa Chi mồ côi trên 30/31 thẻ `/chon-ngay-tot`; hở mảng trống ~700px cột trái `/xem-tuoi`; lưới `4+2` hở góc thẻ tính cách Nhật chủ `/bat-tu`; hụt ô lưới tiết khí Mobile `390px` & rách trắng cuối ảnh chụp full-page Bát Tự).
- **Tài liệu thi công bắt buộc đọc từng mục (không tự lược bớt):** [KE_HOACH_R13_THI_CONG.md](KE_HOACH_R13_THI_CONG.md) — khóa cứng tọa độ SVG, mã màu gradient `Lam Băng Tinh Hà` 2 tầng, hiệu ứng chữ Triện vàng glow kép, hiệu ứng nút Đỏ Chu Sa hội tụ vệt sáng vàng từ viền, Tâm Nhật Ấn tròn 100% cả PC & Mobile lật 3 mặt thông tin (bỏ hẳn `.tb-dung`), kèm đặc tả sửa dứt điểm đủ 8 hạng mục mỹ thuật toàn trang (`13A → 13I`) và cổng kiểm `kiem_r13.mjs`.

### [Biên bản thi công R13 · Codex bàn giao Antigravity] · `CHỜ RÀ SOÁT`

**Chốt biên bản:** 10/12/2026 12:54 (+07:00), nhánh `redesign-lam-ngoc`. Thi công trực tiếp trên nền R11–R12 có sẵn; chưa commit hoặc gộp vào `main`.

#### Kết quả thi công 13A–13I

- **13A:** Thiên Bàn hai tầng men kính dùng bốn gradient Sáng/Tối và các stop/opacity theo Mục 1.2; vòng lớn `294/282/214/152/141`, 96 vạch, 12 đường phân cung. Chữ Triện ở `r=183`, glow kép `1,15/3,1`, quay cùng 12 nút tại `r=248` trong `220s` thuận; vạch chia quay `140s` ngược. Bỏ vòng Thiên Can, góc vuông, nút dừng rời và dấu Latin VT. Tâm tròn 45%/46,5% chuyển ba mặt lịch thật; chọn Ngọ có nền Chu Sa, hai cung sáng và năm tia hội tụ. Tự dừng khi rê/chọn/focus, giữ nguyên nhãn trợ năng của linh thú. Giảm chuyển động tắt đầy đủ các vòng.
- **13B:** Lá mẫu Tử Vi rộng 384 px trong sân khấu tối đa 468 px; Địa Chi và tên cung tách dòng, không dấu ba chấm. Tàng Can Bát Tự là chuỗi chấm giữa, dùng phông cô đọng để giữ một dòng; điện thoại chia bốn thẻ mẫu thành 2×2 để chữ vẫn nguyên vẹn. Các nhãn hàng nhập Bát Tự được căn bằng chiều cao thực của công tắc lịch, không còn lệch 6 px.
- **13C:** Thay toàn bộ cây tam giác và núi răng cưa bằng các lớp đồi/núi Bézier; chuyển chòm Bắc Đẩu xuống `y=74..122`, đồ hình sang `(455,82)`, mây cuộn ở góc dưới phải. Bìa Bát Tự có vầng sáng, viền sương và gợn nước, dùng `xMidYMid slice`; hai nhãn sách là kính trầm viền kim.
- **13D:** Vẽ lại đủ 13 icon `NetKhac`: lịch thẻ tre nhật nguyệt, tiền cổ lỗ vuông, cuộn thư, sách đóng chỉ, vòng ngọc, bài phường, nền phương trạch, mái nhà, la kinh, ấn chương, nhật/nguyệt/tinh.
- **13E:** Bỏ huy hiệu M thừa; huy hiệu cư Thân viết đầy đủ “Thân”. Tách bảng hành Can/Chi cho từng span, nên Ất và Dậu, Đinh và Hợi nhận màu riêng. Mệnh Điệp gom về tâm với khoảng cách 9u, giảm đường ngang và làm dịu chú giải Tứ Hóa.
- **13F:** Cụm Ngày Can Chi không ngắt dòng; cột ngày trái 128 px, chữ tiêu đề 17,5–19,5 px, thứ có chỉ ngăn mảnh.
- **13G:** Xem tuổi có ba thẻ đầu cùng hàng, thẻ 04 chiếm trọn hàng dưới và danh sách xông đất hai cột. Huy hiệu đầu trang chuyển sang năm xem/tuổi mụ, bỏ lặp bản mệnh nạp âm.
- **13H:** Sáu nét Nhật chủ xếp 3×2, 2 cột ở khổ trung gian và 1 cột ở điện thoại; tiết khí mobile giữ bảy li trong DOM nhưng chỉ hiện năm mục cân giữa; chấm giờ hiện tại 5 px. Nút nổi mobile cao 40 px có vùng chạm mở rộng; chân trang dùng hình thoi 7 px, căn ấn thương hiệu theo đầu dòng.
- **13I:** Thêm `kiem_r13.mjs`, bộ điều phối `chay_12_cong_r13.mjs`, kiểm ba mặt lịch ngoại tuyến và `kiem_anh_dai.py`. Trình xuất lưu `tbDefaultFaces[0..2]`, bỏ mọi tham chiếu tới nút dừng. Bộ chụp dùng `chup_dai.mjs` để ghép các ảnh viewport theo `scrollY` thực, không phụ thuộc texture toàn trang.

#### Số đo trên bản production cổng 3100

| Phép kiểm | Kết quả |
|---|---|
| Tâm Thiên Bàn ở 1440 px và 390 px, Sáng/Tối | `border-radius:50%`; không nút `.tb-dung`, không chữ Địa Chi lặp trong huy hiệu |
| Nút linh thú | Cả 12 nút có nhãn đầy đủ, vùng chạm từ 44×44 px |
| Đồng bộ vòng chữ/vòng nút | Cùng `220s`, cùng chiều `normal`; kiểm focus dừng thực trước khi cố định chuyển động để chụp |
| Ba mặt Nhật Ấn | Chuyển Nhật ấn → Trực/Tú/Thần sát → Canh giờ → Nhật ấn trên web và file ngoại tuyến |
| Hàng nhập Bát Tự 1440×900 | Ba cao độ đều `823,140625px`; chênh lệch `0px` |
| Hai lá mẫu Hero | 0 phần tử chữ bị tràn/cắt; đầu khung nhập ở cả hai môn dưới 840 px |
| Mệnh Điệp | Không `.an-menh`; `.an-than` là “Thân”; Ất/Dậu lần lượt Mộc/Kim, hai màu khác nhau ở cả Sáng/Tối |
| Ngày Can Chi 1680 px | Mọi cụm cao `21px`, một dòng, không chữ Địa Chi mồ côi |
| Xem tuổi 1440 px | Ba thẻ trên cao `448,453125px`, chênh `0px`; thẻ 04 rộng `1187,984375px` |
| Sáu nét Nhật chủ 1440 px | Ba thẻ đầu cùng top `761,015625px`, ba thẻ sau cùng top `922,703125px` |
| Ảnh Bát Tự dài 390/1440 | `390×40464` và `1440×22715` điểm ảnh CSS; 0 dải trắng rỗng, có vùng chân trang màu mực ở đáy |

Số liệu máy: [Chromium](anh_mau_lam_ngoc/r13/so_do.json), [WebKit](anh_mau_lam_ngoc/r13/webkit/so_do.json), [kiểm ảnh dài](anh_mau_lam_ngoc/r13/kiem/anh_dai.json).

#### 12 cổng kiểm

| Cổng | Kết quả |
|---|---|
| 1 · Chuẩn chữ | 0 lỗi chặn; 4 cảnh báo có sẵn |
| 2 · TypeScript, ESLint, production build | Đạt; dựng 26/26 tuyến |
| 3 · Khớp bộ luận và bộ tính | Tử Vi 50/50, Bát Tự 50/50; bộ tính 4/4 ca giả, khớp từng byte |
| 4 · Tương phản | 178/178 cặp tĩnh và 64/64 ca động đạt |
| 5–6 · Tương tác Tử Vi | Chromium 46/46, WebKit 46/46; PNG giữ 1662 px |
| 7–8 · Tương tác Bát Tự | Chromium 79/79, WebKit 79/79 |
| 9 · Công cụ Mức 3 | 22/22 |
| 10 · Hình học và trợ năng | 70 ca ô cung + 10 lượt Tuần/Triệt/Tam hợp đạt; đường nối Bát Tự 70/70; trợ năng 0 lỗi ở 390 px và phóng 200% |
| 11 · Hậu trường và PDF | 111/111; Tử Vi 29 trang, Bát Tự 26 trang, bài nền 17 trang; không trang trắng, phông nhúng, nền in trắng |
| 12 · R13, ngoại tuyến, ảnh | R13 đạt Chromium/WebKit; mỗi trình duyệt kiểm file ngoại tuyến 4/4 khổ/chế độ với 0 yêu cầu mạng; ảnh đa khổ và ảnh dài có nhật ký riêng |

[Kết quả máy cổng 1–11](anh_mau_lam_ngoc/r13/kiem/ket_qua.json), [toàn bộ nhật ký](anh_mau_lam_ngoc/r13/kiem/), [R13 Chromium](anh_mau_lam_ngoc/r13/kiem/r13_chromium.log), [R13 WebKit](anh_mau_lam_ngoc/r13/kiem/r13_webkit.log), [ngoại tuyến Chromium](anh_mau_lam_ngoc/r13/kiem/ngoai_chromium.log), [ngoại tuyến WebKit](anh_mau_lam_ngoc/r13/kiem/ngoai_webkit.log).

Các bộ kiểm chức năng dùng giảm chuyển động để không đợi mục tiêu đang quay; riêng Khai Môn và R13 kiểm chuyển động bình thường. Đã cập nhật bộ kiểm tìm Ngọ bằng tên trợ năng thay vì chữ dưới icon mà R13 yêu cầu bỏ. Lượt cuối căn lại Tàng Can lá mẫu và dọn quy tắc tròn ở CSS gốc; đã dựng lại, chạy lại kiểu/lint/tương phản/trợ năng/tương tác Tử Vi và R13, xuất lại HTML. Các kiểm còn lại đã đạt trước lượt này. Không sửa bộ tính, dữ liệu luận hoặc khóa môi trường User.

#### Bộ ảnh bắt buộc và bản ngoại tuyến

| Nhóm ảnh | Sáng | Tối |
|---|---|---|
| 01 · Hero mặc định | [1440](anh_mau_lam_ngoc/r13/01-hero-mac-dinh-1440-sang.jpg) | [1440](anh_mau_lam_ngoc/r13/01-hero-mac-dinh-1440-toi.jpg) |
| 01b · Hero mobile | [390](anh_mau_lam_ngoc/r13/01b-hero-mobile-390-sang.jpg) | [390](anh_mau_lam_ngoc/r13/01b-hero-mobile-390-toi.jpg) |
| 02 · Chọn Ngọ | [Ảnh](anh_mau_lam_ngoc/r13/02-hero-chon-ngo-1440-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r13/02-hero-chon-ngo-1440-toi.jpg) |
| 02b · Tâm mặt 2 | [Ảnh](anh_mau_lam_ngoc/r13/02b-tam-nhat-an-mat2-1440-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 03 · Song Quyển và nét khắc | [Ảnh](anh_mau_lam_ngoc/r13/03-song-quyen-net-khac-1680-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r13/03-song-quyen-net-khac-1680-toi.jpg) |
| 04 · Lá số và Mệnh Điệp | [Ảnh](anh_mau_lam_ngoc/r13/04-la-so-menh-diep-1440-sang.jpg) | [Ảnh](anh_mau_lam_ngoc/r13/04-la-so-menh-diep-1440-toi.jpg) |
| 04b · Mệnh Điệp cận cảnh | [Ảnh](anh_mau_lam_ngoc/r13/04b-menh-diep-can-canh-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 05 · Chọn ngày | [Ảnh](anh_mau_lam_ngoc/r13/05-chon-ngay-khong-rot-chu-1680-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 05b · Xem tuổi | [Ảnh](anh_mau_lam_ngoc/r13/05b-xem-tuoi-can-cot-1680-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 06 · Hero Tử Vi | [Ảnh](anh_mau_lam_ngoc/r13/06-hero-la-mau-khong-cat-chu-tuvi-1440-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 06b · Hero Bát Tự | [Ảnh](anh_mau_lam_ngoc/r13/06b-hero-la-mau-khong-cat-chu-battu-1440-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |
| 07 · Sáu thẻ Bát Tự | [Ảnh](anh_mau_lam_ngoc/r13/07-bat-tu-luoi-3x2-1440-sang.jpg) | Theo yêu cầu chỉ chụp Sáng |

17 ảnh chính, [bản cùng bộ WebKit](anh_mau_lam_ngoc/r13/webkit/) và [240 ảnh đa khổ](anh_mau_lam_ngoc/r13/da_kho/) đều dùng hồ sơ giả. Ảnh kiểm mắt cố định vòng xoay sau khi đã kiểm dừng/chạy thực, không bỏ hiệu ứng trong mã ứng dụng. Ảnh cận lá số ẩn lớp thanh đầu/nút nổi trong lúc chụp để không che hàng cung trên.

[HTML độc lập mới](phuong_an/alt_thien_ban_standalone.html): **4.078.853 byte**, SHA-256 **`09aa8b053d9c126ef0f9e20f2b14a8ddc4eb33011d8f6f9d6a609eb12a62ce61`**.

#### Chờ duyệt và tinh chỉnh cuối

Antigravity duyệt mắt cả Sáng/Tối trên máy tính và điện thoại, đặc biệt độ sâu men kính, độ sáng chữ Triện, nét khắc bộ icon và mây/núi Song Quyển. Chưa gộp nhánh; giữ nguyên quyền duyệt mỹ thuật cuối của Antigravity. Không còn yêu cầu người dùng thao tác kỹ thuật để nhận bản bàn giao.

### [Biên bản Nghiệm thu & Tinh chỉnh cuối R13 · Antigravity] · `ĐẠT`

- **Thời gian:** `2026-12-10 21:32 +07:00` (nhánh `redesign-lam-ngoc`).
- **Kết luận:** **ĐẠT** toàn diện 13A–13I sau đợt tinh chỉnh cuối 12 tệp của Antigravity và kiểm mắt độc lập 17/17 ảnh tại [r13_chot/](anh_mau_lam_ngoc/r13_chot/).
- **12 điểm tinh chỉnh cuối Antigravity đã hoàn thiện trực tiếp:**
  1. `ThienVienDiaPhuongSvg.tsx` & `alt-trang-chu.css`: thay `linearGradient` `objectBoundingBox` sang `radialGradient` `userSpaceOnUse` theo tâm `(chonPos)` để tia vàng hội tụ hiện sắc nét ở cả trục dọc 6h/12h (`Ngọ`/`Tý`); khắc phục lỗi 3 nút Tam Hợp/Xung Chiếu biến thành lỗ đen ở Chế độ Tối (khôi phục nền sứ trắng + viền vàng kim `#E5BF6A`); ẩn chấm đỏ `is-namnay` khi đang chọn Chu Sa; tách gạch chân `.tb-tam-link-txt` không đâm xuyên `→`; đổi nhãn tâm sang **`Lịch hôm nay`** theo chốt của Vương Nguyễn; sửa gãy dòng Mặt 2 (`Trực ...` / `Sao ...`), tiêu đề Mặt 3 (`Giờ ...`), khôi phục chữ `" nhuận"`, cân 6 giờ Hoàng đạo `3+3`; vá tràn tâm ở `320px` và vá lỗi specificity `[data-theme="toi"] .tb-nut-in` phình nút `42px` trên Mobile Tối `390px` (về chuẩn `34px`).
  2. `TrangChu.tsx`: dịch chòm sao & thu gọn Tam Phương Quyển Giáp (`scale(0.84)`) hết cắt mép, thay mây rối đáy tam giác bằng 2 nét sương mảnh; cân khung Tứ Trụ Quyển Ất.
  3. `TrangTuVi.tsx`, `alt-tu-vi.css` & `alt.css`: đồng bộ bỏ `[M]` và đổi `[T]` → `Thân` trong Hộp Xem nhanh `#tv-xem`; khôi phục đủ 4 màu Tứ Hóa trên `.cn-lg` và đồng bộ màu `Quyền` tím trên 4 thẻ Tứ Hóa nhỏ ở Hero Tử Vi; xóa khoảng trống đầu Mệnh Điệp ở `<= 720px`.
  4. `HieuUngCuon.tsx`, `TrangChonNgayTot.tsx`, `TrangXemTuoi.tsx`, `ThanhCongCuNoi.tsx`, `bat-tu.css`, `alt.css`: gỡ `.alt-ngay-item` khỏi reveal để 31/31 thẻ ngày hiển thị tức thì; tách dòng âm lịch/Can Chi không rớt chữ `Tuất`; sửa `Mùng 11..30` → `Ngày 11..30`; biến metadata thành pill gọn (bỏ dấu `·` mồ côi); đổi huy hiệu `/xem-tuoi` đọc trạng thái Thái Tuế/Tam Tai thật và bỏ `aria-hidden`; chuyển lưới 12 canh giờ `<= 560px` sang `3×4` thoáng chữ; thu icon nút nổi mobile về `14px`; căn trái `.bt-nc-dinhgiong` trên mobile.
- **Bằng chứng kiểm định sau tinh chỉnh cuối (12/12 cổng đạt):** `tsc --noEmit` (`0`), `eslint` (`0`), `npm run build` (`26/26` tuyến), `lint_chu.py` (`0` lỗi chặn), `kiem_khop_luan` Tử Vi `50/50` & Bát Tự `50/50`, `kiem_tuong_phan dong` (`178/178` tĩnh + `64/64` động), `kiem_cong_cu_muc3` (`22/22`), `kiem_la_so_tu_vi` (`100%`), `kiem_duong_noi` (`70/70`), `kiem_tro_nang` (`0` lỗi), `kiem_tuong_tac_tu_vi` (`46/46`, cập nhật assert canh giờ `3×4` mobile), `kiem_tuong_tac_bat_tu` (`79/79`), `kiem_hau_truong` (`111/111`), `kiem_in` (`29/26/17` trang), `kiem_r13` (`17/17` ảnh tại [r13_chot/](anh_mau_lam_ngoc/r13_chot/)), `kiem_standalone_alt` (`4/4` Chromium + `4/4` WebKit, `0` yêu cầu mạng).
- **HTML ngoại tuyến mới:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) — **4.090.599 byte**, SHA-256 **`7e8ea3b8f39ef4a7bca353916ecf68bff114c31bf6a0844f0596445e03cdd716`**.
- **Bước tiếp theo:** Triển khai gói **`R14`** (hoàn thiện 3 lỗi P0, 14 mục P1, chuẩn hóa thuật ngữ, dọn CSS chết, và **Hệ thống Phối màu 60–30–10 + tái cân đối hình học 7 trang con** như tờ lịch vuông số lớn ở `/chon-ngay-tot`) và gói **`R15`** (đại tu tiếng Việt Bát Tự xem ngay theo 7 mẫu chuẩn của Vương Nguyễn).

### [Mở gói R14 · Antigravity giao Codex] · `SẴN SÀNG THI CÔNG R14`

- **Thời gian:** `2026-12-10 22:55 +07:00` (Vương Nguyễn đã duyệt triển khai gói `R14` trên nền `R13 ĐẠT`, nhánh `redesign-lam-ngoc`).
- **Tài liệu thi công bắt buộc đọc trọn vẹn (không tự lược bớt):** [KE_HOACH_R14_THI_CONG.md](KE_HOACH_R14_THI_CONG.md) — gồm đủ 5 hạng mục `14A` (hệ token `60–30–10` thoát xanh toàn tập + tái cân đối hình học 7 trang con, trọng tâm là tờ lịch vuông số ngày lớn `42–46px` ở `/chon-ngay-tot` và bung lưới `6` thẻ Nhật Chủ `/bat-tu`), `14B` (chặn 3 lỗi `P0`), `14C` (14 mục `P1`), `14D` (chuẩn hóa thuật ngữ **`Hỷ`/`Hỷ thần`**, **`Xem ngay`/`Luận sâu`**, **`Đại vận & lưu niên`**, **`Thập thần`**, nâng cao `P2`, dọn 5 tệp CSS chết + `DaLap.tsx` + code cũ `tuvi/luan.ts`), và `14E` (viết `kiem_r14.mjs`, chạy đủ 12 cổng + `kiem_r13`, xuất lại HTML ngoại tuyến và chụp bộ ảnh `docs/thiet_ke/anh_mau_lam_ngoc/r14/`).
- **Ranh giới cứng:** Không đụng Thiên Bàn `13A` trên `/`, không sửa `engine/`, `goi_bat_tu/`, `luan/bat_tu/` (dành riêng cho gói `R15` do Antigravity biên tập tiếng Việt); chưa commit/gộp nhánh trước khi Antigravity duyệt mắt cuối.

### [Bàn giao R14 · Codex] · `CHỜ RÀ SOÁT`

- **Thời gian:** 2026-12-10 23:42 +07:00; nhánh `redesign-lam-ngoc`. Đã thi công 14A–14E theo [đặc tả R14](KE_HOACH_R14_THI_CONG.md). Antigravity duyệt mỹ thuật và tinh chỉnh cuối; chưa commit hoặc gộp nhánh.
- **14A:** Gộp token thành một khối cho mỗi chế độ, áp dụng mặt sứ ấm và hộc giấy ngà cho bảy trang con. Tờ lịch desktop cao **136,59 px**, số ngày **44 px**, màu theo ba mức Cát/Hung; mobile chuyển ngang **28 px**. Lưới nét Nhật chủ rộng **94,11%** thẻ, ba nền Dụng/Hỷ/Kỵ khác nhau. Sửa giờ Hoàng đạo, lịch tháng, ba tab mobile, màu hành xông đất, cụm chọn giới tính/lịch, hành động hồ sơ và hai hàng công cụ Tử Vi mobile.
- **14B:** Ngày/giới tính/lịch mới tạo mã mới và giữ hồ sơ cũ; sửa tường minh trong Hồ sơ giữ mã. Có Lập người mới đặt trắng mà không tự điền lại. Dùng chung `nhanNgayAm()`. Hai môn dùng `inAnToan()`, giữ trang in tới khi đóng hộp thoại; lọc cả hai tên mẫu, khóa xuất kép và báo lỗi PNG trong trang.
- **14C:** Giữ đủ 60 phút và phút lẻ khi sửa; Ẩn ngày sinh che tên/ngày có chọn lọc trong lá số, phóng to và PNG; Tứ Hóa tra độ sáng và có giải thích dự phòng; SVG dùng `useId()`; sửa nhảy vận và đại vận trước khởi vận; đưa đúc kết/phụ lục vào cuối PDF; bỏ chip/định giọng lặp; số liệu Hero 4.127/145. Năm sinh từ 1920 tới năm hiện tại; lịch đổi ngày mặc định hôm nay, có liên kết hai môn và cuộn chi tiết mobile; xóa hết xác nhận hai chạm, hoàn tác 10 giây. Đầu trang /vao tối giản, menu mobile có trạng thái hiện tại và một lối Hồ sơ. Phương pháp/chân trang nêu đúng luồng dữ liệu. Hỏi AI có phiên theo khóa hồ sơ, hủy yêu cầu cũ, khóa gửi kép, đậm/danh sách React và xóa lịch sử. Khai Môn chỉ chạy ở /; giờ chưa rõ ghi đầy đủ.
- **14D:** Chuẩn hóa Hỷ, Xem ngay/Luận sâu, Đại vận & lưu niên, Thập thần, Tàng can và các nhãn trong bảng đặc tả; giữ tương thích khóa JSON cũ. Chú giải chạm/ngoài/Esc, vùng chạm tối thiểu 44 px; ScrollSpy theo cuộn thực của người đọc, giữ lựa chọn thủ công và chỗ đọc khi tải lại. Tách `useDanhSach` sang `lib/use-ho-so.ts`, xóa `DaLap.tsx`, giữ năm export đang dùng của `tuvi/luan.ts`, dùng một observer reveal ở layout. Xóa năm tệp CSS không còn import và **98 quy tắc / 182 dòng CSS chết**, có [danh sách đối chiếu](anh_mau_lam_ngoc/r14/css_da_don.json).
- **Ranh giới:** Trong lượt R14 không sửa `ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css`, `engine/`, `goi_bat_tu/` hoặc kho lời `luan/`. Giữ màu cục bộ Thiên Bàn R13A khi đổi token chung; bộ kiểm R13 đạt. Mọi ca và ảnh dùng hồ sơ giả chuẩn dự án.

| Cổng | Kết quả |
|---|---|
| Chữ | 0 lỗi chặn |
| TypeScript, ESLint, production | 0 lỗi/cảnh báo; 26/26 tuyến |
| Khớp bộ luận/bộ tính | Tử Vi 50/50; Bát Tự 50/50; bộ tính 4/4 |
| Tương phản | 178/178 cặp tĩnh, 64/64 ca động |
| Tử Vi Chromium / WebKit | 46/46 mỗi trình duyệt |
| Bát Tự Chromium / WebKit | 79/79 mỗi trình duyệt |
| Công cụ Mức 3 | 22/22 |
| Lá số / đường nối / trợ năng | 70 tổ hợp lá số + 10 ca Tuần/Triệt; đường nối 70/70; trợ năng 0 lỗi |
| Hậu trường | 112/112 (thêm ca chạm đầu chưa xóa) |
| PDF | Tử Vi 29; Bát Tự Luận sâu 26; Xem ngay 17 trang; Bát Tự dưới 32 trang |
| R13 / R14 / kiểm bổ sung | Không hồi quy R13; R14 10/10; bổ sung 4/4 |
| HTML ngoại tuyến | Chromium 4/4; WebKit 4/4; 0 yêu cầu mạng |

**Kiểm bổ sung:** Sửa hồ sơ vẫn giữ 07:17; mã hồ sơ giữ khi sửa tường minh. Trang in tồn tại sau 1,1 giây, dọn sau `afterprint` và trả lại chế độ Tối; PDF có đúc kết/phụ lục. Hỏi AI gửi kép chỉ tạo một yêu cầu và xóa được lịch sử; marker SVG không trùng khi có bản in.

**Bộ ảnh:** [28 ảnh chất lượng 90, đủ tên Mục 5.3](anh_mau_lam_ngoc/r14/README.md), kèm [ảnh hồi quy R13](anh_mau_lam_ngoc/r14/kiem_r13/), [số đo R14](anh_mau_lam_ngoc/r14/kiem_r14.json), [17 nhật ký cổng kiểm](anh_mau_lam_ngoc/r14/kiem/ket_qua.json). Đã rà ảnh Sáng/Tối và mobile; Antigravity giữ quyền duyệt thẩm mỹ cuối.

**HTML ngoại tuyến:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html), **4.095.617 byte**, SHA-256 **`811e0d4d42acbc419eeb2d5ad48f64e6f8e596def064f93e5241276f723593f6`**.

**Bàn giao:** Cổng **3100 đã dừng**, kiểm lại không có tiến trình lắng nghe. Không còn cổng kỹ thuật trượt. Chờ Antigravity duyệt ảnh và tinh chỉnh cuối; nội dung luận Bát Tự R15 giữ nguyên phạm vi riêng.

### [Mở gói R14.1 · Antigravity duyệt mắt R14 & giao Codex] · `SẴN SÀNG THI CÔNG R14.1`

- **Thời gian:** `2026-12-11 00:50 +07:00` (sau khi Antigravity duyệt mắt đủ 28 ảnh `r14/` và Vương Nguyễn chốt **Phương án A · Bạch Sứ & Ngân Thạch** + **Màu chữ Cách 1**).
- **Kết luận nghiệm thu R14:** Chưa chốt `ĐẠT` vì hai nhóm vấn đề:
  1. **Xung đột bảng màu:** Tông ngà vàng / giấy manila (`#F5F1E8`, `#F6ECD8`, `#EAE5DA`, `#FCFBF8`, `#F5EFE2`) và nâu bùn (`#252017`, `#272218`) chọi nhiệt độ màu với khung Lam Băng Ngọc (`#DCEAF1` / `#0D141C`). Đổi toàn bộ sang **Phương án A · Bạch Sứ & Ngân Thạch** (`#FFFFFF` / `#F5F7F9` / `#ECEFF3` + viền Vàng Kim; Tối `#121B25` / `#192430` / `#1C2B3B`, giữ nguyên Màu chữ Cách 1).
  2. **8 lỗi duyệt mắt & chính tả cần vá dứt điểm:** (1) 5 lỗi chính tả `"Chỷ"`/`"chỷ"` trong `vi.ts`; (2) tiêu đề `<h2>` `/tu-vi` vẫn lộ ngày sinh `19/9/1990` khi bật `Ẩn ngày sinh`; (3) chấm xanh Hoàng đạo đè lên chữ số ngày âm ở Lịch tháng `/lich-van-nien`; (4) lặp đôi thẻ `.alt-cal-legend` ở `TrangLichVanNien.tsx:210–211`; (5) hai liên kết cuối thẻ Lịch ngày `.alt-lich-foot` dính sát `0 px`; (6) rớt dòng pill trạng thái trên mobile `/chon-ngay-tot` và Thẻ 03 `/xem-tuoi`; (7) cắt chữ `<select>` `Năm xem vận hạn` trên `/tu-vi` + xóa hardcode `bat-tu.css:679` & block rỗng `alt-tu-vi.css:645`; (8) đồng bộ mô tả `TrangMonBatTu.tsx:104` thành `"Đại vận & lưu niên và 10 chương luận giải."`.
- **Tài liệu thi công bắt buộc đọc trọn vẹn:** [KE_HOACH_R14_1_THI_CONG.md](KE_HOACH_R14_1_THI_CONG.md) (`14.1A`–`14.1C`, mở rộng `kiem_r14.mjs` lên `14/14`, xuất 28 ảnh mới vào `docs/thiet_ke/anh_mau_lam_ngoc/r14_1/`, giữ nguyên `r14/` cũ làm đối chứng).
- **Ranh giới cứng:** Không đụng Thiên Bàn `13A` trên `/` (giữ 2 dòng `.tb-ban` tại `alt.css:1698–1699`), không sửa `engine/`, `goi_bat_tu/`, `luan/`; chưa commit hoặc gộp nhánh trước khi Antigravity duyệt mắt `r14_1/`.

### [Bàn giao R14.1 · Codex] · `CHỜ RÀ SOÁT`

- **Thời gian:** 2026-12-11 01:11 +07:00, nhánh `redesign-lam-ngoc`. Thi công đủ 14.1A–14.1C theo [đặc tả](KE_HOACH_R14_1_THI_CONG.md). Chưa commit/gộp nhánh; Antigravity duyệt mắt và tinh chỉnh cuối.
- **14.1A:** Áp Phương án A · Bạch Sứ & Ngân Thạch, giữ Màu chữ Cách 1. Mặt thẻ Sáng `#FFFFFF`, hộc `#F5F7F9`; Tối `#121B25` / `#192430` / `#1C2B3B`. Dùng viền vàng mảnh cho lựa chọn và giờ Hoàng đạo; chip Hỷ xám sứ có viền kim. Bàn Bốn Trụ và Hero dùng chung biến gradient, đã xóa hai dòng hardcode lặp. Quét CSS: **0 mã màu cũ** trong danh sách cấm.
- **14.1B:** Đã sửa đủ tám nhóm lỗi: năm chữ Chỉ/chỉ; tiêu đề Tử Vi che tên/ngày sinh theo cờ Ẩn ngày sinh; chấm Hoàng đạo vào luồng flex cạnh số âm; một dòng chú thích có đủ Hôm nay/Đang chọn; tách hai liên kết lịch; giữ pill mobile và badge Thẻ 03 cùng hàng; nhãn chọn năm ngắn gọn, cột rộng hơn và bỏ CSS rỗng; mô tả Bát Tự thống nhất 10 chương với Đại vận & lưu niên.
- **14.1C:** `kiem_r14.mjs` giữ 10 kiểm cũ, mở rộng kiểm riêng tư ở tiêu đề và thêm 4 kiểm mới. Kiểm thêm tên giả riêng, badge Thẻ 03 và đo độ rộng chữ trong select. `kiem_r14_bo_sung.mjs` nhận thư mục đầu ra để giữ nguyên toàn bộ bằng chứng R14 cũ. Bộ điều phối riêng: `chay_12_cong_r14_1.mjs`.

| Cổng | Kết quả |
|---|---|
| Chữ / TypeScript / ESLint / production | 0 lỗi chặn; 0 lỗi kiểu; 0 lỗi/cảnh báo; 26/26 tuyến |
| Khớp bộ luận và bộ tính | Tử Vi 50/50; Bát Tự 50/50; bộ tính 4/4 |
| Tương phản | 178/178 cặp tĩnh; 64/64 ca động |
| Tử Vi Chromium / WebKit | 46/46 mỗi trình duyệt |
| Bát Tự Chromium / WebKit | 79/79 mỗi trình duyệt |
| Công cụ Mức 3 | 22/22 |
| Lá số / đường nối / trợ năng | 70 tổ hợp lá số + 10 ca Tuần/Triệt; đường nối 70/70; trợ năng 0 lỗi |
| Hậu trường | 112/112 |
| PDF | Tử Vi 29; Bát Tự Luận sâu 26; Xem ngay 17 trang |
| R13 / R14.1 / kiểm bổ sung | Không hồi quy; 14/14; 4/4 |
| HTML ngoại tuyến | Chromium 4/4; WebKit 4/4; 0 yêu cầu mạng |

| Điểm duyệt mắt | R14 trước sửa | R14.1 sau sửa |
|---|---|---|
| Thẻ ngày / hộc lịch Sáng | Ngà vàng | Trắng đặc / rgb(245,247,249) |
| Tiêu đề khi Ẩn ngày sinh | Còn ngày sinh | Năm Canh Ngọ · Dương Nam; không tên/ngày sinh |
| Chấm Hoàng đạo / ngày âm | Có thể đè nhau | Không giao nhau: 17 ô ở 1440px; 17 ô ở 390px |
| Chú thích lịch tháng | 2 dòng | 1 dòng |
| Hai liên kết cuối lịch | Sát nhau | Cách 22px |
| Pill mobile và badge tuổi làm nhà | Có thể rớt hàng | Giữ góc phải cùng hàng tiêu đề |
| Năm xem | Tự động theo hôm nay (khuyên dùng) | Tự động (năm hiện tại), đo đủ bề ngang |
| Chính tả / số chương mô tả | Chỷ/chỷ; 11 chương | Chỉ/chỉ; 10 chương |

**Ảnh:** [28 ảnh mới chất lượng 90](anh_mau_lam_ngoc/r14_1/README.md), đúng tên bộ R14, giữ nguyên [r14/](anh_mau_lam_ngoc/r14/). Có [14 tiêu chí và số đo](anh_mau_lam_ngoc/r14_1/kiem_r14.json), [4 kiểm bổ sung](anh_mau_lam_ngoc/r14_1/kiem_bo_sung.json), [nhật ký 17 phép kiểm](anh_mau_lam_ngoc/r14_1/kiem/ket_qua.json) và [kiểm bảo toàn nền](anh_mau_lam_ngoc/r14_1/bao_toan_nen.json). Đã rà trực quan bộ ảnh mới; Antigravity giữ quyền duyệt mỹ thuật cuối.

**HTML ngoại tuyến:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html), **4.098.271 byte**, SHA-256 **`87d4bc8f85d76502a7cd0a72bd9bdd33dc02c3ab7868db321337623677f1866e`**.

**Ranh giới và bàn giao:** 92 tệp đối chứng giữ nguyên mã băm, gồm toàn bộ `r14/`, SVG Thiên Bàn, `alt-trang-chu.css` và `ngu-hanh.css`; hai dòng cô lập `.tb-ban` nguyên văn. Không sửa `engine/`, `goi_bat_tu/` hoặc `luan/`. Cổng **3100 đã dừng**, không có tiến trình lắng nghe. Không còn cổng kiểm trượt; **CHỜ RÀ SOÁT** trước khi Antigravity chốt ĐẠT và chuyển R15.

### [Nghiệm thu R14.1 · Antigravity] · `ĐẠT`

- **Thời gian:** `2026-12-11 01:28 +07:00`, nhánh `redesign-lam-ngoc`.
- **Kết quả kiểm tra độc lập:**
  - Chạy lại trực tiếp `tsc --noEmit` (`0` lỗi), `kiem_tuong_phan.mjs` (`178/178` cặp tĩnh đạt), `lint_chu.py src/chu/vi.ts` (`chan=0`), xác nhận cổng `3100` đã tắt, `web\.next` và `web\bo-tinh` đủ quyền ghi bình thường; đối chiếu SHA-256 tệp `alt_thien_ban_standalone.html` khớp chính xác (`87d4bc8f85d76502a7cd0a72bd9bdd33dc02c3ab7868db321337623677f1866e`, `4.098.271` byte).
  - Quét toàn bộ `web/src/styles/` còn **0** mã màu vàng be / nâu bùn cũ; quét toàn bộ `web/src/` còn **0** chữ `"Chỷ"`/`"chỷ"`.
  - Kiểm tra đủ **28/28 ảnh** trong `docs/thiet_ke/anh_mau_lam_ngoc/r14_1/` cùng ảnh đối chiếu `kiem_r13/`: **Phương án A (Bạch Sứ & Ngân Thạch)** kết hợp **Màu chữ Cách 1** hiển thị trong trẻo, đồng tông với khung Lam Băng Ngọc ở cả hai chế độ Sáng và Tối; toàn bộ **8 lỗi của R14** đã được khắc phục sạch và khóa bằng `14/14` bài kiểm tự động trong `kiem_r14.mjs`; **0 lỗi phát sinh mới**, Thiên Bàn `R13A` giữ nguyên trạng.
- **Lưu ý nhỏ để dành (có sẵn từ trước R14.1):** Trên màn hình điện thoại `390 px` của bảng lá số Tử Vi (`06d-tu-vi-390-sang.jpg`), nhãn nhỏ `Thân` trong cung `Tài Bạch` hơi bị xén mép phải do ô tiêu đề cung đặt `overflow: hidden`.
- **Bước tiếp theo:** Gửi người dùng xem bản `R14.1` (có thể mở thử [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html)); nếu đồng ý thì chuyển sang **`R15` (viết lại văn xuôi tiếng Việt cho phần xem ngay của Bát Tự)** theo `audit_va_ke_hoach_hoan_thien_r14_ngon_ngu.md`.

### [Mở gói R15 · Antigravity lập kế hoạch & giao Codex / ChatGPT] · `SẴN SÀNG THI CÔNG R15`

- **Thời gian:** `2026-12-11 02:30 +07:00` (Vương Nguyễn chốt triển khai `R15` trước trên nền `R14.1 ĐẠT`, nhánh `redesign-lam-ngoc`).
- **Tài liệu thi công bắt buộc đọc trọn vẹn:** [KE_HOACH_R15_THI_CONG.md](KE_HOACH_R15_THI_CONG.md) — gồm `15A` (chữa 5 lỗi tầng ghép `khop`/`viet` Python ↔ TypeScript, tách `net_rieng`/`khong_phai` cho 12 thẻ `BT.TT.THE.*`, viết lại `so_y` bỏ mâu thuẫn bù hành và lỗi *"ở mức thân nhược"*, cải tổ Chương 10 với `NHAC_QUAN_HE_DAI_VAN` riêng và 3 tầng lứa tuổi `< 18 / 18–59 / >= 60`, sửa `gopKhoiDoan` ở `KhungLuan.tsx`, tinh chỉnh `tu-dien.ts` và lưu 7 mẫu chuẩn vào `vi_du_nguoi_dung.yaml`), `15B` (biên tập lại, phá khuôn và mở rộng lớp nghĩa tiếng Việt cho cả 7 kho YAML `314 → 334` mục), `15C` (nâng `lint_chu.py` & `tu_dien_thay.yaml` an toàn với Tử Vi), `15D` (đạt `cham.py` `50/50` × `10/10`, khớp từng byte `50/50` Python ↔ TypeScript, xuất 5 bài mẫu HTML mới + báo cáo số đo trước/sau, kiểm đủ bộ web và cập nhật HTML ngoại tuyến).
- **Không gian mở:** Cho phép Codex / ChatGPT tự tra cứu nguồn gốc sẵn có (`engine/bat_tu/knowledge/co_so_the.json`, `goi_bat_tu/2_co_so_tri_thuc/`, chỉ đọc) và cách diễn đạt tiếng Việt chuẩn mực để làm sâu thêm các tầng nghĩa đời sống, tuân thủ nghiêm 7 mẫu hiệu chuẩn của Vương Nguyễn và giới hạn phạm vi bài Xem ngay.
- **Ranh giới cứng:** Không sửa `engine/`, `goi_bat_tu/`, `luan/tu_vi/`, `web/src/styles/`; chưa commit/gộp nhánh trước khi Antigravity kiểm định độc lập.

### [Bàn giao R15 · Codex] · `CHỜ RÀ SOÁT`

**Kết quả:** Hoàn tất 15A–15D trên `redesign-lam-ngoc`, giờ bàn giao `03:26 +07:00`. Các cổng kỹ thuật đạt; Antigravity cần duyệt độc lập lớp nghĩa và giọng văn. Chưa commit/gộp nhánh. Cổng **3100 đã dừng**, có [kết quả xác nhận](anh_mau_lam_ngoc/r15/kiem/cong_3100.json).

**15A:** Tách `net_rieng` và `khong_phai` cho 12 thẻ tính cách, bỏ ba câu đối chứng xoay vòng và đường lấy `ly` làm lời đọc. Bảng diễn đạt độ mạnh, Thập thần và quan hệ ở `ngon_ngu.py` được xuất dùng chung qua `hang_so`. Tổng quan hết câu gãy, nhãn máy cộc và lời khuyên tự bù hành; 100 đoạn Tổng quan trên 50 ca có câu dài nhất **22 chữ**, dưới giới hạn 28. Chương 10 có 30 mục Đại vận theo ba nhóm tuổi, tách 18 câu quan hệ Đại vận khỏi Lưu niên, dùng cùng bộ đếm lặp cho bảng và các năm. Giữ đoạn kết luận độc lập trong `KhungLuan.tsx`, giữ in đậm và chạm căn cứ. Làm mượt từ điển chạm, lưu đúng bảy mẫu người dùng; sửa thêm câu diễn giải cơ quan cơ thể còn sót ở Tổng quan thành liên hệ truyền thống, không dùng để đánh giá cơ quan.

**15B–15C:** Rà lại toàn bộ bảy kho lời, giữ điều kiện và căn cứ; bổ sung 20 mục Đại vận trẻ/cao niên, tăng phương án diễn đạt. Tự soát `tu_nhien: 4`, không coi là điểm duyệt độc lập. Thêm chín cụm chặn và năm cụm cảnh báo vào từ điển; cảnh báo lặp khuôn cấp tệp không làm thay đổi điều kiện chặn. Giữ nguyên năm cụm tiếng Việt người dùng yêu cầu bảo vệ.

| Số đo | Trước R15 | Sau R15 |
|---|---:|---:|
| Mục / phương án câu | 314 / 498 | **334 / 558** |
| Câu nền 120 mục | 120 phương án đều 4 câu | **30 × 2 câu; 88 × 3 câu; 2 × 4 câu** |
| Câu nền mở bằng “Bạn” | 92,50% | **42,50%** |
| Câu nền kết chứa “giúp” | 84,17% | **0%** |
| Bốn ẩn dụ khí hậu còn sót | 4 | **0** |
| Mục Đại vận | 10 | **30**, đủ ba lứa tuổi |
| Số chữ bài, nhỏ nhất / trung bình / lớn nhất | 1.795 / 1.964,6 / 2.162 | **1.314 / 1.436,6 / 1.568** |
| Chip căn cứ nhỏ nhất | 96,61% | **96,61%** |

**15D · Kiểm và chứng cứ:**

| Nhóm kiểm | Kết quả |
|---|---|
| `cham.py` | **50/50**, cả 10 tiêu chí; 0 lỗi chặn, mâu thuẫn và phạm vi |
| Khớp Bát Tự Python ↔ TypeScript | **50/50 từng byte**, TB 3,75 ms, tối đa 10,48 ms, dưới 50 ms |
| Tử Vi / bộ tính Bát Tự | **50/50** / **4/4**, không hồi quy |
| Kiểm R15 bổ sung | **500 hàng**: 92 trẻ, 207 trưởng thành, 201 cao niên; 0 câu đi làm sai lứa tuổi; kiểm ranh giới 18/60 |
| Lặp bốn chữ toàn Chương 10, gồm bảng | Tối đa **2** |
| Chữ / kiểu / ESLint / production | Lint 33 tệp **0 lỗi chặn**, test lint đạt; TypeScript 0 lỗi; ESLint 0 lỗi/cảnh báo; **26/26 tuyến** |
| Tương tác Chromium & WebKit | Tử Vi **46/46**, Bát Tự **79/79** trên mỗi trình duyệt |
| Tương phản / trợ năng | **178/178** tĩnh + **64/64** động; trợ năng 0 lỗi |
| Công cụ / lá số / đường nối / hậu trường | **22/22**; mọi tổ hợp lá số đạt; đường nối **70/70**; hậu trường **112/112** |
| PDF | Tử Vi **29**, Bát Tự Luận sâu **26**, Xem ngay **17** trang, dưới giới hạn 32 |
| R13 / R14 / bổ sung | Không hồi quy / **14/14** / **4/4** |
| HTML ngoại tuyến | Chromium **4/4**, WebKit **4/4**, **0 yêu cầu mạng** |

**Tài liệu để duyệt:** [báo cáo trước/sau và 20 cặp câu](../../luan/bat_tu/kiem/bao_cao_thong_ke_r15.json), [50 câu phân tầng](../../luan/bat_tu/kiem/mau_50_cau_soat.json), năm bài đầy đủ [01](../../luan/bat_tu/kiem/mau_day_du/01_BT_GIA_01.html), [02](../../luan/bat_tu/kiem/mau_day_du/02_BT_GIA_02.html), [04](../../luan/bat_tu/kiem/mau_day_du/03_BT_GIA_04.html), [07](../../luan/bat_tu/kiem/mau_day_du/04_BT_GIA_07.html), [08](../../luan/bat_tu/kiem/mau_day_du/05_BT_GIA_08.html). [16 ảnh Sáng/Tối desktop/mobile và nhật ký kiểm](anh_mau_lam_ngoc/r15/README.md). Đã đọc lại 50 câu xuất và xem ảnh đọc bài, Tổng quan, căn cứ, vận trình; lượt chốt nghĩa thuộc Antigravity.

**SHA-256:**

- `luan/goi/bat_tu/v1/mo_ta.json`: `f1aa3e8a9a3060c88572c3e382ad8f9d79bffabd66df44dff4af91d45ab9c925`.
- [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html): **4.089.802 byte**, `06df9bc1e9a82f06cfccd98f0fdae92e3931b2e4b307ac537321554ac51adc04`.

**Bảo toàn và giới hạn:** 64 tệp CSS và mã/kho lời Tử Vi giữ nguyên mã băm so với đầu R15; không sửa `engine/`, `goi_bat_tu/`, không dùng ba ca thật. Giữ nguyên bộ ảnh R14/R14.1. 58 cảnh báo lint không chặn được lưu nguyên để người duyệt đối chiếu, gồm câu chuẩn dài người dùng yêu cầu giữ và cảnh báo sẵn có ở Tử Vi/giao diện. Không còn việc kỹ thuật bắt buộc đang treo; **CHỜ RÀ SOÁT** về văn phong, không tự chốt nghiệm thu độc lập.

### [Kiểm định R15 & Mở gói R15.1 · Antigravity] · `SẴN SÀNG THI CÔNG R15.1`

- **Thời gian:** `2026-12-11 04:35 +07:00` (Antigravity hoàn tất kiểm định độc lập 3 lớp cho `R15`; Vương Nguyễn chốt giao Codex thực thi gói vá `R15.1`, cho phép mềm hóa có điều kiện câu mẫu #2 `BT.QH.CHI.HOP.THANG_GIO` và sửa bảng `Thân chủ` Tử Vi theo chuẩn Nam phái).
- **Kết quả kiểm định độc lập R15:**
  - **Đạt:** `cham.py` `50/50` × `10`, Python ↔ TypeScript `50/50` từng byte cho cả Bát Tự và Tử Vi, `lint_chu.py` 33 tệp `chan = 0`, `tsc` `0` lỗi; 120 cặp Nhật chủ × Nguyệt lệnh, 12 thẻ `BT.TT.THE.*` và 30 mục Đại vận 3 tầng tuổi đúng lý pháp và thoát khuôn rõ rệt; chấm độc lập 25 câu trích từ 5 bài HTML mẫu đạt `4,08 / 5,00` (phần đã biên tập kỹ đạt `~4,6/5`).
  - **Chưa chốt `ĐẠT` — chuyển sang `R15.1` để vá 12 lỗi phát hiện:**
    1. `viet.py:528` gán cả câu `GIONG_DO_MANH` vào `nc["thân"]` làm hỏng thanh đo 5 nấc `KhoiNguHanh` cho 4/5 mức (`nacThan()` kéo về `trung hòa`) và nhồi câu 20 chữ vào thẻ đầu Tab 0.
    2. `khop.py:669` ghi sai `"thuộc tiết đầu thu / cuối hạ / cuối đông"` (nhầm mùa với tiết khí).
    3. Nhánh dự phòng `chanDung` (`ngon_ngu.py:40–46`, `viet.py:534–542`, `KhoiKet.tsx:49`) thiếu dấu chấm, gãy ngữ pháp và trùng `dinhGiong` làm ẩn tiêu đề Tab 0.
    4. `d3["trục"]` ghép sai Thập Thần Can tháng vào Chi tháng (48/50 ca), `d3` chứa lỗi ghép từ `"phân công ranh giới"` và lặp `"từng khâu bàn giao"`, `coChe.doiThuong` còn `"Trục khí"` / `"hai trụ"`.
    5. `tu-dien.ts:67` sai dấu `Thìn` (`"Thổ ấm"` → `"Thổ ẩm"`); dòng `113` (`Mộ`) còn chữ `"tuổi thọ"`.
    6. `khop.py:558–564` gán `BT.TS.MT.NONG` (*"Sinh vào giai đoạn nắng nóng"*) cho 7/50 lá số mùa đông/xuân.
    7. `BT.QH.PHAN_NGAM` bị nuốt thành mã chết (0/9 ca), `BT.QH.TAM_HINH` bật sớm khi mới có 2/3 chi, `BT.SK.THO_LECH` bật cả khi Thổ `<= 7%`.
    8. Chương 7 (`BT.SK.*`, `do_manh.yaml:318–603`) phòng thủ quá đà lặp 4 câu rào đón, tự chọi với cột `ly`, còn hiểu cơ học *"Thủy yếu = uống nước"* và `BT.SK.YEU.THUY[1]` lạc đề.
    9. Mềm hóa có điều kiện câu mẫu #2 (`BT.QH.CHI.HOP.THANG_GIO` trong `quan_he.yaml:527`), dọn 3 cụm công sở sót trong `ly`/`viec_nen_lam`, đồng bộ `do_chac` cho 10 thẻ chưa kiểm ngoài mẫu.
    10. `NHAC_QUAN_HE_NAM` (`viet.py:51–76`) và `viec_nen_lam` Lưu niên (`van_trinh.yaml:214–403`) bị bỏ sót giọng công sở và lệch tuổi người cao niên; tách câu nối Đại vận trẻ (`< 18`) và cắt tuổi Đại vận theo tuổi giữa chặng.
    11. Tử Vi Nam phái (`web/src/lib/tuvi/core.ts:145`, `LaSo.tsx:268`): sửa `THAN_CHU[0]` năm Tý từ `"Hỏa Tinh"` → `"Linh Tinh"` (giữ Ngọ → `"Hỏa Tinh"`), đổi hiển thị `Thân chủ` từ chi cung Thân sang chi năm sinh `(tuổi ...)`.
- **Tài liệu thi công bắt buộc:** [KE_HOACH_R15_1_THI_CONG.md](KE_HOACH_R15_1_THI_CONG.md) (`15.1A`–`15.1D`). Chưa commit/gộp nhánh trước khi Antigravity kiểm định lại `R15.1`.

### [Bàn giao R15.1 · Codex] · `CHỜ RÀ SOÁT`

**Kết quả:** Đã thi công đủ 15.1A–15.1D trên `redesign-lam-ngoc`, giờ bàn giao `05:24 +07:00`. Đạt các cổng kỹ thuật, chờ Antigravity duyệt nghĩa và hình ảnh độc lập. Chưa commit/gộp. Cổng **3100 đã dừng**; [xác nhận](anh_mau_lam_ngoc/r15_1/kiem/cong_3100.json), [quyền `.next`](anh_mau_lam_ngoc/r15_1/kiem/icacls_next.log).

**15.1A · Chức năng và hiển thị:** `nc["thân"]` trở lại năm nhãn ngắn dùng chung qua `NHAN_THAN_NGAN`; câu dài chỉ ở Tổng quan. Đổi câu mở thành `sinh tháng … (mùa)`. Dự phòng chân dung lấy câu thứ hai, đủ dấu chấm và khác định giọng; Đúc kết có lời dẫn “Tránh hiểu nhầm thành…”. Sửa thêm điều kiện tại `KhungLuan.tsx`: mã thực tế ẩn tiêu đề mỗi khi có nét riêng, nên chỉ thay câu dự phòng chưa đủ; nay tiêu đề hiện khi có nội dung. D3 ghi rõ cả Can–Chi tháng và Thập thần của Can tháng; phân môi trường theo nhóm Thập thần lộ, không dùng dư khí để mặc định một kiểu. Bốn câu Điểm cốt lõi sạch các cụm bị chỉ ra.

**15.1B · Khớp và lý pháp:** Thìn đổi thành “Thổ ẩm chứa Mộc Thủy”, Mộ bỏ “tuổi thọ”. Môi trường xét mùa hạ/đông trước cùng ngưỡng điều hòa, xuân/thu dùng ngưỡng riêng và căn cứ toàn bốn trụ. Phản Ngâm được xét trước nhánh xung; Tam Hình chỉ nhận đủ ba chi hoặc Tý–Mão; Thổ lệch chỉ bật từ 34%. Viết lại đủ 13 mục Sức khỏe gồm `loi`, `ly`, `viec_nen_lam`, giữ một khuyến cáo cuối chương, bỏ bù Thủy bằng nước. Mẫu #2 đã thêm điều kiện đúng sở trường và chi tiêu chừng mực, giữ “có của ăn của để”; ghi lại sự cho phép của người dùng trong kho mẫu. Đủ 10 mục được đổi sang `nói kèm điều kiện` theo `THE_R12.md`.

**15.1C · Vận trình và Tử Vi:** Viết lại 18 câu nối năm, dài nhất 20 chữ; sửa 10 gợi ý năm sang lời đời sống. Đại vận dùng tuổi giữa chặng, có 12 câu nối riêng cho trẻ, giữ 18 câu trung tính cho người lớn/cao niên. Tử Vi chỉ sửa đúng hai điểm được duyệt: bảng Thân chủ Tý → Linh Tinh, giữ Ngọ → Hỏa Tinh; dòng hiển thị dùng `(tuổi …)` thay cho chi cung Thân.

| Điểm kiểm | Trước R15.1 | Sau R15.1 |
|---|---|---|
| Nhãn/thanh độ mạnh | 4/5 nấc bị diễn giải sai | **5/5 đúng**, kiểm bằng `nacThan()` thật; **50/50 ca** |
| D3 trục / môi trường | Ghép nhầm Can vào Chi; hầu hết cùng một câu | **50/50 trục đúng**, **5 hướng môi trường** |
| Phản Ngâm | 0/9 ca bật | **9/9** bật, đúng danh sách ca |
| Tam Hình / Thổ lệch | Bật sớm hai chi / bật cả Thổ mỏng | Đủ ba chi hoặc Tý–Mão; không gắn Thổ dày cho Thổ ≤ 7% |
| Môi trường mùa đông | Có thể bị gắn nóng do Hỏa điều hòa | **0/16 ca** bị gắn nóng; thêm **8 ca biên** tổng hợp đạt |
| Sức khỏe | Lời đọc và lý giải thiếu nhất quán, lặp rào đón | **13/13 mục** đồng bộ, 0 cụm rào đón chỉ định, 0 bù Thủy bằng nước |
| Phân tuổi 500 hàng | 92 trẻ / 207 trưởng thành / 201 cao niên, theo tuổi đầu | **65 / 210 / 225**, theo tuổi giữa chặng |
| Thân chủ | Tý và Ngọ cùng Hỏa Tinh | Tý Linh Tinh / Ngọ Hỏa Tinh; **12 tuổi** đúng bảng |

**15.1D · Kết quả kiểm:**

| Nhóm | Kết quả |
|---|---|
| `kiem_r15_1.py` | **7/7 nhóm**, cả 50 ca và ca biên dương/âm; kiểm thêm phạm vi sửa Tử Vi |
| `cham.py` | **50/50 × 10 tiêu chí**; 0 lỗi chặn, mâu thuẫn và phạm vi; lặp bốn chữ tối đa 2 |
| Python ↔ TypeScript Bát Tự | **50/50 từng byte**; TB **3,57 ms**, tối đa **9,94 ms**; chip thấp nhất **96,75%** |
| Tử Vi / bộ tính Bát Tự | **50/50** / **4/4**, không hồi quy |
| Lint chữ / kiểu / ESLint / production | **33 tệp 0 lỗi chặn**; từ điển chạm **0 cảnh báo**; test lint đạt; 0 lỗi kiểu/ESLint, **26/26 tuyến** |
| Tương tác Chromium & WebKit | Tử Vi **46/46**, Bát Tự **79/79** trên mỗi trình duyệt |
| Tương phản / trợ năng | **178/178** tĩnh + **64/64** động; trợ năng 0 lỗi |
| Công cụ / lá số / đường nối / hậu trường | **22/22**; toàn bộ tổ hợp lá số đạt; đường nối **70/70**; hậu trường **112/112** |
| R13 / R14 / bổ sung | Không hồi quy / **14/14** / **4/4** |
| PDF | Tử Vi **29**, Bát Tự sâu **26**, Xem ngay **17** trang |
| HTML ngoại tuyến | Chromium **4/4**, WebKit **4/4**, **0 yêu cầu mạng** |

**Chứng cứ:** [28 ảnh mới và chỉ mục](anh_mau_lam_ngoc/r15_1/README.md), [19 lượt kiểm](anh_mau_lam_ngoc/r15_1/kiem/ket_qua.json), [7 nhóm kiểm R15.1](../../luan/bat_tu/kiem/r15_1/ket_qua_r15_1.json), [thống kê cập nhật và đối chiếu 13 mục Sức khỏe](../../luan/bat_tu/kiem/bao_cao_thong_ke_r15.json), [50 câu](../../luan/bat_tu/kiem/mau_50_cau_soat.json), [5 bài mẫu HTML](../../luan/bat_tu/kiem/mau_day_du/index.html). Thống kê trước R15.1 lưu riêng tại `luan/bat_tu/kiem/r15_1/thong_ke_truoc.json`. Đã xem liên ảnh, rà các khối Tổng quan, thanh đo, Sức khỏe, Đúc kết và Thân chủ; trục D3 chụp trong Xem căn cứ, giữ đúng luồng hiện hành. Ảnh cắt riêng khối nên tạm ẩn thanh điều hướng/nút nổi lúc chụp; không sửa CSS sản phẩm.

**SHA-256:**

- `luan/goi/bat_tu/v1/mo_ta.json`: `8051e9e9242ec1c56140de8c2d76c34630bd75731105494a8e10eb4e0fd50924`.
- [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html): **4.089.346 byte**, `b2c47200bef00660109d504a132cbc0e4dd69169f0c1e9f1cf171daea4fe6707`.

**Bảo toàn và việc còn lại:** Đối chiếu 848 tệp đầu gói: **846 tệp nguyên mã băm**, hai tệp Tử Vi khớp chính xác hai thay đổi được duyệt. Không sửa `engine/`, `goi_bat_tu/`, `luan/tu_vi/`, `web/src/styles/` hay các bộ ảnh cũ; không dùng ba ca thật. Giữ 120 câu nền và 12 thẻ tính cách đã được duyệt nghĩa ở R15. Không còn kiểm kỹ thuật trượt; **CHỜ RÀ SOÁT**, chưa thay thế lượt kiểm định độc lập của Antigravity và chưa chốt R15 ĐẠT.

### [Nghiệm thu độc lập R15 + R15.1 · Antigravity] · `ĐẠT` (`2026-12-11 05:40 +07:00`)

- **Kết quả:** **ĐẠT** trọn vẹn cả `R15` và gói vá `R15.1` (12/12 hạng mục đã được xử lý đúng yêu cầu, đúng lý pháp gốc Bát Tự & Tử Vi Nam Phái và đạt chuẩn tiếng Việt). Chưa commit/gộp nhánh, chờ Vương Nguyễn chốt bước tiếp theo.
- **Kiểm chứng độc lập do Antigravity tự chạy lại:**
  - `python -X utf8 luan/chung/test_lint_chu.py`: **Đạt**; `lint_chu.py` đủ 33 tệp: **`chan=0`**, riêng `web/src/lib/bat-tu/tu-dien.ts` về **`0` lỗi chặn, `0` cảnh báo**.
  - `python -X utf8 luan/bat_tu/kiem/cham.py`: **50/50 × 10 tiêu chí** (`chipMin=96,75%`, TB `99,04%`, `max=100%`; độ dài bài `1.310–1.603` chữ, TB `1.435,9`).
  - `python -X utf8 luan/bat_tu/kiem/r15/kiem_r15_1.py`: **7/7 nhóm kiểm đạt** (đã đọc kiểm trực tiếp mã nguồn bộ kiểm: chạy `nacThan()` thật của TypeScript trên 5 nấc và 50 lá số, 0 chuỗi cấm, `d3["trục"]` đúng 50/50 và 5 hướng môi trường, Phản Ngâm `9/9`, đủ ca dương/âm Tam Hình & Tý–Mão, `0/16` mùa đông bị gắn nóng + 8 ca biên `.28/.34/.15`, đồng bộ `13/13` mục Chương 7, phân tuổi giữa chặng `65/210/225` + 12 câu nối trẻ, `50/50` `chanDung[0].net != dinhGiong`, 12 tuổi `THAN_CHU`, giữ nguyên 846/846 tệp bảo vệ và khớp từng dòng 2 sửa đổi Tử Vi).
  - Khớp từng byte Python ↔ TypeScript: Bát Tự **50/50** (TB `4,10 ms`, tối đa `11,04 ms`), Tử Vi **50/50** (`0` hồi quy); `npx.cmd tsc --noEmit` `0` lỗi; `19/19` lượt kiểm web trong `r15_1/kiem/ket_qua.json` đều thoát `0`.
  - Môi trường & mã băm đối khớp: cổng **3100 trống**, quyền `web\.next` sạch; `luan/goi/bat_tu/v1/mo_ta.json` SHA-256 `8051e9e9242ec1c56140de8c2d76c34630bd75731105494a8e10eb4e0fd50924`; `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` `4.089.346` byte, SHA-256 `b2c47200bef00660109d504a132cbc0e4dd69169f0c1e9f1cf171daea4fe6707`.
- **Đọc trực tiếp mã, 5 bài HTML mẫu và 50 câu xuất ra:**
  - Các vùng từng kéo điểm ở R15 (`Tab 0`, `Tab 3 d3`, `Tab 7 Sức khỏe`, `Tab 10 Đại vận trẻ & Lưu niên`, `KhoiKet`, `tu-dien.ts`) đều đã mượt, ấm áp, đúng lý pháp Ngũ Hành và không còn giọng công sở hay câu rào đón lặp; điểm tự nhiên ước lượng tăng từ **`4,08/5` (R15)** lên **`~4,65/5` (R15.1)**.
  - Bảng `THAN_CHU` (`web/src/lib/tuvi/core.ts:145`) và nhãn `Thân chủ` (`web/src/components/tuvi/LaSo.tsx:268`) khớp chuẩn *Tử Vi Đẩu Số Tân Biên* (`Tý → Linh Tinh`, `Ngọ → Hỏa Tinh`, hiển thị `(tuổi ...)` gọn 1 dòng).
- **Kiểm tra độc lập 28/28 ảnh tại `r15_1/`:**
  - **28/28 ảnh đạt trọn vẹn về chữ, số đo, thanh độ mạnh 5 nấc (`cường`), Sức khỏe, Đúc kết và ô Thiên Bàn Tử Vi (`Hỏa Tinh (tuổi Ngọ)` / `Linh Tinh (tuổi Tý)`).**
- **Ghi nhận nhỏ để cân nhắc sửa gọn trước khi gộp nhánh (không chặn chốt `R15 + R15.1 ĐẠT`):**
  1. **Lặp chip căn cứ `chi tháng` ở Chương 8 (chỉ lộ trong chế độ Xem căn cứ):** `khop.py:567,570` và `khop.ts:464,467` ghép `f"{chi_thang} tháng; {cc_tu_tru}"` trong khi `cc_tu_tru` đã sẵn có `chi tháng`, khiến mục `BT.TS.MT.*` của lá số mùa hạ/đông hiện chip tháng hai lần (chỉ cần đổi về `cc_tu_tru`).
  2. **4 lỗi CSS có sẵn trên màn hình điện thoại `390 px` (tồn từ trước vì R15/R15.1 không chạm `web/src/styles/`):**
     - `web/src/styles/bat-tu.css` (thấy trên `chuong-10-van-trinh-390-{sang,toi}.png`): lưới 5 cột Lưu niên quá chật làm tràn chữ Can Chi (`Đinh Mùi`, `Canh Tuất`); chấm đỏ `.bt-dot` ở Lưu nguyệt đè chữ cuối tên tiết khí; nửa trên mốc thoi `.bt-dv-thoi` ở Đại vận bị khung `overflow-x: auto` cắt ngang.
     - `web/src/styles/alt-tu-vi.css` (thấy trên `tu-vi-{canh-ngo,binh-ty}-390-sang.png`): nhãn đỏ `Thân` trong ô cung bị ép cắt (thành `Th` hoặc mất chữ); thẻ `Triệt`/`Tuần` đè chữ `Tiểu hạn Mùi`/`Tiểu hạn Tuất`.

### [Hoàn thiện tiền gộp nhánh & Gộp vào `main` · Antigravity] · `ĐẠT 8/8` (`2026-12-11 07:53 +07:00`)

- **Phạm vi vá gọn theo chỉ định của Vương Nguyễn:**
  1. **Hết lặp chip căn cứ `chi tháng` ở Chương 8 (`BT.TS.MT.*`):** `luan/bat_tu/ghep/khop.py` và `web/src/lib/luan/bat-tu/khop.ts` truyền trực tiếp `cc_tu_tru`; kiểm trên đủ **50/50 lá số** (`MT_DUP_50_CASES = 0`) và 5 bài mẫu HTML.
  2. **3 lỗi `390 px` & khoảng thở hàng 2 Đại vận `1440 px` (`web/src/styles/bat-tu.css`):** Lưu niên xếp Can–Chi 2 dòng căn giữa trong lưới 5 cột (`0` tràn); Lưu nguyệt giữ lưới 4 cột với `padding-top: 13px` và chấm `.bt-dot` góc `4px/5px` (`0` đè tiết khí); Đại vận mobile vẽ đường trục ở `y = 12px` trong vùng đệm `26px` (`0` cắt đỉnh thoi); Đại vận 2 hàng `560–959px` tăng `row-gap: 34px` và kẻ thêm đường trục ngang xuyên tâm 5 hình thoi hàng 2.
  3. **2 lỗi `390 px` lá số Tử Vi (`web/src/styles/alt-tu-vi.css`, `web/src/lib/tuvi/hinh.ts`, `web/scripts/kiem/kiem_la_so_tu_vi.mjs`):** Đưa tên cung + nhãn `Thân` lên trọn hàng 1, Can–Chi cung + tuổi Đại hạn xuống hàng 2 (`0` cắt chữ `Thân`); tách `ttTrong` thành 2 lượt (gắn đệm `tt-db`/`tt-dt` trước, đo tọa độ sau) + đệm `19px` trên mobile và bổ sung `.pf .th-badge` vào kiểm thử tự động `kiem_la_so_tu_vi.mjs`.
- **Kiểm chứng sau vá:**
  - `cham.py` **50/50 × 10** (`chipMin=96,72%`, TB `99,03%`), `test_lint_chu.py` đạt, Python ↔ TypeScript Bát Tự **50/50 từng byte** (`3,22 ms` TB), Tử Vi **50/50**, bộ tính Bát Tự **4/4**, `tsc --noEmit` `0`, `eslint` `0`, `npm run build` **26/26 tuyến**.
  - **13/13** lượt Playwright (`tu_vi` & `bat_tu` Chromium/WebKit `46/46` & `79/79`, `la_so` 6 cặp Tuần/Triệt × 5 khổ × 2 chế độ kèm `.pf .th-badge`, `duong_noi`, `tuong_phan`, `tro_nang`, `cong_cu`, `hau_truong`, `r13`, `r14`, `r14_bo_sung`) đều thoát `0`.
  - HTML ngoại tuyến [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html): **4.092.346 byte**, SHA-256 `ad323fc0cb7163dc499a1da2b1242a8774e8d2df91a4c3b5350b00b609433015`, kiểm Chromium **4/4** + WebKit **4/4** (`0` yêu cầu mạng).
  - Gói Bát Tự `luan/goi/bat_tu/v1/mo_ta.json`: SHA-256 `e2b0d30c937451179a8691b0834d37df75a31a4c85fe2f0faf9be5185bb64aa6`.
  - Kiểm tra trực tiếp **8/8 ảnh** (`r15_2/` cục bộ) đạt trọn vẹn; cổng **3100 trống**. Đã đưa các thư mục ảnh/PDF QA nặng cục bộ vào `.gitignore` để giữ kho Git gọn sạch, tiến hành commit trên `redesign-lam-ngoc` và gộp vào `main`.

### [Điều chỉnh tương tác bấm cung lá số Tử Vi · Antigravity] · `ĐẠT` (`2026-12-12 22:27 +07:00`)

- **Yêu cầu từ Vương Nguyễn:** Khi bấm/chạm vào từng cung trên lá số 4×4 để xem 4 đường nối Tam hợp / Xung chiếu, trang không được tự nhảy xuống cung hay bài luận bên dưới.
- **Thay đổi đã thực hiện trên `main`:**
  1. `web/src/components/tuvi/TrangTuVi.tsx`: Gỡ cuộn tự động xuống `#tv-xem` trên mobile trong `select()` (dọn luôn `laMobile`, `xemRef`, tham số `tuZoom`). Bấm cung chỉ vẽ 4 tia, nổi Tam phương tứ chính, cập nhật Hộp xem nhanh và đồng bộ sẵn tab chương; cuộn trang chỉ xảy ra khi người dùng chủ động bấm *"Đọc bài luận cung này ↓"*, thanh tab chương hoặc *"↑ Về lá số"*.
  2. `web/scripts/xuat_standalone_alt.mjs`: Thêm cờ `cuon` cho `chonTabTuVi(k, cuon)` để `chonCungTuVi(idx)` truyền `false` (hết tự cuộn xuống chương luận khi bấm cung ở cả desktop lẫn mobile của bản ngoại tuyến), giữ cuộn khi bấm tab chương và *"Đọc bài luận cung này ↓"*. Đồng bộ thêm 3 điểm còn thiếu giữa bản ngoại tuyến với `LaSo.tsx`: lưu và phục hồi `data-co`/`data-rel`/`aria-pressed` để nổi cung Tam phương tứ chính khi bấm cung, bấm ô giữa Thiên Bàn để bỏ chọn, và không để tên sao trong ô chặn việc chọn cung/vẽ 4 tia (nhất là trên mobile).
  3. `web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs` & `web/scripts/kiem/kiem_standalone_alt.mjs`: Khóa kiểm chứng `Math.abs(ySau - yTruoc) < 5`, `data-co === "1"` và `4` tia `.ln` sau khi bấm cung trên cả máy tính lẫn điện thoại `390 px`.
- **Kiểm chứng:** `tsc --noEmit` (`0`), `eslint` (`0`), `npm run build` (**26/26 tuyến**), `kiem_tuong_tac_tu_vi` (**46/46** Chromium & **46/46** WebKit), `kiem_standalone_alt` (**4/4** Chromium & **4/4** WebKit, `0` yêu cầu mạng); cổng **3100 trống**.
- **HTML ngoại tuyến mới:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) — **4.094.553 byte**, SHA-256 `343a27500bf5475ef250a9865026f4d4bc37ad239d4cc9dd8fe7e07105b5ef79`.

### [Sắp xếp lại danh sách trang Chọn ngày tốt · Antigravity] · `ĐẠT` (`2026-12-12 22:56 +07:00`)

- **Yêu cầu từ Vương Nguyễn:** Trong tab **Chọn ngày tốt**, đẩy các ngày gắn nhãn **Rất thuận** lên đầu, tiếp đến **Cân nhắc** rồi mới đến **Nên tránh**, thay vì xếp theo thứ tự ngày đầu tháng đến cuối tháng.
- **Thay đổi đã thực hiện trên `main`:**
  1. `web/src/lib/lich/chon-ngay.ts`: Thêm bảng ưu tiên `THU_TU_MUC` (`rat-thuan` → `can-nhac` → `nen-tranh`) và sắp xếp đầu ra của `locNgayTot()` theo mức thuận trước, rồi tăng dần theo ngày dương trong cùng mức; đồng thời gộp dòng import trùng `./lich` sang `./lich.ts` để kiểm đơn vị chạy thẳng trên Node.
  2. `web/scripts/xuat_standalone_alt.mjs`: Xuất lại toàn bộ 6 nhóm việc của `/chon-ngay-tot` theo thứ tự mới và bổ sung xử lý ô chọn *"Chỉ hiện ngày Rất thuận"* (`display: none` + `hidden`) để lọc được ngay trên bản ngoại tuyến.
  3. `web/scripts/lich/kiem_lich.mjs`, `web/scripts/kiem/kiem_cong_cu_muc3.mjs`, `web/scripts/kiem/kiem_standalone_alt.mjs`: Bổ sung kiểm thử tự động khóa chặt thứ tự `Rất thuận` → `Cân nhắc` → `Nên tránh` (cùng nhóm tăng theo ngày) trên cả bộ tính, web thực (`1440 px` & `390 px`) và bản ngoại tuyến.
- **Kiểm chứng:** `kiem_lich` (`5/5`), `tsc --noEmit` (`0`), `eslint` (`0`), `npm run build` (**26/26 tuyến**), `kiem_cong_cu_muc3` (**24/24**), `kiem_r14` (**14/14**), `kiem_standalone_alt` (**4/4** Chromium & **4/4** WebKit, `0` yêu cầu mạng); cổng **3100 trống**.
- **HTML ngoại tuyến mới:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) — **4.094.994 byte**, SHA-256 `c8ffc0b12a994fbc1afffa137a224cbb8ada82af80d1646f40b68cb95075cc83`.

### [R16 · Nâng chiều sâu liền mạch toàn trang (Trường Quyển Sương Ngọc & Tinh Hà Sơn Lam) · Antigravity] · `ĐẠT` (`2026-12-13 12:03 +07:00`)

- **Yêu cầu từ Vương Nguyễn:** Xử lý triệt để cảm giác phẳng ở các phần dưới Section 1 và xóa hoàn toàn kiểu chia từng section thành băng màu cắt khúc trên toàn bộ website; đã duyệt mẫu đối chiếu V2 (Sáng liền mạch *Trường Quyển Sương Ngọc* và Tối liền mạch *Tinh Hà Sơn Lam*).
- **Thay đổi đã triển khai trên `main`:**
  1. `web/src/app/layout.tsx` & `web/src/styles/alt-chieu-sau.css`: Dựng lớp hậu cảnh sơn thủy cố định xuyên suốt toàn trang (`#vtc-world` dùng lại `--nen-tranh` Sáng/Tối sẵn có); gỡ bỏ toàn bộ nền cắt băng màu và đường kẻ ngang chia section trên Trang chủ (gồm cả dải đen cũ của Section 3 Nhật lịch), Tử Vi, Bát Tự, Lịch vạn niên, Chọn ngày tốt, Xem tuổi, Hồ sơ và Phương pháp; đặt `.alt-page` về `isolation: auto; background: transparent` để kính mờ lấy mẫu trực tiếp từ bức tranh phía sau.
  2. **Hệ vật liệu kính mờ đa tầng & hộc lún (`alt-chieu-sau.css`):** Chế độ Sáng dùng kính Bạch Sứ mờ (`rgba(255,255,255,.76–.91)` + `backdrop-filter: blur(16–20px)`) kết hợp hộc lún mát (`rgba(232,241,247,.76)`), thanh điều hướng kính mờ `.80` giữ rõ tương phản khi cuộn qua mảng tối, khung lá số Tử Vi & 4 trụ Bát Tự nổi khối và đệm kính `.bt-ban-foot` tách chữ chú thích khỏi cành tùng. Chế độ Tối dùng không gian Tinh Hà Sơn Lam liền mạch với kính Đá Lam khảm gờ ánh vàng kim (`rgba(14,31,46,.80)`), nâng độ rõ dáng núi đêm và đường nối hành Thủy (`#68B8FA`).
  3. `web/src/components/khung/HieuUngCuon.tsx` & `web/scripts/xuat_standalone_alt.mjs`: Bổ sung vệt sáng ánh kim lướt theo con trỏ (`--mx`/`--my`, rAF, chỉ bật khi `(hover: hover)` và không giảm chuyển động) cùng độ sâu cuộn nhẹ cho hậu cảnh (`--vtc-par`, `--vtc-par-bg`), đồng bộ đầy đủ lên cả web thực lẫn bản xem ngoại tuyến.
  4. `web/src/styles/in.css`, `web/scripts/kiem/kiem_r14.mjs`, `web/scripts/kiem/kiem_r16.mjs`: Ẩn `#vtc-world` và khôi phục nền trắng đục khi in PDF / xuất PNG (`.xuat`, `#in`); cập nhật kiểm chống ngà vàng R14.1 cho nền kính trắng sứ và bổ sung bộ kiểm chuyên trách `kiem_r16.mjs` (`11/11`).
- **Kiểm chứng đầy đủ:** `tsc --noEmit` (`0`), `eslint` (`0`), `npm run build` (**26/26 tuyến**), tương phản **`178/178` tĩnh + `64/64` động** (*Tất cả đạt*), `kiem_r16` (**11/11**), `kiem_r14` (**14/14**), `kiem_r13` (**đạt**), `kiem_cong_cu_muc3` (**24/24**), `kiem_duong_noi` (**70/70**), `kiem_tuong_tac_tu_vi` (**46/46** Chromium & **46/46** WebKit), `kiem_tuong_tac_bat_tu` (**79/79** Chromium & **79/79** WebKit), `kiem_tro_nang` (**0 lỗi**), `kiem_hau_truong` (**112/112**), `kiem_in` (**29/26/17 trang**, nền trắng sạch ở cả Sáng/Tối), `kiem_standalone_alt` (**4/4** Chromium & **4/4** WebKit, `0` yêu cầu mạng), rà soát độc lập **8/8 ảnh** Sáng/Tối đạt chuẩn; cổng **3100 trống**.
- **HTML ngoại tuyến mới:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) — **4.112.972 byte**, SHA-256 `b0c7d61676d55425226402ed34fbaf5aa3236da4102647383c5867b0d174dc47`.

### [Rà soát tổng thể hậu R16 & Vá 9 lỗi phát sinh · Antigravity] · `ĐẠT` (`2026-12-13 15:51 +07:00`)

- **Phạm vi rà soát độc lập:** Kiểm tra toàn bộ 9 tuyến (`/`, `/tu-vi`, `/bat-tu`, `/lich-van-nien` 3 tab, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`, `/lap-la-so`, `/vao`, `/404`), mọi lớp phủ `position: fixed` (`#menuS`, `.cc-drawer`, `#zoom`, `#tv-sao-pop`, `.tai-m`), bản ngoại tuyến đủ 8 màn hình ở `1440 px` & `390 px` (Sáng & Tối), cộng kiểm dữ liệu & hình học lá số (`kiem_la_so_tu_vi` `70/70`, bộ tính `4/4`, khớp luận `50/50` × 2 môn, `kiem_lich` `5/5`, `lint_chu` `0` lỗi chặn, `kiem_r14_bo_sung` `4/4`) và rà soát độc lập `26` ảnh mới (`34/34` ảnh tổng cộng).
- **9 lỗi phát hiện & đã vá sạch trên `main` (`alt-chieu-sau.css`, `alt-tu-vi.css`, `xuat_standalone_alt.mjs`):**
  1. Thêm `position: relative` cho `.bt-nh`, `.bt-tv` và toàn bộ thẻ mang chỉ ánh kim `::before` để đường vàng không trượt ra khỏi thẻ lên đỉnh section.
  2. Loại trừ `.tv-sao-pop` khỏi nhóm kính `.khung-kep` và giữ nền đục `var(--paper)` + viền `1.5 px solid var(--gold)` để popover giải nghĩa sao không bị lọt bóng nút phía sau.
  3. Chuyển 4 ô Tứ Hóa `.tv-th-box` từ nhóm hộc lún sang tầng kính mờ nổi (`backdrop-filter: blur(16px)`) vì đứng trực tiếp trên nền tranh `#vtc-world`.
  4. Tách `.home-calendar .alt-lich-card` khỏi danh sách `:is(...)` và khóa lại `border-color: var(--son)` cho `.cg-card.is-namnay .cg-truoc` để thẻ năm hiện tại `Tuổi Ngọ` giữ nguyên viền đỏ son ở chế độ Sáng.
  5. Đồng bộ hệ kính mờ R16 cho các khối bị sót: `.bt-phieu`, `.tv-phieu`, `.alt-hb-card`, `.hs-dai`, `.alt-tc-zodiac-pill`, `.alt-subtabs` và nút/select `.alt-day-bar`, đồng thời thêm chỉ ánh kim đỉnh khối cho `.alt-doi-card`, `.alt-hs-box`, `.alt-pp-card`, `.bt-phieu` và đệm ngang `5 px` cho `.alt-cal-tk`.
  6. Thu gọn khoảng trống đứng thừa (~106 px → gọn trong màn `1440×900`) trên `/ho-so` bằng `.alt-util-stage + .kq-sec { padding-top: 8px }`.
  7. Bọc đệm kính mờ (`backdrop-filter: blur(14px)`) cho `.alt-cal-legend` (Lịch tháng) và `.bt-cb` (cảnh báo giờ sinh Bát Tự, kèm vạch trái vàng) để chữ không nằm trần lên tán thông của tranh nền.
  8. Thêm `align-items: center` cho `.tv-xem-chips` (`alt-tu-vi.css`) để chip `<span>` (như *Tả Phù*) không bị kéo giãn cao 44 px dính mép trên.
  9. Hạ `.vtc-demo-bar` xuống `z-index: 55` và ẩn khi `html.zm-on` (`xuat_standalone_alt.mjs`) để nút nổi không đè lên menu mobile `.hm-sheet` hoặc hộp thoại trên bản ngoại tuyến.
- **Kiểm chứng sau vá:** `81/81` tiêu chí audit tự động (`0` lỗi), tái kiểm `10/10` ảnh đã sửa đạt sạch (`34/34` ảnh đạt), `eslint` `0`, `tsc` `0`, `npm run build` `26/26`, tương phản **`178/178` tĩnh + `64/64` động**, `kiem_r16` `11/11`, `kiem_r14` `14/14`, `kiem_r14_bo_sung` `4/4`, `kiem_la_so_tu_vi` `70/70`, `kiem_standalone_alt` `4/4` Chromium & `4/4` WebKit (`0` yêu cầu mạng); cổng **3100 trống**.
- **HTML ngoại tuyến mới:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html) — **4.112.313 byte**, SHA-256 `00349841fc7521374d1d5593b003d407cc58e699643477db75d848155e9e650a`.
