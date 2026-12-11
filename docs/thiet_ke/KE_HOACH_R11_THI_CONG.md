# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R11
## Hợp nhất Tinh hoa R9 + R10, Đại tu Hero Thiên Bàn 4 Lớp Full-Viewport & Nhịp Đối Trọng Sáng–Trầm

> **Vai trò thực thi:** **Codex / ChatGPT** thi công toàn bộ gói này trên nhánh `redesign-lam-ngoc`.
> **Vai trò kiểm định cuối:** **Antigravity** kiểm độc lập mã nguồn, ảnh chụp và toàn bộ cổng kiểm trước khi hợp nhất về `main`.
> **Căn cứ đầu vào:** Đã chốt trực tiếp bởi Vương Nguyễn (`08/12/2026 19:00 +07:00`) — **không dùng `shadcn/ui`**, **không dùng chữ Hán thủy ấn cỡ lớn sau tiêu đề**, giữ nguyên hệ màu Lam Ngọc Yên Vũ (Sáng) & Huyền Dạ Tinh Hà (Tối v2), tổng hợp từ [nghien_cuu_r9_antigravity.md](nghien_cuu_r9_antigravity.md) và [nghien_cuu_r10_codex.md](nghien_cuu_r10_codex.md).

---

## 1. Hạng mục 11A · Đại tu Hero Section 1 (Full-Viewport & Thiên Bàn 4 Lớp Lam Ngọc)

**Tệp sửa:** `web/src/components/trang-chu/ThienVienDiaPhuongSvg.tsx` (giữ tên export để không vỡ import, nâng cấp lõi từ `d11041e:web/src/components/trang-chu/ThienBanSvg.tsx`), `web/src/components/trang-chu/TrangChu.tsx`, `web/src/styles/alt-trang-chu.css`.

### 1.1 Khóa khung màn đầu 100% Viewport (Cấm lòi Section 2)
- Trên màn hình desktop (`>= 1024px`), `.alt-home .alt-hero` bắt buộc dùng:
  - `min-height: calc(100svh - 74px);` (trừ đúng chiều cao thanh đầu `74px`), `display: flex; flex-direction: column; justify-content: space-between;`.
  - Cụm chữ mở đầu (`.home-hero-lead`) gọn tinh tế ở phía trên, **Bàn xoay Thiên Bàn** làm tâm điểm uy nghi chính giữa, cặp nút CTA nằm ngay dưới bàn xoay, và dải **Hoàng Đạo 24 Tiết Khí** (`.ecliptic-bar`) neo sát đáy `.alt-hero`.
  - **Tiêu chí đo bắt buộc:** Ở cả `1440×900`, `1600×900` và `1920×1080` (scroll `y = 0`), đáy của `.alt-hero` nằm đúng mép dưới viewport (`rect.bottom >= window.innerHeight - 2`), **tuyệt đối không để tiêu đề Section 2 (`Song quyển trụ cột`) lòi lên màn hình đầu tiên**.
  - Ở màn hình ngắn (`max-height: 760px`) hoặc điện thoại (`< 1024px`): thả lỏng `min-height: auto` để nội dung không bị nén chật hay cắt chữ.

### 1.2 Khôi phục & Nâng cấp Bàn Xoay Thiên Bàn 4 Lớp (Phối màu Vàng Kim – Sứ Trắng – Ấn Chu Sa trên nền Sơn Thủy Lam Ngọc)
Tham khảo hình học chuẩn từ commit `d11041e:web/src/components/trang-chu/ThienBanSvg.tsx` và nâng cấp theo nguyên tắc **Vàng kim khắc mảnh làm tâm điểm sang trọng** (tránh tô quá nhiều xanh lam khiến vòng xoay bị chìm vào nền sơn thủy):
1. **Kích thước hoành tráng hơn:** `width: clamp(410px, 49svh, 510px)` trên desktop (`>= 1024px`), `min(380px, 90vw)` trên tablet/mobile (tăng rõ rệt so với `382px` cũ).
2. **Phối màu Hoàng Kim tinh xảo (không pha mảng vàng đục, chỉ khắc nét kim sắc sảo):**
   - **Lớp `tb-q3` (xoay thuận `110s`):** 2 vòng ngoài (`r=296` chỉ vàng kim `#C08E40` Sáng / `#D8B46A` Tối + `r=270` nét mảnh) + **96 vạch chia độ** (`24` vạch tiết khí chính sắc vàng đồng đậm `#9E7224` / `#EAD096` + `72` vạch phụ ánh kim mảnh).
   - **Lớp `tb-q2` (xoay ngược `150s`):** Vòng chấm kim `r=156` + vòng `r=201` + **12 chữ Triện Địa Chi (`ChuTrienDiaChi`)** khắc màu vàng đồng sắc nét tại `r=178.5`.
   - **Lớp `tb-q1` (xoay thuận `240s`, ẩn `<= 640px`):** Vòng trong `r=122` + **10 chữ Triện Thiên Can (`ChuTrienThienCan`)** ánh kim nhạt tại `r=138`.
   - **Lớp `tb-q4` (xoay thuận `20s`):** Điểm sao chu du **Chu Sa `#A62B20`** có quầng sáng mảnh (ở Tối là **Ánh Sao Kim `#EAD096`** lõi sáng) chạy trên quỹ đạo `r=156`.
   - **Vành nền chiều sâu cho bàn xoay:** Mặt sứ trắng ngọc bán trong (`rgba(247, 251, 253, .72)` ở Sáng; đá đêm `rgba(14, 24, 36, .76)` ở Tối) đóng khung bằng **vành chỉ vàng kim kép** — nhờ đó toàn bộ Thiên Bàn sáng rực như một **Hồn Thiên Nghi dát vàng trên nền sơn thủy Lam Ngọc**, tạo điểm nhấn sang trọng mà không bị ngập xanh lam.
3. **Tác dụng thực tế & tương tác của vòng xoay (12 huy hiệu + Tia Tam Hợp / Xung Chiếu `.tb-tia`):**
   - **Chức năng 1 — Nhật lịch & Đồng hồ Canh giờ sống:** Mặc định tâm `#tb-tam` hiện **Nhật Ấn Hôm Nay** (Tiết khí, Can Chi ngày/tháng/năm, Âm lịch, 6 Giờ Hoàng đạo, dấu triện `問天閣`). Trên vành 12 Địa Chi, đánh dấu rõ **cung Canh giờ hiện tại** (vòng hào quang vàng kim nhẹ) và **cung năm hiện hành (`Ngọ`)** (dấu chấm Chu Sa nhỏ) để nhìn một cái là nắm ngay nhịp thời gian hôm nay.
   - **Chức năng 2 — La bàn trực quan Tam Hợp / Xung Chiếu & Tra vận 12 Con giáp:** Giữ đúng hợp đồng DOM `.tb-cc > li > button.tb-nut` (`aria-pressed`, `aria-controls="tb-tam"`). Khi rê chuột, `focus` hoặc bấm chọn bất kỳ cung nào trong 12 con giáp:
     - **Tự động tạm dừng toàn bộ vòng xoay** (`animation-play-state: paused`) để người dùng đọc và bấm chắc tay, không bị trôi nút.
     - **Vẽ tức thì lớp tia hình học `.tb-tia` bằng nét Vàng Kim & Chu Sa:** Tam giác **Tam Hợp** (nét vàng kim `#B6832F` / `#EAD096` với miền phủ mờ 6%), đường **Xung Chiếu** (nét đứt Chu Sa mảnh), và **Kim chỉ vàng kim** từ tâm ra cung đang chọn — giúp người không rành huyền học nhìn là hiểu ngay cặp tuổi hợp/xung.
     - Tâm `#tb-tam` chuyển mượt sang **Linh thú + Tuổi · Khung giờ đại diện · Hành · Tam hợp / Xung chiếu + Nạp âm & tóm tắt vận năm (`xemTuoiNhanh`) + lối tắt `Xem vận tuổi … →` (`/xem-tuoi?nam=...`)**.
   - **Chức năng 3 — Nút điều khiển tiện dụng:** Bấm lại cung đang ghim hoặc nhấn `Escape` để trở về Nhật Ấn Hôm Nay và tiếp tục xoay; bổ sung 1 nút nhỏ gọn (`Dừng xoay` / `Xoay tiếp`, `aria-pressed`) đặt tinh tế ở mép dưới bàn xoay (và tự dừng khi `prefers-reduced-motion: reduce`).

---

## 2. Hạng mục 11B · Hệ Nền Sơn Thủy 4 Lớp, Họa Tiết 2 Biên (R9), Nhịp Sáng–Trầm & Thẻ Sứ Trong Mờ

**Tệp sửa:** `web/src/styles/alt-theme.css`, `web/src/styles/alt.css`, `web/src/styles/alt-trang-chu.css`, `web/src/components/khung/ThanhDau.tsx` (hoặc thêm component nền trang trí nhẹ `NenThuCac.tsx` nhúng 1 lần trong khung chung, `aria-hidden="true"`).

1. **Lớp 1 — Khí quyển Sương Lam + Thủy ấn Tường Vân & Lưới Tinh Đồ toàn nền (`.alt-page`):**
   - Thay `background-color: var(--bg)` phẳng bằng nền chuyển sắc khí quyển nhẹ (sáng thoáng ở trục giữa đọc chữ, sâu nhẹ về hai mép trái/phải về `#CCDFEB` Sáng / `#08111B` Tối).
   - Phủ lớp thủy ấn SVG lặp liền mạch `220×220px` (vân mây Tường Vân + vòng đứt tinh đồ + chấm sao kim nhỏ; độ đục `4,5–6%` màu `#164F67` ở Sáng và `#D8B46A` ở Tối; nhúng `data:image/svg+xml` ngay trong CSS để hoạt động 100% khi ngoại tuyến).
2. **Lớp 2 — Họa tiết 2 khoảng biên trái/phải cho màn rộng `>= 1280px` (từ R9):**
   - Hai đường chỉ dọc quyển sớ mờ sát biên (`left: 28px`, `right: 28px`).
   - **Biên trái:** Bán cung vòng tròn **Tinh Bàn 24 vạch Hoàng Đạo** + dải mây Tường Vân + đoạn Hồi văn mảnh.
   - **Biên phải:** Chòm **Bắc Đẩu 7 sao** nối nét đứt + bán cung tinh đồ phía dưới + mây sơn thủy.
   - Hiển thị tinh tế ở **cả chế độ Sáng (`opacity: 0.11–0.13`, `#164F67`) lẫn chế độ Tối (`opacity: 0.10–0.12`, `#D8B46A`)**, `pointer-events: none`, **tự động ẩn hoàn toàn ở `< 1280px` và trong `@media print`**.
3. **Lớp 3 — Nối khí chất Sơn Thủy đầu mọi trang con & Khép vòng Sơn Thủy ở Chân trang:**
   - Đầu các trang con (`.alt-sub-hero`, `.alt-hb-hero`, `.alt-util-hero`): lồng nhẹ tranh `nen-lam-ngoc-sang.webp` / `nen-lam-ngoc-toi.webp` (tái sử dụng ảnh đã cache, không tăng dung lượng) dưới lớp sương phai mềm ở đáy, bảo đảm tương phản chữ tiêu đề & dòng dẫn `> 10:1`.
   - **Chân trang `.alt-ft`:** Khép vòng sơn thủy bằng **dải Mực Lam Khổng Tước trầm (`linear-gradient(180deg, #102F42 0%, #0B2130 100%)` ở Sáng; `#081018` ở Tối)** kèm bóng núi mờ siêu nhẹ phía sau và chữ trắng ngọc `#EAF3F7` / liên kết ánh kim `#EAD096` (tương phản `>= 7:1`), chấm dứt hẳn cảm giác "đầu sơn thủy – đuôi xanh nhạt cụt lủn".
4. **Nhịp đối trọng Sáng–Trầm ở Chế độ Sáng (Mục 1 người dùng chọn):**
   - Trên Trang chủ Chế độ Sáng, dải **Nhật lịch & 12 Canh giờ hôm nay** (Khối 3) đặt trên **dải nền Lam Khổng Tước trầm (`linear-gradient(180deg, #0E2B3D 0%, #143A50 55%, #0D2637 100%)` có chấm sao kim mờ rất nhẹ, tiêu đề mục màu trắng ngọc `#F2F8FB` và nhấn nghiêng `#EAD096`)**, còn thẻ `.alt-lich-card` bên trong nổi lên như **tấm sứ băng ngọc sáng (`#F7FBFD`)** với bóng đổ sâu sang trọng!
   - Nhờ nhịp **Sáng (Hero) → Sáng dịu (Song Quyển) → Trầm Mực (Nhật lịch) → Sáng (12 Linh thú) → Trầm Sơn Thủy (Chân trang)**, toàn bộ Chế độ Sáng có chiều sâu và điểm nhấn hoàn toàn khác biệt.
5. **Chất liệu Thẻ Sứ Trong Mờ nhẹ (Mục 2 người dùng chọn):**
   - Các thẻ nội dung chính (`.khung-kep`, `.book-card`, `.alt-so-panel`, `.tv-sheet`, `.tv-sidebar`, `.bt-phieu`) dùng bề mặt sứ bán trong nhẹ trên màn hình hỗ trợ (`background-color: rgba(247, 251, 253, .92); backdrop-filter: blur(8px);` ở Sáng; `rgba(19, 30, 42, .92)` ở Tối), kết hợp **bóng đổ 2 tầng** (contact + ambient) và **viền sáng mép trên** (`inset 0 1px 0 rgba(255,255,255,.92)` Sáng / `rgba(255,255,255,.075)` Tối).
   - Giữ đủ 3 cao độ bề mặt theo R10: Nền khí quyển (`--bg`) → Thẻ chính (`--card`) → Mặt nâng ô nhập/bộ lọc (`#FFFFFF` Sáng / `#1A2938` Tối).

---

## 3. Hạng mục 11C · Dọn Sạch 35 Vết Vàng Nhờ, Kỷ Luật Nút/Form, `/xem-tuoi` & Điện Thoại `390px`

**Tệp sửa:** `web/src/styles/alt.css`, `web/src/styles/alt-base.css`, `web/src/styles/alt-tu-vi.css`, `web/src/styles/bat-tu.css`.

1. **Dọn sạch toàn bộ `35` vị trí pha nền vàng nhờ (`--gold-s` `#F2E7CF`, `color-mix(gold)`, `rgba(var(--gold-rgb), ...)` trên bề mặt):**
   - `alt.css`: `.alt-so-panel` (L856), `.alt-viec-han` (L872), `.alt-viec-pills button[aria-pressed="true"]` (L876), `.bt-phieu` (L1173), `.alt-cal-cell.is-today` (L817), `.alt-hb-hs-av.is-gold` (L618), biểu tượng vàng (L707), thẻ lá mẫu (L433/488/493/541), gradient đầu trang (L333/718).
   - `alt-tu-vi.css`: L238, L324, L340, L365 (`.vc .cards button.now`), L421.
   - `bat-tu.css`: L372 (`.bt-v.now`), L550 (`.bt-dk-nam`).
   - `alt-base.css`: L282 (`.ai-copy-btn:hover`).
   - **Quy tắc thay thế:** Chuyển sang mặt gốm trắng/băng ngọc (`#FFFFFF` / `var(--card)` / `#1A2938`), trạng thái đang chọn dùng **nền Lam Ngọc `#D7EAF2` (Sáng) / `#213849` (Tối), viền `var(--jade)` / `var(--gold-hi)`, vạch nhấn đỉnh/trái `2–3px`**. Màu kim `#C08E40` chỉ giữ ở đường chỉ viền `1–2px`, ke góc `.bt-ke`, chấm Hoàng đạo và khung cảnh báo múi giờ lịch sử.
2. **Chỉnh `/xem-tuoi` (từ R10):**
   - Đổi tiêu đề `Canh Ngọ` và biểu tượng linh thú trong thẻ `01 · Lục thập hoa giáp` (và thẻ tóm tắt góc trên phải) từ màu đỏ Chu Sa sang **màu mực / Lam Ngọc (`var(--indigo)` / `var(--ink)`)** để không gây nhầm là báo lỗi; giữ sắc Chu Sa thuần cho các nhãn kiêng kỵ (`Cẩn thận trọng`, `Nên giữ gìn`, `Kiêng dân gian`, `Nên tránh`).
3. **Kỷ luật Nút, Focus & Điện thoại `390px` (từ R10):**
   - Thống nhất độ bo `6px` cho ô nhập, select và nút phụ trong phiếu lọc/biểu mẫu; giữ `4px` cho nút hành động chính (thẻ lệnh).
   - Bảo đảm `min-height: 44px` cho mọi nút bấm, `font-size >= 16px` cho ô nhập trên điện thoại, vòng focus `2px solid var(--focus)` lệch `2px`.
   - Ở `390px`, 6 nút việc `/chon-ngay-tot` chia lưới 2 cột (cao `50px`), dưới `360px` về 1 cột; ẩn hoàn toàn họa tiết biên.
   - Chế độ Tối: tăng độ sáng `--ink3` (hoặc nhãn `Tiểu hạn`, mốc tuổi, Can Chi góc cung) lên tối thiểu `#9FB0C0` để đọc rõ trên màn độ sáng thấp.

---

## 4. Hạng mục 11D · Khóa Chặt Mục Lục Đọc Liền (`/tu-vi` & `/bat-tu`) & Thứ Tự CSS HTML Ngoại Tuyến

**Tệp sửa:** `web/src/styles/alt-tu-vi.css`, `web/src/styles/bat-tu.css`, `web/scripts/xuat_standalone_alt.mjs`.

1. **Khóa cứng 1 cột dọc cho chế độ Đọc liền trên CẢ hai môn:**
   - Trong `alt-tu-vi.css` (`@media (min-width: 1060px)`): nâng selector lên `.tv-sach-grid.co-lien .tabs.tabs-2h.tabs-tv` với `display: flex; flex-direction: column; grid-template-columns: none; border-bottom: 0; overflow-x: hidden; padding: 12px; gap: 4px;` và `.tv-sach-grid.co-lien .tabs.tabs-2h.tabs-tv button` với `grid-column: auto; width: 100%; min-height: 44px; border-bottom: 0; border-left: 3px solid transparent; border-radius: 6px; text-align: left;`. Trạng thái đang chọn dùng nền `#D7EAF2` / `#213849`, vạch trái `var(--indigo)` / `var(--gold-hi)`, tuyệt đối không có gạch chân đỏ cong.
   - Áp dụng **chính xác cùng quy tắc khóa 1 cột dọc** cho `.bt-sach-grid.co-lien .tabs.tabs-2h.tabs-bt` trong `bat-tu.css` (L400–406) và nâng độ rộng cột mục lục từ `196px` lên `228–240px` cho thoáng chữ.
2. **Sửa thứ tự gom CSS trong `web/scripts/xuat_standalone_alt.mjs`:**
   - Thay `fs.readdirSync(d).sort()` (xếp theo tên băm chữ cái gây đảo thứ tự cascade!) bằng việc đọc đúng danh sách `href` các thẻ `<link rel="stylesheet">` từ DOM thật của trang Next.js đang chạy trên Playwright, rồi nạp theo đúng thứ tự đó (bổ sung các chunk CSS bổ trợ của trang `/tu-vi`, `/bat-tu` nếu có theo đúng thứ tự xuất hiện).
   - **Kiểm chứng bắt buộc:** Mục lục Đọc liền trên **cả Next.js lẫn `alt_thien_ban_standalone.html`** phải xếp 1 cột dọc sạch (`0` thanh cuộn ngang, nút rộng `>= 200px`) tại tất cả các mốc `1059, 1060, 1119, 1120, 1440, 1680, 1920px`.

---

## 5. Hạng mục 11E · Cổng Kiểm Bắt Buộc & Bằng Chứng Nghiệm Thu R11

Trước khi chuyển `R11` sang `CHỜ RÀ SOÁT` trong [KE_HOACH_REDESIGN_LAM_NGOC.md](KE_HOACH_REDESIGN_LAM_NGOC.md), Codex bắt buộc chạy đủ và ghi số đo thực:

1. **Giữ nguyên mọi bất biến:** Không sửa `engine/`, `goi_bat_tu/`, không ghi khóa API, không lọt dữ liệu người thật, không gọi Google Fonts, giữ đủ mã `#RRGGBB` cho `kiem_tuong_phan.mjs`.
2. **Chạy đủ 12 cổng kiểm (trên cổng `3100`, cả Chromium & WebKit):**
   - `lint_chu.py` (`chan=0`), `tsc --noEmit` (`0`), `eslint .` (`0`), `npm.cmd run build`, `kiem_tuong_phan.mjs` (`100%` đạt + kiểm động màu mới trên nền dải trầm & nút chọn), `tu-vi/kiem_khop_luan.mjs` (`50/50`), `bat-tu/kiem_khop_luan.mjs` (`50/50`), `kiem_tuong_tac_tu_vi.mjs` (Chromium + WebKit), `kiem_tuong_tac_bat_tu.mjs` (Chromium + WebKit), `kiem_tien_ich.mjs`, `kiem_hau_truong.mjs`, `kiem_in.mjs` (PDF nền trắng, Tử Vi `< 40` trang, không in họa tiết biên), và xuất + kiểm ngoại tuyến `alt_thien_ban_standalone.html` (`kiem_standalone_alt.mjs`).
3. **Bộ ảnh kiểm mắt bắt buộc gửi Antigravity & Vương Nguyễn:**
   - **Hero màn đầu `1440×900` và `1920×1080` (Sáng & Tối):** Chứng minh 100% full-viewport, không lòi Section 2, Thiên Bàn 4 lớp uy nghi + tia Tam Hợp/Xung Chiếu khi chọn 1 cung.
   - **Trang chủ phần dưới `1680px` / `1920px` (Sáng & Tối):** Chứng minh họa tiết 2 biên trái/phải + nhịp đối trọng Sáng–Trầm (Nhật lịch trầm + Chân trang sơn thủy trầm) + thẻ sứ trong mờ.
   - **`/chon-ngay-tot` & `/xem-tuoi` (`1680px` Sáng/Tối + `390px` mobile):** Chứng minh sạch 100% nền vàng nhờ, hết đỏ thừa ở `Canh Ngọ`, đầu trang sơn thủy.
   - **`/tu-vi` & `/bat-tu` chế độ Đọc liền (`1440px` & `1920px` trên CẢ Next.js và `alt_thien_ban_standalone.html`):** Chứng minh mục lục 1 cột dọc sạch, `0` thanh cuộn ngang, `0` đè chữ.
4. **Cập nhật tài liệu:** `PLAN.md`, `docs/BAN_GIAO.md`, `03_QUY_TAC_THIET_KE_WEB.md`, `07_BAN_GIAO_MA_WEB.md`, và ghi nhật ký R11 vào Mục 7 của [KE_HOACH_REDESIGN_LAM_NGOC.md](KE_HOACH_REDESIGN_LAM_NGOC.md) (chưa tự hợp nhất vào `main` — chờ Antigravity nghiệm thu cuối & Vương Nguyễn duyệt mắt).
