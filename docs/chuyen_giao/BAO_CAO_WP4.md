# Báo cáo WP4: Bộ ca chuẩn (`luan/tu_vi/kiem/` và `luan/bat_tu/kiem/`)

Ngày lập: 2026-11-29 (`+07:00`).

## 1. Kết quả
Đạt. Đã tạo bộ 50 lá số giả Tử Vi (trải đều 12 vị trí Tử Vi, qua `@nhatnguyet/ziwei`), bộ đặc trưng chuẩn và cầu nối `tvdsl.Chart` (`50/50` đạt), bộ 31 ca sách kèm `172` ý lời tác giả (soát mẫu `10/10` ca khớp 100%), bộ chấm cổng chất lượng `cham.py`, và bộ 50 lá số giả Bát Tự qua `bazi_calc.py` + `phieu_may.py`.

## 2. Số đo

| Hạng mục | Trước WP4 | Sau WP4 | Ngưỡng |
|---|---|---|---|
| Lá số giả Tử Vi (`la_so_gia_50.json`, `dac_trung_50.json`) | 0 | **50 lá số** (`Nam=26, Nữ=24`, Tử Vi `Tý:5, Sửu:5, Dần..Hợi:4`) | 50 lá số, đều 12 vị trí |
| Chuyển đổi sang `tvdsl.Chart` (`chuyen_doi.py`) | chưa có | **50/50 đạt** | 100% |
| Ca sách tách ý (`ca_sach.json`) | 0 | **31 ca sách, 172 ý tác giả** (soát mẫu 10 ca: `61/61` ý khớp trích gốc) | Rút từ bảng `cases`, soát 10 ca |
| Bộ chấm cổng chất lượng (`cham.py`) | chưa có | Đủ 8 cổng máy (`04` mục 9.2) | Chạy sạch |
| Lá số giả Bát Tự (`luan/bat_tu/kiem/ca/la_so_gia_50.json`) | 0 | **50/50 đạt** qua `bazi_calc.py` + `phieu_may.py` | 50 lá số giả, không ca thật |

## 3. Đã đổi gì
- `luan/tu_vi/kiem/sinh_la_so_gia.mjs`: sinh 50 lá số giả tất định (hạt giống `20261129`), tránh toàn bộ ngày sinh ca mẫu thật, xuất `la_so_gia_50.json` (SHA-256: `4F67008710E2BE8E8A3820D9BBFD1B4CF297F308C5F5AF886BB5A98EF442D585`) và `dac_trung_50.json` (SHA-256: `0BADC04E65374613221A2846D4F6F8F5485BEDC5BD0791A82D57E6996B0D4572`).
- `luan/tu_vi/dac_trung/DINH_DANG.md` và `luan/tu_vi/dac_trung/chuyen_doi.py`: định dạng đặc trưng chuẩn giữa `@nhatnguyet/ziwei` và `tvdsl.Chart`.
- `luan/tu_vi/kiem/ca/ca_sach.json` (SHA-256: `BDB1BF6DA102DA68A886785A8A1EE13CEA8C536ADA606779E08306CFDA213697`): 31 ca lá số cụ thể rút từ 70 bài bảng `cases`.
- `luan/tu_vi/kiem/cham.py`: chấm Truy nguyên, Đã soát, Mâu thuẫn, Lặp cụm 4 chữ, Độ dài, Tất định (SHA-256), Độ phủ ý trên `ca_sach.json`, và Lint chữ (`lint_chu.py`).
- `luan/bat_tu/kiem/sinh_la_so_gia_bat_tu.py` và `luan/bat_tu/kiem/ca/la_so_gia_50.json` (SHA-256: `909632FC1E1CB3D79DC7BC944DD655C15BCA66AFEEB8C1D1B5C2BC62EE41C530`).

## 4. Ví dụ đầu ra và soát 10 ca sách mẫu
- `TV_GIA_01`: `1989-03-17`, `22:30` (Hợi), Nam, Mệnh tại Hợi, Tử Vi tại Tý.
- `BT_GIA_01`: `1959-07-22`, `09:25`, Nam (`--mien nam`), xuất đủ `phieu` và `phieu_may`.
- **10 ca sách soát khớp 100% trích gốc:** `case_id` `14` (Ái Vân, `6/6`), `52` (`7/7`), `63` (Thiên Lương Ngọ, `5/5`), `29` (Donald Trump, `7/7`), `22` (`5/5`), `15` (cụ Hà Uyên, `9/9`), `51` (Clinton, `5/5`), `74` (Vũ Sát Mão, `7/7`), `73` (`5/5`), `23` (Ronald Reagan, `5/5`).

## 5. Chưa xong và rủi ro
- Nhiều ca sách trong `ca_sach.json` chỉ ghi cung Mệnh và sao chính (ví dụ "Cự Môn tại Hợi", "Vũ Khúc Thất Sát tại Mão") mà không ghi đầy đủ ngày giờ sinh dương lịch để dựng nguyên lá số qua `@nhatnguyet/ziwei`; khi đo độ phủ ý ở WP5 sẽ đối chiếu trực tiếp những ca có thông tin ngày/giờ/cung Mệnh khớp với thế sao tương ứng.

## 6. Cần người dùng quyết
- Không phát sinh câu hỏi mới.
