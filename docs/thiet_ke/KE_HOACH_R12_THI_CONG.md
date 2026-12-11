# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R12
## Tái Thiết Sắc Độ Minh–Ám, Thiên Bàn 3D Vàng Kim, Song Quyển Hội Họa, Hiệu Ứng Cuộn, Lá Số Tử Vi `1060px` 5 Màu Sao & Dọn Chữ Hán Trang Trí

> **Vai trò thực thi:** **Codex / ChatGPT** thực thi trọn vẹn gói này trên nhánh `redesign-lam-ngoc`.
> **Vai trò kiểm định & tinh chỉnh cuối:** **Antigravity** kiểm định độc lập toàn bộ mã, ảnh chụp, cổng kiểm và trực tiếp gọt giũa bước cuối sau khi Codex bàn giao.
> **Mục tiêu chất lượng:** Xử lý **dứt điểm 100%** toàn bộ 15 vấn đề thị giác & kiến trúc (9 điểm người dùng soi trực tiếp + 6 vấn đề hệ thống Antigravity audit) đã được người dùng phê duyệt. **Tuyệt đối không tự ý lược bớt hiệu ứng, không làm phẳng màu và không để sót chi tiết thô.**

---

## Tóm tắt 9 Lỗi Trực Quan Bắt Buộc Xóa Sạch (Đối Chiếu Trước Khi Bàn Giao)

1. **Vòng Thiên Bàn bé & chữ tâm lẹm vào vòng** → Nâng lên `clamp(470px, 54svh, 560px)`, nới khoảng đệm `>= 36px` giữa tâm `#tb-tam` (`38%`) và vòng chữ Triện `tb-q1` (`r=154`), tách dòng Can Chi ngày/tháng để không bao giờ rớt chữ `Hợi` chạm vòng ở `1440×900`.
2. **Vòng Thiên Bàn phẳng, trùng màu nền, chữ Triện đang tô xanh/xám** → Đổ **Vành Đĩa Mực Lam Khổng Tước Thẫm (`#153E56 → #0B2232`) có `drop-shadow` 3D**, khắc toàn bộ 96 vạch độ, 12 chữ Triện Địa Chi, 10 chữ Triện Thiên Can và tia Tam Hợp bằng **Vàng Kim sáng (`#E6C274` / `#F0CF85`)**, bao quanh **Tâm Sứ Trắng (`#FAFDFE`)**.
3. **Ô chữ `"Dừng xoay"` trắng treo lơ lửng quá thô** → Xóa hẳn hộp chữ trắng rời; thay bằng **nút kim khí tròn `28×28px`** (vùng chạm ẩn `44×44px`) khắc icon SVG `⏸ / ▶` vàng kim đặt chính tâm đáy vành (`bottom: -14px`).
4. **Dấu đỏ chữ Hán `問天閣` gõ phông máy tính giả tạo & chữ Hán "làm màu" rải rác** → Đổi dấu tâm Nhật Ấn sang **Ấn vuông khắc chữ Triện Việt Điền Thể (`VẤN THIÊN`)** có `title` giải nghĩa; đổi toàn bộ chữ Hán trang trí trên các nút UI Việt sang **icon SVG nét khắc Đông phương** / số `01, 02`.
5. **Chưa có hiệu ứng cuộn** → Thêm hệ **CSS Scroll-Driven Animations (`animation-timeline: view()`)** + fallback `IntersectionObserver` nhẹ (chuẩn *Modern Web Guidance*).
6. **Các section rời rạc, phình–thóp lệch biên (`1520px` vs `1360px` vs `1240px`)** → Khóa toàn bộ website thẳng tắp trên **1 trục lưới kiến trúc duy nhất `--w-site: 1260px`**.
7. **Màu sắc tổng thể mờ nhạt (rõ nhất ở Song Quyển & các thẻ pastel)** → Tăng tương phản **Minh–Ám**: nền sương sâu hơn nửa bậc (`#DCEAF1`), mặt thẻ trắng sứ tinh khiết (`#FAFDFE` / `#FFFFFF`), vẽ lại **cả 2 bìa Song Quyển** có chiều sâu hội họa đậm sắc độ tương xứng (bỏ nền xám + 4 ô màu phấn ở Quyển Ất!).
8. **Lá số Tử Vi quá to (`1520px`) & sao thiếu màu sắc Ngũ hành** → Thu gọn khung hiển thị lá số về **`max-width: 1060px`** căn giữa (vẫn giữ xuất PNG `1662px`); bật **đủ 5 màu Ngũ hành cho toàn bộ cả Chính tinh, Phụ tinh (`.o-sao .s[data-h]`) và Lưu tinh** để xóa hẳn cảnh ô cung xám xịt.
9. **Thiên Bàn 2×2 ở giữa lá số Tử Vi lộn xộn** → Gỡ bỏ vòng chữ Hán xoay đâm xuyên chữ; thiết kế lại thành **"Mệnh Điệp Cổ Thư 3 Tầng"** có khung chỉ vàng kim + 4 ke góc, bảng Tứ Trụ 4 cột kẻ chỉ sớ cổ tô màu Ngũ hành (bỏ hộp xanh tròn kiểu Excel) và lưới thông tin căn 2 cột chuẩn mực.

---

## 1. Hạng mục 12A · Hệ Sắc Độ Minh–Ám, Trục Lưới `1260px` & Thu Gọn Hero Môn Học

**Tệp sửa:** `web/src/styles/alt-theme.css`, `web/src/styles/ngu-hanh.css`, `web/src/styles/alt.css`.

### 1.1 Nâng tương phản Minh–Ám trong `alt-theme.css` & `ngu-hanh.css`
- Giữ nguyên định dạng `#RRGGBB` 6 ký tự cho mọi biến nằm trong `kiem_tuong_phan.mjs`, cập nhật sắc độ để tách bạch rõ nền sương và mặt sứ trắng:
  - Ở `[data-theme="sang"]`:
    - `--w-site: 1260px; --w-chart: 1060px;`
    - `--bg: #DCEAF1; --bg-tb: #DCEAF1; --nen-mep: #C4DAE6; --bg-2: #CFE1EB; --tb-nen-2: #CFE1EB; --soft: #D2E4EE;`
    - `--card: #FAFDFE; --paper: #FAFDFE; --raise: #FFFFFF; --c-card-bg: #FAFDFE; --c-seg-on: #FFFFFF;`
    - `--rule: #AEC7D5; --c-card-edge: #AEC7D5;`
  - Ở `[data-theme="toi"]`:
    - `--w-site: 1260px; --w-chart: 1060px;`
    - `--card: #14202D; --paper: #14202D; --raise: #1C2C3E; --c-card-bg: #14202D; --c-seg-on: #1F3145;`
  - Ở `ngu-hanh.css` (`:root`):
    - Đổi `--p-nh-sa-kim-d` từ `#3E5060` sang **`#2C4356`** (và `--p-nh-to-kim-d: #D2DFEC`) để sao hành Kim có ánh thép lam sắc nét, không bị chìm như chữ xám mờ (kiểm tra bảo đảm vẫn qua `100%` cặp trong `kiem_tuong_phan.mjs`).

### 1.2 Khóa 1 trục kiến trúc `1260px` duy nhất & Nới họa tiết 2 biên trong `alt.css`
- **Trục chuẩn duy nhất:**
  - `.alt-in` (`alt.css` L23): `width: 100%; max-width: var(--w-site, 1260px); margin: 0 auto; padding: 0 clamp(16px, 2.8vw, 36px);`
  - `.alt-home .alt-main .alt-in` (`alt-trang-chu.css` L25): xóa quy tắc chiều rộng riêng hoặc đặt khớp chính xác `max-width: var(--w-site, 1260px); padding: 0 clamp(16px, 2.8vw, 36px);` để từ Thanh đầu, Hero, Song Quyển, Nhật lịch, 12 Con giáp tới mọi trang con đều **thẳng tắp một biên dọc duy nhất**.
  - `.alt-hb-grid` (`alt.css` L397): bỏ `max-width: 1360px`, dùng `max-width: 100%` bên trong `.alt-in`.
- **Nới rộng & làm mềm họa tiết 2 bên lề (`alt.css` L9–21):**
  - Ở `@media screen and (min-width: 1280px)`: nâng `width` của `.alt-page::before, .alt-page::after` từ `clamp(40px, ..., 130px)` lên `clamp(96px, calc((100vw - 1260px) / 2), 230px)` (`left: 14px` / `right: 14px`), tăng nhẹ độ mềm và bề rộng đường nét mây Tường Vân + bán cung Tinh Bàn + chòm Bắc Đẩu để hai bên màn hình `1440–1920px` có chiều sâu thanh nhã, không bị co thành vệt kẻ cứng sát mép.
- **Nâng độ nổi vật lý của `.khung-kep` và các thẻ chính:**
  - Bóng đổ 2 tầng rõ độ sâu: `box-shadow: inset 0 1px 0 rgba(255,255,255,.94), 0 2px 4px rgba(12,34,50,.06), 0 20px 44px -22px rgba(12,34,50,.18)` (Sáng) và `inset 0 1px 0 rgba(255,255,255,.08), 0 2px 6px rgba(0,0,0,.42), 0 24px 50px -24px rgba(0,0,0,.74)` (Tối).
- **Thu gọn Hero giới thiệu trên `/tu-vi` và `/bat-tu` (`.alt-hero-band.is-full`, `alt.css` L356–395):**
  - Gỡ bỏ `min-height: calc(100svh - 118px)` trên `.alt-hero-band.is-full`! Đặt `min-height: auto; padding: clamp(26px, 3.4vw, 44px) 0 clamp(28px, 3.6vw, 46px);` và giảm cỡ chữ `.alt-hb-l h1` từ `5rem` (`80px`) xuống `clamp(2.15rem, 1.4rem + 2.2vw, 3.35rem)` (tỷ lệ max/min `<= 2.5×` chuẩn WCAG 1.4.4). Nhờ đó người dùng mở `/tu-vi` hoặc `/bat-tu` thấy ngay đầu khung nhập `#nhap-lieu` ngay trên màn đầu, hết cảnh trang trống trải rời rạc.

---

## 2. Hạng mục 12B · Đại Tu Thiên Bàn 3D Vàng Kim, Nút Kim Khí Tròn & Ấn Triện Việt

**Tệp sửa:** `web/src/components/trang-chu/ThienVienDiaPhuongSvg.tsx`, `web/src/styles/alt-trang-chu.css`, `web/scripts/kiem/kiem_r11.mjs` (hoặc `kiem_r12.mjs`).

### 2.1 Kích thước lớn & Bố cục Hero Full-Viewport không lòi Section 2
- Trên desktop (`@media (min-width: 1024px)` với chiều cao `> 760px`):
  - Giữ `.alt-home .alt-hero { min-height: calc(100svh - 74px); }` để **0px Section 2 lòi lên** ở `1440×900`, `1600×900`, `1920×1080`.
  - Thu gọn khoảng đệm thừa quanh tiêu đề & nút CTA (`.alt-home .alt-hero { padding-top: clamp(14px, 2.2svh, 28px) }`, `.home-hero-lead h1 { font-size: clamp(2rem, 1.35rem + 2vw, 3.25rem) }`, `.home-hero-sub { margin-top: 6px }`, `.home-hero-actions { margin: clamp(12px, 1.8svh, 20px) 0 }`) để nhường không gian cho **Thiên Bàn lớn**:
  - **`.tb-ban` rộng `clamp(460px, 54svh, 560px)`** (ở `1440×900` đạt ~`486px`, ở `1920×1080` đạt `560px` — to, bề thế và làm chủ hoàn toàn màn đầu!).

### 2.2 Đĩa Vành Mực Lam Khổng Tước Thẫm Khảm Vàng Kim 3D (Cấm nền trong suốt trùng nền!)
Trong `ThienVienDiaPhuongSvg.tsx` (`viewBox="0 0 600 600"`):
1. **Định nghĩa `<defs>` cho Vành Đĩa Sơn Lam 3D:**
   - `<radialGradient id="tb-dia-lam" cx="50%" cy="46%" r="54%">`:
     - Ở Sáng: `0%` `#1A4B66` → `62%` `#103347` → `100%` `#0A2130`.
     - Ở Tối: `0%` `#1D3146` → `65%` `#111E2C` → `100%` `#09111A`.
   - Vẽ vành đĩa hình khuyên (annulus) từ `r_trong = 128` đến `r_ngoai = 294`:
     `<path className="tb-nen-vanh" fillRule="evenodd" d="M300,6 A294,294 0 1,1 299.99,6 Z M300,128 A172,172 0 1,0 299.99,128 Z" fill="url(#tb-dia-lam)" />`
   - Áp `filter: drop-shadow(0 20px 38px rgba(9, 29, 44, .28))` lên `.tb-svg` và vẽ các đường chỉ vành kim loại sắc nét tại `r=294` (`stroke="#D8A852" strokeWidth="1.6"`), `r=278` (`stroke="rgba(234,208,150,.48)"`), `r=214` (`stroke="rgba(234,208,150,.36)"`), `r=168` (`stroke="#E5C175" strokeDasharray="2 5"`), `r=128` (`stroke="#D8A852" strokeWidth="1.5"`).
2. **Toàn bộ 4 vòng đối xoay khắc Vàng Kim Sáng nổi bật trên vành đĩa thẫm (bọc animation trong `@media (prefers-reduced-motion: no-preference)`):**
   - **`tb-q3` (`110s` thuận):** 96 vạch chia độ tại `r = 278..292` — 24 vạch tiết khí chính màu `#F3D48B` (`stroke-width: 1.5`), 72 vạch phụ `rgba(234,208,150,.55)`.
   - **`tb-q2` (`150s` ngược):** 12 chữ Triện Địa Chi (`ChuTrienDiaChi`, `22×22`) đặt tại **`r = 191`**, màu **`#E8C476`** (Vàng Kim sáng, **cấm dùng `var(--jade)`**!).
   - **`tb-q1` (`240s` thuận, ẩn `<= 640px`):** 10 chữ Triện Thiên Can (`ChuTrienThienCan`, `15×15`) đặt tại **`r = 148`**, màu **`#D4AE62`** (Vàng đồng ấm, **cấm dùng `var(--ink3)`**!).
   - **`tb-q4` (`20s` thuận):** Sao chu du tại `r = 168` — lõi `#FF6B5B` / `#F7DFA0` kèm quầng sáng `r="8" opacity=".28"`.
   - **`.tb-tia` (khi rê/chọn cung):** Tam giác Tam Hợp nối tại `r = 216` bằng nét Vàng Kim sáng `#F5D78E` (`stroke-width: 1.75`, `fill: rgba(245,215,142,.10)`), đường Xung Chiếu nét đứt Chu Sa sáng `#F07568` (`stroke-width: 1.5`), Kim chỉ từ `r=128` tới `r=216` màu `#F5D78E`.
3. **12 Huy hiệu Con giáp `.tb-nut` nổi như 12 viên ngọc sứ viền vàng:**
   - Đặt trên quỹ đạo **`r = 246`** (`left/top = 50 ± 41%`), kích thước `46×46px` (mobile `< 480px`: `38×38px`).
   - `.tb-nut-in`: nền sứ trắng `#FAFDFE` (Tối: `#172636`), viền `1.5px solid #C99A45`, bóng nổi `0 4px 10px rgba(5,16,26,.32)`, hình linh thú `.tb-nut-thu` màu `#0F3145` (Tối: `#EAD096`), tên Chi đậm sắc.
   - Đánh dấu **cung Canh giờ hiện tại** (`.is-gio-nay`: vòng hào quang vàng `box-shadow: 0 0 0 3px rgba(240,207,133,.42)`) và **cung năm hiện hành (`Ngọ`)** (`.is-namnay`: chấm son nhỏ). Khi rê/chọn (`.is-active`): nền `#FFF9EB` (Tối: `#24384D`), viền `#F3D48B`, quầng sáng rõ.
4. **Đĩa Tâm `#tb-tam` thoáng tuyệt đối — 0% chạm vòng ở mọi khổ màn hình:**
   - Đường kính `#tb-tam` trên `> 640px` khóa ở **`38.5%`** (`r = 115.5/300`, nhỏ hơn hẳn miệng trong vành đĩa `r = 128` và cách vòng chữ Triện `tb-q1` `r = 148` một khoảng thoáng lớn!).
   - Mặt tâm nền sứ trắng `#FAFDFE` (Tối: `#131F2D`), viền kép vàng kim `#C08E40` + bóng tỏa mịn.
   - **Tách dòng Can Chi gọn gàng không bao giờ rớt chữ lẻ:**
     - Dòng 1 (`tb-tam-eb`): `NHẬT ẤN HÔM NAY`
     - Dòng 2 (`tb-tam-ngay`): `{tiet}` (cỡ `clamp(1.08rem, 1.65vw, 1.48rem)`)
     - Dòng 3 (`tb-tam-cc`): `Ngày {ngay.canChiNgay.label} · Tháng {ngay.canChiThang.label}` (`font-size: clamp(9.5px, .76vw, 11px); white-space: nowrap` để **luôn nằm gọn 1 dòng, cấm rớt chữ `Hợi` xuống dòng riêng!**)
     - Dòng 4 (`tb-tam-sub`): `{am.day}/{am.month} âm · Năm {canChiNam.label}`
     - Dòng 5 (`tb-tam-gio`): `Hoàng đạo: {gioTot.join(", ")}`
     - Dòng 6: **Ấn Triện Việt Điền Thể `VẤN THIÊN`** (`22×22px` SVG vuông nền Chu Sa `#A62B20` khắc nét chữ Triện Quốc Ngữ trắng sứ `VT` / `VẤN THIÊN`, `role="img"`, `aria-label="Ấn Vấn Thiên Các — Gác hỏi việc trời"`, `title="Ấn Vấn Thiên Các (Gác hỏi việc trời)"` — **gỡ bỏ hoàn toàn chữ Hán `問天閣`!**).

### 2.3 Xóa bỏ hộp `"Dừng xoay"` thô — Thay bằng Nút Kim Khí Tròn `28×28px`
- Tuyệt đối không render chữ `"Dừng xoay"` trong hộp trắng chữ nhật bên ngoài vòng!
- Đặt `<button type="button" className="tb-dung" aria-label="Tạm dừng xoay Thiên Bàn" aria-pressed={dungXoay} title={dungXoay ? "Tiếp tục xoay Thiên Bàn" : "Tạm dừng xoay Thiên Bàn"}>` chính giữa cực Nam của vành (`position: absolute; left: 50%; bottom: -14px; transform: translateX(-50%); width: 28px; height: 28px; border-radius: 50%`), nền `#0F3145`, viền `1.5px solid #D8A852`, bóng nhẹ, bên trong chỉ là `<svg width="11" height="11">` vẽ 2 vạch đứng `⏸` (khi đang xoay) hoặc tam giác `▶` (khi đã dừng) màu `#F3D48B`, kèm `::after { content: ""; position: absolute; inset: -8px }` để vùng chạm đạt chuẩn `44×44px`! *(Lưu ý chuẩn WCAG 2.2.2 từ Modern Web Guidance: giữ `aria-label` cố định khi đã dùng `aria-pressed`.)*

---

## 3. Hạng mục 12C · Tái Thiết Song Quyển Đậm Sắc Độ, Nhịp Nối Dải Tối & 12 Thẻ Con Giáp

**Tệp sửa:** `web/src/components/trang-chu/TrangChu.tsx`, `web/src/styles/alt-trang-chu.css`.

1. **Vẽ lại cả 2 bìa `BiaSach` của Song Quyển có chiều sâu hội họa tương xứng (`min-height: 164px`):**
   - **Quyển Giáp (Tử Vi — Đêm Tinh Đồ & Tùng Vân):** Nền `linear-gradient(135deg, #081C2B 0%, #11364D 58%, #194D68 100%)`; vẽ vòng cung Hoàng Đạo kép ánh vàng kim `#E5C175`, chòm Bắc Đẩu 7 sao phát sáng, đồ hình Tam Phương Tứ Chính nét kim mảnh, kèm **áng mây Tường Vân cuộn trắng ngọc mờ và bóng tán tùng mực ở góc dưới** để giàu chất tranh khắc cổ.
   - **Quyển Ất (Bát Tự — Sơn Thủy Tùng Trúc Thanh Lục Đậm):** **Xóa bỏ nền xám nhạt `var(--bg-2)` và 4 hộp màu phấn!** Đổi sang nền hội họa đậm sắc độ tương đương Quyển Giáp: `linear-gradient(135deg, #0D2F42 0%, #184D63 54%, #23677C 100%)` với 3 tầng núi sơn thủy xa–gần, đường sống núi nhũ kim `#E5C175`, bóng trúc mực thanh thoát bên trái, và 4 thẻ Tứ Trụ bên phải thiết kế dạng **thẻ ngọc sớ nền trầm bán trong (`background: rgba(9, 25, 36, .76); border: 1px solid rgba(229, 193, 117, .48); border-top: 2.5px solid var(--hv); box-shadow: 0 8px 18px rgba(4,14,22,.36)`)**, chữ Thiên Can – Địa Chi sáng sắc nét trên nền trầm!
   - Trong `.book-title`: bỏ 2 cụm chữ Hán trang trí `紫微斗數` và `八字命理`; thay bằng nhãn phụ tiếng Việt tinh gọn (`12 cung · Tam hợp · Tứ hóa` và `Tứ trụ · Tiết khí · Điều hậu`).
   - Trong dải **Tam Điệp Lịch Pháp** (`.trio-grid`): thay 3 chữ Hán `曆 / 吉 / 歲` trong `.trio-an` bằng **3 icon SVG nét khắc Đông phương (`20×20`, `strokeWidth="1.5"`)**: (1) Lịch Nhật Nguyệt, (2) Khuôn Trạch Cát Thoi Kim, (3) Ấn Niên Vận.
2. **Nối mượt dải tối Nhật lịch (`.home-calendar` ở Chế độ Sáng):**
   - Thêm viền chỉ vàng kim mảnh ở biên trên & dưới (`border-top: 1px solid rgba(192,142,64,.55); border-bottom: 1px solid rgba(192,142,64,.55)`) + bóng chuyển tiếp nội vi (`box-shadow: inset 0 14px 26px -14px rgba(4,14,22,.48), inset 0 -14px 26px -14px rgba(4,14,22,.48)`) để dải Lam Khổng Tước trầm ăn nhập tự nhiên như một dải gấm đóng giữa trang sách.
3. **Làm thanh thoát 12 thẻ Con giáp (`.cg-card`):**
   - Bỏ khung nút xám đặc `.cg-flip-btn`! Đổi `.cg-flip-btn` thành dải chân thẻ thanh mảnh (`border: 0; border-top: 1px dashed var(--rule); border-radius: 0; background: transparent; color: var(--jade); font-weight: 600`), khi hover lên `.cg-card` thì thẻ nâng nhẹ `transform: translateY(-3px)` và viền thẻ ánh kim `border-color: var(--gold)`.

---

## 4. Hạng mục 12D · Hệ Hiệu Ứng Cuộn "Mở Quyển Mực Loang" (Chuẩn Modern Web Guidance)

**Tệp sửa / tạo:** `web/src/styles/alt-base.css`, `web/src/components/khung/HieuUngCuon.tsx` (tạo mới gọn nhẹ, nhúng 1 lần trong `web/src/app/layout.tsx`).

1. **CSS Scroll-Driven Animation gốc trên Compositor Thread (`alt-base.css`):**
   - Áp dụng cho lớp `.vtc-reveal` (gắn vào các khối section/thẻ dưới màn đầu: `.home-books .book-card`, `.trio-grid`, `.home-calendar .alt-lich-card`, `.alt-cg-grid .cg-card`, `.alt-so-panel`, `.alt-ngay-item`, `.alt-xt-card`, `.tv-xem`, `.tv-tang3`, `.bt-nh`, `.bt-tv`):
   ```css
   @media screen and (prefers-reduced-motion: no-preference) {
     @supports ((animation-timeline: view()) and (animation-range: entry)) {
       @keyframes vtc-mo-quyen {
         from { opacity: 0.01; translate: 0 16px; }
         to   { opacity: 1; translate: 0 0; }
       }
       .vtc-reveal {
         animation: vtc-mo-quyen auto cubic-bezier(.22, 1, .36, 1) both;
         animation-timeline: view();
         animation-range: entry 0% entry 24%;
       }
     }
   }
   ```
   *(Lưu ý bắt buộc từ Modern Web Guidance: đặt `animation-timeline` và `animation-range` SAU `animation` shorthand; không bao giờ ẩn phần tử ở `@media print` hoặc khi `prefers-reduced-motion: reduce`.)*
2. **Fallback `IntersectionObserver` gọn nhẹ (`HieuUngCuon.tsx`):**
   - Chỉ kích hoạt khi `!CSS.supports("(animation-timeline: view()) and (animation-range: entry)") && matchMedia("(prefers-reduced-motion: no-preference)").matches`, quan sát các phần tử `.vtc-reveal` ngoài màn đầu để chạy transition `opacity` + `translate` mượt một lần khi cuộn tới. Nhúng cùng cơ chế `IntersectionObserver` 15 dòng vào `xuat_standalone_alt.mjs` để bản HTML ngoại tuyến cũng có hiệu ứng cuộn sống động y hệt bản web!

---

## 5. Hạng mục 12E · Đại Tu Lá Số Tử Vi (`1060px`, 5 Màu Sao, Thiên Bàn "Mệnh Điệp") & Bát Tự (`1080px`)

**Tệp sửa:** `web/src/components/tuvi/LaSo.tsx`, `web/src/styles/alt-tu-vi.css`, `web/src/styles/bat-tu.css`.

### 5.1 Khóa khổ vàng trên màn hình (`1060px` cho Tử Vi, `1080px` cho Bát Tự)
- Trong `alt-tu-vi.css`:
  - Thêm `.tv-tang1 .fr-c { max-width: var(--w-chart, 1060px); margin-inline: auto; }` (và `.tv-tang1 .tv-bar, .tv-xem, .tv-tang3 { max-width: var(--w-chart, 1060px); margin-inline: auto; }` hoặc căn thẳng trục gọn đẹp).
  - **Bảo toàn 100% xuất PNG & In A4:** Không giới hạn `#in .fr-c`, và hàm xuất PNG vẫn clone `#fr` ở `831px` (`2 × 831 = 1662px` khớp bài kiểm `kiem_tuong_tac_tu_vi.mjs` L86!).
- Trong `bat-tu.css`:
  - Đặt `.bt-khay { max-width: 1080px; margin-inline: auto; }` để 4 cột Tứ Trụ giữ dáng thẻ sớ dọc thanh thoát, không bị kéo bè ngang.

### 5.2 Tô đủ 5 Màu Ngũ Hành cho TOÀN BỘ Chính tinh, Phụ tinh & Lưu tinh
- Trong `LaSo.tsx` L143: gắn thêm `data-h={hs(s.name)}` cho `<span className="s luu">`.
- Gỡ bỏ chữ Hán Địa Chi chìm `.cell-chi-bg` trong góc ô cung (hoặc hạ `opacity: 0` / bỏ khỏi DOM nếu không có bài kiểm nào đòi `.cell-chi-bg`) để ô cung trong trẻo, không bị chữ Hán mờ đè dưới chân sao.
- Trong `alt-tu-vi.css` (thay thế L127–136):
  ```css
  .o-sao .s[data-h="moc"], .tvls-luu .s[data-h="moc"] { --sao-c: var(--nh-moc-d); }
  .o-sao .s[data-h="hoa"], .tvls-luu .s[data-h="hoa"] { --sao-c: var(--nh-hoa-d); }
  .o-sao .s[data-h="tho"], .tvls-luu .s[data-h="tho"] { --sao-c: var(--nh-tho-d); }
  .o-sao .s[data-h="kim"], .tvls-luu .s[data-h="kim"] { --sao-c: var(--nh-kim-d); }
  .o-sao .s[data-h="thuy"], .tvls-luu .s[data-h="thuy"] { --sao-c: var(--nh-thuy-d); }

  .o-sao .s.cat { color: var(--sao-c, var(--cat)); font-weight: 600; }
  .o-sao .s.sat {
    color: var(--sao-c, var(--sat)); font-weight: 600;
    text-decoration: underline dotted color-mix(in srgb, var(--sao-c, var(--sat)) 58%, transparent);
    text-underline-offset: 2px;
  }
  .o-sao .s.tap { color: color-mix(in srgb, var(--sao-c, var(--tap)) 88%, var(--ink2)); font-weight: 450; }
  .tvls-luu .s.luu { color: var(--sao-c, var(--c-van-nien)); font-weight: 600; }
  ```
  - Kiểm tra kỹ tương phản của cả 5 màu `--nh-*-d` trên `--card` (`#FAFDFE` Sáng / `#14202D` Tối) đều đạt `>= 4,5:1`!

### 5.3 Thiết kế lại Ô Trung Tâm 2×2 (`Center` trong `LaSo.tsx`) — Chuẩn "Mệnh Điệp Cổ Thư 3 Tầng"
- **Xóa bỏ hoàn toàn** `<svg viewBox="0 0 360 360" className="tvls-giua-vong">` (vòng 12 chữ Hán xoay đâm xuyên qua chữ tiêu đề!).
- Cấu trúc lại `.center.tvls-giua` thành một **tấm Mệnh Điệp đóng khung chỉ vàng kim + 4 ke góc cổ điển** cực kỳ sạch sẽ, đăng đối:
  1. **Khung bao `.tvls-diep`:** `width: 100%; height: 100%; padding: calc(14 * var(--u)) calc(16 * var(--u)); border: 1px solid var(--vien-kim); background: linear-gradient(180deg, var(--raise) 0%, var(--card) 100%); position: relative; display: flex; flex-direction: column; justify-content: space-between;` kèm 4 góc ke vàng mảnh (`.tvls-ke`).
  2. **Tầng 1 — Đỉnh Điệp (Định danh & Cục Mệnh):**
     - Dòng nhãn nhỏ `.cb`: `VẤN THIÊN CÁC · MỆNH BÀN TỬ VI` giữa 2 đường chỉ kim mảnh.
     - Tên đương số / Năm Âm Dương `.cs` (`font-size: calc(21 * var(--u)); font-weight: 700; color: var(--indigo)` ở Sáng / `var(--ink)` ở Tối).
     - Dải thẻ Cục – Nạp Âm – Thuận/Nghịch lý `.cs-sub` trình bày thành dải băng mảnh có đường kẻ chỉ trên–dưới rõ ràng.
  3. **Tầng 2 — Thân Điệp (Sớ Tứ Trụ 4 cột Ngũ hành & Lưới Lịch 2 cột):**
     - Bảng `.tutru`: **bỏ nền hộp xanh bo tròn kiểu Excel!** Thiết kế thành **4 cột sớ cổ kẻ khung chỉ mảnh (`border: 1px solid var(--rule); background: var(--card)`)**, ngăn dọc giữa 4 trụ (`Năm | Tháng | Ngày | Giờ`), tiêu đề cột in hoa nhỏ thanh nhã, mỗi cặp Can Chi tô màu đậm sắc nét (hoặc điểm màu Ngũ hành của Thiên Can).
     - Bảng `.cn-kv`: xếp lưới 2 cột cân đối (`grid-template-columns: auto 1fr auto 1fr`), căn trái–phải gọn gàng cho `Dương lịch`, `Âm lịch`, `Mệnh chủ`, `Thân chủ`, có đường kẻ đứt mảnh ngăn tầng.
  4. **Tầng 3 — Chân Điệp (Đại hạn & Tứ Hóa):**
     - Đặt `.pill` (`Đại hạn hiện tại ...`) kiểu thẻ mộc bản bo `4px` viền vàng kim mảnh + cụm `Tứ Hóa` xếp 1 hàng ngang cân xứng ở đáy điệp (hoặc 2 khối trái–phải gọn gàng khi đủ rộng).

---

## 6. Hạng mục 12F · Kiểm Toán & Dọn Sạch Chữ Hán Trang Trí Trên Toàn Trang

Thực hiện đúng nguyên tắc của người dùng (*"không thêm chữ Hán làm màu; chỉ giữ nơi đối chiếu học thuật hoặc dùng chữ Triện Việt có giải nghĩa"*):

| Tệp & Vị trí | Hiện trạng chữ Hán thừa | Cách thay thế bắt buộc ở R12 *(giữ tên class nếu bộ kiểm cần)* |
|---|---|---|
| `ThienVienDiaPhuongSvg.tsx` L148 (`.tb-dau-nhat`) | `問天閣` phông máy tính | SVG **Ấn vuông chữ Triện Việt Điền Thể** (`VẤN THIÊN`, `22×22px`, nền Chu Sa `#A62B20`) + `title="Ấn Vấn Thiên Các (Gác hỏi việc trời)"` |
| `TrangChu.tsx` L34, L41, L50–52 | `紫微斗數`, `八字命理`, `曆`, `吉`, `歲` | Phụ đề tiếng Việt gọn cho 2 sách; 3 icon SVG nét khắc Đông phương cho `.trio-an` |
| `ThanhCongCuNoi.tsx` L112, L126 (`.cc-pill-an`) | Chữ `冊` trên nút Công cụ | Icon SVG quyển sớ / la bàn khắc mảnh (`14×14px`) bên trong `.cc-pill-an` |
| `FormMonRieng.tsx` L331+ (`.tv-seal-num`) | `壹`, `貳`, `叁` ở bước nhập | Số thứ tự `01`, `02`, `03` phông `var(--f-disp)` đậm sắc nét trong vòng tròn Lam Ngọc |
| `TrangChonNgayTot.tsx` L96 (`.alt-viec-han`) | `婚, 開, 土, 宅, 行, 契` trên 6 nút | 6 icon SVG nét khắc mảnh (`15×15px`) ứng với 6 việc (Song hỷ/Nhẫn, Cửa khai trương, Nền đất, Mái nhà, La bàn xuất hành, Ấn khế ước) giữ nguyên `<i className="alt-viec-han">` |
| `TrangLichVanNien.tsx` L224+ (`.alt-doi-seal`) | `陽`, `陰` ở khối Đổi ngày | Icon SVG Mặt Trời (Dương lịch) và Trăng Lưỡi Liềm (Âm lịch) nét khắc mảnh |
| `DaiTuDienHoSo.tsx` L19 (`.hs-dai-an`) | `命` ở dải hồ sơ tự điền | Icon SVG thẻ mệnh / ngôi sao 4 cánh mảnh |
| `LaSo.tsx` L86, L92–93 | `.cell-chi-bg` chữ Hán chìm + ấn `命 / 身` | Bỏ `.cell-chi-bg` chìm dưới sao; ấn Mệnh/Thân đổi thành huy hiệu chữ Việt gọn **`M`** / **`T`** (hoặc `Mệnh` / `Thân` viền triện vuông nhỏ rất sắc, kiểm tra không đụng `kiem_la_so_tu_vi.mjs`) |
| `DauTrang.tsx` (lá mẫu `/tu-vi`, `/ho-so`...) | Các huy hiệu `.alt-hb-cap .han` | Đổi nhãn đầu thẻ mẫu sang icon SVG nét khắc tinh tế; riêng các ô Can Chi mẫu của **Bát Tự** giữ song ngữ Việt + Hán đối chiếu học thuật |

- **Các nơi ĐƯỢC GIỮ chữ Hán (đúng vai trò gốc & học thuật):**
  1. Ấn hiệu thương hiệu chính `AnTrien.tsx` (`問天` — đã là biểu trưng nhận diện gốc trên Header/Footer/Favicon).
  2. Chữ Thiên Can / Địa Chi gốc trên bàn Tứ Trụ **Bát Tự** (`BanTuTru.tsx`, `TrangBatTu.tsx`, `KhungLuan.tsx`) — vì môn Bát Tự Tử Bình đọc trực tiếp mặt chữ Can Chi song song với tiếng Việt.
  3. Nguyên văn câu trích sách cổ (`exact_quote` trong mục Căn cứ sách).
- *(Sau khi gỡ bớt chữ Hán giao diện không còn dùng, chạy lại `node scripts/phong_han.mjs` nếu script quét tự động để phông Hán càng nhẹ hơn, hoặc giữ tập ký tự an toàn `< 25 KB`.)*
- **Chỉnh luôn thẻ `03` & `04` trên `/xem-tuoi`:** Đặt `.alt-xt-grid { align-items: start }` (hoặc bố cục cân nội dung) để thẻ `03` không bị kéo dài khoảng trắng rỗng bên dưới khi đứng cạnh thẻ `04`.

---

## 7. Hạng mục 12G · 12 Cổng Kiểm Tự Động & Bộ Ảnh Kiểm Mắt Bắt Buộc Cho R12

Trước khi chuyển `R12` sang `CHỜ RÀ SOÁT` trong [KE_HOACH_REDESIGN_LAM_NGOC.md](KE_HOACH_REDESIGN_LAM_NGOC.md):

1. **Cập nhật & chạy script kiểm chuyên biệt `web/scripts/kiem/kiem_r12.mjs` (nâng cấp từ `kiem_r11.mjs`):**
   - Kiểm tra `.tb-ban` ở `1440×900` rộng `>= 460px` và ở `1920×1080` rộng `>= 530px`; `0` lòi Section 2 (`songQuyen.top >= innerHeight`).
   - Kiểm tra khoảng cách hình học thực tế từ hộp chữ trong `#tb-tam` tới vòng `tb-q1` không chồng lấn; dòng `.tb-tam-cc` nằm gọn trên **1 dòng duy nhất** (chiều cao dòng `< 22px`) ở cả `1440×900` và `1920×1080`.
   - Kiểm tra `.tb-dung` là nút tròn nhỏ (`width <= 32px`, `height <= 32px`), không còn chữ `"Dừng xoay"` hiển thị thô bên ngoài.
   - Kiểm tra trục chiều rộng `.alt-in` đồng nhất (`<= 1260px`) giữa Header, Hero, Song Quyển, Nhật lịch, 12 Con giáp và các trang con; kiểm tra `.tv-tang1 .fr-c` trên màn `1920px` có `width <= 1062px` và `.bt-khay` có `width <= 1082px`.
   - Kiểm tra các sao phụ tinh `.o-sao .s` trên `/tu-vi` thực sự mang tối thiểu **4 màu `computedStyle.color` khác nhau** theo Ngũ hành (chứng minh không còn bị đổ đồng 1 màu xám!).
   - Kiểm tra `.tvls-giua-vong` đã gỡ sạch (`count === 0`).
2. **Chạy đủ toàn bộ 12 cổng kiểm của dự án (cổng `3100`, cả Chromium & WebKit):**
   - `lint_chu.py` (`0` lỗi chặn), `tsc --noEmit` (`0`), `eslint .` (`0`), `npm.cmd run build`, `kiem_tuong_phan.mjs dong` (`100%` đạt), `tu-vi/kiem_khop_luan.mjs` (`50/50`), `bat-tu/kiem_khop_luan.mjs` (`50/50`), `kiem_tuong_tac_tu_vi.mjs` (Chromium + WebKit, gồm xuất PNG `1662px`), `kiem_tuong_tac_bat_tu.mjs` (Chromium + WebKit), `kiem_cong_cu_muc3.mjs`, `kiem_la_so_tu_vi.mjs`, `kiem_duong_noi.mjs`, `kiem_tro_nang.mjs`, `kiem_hau_truong.mjs`, `kiem_in.mjs` (PDF `< 40` trang), `xuat_standalone_alt.mjs` + `kiem_standalone_alt.mjs`.
3. **Lưu bộ ảnh kiểm mắt mới vào `docs/thiet_ke/anh_mau_lam_ngoc/r12/` (Sáng & Tối):**
   - `01-hero-1440-{sang,toi}.jpg` & `01-hero-1920-{sang,toi}.jpg` (thấy rõ vành đĩa Lam Khổng Tước thẫm 3D khảm Vàng Kim sáng, nút dừng tròn nhỏ ở đáy vành, ấn Triện Việt, chữ tâm thoáng không chạm vòng).
   - `02-hero-chon-ngo-1920-{sang,toi}.jpg` (thấy rõ tia Tam Hợp Vàng Kim & Xung Chiếu Chu Sa).
   - `03-song-quyen-va-duoi-1680-{sang,toi}.jpg` (thấy rõ cả 2 bìa Song Quyển đậm sắc độ hội họa, icon SVG Tam Điệp, dải tối Nhật lịch nối viền kim mượt, 12 thẻ Con giáp bỏ nút xám thô, trục `1260px` thẳng tắp và họa tiết 2 biên mềm rộng).
   - `04-la-so-tu-vi-1440-{sang,toi}.jpg` & `04-menh-diep-giua-{sang,toi}.jpg` (thấy rõ khổ `1060px` cân đối, toàn bộ Phụ tinh rực rỡ 5 màu Ngũ hành, ô giữa Mệnh Điệp 3 tầng sạch đẹp không còn vòng chữ Hán đâm ngang chữ).
   - `05-chon-ngay-xem-tuoi-1680-{sang,toi}.jpg` (thấy rõ 6 icon SVG nét khắc thay chữ Hán và cặp thẻ 03–04 cân đối).
   - `06-tu-vi-bat-tu-hero-gon-1440-sang.jpg` (thấy rõ Hero môn học thu gọn, lộ ngay khung nhập ngày sinh ở nửa dưới màn đầu).

Ghi đầy đủ số đo và đường dẫn ảnh vào Mục 7 của [KE_HOACH_REDESIGN_LAM_NGOC.md](KE_HOACH_REDESIGN_LAM_NGOC.md) rồi chuyển trạng thái `R12` sang `CHỜ RÀ SOÁT` để **Antigravity** vào duyệt mắt & tinh chỉnh cuối.
