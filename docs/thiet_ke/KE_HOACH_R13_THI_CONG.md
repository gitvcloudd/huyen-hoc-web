# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R13
## Kiến Trúc Thiên Bàn 2 Tầng "Lam Băng Tinh Hà" (Đồng Tâm Tròn, Nút Trắng Viền Lam, Tia Vàng Hội Tụ, Tâm Nhật Ấn 3 Mặt) & Hoàn Thiện Mỹ Thuật 8 Hạng Mục Toàn Trang

> **Vai trò thực thi:** **Codex / ChatGPT** thi công trọn vẹn gói R13 trên nhánh `redesign-lam-ngoc` (trực tiếp trên cây thư mục hiện tại đang chứa R11 + R12).
> **Vai trò kiểm định & tinh chỉnh cuối:** **Antigravity** kiểm định độc lập toàn bộ mã nguồn, bộ ảnh chụp Sáng/Tối ở cả Desktop lẫn Mobile `390px`, 12 cổng kiểm tự động và trực tiếp hoàn thiện bước cuối trước khi chốt gộp nhánh.
> **Mục tiêu chất lượng:** Hiện thực hóa **chính xác 100% từng thông số hình học, mã màu, bộ lọc phát sáng và đường nét SVG** đã được Vương Nguyễn duyệt trực tiếp qua ảnh mẫu (Phương án Thiên Bàn **Sắc độ 1 — Lam Băng Tinh Hà** + hiệu ứng chọn Đỏ Chu Sa hội tụ tia sáng vàng + Tâm Nhật Ấn lật 3 mặt thông tin, kết hợp sửa dứt điểm **8 lỗi thị giác ngoài Thiên Bàn** phát hiện trong đợt audit R12). **Cấm vẽ SVG sơ sài kiểu tam giác cắt giấy / răng cưa, cấm để `text-overflow: ellipsis` cắt chữ cụt ngủn trên thẻ Lá Mẫu Hero, và cấm để sót hộp vuông chọc góc vòng tròn trên Mobile.**

---

## Tóm tắt 9 Hạng Mục Bắt Buộc Hoàn Tất Ở R13 (Danh Sách Đối Chiếu Cứng)

1. **`13A` · Tái kiến trúc Thiên Bàn "Lam Băng Tinh Hà" 2 Tầng (`ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css`, `xuat_standalone_alt.mjs`):**
   - **100% vòng tròn đồng tâm trên MỌI khổ màn hình (cả Desktop lẫn Mobile `320px–640px`)** — xóa vĩnh viễn hộp vuông `.tb-tam` đâm 4 góc cắt chữ Triện trên điện thoại!
   - **Phân cấp men kính 2 tầng "Lam Băng Tinh Hà" (Hue `~208°`):** Vòng 3 (ngoài, `r = 214..294`) phủ men kính Lam Băng bán trong suốt đầm sắc (`#23648E → #1C567D → #154668`, opacity `0.44–0.58` ở Sáng; `#1A3D5C → #132F48`, opacity `0.58–0.70` ở Tối); Vòng 2 (rãnh chữ Triện, `r = 148..214`) phủ kính Chàm Băng sâu (`#0E3654 → #14466B → #0B2C46`, opacity `0.84–0.88` ở Sáng; `#0B1D2E → #112A42`, opacity `0.90–0.92` ở Tối).
   - **Khóa quay đồng bộ `1:1` giữa vòng 12 nút linh thú và vòng 12 chữ Triện Địa Chi (`220s` cùng chiều thuận):** Bỏ hẳn chữ tên Địa Chi dưới icon trong `.tb-nut-in` (chỉ giữ hình khắc `LinhThuCoDai` `23×23px` tinh xảo; `aria-label="Tuổi Ngọ (Ngựa)"` giữ nguyên).
   - **Khung tròn lớn Vàng Kim (`r = 294, 282, 214, 152, 141`) đối lập tinh tế với 12 huy hiệu nhỏ Nền Trắng Sứ Viền Lam Băng (`border: 1.6px solid #1B5A82`, linh thú `#103F5E`).**
   - **Chữ Triện Vàng Kim Sáng (`#FAE19E`) có hiệu ứng Glow kép (`feDropShadow` chân tối `1.15px` + hào quang vàng `3.1px`)** — lung linh nhưng đọc sắc nét 100%.
   - **Hiệu ứng chọn / rê con giáp:** Huy hiệu đang chọn chuyển sang **Đỏ Chu Sa sơn mài (`#D44535 → #A62B20 → #7D1D15`)** viền vàng sáng `#FFE599`, linh thú hóa trắng ngà phát sáng, kèm **cung viền vàng rực sáng và chùm vệt sáng vàng ấm hội tụ từ viền ngoại vi (`r=294`) & viền giữa (`r=214`) thẳng vào tâm huy hiệu con giáp đó**.
   - **Bỏ hoàn toàn nút dừng xoay rời `.tb-dung`:** Vòng xoay tự động tạm dừng mượt khi người dùng rê chuột, chạm chọn, hoặc focus bàn phím vào bất kỳ con giáp nào.
   - **Tâm Nhật Ấn tròn tương tác lật 3 mặt thông tin lịch pháp trong ngày:** Bỏ con dấu chữ Latin `[VT]` thô kệch! Khi ở trạng thái mặc định (chưa chọn con giáp), bấm vào Tâm Nhật Ấn sẽ chuyển vòng tròn qua **3 mặt thông tin hôm nay** (*Mặt 1: Nhật Ấn & Tiết Khí · Mặt 2: Trực, Nhị Thập Bát Tú & Thần Sát · Mặt 3: Canh Giờ Hiện Tại & Nạp Âm*), có 3 chấm chỉ báo nhỏ ở đáy tâm (kèm `<AnTrien size={22} />` chuẩn chữ `問天` ở Mặt 1 hoặc chỉ báo 3 chấm thanh lịch).
2. **`13B` · Xóa sạch cắt chữ `...` trên 2 thẻ Lá Mẫu Hero `/tu-vi` & `/bat-tu` + Đồng bộ baseline Form Bát Tự (`DauTrang.tsx`, `alt.css`).**
3. **`13C` · Vẽ lại tranh bìa SVG Song Quyển (`BiaSach` trong `TrangChu.tsx`) mềm mại chuẩn thủy mặc** (xóa bỏ 5 hình tam giác "cây thông cắt giấy", sợi mây đứt đoạn và dãy núi răng cưa `preserveAspectRatio="none"`).
4. **`13D` · Thiết kế lại bộ 13 icon `NetKhac.tsx` tinh xảo theo lối ấn khắc cổ điển Á Đông** (thay thế các nét hình học đơn điệu kiểu biểu tượng văn phòng).
5. **`13E` · Chỉnh Lá số Tử Vi & Mệnh Điệp trung tâm (`LaSo.tsx`, `alt-tu-vi.css`):** Bỏ huy hiệu `[M]` thừa sát chữ `Mệnh` (tránh trùng ký hiệu `M` = Miếu địa của sao!), đổi `[T]` thành huy hiệu chữ `Thân` rõ nghĩa; tách màu Ngũ hành riêng cho từng chữ Thiên Can và Địa Chi trong bảng Tứ Trụ nhỏ của Mệnh Điệp; giảm đường kẻ ngang cắt vụn tâm lá số.
6. **`13F` · Chỉnh trang `/chon-ngay-tot` (`TrangChonNgayTot.tsx`, `alt.css`):** Khóa `white-space: nowrap` cho cụm `Ngày {Can Chi}` để chấm dứt lỗi 30/31 thẻ bị rớt 1 chữ Địa Chi mồ côi xuống dòng 2; cân lại cột ngày dương bên trái.
7. **`13G` · Cân lại bố cục trang `/xem-tuoi` (`TrangXemTuoi.tsx`, `alt.css`):** Xếp khối `04 · Gợi ý tuổi xông đất` trải ngang toàn chiều rộng (`grid-column: 1 / -1`) với lưới thẻ xông đất 2–4 cột bên dưới, chấm dứt cảnh cột trái hở khoảng trống ~700px; tinh gọn huy hiệu đầu trang để không lặp y nguyên thẻ `01`.
8. **`13H` · Hoàn thiện trang `/bat-tu`, Mobile `390px` & Footer (`bat-tu.css`, `alt-trang-chu.css`, `alt.css`):** Đổi lưới 6 thẻ tính cách Nhật chủ từ `4+2` sang **`3×2`** cân xứng; sửa dải 7 tiết khí trên Mobile `390px` không bị hụt 1 ô trống; chỉnh chấm đỏ "Giờ hiện tại" trên ô canh giờ Mobile không đè chữ; thu gọn nút nổi `Công cụ` trên Mobile và bỏ viên gạch đen `.alt-ft-thoi` thừa ở mép trên Footer.
9. **`13I` · Cập nhật `xuat_standalone_alt.mjs`, `kiem_standalone_alt.mjs`, viết `kiem_r13.mjs`, chạy đủ 12 cổng kiểm và xuất bộ ảnh nghiệm thu `docs/thiet_ke/anh_mau_lam_ngoc/r13/`** (khắc phục luôn lỗi rách trắng đoạn cuối ảnh full-page Bát Tự).

---

## 1. Đặc Tả Chi Tiết Hạng Mục `13A` · Thiên Bàn 2 Tầng "Lam Băng Tinh Hà"

**Tệp sửa:** `web/src/components/trang-chu/ThienVienDiaPhuongSvg.tsx`, `web/src/styles/alt-trang-chu.css`, `web/scripts/xuat_standalone_alt.mjs`, `web/scripts/kiem/kiem_standalone_alt.mjs`.

### 1.1 Cấu trúc Hình học Đồng Tâm Tròn Tuyệt Đối (`viewBox="0 0 600 600"`, tâm `(300, 300)`)
- **Kích thước khung `.tb-ban`:**
  - Desktop (`>= 1024px` và `min-height: 761px`): `width: clamp(460px, 54svh, 556px); aspect-ratio: 1 / 1;` (đảm bảo `songQuyen.top >= innerHeight`, `0px` lòi Section 2).
  - Tablet & Mobile (`< 1024px`): `width: min(400px, 92vw, 100%); aspect-ratio: 1 / 1;`
- **BẮT BUỘC TRÒN 100% Ở MỌI KHỔ MÀN HÌNH:**
  - `.tb-tam` và `.tb-tam::before` phải đặt **`border-radius: 50%` ngay ở quy tắc gốc (base rule)**, áp dụng cho cả `320px`, `390px`, `768px`, `1440px`, `1920px`!
  - **Xóa bỏ hoàn toàn** `.tb-goc` (4 ke góc vuông) trên `.tb-tam` và xóa bỏ mọi quy tắc `@media` biến `.tb-tam` thành hình vuông `border-radius: 4px` hay phóng `width: 56% / 58%` ở mobile!
  - Đường kính `.tb-tam`: đặt `width: 45%` trên Desktop (`> 640px`) và `width: 46.5%` trên Mobile (`<= 640px`) — tức bán kính `r ≈ 135..139.5` trên hệ tọa độ `600×600`, nằm lọt hoàn toàn và êm ái bên trong rãnh chữ Triện (`r_trong = 148`), **không bao giờ cắt hay chạm bất kỳ chữ Triện nào**!

### 1.2 Phổ Màu Sắc Độ 1 — "Lam Băng Tinh Hà" (2 Tầng Men Kính Bán Trong Suốt)
Định nghĩa chính xác các `<radialGradient>` và `<filter>` sau trong `<defs>` của `ThienVienDiaPhuongSvg.tsx`:

1. **Tầng Ngoài (Vòng 3 — Vành 12 Linh Thú, hình khuyên `r = 214..294`):**
   - Path hình khuyên: `d="M300 6a294 294 0 1 1 0 588 294 294 0 1 1 0-588ZM300 86a214 214 0 1 0 0 428 214 214 0 1 0 0-428Z"` (`fillRule="evenodd"`).
   - Gradient Sáng (`#tb-lambang-ngoai-sang`, `cx="50%" cy="46%" r="52%"`):
     - `offset="42%"` `stopColor="#23648E"` `stopOpacity="0.42"`
     - `offset="72%"` `stopColor="#1C567D"` `stopOpacity="0.50"`
     - `offset="92%"` `stopColor="#154668"` `stopOpacity="0.58"`
     - `offset="100%"` `stopColor="#286D99"` `stopOpacity="0.46"`
   - Gradient Tối (`#tb-lambang-ngoai-toi`, `cx="50%" cy="46%" r="52%"`):
     - `offset="42%"` `stopColor="#1A3D5C"` `stopOpacity="0.58"`
     - `offset="76%"` `stopColor="#132F48"` `stopOpacity="0.70"`
     - `offset="100%"` `stopColor="#214A6E"` `stopOpacity="0.62"`
2. **Tầng Trong (Vòng 2 — Rãnh Chữ Triện, hình khuyên `r = 148..214`):**
   - Path hình khuyên: `d="M300 86a214 214 0 1 1 0 428 214 214 0 1 1 0-428ZM300 152a148 148 0 1 0 0 296 148 148 0 1 0 0-296Z"` (`fillRule="evenodd"`).
   - Gradient Sáng (`#tb-lambang-trong-sang`, `cx="50%" cy="48%" r="50%"`):
     - `offset="46%"` `stopColor="#0E3654"` `stopOpacity="0.84"`
     - `offset="75%"` `stopColor="#14466B"` `stopOpacity="0.88"`
     - `offset="100%"` `stopColor="#0B2C46"` `stopOpacity="0.86"`
   - Gradient Tối (`#tb-lambang-trong-toi`, `cx="50%" cy="48%" r="50%"`):
     - `offset="46%"` `stopColor="#0B1D2E"` `stopOpacity="0.90"`
     - `offset="76%"` `stopColor="#112A42"` `stopOpacity="0.92"`
     - `offset="100%"` `stopColor="#091726"` `stopOpacity="0.90"`
3. **Ánh men sứ nội vi & Bóng nâng khối đĩa:**
   - Thêm 2 vòng chỉ sáng ngọc trai mảnh tạo độ dày men kính: `<circle cx="300" cy="300" r="292.5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.22" />` và `<circle cx="300" cy="300" r="215.5" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.18" />`.
   - Bóng đổ toàn đĩa `.tb-svg`: `filter: drop-shadow(0 16px 32px rgba(10, 35, 52, .22));`.
4. **Hệ khung vòng tròn lớn Vàng Kim & 72/96 vạch chia độ kinh tuyến:**
   - Vòng kim ngoại vi `r="294"`: `stroke="#D6A44E" strokeWidth="1.85"`
   - Vòng chỉ kim phụ `r="282"`: `stroke="#EBC878" strokeWidth="0.9" opacity="0.72"`
   - 96 vạch chia độ (`tb-q3`, xoay chậm `140s` ngược chiều để tạo nhịp cơ khí tinh tế với đĩa chính): đặt từ `r = 282..293.5` (24 vạch chính Tiết khí `i % 4 === 0`: `stroke="#F4D284" strokeWidth="1.5"`; 72 vạch phụ: `stroke="#EBC878" strokeWidth="0.8" opacity="0.58"`).
   - Hai vòng kim phân rãnh `r="214"` và `r="152"`: `stroke="#E2B764" strokeWidth="1.45" opacity="0.94"`.
   - Vòng chỉ chấm sát tâm `r="141"`: `stroke="#D6A44E" strokeWidth="0.95" strokeDasharray="2.5 5" opacity="0.68"`.
   - 12 đường phân cung kinh tuyến đứt nét (từ `r=152` đến `r=282`, lệch góc `+15°` nằm giữa các con giáp) đặt trong cùng nhóm quay đồng bộ với chữ Triện & con giáp: `stroke="#EED08A" strokeWidth="0.75" opacity="0.34" strokeDasharray="2 4"`.

### 1.3 Khóa Quay Đồng Bộ `1:1` (Icon Linh Thú + Chữ Triện Vàng Phát Sáng) & Bỏ Chữ Lặp Dưới Icon
- **Quy tắc đồng bộ bắt buộc:**
  - Nhóm SVG chứa 12 chữ Triện Địa Chi + 12 đường phân cung + lớp hiệu ứng tia chọn (`.tb-dong-bo`) VÀ danh sách `<ul>` chứa 12 nút linh thú (`.tb-cc`) **PHẢI dùng chung một thời gian và chiều quay duy nhất**: `animation: tb-xoay 220s linear infinite;` (còn `.tb-nut-in` quay đối chiều `animation: tb-xoay 220s linear infinite reverse;` để hình con thú bên trong luôn đứng thẳng không bị lộn ngược!).
  - Gỡ vòng 10 chữ Triện Thiên Can `tb-q1` chật chội sát tâm để nhường trọn không gian rộng rãi cho Tâm Nhật Ấn tròn `45%` và rãnh 12 chữ Triện Địa Chi lớn (`r = 183`, kích thước `24×24` trên Desktop, `22×22` trên Mobile).
- **Chữ Triện Vàng Kim + Hiệu ứng Glow sắc nét:**
  - Đặt 12 `ChuTrienDiaChi` (`khungAn={false}`) tại bán kính **`r = 183`**, màu chữ `#FAE19E` (khi cung đó đang được chọn: `#FFF5D2`).
  - Áp SVG `<filter id="tb-trien-glow" x="-35%" y="-35%" width="170%" height="170%">`:
    ```xml
    <feDropShadow dx="0" dy="0.7" stdDeviation="1.15" floodColor="#051824" floodOpacity="0.58" />
    <feDropShadow dx="0" dy="0" stdDeviation="3.1" floodColor="#F8DC8E" floodOpacity="0.62" />
    ```
    *(Lớp bóng tối `1.15px` tách nét khỏi nền, lớp quầng vàng `3.1px` tạo glow sang trọng mà vẫn đọc rõ 100%).*
- **12 Huy hiệu Linh Thú (`.tb-nut-in`) — Nền Trắng Viền Lam Băng, Không Lặp Chữ:**
  - Quỹ đạo đặt tại **`r = 248`** (`left = x / 6 + "%"`, `top = y / 6 + "%"`).
  - Kích thước nút bấm `.tb-nut`: giữ vùng chạm chuẩn `44×44px`; mặt huy hiệu tròn `.tb-nut-in` rộng `42×42px` trên Desktop (`34×34px` ở `< 480px`, nhưng `.tb-nut` bên ngoài vẫn giữ `44×44px` để qua 100% cổng trợ năng vùng chạm!).
  - Bên trong `.tb-nut-in` **chỉ render duy nhất `<LinhThuCoDai idx={i} className="tb-nut-thu" />`** (`23×23px` Desktop, `18×18px` Mobile), **KHÔNG render chuỗi `{g.chi}` bên dưới icon nữa**! Giữ nguyên `aria-label={`Tuổi ${g.chi} (${g.ten})`}` trên `<button className="tb-nut">`.
  - Màu mặc định của `.tb-nut-in`:
    - Nền: `radial-gradient(circle at 35% 30%, #FFFFFF 0%, #F3F9FC 78%, #E6F1F7 100%)`
    - Viền: `1.6px solid #1B5A82` (Tối: `1.6px solid #2E76A4`)
    - Màu linh thú `.tb-nut-thu`: `#103F5E` (Tối: `#0E3956`)
    - Bóng: `inset 0 1px 0 #FFFFFF, 0 0 0 2px rgba(255,255,255,.24), 0 5px 12px -3px rgba(7,24,36,.28)`.

### 1.4 Hiệu Ứng Khi Chọn / Rê Chuột Vào Con Giáp (Đỏ Chu Sa & Tia Vàng Hội Tụ Từ Viền)
Khi một con giáp `hien` (`0..11`) được rê chuột, focus bàn phím hoặc bấm chọn:
1. **Tự động dừng xoay êm ái:** `.tb-ban` nhận class `.is-dung` (`animation-play-state: paused`) ngay khi `hien !== null` (hoặc khi con trỏ đang ở trong một nút `.tb-nut`). **Xóa hẳn phần tử `<button className="tb-dung">` khỏi DOM.**
2. **Huy hiệu đang chọn (`.tb-nut.is-active .tb-nut-in`) hóa Đỏ Chu Sa phát sáng:**
   - `background: radial-gradient(circle at 36% 30%, #D44535 0%, #A62B20 62%, #7D1D15 100%);`
   - `border: 1.8px solid #FFE599;`
   - `color: #FFF9E8;` (linh thú trắng ngà ánh kim + `filter: drop-shadow(0 0 4px rgba(255,230,158,.75))`)
   - `transform: scale(1.08);` (chú ý: vì `.tb-nut-in` đang có animation `tb-xoay reverse`, nên đặt hiệu ứng `scale(1.08)` lên một lớp bọc trung gian hoặc lên `.tb-nut.is-active` `transform: translate(-50%, -50%) scale(1.08)` để không ghi đè góc `rotate` hiện tại của `tb-xoay`!).
   - `box-shadow: inset 0 0 10px rgba(255,228,150,.55), 0 0 0 3.5px rgba(246,204,108,.40), 0 0 22px 4px rgba(240,188,86,.60), 0 8px 18px rgba(125,29,21,.48);`
3. **Vệt sáng vàng hội tụ từ viền vào chính icon con giáp (vẽ trong `<g className="tb-tia">` quay đồng bộ cùng góc `hien`):**
   - Gọi `(ax, ay) = diemVong(hien, 248)` là tâm huy hiệu đang chọn; `(arcL) = diemVong(hien - 21/30, 294)` và `(arcR) = diemVong(hien + 21/30, 294)` (tức góc lệch `±21°` trên vành `r=294`); `(inL)` và `(inR)` lệch `±16°` trên vành `r=214`; `(rOut) = diemVong(hien, 294)`:
     - Một quầng tỏa tròn mềm `r="54"` tại `(ax, ay)` dùng radialGradient vàng ấm (`#FFE9A8` `0.9` → `#F2C564` `0.42` → transparent).
     - Hai cung viền vàng phát sáng (`stroke="#FFE599"`, `strokeWidth="3"` trên `r=294` từ `arcL` đến `arcR`; `strokeWidth="2.4"` trên `r=214` từ `inL` đến `inR`, có blur nhẹ).
     - Các tia sáng mảnh hội tụ từ hai mép viền thẳng vào `(ax, ay)`: nối `arcL → (ax, ay)`, `arcR → (ax, ay)`, `rOut → (ax, ay)`, `inL → (ax, ay)`, `inR → (ax, ay)` bằng gradient vàng kim `#FFE7A0 → rgba(200,56,43,.35)`.
   - Giữ đủ 3 phần tử đồ hình học thuật ở vành `r=214` (`.tb-tia-tamhop`, `.tb-tia-xung`, `.tb-tia-kim` từ `r=148` tới `r=214`) để tương thích bài kiểm `kiem_standalone_alt.mjs` L46 (`assert.equal(await trang.locator(".tb-tia-tamhop,.tb-tia-xung,.tb-tia-kim").count(), 3)`).

### 1.5 Tâm Nhật Ấn Tròn Tương Tác Lật 3 Mặt Thông Tin (`matTam = 0 | 1 | 2`)
- Khi `hien !== null` (đang xem 1 con giáp): `.tb-tam` hiển thị thông tin Vận Tuổi của con giáp đó như hiện tại (lưu ý: trong `.tb-tam-link`, tách `<span aria-hidden="true">→</span>` ra ngoài gạch chân hoặc bỏ `text-decoration: underline` trên dấu mũi tên để chữ sạch đẹp).
- Khi `hien === null` (trạng thái Nhật Ấn mặc định):
  - Biến `.tb-tam` thành vùng bấm đổi mặt thông tin (dùng `<div className="tb-tam" id="tb-tam">` bên trong có `<button type="button" className="tb-tam-btn" onClick={() => setMatTam((m) => (m + 1) % 3)} aria-label="Đổi mặt thông tin Nhật Ấn hôm nay">` bọc nội dung + dải 3 chấm chỉ báo `.tb-tam-dots` ở đáy):
    - **Mặt 0 (`matTam === 0` — Nhật Ấn Hôm Nay, mặc định khi mới mở trang):**
      - Nhãn `.tb-tam-eb`: `NHẬT ẤN HÔM NAY`
      - Tiêu đề `.tb-tam-ngay`: `{tiet}` (ví dụ `Đại Tuyết`)
      - Dòng `.tb-tam-cc`: `Ngày {ngay.canChiNgay.label} · Tháng {ngay.canChiThang.label}` (`white-space: nowrap` trên Desktop; trên Mobile `< 420px` rút gọn nhãn thành `{ngay.canChiNgay.label} · Tháng {ngay.canChiThang.label}` vừa khít 1 dòng trong hình tròn).
      - Dòng `.tb-tam-sub`: `{ngay.am.day}/{ngay.am.month}{ngay.am.leap ? " nhuận" : ""} âm · Năm {ngay.canChiNam.label}`
      - Dòng `.tb-tam-gio`: `Hoàng đạo · {gioTot.join(", ")}`
    - **Mặt 1 (`matTam === 1` — Trực · Tinh Tú · Nạp Âm):**
      - Nhãn `.tb-tam-eb`: `TRỰC · TÚ · THẦN SÁT`
      - Tiêu đề `.tb-tam-ngay` (cỡ vừa): `Trực {ngay.truc.ten} · Sao {ngay.sao.ten}`
      - Dòng `.tb-tam-cc`: `{ngay.thanNgay.ten} ({ngay.hoangDao ? "Ngày Hoàng đạo" : "Ngày Hắc đạo"})`
      - Dòng `.tb-tam-sub`: `Nạp âm · {ngay.napAmNgay.ten}`
      - Dòng `.tb-tam-gio`: `Hợp: {ngay.truc.viecHop.slice(0, 3).join(", ")}`
    - **Mặt 2 (`matTam === 2` — Canh Giờ Hiện Tại):**
      - Lấy `gioNay = ngay.canhGio[canhGioHienTai]`:
      - Nhãn `.tb-tam-eb`: `CANH GIỜ HIỆN TẠI`
      - Tiêu đề `.tb-tam-ngay`: `Giờ {gioNay.branch}`
      - Dòng `.tb-tam-cc`: `{gioNay.timeRange} · {gioNay.canChi.label}`
      - Dòng `.tb-tam-sub`: `Thần {gioNay.spirit} · {gioNay.hoangDao ? "Giờ Hoàng đạo" : "Giờ Hắc đạo"}`
      - Dòng `.tb-tam-gio`: `Chạm để quay về Nhật ấn ↻`
    - Dưới cùng của cả 3 mặt đặt 3 chấm chỉ báo `.tb-tam-dots` (`5×5px`, chấm đang bật kéo dài `14×5px` màu `var(--son)` ở Sáng / `var(--gold)` ở Tối). **Xóa bỏ hoàn toàn cục SVG chữ Latin `[VT]`!**
  - Cập nhật `xuat_standalone_alt.mjs` để chụp cả 3 mặt `tbDefaultFaces: [face0, face1, face2]` để khi mở bản HTML ngoại tuyến bấm vào Tâm Nhật Ấn cũng lật mượt cả 3 mặt!

---

## 2. Đặc Tả Chi Tiết 8 Hạng Mục Sửa Lỗi Toàn Trang (`13B` → `13I`)

### 2.1 Hạng mục `13B` · Xóa Sạch Cắt Chữ `...` Trên Thẻ Lá Mẫu Hero `/tu-vi` & `/bat-tu` + Căn Thẳng Form Bát Tự
**Tệp sửa:** `web/src/components/khung/DauTrang.tsx`, `web/src/styles/alt.css`, `web/src/components/nhap/FormMonRieng.tsx`.

1. **Thẻ `LÁ MẪU · MƯỜI HAI CUNG` trên Hero `/tu-vi` (`DauTrang.tsx` L85–159, `alt.css` L474–550 & L1811–1816):**
   - Nguyên nhân bị cắt `Điền T...`, `Qua...`, `Lộc Thái Dươ...`: ở R12, `.alt-hb-stage` bị bóp xuống `410px` và `.alt-hb-tv` còn `320px` (`80px`/cột), trong khi `.c-top` nhét cả Địa Chi + Tên cung trên cùng 1 hàng ngang `white-space: nowrap`!
   - **Cách sửa bắt buộc:**
     - Trên `>= 960px`, nâng `.alt-hero-band.is-full .alt-hb-stage` lên `width: min(468px, 100%)` và `.alt-hero-band.is-full .alt-hb-tv` lên `max-width: 384px` (vẫn đảm bảo `#nhap-lieu` hiện ngay trên màn đầu `y < 840px` ở `1440×900`!).
     - Trong mỗi ô cung `.alt-hb-tv .c`: xếp `.c-top` hoặc tên cung gọn gàng sao cho **không một chữ nào bị cắt `...`**: đặt Địa Chi nhỏ (`9.5px`, màu `var(--gold-ink)`) ở góc trên hoặc dòng phụ mảnh, dòng chính `<b>{o.ten}</b>` (`11.5px`) và dòng sao `<em className="c-sao">` (`10px`) có đủ chiều ngang `~94px` hiển thị trọn vẹn `Điền Trạch`, `Quan Lộc`, `Huynh Đệ`, `Thiên Lương`, `Tử Vi · Phủ`.
     - Ở hàng 4 ô Tứ Hóa `.alt-hb-tuhoa`: tăng nhẹ không gian hoặc dùng `font-size: 10px; padding: 4px 2px` để `Lộc Thái Dương`, `Quyền Vũ Khúc`, `Khoa Thái Âm`, `Kỵ Thiên Đồng` hiện đủ 100% chữ, `scrollWidth <= clientWidth`.
2. **Thẻ `LÁ MẪU · BỐN TRỤ` trên Hero `/bat-tu` (`DauTrang.tsx` L162–224, `alt.css` L552–609):**
   - Trong `.alt-hb-o`: tách khoảng cách giữa chữ Quốc ngữ `<b>` và chữ Hán `.han` (`gap: 5px`, giảm cỡ `.han` xuống `15px` đặt gọn góc phải hoặc cạnh thoáng, không dính đè thành `Nhâm壬`, `Canh庚`).
   - Trong `.alt-hb-tang` (hàng Tàng can dưới mỗi trụ): bỏ khung hộp hẹp nhồi 3 chữ có `text-overflow: ellipsis` làm cụt thành `M...`, `Ca...`, `Q...`! Đổi `.alt-hb-tang` sang trình bày chuỗi chấm giữa thanh thoát trên 1 dòng (`{t.tang.join(" · ")}`, cỡ `10px`, `font-weight: 600`, màu `var(--ink2)`) để `Canh · Nhâm · Mậu` và `Mậu · Ất · Quý` hiển thị trọn vẹn 100% chữ ở mọi khổ màn hình!
3. **Căn thẳng hàng đầu (baseline) của `PhieuNhapBatTu` (`FormMonRieng.tsx` L521–563, `alt.css`):**
   - Ở Hàng 1 của `.bt-phieu-grid` (`Họ tên` | `Giới tính` | `Ngày sinh`), cột 3 có nút chuyển `Dương | Âm` cao hơn nhãn chữ `.l` của cột 1 và cột 2 làm 3 ô input bên dưới bị lệch hàng ngang.
   - Sửa bằng cách khóa `min-height: 26px; display: flex; align-items: center;` đồng nhất cho cả `.bt-phieu-grid .fc-field > .l` và `.bt-phieu-grid .fc-field-top` (giảm chiều cao nút `.bt-lich-sw button` vừa khít `26px` ở desktop, vẫn giữ vùng chạm `::after` hoặc `min-height: 44px` trên mobile) để 3 khung nhập `Họ tên`, `Nam/Nữ`, `Ngày/Tháng/Năm` nằm thẳng tắp trên một đường ngang duy nhất!

### 2.2 Hạng mục `13C` · Vẽ Lại Tranh Bìa SVG Song Quyển Mềm Mại Chuẩn Thủy Mặc
**Tệp sửa:** `web/src/components/trang-chu/TrangChu.tsx` (hàm `BiaSach` L64–102), `web/src/styles/alt-trang-chu.css`.

- **Quyển Giáp (Tử Vi — Trái):**
  - **Xóa bỏ hoàn toàn** cụm `<g fill="#04141F">` (5 hình tam giác nhọn kiểu cây thông Noel cắt giấy!) và sợi `<path d="M25 105..." stroke="#FAFDFE">` ngoằn ngoèo đè lên chòm Bắc Đẩu.
  - Thay bằng:
    1. Ba lớp đồi mây thủy mặc đường cong Bézier êm mượt ở chân bìa (`opacity` phân tầng `0.25 / 0.45 / 0.70`), điểm hai áng Tường Vân cuộn mềm ở góc phải dưới không chạm vào chòm Bắc Đẩu.
    2. Quỹ đạo tinh cầu kép màu vàng kim `#E5C175`, chòm Bắc Đẩu 7 sao nối chỉ vàng có hào quang nhẹ đặt thoáng ở khoảng giữa–trái (hạ thấp nhẹ tọa độ `y` xuống `74..122` để nằm dưới nhãn `.book-nhan` `QUYỂN GIÁP · TINH ĐẨU`, không bị nhãn đè lên!).
    3. Đồ hình Tam Phương Tứ Chính ở bên phải (`transform="translate(455 82)"`) sắc nét.
  - Làm dịu nhãn `.book-nhan` trên cả 2 bìa: dùng nền kính trầm viền vàng kim (`background: rgba(10, 30, 44, .72); color: #F5E6C4; border: 1px solid rgba(229, 193, 117, .55)`) thay vì miếng trắng chói mắt trên nền tranh tối.
- **Quyển Ất (Bát Tự — Phải):**
  - Đổi `preserveAspectRatio="none"` của `<svg className="book-son-thuy">` thành **`preserveAspectRatio="xMidYMid slice"`** để không bao giờ bị bóp méo hình học!
  - **Xóa bỏ hoàn toàn** các đường gấp khúc thẳng răng cưa (`M0 110 90 40 170 83 270 22...`) và bụi trúc thô góc trái.
  - Thay bằng **3 lớp núi xa–trung–gần uốn lượn bằng đường cong bậc ba (`C` / `S`) mềm mại như tranh sơn thủy Tống–Minh**, có vầng thái dương/nguyệt quang vàng kim mờ phía sau đỉnh núi xa (`<circle cx="156" cy="64" r="26" fill="url(#bt-sun)" />`), viền sương vàng mảnh dọc sườn núi và gợn sóng nước tĩnh lặng dưới chân núi; bên phải giữ 4 thẻ Tứ Trụ trầm khảm viền ngũ hành sắc sảo.

### 2.3 Hạng mục `13D` · Nâng Cấp Toàn Bộ 13 Icon `NetKhac.tsx` Lên Chuẩn Ấn Khắc Đông Phương
**Tệp sửa:** `web/src/components/khung/NetKhac.tsx`.

Thiết kế lại toàn bộ 13 biểu tượng trên `viewBox="0 0 24 24"` với cấu trúc nét khắc tinh xảo, cân xứng, rõ hình tượng văn hóa Á Đông (có thể kết hợp đường nét chính `1.5px` và chi tiết điểm xuyết `1.2px` hoặc chấm đặc nhỏ):
- `lich` (*Nhật lịch*): Quyển lịch thẻ tre / khánh lịch treo có vòng nhật nguyệt âm dương ở tâm (thay cho hộp vuông lịch văn phòng).
- `cat` (*Chọn ngày tốt*): Khuôn Ngọc Khánh / Nút Cát Tường Bàn Trường (ปาน장 / Panjang endless-knot hoặc đồng tiền cổ phương khổng viên hình: vòng tròn ngoài `r=9.5` ôm lỗ vuông `6×6` ở tâm + 4 vạch tứ phương — biểu tượng kinh điển của Trạch Cát Á Đông, thay cho hình thoi dấu cộng y tế!).
- `nien` (*Phong tục xem tuổi*): Cuộn thư trục quyển cổ điển có hai đầu trục gỗ và dây lụa buộc (thay cho tờ giấy 3 gạch `.txt`).
- `sach` (*Công cụ / Sách*): Quyển cổ thư đóng chỉ gáy Á Đông (tuyến trang thư tịch có vạch khâu gáy cổ điển).
- `"cuoi-hoi"`: Cặp vòng ngọc giao duyên lồng nhau cân đối kèm nút thắt đồng tâm phía trên (nét tròn đều, không đứt gãy méo mó).
- `"khai-truong"`: Cổng bài phường / mái hiên cổ lầu hai tầng mái cong đăng đối mở cửa đón lộc.
- `"dong-tho"`: Nền phương trạch (đài đất 2 bậc vững chãi có cây thước Lỗ Ban / mốc định tâm thẳng đứng rõ nghĩa, bỏ hình tam giác trên bàn 3 chân khó hiểu).
- `"nhap-trach"`: Mái hiên nhà truyền thống Á Đông đầu đao uốn nhẹ có khung cửa sáng ấm ở chính giữa.
- `"xuat-hanh"`: La kinh phong thủy (vòng tròn la bàn có vòng tâm nhỏ và kim nam châm hình thoi sắc sảo chỉ trục Bắc–Nam).
- `"ky-hop-dong"`: Ấn chương (con dấu triện cổ có núm cầm phía trên và đế ấn vuông phía dưới — đúng biểu tượng giao ước/ấn tín phương Đông!).
- `duong`, `am`, `sao`: Tinh chỉnh tỉ lệ tia mặt trời, trăng khuyết ôm sao nhỏ và ngôi sao Bắc Đẩu 4 cánh thanh mảnh cân đối.

### 2.4 Hạng mục `13E` · Tinh Chỉnh Lá Số Tử Vi & Mệnh Điệp Trung Tâm (`LaSo.tsx`, `alt-tu-vi.css`)
**Tệp sửa:** `web/src/components/tuvi/LaSo.tsx`, `web/src/styles/alt-tu-vi.css`.

1. **Giải quyết triệt để lỗi trùng ký hiệu `M` (Mệnh vs Miếu) và chữ `T` cộc lốc (`LaSo.tsx` L90–92, `alt-tu-vi.css`):**
   - Cung Mệnh đã có tiêu đề chữ **`Mệnh`** màu đỏ son rất rõ + viền nhấn `.cell.is-life` → **Bỏ hẳn `<i className="an-menh">M</i>`** bên cạnh chữ `Mệnh` để chấm dứt cảnh `Mệnh [M]` lặp chữ và đụng độ với ký hiệu `Thái Âm M` (Miếu địa) ngay bên dưới!
   - Cung cư Thân (`p.body === true`): đổi `<i className="an-than">T</i>` thành **`<i className="an-than">Thân</i>`** (huy hiệu chữ `Thân` nhỏ gọn `font-size: calc(9.5 * var(--u))`, viền mảnh bo `3px`, nền `var(--son-s)` chữ `var(--son)` ở Sáng / viền `var(--gold)` chữ `var(--gold-hi)` ở Tối) — đọc một phát hiểu ngay cung Thân cư ở đâu, không thể nhầm với Triệt hay phím tắt!
2. **Sửa lỗi tô màu Ngũ hành sai học thuật trong bảng Tứ Trụ của Mệnh Điệp (`LaSo.tsx` L255–260, `alt-tu-vi.css` L620–626):**
   - Hiện tại cả ô `<td>` (`Ất Dậu`, `Đinh Hợi`) bị gán chung 1 `data-h` của Thiên Can, làm chữ `Dậu` (Kim) bị tô xanh lá (Mộc) và chữ `Hợi` (Thủy) bị tô đỏ (Hỏa)!
   - **Sửa bắt buộc:** Tách riêng `data-h` cho từng `<span>` Thiên Can và Địa Chi!
     - Bảng tra hành Thiên Can: `Giáp, Ất → moc`; `Bính, Đinh → hoa`; `Mậu, Kỷ → tho`; `Canh, Tân → kim`; `Nhâm, Quý → thuy`.
     - Bảng tra hành Địa Chi: `Dần, Mão → moc`; `Tỵ, Ngọ → hoa`; `Thìn, Tuất, Sửu, Mùi → tho`; `Thân, Dậu → kim`; `Hợi, Tý → thuy`.
     - Mỗi `<span data-h={...}>` nhận đúng màu `--nh-*-d` của chính chữ đó (ví dụ trong trụ Tháng `Ất Dậu`: chữ `Ất` màu Mộc `#155C40`, chữ `Dậu` màu Kim `#2C4356`).
3. **Làm thanh nhã bố cục Mệnh Điệp trung tâm (`.tvls-diep`):**
   - Giảm cảm giác "phiếu hành chính bị cắt vụn bởi 7 đường kẻ ngang":
     - Đổi `justify-content: space-between` sang `justify-content: center; gap: calc(9 * var(--u))` để các khối quây quần đầm ấm ở tâm điệp thay vì bị banh giãn xa nhau.
     - Bỏ bớt đường kẻ trên của `.cs-sub` (chỉ giữ 1 đường chỉ kim mảnh ngăn dưới `.cs-sub`) và bỏ 2 đường `border-block: 1px dashed` quanh `.cn-kv`; thay bằng nền lót cực nhẹ cho dải Tứ Trụ (`background: color-mix(in srgb, var(--soft) 45%, var(--card)); border: 1px solid var(--vien-mo); border-radius: 4px`) và tăng `column-gap` giữa nhãn `<dt>` với giá trị `<dd>` trong `.cn-kv` cho thoáng mắt.
     - Làm dịu 4 nhãn Tứ Hóa ở dòng chú giải đáy `.cn-lg` (dùng nền pastel nhẹ viền mảnh đồng bộ cổ thư thay vì cục màu đậm bóng kiểu nút Bootstrap, trong khi giữ đảm bảo tỷ lệ tương phản `>= 4.5:1` với `kiem_tuong_phan.mjs`).

### 2.5 Hạng mục `13F` · Chấm Dứt Rớt Chữ Mồ Côi Trên Trang `/chon-ngay-tot`
**Tệp sửa:** `web/src/components/lich/TrangChonNgayTot.tsx` (L158–164), `web/src/styles/alt.css` (L914–941).

- Trong `TrangChonNgayTot.tsx` L159–161: bọc cụm ngày Can Chi bằng `<span className="alt-ngay-cc">Ngày {ngay.canChiNgay.label}</span>` với CSS `.alt-ngay-cc { white-space: nowrap; }`, đồng thời giảm nhẹ `.alt-ngay-head h3` trên lưới 2 cột từ `21px` xuống `clamp(17.5px, 1.25vw, 19.5px)` và thu cột trái `.alt-ngay-item` từ `152px` về `128px` để tiêu đề `Mùng 24/10 âm · Ngày Canh Tuất` nằm trọn vẹn trên **1 dòng duy nhất** ở `1440px–1920px` (0 chữ Địa Chi mồ côi!).
- Trong cột trái `.alt-ngay-date`: căn bố cục gọn, thêm đường kẻ chỉ mảnh dưới thứ trong tuần để cột số ngày dương cân đối, không bị lọt thỏm giữa hai khoảng trống trên–dưới.

### 2.6 Hạng mục `13G` · Cân Đối Tuyệt Đối Bố Cục 2 Cột Trang `/xem-tuoi`
**Tệp sửa:** `web/src/components/lich/TrangXemTuoi.tsx` (L35–45 & L88–215), `web/src/styles/alt.css` (L955–1017).

- **Xóa mảng trống ~700px dưới cột trái:**
  - Giữ hàng trên 2 cột hoặc 3 cột cân chiều cao, và cho **Thẻ `04 · Gợi ý tuổi xông đất` chiếm trọn chiều ngang 2 cột (`grid-column: 1 / -1` trên `>= 880px`)**, đồng thời đổi danh sách `.alt-xd-list` bên trong thẻ `04` thành **lưới 2 cột (`grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px`)**!
  - Kết quả: Thẻ `01` (Bản mệnh nạp âm), Thẻ `02` (Sao hạn & Thái Tuế) và Thẻ `03` (Tuổi làm nhà: Tam Tai, Kim Lâu, Hoang Ốc) có thể xếp thành **hàng 3 cột đều tăm tắp (`grid-template-columns: repeat(3, minmax(0, 1fr))` trên `>= 1024px`)** ở tầng trên, và tầng dưới là **Thẻ `04` (Gợi ý tuổi xông đất) full-width chia 2–4 cột bên trong**! Vừa giữ đúng `count('.alt-xt-card') === 4` cho bài kiểm `kiem_cong_cu_muc3.mjs` L46, vừa cân đối hoàn hảo 100%, không còn bất kỳ mảng trống lệch cột nào!
- **Bỏ lặp thông tin sát nhau ở đầu trang:** Đổi `phuPhai` trên `TieuDeCongCu` của `/xem-tuoi` thành thẻ tóm tắt nhanh **Vận năm đang xem** (ví dụ: `NĂM XEM {namXem} ({kq.canChiNamXem}) · {kq.tuoiMu} TUỔI MỤ` + trạng thái nhanh Thái Tuế / Tam Tai) thay vì lặp lại y chang hình con ngựa + `Canh Ngọ · Lộ Bàng Thổ` của thẻ `01` ngay bên dưới.

### 2.7 Hạng mục `13H` · Lưới `3×2` Bát Tự, Chi Tiết Mobile `390px`, Nút Nổi & Chân Trang
**Tệp sửa:** `web/src/styles/bat-tu.css`, `web/src/styles/alt-trang-chu.css`, `web/src/styles/alt.css`.

1. **Lưới 6 thẻ tính cách Nhật chủ Bát Tự (`bat-tu.css` L287):**
   - Đổi `.bt-nc-net` từ `repeat(auto-fill, minmax(220px, 1fr))` (gây ra cảnh hàng 1 có 4 thẻ, hàng 2 có 2 thẻ hở trống nửa phải ở khổ `1080px`) sang **`grid-template-columns: repeat(3, minmax(0, 1fr))` trên `@media (min-width: 820px)`** (6 thẻ xếp `3 × 2` vuông vắn tuyệt đối!), `repeat(2, minmax(0, 1fr))` ở `540px–819px`, và `1fr` ở `< 540px`.
   - Căn `.bt-nc-card` `align-items: start` (với `padding-top` nhẹ cho `.bt-nc-an`) để ấn tròn chữ Hán Nhật chủ đứng đĩnh đạc ngang tầm tiêu đề thay vì trôi lơ lửng ở giữa.
2. **Thanh Hoàng Đạo 24 Tiết Khí trên Mobile `< 480px` (`alt-trang-chu.css` L371–373):**
   - Hiện tại `7` mục chia `repeat(4, 1fr)` làm hàng 2 còn 3 mục để trống 1 ô bên phải.
   - Đổi trên `@media (max-width: 639px)`: cho `.ecliptic-bar ul` hiển thị dạng dải ngang gọn hoặc ẩn 2 mục rìa xa nhất bằng CSS (`.ecliptic-bar li:first-child, .ecliptic-bar li:last-child { display: none }` chỉ trên `< 480px`, giữ nguyên 7 thẻ `<li>` trong DOM để `kiem_standalone_alt.mjs` L26 `assert.equal(await trang.locator(".ecliptic-bar li").count(), 7)` luôn đạt!) rồi chia **`grid-template-columns: repeat(5, minmax(0, 1fr))`** — 5 tiết khí đối xứng hoàn hảo quanh tiết hiện tại ở chính giữa (2 tiết trước · **Tiết hiện tại** · 2 tiết sau) trên đúng 1 hàng ngang sạch đẹp!
3. **Ô canh giờ hiện tại trên Mobile & Nút Công cụ nổi:**
   - Trong `.alt-home .alt-gio-o.is-now::after` (`alt-trang-chu.css` L285–288): trên `< 768px`, thu nhỏ chấm đỏ còn `5×5px` đặt gọn ở `top: 4px; left: 4px` để không ép lệch chữ tên giờ (`Hợi`, `Thân`).
   - Trên `< 768px`, thu gọn nhẹ `.cc-pill-ngang` và `.cc-len-dau` (cao `40px` kèm vùng chạm mở rộng `::after` `44×44px`, nền kính mờ thanh lịch, neo sát `right: 10px; bottom: max(10px, env(safe-area-inset-bottom))`) để giảm diện tích che phủ khi cuộn đọc lá số.
4. **Chân trang (`alt.css` L170–186):**
   - Ẩn hoặc đổi `.alt-ft-thoi` (viên gạch chữ nhật đen `24×8px` nằm đè mép trên Footer trông như lỗi render) thành hình thoi vàng kim nhỏ `7×7px` xoay `45°` tinh tế hoặc gỡ bỏ hẳn để đường chỉ vàng `1px` đầu Footer liền mạch sạch sẽ.
   - Căn `align-items: flex-start` cho `.alt-ft-brand` trên mobile để ấn đỏ `問天` thẳng hàng đẹp với dòng tiêu đề `Vấn Thiên Các`.

---

## 3. Hạng Mục `13I` · Bộ Kiểm Định `kiem_r13.mjs`, 12 Cổng Kiểm & Bộ Ảnh Nghiệm Thu R13

1. **Cập nhật `xuat_standalone_alt.mjs` & `kiem_standalone_alt.mjs`:**
   - Gỡ mọi tham chiếu tới `.tb-dung` trong `xuat_standalone_alt.mjs` (L776, L1139–1147) — thay bằng lắng nghe click trên `.tb-tam-btn` để lật qua 3 mặt `tbDefaultFaces[0..2]` khi không có con giáp nào đang được ghim (`tbPin === null`).
   - Đảm bảo `kiem_standalone_alt.mjs` chạy xanh 100% ở cả `390px` và `1440px` × `sang/toi` trên cả Chromium lẫn WebKit.
2. **Viết & chạy cổng kiểm chuyên biệt `web/scripts/kiem/kiem_r13.mjs`:**
   - **Kiểm Thiên Bàn mới:**
     - Khẳng định `.tb-dung` đã xóa sạch (`count === 0`).
     - Khẳng định `.tb-tam` có `getComputedStyle(el).borderRadius === "50%"` (hoặc giá trị pixel bằng đúng `width / 2`) trên **CẢ `1440px` LẪN `390px` Mobile**!
     - Khẳng định `.tb-nut-in` không còn lặp chữ tên Địa Chi (`innerText.trim() === ""`), nhưng `.tb-nut` vẫn có `aria-label` đầy đủ và kích thước vùng chạm `>= 44×44px`.
     - Khẳng định vòng chữ Triện và vòng `.tb-cc` có cùng `animationDuration` và cùng `animationDirection` (quay đồng bộ `1:1`).
     - Khẳng định bấm vào `.tb-tam-btn` ở trạng thái mặc định đổi được qua đủ 3 mặt thông tin (`Nhật ấn hôm nay` → `Trực` → `Canh giờ hiện tại`).
     - Khẳng định bấm/rê vào 1 con giáp làm `.tb-ban` tự động `paused` (`animationPlayState === "paused"`), huy hiệu đó nhận nền Đỏ Chu Sa và sinh đủ tia hội tụ + Tam hợp/Xung chiếu.
   - **Kiểm 8 lỗi toàn trang đã sửa dứt điểm:**
     - Trên `/tu-vi` và `/bat-tu` ở `1440×900`: mọi phần tử chữ bên trong `.alt-hb-card` (`.c-top b`, `.c-sao`, `.alt-hb-tuhoa span`, `.alt-hb-tang`) đều có **`scrollWidth <= clientWidth + 1`** (**0 chữ bị cắt `...`!**), và 3 ô input hàng đầu của `#nhap-lieu` trên `/bat-tu` có cùng tọa độ `top` (`|top1 - top3| <= 1px`).
     - Trên `/tu-vi` (lá số mẫu): `.an-menh` không còn xuất hiện thừa (`count === 0`), `.an-than` có chữ `"Thân"` rõ nghĩa, và trong `.tvls-diep .tutru`, trụ `Ất Dậu` có 2 chữ mang 2 màu `computedStyle.color` khác nhau đúng hành Mộc vs Kim!
     - Trên `/chon-ngay-tot` ở `1680px`: chiều cao của mọi `.alt-ngay-cc` đều nằm trên 1 dòng duy nhất (`height < 28px`, 0 rớt dòng chữ Địa Chi mồ côi).
     - Trên `/xem-tuoi` ở `1440px`: thẻ thứ 4 (`.alt-xt-card:nth-child(4)`) trải rộng hết khung lưới (`width >= 1100px`) và chênh lệch chiều cao các thẻ hàng trên `<= 40px`.
     - Trên `/bat-tu` (lá số giả) ở `1440px`: 6 thẻ `.bt-nc-net-item` xếp đúng 3 cột × 2 hàng (3 thẻ đầu cùng `top`, 3 thẻ sau cùng `top`).
3. **Khắc phục lỗi trắng xóa đoạn cuối ảnh chụp full-page Bát Tự (`alt_*_bat_tu_full.png`):**
   - Do trang Bát Tự chế độ Đọc liền dài `> 16.384px` vượt giới hạn một số GPU texture tile khi chụp `fullPage: true` một phát từ đỉnh trang, trong script chụp ảnh đa khổ hãy cuộn mồi từ đầu tới cuối trang hoặc chụp ghép dải / tắt `backdrop-filter` tạm thời khi vượt `16.000px` để tệp `alt_1440_sang_bat_tu_full.png` và `alt_390_sang_bat_tu_full.png` hiển thị đầy đủ tới tận Footer, **0 vùng trắng rỗng**.
4. **Chạy đủ 12 cổng kiểm toàn dự án (Chromium + WebKit tại cổng `3100`) và lưu bộ ảnh kiểm mắt vào `docs/thiet_ke/anh_mau_lam_ngoc/r13/`:**
   - `01-hero-mac-dinh-1440-{sang,toi}.jpg` & `01b-hero-mobile-390-{sang,toi}.jpg` (thấy rõ Thiên Bàn Lam Băng Tinh Hà 2 tầng đồng tâm tròn cả PC lẫn Mobile, 12 nút trắng viền lam không lặp chữ, chữ Triện vàng glow sắc nét).
   - `02-hero-chon-ngo-1440-{sang,toi}.jpg` & `02b-tam-nhat-an-mat2-1440-sang.jpg` (thấy rõ nút Ngọ hóa Đỏ Chu Sa + vệt sáng vàng hội tụ từ viền vào icon Ngọ, và mặt 2 của Tâm Nhật Ấn).
   - `03-song-quyen-net-khac-1680-{sang,toi}.jpg` (thấy rõ tranh bìa Song Quyển thủy mặc mềm mượt và bộ icon `NetKhac` ấn khắc mới).
   - `04-la-so-menh-diep-1440-{sang,toi}.jpg` & `04b-menh-diep-can-canh-sang.jpg` (thấy rõ huy hiệu `Thân`, bỏ `[M]` thừa, Tứ Trụ Mệnh Điệp tô riêng màu từng chữ Can/Chi).
   - `05-chon-ngay-khong-rot-chu-1680-sang.jpg` & `05b-xem-tuoi-can-cot-1680-sang.jpg`.
   - `06-hero-la-mau-khong-cat-chu-tuvi-1440-sang.jpg` & `06b-hero-la-mau-khong-cat-chu-battu-1440-sang.jpg`.
   - `07-bat-tu-luoi-3x2-1440-sang.jpg`.

Cập nhật đầy đủ số đo, mã băm SHA-256 của `alt_thien_ban_standalone.html` và liên kết ảnh vào Mục 7 của [KE_HOACH_REDESIGN_LAM_NGOC.md](KE_HOACH_REDESIGN_LAM_NGOC.md), chuyển `R13` sang `CHỜ RÀ SOÁT` để **Antigravity** nghiệm thu mắt lượt cuối.
