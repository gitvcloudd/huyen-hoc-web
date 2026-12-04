# Báo cáo WP1: Soát độ trung thành của luật (`tuvi_kb.sqlite`)

Ngày lập: 2026-11-29 (`+07:00`).

## 1. Kết quả
**Đã hoàn thành soát máy toàn bộ `26.045` luật và soát người `200` luật phân tầng; kích hoạt điều kiện dừng WP1 để báo cáo** vì tỉ lệ lỗi chung ước lượng trên toàn cơ sở dữ liệu là **`13,97%`** (`can_sua` + `sai`), vượt ngưỡng dừng **`> 10%`** trong `06_GOI_VIEC_DOT_1.md`. Riêng tỉ lệ **`sai` hẳn** (sai/bịa kết luận hoàn toàn) là **`2,97%`**.

## 2. Số đo

### 2.1 Năm phép kiểm máy (`scripts/20_kiem_trung_thanh.py`) × đợt trích (`26.045` luật)

| Đợt trích | Tổng | `thieu_sao` | `thieu_chi` | `bo_ve_hoac` | `sao_ocr_sai` | `tu_bang_bieu` | Có >= 1 cờ |
|---|---:|---:|---:|---:|---:|---:|---:|
| Pilot (`rule_id <= 182`) | 182 | 15 (8,2%) | 8 (4,4%) | 5 (2,7%) | 11 (6,0%) | 0 (0,0%) | 36 (19,8%) |
| Swarm v1 | 7.042 | 246 (3,5%) | 104 (1,5%) | 419 (6,0%) | 810 (11,5%) | 596 (8,5%) | 1.815 (25,8%) |
| Canary v2.0 | 620 | 29 (4,7%) | 148 (23,9%) | 6 (1,0%) | 19 (3,1%) | 34 (5,5%) | 216 (34,8%) |
| API v2.1/v2.2 | 4.908 | 308 (6,3%) | 357 (7,3%) | 74 (1,5%) | 440 (9,0%) | 190 (3,9%) | 1.168 (23,8%) |
| Swarm v2.2 | 13.293 | 1.211 (9,1%) | 1.526 (11,5%) | 91 (0,7%) | 1.688 (12,7%) | 1.307 (9,8%) | 4.573 (34,4%) |
| **TỔNG** | **26.045** | **1.809 (6,9%)** | **2.143 (8,2%)** | **595 (2,3%)** | **2.968 (11,4%)** | **2.127 (8,2%)** | **7.808 (30,0%)** |

### 2.2 Kết quả soát người `200` luật phân tầng (và ước lượng có trọng số toàn DB)

| Đợt trích | Mẫu | `ok` | `can_sua` | `sai` | Lỗi mẫu thô | Ước lượng lỗi DB (`can_sua+sai`) | Ước lượng `sai` hẳn DB |
|---|---:|---:|---:|---:|---:|---:|---:|
| Pilot | 10 | 8 | 1 | 1 | 20,0% | 18,3% | 4,9% |
| Swarm v1 | 50 | 46 | 1 | 3 | 8,0% | 7,5% | 6,2% |
| Canary v2.0 | 15 | 8 | 7 | 0 | 46,7% | **44,9%** | 0,0% |
| API v2.1/v2.2 | 45 | 32 | 12 | 1 | 28,9% | **20,2%** | 2,8% |
| Swarm v2.2 | 80 | 69 | 10 | 1 | 13,8% | **13,6%** | 1,4% |
| **TỔNG** | **200** | **163** | **31** | **6** | **18,5%** | **13,97%** *(vượt 10%)* | **2,97%** |

### 2.3 Tỉ lệ dương tính giả (False Positive) của từng phép kiểm máy trên mẫu 200
- `thieu_sao`: `16/24` (`66,7%`) — chủ yếu do tên sao nhắc tới ở câu giải thích/ví dụ không phải điều kiện chính.
- `thieu_chi`: `13/19` (`68,4%`) — chủ yếu do chi ở vế so sánh hoặc trường hợp đã ghi vào cung khác.
- `bo_ve_hoac`: `6/8` (`75,0%`) — do chữ "hoặc" nằm ở phần giải thích kết quả.
- `sao_ocr_sai`: `22/29` (`75,9%`) — lỗi chính tả OCR nằm ở `exact_quote` nhưng mô hình đã chuẩn hóa đúng vào `stars_json`/`claim_text`.
- `tu_bang_bieu`: `12/15` (`80,0%`) — đoạn phú chia nhiều dòng ngắn không phải bảng liệt kê nhầm hàng.

### 2.4 Thử nghiệm riêng 100 luật Swarm v1 (`7.042` luật không tính Pilot)
- Tỉ lệ biên dịch trọn `tvdsl.py` **trước** chuẩn hóa `19`: **`15/100 (15%)`**.
- Sau áp dụng các quy tắc chuẩn hóa `19_chuan_hoa_modifier.py` trong bộ nhớ: chỉ đổi được **`1` modifier**, `tvdsl.py` giữ nguyên **`15/100 (15%)`**.
- **Đề xuất cho Swarm v1:** **Chỉ giữ cho tab Căn cứ & tìm kiếm** (không chạy lại `19` vì vô hiệu với tên sao gộp/văn xuôi tự do của v1; các cuốn quan trọng ở Đợt 0–3 nếu cần đưa vào bộ luận tự động sẽ trích lại bằng v2.2 ở giai đoạn sau).

## 3. Đã đổi gì
- Sao lưu DB trước khi sửa cấu trúc: `D:\AI AGENTS\Daily chat\tuvi-kb\backups\tuvi_kb_20261129_171240_truoc_wp1_schema.sqlite` (SHA-256 `FE435E52D75A1CB4B8137451B8878A234849B59DA815D475A957580B3B1958F`).
- Thêm cột `status` (`DEFAULT 'ok'`) vào bảng `rules` và tạo bảng `rule_audit (audit_id, rule_id, loai_loi, mo_ta, nguoi_soat, ngay)` trong `tuvi_kb.sqlite` (không xóa bất kỳ dòng nào của `rules`, không sửa `exact_quote`).
- Tạo `D:\AI AGENTS\Daily chat\tuvi-kb\scripts\20_kiem_trung_thanh.py`, xuất `work/wp1_audit/summary_20.json`, `sample_200.json`, `audit_part1.json`, `audit_part2.json`.
- Ghi `39` dòng lỗi thực vào `rule_audit` (`37` từ mẫu 200 + `11387`, `12672` theo `05` mục 8) và cập nhật `rules.status` cho 202 luật đã rà.
- **SHA-256 `tuvi_kb.sqlite` sau cập nhật WP1:** `BECAF220C3F289D81EEA4DF4AF87AB366AC76D042456681A4670EE469DF0AC86`.

## 4. Ví dụ lỗi thực phát hiện trong soát mẫu
1. `rule_id=15506` (`p3a_t2_017_d12_10`, `can_sua`, `bo_ve_hoac`): trích `"Cung Mạnh hoặc cung Quan-lộc có Tử-vi hay Thiên-phủ đồng cung với Kình-dương..."` nhưng điều kiện chỉ giữ `Mệnh` + `Tử Vi`, bỏ vế `Quan Lộc` và `Thiên Phủ`.
2. `rule_id=7539` (`p3a_t1_030_d07_03`, `can_sua`, `thieu_chi`): trích nêu Phá Quân tại `Tý, Ngọ, Thìn, Tuất`, nhưng `branch` chỉ ghi `Tý`.
3. `rule_id=17987` (`p3a_t2_013_d12_06`, `can_sua`, `thieu_sao`): trích `"Mão Dậu thủ mệnh... Song Hao"`, nhưng để rỗng `stars=[]` và gán nhầm Đại Hao, Tiểu Hao vào `hội chiếu`.
4. `rule_id=17593` (`p3a_t2_012_d12_05`, `can_sua`, `sai_y`): trích `"Canh niên, Mão vị không hiềm / Tuổi Nhâm, cung Ngọ quý quyền hanh thông"`, nhưng gán kết luận của tuổi Nhâm ở Ngọ sang tuổi Canh ở Mão.
5. `rule_id=18531` (`p3a_t2_013_d12_06`, `can_sua`, `sai_y`): trích nói về hạn `"Cự-môn Hỏa-kỵ phải phòng giếng ao"`, nhưng gán nhầm `palace='Tật Ách'`.
6. `rule_id=6143` (`p3a_t1_035_d08_03`, `sai`, `them_y`): tự thêm `branch='Ngọ'` khi `exact_quote` không hề nhắc cung Ngọ.
7. `rule_id=11103` (`p3a_t2_045_d24_08`, `sai`, `them_y`): claim tự bịa `"gây bất hạnh âm thầm"` và nhầm `Thủy cục` thành `Thủy Nhị Cục`.

## 5. Danh sách shard có tỉ lệ lỗi thực `> 5%` trong mẫu
- **Ưu tiên trích lại bằng v2.2:** `p3a_t1_030_d07_03` (`6/10` lỗi trong mẫu — 60%, đặc trưng lỗi bỏ chi/trạng thái suy ra của Canary v2.0); nhóm `doc 19` (`d19_02, 04, 05, 06, 07, 08`, tổng cộng `9/25` trong mẫu, chủ yếu do thiếu chi/sao phụ); `p3a_t2_045_d24_08` (`1/1`), `p3a_t1_035_d08_03` (`1/2`), `p3a_t1_029_d07_02` (`1/2`), `p3a_t1_034_d08_02` (`1/3`).
- **Nhóm Swarm v2.2 (`d12_05, d12_06, d12_08, d12_10, d20_05`, `d4866_02, 05, 06`):** lỗi thực chủ yếu là lỗi `can_sua` thiếu 1 sao phụ hoặc nhầm tọa thủ/hội chiếu ở thơ phú cổ (`~13,6%`); lỗi `sai` hẳn rất thấp (`1,4%`).

## 6. Cần người dùng quyết (điểm dừng WP1 `> 10%`)
Tỉ lệ lỗi chung ước lượng (`can_sua + sai`) là **`13,97%`** (`> 10%`), trong khi lỗi **`sai` hẳn** chỉ **`2,97%`**. Đề xuất phương án xử lý:
1. **Không dừng WP5 (lát mỏng cung Mệnh):** Bởi trong WP5 mọi ý luận đưa vào thư viện lời đều được đối chiếu trực tiếp với `exact_quote` và soát hai lượt ở cấp độ từng câu, hơn nữa lỗi `sai` hẳn ở Swarm v2.2 chỉ `1,4%`. Khi gom ý luận cung Mệnh, loại bỏ `status='sai'`, ưu tiên luật biên dịch sạch và đối chiếu câu trích khi viết 132 đoạn lõi + 200 câu bổ sung.
2. **Làm sạch có trọng tâm:** Trích lại 2 shard Canary v2.0 (`d07_03`, `d05_01`) bằng chuẩn v2.2 và viết script sửa tự động một số mẫu lỗi lặp rõ ràng (`Palace='Tật Ách'` khi có `vào hạn`, `Song Hao hội chiếu` thành `stars` khi câu trích ghi `tọa thủ`) thành bản sửa mới trong `rule_audit`/bảng sửa.
