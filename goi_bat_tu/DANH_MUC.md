# GÓI BÁT TỰ MANG SANG WEBSITE

Chép từ `BAT_TU_WORKSPACE\08_R11_CLAUDE\` (bản gốc vẫn ở đó; sửa skill và tri thức thì sửa ở bản gốc rồi chép lại sang đây). Đọc kèm `..\docs\BAN_GIAO.md`.

## 1_skill_R12.6/ — skill luận bản hiện hành (từ 14/12/2026)

| Tệp | Dùng làm gì |
| --- | --- |
| `LUAN_BAT_TU_R12.6_2026-12-14.zip` (SHA-256 bắt đầu `094f08a500cafdb4`) | gói hiện hành cho Antigravity và đường AI tách bước (`R12.6`, hợp đồng `1.0`, `86` tệp). Khóa sạch bảng `120/120` Điều Hậu `TEXT_VERIFIED` (0 dòng `SOURCE_PENDING`, 0 dụng phụ lẫn kỵ), vá 7 lỗi tính toán lý pháp (`bazi_calc.py` `R11-calc 1.5`, `phieu_may.py` `R12-may 1.4`, `r12/{cach,luc_than,huu_tinh,dac_trung,kiem_nen,mien_khac}.py`), nâng cấp toàn bộ 8 prompt và cổng kiểm (`chay_tach_buoc.py` `R12-api 1.1`, `kiem_phieu.py` `2.4`, `kiem_bai.py` `2.4`, `MANIFEST_BUOC.json` tăng `thinking_level`, sửa lỗi `an_danh_phieu()` bỏ trống Điều Hậu, bỏ cấm từ công sở, khóa cụm dịch máy và chuẩn giọng văn tiếng Việt tự nhiên). |

## 1_skill_R12.5/ — bản tiền nhiệm (06/12/2026)

| Tệp | Dùng làm gì |
| --- | --- |
| `LUAN_BAT_TU_R12.5_2026-12-06.zip` (SHA-256 bắt đầu `d1f913534dc02d14`) | gói hiện hành cho Antigravity và đường AI tách bước (`R12.5`, hợp đồng `1.0`, `86` tệp). Bổ sung `prompts/` (`MANIFEST_BUOC.json` + 8 tệp prompt), `scripts/chay_tach_buoc.py` (`R12-api 1.0`, ẩn danh `B4`), `kiem_phieu.py` (`2.3` hỗ trợ `--buoc nen`), `kiem_bai.py` (`2.3` hỗ trợ `--chuong 1..10`, `tom-tat`); giữ nguyên 100% logic `R12.4` và `HOP_DONG_PHIEU.md` `1.0`. |

## 1_skill_R12.4/ — bản tiền nhiệm (05/12/2026)

| Tệp | Dùng làm gì |
| --- | --- |
| `LUAN_BAT_TU_R12.4_2026-12-05.zip` (SHA-256 bắt đầu `653292e1e9d96c92`) | gói hiện hành cho Antigravity và Claude (`R12.4`, hợp đồng `1.0`). Giải nén ra `luan-bat-tu-r12/`: `SKILL.md`, `HOP_DONG_PHIEU.md`, `scripts/` (`bazi_calc.py` `R11-calc 1.4`, `phieu_may.py` `R12-may 1.3`, `r12/`, `kiem_phieu.py` `2.2`, `kiem_bai.py` `2.2`, `xuat_docx.py`), `knowledge/`, `engine/`, `domains/`, `references/`, `rules/`, `calendar/`, `evidence/`. Dọn sạch toàn bộ ngôn ngữ, ngữ pháp và thuật ngữ tiếng Việt (150 thẻ, 120 dòng Điều Hậu, tài liệu và script), giữ nguyên 100% logic tính toán và tương thích ngược `R12.0`–`R12.3`. |

## 1_skill_R12.3/ — bản tiền nhiệm (05/12/2026)

| Tệp | Dùng làm gì |
| --- | --- |
| `LUAN_BAT_TU_R12.3_CLAUDE_2026-12-05.zip` (SHA-256 bắt đầu `eebcc9e39be8be8d`) | gói hiện hành cho Claude và Antigravity (`R12.3`, hợp đồng `1.0`). Giải nén ra `luan-bat-tu-r12/`: `SKILL.md`, `HOP_DONG_PHIEU.md`, `scripts/` (`bazi_calc.py` `R11-calc 1.3`, `phieu_may.py` `R12-may 1.2`, `r12/`, `kiem_phieu.py` `2.1`, `kiem_bai.py` `2.1`, `xuat_docx.py`), `knowledge/`, `engine/`, `domains/`, `references/`, `rules/`, `calendar/`, `evidence/`. Gỡ sạch dữ kiện ca người thật và khóa hợp đồng cho `WP8`. |

## 1_skill_R12.2/ — bản tiền nhiệm (24/11/2026)

| Tệp | Dùng làm gì |
| --- | --- |
| `LUAN_BAT_TU_R12.2_CLAUDE_2026-11-24.zip` (SHA-256 bắt đầu `d59ea8153416b342`) | gói cho Claude và Antigravity. Giải nén ra `luan-bat-tu-r12/`: `SKILL.md`, `scripts/` (`bazi_calc.py`, `phieu_may.py`, `r12/`, `kiem_phieu.py`, `kiem_bai.py`, `xuat_docx.py`), `knowledge/` (`co_so_the.json`, `THE_R12.md`, `XAU_CHUOI_VA_DO_CHAC.md`), `engine/` (quy trình 8 bước), `domains/` (9 mảng đời sống), `references/` (lý thuyết rút từ sách), `rules/`, `calendar/` (bảng tra lịch, tiết khí, múi giờ Việt Nam theo thời kỳ), `evidence/` |
| `LUAN_BAT_TU_R12.2_GEMINI_WEB_2026-11-24.zip` (`ceb4128f0a30a0b5`) | cùng nội dung, đóng gói cho Gemini web |
| `HUONG_DAN_NGUOI_DUNG_R12.md` | cách chạy skill để ra một bài luận đầy đủ |

Bộ máy cho website lấy từ gói Claude: `scripts/bazi_calc.py`, `scripts/phieu_may.py`, `scripts/r12/`, `knowledge/`, `calendar/`. Python thuần, không cần thư viện ngoài.

## 2_co_so_tri_thuc/ — cơ sở tri thức Bát tự (nguồn của thẻ)

- **Đọc trước:** `11_BAN_DO_CO_SO_TRI_THUC.md` (bản đồ: mảng nào có thẻ gì, lấy từ sách nào) và `12_BANG_KIEM_NGOAI_MAU.md` (thẻ nào đã kiểm ngoài mẫu, thẻ nào kiểm không ủng hộ).
- `01`–`10`, `13`: tài liệu theo mảng, mỗi thẻ có mẫu lá số, kết quả, nguồn sách. `06` là cách xâu chuỗi nền, hỉ kỵ, vận.
- `co_so_the.json`: 150 thẻ (17 mảng) và 48 loại cách vận. Mỗi thẻ có `ma`, `mien`, `mau` (điều kiện, viết bằng lời), `ket_qua`, `nguon`, `do_chac`. Độ chắc: 9 thẻ "đã kiểm ngoài mẫu", 5 thẻ "kiểm không ủng hộ", 136 thẻ "theo sách, chưa kiểm ngoài mẫu".
- `du_lieu/`: ca trong sách đã số hóa (`manh_phai_cases.json`, `mp_co_nghe.json`, `lttc_tinh_cam.json`) và bộ kiểm mù (`phuong_phap_kiem_mu.md`, đáp án, câu trả lời của mô hình). Đây là ca công khai trong sách, dùng để kiểm luật.
- `nguyen_mau/`: bản nghiên cứu của các mô-đun (`dac_trung`, `to_cong`, `cach`, `van_bang`, `luc_than`, `kiem_nen`...) và các bài kiểm (`test_*.py`, `cham_kiem_mu.py`); `tong_hop_the.py` và `sinh_the_md.py` sinh ra `co_so_the.json` và `THE_R12.md`.

## 3_ca_mau_R12.0/ — ba bài luận chạy thật

Antigravity chạy skill R12.0 cho ba ca: mỗi ca có `phieu.json` (lá số), `phieu_may.json/.md`, `phieu_luan.md`, `bai_luan.md`; kèm `BAO_CAO.md` của Antigravity. Dùng làm dữ liệu mẫu để dựng giao diện bài luận và để kiểm bộ máy. Đây là ngày sinh của người thật: chỉ để trong kho riêng tư. Định dạng Phiếu máy đã đổi chút ở R12.1, nên khi dùng làm ca kiểm bộ máy thì chạy lại bằng R12.2.

## 4_ghi_chep/

- `PHAT_TRIEN.md`: nhật ký phiên bản R11 đến R12.2, các giới hạn còn lại.
- `KE_HOACH_CO_SO_TRI_THUC_R12.md`: kế hoạch và nguyên tắc dựng cơ sở tri thức.
- `SOURCES_INDEX.md`: danh mục sách gốc, phần nào dùng cho mảng nào.
- `tu vung.docx`: từ vựng thuật ngữ.

## Cố ý không chép

- **Sách gốc** (`BAT_TU_WORKSPACE\09_SOURCE_CORPUS\`, khoảng 67 MB): nặng, không nên vào kho mã. Muốn rút thêm luật từ sách thì làm ở dự án "Bát Tự" rồi chép kết quả sang.
- **`00_DU_KIEN_DOI_THAT...` và `04_CASES\`**: chứa dữ kiện đời thật của người quen, chỉ dùng để chấm lần cuối, không dùng để viết hay chỉnh luật. Để ngoài kho website để không ai lỡ dùng để chỉnh. Vì lý do này mà `DANH_GIA_CLAUDE.md` của đợt chạy R12.0 cũng không được chép. Lưu ý: tài liệu `05`, `06` và `PHAT_TRIEN.md` có nhắc tên ba ca này khi kiểm; nguyên tắc vẫn vậy.
- Các bản skill cũ (R10, R11, R12.0, R12.1), kết quả thử cũ.
