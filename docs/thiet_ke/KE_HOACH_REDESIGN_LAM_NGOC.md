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
| **R8** | Đồng bộ bộ kiểm Playwright, chạy 12 cổng, xuất HTML độc lập & tài liệu | `R4–R7` | `web/scripts/kiem/*`, `web/scripts/xuat_standalone_alt.mjs`, `alt_thien_ban_standalone.html`, `PLAN.md`, `BAN_GIAO.md`, `03`, `07` | `CHỜ RÀ SOÁT` | Codex · 23:29 07/12 (+07:00) | `5be756a` |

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
