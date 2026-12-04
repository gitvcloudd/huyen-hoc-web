# Yêu cầu phương án giao diện thay thế: `alt-thien-ban` — Vòng 2 (Mức 3)

> **Cập nhật Vòng 2:** 04/12/2026 20:15 +07:00 *(thay thế hướng giữ bố cục 2 cột PA4 ở Vòng 1 `5f27399`)*
> **Nhánh Git:** `alt-thien-ban` · **Worktree:** `D:\AI AGENTS\Antigravity\VanThienCac-alt`
> **Vị thế:** Phương án giao diện song song theo phong cách **thư tịch Á Đông cổ điển**, **thoát hoàn toàn khỏi bộ xương Ouranic / PA4** trên `main`. Dùng chung dữ liệu `luan/goi/tu_vi/v1/` và bộ tính Bát Tự `engine/bat_tu/`.

---

## 1. Vì sao có Vòng 2 & Quy tắc tham khảo mới

- Ở Vòng 1 (`5f27399`), phần lõi Mức 3 làm **rất tốt** (`web/src/lib/lich/`, 3 tuyến mới + `/ho-so`, `@fontsource/tinos`, `"VTC Han"` 83 chữ tự chứa `16,2 KB`, `50/50` vector WP7). **Giữ nguyên toàn bộ phần lõi đó, không làm lại.**
- Tuy nhiên lớp giao diện Vòng 1 mắc 2 lỗi lớn:
  1. Trang `/ho-so/[ma]/tu-vi` và `/ho-so/[ma]/bat-tu` vẫn nạp `pa4/base.css`, `pa4/trang.css`, `ThanhKetQua`, chia 2 cột cạnh nhau + biểu đồ lục giác → **trông y hệt Ouranic tô màu be–đỏ**.
  2. Trang chủ `/` vẽ Thiên Bàn quá phẳng (kiểu biểu đồ bánh + 12 nút chữ nhật thừa `6+5+1`), nút vuông `border-radius: 4px` khô cứng, thiếu độ sâu, quầng sáng và chuyển động tinh tế.
- **Quy tắc tham khảo (đã sửa trong `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` mục 6):**
  - **Được phép** đọc & đo trực tiếp thông số kỹ thuật/CSS/SVG từ tệp nguyên mẫu cục bộ `d:\AI AGENTS\Antigravity\Huyen hoc cao cap\Van thien cac demo2.html` (chỉ đọc, **KHÔNG copy tệp vào `VanThienCac-alt`**, **KHÔNG commit lên Git**) để **tái tạo chính xác thẩm mỹ, tỷ lệ và hiệu ứng** bằng mã React/CSS/SVG viết sạch cho *Vấn Thiên Các* — không đoán mò thử-sai.
  - **Vẫn cấm** sao chép logo/tên `tuvivansu.com`, ảnh hotlink `wp-content/uploads`, câu chữ bài viết, mã AdSense (`tvqc`/`adsbygoogle`), hay bê nguyên HTML/CSS WordPress (`wp-theme-tuvivansu`).
  - **Giữ bản sắc riêng:** chỉ giữ phạm vi **Mức 3**, vòng ngoài Thiên Bàn xoay **12 cung Tử Vi** (không nhồi 51 công cụ SEO), tự chứa phông chữ (không gọi Google Fonts lúc chạy).

### Bản đồ dòng CSS tham khảo nhanh trong `d:\AI AGENTS\Antigravity\Huyen hoc cao cap\Van thien cac demo2.html`

| Thành phần | Khoảng dòng (CSS / HTML) | Lưu ý khi tái tạo (tránh lỗi bản chụp) |
|---|---|---|
| Biến màu gốc Sáng / Tối | `L12–16`, `L1357–1358` | Kiểm tương phản chữ `≥ 4,5:1` (chữ đồng dùng sắc đậm `#705014` trên nền Sáng). |
| Vân giấy `feTurbulence` & Header kính mờ | `L738–768` | Dùng SVG inline data-URI nhẹ, giữ CSP sạch. |
| Hero, nút CTA ánh lướt, bầu trời sao, Thiên Bàn 4 vòng | `L1365–1436` · HTML `L5708–5767` | Bỏ `co-js`; đổi 12 nút vòng ngoài sang **12 cung Tử Vi**. |
| Scroll-reveal | `L1437–1438` | Dùng `IntersectionObserver` + fallback hiện đủ khi `prefers-reduced-motion: reduce` (KHÔNG để kẹt `opacity: 0`!). |
| Lịch 12 canh giờ + Cung Mặt Trời Bézier | `L1444–1469` · HTML `L5865–5900` | Tính tọa độ Mặt Trời theo giờ thực UTC+7. |
| Thẻ lật 3D 12 con giáp | `L1470–1487` | Nối dữ liệu thật từ `xem-tuoi.ts` (Thái Tuế / Tam Tai năm hiện tại → link `/xem-tuoi`). |
| Minh họa lá số 4×4 tự vẽ tia | `L1488–1515` | Dùng lá số giả `19/09/1990 20:00 nam`. |
| Thẻ nhóm công cụ bo mềm | `L1516–1526` | Chỉ hiện đúng công cụ Mức 3, 0 link rỗng. |
| Lá số Tử Vi cuộn dọc `1240px` + bài luận | `L1541–1800` | **Sửa lỗi bản demo:** mọi chữ kim loại `background-clip: text` phải khai báo đủ `background: var(--gold-grad)` + `-webkit-background-clip: text`. |
| Lá số Bát Tự cuộn dọc `1240px` + hiệu ứng | `L3545–3685` | Giữ trọn đường nối Hợp/Xung & số liệu Python R12.2. |

---

## 2. Phạm vi tuyến đường (giữ nguyên Mức 3 — không thêm mục SEO)

Giữ đủ các tuyến đã có ở `5f27399`: `/`, `/lap-la-so`, `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`, `/vao`, `/api/*`. Không thêm 20 mục SEO/phương Tây/giải trí.

---

## 3. Thông số thiết kế & hiệu ứng chuẩn (tái tạo sạch)

### 3.1 Bảng màu, chất liệu & kiểu chữ

- **Phông tự chứa (`web/src/styles/fonts.css` — đã cài sẵn):**
  - Tiêu đề có chân: `"Tinos"` (`400`, `400 italic`, `700`). Tiêu đề chính `H1`/`H2` dùng nhịp **`font-weight: 400`** chữ đứng mực đậm + cụm `<em>` *nghiêng* màu đỏ son (ở Tối là vàng kim gradient hoặc `#e0bd72`) — **tránh tô `font-weight: 700` thô nặng trên mọi `H1`/`H2`**.
  - Thân bài & UI: `"Be Vietnam Pro"` (`400–700`, giữ gọn, thoáng `line-height: 1.7`).
  - Số liệu thẳng hàng: `font-variant-numeric: lining-nums tabular-nums`.
  - Chữ Hán: `"VTC Han"` (đã có 83 chữ tự chứa; bổ sung thêm nếu thiếu chữ đơn cho 12 cung/biểu tượng qua `web/scripts/phong_han.mjs`).
- **Sáng (mặc định — giấy dó ấm):**
  - `--bg: #f3ede2`, `--bg-2: #ebe3d4`, `--card: #fbf8f2`, `--ink: #2a2420`, `--ink-2: #524840`, `--ink-3: #63584e` *(đảm bảo tương phản `≥ 4,5:1`)*
  - `--son: #9a2a1e` (`rgb: 154, 42, 30`), `--gold: #a47b2a` (`rgb: 164, 123, 42`), `--gold-ink: #705014`, `--ngoc: #1c5e40`, `--line: #dcd1bf`, `--line-vach: rgba(120, 90, 40, .35)`
  - `--gold-grad: linear-gradient(115deg, #7a1d14 0%, #9a2a1e 45%, #b3261e 70%, #7a1d14 100%)`
- **Ấm (giữ tương thích kiểm 3 theme):** sắc giấy cổ sâu hơn nhẹ (`#eee4d2` / `#e5d8c2` / `#faf4e8`), giữ đồng bộ tinh thần.
- **Tối (mực huyền & vàng kim):**
  - `--bg: #0b0a08`, `--bg-2: #12100c`, `--card: #16130e`, `--ink: #f1e7d0`, `--ink-2: #c9bca2`, `--ink-3: #a89c86`
  - `--gold: #c9a45c` (`rgb: 201, 164, 92`), `--gold-hi: #e0bd72` (`rgb: 224, 189, 114`), `--son: #e58a7c`, `--ngoc: #8fcca4`, `--line: #30291d`, `--line-vach: rgba(201, 164, 92, .3)`
  - `--gold-grad: linear-gradient(115deg, #8a6326 0%, #c99a4b 22%, #f6e3a6 46%, #d7ad5d 64%, #9a6f2c 100%)`
- **Vân giấy dó mịn (thay chấm bi `radial-gradient` cũ):** lớp giả `::after` `pointer-events: none; opacity: 0.06; mix-blend-mode: overlay;` dùng SVG `feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"` (`160×160`).
- **Đường cong chuyển động chuẩn:** `--ease: cubic-bezier(.2, .8, .2, 1)` và `--ease-ui: cubic-bezier(.2, .7, .2, 1)`. Toàn bộ animation bắt buộc dừng/tắt dưới `@media (prefers-reduced-motion: reduce)`.

### 3.2 Header 2 tầng & Nút bấm

- **Tầng trên (`min-height: 40px`):** ngày dương, ngày âm, Can Chi ngày, chấm sáng trạng thái Hoàng đạo / Hắc đạo (`6px` tròn có `box-shadow: 0 0 10px`) + 2 lối tắt (`Lịch tháng`, `Lá số mẫu`).
- **Thanh chính dính (`position: sticky; top: 0; z-index: 60; min-height: 76px`):** nền kính mờ `backdrop-filter: blur(14px) saturate(1.2)` (`rgba(var(--bg-rgb), .82)`).
  - Trái: **Ấn triện `問` hình thoi xoay 45°** (`48–54px`, viền đôi lồng trong: Sáng nền `#9a2a1e` viền ngà `#f3e2c0`; Tối nền `#2a2117` viền vàng `#c99a4b`) + **Vấn Thiên Các** (`Tinos`, không chèn dòng phụ dày nếu chật).
  - Giữa: 6 mục Mức 3 (`Tử Vi · Bát Tự · Lịch vạn niên · Chọn ngày tốt · Xem tuổi · Hồ sơ`), hiệu ứng **gạch chân vàng đồng `1px` `scaleX(0 → 1)` trong `0.35s`** khi hover / active.
  - Phải: **bỏ pill `Giao diện: Sáng v` thô kiểu PA4** — thay bằng **nút icon Mặt Trời / Mặt Trăng gọn** (`40×40px`, mở menu 3 chế độ `Sáng / Ấm / Tối` giữ đủ trợ năng & `aria-pressed`), nút `Hồ sơ (n)` dạng viền mảnh nhẹ hoặc gộp khéo, và nút `Lập lá số`.
- **Nút CTA chính:** `border-radius: 99px` (hoặc thẻ bài son–đồng tinh tế có vạch chỉ vàng bên trong), `min-height: 52px`, `padding: 0 26px`, **vệt sáng lướt chéo `110deg`** (`::after` `linear-gradient(110deg, transparent 30%, rgba(255,255,255,.42) 50%, transparent 70%)`, `translateX(-120% → 120%)`, chu kỳ `3.6s ease-in-out infinite` ở Hero và khi `:hover` `0.9s` ở form). **Không dùng nút chữ nhật `4px` phẳng.**
- **Nút phụ viền:** `border-radius: 99px`, `min-height: 52px`, `padding: 0 22px`, `border: 1px solid var(--line)`, hover đổi viền sang màu nhấn.

### 3.3 Trang chủ `/` — 5 khối giàu chiều sâu

1. **Hero 2 cột (`0.9fr / 1.1fr`, `min-height: calc(100svh - 80px)`, `max-width: 1240px`):**
   - Nền: quầng sáng `radial-gradient(700px 700px at 72% 50%, rgba(var(--gold-rgb), .14), transparent 70%)` + **~45 hạt sao lấp lánh `2–3px`** (`opacity: 0.25` ở Sáng, `0.5` ở Tối, `@keyframes` `4s ease-in-out infinite` lệch `animation-delay`).
   - Cột trái: 5 phần tử stagger vào (`translateY(18px) → 0`, `0.9s`, delay `0 / 0.12 / 0.24 / 0.36 / 0.48s`): nhãn dẫn viết hoa có vạch ngang đồng `30px` → `H1` `clamp(2.75rem, 5.2vw, 4.4rem)` đứng + dòng phụ `<em>` nghiêng son `clamp(1.35rem, 2.2vw, 1.95rem)` → mô tả ngắn → 2 nút CTA (`Lập lá số →` ánh lướt + `Xem lịch hôm nay`) → 3 số liệu (`12` cung Tử Vi · `13` chương luận nền · `6` giờ hoàng đạo hôm nay, `dt` `Tinos 2.125rem` màu nhấn).
   - Cột phải — **Vòng Thiên Bàn đồng tâm 4 lớp (`width: min(600px, 100%)`, `aspect-ratio: 1/1`):**
     - **Lớp `q3` (SVG `viewBox="0 0 600 600"`, xoay thuận `100s linear infinite`):** 2 vòng `r=296` và `r=270`; **24 vạch chính mỗi 15°** (ứng 24 Tiết khí, `r=272 → 294`, `stroke: var(--gold)`, `stroke-width: 1.5px`) + **72 vạch phụ mỗi 3.75°** (`r=284 → 294`, `stroke: var(--line-vach)`).
     - **Lớp `q2` (xoay ngược `150s linear infinite reverse`):** vòng chấm đứt `r=190` (`stroke-dasharray: 2px 6px`) + vòng liền `r=146` + **12 chữ Địa Chi `子–亥`** (`22px`, `"VTC Han"`, `r=168`, mỗi 30°).
     - **Lớp `q1` (xoay thuận `240s linear infinite`):** vòng `r=232` + **20 chữ Thiên Can `甲–癸` lặp đôi** (`11px`, `r=212`, mỗi 18°).
     - **Lớp `q4` (xoay thuận `18s linear infinite`):** chấm sao nhỏ `(300, 94)` `r=4` màu nhấn + quầng `r=10` `opacity: 0.15`.
     - **12 huy hiệu tròn nổi (`<ul>` xoay cùng `q1` `240s`, đặt ở bán kính `41%` quanh tâm `(50%, 50%)`):** mang **12 cung Tử Vi** (`命 Mệnh`, `父 Phụ Mẫu`, `福 Phúc Đức`, `田 Điền Trạch`, `官 Quan Lộc`, `奴 Nô Bộc`, `遷 Thiên Di`, `疾 Tật Ách`, `財 Tài Bạch`, `子 Tử Tức`, `夫 Phu Thê`, `兄 Huynh Đệ`). Mỗi `<li> > <span>` (`76×76px` desktop, `56×56px` mobile) **xoay NGƯỢC `240s linear infinite reverse`** để chữ luôn đứng thẳng! Hover/focus vào `.tb-ban` → **`animation-play-state: paused`** cho vòng `q1` và đối xoay. Nút tròn hover/focus/active: `transform: scale(1.22)`, nền `var(--son)` (Tối: `var(--gold-hi)`), `box-shadow: 0 0 0 8px rgba(var(--accent-rgb), .15), 0 14px 30px -10px rgba(var(--accent-rgb), .75)`. **BỎ HẲN dải 12 nút chữ nhật thừa bên dưới vòng!** Chỉ giữ 1 dòng gợi ý nhỏ `"Rê chuột hoặc chạm vào vòng ngoài để xem từng cung"`.
     - **Tâm tròn nổi (`width: 38%`, `aspect-ratio: 1/1`):** `radial-gradient(circle at 50% 35%, var(--card), var(--bg-2))`, `border: 1px solid rgba(var(--gold-rgb), .6)`, `box-shadow: 0 0 0 10px rgba(var(--gold-rgb), .06), 0 0 60px -10px rgba(var(--gold-rgb), .45)`, chữ Hán chìm `150px` (`opacity: 0.08`). Hai lớp cross-fade (`opacity` + `scale(0.94 ↔ 1)`, `0.35s`): mặc định hiện lịch âm hôm nay (số ngày `4rem` `Tinos` màu son, tháng Can Chi, ngày Can Chi + giờ tốt); khi rê/focus/chạm 1 cung thì hiện tên cung + ý nghĩa ngắn + link mở thẳng cung đó trên lá số mẫu (hoặc `/lap-la-so`).
2. **Khối Danh mục công cụ Mức 3:** lưới `3 cột` (`border-radius: 16px`, `padding: 20px`), icon chữ Hán tròn `40px` nền nhạt son ở đầu thẻ, các lối tắt có ô vuông bo `24px` chữ Hán nền đồng nhạt — gom gọn **đúng 6 công cụ thật** (hoặc 3 nhóm lớn *Mệnh lý · Lịch & Ngày · Tra cứu & Hồ sơ* có link con thật 100%, 0 link rỗng).
3. **Khối Lịch hôm nay & 12 canh giờ:** khung lớn `border-radius: 24px`, `padding: 34px 34px 28px`, số ngày âm `5.5rem` `Tinos` son + lưới `3×2` thông số; **cung Mặt Trời SVG `viewBox="0 0 1000 120"`** đường cong `M10 115 Q 500 -60 990 115` nét đứt `4px 6px` + **quả cầu Mặt Trời phát sáng `26×26px`** (`radial-gradient` vàng + `box-shadow: 0 0 24px 8px rgba(240,180,80,.45)`) đặt đúng điểm Bézier theo giờ thực (trượt mượt `1.6s`); **1 hàng ngang `repeat(12, 1fr)`** (`6×2` mobile), `border-radius: 12px`, badge pill `Hoàng đạo` nổi trên cạnh trên `top: -9px`, giờ hiện tại **nâng `translateY(-6px)` tô nền nhấn + bóng `0 14px 26px -12px`**.
4. **Khối Lật thẻ 3D 12 con giáp (nối `xem-tuoi.ts` thật):** lưới `6×2` (`4×3` tablet, `3×4` mobile), `perspective: 1200px`, `aspect-ratio: 3/4`, `border-radius: 18px`; mặt trước sáng có đại tự Địa Chi `3.6rem`, tên con giáp, năm sinh tiêu biểu (thẻ năm hiện tại nổi viền son + badge `Năm 2026`); rê chuột / chạm / focus **lật `rotateY(180deg)` `0.8s`** sang mặt sau **sơn mài tối** (`linear-gradient(160deg, #2a1a0e, #0b0806)`, viền `#c9a45c`, chữ ngà) hiện tóm tắt thật (Thái Tuế / Tam Tai) + link `/xem-tuoi?chi=...`.
5. **Khối Minh họa lá số Tử Vi 4×4:** `1fr / 1.15fr`, gap `50px`; thẻ giải thích trái `border-radius: 16px`, `border-left: 3px solid var(--son)`; lưới 4×4 phải `gap: 6px`, cung gốc `scale(1.04)`, **tia Tam hợp tự vẽ nét (`stroke-dashoffset: 800 → 0`, `1.2s`)** mỗi khi đổi cung, tia Xung chiếu nét đứt `6px 6px` fade-in `0.6s` trễ `0.5s`.

### 3.4 Trang `/ho-so/[ma]/tu-vi` — THOÁT HẲN OURANIC (cuộn dọc rộng `1240px`)

- **Bắt buộc gỡ** `pa4/base.css`, `pa4/theme.css`, `pa4/o.css`, `pa4/trang.css` khỏi giao diện `alt-thien-ban` (tách thành stylesheet riêng sạch, **không** dùng `ThanhKetQua` 1 dòng kiểu Ouranic).
- Dùng **Header thư tịch chung** + dải tiêu đề lá số & thanh thao tác gọn (`Tử Vi | Bát Tự`, chọn năm xem, tầng hạn, `Chia sẻ`, `Tải ảnh PNG`, `In / PDF`, `Ẩn tên khi in`, `Lập lá số khác`).
- **Tầng 1 — Lá số 4×4 tràn rộng toàn khung (`max-width: 1240px`):**
  - `grid-template-columns: repeat(4, minmax(0, 1fr))`, `grid-auto-rows: minmax(310px, auto)` (điện thoại chuyển dạng gọn hoặc cuộn/chạm mở chi tiết sắc nét).
  - Trong mỗi ô cung: **chữ Hán Địa Chi chìm `86px` góc phải dưới (`opacity: 0.07`)**; hàng đầu Can Chi + tên cung `Tinos 1.1875rem` + số Đại hạn + **ấn vuông đỏ son `命` / viền son `身`**; chính tinh `Tinos 1.375rem` căn giữa tô theo **5 màu Ngũ hành** (`M/V` đậm rõ + glow nhẹ ở Tối, `H` dịu `0.75`), nhãn Tứ Hóa viền mảnh; cát tinh trái / sát tinh phải 2 cột `1fr 1fr` thoáng; chân ô có Tràng Sinh, Tuần/Triệt dạng thẻ viền đồng.
  - Ô giữa `2×2` (Thiên Bàn): **vòng tròn Địa Chi SVG chìm (`opacity: 0.24`, xoay chậm)** phía sau; tiêu đề **Vấn Thiên Các** có hai đường chỉ mờ 2 bên, tên lá số / năm Can Chi lớn `Tinos`, bảng thông tin 2 cột (Dương/Âm lịch, Mệnh Nạp âm, Cục, Âm dương thuận/nghịch lý, Mệnh chủ, Thân chủ, Tứ Trụ).
  - Đường nối **Tam hợp** (tự vẽ `stroke-dashoffset` `1.1s`) và **Xung chiếu** (nét đứt) nằm trên overlay SVG khi bấm cung; cung chọn có viền trong son + gạch đỉnh `3px`, cung chiếu có viền trong đồng.
- **Tầng 2 — Hộp xem nhanh cung đang chọn (`0.9fr / 1.5fr`, `border-top` & `border-bottom`):**
  - Trái: tên cung lớn `Tinos clamp(2.1rem, 4vw, 3.4rem)`, mô tả ý nghĩa cung, Can Chi, Đại hạn, Tuần/Triệt.
  - Phải: danh sách chính tinh + thẻ phụ tinh tốt/xấu (`border: 1px solid`) + 3 nút nhảy nhanh sang các cung Tam hợp / Xung chiếu + nút `"Đọc bài luận cung này ↓"`.
- **Tầng 3 — Dải Đại hạn & Vận năm:**
  - **12 Đại hạn trên 1 hàng ngang `repeat(12, 1fr)`** (mobile `4×3`/`3×4`), gạch đỉnh vàng đồng trượt `scaleX(0 → 1)` ở hạn hiện tại / đang chọn.
  - **3 thẻ tóm tắt vận** (`repeat(3, 1fr)`: Đại hạn, Tiểu hạn, Lưu niên) + **4 ô Tứ Hóa** (`repeat(4, 1fr)`: Lộc · Quyền · Khoa · Kỵ).
- **Tầng 4 — Bài luận nền 13 chương (WP7 thật) kiểu thư tịch / tạp chí:**
  - Khung rộng nền `--card`, `border-top: 2px solid var(--gold)`, `padding: 40px 44px`.
  - Thanh **mục lục nhảy nhanh 13 chương** (bấm chuyển chương hoặc cuộn mượt — giữ chế độ xem từng chương **hoặc** cuộn dọc đọc hết, thân bài tối đa `72ch`, `line-height: 1.75`).
  - **Bỏ hẳn biểu đồ lục giác & khung pill `[Phân tích lá số | Hỏi AI]` kiểu Ouranic.** Giữ nguyên `<details>` tải lười `Căn cứ sách (n)` và **giữ quy tắc `moHet` khi in PDF** (PDF Tử Vi ≤ 40 trang, nền trắng tinh). Phần *Hỏi AI* (chưa nối) thu gọn thành 1 khối/ngăn kéo riêng nhẹ nhàng.

### 3.5 Trang `/ho-so/[ma]/bat-tu` — Cuộn dọc rộng `1240px`

- Giữ trọn bộ tính Python R12.2 (`POST /api/bat-tu`), đường nối Hợp/Xung, lực Ngũ hành, thước vận và bảng căn cứ, **đổi bố cục sang cuộn dọc rộng thư tịch**:
  1. **4 Trụ lớn dàn ngang** (`repeat(4, 1fr)`, `gap: 18px`, `border-top: 2px solid var(--gold)`, trụ Ngày nổi quầng đồng + badge đỏ son `Nhật chủ`, chữ Hán chìm `4.25rem` `opacity: 0.12`, tàng can viền màu theo hành, hiệu ứng dựng trụ `clip-path` stagger `130ms`) kèm **khối đường nối Hợp/Xung** ngay dưới/trên rõ ràng.
  2. **Khối Nhật Chủ** (`auto 1fr`, gap `40px`): **ấn tròn đại tự Can ngày** (`150–210px`) có **vòng nét đứt xoay `60s`** + **quầng thở `5s`** bên trái, tóm tắt Nhật chủ / Cách cục / Dụng–Hỉ–Kỵ bên phải.
  3. **Khối Ngũ hành** (`420px / 1fr`): vòng ngũ hành với đường tương sinh **nét đứt chạy vòng `2.4s linear infinite`** + 5 thanh lực trượt `scaleX(0 → 1)` + thanh vượng/nhược.
  4. **Trục Đại vận ngang** (`repeat(8–9, 1fr)`) có **móc hình thoi xoay 45°** trên đường kẻ trục (hạn hiện tại tô quầng đồng + chấm sáng) + dải **10 Lưu niên ngang** + Lưu nguyệt.
  5. **Khung bài luận** bên dưới (tab chương `6+5` tinh gọn, 2 chế độ *Đọc bài / Xem căn cứ*, tương tác sáng chữ trên bàn tứ trụ).

### 3.6 Trang `/lap-la-so` & 3 công cụ Mức 3

- Giữ nguyên khung 3 bước đánh số chữ Hán `壹 貳 參` nhưng **xóa sạch viền xanh còn sót từ `base.css`**: ô chọn môn / giới tính / lịch dùng viền & nền gradient đồng–son; input văn bản dùng kiểu gạch chân đồng tinh tế (`border-bottom: 1px solid`) có góc chữ L (`::before`/`::after` `18×18px`) trên khung form; lưới 12 canh giờ `repeat(12, 1fr)` trên desktop (`6×2` tablet, `4×3` mobile); nút `Lập lá số` ánh lướt.
- Trong `/lich-van-nien`, thay `<input type="date">` (bị trình duyệt hiện `MM/DD/YYYY`) bằng **3 ô chọn `Ngày → Tháng → Năm`** đồng nhất tiếng Việt.

---

## 4. Quy tắc kiểm thử cho Vòng 2 (mở trói khỏi PA4)

- **Giữ cứng 100% (không được giảm chuẩn):**
  - `npx tsc --noEmit -p .`, `npx eslint .`, `npm run build`
  - `node scripts/lich/kiem_lich.mjs`
  - `node scripts/bat-tu/kiem_khop.mjs` (không đặt `BAT_TU_CA_MAU`)
  - `node scripts/tu-vi/kiem_khop_luan.mjs` (`50/50` vector từng byte, SHA-256 `15/15`)
  - `node scripts/kiem/kiem_hau_truong.mjs` (A1–A7, B1–B9, `ma`, `chep`)
  - `node scripts/kiem/kiem_cong_cu_muc3.mjs` (Chromium & WebKit)
  - `node scripts/kiem/kiem_tro_nang.mjs` (`0` lỗi, vùng chạm `≥ 44px`, `0` tràn ngang ở `390px`, phóng `200%`)
  - `node scripts/kiem/kiem_tuong_phan.mjs` (`≥ 4,5:1` chữ, `≥ 3:1` nét, cả 3 theme)
  - `node scripts/kiem/kiem_in.mjs` (PDF nền trắng, Tử Vi ≤ 40 trang, Bát Tự đủ chữ Hán, ẩn tên)
  - Quét `web/src/` **0** chuỗi `tuvivansu|wp-theme-tuvivansu|adsbygoogle|demo2\.html|MA_VAO_TRANG=`.
- **Cập nhật theo bố cục mới của `alt-thien-ban`:** `kiem_tuong_tac_tu_vi.mjs`, `kiem_tuong_tac_bat_tu.mjs`, `kiem_la_so_tu_vi.mjs`, `kiem_duong_noi.mjs` (không giữ ràng buộc DOM 2 cột PA4 hay `so_tu_vi.mjs`).
- **Chụp ảnh bằng chứng (`chup_alt.mjs`, thêm bản `fullPage` cho `/` và `/tu-vi` ở `1440` Sáng & Tối):** chạy trên cổng **`3101`**, mở soi trực tiếp ảnh chụp để kiểm chứng thị giác trước khi chốt báo cáo `docs/thiet_ke/ALT_THIEN_BAN_BAO_CAO.md` (cập nhật mục Vòng 2).
