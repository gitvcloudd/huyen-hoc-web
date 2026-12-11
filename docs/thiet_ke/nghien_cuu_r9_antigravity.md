# NGHIÊN CỨU ĐỘC LẬP GÓI R9 (ANTIGRAVITY)
## Cách Đổ Màu, Chiều Sâu Bề Mặt, Xử Lý Khoảng Trống Hai Biên & Chuẩn Hóa Tiểu Tiết Toàn Trang — Vấn Thiên Các

> **Phạm vi:** Nghiên cứu độc lập theo khung 6 trụ cột của `KE_HOACH_REDESIGN_LAM_NGOC.md`. **Tuyệt đối chưa sửa mã sản phẩm `web/src/`**.
> **Người thực hiện:** Antigravity (`d6299ace-7dd8-47ef-b296-187e5fe61092`) · **Ngày:** `08/12/2026 (+07:00)`.
> **Bộ ảnh dựng đối chứng (`1640px`, 1,5× Retina, phông thật `@fontsource/tinos`, `@fontsource/be-vietnam-pro`, `VTC Han`):** `docs/thiet_ke/anh_mau_lam_ngoc/r9_antigravity/` (`01` → `06`).

---

## Tóm tắt Điều hành (Executive Summary)

Hệ bảng màu **Lam Ngọc Yên Vũ (Sáng)** và **Huyền Dạ Tinh Hà (Tối v2)** có sắc độ đẹp và được người dùng ưng ý. Lý do bản dựng `R8` chưa thuyết phục khi nhìn trực tiếp **không nằm ở bảng màu gốc**, mà nằm ở **3 sai lệch trong cách đổ màu và tổ chức không gian bề mặt**:

1. **Pha loãng vàng Kim tuyến thành lớp nền "vàng nhờ nhờ" trên bề mặt Lam Ngọc (`35` vị trí trong `5` tệp CSS):** Khi trộn `rgba(var(--gold-rgb), .08–.14)` hoặc nền kem cũ `var(--gold-s: #F2E7CF)` lên nền lam lạnh `#F5FAFC`, sắc vàng bị khử bão hòa thành màu xỉn đục — lộ rõ nhất ở hộp lọc `/chon-ngay-tot`, `/xem-tuoi`, khung nhập `.bt-phieu`, ô ngày hôm nay trên `/lich-van-nien` và các trạng thái hover/active.
2. **Đổ nền xanh trơn một mặt phẳng duy nhất (`.alt-page { background-color: var(--bg) }`) sau Hero mục 1:** Không có nhịp sáng–tối giữa các dải mục, không có chất liệu thủy ấn bề mặt, không có nối khí chất sơn thủy cho đầu trang con, và **hai khoảng biên trái/phải ngoài khung `1240px` trên màn rộng `1440–1920px` trống trơn hoàn toàn**. Ở chế độ Tối, độ chênh quang thông giữa `--bg` (`#0D141C`) và `--card` (`#131D28`) quá thấp (~4%) và thiếu viền sáng mép trên nên thẻ bị chìm vào nền.
3. **Sót lỗi đặc hiệu CSS nghiêm trọng ở chế độ "Đọc liền" của cả `/tu-vi` lẫn `/bat-tu`:** Quy tắc lưới ngang 42 cột (`.tabs.tabs-2h.tabs-tv`, độ ưu tiên `(0,4,1)`) và 30 cột (`.tabs.tabs-2h.tabs-bt`) trong `alt-base.css` đè lên thanh mục lục dọc `.co-lien` trong `alt-tu-vi.css` (`L440–448`) và `bat-tu.css` (`L400–406`), khiến mục lục bị ép ngang trong hộp `196px`, sinh thanh cuộn ngang và đè chữ (`nghiệpộc`).

**Phương án đề xuất R9 ("Thư Các Sơn Thủy 4 Lớp & Ngữ Pháp Sứ–Mực–Kim–Son")** giữ nguyên 100% bảng màu người dùng đã chọn, tái cấu trúc hoàn toàn cách đổ màu theo tỷ lệ **60–30–10**, đưa hệ **thủy ấn Tường Vân + họa tiết bán cung Tinh Bàn / Bắc Đẩu ẩn ở 2 biên màn rộng**, nối dải sơn thủy phai sương lên đầu mọi trang con và dọn sạch 100% lớp phủ vàng nhờ + lỗi vỡ mục lục Đọc liền.

---

## Trụ cột 1 · Kiểm toán Toàn diện Hiện trạng "Cách Đổ Màu & Tiểu Tiết" (7 Nhóm Màn Hình)

| Nhóm màn hình | Điểm đã tốt | Vấn đề cách đổ màu / chiều sâu / bố cục phát hiện từ mã & ảnh thật | Mức độ |
|---|---|---|---|
| **1. Trang chủ** (`/`) | Khối 1 (Hero sơn thủy + Thiên Viên Địa Phương) có khí chất và độ sâu xuất sắc. | Ngay dưới Hero (Khối 2–4), toàn bộ rơi về một mảng phẳng `#E4EFF4` duy nhất, thiếu nhịp phân tầng giữa Song Quyển → Nhật lịch → 12 Linh thú; 2 khoảng biên trái/phải trống trơn. | **Cao** |
| **2. Tử Vi** (`/tu-vi`) | Bàn 12 cung sạch, 13 tab chế độ Từng cung gọn. | **(a)** Chế độ **Đọc liền** vỡ nặng do `alt-base.css` L304–306 thắng `alt-tu-vi.css` L441 → ép 42 cột vào hộp `196px`, chữ đè nhau và gạch chân đỏ cong. **(b)** Đầu trang `/tu-vi` phẳng, thiếu nối khí chất sơn thủy. **(c)** `alt-tu-vi.css` L238/324/340/365/421 còn dùng nền `var(--gold-s)` `#F2E7CF` (vàng be cũ). **(d)** Nhãn `Tiểu hạn` & Can Chi góc cung ở chế độ Tối hơi trầm. | **Rất cao** |
| **3. Bát Tự** (`/bat-tu`) | 4 thẻ sớ băng ngọc + sắc Hải Lam cho Thủy tách bạch rõ. | **(a)** Chế độ **Đọc liền** (`.bt-sach-grid.co-lien .tabs-bt`, `bat-tu.css` L400–406) bị **cùng lỗi đặc hiệu CSS** như `/tu-vi` (đụng `alt-base.css` L307–309). **(b)** `bat-tu.css` L372 (`.bt-v.now`) và L550 (`.bt-dk-nam`) vẫn dùng nền `#F2E7CF`; khung nhập `.bt-phieu` (`alt.css` L1173) còn pha `color-mix(gold 9%)`. | **Rất cao** |
| **4. Lịch vạn niên** (`/lich-van-nien`) | Lưới lịch tháng & đổi ngày rõ ràng. | Ô hôm nay `.alt-cal-cell.is-today` (`alt.css` L817) dùng `var(--gold-s)` vàng be cũ; đầu trang & nền xung quanh phẳng xanh trơn. | **Trung bình** |
| **5. Chọn ngày tốt & Xem tuổi** (`/chon-ngay-tot`, `/xem-tuoi`) | Cấu trúc lọc 6 việc & bộ thẻ kết quả mạch lạc. | `.alt-so-panel` (`alt.css` L856), huy hiệu `.alt-viec-han` (`L872`), nút chọn `.alt-viec-pills button[aria-pressed="true"]` (`L876`) pha nền vàng nhờ (`rgba(gold,.08–.14)` + `#F2E7CF`) lạc hẳn khỏi hệ Lam Ngọc; hộp lọc trông như thẻ giấy ngà cũ đặt lơ lửng trên nền xanh trơn. | **Cao** |
| **6. Hồ sơ & Phương pháp** (`/ho-so`, `/phuong-phap`) | Bố cục thông tin đầy đủ. | Thiếu chiều sâu nền, thẻ `alt-hb-hs-av.is-gold` (`alt.css` L618) và biểu tượng vàng (`L707`) còn dùng `#F2E7CF`; thiếu điểm nhấn phân mục cổ thư. | **Trung bình** |
| **7. `/vao`, `404`, `error`, Ngăn công cụ nổi, Chân trang** | Cơ chế hoạt động ổn định, giữ `#` qua đăng nhập. | Nền trang `/vao`, `404`, `error` là một mảng màu phẳng, thiếu thủy ấn nhẹ; `.ai-copy-btn:hover` (`alt-base.css` L282) vẫn chớp nền vàng be `#F2E7CF`. | **Thấp–TB** |

---

## Trụ cột 2 · Tham chiếu Thẩm mỹ Khách quan (External Benchmarking)

Đối chiếu 5 chuẩn mực thiết kế thực tế (tuyệt đối không rập khuôn `tuvivansu`):

1. **Cổng triển lãm số Cố Cung (Palace Museum / `dpm.org.cn`) & Bảo tàng Cố Cung Đài Bắc (NPM):**
   - Áp dụng triết lý **Lưu Bạch (留白)** kết hợp **họa tiết thủy ấn siêu mảnh (`4–6%`)** thay vì để màn hình phẳng lì. Khoảng trống hai biên được neo bằng đường chỉ quyển trục và họa tiết mây/tinh đồ mờ, giúp người xem có cảm giác đang mở một cuộn sách tranh dài (*handscroll*) thay vì cuộn một trang web phẳng.
2. **Tranh Thủy mặc Thanh Lục / Lam Ngọc đương đại (*Tân Trung Thức*):**
   - Khoáng sắc lam/ngọc là nền khí quyển (60%); sắc giấy trắng băng / đá đêm là mặt chữ tĩnh (30%); **Kim tuyến (`#C08E40`) chỉ kẻ nét mảnh như dát vàng trên gốm men lam**, tuyệt đối không tô mảng lớn; **Chu Sa (`#A62B20`) chỉ chấm điểm nhỏ như triện ấn** (~2–5% diện tích).
3. **Sách cổ bản khắc gỗ (*Mộc bản thư tịch*):**
   - Phân tầng bằng **đường viền đôi mảnh + ke góc (L-brackets) + khoảng thở rộng quanh tiêu đề**, không lạm dụng hộp tròn bo lớn (`border-radius: 24px`) hay bóng mờ kiểu thẻ ứng dụng thương mại.
4. **Hệ thống Độ nổi Biên tập (Editorial Web Elevation — Light vs. Dark):**
   - **Chế độ Sáng:** Nổi khối nhờ phân tầng bề mặt sáng dần về phía người đọc (`Nền sương #DFECF2` → `Dải trầm #D3E4EE` → `Thẻ sứ băng #F7FBFD`) kết hợp bóng đổ 2 tầng (bóng tiếp xúc rất mảnh + bóng khuếch tán mềm) và viền sáng mép trên `inset 0 1px 0 rgba(255,255,255,.92)`.
   - **Chế độ Tối:** Bóng đổ gần như vô hình trên nền đêm; độ nổi phải thể hiện bằng **thang độ sáng bề mặt (Luminance Elevation)** (`#0B121A` → `#0F1823` → `#131E2A` → `#182635`) kết hợp **viền sáng nội vi `1px` độ đục `7–8%`** (`inset 0 1px 0 rgba(255,255,255,.075)`).
5. **Nguyên tắc Tránh Ô nhiễm Sắc độ (Hue Pollution Control):**
   - Pha một màu ấm độ bão hòa cao (vàng `#C08E40`) ở độ đục thấp (`8–14%`) lên nền lạnh (`#F5FAFC`) là nguyên nhân toán học tạo ra sắc xám–vàng đục ("vàng nhờ nhờ"). Trên bề mặt lạnh Lam Ngọc, mọi lớp nền chọn/hover phải đi cùng họ **Lam–Ngọc** (`#DCECF3` / `#E1F0F6`) ở Sáng hoặc **Đêm Lam Sáng** (`#1B2C3D`) ở Tối; màu vàng kim chỉ giữ ở trạng thái **nét đặc 100% độ trong (`1px`–`2px`)**.

---

## Trụ cột 3 · Kiến trúc Chiều sâu 4 Lớp & Xử lý Hai Khoảng Biên Màn Rộng

Thay vì một nền màu trơn phẳng, toàn bộ `.alt-page` (từ Section 2 Trang chủ trở đi và mọi trang con) vận hành theo **4 lớp kiến trúc nhất quán**:

1. **Lớp 1 — Khí quyển Sương Lam + Thủy ấn Tường Vân & Lưới Tinh Đồ (`z-index: 0`):**
   - Nền chuyển sắc đa cực nhẹ (sương sáng nhẹ ở trục giữa đọc chữ, lam trầm rất êm ở hai mép trên/dưới).
   - Phủ lớp SVG lặp liền mạch `220×220px` (vân mây Tường Vân + vòng đứt tinh đồ + chấm sao kim nhỏ, độ đục `4,5–6,5%`, tổng kích thước `< 1 KB` nhúng thẳng CSS, sắc nét trên Retina, hoạt động 100% khi ngoại tuyến).
2. **Lớp 2 — Họa tiết Hai Khoảng Biên Trái/Phải cho Màn rộng `>= 1280px` (`z-index: 1`, `pointer-events: none`):**
   - Hai đường chỉ dọc quyển sớ mờ chạy dọc sát lề (`left: 28px`, `right: 28px`).
   - **Biên trái:** Bán cung vòng tròn **Tinh Bàn chia vạch Hoàng Đạo** + dải mây Tường Vân + đoạn Hồi văn mảnh (`opacity: 0.13` Sáng màu `#164F67`, `0.12` Tối màu `#D8B46A`).
   - **Biên phải:** Chòm **Bắc Đẩu 7 sao** nối nét đứt + bán cung tinh đồ phía dưới + mây sơn thủy.
   - Tự động ẩn sạch ở màn `< 1280px` và `@media print` để bảo toàn trải nghiệm điện thoại `390px` và bản in A4.
3. **Lớp 3 — Nối khí chất Sơn Thủy lên Đầu Mọi Trang Con & Dấu Phân Mục Cổ Thư:**
   - Đầu các trang con (`.alt-sub-hero`, `.alt-hb-hero`, `.alt-util-hero`) lồng nhẹ chính bức `nen-lam-ngoc-{sang,toi}.webp` (đã tải ở Hero Trang chủ, `0 B` phát sinh thêm) dưới lớp sương phai mềm ở đáy, bảo đảm độ tương phản chữ `> 10:1`.
   - Giữa các vùng nội dung lớn dùng **dải nền luân phiên** (`--bg-band`: `#D3E4EE` Sáng / `#0F1823` Tối) kết hợp **đường chỉ phân mục có hình thoi kim nhỏ ở tâm**.
4. **Lớp 4 — Độ nổi 3 Tầng của Thẻ Sứ Băng Ngọc / Đá Đêm:**
   - Mọi thẻ chính (`filter-panel`, `book`, `lich-card`, `tv-sheet`, `day-card`) dùng nền `--card` (`#F7FBFD` Sáng / `#131E2A` Tối), bóng đổ 2 tầng + viền sáng mép trên `inset 0 1px 0`, giúp thẻ tách bạch và có độ nổi rõ ràng trên nền khí quyển.

---

## Trụ cột 4 · Ngữ pháp "Đổ màu theo Vai trò" (Color Application Grammar — 60 / 30 / 10)

Giữ nguyên hệ màu **Lam Ngọc Yên Vũ (Sáng)** & **Huyền Dạ Tinh Hà (Tối v2)**, khóa chặt 5 luật đổ màu:

| Vai trò màu | Tỷ lệ | Chế độ Sáng (Lam Ngọc Yên Vũ) | Chế độ Tối (Huyền Dạ Tinh Hà) | Luật CẤM tuyệt đối |
|---|---|---|---|---|
| **1. Nền khí quyển & Dải luân phiên** | ~60% | `#DFECF2` ↔ `#D3E4EE` + thủy ấn `#164F67` (`5%`) | `#0B121A` ↔ `#0F1823` + thủy ấn `#D8B46A` (`5%`) | Không đổ 1 màu phẳng lì xuyên suốt từ đầu đến chân trang. |
| **2. Mặt thẻ & Vùng đọc (Sứ Băng / Đá Đêm)** | ~30% | `#F7FBFD` (thẻ chính), `#EEF6FA` (ô phụ/lồng trong) | `#131E2A` (thẻ chính), `#182635` (ô phụ/lồng trong) | **Cấm** pha `rgba(var(--gold-rgb), ...)` hay `#F2E7CF` lên mặt thẻ. |
| **3. Mực chữ & Nút hành động chính** | ~6% | Mực `#0E2433`, nhấn nghiêng `#1F647D`, nút chính `#134057` chữ `#F5FAFC` | Chữ `#EAECEF`, nhấn nghiêng `#EAD096`, nút chính `#D8B46A` chữ `#0D141C` | Không dùng chữ đỏ/vàng cho nhãn chức năng phụ thông thường. |
| **4. Kim tuyến (`#C08E40` / `#D8B46A`)** | ~2,5% | **Chỉ dùng dạng nét đặc `1–2px`**: ke góc `.bt-ke`, viền thẻ đặc biệt, hình thoi phân mục, chấm Hoàng đạo. | Dùng cho đường viền kim mảnh, sao Bắc Đẩu, tiêu đề nhấn và nút chính. | **Cấm tuyệt đối** làm nền nhạt vàng nhờ (`#F2E7CF` / `gold 8–14%`). |
| **5. Ấn Chu Sa (`#A62B20` / `#EC8478`)** | ~1,5% | Ấn đứng `問天`, hạt thoi menu active, vạch đỉnh cung Mệnh / trụ Ngày, nhãn `Năm 2026`, chấm giờ hiện tại. | Giảm độ gắt sang `#EC8478` cho chấm/viền, giữ đỏ ấn `#96281E` cho con dấu. | Không tô nền lớn toàn nút hoặc tràn lan lên liên kết biểu mẫu. |

---

## Trụ cột 5 · Danh mục Sửa Tiểu tiết Micro-UI & Bố cục Toàn Trang (Giao cho R11 nếu duyệt)

1. **Sửa vỡ mục lục Đọc liền trên CẢ `/tu-vi` và `/bat-tu`:** Nâng độ ưu tiên `.tv-sach-grid.co-lien .tabs.tabs-2h.tabs-tv` (`alt-tu-vi.css`) và `.bt-sach-grid.co-lien .tabs.tabs-2h.tabs-bt` (`bat-tu.css`) để ép `display: flex; flex-direction: column; grid-template-columns: none; overflow-x: hidden`, reset `grid-column: auto`, dùng vạch đứng bên trái `3px` + nền `--jade-s` cho mục đang chọn.
2. **Dọn sạch `35` vết nền vàng nhờ (`--gold-s` / `color-mix(gold)`):** Thay thế toàn bộ tại `.alt-so-panel`, `.alt-viec-han`, `.alt-viec-pills button[aria-pressed="true"]`, `.bt-phieu`, `.alt-cal-cell.is-today`, `.vc .cards button.now`, `.bt-v.now`, `.bt-dk-nam`, `.tv-sao-btn.is-maj:hover`, `.ai-copy-btn:hover` sang hệ Lam Ngọc / Băng Ngọc (`--jade-s` / `--active-bg`).
3. **Nâng độ rõ nhãn nhỏ chế độ Tối:** Tăng độ sáng `--ink3` ở Tối từ `#93A2B1` lên `#9FB0C0` cho các nhãn `Tiểu hạn`, mốc tuổi và chú thích cỡ `10–11px` trong ô cung Tử Vi.
4. **Chuẩn hóa độ bo góc nhất quán:** Thẻ sách/khung sớ/hộp lọc dùng bo sắc nét `4–8px` (đồng bộ tinh thần mộc bản), giữ `999px` chỉ cho chip nhãn ngắn (`.chips2`).
5. **Đồng bộ Khối lọc `/xem-tuoi` & `/chon-ngay-tot`:** Dùng chung 1 ngôn ngữ hộp sứ băng ngọc có ke góc kim mảnh, nền ô ngày kết quả tách lớp bằng `--card-2` (`#EEF6FA` / `#182635`).

---

## Trụ cột 6 · Bộ 6 Ảnh Dựng Trực Quan Thuyết Phục (`1640px`, Sáng & Tối)

Tất cả 6 ảnh dưới đây được dựng ở khổ `1640px` (1,5× Retina) với phông chữ tiếng Việt thật của dự án để bạn quan sát trực tiếp **cả 2 khoảng biên trái/phải, nhịp phân tầng giữa các dải mục, hộp lọc sạch vàng nhờ và mục lục dọc Đọc liền đã sửa**:

| STT | Màn hình | Chế độ Sáng (Lam Ngọc Yên Vũ) | Chế độ Tối (Huyền Dạ Tinh Hà) |
|---|---|---|---|
| **1–2** | **Trang chủ phần dưới** (Song Quyển + Tam Điệp → Nhật lịch 12 Canh giờ → 12 Linh thú) | `anh_mau_lam_ngoc/r9_antigravity/01_trang_chu_duoi_sang.png` | `anh_mau_lam_ngoc/r9_antigravity/02_trang_chu_duoi_toi.png` |
| **3–4** | **Chọn ngày tốt & mẫu Xem tuổi** (Đầu trang sơn thủy + Khối lọc sạch vàng nhờ + Thẻ ngày) | `anh_mau_lam_ngoc/r9_antigravity/03_chon_ngay_xem_tuoi_sang.png` | `anh_mau_lam_ngoc/r9_antigravity/04_chon_ngay_xem_tuoi_toi.png` |
| **5–6** | **Tử Vi — Chế độ Đọc liền** (Đầu trang sơn thủy + Mục lục dọc đã sửa + Tờ sách luận) | `anh_mau_lam_ngoc/r9_antigravity/05_tu_vi_doc_lien_sang.png` | `anh_mau_lam_ngoc/r9_antigravity/06_tu_vi_doc_lien_toi.png` |

---

## Kiểm chứng Tương phản & Ràng buộc Kỹ thuật cho R11

- Mọi cặp chữ chính/phụ trong đề xuất R9 đều giữ hoặc vượt chuẩn WCAG AA hiện hành (`--ink` `#0E2433` trên `#F7FBFD` đạt `15,4:1`; `--ink` `#EAECEF` trên `#131E2A` đạt `14,6:1`; chữ trắng `#F5FAFC` trên nút `#134057` đạt `10,8:1`).
- Không phát sinh thêm tệp ảnh nặng hay yêu cầu mạng ngoài: họa tiết nền & hai biên là SVG siêu nhẹ (`< 4 KB` tổng cộng), đầu trang con tái sử dụng `nen-lam-ngoc-{sang,toi}.webp` đã có trong bộ nhớ đệm.
- **Trạng thái mã nguồn `web/`:** Giữ nguyên `0` thay đổi theo đúng quy tắc nghiên cứu độc lập R9. Sẵn sàng đối chiếu với **R10 (Codex)** khi bạn xem xong.
