# Bộ luận nền `luan/` — Vấn Thiên Các

Thư mục này chứa toàn bộ dữ liệu ý luận, thư viện lời đã soát, bộ ghép Python tham chiếu và bộ ca chuẩn cho hai môn **Tử Vi** và **Bát Tự**.

## Cấu trúc
- `chung/`: từ điển thay từ (`tu_dien_thay.yaml`), câu nối (`cau_noi.yaml`), danh sách 14 chủ đề đóng (`chu_de.json`), ví dụ góp ý của người dùng (`vi_du_nguoi_dung.yaml`) và công cụ kiểm chữ (`lint_chu.py`).
- `tu_vi/`:
  - `dac_trung/`: định dạng đặc trưng chuẩn xuất từ `@nhatnguyet/ziwei` và bộ chuyển sang `tvdsl.Chart`.
  - `y_luan/`: bản xuất JSONL các ý luận đã gom từ `tuvi_kb.sqlite` (lưu trong git để kho tự đủ khi dựng).
  - `loi/`: thư viện lời `doan_loi/` và `cau_bo_sung/` tách riêng khỏi dữ liệu luật.
  - `ghep/`: bộ khớp, chọn, viết tất định bằng Python (không gọi AI lúc chạy).
  - `kiem/`: 50 lá số giả, ca sách, script chấm cổng chất lượng (`cham.py`) và 5 bài mẫu HTML (`mau_menh/`).
- `bat_tu/`:
  - `dac_trung/`, `loi/`, `ghep/`, `kiem/`: cấu trúc tương ứng cho bài nền Bát Tự v1 (lấy đầu vào từ `phieu.json` và `phieu_may.json`).
- `goi/`: các gói dữ liệu đóng gói để đưa lên `web/`.

## Trường phái (chốt D7 ngày 29/11)
- Cả an sao và luận giải chia 2 phái: **Nam phái (Tam hợp)** (`nam_phai`) và **Phi Tinh Tứ Hóa (Bắc phái)** (`phi_tinh`).
- **v1** chỉ tập trung làm trọn **Nam phái**; mọi tệp dữ liệu và đầu ra của `luan/` gắn sẵn trường `phai: nam_phai` để mở khóa `phi_tinh` sạch sẽ ở v1.1.

## Cách chạy nhanh
```powershell
# Kiểm thử bảng kiểm tiếng Việt
python luan/chung/lint_chu.py --self-test

# Chạy bộ luận lát mỏng cung Mệnh trên 50 lá số giả và chấm cổng chất lượng
python luan/tu_vi/kiem/cham.py
```
