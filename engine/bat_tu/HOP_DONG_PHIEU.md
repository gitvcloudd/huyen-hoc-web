# HỢP ĐỒNG PHIẾU DỮ LIỆU BÁT TỰ (C1)

- **Phiên bản hợp đồng:** `1.0`
- **Phiên bản gói skill áp dụng:** `R12.4` (`bazi_calc.py`: `R11-calc 1.4`; `phieu_may.py`: `R12-may 1.3`)
- **Mục đích:** Khóa ổn định lược đồ JSON đầu ra của `phieu.json`, `phieu_may.json` và bộ mã tri thức trong `knowledge/co_so_the.json` cho tầng luận nền (`WP8`) và giao diện website. Mọi thay đổi phá vỡ cấu trúc khóa, kiểu dữ liệu hoặc đổi/xóa mã thẻ đều phải ghi `CHANGELOG` và tăng số phiên bản hợp đồng (`hop_dong`). *(Ghi chú R12.4: trong `phieu_luan.md` hỗ trợ song song tên trường chuẩn hóa mới `Cấu trúc lá số` / `hướng sinh hóa` / `biểu hiện` / `điểm vướng` / `cách làm` / `mốc tháng` cùng các tên trường cũ của `R12.0`–`R12.3`.)*
- **Ví dụ minh họa trong tài liệu này:** dùng lá số giả `12/08/1994 07:20`, nữ, giờ Việt Nam (`Giáp Tuất · Nhâm Thân · Canh Ngọ · Canh Thìn`).

---

## 1. Lược đồ `phieu.json` (`18` khóa cấp 1)

Sinh bằng `python3 scripts/bazi_calc.py --ngay YYYY-MM-DD --gio HH:MM --gioi nam|nu [--nam-xem YYYY] [--so-nam N] --json --luu phieu.json`.

| # | Khóa | Kiểu | Mô tả & cấu trúc con | Ví dụ |
|---|---|---|---|---|
| 1 | `dau_vao` | `object` | `{ gio_dia_phuong, gioi_tinh, mui_gio, ghi_chu_mui_gio, quy_uoc_doi_ngay, gio_UTC }` | `"gio_dia_phuong": "12/08/1994 07:20", "gioi_tinh": "nu"` |
| 2 | `am_lich` | `object` | `{ ngay: int, thang: int, nam: int, nhuan: bool, chuoi: string }` | `"06/07/1994 (Giáp Tuất)"` |
| 3 | `tiet` | `object` | `{ tiet_truoc, luc_tiet_truoc, tiet_sau, luc_tiet_sau, phut_tu_tiet_truoc, phut_den_tiet_sau, kinh_do_mat_troi }` | `"tiet_truoc": "Lập Thu", "phut_tu_tiet_truoc": 6136` |
| 4 | `tu_tru` | `array[4]` | Danh sách 4 trụ (`Năm`, `Tháng`, `Ngày`, `Giờ`): `{ tru, can_chi, can, chi, hanh_can, hanh_chi, thap_than_can, tang_can: [{ can, thap_than, vi_tri }], truong_sinh_nhat_chu: { he_duong_thuan_am_nghich, he_ngu_hanh_dong_hanh } }` | `"tru": "Ngày", "can_chi": "Canh Ngọ"` |
| 5 | `nguyet_lenh` | `object` | `{ chi, mua, ban_khi, hanh_ban_khi }` | `{ "chi": "Thân", "mua": "đầu thu", "ban_khi": "Canh", "hanh_ban_khi": "Kim" }` |
| 6 | `nhat_chu` | `object` | `{ can, hanh, am_duong }` | `{ "can": "Canh", "hanh": "Kim", "am_duong": "dương" }` |
| 7 | `ranh_gio` | `object` | `{ canh, phut_tu_dau_canh, phut_den_canh_sau, tru_gio_canh_truoc, tru_gio_canh_sau }` | `"canh": "giờ Thìn", "phut_tu_dau_canh": 20` |
| 8 | `quan_he_nguyen_cuc` | `array` | Mỗi phần tử `{ giua: "<Trụ1> - <Trụ2>", quan_he: string[] }` | `"giua": "Năm - Ngày", "quan_he": ["Giáp xung Canh (thiên can tương xung)", "Tuất Ngọ bán tam hợp (cục Hỏa)"]` |
| 9 | `to_hop_ba_chu` | `array[string]` | Các tổ hợp 3 trụ trong nguyên cục (nếu có) | `[]` |
| 10 | `thong_can` | `array[4]` | `{ can: "<Can> trụ <Trụ>", goc: string[] }` (gốc cùng hành trong 4 chi) | `"can": "Giáp trụ Năm", "goc": ["Ất ở chi Thìn trụ Giờ (trung khí)"]` |
| 11 | `khong_vong` | `object` | `{ theo_tru_ngay: { tuan, chi: string[2], chi_nguyen_cuc_roi_vao: string[] }, theo_tru_nam: { ... } }` | `"tuan": "Giáp Tý", "chi": ["Tuất", "Hợi"], "chi_nguyen_cuc_roi_vao": ["Năm"]` |
| 12 | `dich_ma` | `object` | `{ theo_chi_nam: string, theo_chi_ngay: string, co_trong_nguyen_cuc: string[] }` | `"theo_chi_ngay": "Thân", "co_trong_nguyen_cuc": ["Tháng"]` |
| 13 | `khoi_van` | `object` | `{ chieu, ly_do, tinh_den, so_ngay, quy_doi, ngay_khoi_van }` | `"chieu": "nghịch", "quy_doi": "1 năm 5 tháng 1 ngày"` |
| 14 | `dai_van` | `array[10]` | `{ thu_tu, can_chi, tu, den, tuoi, thap_than_can, tang_can_chi: string[], quan_he_voi_nguyen_cuc: string[] }` | `"can_chi": "Tân Mùi", "tu": "01/1996", "den": "01/2006"` |
| 15 | `luu_nien` | `array[N]` | Độ dài mặc định `N = 5` (tùy chọn `--so-nam 1..20`). Mỗi năm: `{ nam, can_chi, hieu_luc, tuoi_duong_lich, tuoi_mu, thap_than_can, tang_can_chi, giao_van_trong_nam, theo_dai_van, ghi_chu, luu_nguyet: array[12] }` (`luu_nguyet`: `{ thang, tiet, can_chi, tu, den, thap_than_can, dai_van, quan_he, ghi_chu }`) | `"nam": 2026, "can_chi": "Bính Ngọ"` |
| 16 | `canh_bao` | `array[string]` | Cảnh báo sát canh giờ, sát tiết, múi giờ chưa chắc | `["Giờ sinh cách mốc đổi canh 20 phút..."]` |
| 17 | `dieu_hau` | `object \| null` | Dòng tra từ `BANG_TRA_120_DIEU_HAU.csv` (`id`, `day_stem`, `month_branch`, `source_grade`, `candidate_*`, `use_rule`) | `"id": "DH-079", "day_stem": "Canh", "month_branch": "Thân"` |
| 18 | `script` | `object` | `{ phien_ban: string, hop_dong: string, sha256: string }` | `{ "phien_ban": "R11-calc 1.4", "hop_dong": "1.0", ... }` |

---

## 2. Lược đồ `phieu_may.json` (`15` khóa cấp 1)

Sinh bằng `python3 scripts/phieu_may.py --phieu phieu.json [--nen "..."] --luu phieu_may.json`.

| # | Khóa | Kiểu | Mô tả & cấu trúc con | Ví dụ |
|---|---|---|---|---|
| 1 | `script` | `object` | `{ phien_ban: string, hop_dong: string }` | `{ "phien_ban": "R12-may 1.3", "hop_dong": "1.0" }` |
| 2 | `tu_tru` | `array[4]` | 4 chuỗi `"<Can> <Chi>"` theo thứ tự Năm, Tháng, Ngày, Giờ | `["Giáp Tuất", "Nhâm Thân", "Canh Ngọ", "Canh Thìn"]` |
| 3 | `gioi` | `string` | `"nam"` hoặc `"nữ"` | `"nữ"` |
| 4 | `luc_ngu_hanh` | `object` | Tỉ lệ 5 hành cộng bằng ~1.0 (`Mộc`, `Hỏa`, `Thổ`, `Kim`, `Thủy`) | `{ "Mộc": 0.09, "Hỏa": 0.087, "Thổ": 0.231, "Kim": 0.403, "Thủy": 0.189 }` |
| 5 | `the_tinh_cach_may` | `array[string]` | Mã thẻ tính cách máy tự khớp (tập con trong `TT-01..TT-17`) | `["TT-01", "TT-12", "TT-16"]` |
| 6 | `f14` | `number` | Chỉ số độ hữu tình nguyên cục (thang đo máy `r12/huu_tinh.py`) | `3` |
| 7 | `cach_may` | `object` | `{ cach, chu, cach_lay, than, ung_vien: string[], ma_van: string[], ban_khi: string\|null, ma_van_ban_khi: string[] }` | `"cach": "Lộc Kiếp", "than": "thân cường", "ma_van": ["LK-3"]` |
| 8 | `luc_than` | `object` | `{ sao: string[], ly_do_sao, cung, cung_thap_than, sao_vi_tri: string[][], goi_y: string[] }` | `"cung": "Ngọ", "cung_thap_than": "Quan"` |
| 9 | `dich_ma_tu_binh` | `object \| null` | Bản sao `phieu.dich_ma` | `{"theo_chi_nam": "Thân", ...}` |
| 10 | `dich_ma_manh_phai` | `array[object]` | Dịch Mã mở rộng Manh phái: `{ goc, vi_tri, chi, bi_hop }` (nguồn tham khảo thứ hai) | `{"goc": "năm", "vi_tri": "tháng", "chi": "Thân", "bi_hop": []}` |
| 11 | `khong_vong` | `object \| null` | Bản sao `phieu.khong_vong` | `{"theo_tru_ngay": ...}` |
| 12 | `dai_van` | `array[10]` | `{ can_chi, tu, den, tuoi, phu_uc: int, bang: { <mã_vận>: { diem, chi_tiet, so_voi_phu_uc } } }` | `"phu_uc": -2` |
| 13 | `luu_nien` | `array[N]` | `{ nam, can_chi, cham_sao: string[], cham_cung: string[], dich_ma: string[], dich_ma_manh_phai: string[] }` | `"nam": 2026, "can_chi": "Bính Ngọ"` |
| 14 | `nen` | `object \| null` | `null` ở bước 1; `{ cach, dung, hi, ky }` ở bước 2 | `{"cach": "LK-3", "dung": "Hỏa", ...}` |
| 15 | `kiem_nen` | `object \| null` | `null` ở bước 1; `{ T, K, CH, SK, F13, chu_gay_ra, ty_le_hi_ky, TT02 }` ở bước 2 | `"TT02": "TT-02 có hiệu lực (từ hai mục)"` |

---

## 3. Khóa mã thẻ tri thức (`150` thẻ) & mẫu vận (`48` mã) trong `knowledge/co_so_the.json`

Toàn bộ mã thẻ và mã vận dưới đây được khóa ổn định từ hợp đồng `1.0`. Nếu cần đổi tên hoặc loại bỏ bất kỳ mã nào, bắt buộc ghi `CHANGELOG` và nâng phiên bản hợp đồng.

### 3.1. Danh sách `150` mã thẻ theo miền (`17` miền)

- `anh_em_ban_be` (`4`): `AE-01..AE-04`
- `cach_cuc` (`17`): `CC-01..CC-17`
- `con_cai` (`3`): `CC2-01..CC2-03`
- `nen_thuan_kho` (`3`): `CH-01..CH-03`
- `di_chuyen` (`5`): `DC-01..DC-05`
- `cha_me_goc_gac` (`5`): `GD-01..GD-05`
- `hon_nhan` (`18`): `HN-01..HN-18`
- `hoc_tap` (`10`): `HV-01..HV-10`
- `do_dieu_hoa` (`7`): `K1`, `T1..T6`
- `moi_truong` (`7`): `MT-01..MT-07`
- `nghe` (`11`): `NG-01..NG-11`
- `giay_to_tranh_chap` (`3`): `PL-01..PL-03`
- `suc_khoe` (`6`): `SK-01..SK-06`
- `tai_chinh` (`16`): `TI-01..TI-07`, `TI-11..TI-19` *(không có `TI-08..TI-10`)*
- `tinh_cach` (`17`): `TT-01..TT-17`
- `tinh_cam` (`11`): `TY-01..TY-11`
- `vi_the` (`7`): `VT-01..VT-05`, `VT-11..VT-12` *(không có `VT-06..VT-10`)*

### 3.2. Danh sách `48` mã mẫu vận (`van`)

- Chính Quan (`3`): `CQ-1..CQ-3`
- Tài (`11`): `TA-1..TA-11`
- Ấn (`5`): `AN-1..AN-5`
- Thực Thần (`6`): `TH-1..TH-6`
- Thất Sát (`6`): `SA-1..SA-6`
- Thương Quan (`6`): `TG-1..TG-6`
- Dương Nhận (`4`): `DN-1..DN-4`
- Lộc Kiếp (`7`): `LK-1..LK-7`

### 3.3. Nhóm `5` thẻ KHÔNG được ủng hộ qua kiểm chứng ngoài mẫu (`12_BANG_KIEM_NGOAI_MAU.md`)

Theo `co_so_the.json`, có đúng **5 thẻ** mang nhãn `do_chac = "kiểm không ủng hộ: chỉ dùng mức xu hướng hoặc khi tái luận"`:

1. **`TY-01`** — Năm gặp người yêu (kiểm ngoài mẫu 2/8, phân vị 44%: không dự báo được).
2. **`TY-02`** — Năm xác lập quan hệ tình cảm (kiểm ngoài mẫu 5/21, nền 24%, phân vị 53%: không dự báo được).
3. **`TY-03`** — Duyên tình cảm đến sớm (kiểm ngoài mẫu tuổi TB không khác biệt: không thấy khác).
4. **`TY-04`** — Duyên tình cảm đến muộn (cùng kết quả kiểm sớm/muộn ngoài mẫu: không thấy khác).
5. **`TY-09`** — Nhóm dấu hiệu dự báo thời điểm/tín hiệu tình cảm phụ chưa đứng vững khi kiểm ngoài mẫu.

**Quy tắc bắt buộc cho bài nền `WP8` và skill `R12.4`:**
- Trong bài nền (`WP8`): **loại trừ hoàn toàn 5 thẻ `TY-01`, `TY-02`, `TY-03`, `TY-04`, `TY-09`** khỏi phần luận chính.
- Trong skill `R12.4` (chạy có AI): nếu nhắc tới khoảng năm tình cảm thì chỉ viết ở mức `"xu hướng"` bằng lời mềm; `kiem_phieu.py` chặn cứng nếu dùng bất kỳ thẻ nào trong 5 thẻ trên với độ chắc `"nói thẳng"`.
- Ngoài ra, `TT-03..TT-11` (`9` thẻ) là nhóm đã kiểm ngoài mẫu cho thế cực mạnh (`"đã kiểm ngoài mẫu"`); `136` thẻ còn lại mang nhãn `"theo sách, chưa kiểm ngoài mẫu"`.
