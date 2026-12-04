# Báo cáo WP10: Sao lưu cơ sở dữ liệu `tuvi_kb.sqlite`

Ngày lập: 2026-11-29 (`+07:00`).

## 1. Kết quả
Đạt. Đã tạo script `tuvi-kb/scripts/sao_luu.py` dùng SQLite Backup API, kiểm tra toàn vẹn ngay trên bản sao, và tạo thành công bản sao lưu đầu tiên trước khi chạy tiếp Pha 3A.

## 2. Số đo

| Hạng mục | Trước WP10 | Sau WP10 |
|---|---|---|
| Số bản sao lưu `tuvi_kb.sqlite` trên máy | 0 bản | 1 bản (giữ tối đa 10 bản gần nhất) |
| Kích thước bản sao (`bytes`) | — | `162.324.480` |
| `PRAGMA quick_check` trên bản sao | chưa có bản sao | `ok` |
| Số bản ghi đã kiểm trên bản sao | — | `2.205` tài liệu, `13.381` đoạn, `23.188` luật, `181` luật chuẩn, `70` ca |

## 3. Đã đổi gì
- Tạo mới `D:\AI AGENTS\Daily chat\tuvi-kb\scripts\sao_luu.py`: sao lưu nguyên tử bằng `sqlite3.Connection.backup()`, tính SHA-256 ghi ra tệp `.sha256`, kiểm tra `PRAGMA quick_check`, cập nhật `backups/manifest.json` và tự động xoay vòng giữ 10 bản gần nhất.
- Tạo bản sao đầu tiên `D:\AI AGENTS\Daily chat\tuvi-kb\backups\tuvi_kb_20261129_164543_truoc_pha3a_wp10.sqlite`.
- **SHA-256 bản sao đầu tiên (trùng với DB nguồn):** `7A1CCEABF22D20E13F8DAA09231FB093B5D5AE9C53607F15A3F83F365062B67F`.
- Cập nhật mục vị trí sao lưu trong `D:\AI AGENTS\Daily chat\Claude.md`.

## 4. Ví dụ đầu ra
```text
BACKUP_OK: D:\AI AGENTS\Daily chat\tuvi-kb\backups\tuvi_kb_20261129_164543_truoc_pha3a_wp10.sqlite
SHA256: 7A1CCEABF22D20E13F8DAA09231FB093B5D5AE9C53607F15A3F83F365062B67F
SIZE: 162324480 bytes | quick_check=ok | counts={'documents': 2205, 'chunks': 13381, 'rules': 23188, 'canonical_rules': 181, 'cases': 70}
```

## 5. Chưa xong và rủi ro
- Bản sao lưu hiện mới nằm trên cùng ổ đĩa `D:` của máy làm việc. Nếu hỏng ổ cứng hoặc xóa nhầm cả thư mục `tuvi-kb/`, bản sao tại chỗ sẽ mất theo.
- Mọi bước nạp shard mới (`14_ingest_p3a_batch.py`) hoặc sửa cấu trúc SQLite trong WP0, WP1, WP5 đều phải gọi `sao_luu.py` trước khi ghi vào DB.

## 6. Cần người dùng quyết
- **Nơi lưu bản sao thứ hai ngoài máy:** Đề xuất người dùng đồng bộ định kỳ thư mục `D:\AI AGENTS\Daily chat\tuvi-kb\backups\` lên một kho đám mây riêng tư (Google Drive / OneDrive cá nhân) hoặc sao chép sang ổ đĩa rời mỗi cuối đợt chạy lớn.
