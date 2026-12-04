# Báo cáo WP2: Chuẩn chữ chạy được (`luan/`)

Ngày lập: 2026-11-29 (`+07:00`).

## 1. Kết quả
Đạt. Đã khởi tạo cấu trúc thư mục `luan/` theo `04` mục 10, xây dựng đầy đủ từ điển thay từ (`74` mục + `38` từ nhạy cảm), bộ `36` câu nối cho 4 quan hệ, bảng `14` chủ đề đóng, và bộ kiểm chữ `lint_chu.py` cùng bộ kiểm thử đạt 100%.

## 2. Số đo

| Hạng mục | Trước WP2 | Sau WP2 | Ngưỡng |
|---|---|---|---|
| Thư mục và tệp `luan/chung/` | chưa có | 7 tệp (`README.md`, `chu_de.json`, `vi_du_nguoi_dung.yaml`, `tu_dien_thay.yaml`, `cau_noi.yaml`, `lint_chu.py`, `test_lint_chu.py`) | Đủ cấu trúc `04` mục 10 |
| Mục thay từ (`tu_dien_thay.yaml`) | 22 mục (bảng `05` mục 3) | **74 mục thay từ** (+52 mục từ `pa4_luan.js` và 300 `claim_text`) + **38 cụm nhạy cảm** | Tối thiểu +40 mục mới |
| Câu nối (`cau_noi.yaml`) | 0 | **36 câu nối** (4 quan hệ × 9 câu, điểm tự nhiên 4–5) | 8–10 câu/quan hệ |
| Kiểm thử câu "Trước" (`05` mục 5.3) | chưa có | **6/6** câu bị chặn | 100% bị chặn |
| Kiểm thử câu "Sau" (`05` mục 5.3) | chưa có | **5/5** câu qua (0 lỗi chặn, 0 cảnh báo) | 100% đạt |
| Kiểm tra `cau_noi.yaml` qua `lint_chu.py` | chưa có | **36/36** đạt (0 lỗi chặn, 0 cảnh báo) | 0 lỗi chặn |

## 3. Đã đổi gì
- Tạo `luan/README.md` và cấu trúc thư mục `luan/chung/`, `luan/tu_vi/`, `luan/bat_tu/`, `luan/goi/`.
- Tạo `luan/chung/chu_de.json`: 14 chủ đề đóng dùng chung cho Tử Vi và Bát Tự.
- Tạo `luan/chung/vi_du_nguoi_dung.yaml`: rỗng (`vi_du: []`) kèm chú thích mẫu.
- Tạo `luan/chung/tu_dien_thay.yaml`: tổng hợp bảng `05` mục 3, các cụm máy ghép từ `docs/thiet_ke/phuong_an/nguon/pa4_luan.js` và 300 `claim_text` ngẫu nhiên từ `tuvi_kb.sqlite` (hạt giống `20261129`).
- Tạo `luan/chung/cau_noi.yaml`: đủ 4 quan hệ (`bo_sung`, `doi_lap`, `he_qua`, `dieu_kien`), mỗi quan hệ 9 câu nối tự nhiên.
- Tạo `luan/chung/lint_chu.py` (thuần thư viện chuẩn Python 3): đọc YAML cấu trúc `luan/`, kiểm đủ 6 lỗi chặn (`tu_cam`, `ten_sao_hv`, `ten_cung_hv`, `nhay_cam`, `cau_qua_dai`, `lap_tu_chuc_nang`, `chua_soat`) và 5 cảnh báo (`cau_hoi_dai`, `lap_mo_dau`, `lap_cum_4_chu`, `han_viet_cao`, lỗi dấu câu).
- Tạo `luan/chung/test_lint_chu.py`: kiểm thử tự động các câu mẫu ở `05` mục 5.3, lỗi nhạy cảm/câu dài/chưa soát và toàn bộ `cau_noi.yaml`.

## 4. Ví dụ đầu ra kiểm thử `test_lint_chu.py`
```text
=== Kiểm tra các câu TRƯỚC (bắt buộc bị CHẶN) ===
  [PASS] truoc_1: 4 lỗi chặn (['tu_cam', 'tu_cam', 'tu_cam', 'ten_sao_hv'])
  [PASS] truoc_2: 5 lỗi chặn (['tu_cam', 'tu_cam', 'tu_cam', 'tu_cam', 'tu_cam'])
  [PASS] truoc_3: 2 lỗi chặn (['tu_cam', 'tu_cam'])
  [PASS] truoc_4: 2 lỗi chặn (['tu_cam', 'tu_cam'])
  [PASS] truoc_5: 2 lỗi chặn (['ten_sao_hv', 'lap_tu_chuc_nang'])
  [PASS] truoc_6: 1 lỗi chặn (['tu_cam'])
=== Kiểm tra các câu SAU (bắt buộc QUA 0 lỗi chặn) ===
  [PASS] sau_1..sau_5: chan=0 cb=0
=== Kiểm tra cau_noi.yaml ===
  cau_noi.yaml: checked=36, chan=0, cb=0
```

## 5. Chưa xong và rủi ro
- `lint_chu.py` chỉ kiểm tra được các lỗi hình thức, từ điển và quy tắc ngữ cảnh cơ bản; độ tự nhiên và độ trung thành nội dung vẫn cần lượt đọc soát hai vòng ở WP5.
- Trình đọc YAML nội bộ hỗ trợ chuẩn định dạng phẳng/danh sách của `luan/`, chưa hỗ trợ các cú pháp YAML phức tạp như anchor/alias (`&`/`*`).

## 6. Cần người dùng quyết
- Không có mục mới ngoài D1 (`05` mục 6) đang áp dụng theo đề xuất.
