# Báo cáo WP0: Chạy tiếp Pha 3A (`tuvi-kb`)

Ngày lập: 2026-11-29 (`+07:00`).

## 1. Kết quả
Hoàn thành toàn bộ phần còn lại của `doc 17` (4 shard `d17_02..05`) và chạy xong các shard còn thiếu của `doc 4866` (`d4866_07`, `d4866_08`). Tổng số quy tắc đã nạp tăng từ `23.188` lên **`26.045`** (`+2.857` luật, `85/266` shard, `12` sách xong 100%). Đợt B tạm dừng trước khi khởi chạy vì `d4866_08` (chứa phần 60 nạp âm) chỉ đạt `2,8%` `tvdsl.py`, kéo tỉ lệ gộp `d4866_07..08` xuống `70,7%` (dưới ngưỡng dừng `75%` của WP0).

## 2. Số đo

| Hạng mục | Trước phiên 29/11 | Sau phiên 29/11 | Ngưỡng |
|---|---|---|---|
| Tổng số luật trong `tuvi_kb.sqlite` | `23.188` | **`26.045`** (`+2.857`) | `100% quote_verified=1` |
| Shard Pha 3A đã nạp | `80/266` (`11` cuốn) | **`85/266`** (`12` cuốn 100%) | — |
| `p3a_pending_left` (chunks) | `3.397` | **`3.301`** | — |
| `tvdsl.py` trên `doc 20` | chưa đo | **`88,68%`** (`3.626/4.089`) | `>= 75%` |
| `tvdsl.py` trên `d17_02..05` (Swarm) | chưa có | **`78,2%`** (`1.826/2.336`) | `>= 75%` |
| `tvdsl.py` trên `d4866_07` (API) | chưa có | **`84,5%`** (`440/521`) | `>= 75%` |
| `tvdsl.py` trên `d4866_08` (API) | chưa có | **`2,8%`** (`3/106`); gộp `07..08` = **`70,7%`** | Dừng & báo nếu `< 75%` |
| Lint Swarm v2 (`33` shards, `13.579` luật) | `1,4%` ngoài mẫu | **`1,2%`** (`272/23.247`), `0/0/0` sao gộp/cung lạ/chi lạ | `< 10%` |
| Lint API v2.1/v2.2 (`16` shards, `5.644` luật) | `4,2%` ngoài mẫu | **`5,2%`** (`347/6.702`), `0` sao gộp, `1` cung lạ (`d4866_04`), `0` chi lạ | `< 10%` |
| Tổng token API (tích lũy non-lite) | `6.330.210` (`20.961`/chunk) | **`6.756.401`** (`21.048`/chunk trên `321` chunks) | — |

## 3. Đã đổi gì
- Tạo `D:\AI AGENTS\Daily chat\tuvi-kb\scripts\do_tvdsl.py`: công cụ đo tỉ lệ biên dịch trọn bằng `nghien_cuu/tu_vi/tvdsl.py`.
- Hoàn thành trích xuất kênh Swarm (`Model="flash"`) và nạp 4 shard cuối của `doc 17` (`d17_02` 603 luật, `d17_03` 644 luật, `d17_04` 568 luật, `d17_05` 521 luật). Tất cả đều qua `19_chuan_hoa_modifier.py`, `13_verify_p3a_shard.py` (`flagged=0`), `18_lint_v2.py` (`0%` đến `1%` mod ngoài mẫu, `0` trạng thái suy ra, `0/0/0`), kiểm tay 2 chunk nhiều luật (`1279`, `1338`), sao lưu DB (`tuvi_kb_20261129_165712_truoc_nap_d17_02_05.sqlite`) rồi nạp sạch.
- Chạy API Gemini cho `d4866_07` (521 luật) và `d4866_08` (106 luật). Sửa hẹp 3 luật `chunk 19870` của `d4866_07` (`palace="Tý"` -> `null`, `Triệt` chuyển vào `modifiers`), sao lưu DB (`tuvi_kb_20261129_170916_truoc_nap_d4866_07.sqlite`, SHA-256 `0B7DE86436B69D57DDB59056D0F6736EFAF7BC065ACE8E575A957580B3B1958F`) và nạp sạch `d4866_07`.
- Tạm giữ `d4866_08` chưa nạp vào DB. Cập nhật `D:\AI AGENTS\Daily chat\Claude.md` kèm bảng độ phủ `14 chính tinh × 12 cung` (tất cả 168 ô đều có từ 12 đến 778 luật).

## 4. Ví dụ đầu ra mới (từ `d17_02` và `d4866_07`)
- `d17_02` (`chunk 1279`, `BASE_RULE`, `Mệnh`, `[Liêm Trinh, Tướng Quân]`): `"Cung Mệnh có Liêm Trinh miếu địa tọa thủ đồng cung Tướng Quân là người khỏe mạnh, dũng mãnh."`
- `d17_05` (`chunk 1338`, `BASE_RULE`, `Mệnh`, `[Thiên Hình]`): `"Hay gây gổ, kiếm chuyện bất hòa với người khác."` (kèm `hội chiếu: Đà La`, `gặp Hóa Kỵ`).
- `d4866_07` (`chunk 19870`): đã sửa 3 luật vận hạn để bỏ `palace='Tý'` và chuyển `Triệt` vào `modifiers` (`gặp Triệt`), giúp `d4866_07` đạt `0/0/0` lỗi cấu trúc.
- `d4866_08` (tạm giữ): các quy tắc bàn riêng về 60 nạp âm như `"nạp âm Lộ Bàng Thổ"` khiến `mod ngoài mẫu` lên `30%` và `tvdsl.py` chỉ biên dịch được `2,8%`.

## 5. Chưa xong và rủi ro
- **Đợt B (`92` shard):** chưa chạy. Theo điều kiện WP0 (`tvdsl < 75%` thì dừng và báo), mình dừng mở rộng Pha 3A ở đây để báo cáo ca `d4866_08` và tập trung hoàn tất WP1, WP4, WP5 theo đúng ưu tiên Đợt 1.
- **5 shard tạm giữ chưa nạp (`d24_06`, `d24_07`, `d4866_01`, `d4866_04`, `d4866_08`):** không làm mất dữ liệu trong DB; đang lưu nguyên trạng tại `tuvi-kb/work/p3a_extracted/`. Riêng `d4866_04` qua kiểm tra lại thấy có `12/367` (`3,27% > 1%`) cờ `state_inferred` thật ngoài OCR nên vẫn giữ lại chưa nạp.

## 6. Cần người dùng quyết
- **Xử lý `d4866_08` (nạp âm 60 hoa giáp) và bước tiếp Đợt B:**
  - *Đề xuất:* (1) Bổ sung mẫu `nạp âm <Tên>` vào `MOD_PATTERNS` (`18_lint_v2.py`) và `tvdsl.py` hoặc xếp các luật thuần nạp âm vào lớp riêng dùng cho tab Căn cứ; (2) Sau khi chốt WP5 (lát mỏng cung Mệnh), tiếp tục Đợt B bằng kênh Swarm (`Model="flash"` đạt `1,2%` ngoài mẫu, chi phí API = 0) kết hợp API cho các sách phú/cổ văn.
