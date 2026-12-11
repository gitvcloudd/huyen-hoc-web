# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R14
## Hệ Thống Phối Màu `60–30–10` (Thoát Xanh Toàn Tập), Tái Cân Đối Hình Học 7 Trang Con, Sửa Dứt Điểm Lỗi `P0–P2` & Chuẩn Hóa Thuật Ngữ Giao Diện

> **Đã thay phần bảng màu `14A` và bổ sung bản vá duyệt mắt (11/12/2026):** Vương Nguyễn từ chối tông ngà vàng / nâu bùn (`#F5F1E8`, `#F6ECD8`, `#252017`) và chốt chuyển sang **Phương án A · Bạch Sứ & Ngân Thạch** kèm **Màu chữ Cách 1**, đồng thời mở gói **`R14.1`** để Codex thi công thay màu và vá 8 lỗi duyệt mắt R14. Chi tiết thi công tại [KE_HOACH_R14_1_THI_CONG.md](KE_HOACH_R14_1_THI_CONG.md).

> **Vai trò thực thi:** **Codex / ChatGPT** thi công trọn vẹn gói `R14` trên nhánh `redesign-lam-ngoc` (trực tiếp trên nền `R13` đã chốt `ĐẠT`). **Chưa commit hoặc gộp vào `main`.**
> **Vai trò kiểm định & tinh chỉnh cuối:** **Antigravity** kiểm định độc lập toàn bộ mã nguồn, bộ ảnh chụp `Sáng/Tối` của cả 7 trang con ở Desktop (`1440px`/`1680px`) & Mobile (`390px`), đủ 12 cổng kiểm + `kiem_r14.mjs` và trực tiếp tinh chỉnh cuối trước khi chuyển sang `R15` (đại tu tiếng Việt Bát Tự xem ngay).
> **Bất biến tuyệt đối (xem `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` §6):**
> 1. **KHÔNG ĐỤNG** vào Thiên Bàn 2 tầng *Lam Băng Tinh Hà* trên trang chủ `/` (hạng mục `13A` đã chốt chuẩn).
> 2. **KHÔNG SỬA** `engine/`, `goi_bat_tu/`, `luan/bat_tu/loi/*.yaml`, `luan/bat_tu/ghep/*`, `luan/tu_vi/*` (nội dung luận nền Bát Tự thuộc gói `R15` do Antigravity làm riêng).
> 3. **KHÔNG GHI** khóa API hay `MA_VAO_TRANG` vào tệp; tuyệt đối không dùng dữ liệu 3 ca thật `goi_bat_tu/3_ca_mau_R12.0/` trong ảnh hay kiểm thử.
> 4. Mọi biến màu trong `alt-theme.css` và `ngu-hanh.css` được `kiem_tuong_phan.mjs` đọc tĩnh **bắt buộc viết bằng mã `#RRGGBB` 6 ký tự thuần** (không viết `rgb()`/`hsl()`/`oklch()` vào các token cơ sở đo tương phản tĩnh).
> 5. Chữ giao diện phải sạch tiếng Việt theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`, đạt `lint_chu.py` `0` lỗi chặn.

---

## Tóm Tắt 5 Hạng Mục Bắt Buộc Hoàn Tất Ở `R14`

1. **`14A` · Hệ thống Phối màu `60–30–10` & Tái cân đối Hình học 7 Trang Con (`alt-theme.css`, `alt.css`, `alt-tu-vi.css`, `bat-tu.css` + TSX 7 trang con):** Giữ Lam Ngọc làm khung thương hiệu (`30%`), chuyển toàn bộ mặt đọc & hơn 35 hộc lồng bên trong thẻ sang trắng sứ ấm / giấy ngà (`60%`), dùng Hổ Phách / Chu Sa / Ngọc Bích / 5 sắc Ngũ Hành đúng vai trò (`10%`); sửa dứt điểm hộp ngày kéo dài ở `/chon-ngay-tot` sang tờ lịch vuông số ngày lớn `42–46px`, đảo tương phản giờ Hoàng đạo > Hắc đạo ở `/lich-van-nien`, bung lưới `6` thẻ `.bt-nc-net` hết bề ngang ở `/bat-tu`, phục hồi tương phản trạng thái chọn ở `Nam / Nữ` và `Dương / Âm`, nén thanh công cụ mobile `390px`.
2. **`14B` · Chặn dứt điểm 3 lỗi nghiêm trọng `P0`:** Sửa ghi đè nhầm `maSua` trong `FormMonRieng.tsx` + thêm nút xóa trắng lập người mới; chuẩn hóa `Mùng 1..10` / `Ngày 11..30` qua hàm dùng chung `nhanNgayAm()`; sửa hỏng bản in Bát Tự (`setTimeout 800ms`) + bảo vệ in/PNG Tử Vi & Bát Tự + lọc `"Lá số giả"` trong `lib/in.ts`.
3. **`14C` · Hoàn thiện 14 lỗi `P1` trên `/tu-vi`, `/bat-tu`, Tiện ích & Khung dùng chung:** Giữ phút lẻ `00–59` cho Bát Tự; tách nhãn `Nơi sinh` vs `Múi giờ`; `Ẩn ngày sinh` chỉ che tên và ngày sinh (không làm mờ cả Mệnh Điệp) và ăn vào PNG; bấm 4 ô Tứ Hóa luôn mở `PopoverSao`; `useId()` cho `<marker>` trong `KhoiNguHanh.tsx`; sửa nhảy `#bt-sec-van`, `dvNow === -1`, đưa khối kết vào PDF và chỉnh đúng số liệu Hero (`4.127` / `145`); mở rộng năm sinh tới `2026+`; sửa UX `/lich-van-nien`, xác nhận 2 bước xóa hết `/ho-so`, rút gọn đầu trang `/vao`, cập nhật chính xác `/phuong-phap` & chân trang; sửa menu di động `ThanhDau.tsx`, nâng cấp `HoiAI.tsx` (chống gửi kép, render đậm/danh sách sạch không lộ `**`, xóa cuộc trò chuyện), giới hạn `KhaiMon` chỉ chạy ở `/`, sửa hiển thị `"Chưa rõ giờ"` trong `ThanhCongCuNoi.tsx`.
4. **`14D` · Chuẩn hóa Thuật ngữ Giao diện (`vi.ts` + UI), Nâng cao `P2` & Dọn Mã Chết:** Áp dụng đúng 100% các tên gọi Vương Nguyễn đã chốt (**`Hỷ thần`/`Hỷ`**, **`Xem ngay`/`Luận sâu`** không mở ngoặc AI, **`Đại vận & lưu niên`**, **`Thập thần`**, **`theo hành:`**); bổ sung ScrollSpy mục lục Đọc liền mạch và chú giải `TERM` chạm được trên mobile; xóa 5 tệp CSS chết (`site.css`, `styles/pa4/*`), ~200 dòng CSS chết, component `DaLap`/`DanhSachDaLap` thừa (tách `useDanhSach` sang `lib/use-ho-so.ts`), dọn code thừa trong `lib/tuvi/luan.ts`, gộp observer cuộn.
5. **`14E` · Cập nhật bài kiểm bị ảnh hưởng, viết `kiem_r14.mjs`, chạy đủ 12 cổng kiểm, xuất lại HTML ngoại tuyến và chụp bộ ảnh nghiệm thu `docs/thiet_ke/anh_mau_lam_ngoc/r14/`.**

---

## 1. Đặc Tả Chi Tiết `14A` · Hệ Thống Phối Màu `60–30–10` & Hình Học 7 Trang Con

### 1.1 Kiến trúc Token `60–30–10` trong `web/src/styles/alt-theme.css`

**Nguyên tắc cốt lõi:** Khung trang giữ chất Lam Ngọc (`30%`), nhưng **mọi thẻ đọc và hộc lồng bên trong thẻ không được lặp lại nền xanh lạnh `--bg` / `--soft`** (`60%` mặt sứ ấm & giấy dó ngà); màu sắc nổi (`10%`) chỉ dành cho ngữ nghĩa thực (Hoàng đạo, Cát/Hung, Dụng/Hỷ/Kỵ, 5 hành Ngũ Hành, trạng thái đang chọn).

**Gộp 3 khối `[data-theme="sang"]` và 3 khối `[data-theme="toi"]` đang bị tách rời trong `alt-theme.css` thành đúng 1 khối gọn cho mỗi chế độ**, với bảng giá trị đã kiểm toán WCAG (`>= 5,37:1` cho mọi chữ và `>= 3,64:1` cho mọi nét/viền):

#### Chế độ Sáng (`[data-theme="sang"]`)
- **Giữ nguyên 30% khung Lam Ngọc:**
  - `--bg: #DCEAF1; --bg-tb: #DCEAF1; --bg-2: #CFE1EB; --tb-nen-2: #CFE1EB; --nen-mep: #C4DAE6; --bg-rgb: 220,234,241;`
  - `--c-btn-dark: #134057; --c-btn-dark-fg: #FAFDFE; --jade: #1F647D; --indigo: #0F3145;`
  - Toàn bộ màu chữ `--ink: #0E2433; --ink2: #284354; --ink3: #3E5869;`, màu nhấn `--son: #A62B20; --gold: #C08E40; --gold-ink: #6E4A10; --ngoc: #155C40;` và 5 màu Ngũ Hành trong `ngu-hanh.css` giữ nguyên.
- **Đổi 60% mặt đọc & thêm tầng hộc lồng trung tính ấm (thuần `#RRGGBB`):**
  ```css
  --card: #FCFBF8;
  --paper: #FCFBF8;
  --raise: #FFFFFF;
  --c-card-bg: #FCFBF8;
  --mat-su: rgba(252,251,248,.94);
  --soft: #EFECE3;
  --well: #F5F1E8;
  --well-2: #EDE7DC;
  --well-warm: #F6ECD8;
  --rule-warm: #DED6C8;
  --c-card-edge: #C9D8E0;
  --c-tag-bg: #EFECE3;
  --c-tag-fg: #0E2433;
  --c-tuan-bg: #F5F1E8;
  --c-tuan-fg: #6E4A10;
  --c-seg-track: #EAE5DA;
  --c-seg-on: #FFFFFF;
  --c-seg-on-fg: #0E2433;
  --c-seg-edge: #D5CCB9;
  --c-pick-bg: #F5ECD8;
  --c-pick-edge: #9E7224;
  --c-pick-fg: #0F3145;
  ```
  *(Lưu ý: `--c-pick-edge: #9E7224` có tương phản `>= 4,15:1` trên `#FCFBF8` và `>= 3,67:1` trên `#F6ECD8`, đạt chuẩn WCAG 1.4.11.)*

#### Chế độ Tối (`[data-theme="toi"]`)
- **Giữ nguyên 30% trời đêm & chữ sáng:**
  - `--bg: #0D141C; --bg-tb: #0D141C; --bg-2: #111A24; --tb-nen-2: #111A24; --nen-mep: #08111B;`
  - `--ink: #EAECEF; --ink2: #BCC6D0; --ink3: #9FB0C0; --gold: #D8B46A; --gold-ink: #EAD096; --gold-hi: #EAD096;`
- **Đổi mặt thẻ & hộc lồng về đá mực trung tính (không tụt hố `#0D141C` trong thẻ):**
  ```css
  --card: #141D26;
  --paper: #141D26;
  --raise: #1C2632;
  --c-card-bg: #141D26;
  --mat-su: rgba(20,29,38,.94);
  --soft: #1B232C;
  --well: #19212A;
  --well-2: #202934;
  --well-warm: #252017;
  --rule-warm: #2E3640;
  --c-card-edge: #263340;
  --c-tag-bg: #1B232C;
  --c-tag-fg: #EAECEF;
  --c-tuan-bg: #202934;
  --c-tuan-fg: #EAD096;
  --c-seg-track: #101720;
  --c-seg-on: #232E3B;
  --c-seg-on-fg: #EAECEF;
  --c-seg-edge: #2E3845;
  --c-pick-bg: #272218;
  --c-pick-edge: #D8B46A;
  --c-pick-fg: #F3DFAC;
  ```

- **Quy chuẩn `color-mix()` & Forced Colors (`Modern Web Guidance`):**
  - Mọi biểu thức pha màu trung tính mới hoặc chỉnh sửa dùng `color-mix(in oklab, ...)` thay vì `in srgb` (tránh pha đục và tránh lỗi Chromium trên `in oklch` với màu trung tính).
  - Giữ màu đặc dự phòng và viền rõ trên các trạng thái chọn để chế độ in (`@media print`) và Windows High Contrast (`forced-colors`) vẫn đọc rõ.
- **Thanh đầu dùng chung (`alt.css`):**
  - `.alt-nav-tiet` (L101) và `.alt-cta-cnt` (L116): đổi `background: var(--soft)` → `background: var(--well); border-color: var(--rule-warm);`.

---

### 1.2 Sửa chi tiết từng Trang Con (Phối màu + Hình học)

#### A. `/chon-ngay-tot` (`TrangChonNgayTot.tsx`, `alt.css`) — TRỌNG TÂM GÓP Ý CỦA NGƯỜI DÙNG
1. **Tái cấu trúc cột ngày `.alt-ngay-date` từ dải dọc gầy sang Tờ lịch vuông số lớn:**
   - **Desktop (`>= 768px`):**
     - `.alt-ngay-item`: đổi `grid-template-columns: 136px minmax(0, 1fr); align-items: start; gap: 20px;` (KHÔNG dùng `align-items: stretch` để ô ngày không bị kéo rỗng cao ~365px!).
     - `.alt-ngay-date`: là một **tờ lịch xé vuông vức** nằm gọn đầu cột trái (`align-self: start; width: 136px; padding: 12px 10px 14px; border-radius: 8px; border: 1px solid var(--rule-warm); border-top: 3.5px solid var(--gold); background: var(--well);`).
     - Cấu trúc bên trong `.alt-ngay-date` (bỏ dòng âm lịch lặp vốn đã hiện ngay ở cột phải):
       - Hàng 1 `.alt-ngay-thu`: `Thứ Ba` (`font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--ink2); padding-bottom: 6px; border-bottom: 1px solid var(--rule-warm); width: 100%;`).
       - Hàng 2 `.alt-ngay-so`: **chỉ hiện số ngày `01`, `02`... kích thước lớn** (`font-family: var(--f-disp); font-size: 44px; font-weight: 700; line-height: 1; margin: 6px 0 4px; font-variant-numeric: tabular-nums;`).
       - Hàng 3 `.alt-ngay-thang`: `Tháng 12 · 2026` (`font-size: 12px; font-weight: 600; color: var(--ink3); white-space: nowrap;`).
   - **Màu tờ lịch & số ngày đồng bộ đúng 3 mức Cát–Hung (xóa cảnh thẻ xanh `Rất thuận` vẫn dùng số đỏ Chu Sa!):**
     - `.muc-rat-thuan .alt-ngay-date`: `border-top-color: var(--ngoc);` và `.alt-ngay-so { color: var(--ngoc); }`
     - `.muc-can-nhac .alt-ngay-date`: `border-top-color: var(--gold);` và `.alt-ngay-so { color: var(--ink); }` (Tối: `var(--gold-hi)`)
     - `.muc-nen-tranh .alt-ngay-date`: `border-top-color: var(--son);` và `.alt-ngay-so { color: var(--son); }`
   - **Mobile (`<= 767px`):** `.alt-ngay-item { grid-template-columns: minmax(0, 1fr); }`, `.alt-ngay-date` xoay ngang gọn `display: flex; flex-direction: row; align-items: baseline; justify-content: space-between; width: 100%; padding: 10px 14px;`, `.alt-ngay-thu { border-bottom: 0; padding-bottom: 0; width: auto; }`, `.alt-ngay-so { font-size: 28px; margin: 0; }`.
2. **Thoát xanh toàn bộ phần còn lại của `/chon-ngay-tot`:**
   - `.alt-muc-pill.is-can-nhac`: `background: var(--well-warm); color: var(--gold-ink); border: 1px solid var(--vien-kim);`
   - `.alt-ngay-meta span`: `background: var(--well); border: 1px solid var(--rule-warm); color: var(--ink2);`
   - `.alt-viec-han`: mặc định `background: var(--well); color: var(--gold-ink);`; khi chọn `[aria-pressed="true"]`: nút dùng `background: var(--well-warm); border-color: var(--c-pick-edge); box-shadow: inset 0 2px 0 var(--c-pick-edge), 0 8px 18px -12px var(--shadow-2);` và `.alt-viec-han` dùng `background: var(--c-btn-dark); color: var(--c-btn-dark-fg);`.

#### B. `/lich-van-nien` (`TrangLichVanNien.tsx`, `BangLichNgay.tsx`, `alt.css`)
1. **Lịch ngày & 12 canh giờ:**
   - Đảo đúng bậc thị giác: `.alt-gio-o` (Hắc đạo) đổi từ `background: var(--bg)` → `background: var(--well); border-color: var(--rule-warm);`; `.alt-gio-o.is-hd` (Hoàng đạo) đổi từ `var(--card)` → `background: var(--well-warm); border-color: var(--gold);` để 6 giờ tốt ấm sáng hơn hẳn 6 giờ Hắc đạo!
   - `.alt-lich-top`: cân tỷ lệ `grid-template-columns: minmax(250px, .64fr) minmax(0, 1.36fr); gap: 28px;` và thêm `border-right: 1px solid var(--rule-warm); padding-right: 24px;` cho `.alt-lich-am` trên desktop (`>= 768px`) để đóng gọn khoảng trống giữa.
   - Bổ sung chấm tròn `8px` mang màu Ngũ Hành (`--nh-*-v`) cạnh **Nạp âm** và **Sao 28 tú** trong `BangLichNgay.tsx` (dùng mapping hành `Mộc/Hỏa/Thổ/Kim/Thủy` → `data-h`).
2. **Lịch tháng:**
   - `.alt-cal-cell`: đổi từ `background: var(--bg)` → `background: var(--raise); border-color: var(--rule-warm);`; `.alt-cal-cell.is-out` dùng `background: var(--well); opacity: .62;`.
   - **Triệt lỗi vạch xanh dính trên ô `Hôm nay + Đang chọn` (`alt.css` L833–834):** Đặt `.alt-cal-cell.is-today { border-color: var(--c-pick-edge); background: var(--well-warm); box-shadow: inset 2.5px 0 0 var(--c-pick-edge); }` và `.alt-cal-cell.is-sel { border: 2px solid var(--son); background: var(--son-s); box-shadow: none; }` (đặt `.is-sel` SAU `.is-today` để thắng sạch `box-shadow`!).
   - Bố cục thoáng trên desktop (`>= 768px`): số dương `.alt-cal-d` (`21px`) góc trên-trái, số âm `.alt-cal-a` neo góc trên-phải (dùng 1 hàng `.alt-cal-row` flex `justify-content: space-between`), Can Chi + chấm Hoàng đạo nằm ở phần thân, nhãn Tiết khí `.alt-cal-tk` nền `--well-warm` bo tròn nhỏ nằm đáy ô.
3. **Tab Đổi ngày:**
   - `.alt-doi-inputs select`: đổi `background-color: var(--bg)` → `background-color: var(--raise);`.
   - `.alt-doi-res`: đổi `background: var(--bg)` → `background: var(--well-warm); border-color: var(--vien-kim); border-left: 3.5px solid var(--gold);`.
4. **Thanh 3 tab chế độ trên Mobile (`<= 767px`, `alt.css` L1477–1485):**
   - Bỏ quy tắc `.alt-subtabs button:first-child { grid-column: 1 / -1 }`; đổi sang `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px;` (`font-size: 12.5px; padding: 6px 4px; line-height: 1.2;`, dùng nhãn gọn trên nút 1 `"Lịch ngày"` hoặc cho xuống dòng cân giữa 2 dòng, đảm bảo vùng chạm `>= 44px`).

#### C. `/xem-tuoi` (`TrangXemTuoi.tsx`, `alt.css`)
1. **Tô đúng 5 màu Ngũ Hành & thoát xanh cho 8 thẻ xông đất + ghi chú:**
   - `.alt-xd-item`: đổi `background: var(--bg)` → `background: var(--well); border: 1px solid var(--rule-warm); border-left: 3.5px solid var(--hv, var(--gold));`, gắn `data-h={MA_HANH_MAP[x.hanh]}` (từ `napAm` hoặc thêm trường `hanh` vào item `xongDat` trong `xem-tuoi.ts`) để viền trái và nhãn `.alt-xd-top small` hiện đúng 5 màu Ngũ Hành (`--nh-*-v` / `--nh-*-d`).
   - `.alt-note-box`: đổi `background: var(--soft)` → `background: var(--well-warm); border-color: var(--gold);`.
   - `.alt-xt-zodiac`: đổi `background: var(--bg)` → `background: var(--well-warm); border-color: var(--vien-kim);`.
2. **Cân trục ngang 3 thẻ trên (`alt.css` L1822 & `TrangXemTuoi.tsx`):**
   - Thẻ 03: rút tiêu đề `<h2>` xuống 1 dòng gọn **`Tuổi làm nhà`** (chuyển `Tam Tai · Kim Lâu · Hoang Ốc` vào dòng phụ `<p className="alt-xt-lead">` nhỏ ngay dưới `h2`, hoặc vào eyebrow `03 · LÀM NHÀ & AN CƯ`) để `h2` cả 3 thẻ đầu thẳng hàng nhau trên desktop.
   - Thẻ 01: thêm 1 dòng tóm gọn Ngũ hành tương tác với năm xem dưới `<dl className="alt-kv">` (ví dụ quan hệ giữa hành bản mệnh và hành năm xem) để chiều cao Thẻ 01 cân đầy với Thẻ 02 & Thẻ 03.

#### D. `/ho-so` & Cụm điều khiển chọn toàn site (`TrangHoSo.tsx`, `FormMonRieng.tsx`, `alt.css`)
1. **Sửa dứt điểm lỗi mất phân biệt trạng thái chọn ở `.alt-seg` (`Nam / Nữ`) & `.bt-lich-sw` (`Dương / Âm`):**
   - `.alt-seg` & `.bt-lich-sw`: nền rãnh `background: var(--c-seg-track); border: 1px solid var(--c-seg-edge);`.
   - Nút đang chọn `[aria-pressed="true"]`: `background: var(--c-seg-on); border: 1px solid var(--c-pick-edge); color: var(--c-pick-fg); font-weight: 700; box-shadow: 0 2px 6px var(--shadow);` (Tối: `background: var(--c-pick-bg); border-color: var(--gold); color: var(--gold-hi);`). Nút chưa chọn giữ nền `transparent`, chữ `var(--ink2)` — bảo đảm nhìn phát thấy ngay đang chọn `Nam` hay `Nữ`, `Dương` hay `Âm` ở cả Sáng lẫn Tối!
2. **Thoát xanh & phân cấp hành động trên `/ho-so`:**
   - `.alt-hs-search input`: `background: var(--raise);` (trắng sạch giống mọi input khác).
   - `.alt-hs-item`: `background: var(--well); border-color: var(--rule-warm);`.
   - `.alt-hs-box :is(.ds-bao, .ds-chan, .alt-empty)`: `background: var(--well-warm); border-color: var(--rule-warm);`.
   - `.alt-hs-tools`: nâng nút **`+ Tạo hồ sơ mới`** lên `.alt-btn-pri`; gắn class `.is-danger` cho **`Xóa danh sách`** (`color: var(--son); border-color: rgba(var(--son-rgb), .38);`).
   - Mobile `.alt-hs-act` (`<= 767px`, `alt.css` L1532 & L1631): dùng `display: grid; grid-template-columns: 1fr 1fr; gap: 6px;` cho hàng 1 (`Tử Vi → | Bát Tự →`), còn hàng 2 tách gọn `[Sửa]` (chiếm rộng) + `[×]` (`44px`) bằng 1 wrapper hoặc `grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);` với `.alt-hs-act-sub { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) 44px; gap: 6px; }` — xóa sạch khoảng trống hụt góc dưới-phải trên `390px`!

#### E. `/phuong-phap` (`phuong-phap/page.tsx`, `alt.css`)
- `.alt-pp-card`: hưởng mặt trắng sứ ấm `--card`, vạch phân mục `.alt-pp-sec { border-top-color: var(--rule-warm); }`.
- `.alt-pp-tags li` và `.alt-pp-ver-box`: đổi `background: var(--bg)` → `background: var(--well); border-color: var(--rule-warm);`.
- `.alt-pp-card code`: đổi `background: var(--soft)` → `background: var(--well-2);`.

#### F. `/tu-vi` (`DauTrang.tsx`, `TrangTuVi.tsx`, `alt.css`, `alt-tu-vi.css`)
1. **Màn nhập liệu & Lá mẫu:**
   - `.alt-hb-tuhoa` (4 ô Tứ Hóa đáy lá mẫu): tô nền tint ngữ nghĩa đồng bộ lá số thật (`.is-loc { background: var(--green-s); border-color: color-mix(in oklab, var(--green) 32%, var(--rule-warm)); }`, `.is-quyen { background: var(--purple-s); ... }`, `.is-khoa { background: var(--blue-s); ... }`, `.is-ky { background: var(--son-s); ... }`).
   - `.tv-seal-num`: đổi từ xanh `var(--jade-s)` sang sắc ấm giấy/ấn triện (`background: var(--well-warm); color: var(--son); border-color: var(--gold);`; Tối: `color: var(--gold-hi)`).
   - `.hs-dai-an`: đổi sang `background: var(--well-warm); color: var(--gold-ink); border-color: var(--gold);`; `.hs-dai-chip`, `.hs-dai-link`, `.tbox` đổi `background: var(--bg)` → `background: var(--well); border-color: var(--rule-warm);`.
2. **Kết quả lá số & 13 chương luận:**
   - Đổi `background: var(--bg)` / `var(--soft)` → `background: var(--well); border-color: var(--rule-warm);` cho: `.tutru` (trong Mệnh Điệp), `.vc .cards button`, `.tv-xem-chip`, `.tv-xem-nhay button`, `.tv-tq-item`, `.tv-ai-drawer`, `.chips2 .k`, `.chips2 .c`, `.tv-sao-dl > div`, `.tv-sao-y`, `.tv-sao-hoa` (và các thẻ `.now` trong `.vc .cards button.now` dùng `var(--well-warm)` viền `var(--c-pick-edge)`).
   - **Làm thanh thoát ~65 thanh accordion `details.fold` (`alt-tu-vi.css` L483–489):** đổi `gap: 6px;`, mặc định `background: transparent; border: 1px solid var(--rule-warm); border-radius: 8px;` — khi `[open]` mới tô `background: var(--well);` để bài đọc 13 chương nhẹ mắt, không còn 65 khối hộp nặng lặp lại!
   - **Mobile `390px` `.kq-head-tools` (`alt.css` L1584–1599):** nén cụm công cụ đầu lá số từ 3 hàng (~300px) xuống **2 hàng gọn** (~160px):
     - Hàng 1 `.tl`: 1 hàng 4 cột gọn `grid-template-columns: repeat(4, minmax(0, 1fr));` (`font-size: 12px; padding: 0 4px;`, giữ `min-height: 44px`).
     - Hàng 2: 3 nút (`Xem Bát Tự →`, `Chia sẻ`, `Tải về`) xếp chung 1 hàng `grid-template-columns: repeat(3, minmax(0, 1fr))` (`font-size: 12.5px; padding: 0 6px;`) — tiết kiệm ~130px để lá số hiện cao hơn hẳn trên màn đầu điện thoại!

#### G. `/bat-tu` (`TrangBatTu.tsx`, `KhoiNguHanh.tsx`, `bat-tu.css`)
1. **Bàn Bốn Trụ giấy sớ ngà ấm (`bat-tu.css` L8–26):**
   - Sáng: `--bt-tru-bg: linear-gradient(180deg, #F5EFE2 0%, #FCFBF8 28%, #FCFBF8 100%);`, `--bt-ngay-bg: linear-gradient(180deg, #FAF0EC 0%, #FCFBF8 30%, #FCFBF8 100%);`, `--bt-vien: rgba(163, 120, 48, .28);`, `--bt-xuong: #E5DED0;`.
   - Tối: `--bt-tru-bg: linear-gradient(180deg, #1D242D 0%, #151D26 28%, #131A22 100%);`, `--bt-ngay-bg: linear-gradient(180deg, #2B1D1E 0%, #161F29 30%, #131A22 100%);`, `--bt-vien: rgba(216, 180, 106, .24);`, `--bt-xuong: #222B35;`.
   - *(Áp dụng đồng bộ cho cả lá mẫu 4 trụ `.alt-hb-tru` trên Hero `/bat-tu`.)*
2. **Thẻ Nhật Chủ `.bt-nc-card` — Xóa cột trắng chết & Gán màu ngữ nghĩa 3 chip `Dụng / Hỷ / Kỵ`:**
   - **Hình học Desktop (`bat-tu.css` L261, L287, L681):** Đưa `.bt-nc-net` ra làm con trực tiếp của `.bt-nc-card` (hoặc đặt `grid-column: 1 / -1;` trên `.bt-nc-net` bằng cách tách `.bt-nc-net` ra ngoài `.bt-nc-info` trong `TrangBatTu.tsx`) để **lưới 6 thẻ `3×2` bung rộng 100% chiều ngang thẻ** phía dưới cụm ấn tròn + mô tả — chấm dứt vùng trống dọc bên trái và giúp mỗi thẻ rộng thêm ~30%!
   - **Mobile `<= 767px`:** Thu ấn tròn `.bt-nc-an` về `width: 104px; height: 104px;` (`.bt-nc-han { font-size: 2.6rem; }`) để thông tin Nhật Chủ hiện gọn ngay màn đầu.
   - **Màu sắc:**
     - `.bt-nc-dinhgiong`: `background: var(--well-warm); border-left: 3px solid var(--hd);` (màu hành Nhật Chủ thay vì luôn đỏ/xanh).
     - `.bt-nc-net-item`: `background: var(--well); border-color: var(--rule-warm);`.
     - **3 chip `Dụng / Hỷ / Kỵ` (`.bt-nc-chips`):** gắn class phân biệt `.is-dung` (`background: var(--ngoc-s); border-color: color-mix(in oklab, var(--ngoc) 35%, var(--rule-warm)); color: var(--ngoc);`), `.is-hy` (`background: var(--well-warm); border-color: var(--vien-kim); color: var(--gold-ink);`), `.is-ky` (`background: var(--son-s); border-color: color-mix(in oklab, var(--son) 35%, var(--rule-warm)); color: var(--son);`), giữ chip `Cách cục` trên `var(--well)`.
3. **Thước Đại vận & lưu niên + 11 chương luận (`bat-tu.css`):**
   - Chuyển toàn bộ `background: var(--bg)` / `var(--soft)` sang `background: var(--well); border-color: var(--rule-warm);` cho: `.bt-v`, `.bt-t5`, `.bt-the`, `.bt-nam`, `.bt-k`, `.bt-duc-ket`, `.bt-lap-tru`, `.bt-dang`, `.bt-loi`, `.bt-chua`, `.bt-cs li.chon`, `.bt-dv tr.now`.
   - Chuyển sang `background: var(--well-warm); border-color: var(--vien-kim);` cho các hộp nhấn/callout: `.bt-nh-luuy`, `.bt-mt`, `.bt-nen-ghi`, `.bt-nen-hang`, và ô `.bt-v.now`.
   - Nén `.kq-head-tools` mobile `390px` đồng bộ với `/tu-vi` (2 hàng gọn).

---

## 2. Đặc Tả Chi Tiết `14B` · Chặn Dứt Điểm 3 Lỗi Nghiêm Trọng (`P0`)

### P0-1 · Chặn ghi đè nhầm hồ sơ cũ & thêm nút `"Lập người mới"` (`web/src/components/nhap/FormMonRieng.tsx`)
- **Lỗi hiện tại (L177–184):** Biểu thức trả `maSua` ở cả hai nhánh (`? maSua : maSua || taoMa()`), nên khi người dùng đang mở lá số (hoặc lá số mẫu) rồi cuộn lên nhập ngày sinh người khác và bấm Lập, mã cũ bị tái dùng và ghi đè thẳng lên hồ sơ cũ trong `localStorage` + trộn lịch sử AI/mốc tình cảm!
- **Cách sửa bắt buộc:**
  ```ts
  const ngayMoi = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const khopNguoiCu =
    Boolean(maSua && hoSoDien) &&
    hoSoDien!.d === ngayMoi &&
    hoSoDien!.lich === lich &&
    hoSoDien!.gt === gt;
  const ma = (dangSua && maSua) || khopNguoiCu ? maSua! : taoMa();
  ```
  - Lưu ý: Trên `PhieuTaoHoSo` (`/ho-so`), truyền `dangSua: Boolean(hoSoSua)` vào `useFormSinh` để khi bấm `"Sửa"` một hồ sơ và đổi ngày sinh/giới tính thì cập nhật đúng hồ sơ đó; còn trên `PhieuNhapTuVi` & `PhieuNhapBatTu`, `dangSua` chỉ `true` khi đúng cờ sửa (`#sua=`), còn nhập ngày/giới tính mới khi đang xem lá số khác **luôn sinh mã mới `taoMa()`**!
  - Bổ sung nút phụ gọn **`Lập người mới`** (gọi `f.datTrang()`, chỉ hiện khi đang có dữ liệu `f.maSua || f.d || f.ten`) ở cả `PhieuNhapTuVi` (cạnh nút Lập) và `PhieuNhapBatTu` (cạnh dòng Xem thử mẫu).

### P0-2 · Chuẩn hóa `Mùng 1..10` / `Ngày 11..30` toàn dự án (`lib/lich/lich.ts`, `lib/lich/chon-ngay.ts`, `TrangChonNgayTot.tsx`, `TrangLichVanNien.tsx`)
- Tạo và export hàm dùng chung trong `web/src/lib/lich/lich.ts`:
  ```ts
  export function nhanNgayAm(day: number, vietHoa = false): string {
    if (day <= 10) return `${vietHoa ? "Mùng" : "mùng"} ${day}`;
    return `${vietHoa ? "Ngày" : "ngày"} ${day}`;
  }
  ```
- Cập nhật toàn bộ các điểm ghép chuỗi âm lịch:
  1. `web/src/lib/lich/chon-ngay.ts` L87–88: thay `mùng ${ngay.am.day} âm` → `${nhanNgayAm(ngay.am.day)} âm` (dứt điểm `"mùng 14 âm"`, `"mùng 23 âm"`, `"mùng 27 âm"`!).
  2. `web/src/components/lich/TrangChonNgayTot.tsx` L161: dùng `${nhanNgayAm(ngay.am.day, true)}/${ngay.am.month}...`.
  3. `web/src/components/lich/TrangLichVanNien.tsx` L252: hiển thị `${nhanNgayAm(kqDuongSangAm.ngay.am.day)} tháng ${kqDuongSangAm.ngay.am.month}${...}` (hoặc cập nhật `dinhDangNgayAm` dùng `nhanNgayAm` gọn rõ, tránh thiếu chữ "ngày"/"mùng").

### P0-3 · Sửa hỏng bản in Bát Tự sau 0,8s, bảo vệ in/PNG Tử Vi & lọc `"Lá số giả"` (`lib/in.ts`, `TrangBatTu.tsx`, `TrangTuVi.tsx`)
1. **`web/src/lib/in.ts`:**
   - L21: đổi `tenIn` lọc cả hai tên mẫu mặc định:
     ```ts
     export function tenIn(hs: HoSo, anTen: boolean) {
       return !anTen && hs.ten && hs.ten !== "Lá số mẫu" && hs.ten !== "Lá số giả" ? hs.ten : "";
     }
     ```
   - Export thêm helper `inAnToan(don: () => void, onXong: () => void): () => void` dùng chung cho cả Tử Vi & Bát Tự:
     - Lắng nghe `afterprint` + `window.matchMedia("print")` (`change` khi chuyển từ `true → false`), kèm phòng vệ `focus` sau khi hộp thoại in thực sự đóng (chờ `>= 400ms` sau `window.print()` mới lắng nghe `focus`), **TUYỆT ĐỐI KHÔNG dùng `setTimeout(xong, 800)` tự tháo style khi hộp thoại in đang mở!**
2. **`web/src/components/bat-tu/TrangBatTu.tsx` (L916–938):** Thay đoạn `setTimeout(xong, 800)` bằng `inAnToan(don, onXong)`. Bổ sung trạng thái `dangXuat` (khóa nút tải PNG trong lúc dựng ảnh) và thông báo lỗi nhẹ nếu `toPng` thất bại.
3. **`web/src/components/tuvi/TrangTuVi.tsx` (L857–886):** Dùng chung `inAnToan(don, onXong)`; chặn kích hoạt in (hoặc hiện báo nhẹ) khi `trangThaiLuan === "loi"` để không in nút `"Thử lại"` ra giấy; thêm trạng thái đang tải/báo lỗi cho nút xuất PNG tương tự Bát Tự.

---

## 3. Đặc Tả Chi Tiết `14C` · Hoàn Thiện 14 Mục `P1` Trên Trang Riêng, Tiện Ích & Khung Chung

1. **Giữ phút lẻ `00–59` cho Bát Tự & Tạo Hồ Sơ (`FormMonRieng.tsx` L72, L576–578):**
   - Trong `useFormSinh` L72: giữ nguyên `setMi(String(mn))` (không cắt `mn - (mn % 5)`!).
   - Trên `PhieuNhapBatTu` và `PhieuTaoHoSo`: đổ đủ 60 lựa chọn phút `00..59` (riêng `PhieuNhapTuVi` có thể giữ bước 5 phút nhưng nếu `hoSoDien` có phút lẻ `mn % 5 !== 0` thì tự chèn thêm option `mn` để không bị nhảy phút khi sửa!).
   - Sửa nút `"Nơi sinh / Múi giờ"` ở `PhieuNhapBatTu` L588 thành **`{f.moPhu ? "Ẩn nơi sinh" : "+ Thêm nơi sinh"}`** (vì ô Múi giờ đi theo checkbox `"Sinh ở nước ngoài"` ngay dưới).
   - Đồng bộ nhãn tháng ở cả 3 form thành `Tháng 1..12` (bỏ viết tắt cứng `T.1..T.12` ở `PhieuNhapBatTu` L553 và `PhieuTaoHoSo` L712).
2. **`Ẩn ngày sinh` có chọn lọc và ăn vào PNG (`LaSo.tsx`, `TrangTuVi.tsx`, `alt-base.css`):**
   - Xóa dòng `.an-ngay .center, .an-ngay .tvls-giua { filter: blur(6px) }` trong `alt-base.css` L187.
   - Thêm prop `anNgay?: boolean` vào `LaSo` và `Center` (`LaSo.tsx` L232, L280): khi `anNgay === true`, dòng `.cs` luôn hiển thị `` `Năm ${m.namCC} · ${m.amDuong}` `` (ẩn tên riêng), và 2 giá trị `<dd>` của `Dương lịch` & `Âm lịch` hiển thị `"Đã ẩn"` (giữ sắc nét 100% Cục, Nạp âm, Tứ trụ, Mệnh chủ, Thân chủ, Đại hạn, Tứ Hóa!).
   - Truyền `anNgay={anNgay}` vào cả `<LaSo>` chính lẫn `<LaSo>` trong `Xuat` (`kieu === "png"`) ở `TrangTuVi.tsx`.
3. **4 ô Tứ Hóa nguyên cục bấm luôn mở `PopoverSao` (`TrangTuVi.tsx` L580–598, `PopoverSao.tsx`):**
   - Tra cứu độ sáng `br` của sao từ `m.palaces` và truyền vào `moSaoTuNut(e, { ten, hoa: loai, cung: tt?.cung, br })`.
   - Trong `PopoverSao.tsx`: nếu `saoXem.ten` chưa có trong bảng 37 sao nhưng có `saoXem.hoa`, vẫn mở popover hiển thị tên sao, cung an, nhãn Tứ Hóa và đoạn diễn giải `HOA_Y[saoXem.hoa]` thay vì im lặng không phản hồi!
4. **Đổi `<marker id="bt-mui">` sang `useId()` (`KhoiNguHanh.tsx` L41–44):**
   - `const muiId = useId();` → `<marker id={muiId} ...>` và `markerEnd={`url(#${muiId})`}` để tránh trùng ID SVG khi dựng bản sao PNG/In trên Safari/WebKit.
5. **Hoàn thiện hành vi & số liệu trên `/bat-tu` và `/tu-vi`:**
   - `TrangBatTu.tsx` L836: khi bấm mục nhảy `bt-sec-van` trong `ThanhCongCuNoi`, nếu đang ở chế độ `Từng chương` (`kieu === "tab"`), tự động chuyển tab sang `"van"` rồi mới cuộn mượt tới `#bt-sec-van`.
   - `TrangBatTu.tsx`: khi `dvNow === -1` (năm xem trước khởi vận), không cuộn vào `#dv--1` không tồn tại (cuộn về `#bt-sec-van` hoặc mục Đại vận đầu tiên `#dv-0`).
   - Đưa `<KhoiDucKet />` và `<PhuLucLapTru />` vào bản in PDF `#in` trong `TrangBatTu.tsx` (kiểm tra tổng số trang in vẫn nằm gọn trong ngưỡng `kiem_in.mjs` `<= 32` trang, hoặc hiển thị đẹp gọn cho trang cuối PDF).
   - Bỏ lặp câu định giọng giữa thẻ Nhật Chủ và đầu tab Tổng quan khi nội dung giống hệt nhau; trên `KhoiNguHanh.tsx` L89–94 không lặp lại dải chip `Dụng/Hỷ/Kỵ` nếu đã có ở thẻ Nhật Chủ phía trên (hoặc giữ 1 bản nhỏ gọn nhất quán không lặp 3 lần).
   - Cập nhật số liệu Hero khớp gói dữ liệu thực tế: `4.127 luật` (thay `4.128` ở `TrangMonTuVi.tsx` L105, L109 và `TrangChu.tsx` L39), `145 thẻ` (thay `150` ở `TrangMonBatTu.tsx` L110).
6. **Mở rộng dải năm sinh trên `/xem-tuoi` và `/chon-ngay-tot`:**
   - `TrangXemTuoi.tsx` L14, L22: mở rộng trần năm sinh từ `2025` lên `Math.max(2026, homNay.duong.year)` (xuống tới `1920`).
   - `TrangChonNgayTot.tsx` L31: mở rộng `dsNamSinh` từ `1940–2015` sang `1920–Math.max(2026, homNay.duong.year)`.
7. **Nâng cấp UX `/lich-van-nien` (`TrangLichVanNien.tsx`, `BangLichNgay.tsx`):**
   - Khi bấm một ô ngày trên Lịch tháng ở mobile (`window.innerWidth <= 767`), tự cuộn mượt xuống `.alt-cal-detail` (`scrollIntoView`).
   - Thêm dòng chú giải nhỏ ngay chân khung `.alt-cal-wrap`: chấm xanh ngọc = Ngày Hoàng đạo · chữ đỏ = Mùng 1 / Rằm · viền vàng = Hôm nay.
   - Tab `Đổi ngày`: mặc định giá trị khởi tạo theo `homNay` (thay vì khóa cứng `19/9/1990`) — **đồng thời cập nhật `kiem_cong_cu_muc3.mjs` L28 chọn ngày `19`, tháng `9`, năm `1990` trước khi kiểm kết quả `Canh Ngọ`**.
   - Bổ sung liên kết phụ `"Lập Bát Tự cho ngày này →"` (`/bat-tu#ngay=YYYY-MM-DD`) cạnh liên kết Tử Vi trong `BangLichNgay.tsx` & `TrangLichVanNien.tsx`, và nối đọc `#ngay=` vào `TrangMonBatTu.tsx` giống hệt `TrangMonTuVi.tsx`.
8. **Xác nhận 2 chạm khi xóa sạch trên `/ho-so` (`TrangHoSo.tsx` L72):**
   - Thêm state `choXacNhanXoaHet`: bấm lần 1 đổi nhãn nút thành `"Xác nhận xóa hết?"` (tự hủy sau 5 giây hoặc khi `onBlur` rời nút); bấm lần 2 mới thực hiện `xoa()` (vẫn giữ thanh Hoàn tác 10 giây như cũ). **Đồng thời cập nhật `kiem_hau_truong.mjs` L216 bấm xác nhận 2 bước.**
9. **Rút gọn thanh đầu cho `/vao` (`ThanhDau.tsx`, `vao/page.tsx`):**
   - Thêm prop `toiGian?: boolean` trên `ThanhDau`: khi `toiGian === true`, chỉ hiện logo `Vấn Thiên Các` + nút chuyển giao diện Sáng/Tối (ẩn thanh menu chính, nút Hồ sơ, nút menu mobile). Truyền `<ThanhDau toiGian />` tại `web/src/app/vao/page.tsx`.
10. **Chính xác hóa `/phuong-phap` và dòng chân trang (`phuong-phap/page.tsx`, `vi.ts` L77):**
    - Sửa `KHUNG.chanTrang` (`vi.ts:77`): `"Không thương mại · Lưu hồ sơ trên trình duyệt · Tính Bát Tự & Hỏi AI ẩn danh · Lịch Việt Nam UTC+7"`.
    - Mục 02 `/phuong-phap`: bổ sung mô tả **bài Xem ngay 10 chương (145 thẻ căn cứ)** và chế độ **Luận sâu / Hỏi AI ẩn danh**; bỏ mã nội bộ `"hàm Python R12.5"` và `"Bộ tính R12.5"` (viết tự nhiên: *"bộ tính thiên văn tiết khí chính xác tới phút"*).
    - Mục 04 `/phuong-phap`: viết rõ ràng minh bạch — Tử Vi chạy 100% trên trình duyệt; Bát Tự gửi ẩn danh ngày giờ sinh (không kèm họ tên, nơi sinh) để máy chủ tính trụ theo tiết khí; Hỏi AI và Luận sâu chỉ gửi tóm tắt lá số ẩn danh; danh sách hồ sơ lưu cục bộ trong trình duyệt.
    - Xóa 4 thẻ `<span className="fc-goc ...">` chết (L25–28).
11. **Menu di động `ThanhDau.tsx` (L176–199):**
    - Thêm `aria-current={active ? "page" : undefined}` cho tất cả các mục `MUC_CHINH` trong `.alt-sh-nav` (dùng chung hàm kiểm tra `active` với `NavChinh`).
    - Xóa dòng lặp `<Link href="/ho-so">{KHUNG.hoSoNut}</Link>` ở L181 trong `.alt-sh-nav` (giữ 1 nút duy nhất rõ ràng trong `.alt-sh-foot`, có gắn `aria-current={pathname === "/ho-so" ? "page" : undefined}`).
12. **Nâng cấp `HoiAI.tsx` (`web/src/components/khung/HoiAI.tsx`):**
    - Đồng bộ lại `list` và reset `cur = null` khi prop `khoa` thay đổi (`useEffect(() => { setList(docTat()[khoa] || []); setCur(null); }, [khoa])`).
    - Thêm state `dangGui`: khóa submit & nút gợi ý khi đang chờ `/api/hoi-ai` trả về, chống gửi trùng.
    - Tạo hàm render React thuần (KHÔNG dùng `dangerouslySetInnerHTML`): phân tách đoạn văn, danh sách `- ` / `* ` / `• ` thành `<ul><li>`, và đoạn `**chữ đậm**` thành `<strong>` để không bao giờ lộ ký tự `**` thô!
    - Thêm nút xóa gọn (`×`, `aria-label="Xóa cuộc trò chuyện"`) cho từng mục trong lịch sử `.ai-h ul li`.
13. **Giới hạn `KhaiMon` chỉ chạy ở trang chủ `/` (`web/src/lib/theme.ts` L27):**
    - Đổi `if(location.pathname==="/vao")return;` → `if(location.pathname!=="/")return;` trong `KHAI_MON_SCRIPT` để mọi đường dẫn chia sẻ lá số (`/tu-vi#...`, `/bat-tu#...`) hay trang tiện ích mở tức thì không bị cánh cửa 1,9s chắn mặt. *(Kiểm tra `kiem_tuong_tac_tu_vi.mjs` chạy kiểm Khai Môn ở `/` nên vẫn đạt 100%.)*
14. **Hiển thị đúng khi chưa rõ giờ sinh trong `ThanhCongCuNoi.tsx` (L171):**
    - Đổi `{hs.gio ? ` · ${hs.gio}` : " · Giờ Tý"}` → `{hs.gio ? ` · ${hs.gio}` : " · Chưa rõ giờ (tạm giờ Tý)"}`.

---

## 4. Đặc Tả Chi Tiết `14D` · Chuẩn Hóa Thuật Ngữ, Nâng Cao `P2` & Dọn Mã Chết

### 4.1 Bảng chuẩn hóa thuật ngữ bắt buộc (theo chốt của Vương Nguyễn)

| Chuỗi cũ | Chuỗi chuẩn mới | Vị trí chính |
|---|---|---|
| `Hỉ` / `Hỉ thần` | **`Hỷ`** / **`Hỷ thần`** | `vi.ts` (L380, 382, 383, 416, 474), `TrangBatTu.tsx` (L607), `xuat-ai.ts` (L219, 222), `doi.ts` (L130). *(Chú ý: hàm `docNen` trong `KhoiNguHanh.tsx:13` và `xuat-ai.ts:219` vẫn đọc `nen["hỉ"] \|\| nen["hỷ"]` để tương thích dữ liệu phiếu JSON!)* |
| `Bài nền` / `Bài sâu` | **`Xem ngay`** / **`Luận sâu`** *(KHÔNG thêm `(AI)`)* | `vi.ts` (`baiNen`, `baiSau`, `chuaDanhDau`, `ghiChuNen`), `xuat-ai.ts` (L255), cập nhật `kiem_tuong_tac_bat_tu.mjs` nếu tìm theo chữ. *(Riêng `vi.ts:306` `baiNenNhan` trên Tử Vi đổi sang `"Luận nền · Nam phái"` hoặc `"Xem ngay · Nam phái"` cho tự nhiên.)* |
| `Thước vận` / `Thước Đại vận & Lưu niên` | **`Đại vận & lưu niên`** | `vi.ts` (L388), `TrangBatTu.tsx` (L836) |
| `mười thần` / `tàng can ẩn bên trong` | **`Thập thần`** / **`Tàng can (can ẩn trong địa chi)`** | `TrangBatTu.tsx` (L654) |
| `đồng hành: ...` | **`theo hành: ...`** | `vi.ts` (L370) |
| `Cung Mặt Trời theo giờ trong ngày` | **`Đường đi Mặt Trời trong ngày`** | `vi.ts` (L525) |
| `03 · KHỞI TẠO & CƯ TRÚ` | **`03 · LÀM NHÀ & AN CƯ`** | `TrangXemTuoi.tsx` (L155) |
| `Lộ Bàng Thổ sinh Kim` | **`Hành Thổ sinh Kim`** (`Hành ${kq.napAmSinh.hanh} sinh ${kq.napAmSinh.sinh}`) | `TrangXemTuoi.tsx` (L105) |
| `Kim Lâu: Không phạm Kim Lâu` / `Kim Lâu: Kim Lâu Thân` | **`Kim Lâu: Không phạm`** / **`Kim Lâu: Phạm Kim Lâu Thân`** *(bỏ lặp chữ Kim Lâu)* | `TrangXemTuoi.tsx` (L169) & `xem-tuoi.ts` |
| `"Chủ về hòa thuận..."` / `"chủ về..."` | Bỏ từ cấm `"chủ về"` bằng tiếng Việt tự nhiên (*"thiên về"*, *"gắn với"*, *"nổi bật ở"*) | `lib/lich/xem-tuoi.ts` (L98), `lib/tuvi/core.ts` (L38–51) |
| `"đắp đê, tu sửa nhỏ"` / `"leo cao"` | `"tu sửa nhỏ, thu gọn việc cũ"` / `"việc nhiều rủi ro"` | `lib/lich/lich.ts` (L79, L83) |
| `cauCotLoiCung` (`trợ lực`, `(X sao thuận / Y sao thử thách)`) | Viết lại mượt, tự nhiên, bỏ `"trợ lực"` và bỏ cụm tỷ số cơ học `(X / Y)` | `components/tuvi/phan-tich.tsx` (L245–250) |
| Viết hoa tên riêng chưa đều | Thống nhất **`Không Vong`**, **`Dịch Mã`**, **`Tam Tai`**, **`Kim Lâu`**, **`Hoang Ốc`**, **`Điều hậu`** | `vi.ts`, `TrangXemTuoi.tsx`, `xem-tuoi.ts`, `BanTuTru.tsx` |

### 4.2 Nâng cao `P2`
1. **ScrollSpy cho mục lục sticky (`Đọc liền mạch`):** Gắn `IntersectionObserver` theo dõi các section chương (`.tv-ch-sec` trên Tử Vi & `.bt-sec-ch` trên Bát Tự) khi đang ở chế độ `Đọc liền mạch` để tự động tô sáng chương đang đọc trên cột mục lục trái (đảm bảo không gây giật cuộn khi người dùng tự bấm chọn chương).
2. **Chú giải thuật ngữ `TERM` chạm được trên điện thoại (`phan-tich.tsx` L13–25):** Đổi `<span className="term" title={...}>` sang `<button type="button" className="term-btn">` mở hộp chú giải gọn ngay cạnh (hoặc popover đóng bằng chạm ngoài / `Esc`, vẫn giữ `aria-expanded` và tương phản `>= 4.5:1`).
3. **Gom chuỗi giao diện cứng còn sót về `web/src/chu/vi.ts`** (ưu tiên `KhoiKet.tsx`, `FormMonRieng.tsx`, `TrangMonTuVi.tsx`, `TrangMonBatTu.tsx`, `TrangXemTuoi.tsx`, `TrangLichVanNien.tsx`).

### 4.3 Dọn Mã Chết & CSS Chết
1. **Xóa 5 tệp CSS hoàn toàn không được import:** `web/src/styles/site.css` và 4 tệp `web/src/styles/pa4/{base,o,theme,trang}.css` *(xác nhận lại bằng search không còn import nào; giữ nguyên thư mục lưu trữ `docs/thiet_ke/phuong_an/nguon/`)*.
2. **Dọn ~200 dòng class chết** trong `alt.css`, `alt-base.css`, `alt-tu-vi.css`, `bat-tu.css` (như `.alt-list-unused`, `.alt-sub-hero`, `.alt-hb-hero`, `.alt-util-hero`, `.fc-goc`, v.v. — kiểm grep từng selector trên toàn `web/src` và `web/scripts` trước khi xóa!).
3. **Tách `useDanhSach` và xóa `DaLap.tsx`:** Chuyển hook `useDanhSach` sang `web/src/lib/use-ho-so.ts`, cập nhật 3 nơi import (`ThanhDau.tsx`, `TrangHoSo.tsx`, `DaiTuDienHoSo.tsx`), xóa hẳn `web/src/components/khung/DaLap.tsx` (không còn component chết `DaLap` / `DanhSachDaLap`).
4. **Dọn mã chết trong `web/src/lib/tuvi/luan.ts`:** Chỉ giữ đúng 5 export đang được `TrangTuVi.tsx` & `phan-tich.tsx` dùng (`TABS`, `cungCuaThe`, `tabOf`, `tuHoaCau`, `va`), xóa các hàm sinh bài cũ chưa dùng còn sót từ giai đoạn PA4; làm mượt câu chữ trong `tuHoaCau` theo chuẩn `05`.
5. **Hợp nhất cơ chế cuộn (`HieuUngCuon.tsx` & `use-reveal.ts`):** Loại bỏ chạy chồng 2 `IntersectionObserver` trên cùng `.vtc-reveal` ở `TrangMonTuVi.tsx` & `TrangMonBatTu.tsx`.

---

## 5. Đặc Tả Kiểm Định `14E` · `kiem_r14.mjs`, Cập Nhật Test, 12 Cổng & Ảnh Nghiệm Thu

### 5.1 Bài kiểm cũ cần đồng bộ do thay đổi hành vi/nhãn có chủ đích
- `web/scripts/kiem/kiem_cong_cu_muc3.mjs` (L28): chủ động chọn `19 / Tháng 9 / 1990` ở tab Đổi ngày (vì mặc định đã chuyển về hôm nay) trước khi assert `Canh Ngọ`.
- `web/scripts/kiem/kiem_hau_truong.mjs` (L216): kiểm xác nhận 2 chạm của nút `Xóa danh sách` (bấm lần 1 chưa xóa, nhãn đổi sang xác nhận; bấm lần 2 mới xóa sạch và hiện thanh Hoàn tác).
- `web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs`: rà nếu có locator tìm chữ `"Bài nền"` / `"Bài sâu"` / `"Hỉ"` để cập nhật khớp `"Xem ngay"` / `"Luận sâu"` / `"Hỷ"`.

### 5.2 Viết mới `web/scripts/kiem/kiem_r14.mjs` (chạy trên production `http://localhost:3100`)
Kiểm chứng tự động **10 tiêu chí cứng + chụp đủ bộ ảnh nghiệm thu vào `docs/thiet_ke/anh_mau_lam_ngoc/r14/`**:
1. **Không ghi đè hồ sơ cũ (P0-1):** Mở `/tu-vi#ma=mauphuongan4x...`, cuộn lên đổi ngày sinh khác + bấm Lập → kiểm tra URL nhận `ma` mới khác `mauphuongan4x` và `localStorage["hh-ho-so"]` vẫn giữ nguyên hồ sơ cũ.
2. **Sạch `Mùng > 10` (P0-2):** Kiểm toàn bộ text trên `/chon-ngay-tot` (tháng 12/2026) và `/lich-van-nien` có **0** chuỗi khớp `/Mùng\s+(1[1-9]|2\d|30)/i`.
3. **Tờ lịch vuông số lớn `/chon-ngay-tot` (`14A`):** Ở `1440px`, mọi `.alt-ngay-date` có `height <= 180px`, `.alt-ngay-so` có `parseFloat(fontSize) >= 38`, và `backgroundColor` của `.alt-ngay-date` khác `backgroundColor` của `body` (`#DCEAF1`).
4. **Phân biệt trạng thái chọn `.alt-seg` & `.bt-lich-sw` (`14A`):** Trên `/bat-tu` và `/ho-so` ở cả Sáng & Tối, `getComputedStyle` của nút `[aria-pressed="true"]` phải khác biệt rõ rệt với nền rãnh cha và nút `[aria-pressed="false"]`.
5. **Thẻ Nhật Chủ Bát Tự (`14A`):** Trên `/bat-tu` (`1440px`), `.bt-nc-net` rộng `>= 85%` bề rộng `.bt-nc-card` (đã bung hết bề ngang, hết cột trống dưới ấn tròn); 3 chip `Dụng`, `Hỷ`, `Kỵ` có màu nền khác nhau.
6. **Lịch vạn niên (`14A` & `14C`):** Giờ Hoàng đạo `.alt-gio-o.is-hd` và giờ Hắc đạo `.alt-gio-o:not(.is-hd)` có nền ấm/trung tính khác `body`; ô `.alt-cal-cell.is-sel` có `boxShadow === "none"`; trên `390px`, `.alt-subtabs` xếp `3` cột trên 1 hàng.
7. **`Ẩn ngày sinh` có chọn lọc (`14C`):** Trên `/tu-vi`, bật `Ẩn ngày sinh` → `.tvls-giua` có `filter === "none"` (không mờ!), `Dương lịch`/`Âm lịch` hiện `"Đã ẩn"`, còn `Tứ trụ` và `Cục` vẫn đọc rõ.
8. **`HoiAI` (`14C`):** Render phản hồi chứa `**từ khóa**` và danh sách `- mục` thành `<strong>` & `<li>`, **0** chuỗi `**` lộ ra văn bản.
9. **Menu Mobile `ThanhDau` & `KhaiMon` (`14C`):** Trên `390px` tại `/chon-ngay-tot`, mở menu thấy đúng 1 link `aria-current="page"` và chỉ đúng 1 link `/ho-so` trong `.hm-sheet`; mở thẳng `/tu-vi` trong phiên mới thì `document.documentElement.dataset.khaiMon` là `undefined`.
10. **Chuẩn hóa thuật ngữ (`14D`):** Kiểm trên `/bat-tu` có `"Xem ngay"`, `"Luận sâu"`, `"Đại vận & lưu niên"`, `"Thập thần"`, `"Hỷ"` và **0** chuỗi `"mười thần"`, `"Thước vận"`, `"KHỞI TẠO & CƯ TRÚ"`.

### 5.3 Bộ ảnh nghiệm thu bắt buộc (`docs/thiet_ke/anh_mau_lam_ngoc/r14/`)
Chụp ảnh `quality: 90` cho **cả Sáng & Tối** (dùng hồ sơ giả chuẩn dự án):
- `01-chon-ngay-1680-{sang,toi}.jpg` & `01b-chon-ngay-390-sang.jpg` (cận cảnh 4–6 thẻ tờ lịch vuông số lớn + thanh lọc 6 việc)
- `02-lich-ngay-1440-{sang,toi}.jpg` & `02b-lich-thang-1440-{sang,toi}.jpg` & `02c-lich-doi-1440-sang.jpg` & `02d-lich-390-sang.jpg`
- `03-xem-tuoi-1680-{sang,toi}.jpg`
- `04-ho-so-1440-{sang,toi}.jpg` & `04b-ho-so-390-sang.jpg` (hiển thị rõ `Nam / Nữ`, `Dương / Âm`, nút `+ Tạo hồ sơ mới` và hàng nút mobile)
- `05-phuong-phap-1440-{sang,toi}.jpg`
- `06-tu-vi-nhap-1440-sang.jpg`, `06b-tu-vi-ket-qua-1440-{sang,toi}.jpg`, `06c-tu-vi-an-ngay-1440-sang.jpg`, `06d-tu-vi-390-sang.jpg`
- `07-bat-tu-nhap-1440-sang.jpg`, `07b-bat-tu-nhat-chu-tu-tru-1440-{sang,toi}.jpg`, `07c-bat-tu-van-trinh-1440-sang.jpg`, `07d-bat-tu-390-sang.jpg`
- `08-hero-trang-chu-1440-{sang,toi}.jpg` *(chứng minh Thiên Bàn R13A không bị hồi quy)*

### 5.4 Nghiệm thu 12 cổng & Bàn giao
1. Chạy đủ 12 cổng kiểm định (tương tự `R13`):
   - `lint_chu.py src/chu/vi.ts` (`0` lỗi chặn), `tsc --noEmit`, `eslint`, `npm run build` (`26/26` tuyến).
   - `kiem_khop_luan` Tử Vi `50/50` + Bát Tự `50/50`, `kiem_khop` `4/4`.
   - `kiem_tuong_phan.mjs dong` (**100% cặp tĩnh + 64/64 ca động Sáng/Tối đạt**).
   - `kiem_tuong_tac_tu_vi.mjs` (Chromium + WebKit `46/46`), `kiem_tuong_tac_bat_tu.mjs` (Chromium + WebKit `79/79`), `kiem_cong_cu_muc3.mjs` (`22/22`), `kiem_la_so_tu_vi.mjs`, `kiem_duong_noi.mjs` (`70/70`), `kiem_tro_nang.mjs` (`0` lỗi), `kiem_hau_truong.mjs` (`111/111`), `kiem_in.mjs` (`29/26/17` trang).
   - `kiem_r13.mjs ../docs/thiet_ke/anh_mau_lam_ngoc/r14/kiem_r13` (không hồi quy R13!) và **`kiem_r14.mjs`** (10/10 tiêu chí + bộ ảnh `r14/`).
   - `xuat_standalone_alt.mjs` + `kiem_standalone_alt.mjs` (Chromium `4/4` + WebKit `4/4`, `0` yêu cầu mạng).
2. Ghi biên bản bàn giao `R14 · CHỜ RÀ SOÁT` vào cuối Mục 7 của `docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md` (kèm số đo, SHA-256 của `alt_thien_ban_standalone.html`, bảng ảnh `r14/`) và ghi 1 dòng trạng thái vào `PLAN.md` & `docs/BAN_GIAO.md`.
3. Dừng hẳn máy chủ tạm cổng `3100` sau khi kiểm xong. **Chưa commit/gộp nhánh** — bàn giao Antigravity duyệt mắt và tinh chỉnh cuối.
