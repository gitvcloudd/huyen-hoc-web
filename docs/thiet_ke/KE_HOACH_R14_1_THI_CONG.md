# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R14.1
## Đổi Toàn Bộ Tông Ngà Vàng / Nâu Bùn Sang *Phương Án A · Bạch Sứ & Ngân Thạch* (Giữ Màu Chữ Cách 1) & Vá Trọn 8 Lỗi Duyệt Mắt R14

> **Vai trò thực thi:** **Codex / ChatGPT** thi công trọn vẹn gói `R14.1` trực tiếp trên nền `R14` hiện có ở nhánh `redesign-lam-ngoc`. **Chưa commit hoặc gộp vào `main`.**
> **Vai trò kiểm định cuối:** **Antigravity** kiểm định độc lập toàn bộ mã nguồn, kết quả 12 cổng + `kiem_r14.mjs` (`14/14`), và duyệt mắt lại trọn bộ 28 ảnh mới tại `docs/thiet_ke/anh_mau_lam_ngoc/r14_1/` trước khi chốt `R14.1 ĐẠT` và chuyển sang `R15` (đại tu tiếng Việt Bát Tự xem ngay).
> **Quyết định trực tiếp của Vương Nguyễn (11/12/2026):**
> 1. Loại bỏ toàn bộ lớp màu nền ngà vàng / giấy manila (`#F5F1E8`, `#F6ECD8`, `#EAE5DA`, `#FCFBF8`, `#F5EFE2`) và nâu rêu bùn (`#252017`, `#272218`) của R14 vì chọi nhiệt độ màu với khung Lam Băng Ngọc (`#DCEAF1` / `#0D141C`).
> 2. Áp dụng **Phương án A · Bạch Sứ & Ngân Thạch** (Trắng tinh `#FFFFFF` + Xám bạch thạch vô sắc `#F5F7F9` + viền mảnh Vàng Kim; Tối: Đá đêm xanh xám `#121B25` / `#192430` / `#1C2B3B` + viền Vàng Kim `#D8B46A`).
> 3. Giữ nguyên **Màu chữ Cách 1** (Mực Lam Than `#0E2433 / #284354 / #3E5869` ở Sáng; Ngọc Trăng `#EAECEF / #BCC6D0 / #9FB0C0` ở Tối; Lam Khổng Tước `#1F647D`, Đồng trầm `#6E4A10` và đủ 5 màu Ngũ Hành).
>
> **Bất biến tuyệt đối (`docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` §6):**
> 1. **KHÔNG ĐỤNG** Thiên Bàn `13A` trên `/` (`ThienVienDiaPhuongSvg.tsx`, `alt-trang-chu.css`); **GIỮ NGUYÊN** 2 dòng cô lập `.tb-ban` tại `web/src/styles/alt.css:1698–1699` để Thiên Bàn không xê dịch pixel nào.
> 2. **KHÔNG SỬA** `engine/`, `goi_bat_tu/`, `luan/bat_tu/*`, `luan/tu_vi/*` (nội dung luận nền thuộc `R15`).
> 3. **KHÔNG GHI** khóa API hay `MA_VAO_TRANG` vào tệp; tuyệt đối không dùng dữ liệu 3 ca thật `goi_bat_tu/3_ca_mau_R12.0/`.
> 4. Mọi token màu đo tương phản tĩnh trong `alt-theme.css` và `ngu-hanh.css` **bắt buộc dùng mã `#RRGGBB` 6 ký tự thuần**.

---

## 1. Hạng Mục `14.1A` · Hệ Màu *Phương Án A · Bạch Sứ & Ngân Thạch* (WCAG Đã Kiểm Toán `115/115` Cả 2 Chế Độ)

> Đã kiểm toán toán học đầy đủ trước khi bàn giao: **Sáng `115/115`** (`minText = 5,38:1`, `minStroke = 4,06:1`), **Tối `115/115`** (`minText = 5,80:1`, `minStroke = 3,88:1`).

### 1.1 Cập nhật token trong `web/src/styles/alt-theme.css`

#### A. Chế độ Sáng (`[data-theme="sang"]`)
- Cập nhật dòng comment mô tả đầu khối cho khớp thực tế: `Bạch Sứ #FFFFFF · Ngân Thạch #F5F7F9`.
- **Giữ nguyên 100%** khung Lam Băng Ngọc (`--bg: #DCEAF1`, `--bg-2: #CFE1EB`, `--jade: #1F647D`, `--indigo: #0F3145`, `--c-btn-dark: #134057`), toàn bộ **Màu chữ Cách 1** (`--ink: #0E2433`, `--ink2: #284354`, `--ink3: #3E5869`, `--gold-ink: #6E4A10`, `--son: #A62B20`, `--ngoc: #155C40`, `--blue: #0D558F`, `--purple: #5E2F78`) và `ngu-hanh.css`.
- **Thay chính xác** nhóm token mặt thẻ & hộc lồng sau (xóa sạch sắc vàng be):
  ```css
  --card:#FFFFFF;
  --paper:#FFFFFF;
  --raise:#FFFFFF;
  --c-card-bg:#FFFFFF;
  --mat-su:rgba(255,255,255,.95);
  --soft:#EEF1F4;
  --well:#F5F7F9;
  --well-2:#ECEFF3;
  --well-warm:#F8FAFC;
  --rule-warm:#DDE3EA;
  --c-card-edge:#CEDAE2;
  --c-tag-bg:#EEF1F4;
  --c-tag-fg:#0E2433;
  --c-tuan-bg:#F5F7F9;
  --c-tuan-fg:#6E4A10;
  --c-seg-track:#ECEFF3;
  --c-seg-on:#FFFFFF;
  --c-seg-on-fg:#0E2433;
  --c-seg-edge:#D3DBE3;
  --c-pick-bg:#FFFFFF;
  --c-pick-edge:#1F647D;
  --c-pick-fg:#0F3145;
  ```

#### B. Chế độ Tối (`[data-theme="toi"]`)
- **Giữ nguyên 100%** nền đêm (`--bg: #0D141C`, `--bg-2: #111A24`) và **Màu chữ Cách 1** (`--ink: #EAECEF`, `--ink2: #BCC6D0`, `--ink3: #9FB0C0`, `--gold: #D8B46A`, `--gold-ink: #EAD096`, `--gold-hi: #EAD096`).
- **Thay chính xác** nhóm token mặt thẻ & hộc lồng sau (xóa sạch sắc nâu bùn `#252017` / `#272218`):
  ```css
  --card:#121B25;
  --paper:#121B25;
  --raise:#1A2633;
  --c-card-bg:#121B25;
  --mat-su:rgba(18,27,37,.95);
  --soft:#1B2633;
  --well:#192430;
  --well-2:#1F2C3A;
  --well-warm:#1A2837;
  --rule-warm:#2A3948;
  --c-card-edge:#253545;
  --c-tag-bg:#1B2633;
  --c-tag-fg:#EAECEF;
  --c-tuan-bg:#1F2C3A;
  --c-tuan-fg:#EAD096;
  --c-seg-track:#0E1620;
  --c-seg-on:#1F2E3E;
  --c-seg-on-fg:#EAECEF;
  --c-seg-edge:#2A3A4B;
  --c-pick-bg:#1C2B3B;
  --c-pick-edge:#D8B46A;
  --c-pick-fg:#F3DFAC;
  ```

### 1.2 Cập nhật chi tiết điểm nhấn Phương án A trong `web/src/styles/alt.css`
1. **Giữ nguyên** 2 dòng bảo vệ cục bộ Thiên Bàn `R13A` (`L1698–1699`):
   - `[data-theme="sang"] .tb-ban{...}` và `[data-theme="toi"] .tb-ban{...}` — đảm bảo `kiem_r13.mjs` không hồi quy.
2. **Nút chọn nhóm việc `/chon-ngay-tot` (`L1713`):**
   - Sáng: `.alt-viec-pills button[aria-pressed="true"] { background-color: #FFFFFF; border-color: #B58432; box-shadow: inset 0 2.5px 0 #C08E40, 0 8px 18px -12px var(--shadow-2); color: var(--ink); font-weight: 700; }` *(viền `#B58432` đạt tương phản `>= 3,3:1` trên `#FFFFFF` và ăn khớp vạch Vàng Kim `#C08E40`!)*.
   - Tối: `[data-theme="toi"] .alt-viec-pills button[aria-pressed="true"] { background-color: var(--c-pick-bg); border-color: var(--gold); box-shadow: inset 0 2.5px 0 var(--gold), 0 8px 18px -12px var(--shadow-2); color: var(--gold-hi); }`.
3. **Nhãn `Cân nhắc` `/chon-ngay-tot` (`L1710`):**
   - Sáng: `.alt-muc-pill.is-can-nhac { background: #F5F7F9; color: #5A4312; border: 1px solid #D8C392; }` *(tương phản `8,71:1`, sạch không vàng ố)*.
   - Tối: `[data-theme="toi"] .alt-muc-pill.is-can-nhac { background: var(--well-warm); color: var(--gold-hi); border: 1px solid var(--vien-kim); }`.
4. **Giờ Hoàng đạo vs Hắc đạo `/lich-van-nien` (`L1715`):**
   - Hắc đạo `.alt-gio-o`: `background: var(--well); border-color: var(--rule-warm);`.
   - Hoàng đạo `.alt-gio-o.is-hd`: Sáng `background: var(--well-warm); border-color: #B58432; box-shadow: inset 0 2.5px 0 #C08E40, 0 6px 14px -10px var(--shadow-2);`; Tối `[data-theme="toi"] .alt-gio-o.is-hd { background: var(--well-warm); border-color: var(--gold); box-shadow: inset 0 2px 0 var(--gold); }`. *(Giữ chắc `backgroundColor` Hoàng đạo `#F8FAFC`/`#1A2837` khác Hắc đạo `#F5F7F9`/`#192430` để Check 6 đạt và nhìn nổi bật rõ rệt trên cả Sáng & Tối.)*
5. **Ô Hôm nay trên Lịch tháng (`L1720`):**
   - `.alt-cal-cell.is-today { border-color: #B58432; background: var(--well-warm); box-shadow: inset 2.5px 0 0 #C08E40; }`
   - `[data-theme="toi"] .alt-cal-cell.is-today { border-color: var(--gold); background: var(--well-warm); box-shadow: inset 2.5px 0 0 var(--gold); }`
   - Giữ `.alt-cal-cell.is-sel { border: 2px solid var(--son); background: var(--son-s); box-shadow: none; }` nằm ngay sau `.is-today`.

### 1.3 Cập nhật Bàn Bốn Trụ & Thẻ Nhật Chủ trong `web/src/styles/bat-tu.css`
1. **Cập nhật đúng biến ở đầu tệp (`L8–23`):**
   - Sáng (`[data-theme="sang"]`):
     ```css
     --bt-tru-bg:linear-gradient(180deg,#F3F6F9 0%,#FFFFFF 30%,#FFFFFF 100%);
     --bt-ngay-bg:linear-gradient(180deg,#FDF3F1 0%,#FFFFFF 30%,#FFFFFF 100%);
     --bt-vien:rgba(15,49,69,.14);
     --bt-xuong:#E2E7EE;
     ```
   - Tối (`[data-theme="toi"]`):
     ```css
     --bt-tru-bg:linear-gradient(180deg,#1A2532 0%,#121B25 30%,#121B25 100%);
     --bt-ngay-bg:linear-gradient(180deg,#2B1D1E 0%,#15202B 30%,#121B25 100%);
     --bt-vien:rgba(216,180,106,.24);
     --bt-xuong:#222F3D;
     ```
2. **Xóa hẳn hardcode màu be lặp thừa tại `bat-tu.css:679–680`:** thay bằng dùng trực tiếp biến `.bt-tru { background: var(--bt-tru-bg); border-color: var(--bt-vien); } .bt-tru.is-ngay { background: var(--bt-ngay-bg); }` (một nguồn sự thật duy nhất!).
3. **Thẻ Nhật Chủ (`L681–682`):**
   - `.bt-nc-dinhgiong { background: var(--well); border-left: 3px solid var(--hv, var(--gold)); padding: 12px; }`
   - `.bt-nc-chips .is-hy`: Sáng `background: #F4F6F9; border: 1px solid #C8A85A; color: #6E4A10;` *(tương phản `7,32:1`, khác màu hoàn toàn với `.is-dung` `#DFF0E8` và `.is-ky` `#FADFD9`)*; Tối `[data-theme="toi"] .bt-nc-chips .is-hy { background: var(--well-warm); border: 1px solid rgba(216,180,106,.42); color: var(--gold-hi); }`.

### 1.4 Tiêu chí sạch màu tuyệt đối
Quét toàn bộ `web/src/styles/*.css` phải có **0** kết quả cho mọi mã màu vàng be / nâu bùn cũ của R14:
`#F5F1E8`, `#F6ECD8`, `#EFECE3`, `#F5EFE2`, `#F5ECD8`, `#EAE5DA`, `#EDE7DC`, `#DED6C8`, `#D5CCB9`, `#E5DED0`, `#FCFBF8`, `#252017`, `#272218`.

---

## 2. Hạng Mục `14.1B` · Vá Dứt Điểm 8 Lỗi Phát Hiện Khi Duyệt Mắt R14

### Lỗi 1 (P0 · Chính tả tiếng Việt) — Sửa 5 lỗi `"Chỷ"` / `"chỷ"` bị thay nhầm trong `web/src/chu/vi.ts`
- Sửa chính xác 5 dòng sau về đúng **`Chỉ`** / **`chỉ`**:
  - `L3`: `Tên trang chỉ nằm ở TEN_TRANG...`
  - `L114`: `ghiChu: "Chỉ gửi tóm tắt lá số đã ẩn danh (không tên, không nơi sinh hay ngày giờ sinh). Lịch sử trò chuyện lưu trong trình duyệt này."`
  - `L230`: `muonXem: "Chỉ muốn xem thử?"`
  - `L567`: `chiRatThuan: "Chỉ hiện ngày Rất thuận"`
  - `L581`: `luuYHocThuat: "Đây là phép tra dân gian rút gọn chỉ dùng năm sinh, mang tính tham khảo phong tục đầu năm. Muốn xem kỹ hơn, hãy lập lá số Tử Vi hoặc Bát Tự với đủ ngày và giờ sinh."`
- Rà lại toàn bộ `web/src/` đảm bảo **0** chữ `Chỷ` / `chỷ` hay lỗi thay `ỉ → ỷ` sai chính tả.

### Lỗi 2 (P0 · Rò rỉ riêng tư) — Chặn lộ ngày sinh trên tiêu đề `<h2>` của `/tu-vi` khi bật `Ẩn ngày sinh`
- Tại `web/src/components/tuvi/TrangTuVi.tsx:339–342`:
  - Đổi nội dung `<em>...</em>` trong `<h2 className="kq-h2">` kiểm tra cờ `anNgay`:
    ```tsx
    <h2 className="kq-h2">
      Lá số Tử Vi{" "}
      <em>
        {anNgay
          ? `Năm ${m.namCC} · ${m.amDuong}`
          : hs.ten && hs.ten !== "Lá số mẫu"
            ? hs.ten
            : ngayHien(hs)}
      </em>
    </h2>
    ```
  - Đảm bảo khi bật `Ẩn ngày sinh`, cả Mệnh Điệp lẫn tiêu đề lớn phía trên **không lộ tên riêng và không lộ `19/9/1990`**.

### Lỗi 3 (P0 · Đè chữ) — Chấm xanh Hoàng đạo đè thẳng lên số ngày âm trên Lịch tháng (`/lich-van-nien`)
- Nguyên nhân: `alt.css:713` đặt `.alt-cal-hd { position: absolute; top: 8px; right: 8px; }` trong khi `alt.css:1722` đẩy `.alt-cal-a` ra góc trên-phải trong `.alt-cal-row`.
- Cách sửa dứt điểm (`web/src/components/lich/TrangLichVanNien.tsx:197–204` & `web/src/styles/alt.css:713, 1376, 1722`):
  - Trong `TrangLichVanNien.tsx`, gom chấm Hoàng đạo và số ngày âm vào cùng cụm phải của hàng đầu ô ngày (để vào luồng layout, tuyệt đối không chồng lấn ở bất kỳ độ rộng nào):
    ```tsx
    <span className="alt-cal-row">
      <span className="alt-cal-d">{o.duong.day}</span>
      <span className="alt-cal-top-r">
        {o.hoangDao ? <i className="alt-cal-hd" aria-hidden="true" title={C.hoangDao} /> : null}
        <span className={`alt-cal-a${o.am.day === 1 || o.am.day === 15 ? " is-mung1" : ""}`}>
          {o.am.day === 1 ? `1/${o.am.month}${o.am.leap ? "n" : ""}` : o.am.day}
        </span>
      </span>
    </span>
    ```
  - Trong `alt.css`:
    - Desktop: `.alt-cal-row { display: flex; justify-content: space-between; align-items: center; gap: 4px; width: 100%; }`, `.alt-cal-top-r { display: inline-flex; align-items: center; gap: 4px; flex: none; }`, `.alt-cal-hd { position: static; flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--ngoc); }`.
    - Mobile (`<= 767px`, `alt.css:1373–1376`): giữ `.alt-cal-row { flex-direction: column; align-items: center; gap: 2px; }` và `.alt-cal-top-r { gap: 3px; }` với `.alt-cal-hd { position: static; width: 5px; height: 5px; }` để mobile `390px` xếp 2 tầng cân giữa (số dương trên, chấm xanh + số âm dưới), **0 chồng đè ở cả desktop lẫn mobile!**

### Lỗi 4 (P0 · Trùng DOM) — Xóa dòng chú thích Lịch tháng bị lặp đôi (`/lich-van-nien`)
- Tại `web/src/components/lich/TrangLichVanNien.tsx:210–211`:
  - Xóa bỏ thẻ `<p className="alt-cal-legend">` bị nhân đôi ở dòng `211`, chỉ giữ **đúng 1 dòng** và đồng bộ đúng màu thực tế:
    ```tsx
    <p className="alt-cal-legend">
      <i aria-hidden="true" /> Ngày Hoàng đạo · Chữ đỏ: Mùng 1 / Rằm · Viền vàng: Hôm nay · Viền đỏ: Đang chọn
    </p>
    ```

### Lỗi 5 (P1 · Dính chữ) — Tách 2 liên kết cuối thẻ Lịch ngày (`/lich-van-nien`)
- Tại `web/src/styles/alt.css:306`:
  - Đổi `.alt-lich-foot { margin-top: 16px; display: flex; justify-content: flex-end }` thành:
    ```css
    .alt-lich-foot{margin-top:16px;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:10px 22px}
    ```
  - Đảm bảo 2 liên kết `"Lập lá số cho ngày này →"` và `"Lập Bát Tự cho ngày này →"` có khoảng tách rõ `22 px`, không dính gạch chân, và xuống hàng gọn trên mobile.

### Lỗi 6 (P2 · Rớt dòng pill trạng thái) — Mobile `/chon-ngay-tot` & Thẻ 03 `/xem-tuoi`
1. **Mobile `/chon-ngay-tot` (`web/src/styles/alt.css:802–809, 1686, 1748`):**
   - Xóa bỏ quy tắc `@media (max-width:539px){ .alt-ngay-head{ flex-wrap:wrap } }` tại `L804–806` để `.alt-ngay-head` luôn giữ `flex-wrap: nowrap; align-items: flex-start; gap: 8px;`.
   - Thêm `.alt-muc-pill { flex: none; }` để pill (`Rất thuận`, `Cân nhắc`, `Nên tránh`) không bao giờ bị co hay đẩy xuống dưới `<h3>`.
   - Trong `@media (max-width:539px)`: cho `.alt-ngay-cc { white-space: normal; }` và `.alt-ngay-head h3 { font-size: 17px; line-height: 1.32; }` để tiêu đề ngày dài tự xuống dòng bên cột trái, giữ pill neo cố định góc trên-phải mọi thẻ!
2. **Thẻ 03 `/xem-tuoi` (`web/src/styles/alt.css:879`):**
   - Đổi `.alt-xt-rh` thành `display: flex; flex-wrap: nowrap; justify-content: space-between; align-items: flex-start; gap: 8px;`, `.alt-xt-rh b { min-width: 0; font-size: 14.5px; line-height: 1.35; }`, `.alt-xt-rh .alt-badge { flex: none; white-space: nowrap; }` để cả 3 dòng `Tam Tai`, `Kim Lâu`, `Hoang Ốc` có badge thẳng cột bên phải.

### Lỗi 7 (P2 · Cắt chữ `<select>` & dọn CSS rỗng)
1. **Hết cắt chữ `Năm xem vận hạn` trên `/tu-vi` (`vi.ts:226` & `alt.css:1042`):**
   - Trong `web/src/chu/vi.ts:226`: đổi `namXemTuDong: "Tự động theo hôm nay (khuyên dùng)"` → **`"Tự động (năm hiện tại)"`**.
   - Trong `web/src/styles/alt.css:1042`: chỉnh `.tv-col3 { grid-template-columns: 1.1fr .85fr 1.15fr; gap: 16px; }` để cột thứ 3 rộng rãi, hiển thị trọn chữ không bao giờ bị mũi tên dropdown che.
2. **Xóa block rỗng thừa** `@media(max-width:767px){}` ở dòng cuối `web/src/styles/alt-tu-vi.css:645`.

### Lỗi 8 (Nhỏ · Đồng bộ số chương & thuật ngữ mô tả phụ `/bat-tu`)
- Tại `web/src/components/bat-tu/TrangMonBatTu.tsx:104`:
  - Đổi `"cân lực Ngũ hành, thước Đại vận và 11 chương luận giải."` → **`"cân lực Ngũ hành, Đại vận & lưu niên và 10 chương luận giải."`** (khớp đồng nhất với `/phuong-phap`, `TrangChu.tsx` và thuật ngữ `Đại vận & lưu niên` đã chốt).

---

## 3. Hạng Mục `14.1C` · Nâng `kiem_r14.mjs` Lên `14/14` & Chụp Bộ Ảnh `r14_1/`

### 3.1 Mở rộng `web/scripts/kiem/kiem_r14.mjs` (10 → **14** cổng tự động)
Giữ nguyên 10 cổng hiện có (cập nhật Check 7 kiêm kiểm tiêu đề `.kq-h2`) và bổ sung thêm **4 cổng khóa cứng** cho `R14.1`:
- **Check 7 (mở rộng):** Khi bật `Ẩn ngày sinh` trên `/tu-vi`, ngoài `.tvls-giua`, kiểm thêm `document.querySelector(".kq-h2").textContent` **KHÔNG** chứa `"19/9/1990"`, `"19/09/1990"` hay `"1990"`.
- **Check 11 (Sạch màu vàng be / nâu bùn & đúng Phương án A):**
  - Đọc toàn bộ `web/src/styles/*.css` và assert **0** xuất hiện các mã hex cũ (`#F5F1E8`, `#F6ECD8`, `#EFECE3`, `#F5EFE2`, `#F5ECD8`, `#EAE5DA`, `#EDE7DC`, `#DED6C8`, `#D5CCB9`, `#E5DED0`, `#FCFBF8`, `#252017`, `#272218`, không phân biệt hoa thường).
  - Trên `/chon-ngay-tot` Sáng, xác nhận `.alt-ngay-item` có `backgroundColor === "rgb(255, 255, 255)"` và `.alt-ngay-date` có `backgroundColor === "rgb(245, 247, 249)"`.
- **Check 12 (Lịch tháng không đè chấm Hoàng đạo & không lặp chú thích):**
  - Trên `/lich-van-nien` tab `Lịch tháng` (`1440px` và `390px`):
    - `document.querySelectorAll(".alt-cal-legend").length === 1`.
    - Trên mọi ô `.alt-cal-cell` có cả `.alt-cal-hd` lẫn `.alt-cal-a`: hình chữ nhật `getBoundingClientRect()` của `.alt-cal-hd` và `.alt-cal-a` **KHÔNG giao nhau** (`right <= left || left >= right || bottom <= top || top >= bottom`).
- **Check 13 (Hai liên kết cuối Lịch ngày tách rõ):**
  - Trên `/lich-van-nien` tab `Lịch ngày` (`1440px`): kiểm có đúng 2 link `.alt-lich-foot a`, và khoảng cách ngang `r[1].left - r[0].right >= 12` (hoặc nằm ở 2 dòng tách biệt).
- **Check 14 (Sạch chính tả `Chỷ` & pill mobile `/chon-ngay-tot` không rớt hàng & không cắt chữ `Năm xem`):**
  - Quét `body.innerText` trên `/tu-vi`, `/chon-ngay-tot`, `/xem-tuoi` (cộng nguồn `web/src/chu/vi.ts`): **0** khớp `/\bchỷ\b/i`.
  - Trên `/chon-ngay-tot` khổ `390px`: 4 thẻ đầu đều có `Math.abs(pill.top - headDiv.top) <= 14` (pill không rớt xuống dưới `<h3>`).
  - Trên `/tu-vi` khổ `1440px`: option mặc định `#nxChon` là `"Tự động (năm hiện tại)"`.

### 3.2 Bộ ảnh nghiệm thu mới (`docs/thiet_ke/anh_mau_lam_ngoc/r14_1/`)
Chạy `node scripts/kiem/kiem_r14.mjs ../docs/thiet_ke/anh_mau_lam_ngoc/r14_1` để xuất trọn bộ **28 ảnh chất lượng 90** (cùng tên tệp như `r14/`, **giữ nguyên thư mục `r14/` cũ** làm ảnh đối chứng trước/sau!).

### 3.3 Toàn bộ 12 cổng kiểm bắt buộc & Bàn giao
1. Chạy lại sạch sẽ trên production `http://localhost:3100`:
   - `python -X utf8 ..\luan\chung\lint_chu.py src/chu/vi.ts` (`chan=0`), `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd run build` (`26/26` tuyến).
   - `kiem_khop_luan` Tử Vi `50/50` + Bát Tự `50/50`, `kiem_khop` `4/4`.
   - `kiem_tuong_phan.mjs dong` (**178/178 tĩnh + 64/64 động Sáng/Tối đạt 100%**).
   - `kiem_tuong_tac_tu_vi.mjs` (Chromium + WebKit `46/46`), `kiem_tuong_tac_bat_tu.mjs` (Chromium + WebKit `79/79`), `kiem_cong_cu_muc3.mjs` (`22/22`), `kiem_la_so_tu_vi.mjs`, `kiem_duong_noi.mjs` (`70/70`), `kiem_tro_nang.mjs` (`0` lỗi), `kiem_hau_truong.mjs` (`112/112`), `kiem_in.mjs` (`29/26/17` trang).
   - `kiem_r13.mjs ../docs/thiet_ke/anh_mau_lam_ngoc/r14_1/kiem_r13` (không hồi quy R13!).
   - `kiem_r14.mjs ../docs/thiet_ke/anh_mau_lam_ngoc/r14_1` (**14/14 đạt** + 28 ảnh mới `r14_1/`).
   - `kiem_r14_bo_sung.mjs` (**4/4 đạt**).
   - `xuat_standalone_alt.mjs` + `kiem_standalone_alt.mjs` (Chromium `4/4` + WebKit `4/4`, `0` yêu cầu mạng).
2. Ghi biên bản bàn giao **`R14.1 · CHỜ RÀ SOÁT`** vào cuối Mục 7 của `docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md` (kèm số đo `14/14`, SHA-256 mới của `alt_thien_ban_standalone.html`, link thư mục ảnh `r14_1/`) và cập nhật 1 dòng trạng thái trong `docs/BAN_GIAO.md` & `PLAN.md`.
3. Dừng hẳn cổng `3100` sau khi chạy xong. **Chưa commit hoặc gộp nhánh** — bàn giao Antigravity duyệt mắt chốt `R14.1 ĐẠT`.
