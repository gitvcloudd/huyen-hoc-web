# Yêu cầu việc: Đưa bộ luận nền Tử Vi lên website (WP7)

Gói việc nối tầng dữ liệu đã biên dịch ở Pha 4/WP6 (`luan/tu_vi/`) vào ứng dụng website (`web/`) bằng bộ khớp, chọn và viết thuần TypeScript chạy tại chỗ ở trình duyệt, không gọi AI lúc chạy.

---

## 1. Mục tiêu và bất biến

1. **Chạy tại chỗ, tất định:** Cùng lá số luôn cho cùng một bài luận nền 13 chương (Tổng quan + 12 cung, Nam phái), thời gian chạy mỗi lá số dưới 1.000 ms (không gọi API AI, không gửi thông tin sinh ra ngoài).
2. **Giữ nguyên nguồn thật:** Bản TypeScript trong `web/src/lib/luan/tu-vi/` phải cho kết quả khớp **từng byte** với bản Python tham chiếu (`luan/tu_vi/ghep/`) trên tối thiểu 50 lá số giả (`kiem/vector.json`).
3. **Mọi câu có căn cứ sách:** Mỗi mục luận gắn danh sách `can_cu_ids` trỏ về `exact_quote`, tên sách và số trang đã đối chiếu; chỉ tải các tệp `can_cu/<cung>.json` khi người dùng mở mục "Căn cứ sách".
4. **Chỉ dùng dữ liệu đã soát:** 100% đoạn lõi và câu bổ sung trong gói xuất phải có `soat.trung_thanh = dat` và `lint_chu.py` bằng 0 lỗi chặn.
5. **Riêng tư:** Tuyệt đối không đưa 3 ca người thật (`BAT_TU_CA_MAU`, `goi_bat_tu/3_ca_mau_R12.0/`) hay khóa API vào gói dữ liệu, bộ vector kiểm thử hay bản dựng `.next`.

---

## 2. Cấu trúc gói dữ liệu `luan/goi/tu_vi/v1/`

Xuất từ `luan/tu_vi/ghep/xuat_goi.py`:

| Tệp | Nội dung | Tải khi |
|---|---|---|
| `mo_ta.json` | Phiên bản, ngày xuất (`+07:00`), phái (`nam_phai`), số đếm, cổng chất lượng và `sha256` của mọi tệp trong gói | Lúc dựng (`chep_goi_luan.mjs`) |
| `y_luan.json` | Cấu hình 12 cung (`cung_meta`) và 1.495 ý luận đã biên dịch sẵn (`theo_cung`), giữ đúng thứ tự, không chứa lời | Mở trang Tử Vi |
| `loi.json` | 1.728 đoạn lõi (`doan_loi`), 1.495 câu bổ sung (`cau_bo_sung`), 36 câu nối xoay vòng 4 quan hệ (`cau_noi`) | Mở trang Tử Vi |
| `can_cu/<slug>.json` | 12 tệp căn cứ theo cung (tổng 4.128 `rule_id` duy nhất: sách, trang, sao, chi, điều kiện phụ, `exact_quote`) | Chỉ tải khi mở mục "Căn cứ sách" |
| `kiem/vector.json` | 50 lá số giả kèm đầu ra chuẩn 650 chương của Python dùng để kiểm khớp (không chép ra `public/`) | Chỉ khi chạy kiểm |

Chép sang `web/public/goi-luan/tu_vi/v1/` qua script `web/scripts/chep_goi_luan.mjs` trong bước `prebuild` của `web/package.json`. Lệch SHA-256 dù một byte phải dừng dựng ngay.

---

## 3. Bộ khớp, chọn, viết TypeScript (`web/src/lib/luan/tu-vi/`)

- `types.ts`: Khai báo kiểu cho đặc trưng lá số, ý luận, lời, căn cứ và bài luận.
- `sha256.ts`: SHA-256 thuần TypeScript (FIPS 180-4) để `stableIndex(seedKey, n)` trùng khít Python `hashlib.sha256`.
- `tvdsl.ts`: Port bộ đánh giá điều kiện `Chart` và `match` từ `nghien_cuu/tu_vi/tvdsl.py`, dùng `ZIWEI_TO_TVDSL_STAR` của `chuyen_doi.py`.
- `khop.ts`: Xác định mã đoạn lõi (`TV.<CUNG>.LOI.<SAO>.<CHI>` hoặc Vô Chính Diệu mượn đối cung) và khớp danh sách ý bổ sung.
- `chon.ts`: Tính điểm (`do_cu_the * do_ung_ho * do_noi`), chặn `EXCEPTION` toàn cục và trong chủ đề, gộp ý trùng, gắn `CAVEAT`, xử lý xung đột số lượng và ghép cặp hai mặt, giữ thứ tự ổn định giống Python.
- `viet.ts`: Sinh đoạn lõi, chọn phương án lời không lặp 4-gram, gắn câu nối xoay vòng, tính `nhan_do_chac` (`Rõ nét` / `Tùy điều kiện` / `Xu hướng`), chọn `can_cu_ids` tối đa 6 căn cứ mỗi mục, và sinh chương `Tổng quan` (tối đa 5 mục kèm `cung_dich`).
- `dac-trung.ts`: Chuyển đối tượng lá số `@nhatnguyet/ziwei` sang `DacTrungTuVi`, tạo hạt giống tất định theo bản chất lá số (không phụ thuộc mã URL).
- `tai-goi.ts`: Tải và nhớ đệm (`cache`) `y_luan.json`, `loi.json` và tải lười từng `can_cu/<slug>.json`.

---

## 4. Giao diện Tử Vi và trang in

- Thay toàn bộ văn luận mẫu (`lib/tuvi/luan.ts` hàm `luan` / `luanCung` và dòng cảnh báo bản mẫu) trong `web/src/components/tuvi/phan-tich.tsx` bằng đầu ra thật từ `luanTuViNen(...)`.
- Giữ nguyên cấu trúc tương tác PA4 để mọi phép kiểm tương tác, trợ năng và tương phản đều đạt:
  - Thẻ `<details className="fold">` đầu tiên vẫn là `Tam phương tứ chính` (tự mở khi bấm chọn cung trên lá số).
  - Chương `Tổng quan` giữ biểu đồ Radar và liệt kê tối đa 5 ý nổi bật kèm nhãn độ chắc (`Rõ nét` / `Tùy điều kiện` / `Xu hướng`) và nút nhảy sang đúng tab cung đích (riêng `Mệnh` nhảy sang tab `Tính cách`).
  - Mục `Căn cứ sách (n)` tải lười `can_cu/<slug>.json` khi người dùng mở; hiển thị tên sách, trang và `exact_quote`.
  - Trang in (`Xuat` trong `TrangTuVi.tsx`): đợi tải xong gói luận trước khi mở hộp thoại in/PDF; giữ phần Căn cứ trong bản in ở mức tóm gọn để toàn bài PDF A4 nằm gọn trong giới hạn trang quy định.

---

## 5. Tiêu chí nghiệm thu WP7

1. `node scripts/chep_goi_luan.mjs` xác nhận SHA-256 đạt 15/15 tệp.
2. `node scripts/tu-vi/kiem_khop_luan.mjs` đạt **50/50 lá số khớp từng byte**, 100% `can_cu_ids` tra được trích gốc, tốc độ chạy `< 1.000 ms`, đưa bước này vào `.github/workflows/kiem-web.yml`.
3. `tsc`, `eslint`, `npm run build` sạch (0 lỗi, 0 cảnh báo); kiểm hậu dựng không có chuỗi hay ngày sinh của 3 ca người thật trong gói và `.next/`.
4. Đủ các bộ kiểm trên bản dựng cổng 3100 (`kiem_tuong_tac_tu_vi.mjs`, `kiem_hau_truong.mjs`, `kiem_tro_nang.mjs`, `kiem_tuong_phan.mjs`, `kiem_in.mjs`) đều đạt và kiểm tra trực quan trên trình duyệt thật không có lỗi console.
