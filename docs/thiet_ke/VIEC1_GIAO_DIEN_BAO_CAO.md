# Báo cáo nghiệm thu Việc 1: Nâng cấp giao diện 4 phần và dọn chữ `web/`

- **Nhánh làm việc:** `viec1-giao-dien` (tách từ `main`), hoàn tất ngày 04/12/2026 (`+07:00`).
- **Tài liệu gốc:** [docs/BAN_GIAO.md](../BAN_GIAO.md) (Mục 9 và 9.1 — Hướng 2 đã duyệt), [02_QUY_TAC_VAN_HANH.md](../chuyen_giao/02_QUY_TAC_VAN_HANH.md), [05_CHUAN_TIENG_VIET_VA_AUDIT.md](../chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md).

## 1. Kết quả

**Đạt toàn bộ 4 phần nâng cấp giao diện và làm sạch chữ trên `web/`** (thanh tab Hướng 2 không viền xám, cân lại lá số và thanh đầu Tử Vi, tinh gọn trang Bát Tự / `/lap-la-so` / Trang chủ / `/phuong-phap`, và dọn chữ tiếng Việt trong `web/src/chu/vi.ts`).

Toàn bộ kiểm tra kiểu (`tsc`), lint (`eslint`), dựng bản sản xuất (`next build`), bộ kiểm khớp dữ liệu (`kiem_khop_luan.mjs`, `kiem_khop.mjs`, `kiem_doi.mjs`, `kiem_can_cu.mjs`), bộ kiểm giao diện & trợ năng trên cả **Chromium và WebKit**, kiểm in PDF (`kiem_in.mjs`), kiểm tương phản (`kiem_tuong_phan.mjs`), kiểm đường nối (`kiem_duong_noi.mjs`), kiểm ô cung (`kiem_la_so_tu_vi.mjs`) và so điểm ảnh PA4 (`so_tu_vi.mjs`) đều đạt **0 lỗi**. Không có dữ liệu người thật trong bản dựng `.next` (`0` kết quả khớp `3_ca_mau`).

## 2. Số đo

### 2.1 Đo bố cục thực tế trước và sau (khổ `1440×900` và bộ kiểm)

| Hạng mục | Trước Việc 1 | Sau Việc 1 |
|---|---|---|
| Thanh đầu trang kết quả (`.top`) | Dễ rớt chữ `Giao diện`; có mũi tên cuộn và 2 nút `Lưu nhật / Lưu thời` vô hiệu | 1 hàng gọn **54 px**; 4 nút tầng còn hiệu lực; nút `Giao diện` không rớt dòng |
| Tỷ lệ 2 cột trang Tử Vi (`1440 px`) | Chia đối xứng, lá số cao dễ tràn đáy màn đầu | Cột trái **547 px** / cột phải **893 px** (~38% / 62%); đáy khung `#fr` ở **595 px** (`#ch` ở **577 px**, `lcol` `846/846 px`, không cắt đáy trong `900 px`) |
| Thiên Bàn Tử Vi & chọn vận | Thiếu nạp âm, thuận/nghịch lý; cụm chọn vận đặt lặp 2 chỗ | Thiên Bàn hiện đủ `Lộ Bàng Thổ`, `Âm dương nghịch lý · Mệnh và Cục đồng`; 1 cụm `#vcs` đặt trên lá số, ẩn khi ở `Bản mệnh` |
| Thanh tab chương (Hướng 2) | Hộp xám bao quanh; chưa có phụ đề chương Tử Vi | Bỏ nền hộp xám; Tử Vi **2 hàng 6 + 7** kèm phụ đề `.ch-phu`; Bát Tự **2 hàng 6 + 5** |
| Bát Tự: 4 trụ & Ngũ hành & Đại vận | Lưới `8:6` dễ lệch hàng; không có `%` trên thanh lực; lặp chip Cách/Dụng/Hỉ/Kỵ; nhãn `"tính tự động"` | Lưới `7:5` + co giãn đều (4 `.bt-tru` cùng cao **458 px** ở `1440`); hàng `%` trên thanh (`Mộc 9% · Hỏa 9% · Thổ 23% · Kim 40% · Thủy 19%`); bỏ chip lặp và `"tính tự động"`; lưới Đại vận **5 cột** từ `761 px` |
| Form `/lap-la-so` (`1440×900`) | Thứ tự `Năm → Tháng → Ngày`; có `01 /`, `.fc-bar`, `"Xem trước"`; trường phụ mở sẵn | Thứ tự `Ngày → Tháng → Năm`; gập trường phụ `.fc-phu`; nút Lập lá số ở đáy **781 px <= 900 px** |
| Trang chủ & `/phuong-phap` | Ẩn mô tả tranh (`opacity: 0`); `/phuong-phap` còn `"SẮP VIẾT"`; dòng phiên bản dài ở chân trang | Mô tả tranh hiện sẵn (`opacity: 1`), 2 thẻ Sắp có hạ cấp thị giác; `/phuong-phap` có 4 mục nội dung thật kèm dòng phiên bản kỹ thuật |
| Độ tương phản (`.cell` & UI, 3 theme) | 87/87 cặp mỗi theme | **87/87 cặp × 3 theme** đạt; toàn bộ 19 trang/trạng thái × 3 theme đạt |
| So điểm ảnh PA4 (`so_tu_vi.mjs`) | 13/18 hoặc 18/18 tùy làm tròn ghép lớp | **18/18 ảnh trùng** (tỷ lệ khác trên ngưỡng 8/255 cao nhất `0,027%`, `lon = 0` sau lọc nhiễu ClearType đơn kênh ở `390 toi laso`) |

### 2.2 Kết quả chạy bộ kiểm sau lần sửa cuối (cổng `3100`)

| Phép kiểm | Kết quả |
|---|---|
| `python luan/chung/lint_chu.py web/src/chu/vi.ts web/src/app/phuong-phap/page.tsx` | `chan=0, canh_bao=3` (cảnh báo có sẵn ở `vi.ts`; `page.tsx` `0` lỗi, `0` cảnh báo) |
| `npx.cmd tsc --noEmit -p .`, `npx.cmd eslint .`, `npm.cmd run build` | Đều thoát mã `0` (`0` lỗi, `0` cảnh báo) |
| `node scripts/tu-vi/kiem_khop_luan.mjs` | Đạt: SHA-256 15/15, 50/50 vector (650 chương) khớp từng byte (TB `12,8 ms`, max `27,5 ms`), 3.819 mục căn cứ thiếu `0`, 10/10 đặc trưng |
| `node scripts/bat-tu/kiem_khop.mjs` (lá số giả `12/08/1994`) | Đạt: `1/1` ca khớp từng byte (`phieu.json` 55.943 byte, `phieu_may.json` 5.821 byte) |
| `node scripts/bat-tu/kiem_doi.mjs` & `kiem_can_cu.mjs` | `3/3` ca đổi đúng; `367/554` (66%) chip 3 ca, `34/41` (83%) bài mẫu |
| `node scripts/kiem/kiem_hau_truong.mjs` | Đạt **110/110** (thêm kiểm nút `.go` <= `900 px` ở `1440×900`) |
| `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` (Chromium & WebKit) | Chromium đạt hết; WebKit **45 đạt, 0 trượt** |
| `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` (Chromium & WebKit) | Chromium **55/55**; WebKit **55/55** |
| `node scripts/kiem/kiem_tro_nang.mjs` (Chromium & WebKit) | Chromium & WebKit đều đạt hết (`0` vùng chạm nhỏ, `0` tràn ngang trên 16 trạng thái `390 px` và 6 trạng thái `200%`) |
| `node scripts/kiem/kiem_la_so_tu_vi.mjs` | Đạt toàn bộ: `0` cắt chữ, `0` tràn ô (7 lá số × 5 khổ × 3 theme); `21/21` quét Tuần/Triệt/đường nối/hướng đạt |
| `node scripts/kiem/so_tu_vi.mjs ../docs/thiet_ke/viec1_anh/so_tu_vi` | **18/18 ảnh trùng** |
| `node scripts/kiem/kiem_tuong_phan.mjs dong` | **Sáng 87/87, Ấm 87/87, Tối 87/87** |
| `node scripts/kiem/kiem_duong_noi.mjs` | Đạt **105/105 ca** |
| `node scripts/kiem/kiem_in.mjs` | Đạt toàn bộ (Tử Vi 29 trang × 3 theme, Bát Tự 15 trang × 3 theme, ẩn tên, Bát Tự chưa có bài 1 trang) |
| `node scripts/kiem/chup_2b.mjs ../docs/thiet_ke/viec1_anh` | Chụp xong 67 ảnh (`1440` & `390` × 3 theme), không tràn, không lỗi console |
| Quét `3_ca_mau` trong `web/.next` | `0` tệp khớp |

## 3. Đã đổi gì

**Mã băm khóa dữ liệu giữ nguyên:**
- Bộ tính Bát Tự `engine/bat_tu/` (R12.2): SHA-256 `D59EA8153416B3421974A235757FAFFAB0F4F09126F39FEE632097747E03878D` (`chep_bo_tinh.mjs` kiểm 76 tệp).
- Gói luận Tử Vi `luan/goi/tu_vi/v1/mo_ta.json`: SHA-256 `EFF835C9221112AD6AE7A35D8B18739CD2F2B4598CA384CAB09D1672A211F42A` (`chep_goi_luan.mjs` kiểm 15/15 tệp).

**Các nhóm tệp đã sửa/tạo:**
- **Nguồn PA4 & CSS sinh tự động:** `docs/thiet_ke/phuong_an/nguon/{pa4_theme.css, pa4_o.css, pa4_o.js, pa4.html}`, thêm `web/scripts/dung_pa4.mjs`, dựng lại `docs/thiet_ke/phuong_an/{pa4_kieu_ouranic.html, thu_o_cung.html}` và chép sang `web/src/styles/pa4/{theme,o,trang}.css`. Lý do: đồng bộ phân cấp sao (tạp diệu `--fs-tap-o`, đường kẻ mảnh trên `.o-sao`, tách hàng tạp diệu khỏi sát tinh), Thiên Bàn, thanh đầu 54 px, cột 38/62, giảm độ gắt đường nối, và sửa cuộn ngang `.tl2` ở `390 px`.
- **Tử Vi:** `web/src/lib/tuvi/hinh.ts` (đồng bộ `xepCot` và cỡ chấm `2.5/2.0*u`), `web/src/components/tuvi/LaSo.tsx` (`Center` thêm nạp âm/thuận nghịch lý; cập nhật `selRef` bằng `useLayoutEffect`), `web/src/components/tuvi/TrangTuVi.tsx` (bỏ `Lưu nhật`/`Lưu thời`, dời `#vcs` lên trên lá số và ẩn khi `Bản mệnh`, xếp tab 6+7, hỗ trợ `flushSync` trên `window.__hhTuVi`), `web/src/components/tuvi/phan-tich.tsx` (thêm phụ đề `.ch-phu`, đổi đỉnh radar `"Tình cảm"` thành `"Tình duyên"`).
- **Bát Tự & mẫu:** `web/src/components/bat-tu/BanTuTru.tsx` & `web/src/styles/bat-tu.css` (sửa lưới con `7:5` và co giãn đều chiều cao 4 trụ; lưới Đại vận 5 cột từ `761 px`), `KhoiNguHanh.tsx` (hàng `.bt-luc-nh` hiện hành + `%`, bỏ `"tính tự động"` và chip lặp), `TrangBatTu.tsx` (xếp tab 6+5, bỏ `.pb-khay`), `KhungLuan.tsx` (ẩn mã bảng nội bộ như `(LK-3)` bằng `laMaBang`/`sachMaBang`, giữ nguyên `C1..C4` và `K1.x` ở phần căn cứ), `web/src/du-lieu/bat-tu-mau/{bai_luan.md, ../bat-tu-mau.json}` (gỡ `(LK-3)` ở lời mở bài mẫu).
- **Chữ, hồ sơ, nhập liệu, trang chủ, `/phuong-phap` & cấu hình:** `web/src/chu/vi.ts`, `web/src/lib/ho-so.ts` (thống nhất `GIA_MAU = GIA_BAT_TU` tên `"Lá số mẫu"`), `web/next.config.ts` (`boLuat()` đọc `mo_ta.json`), `web/src/components/khung/ThanhDau.tsx` (bỏ `DONG_PHIEN_BAN` ở chân trang), `web/src/components/nhap/LapLaSo.tsx` (đổi `Ngày → Tháng → Năm`, gập trường phụ `.fc-phu`, bỏ `01 /`, `.fc-bar`, `"Xem trước"`), `web/src/components/trang-chu/TrangChu.tsx` (hiện sẵn mô tả tranh, hạ cấp thẻ Sắp có, tách mục mobile `Sắp mở thêm`, đặt link `Xem lá số mẫu` ở chân trang), `web/src/app/phuong-phap/page.tsx`, `web/src/styles/site.css`.
- **Kiểm thử & ảnh nghiệm thu:** `web/scripts/kiem/{kiem_hau_truong.mjs, kiem_tuong_tac_tu_vi.mjs, so_tu_vi.mjs}` và bộ ảnh `docs/thiet_ke/viec1_anh/`.

## 4. Ví dụ chữ giao diện (trước → sau)

| Vị trí | Trước Việc 1 | Sau Việc 1 |
|---|---|---|
| Đầu trang kết quả (`KET_QUA.tangThoiGian`) | `"Tầng thời gian"` | `"Thời điểm xem"` |
| Nút thu gọn (`KET_QUA.thuVeEsc`) | `"Thu gọn, hiện lại lá số (Esc)"` | `"Thu gọn, hiện lại lá số"` |
| Tải ảnh Bát Tự (`BAT_TU.anhKhay`) | `"Ảnh khay lá số (PNG)"` | `"Tải ảnh lá số"` |
| Khối Ngũ hành (`BAT_TU.tomTatLuc`, `mayDo`) | `"Đo lực ngũ hành (tính tự động)"` / `"Mất cân bằng nhẹ"` | Bỏ dòng `"tính tự động"`; hiển thị trực tiếp `"Ngũ hành nổi trội"` + hàng `%` |
| Tiêu đề khối bộ máy (`LUAN.boChon`, `nutThat`, `trucDiaChi`) | `"Nút thắt thiên can"`, `"Trục địa chi"`, `"Điểm nghẽn"`, `"Mạch xuyên suốt"` | `"Tương tác nổi bật"`, `"Tương tác ở hàng thiên can"`, `"Quan hệ ở hàng địa chi"`, `"Nút cộm"` |
| Thẻ đường nối (`LUAN.d3.truc`) | `"Dòng khí:"` | `"Nhóm sao / lực liên quan:"` |
| Đỉnh biểu đồ Tử Vi (`phan-tich.tsx`) | `"Tình cảm"` | `"Tình duyên"` |
| Mở bài Bát Tự mẫu (`bai_luan.md`) | `"Hồ sơ mệnh ... (LK-3)."` | `"Hồ sơ mệnh ..."` (và `KhungLuan.tsx` tự lọc mã bảng nội bộ nếu còn ở phiếu) |

## 5. Chưa xong và rủi ro

- Phần gọt câu chữ YAML trong kho lời Tử Vi (**Mục 9.2** của `BAN_GIAO.md`: `menh.yaml`, `tai_bach.yaml`, `"thu vén"`) tách thành bước kế tiếp ngay sau Việc 1 theo đúng thứ tự trong `BAN_GIAO.md`.
- Nhánh giao diện cổ điển `alt-thien-ban` và gói dữ liệu nền Bát Tự (`WP12` → `WP8`) chưa động tới trong Việc 1.
- Các phần kiểm bằng mắt trên điện thoại thật (Safari, trình duyệt trong ứng dụng Zalo/Messenger) theo `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md` vẫn cần thực hiện khi thử tay trên máy thật.

## 6. Cần người dùng quyết

Không còn câu hỏi treo trong phạm vi **Việc 1** (Hướng 2 đã triển khai và nghiệm thu đầy đủ, đã gộp vào `main` ở máy nhà và chưa `git push`). Bước kế tiếp đề xuất: làm **Mục 9.2** (gọt 4 mẫu câu chữ YAML Tử Vi + chạy lại `xuat_goi.py` & `kiem_khop_luan.mjs`), hoặc tiếp tục nhánh `alt-thien-ban` / `WP12 → WP8`.
