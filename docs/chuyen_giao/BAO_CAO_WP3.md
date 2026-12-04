# Báo cáo WP3 — Soát và chuẩn hóa tiếng Việt toàn dự án

> **Ngày hoàn thành:** 2026-11-29 (`+07:00`)
> **Phạm vi:** Rà toàn bộ chữ người đọc thấy trên website (`web/src/`), bộ nhãn thiết kế (`03`, `05`), câu nối (`luan/chung/cau_noi.yaml`), trình kiểm (`lint_chu.py`), bộ viết (`viet.py`) và 5 bài mẫu HTML cung Mệnh (`luan/tu_vi/kiem/mau_menh/`).

---

## 1. Kết quả

**Đạt toàn bộ mục tiêu WP3.** Đã dọn sạch các nhãn kỹ thuật nội bộ (`Đoạn lõi`, `Câu bổ sung`, `Nói thẳng`, `phiếu luận`, `cơ chế C`, `dòng Nền`, `cửa sổ`, `làm sáng`), chuẩn hóa tên hai môn thành **`Tử Vi`** và **`Bát Tự`**, thay bảng câu nối trang nhã đúng mạch văn luận Tử Vi Việt Nam (chỉ nối đầu đoạn khi cùng chủ đề), và áp đồng bộ vào `web/` lẫn 5 bài mẫu HTML WP5 mà không làm hỏng bất kỳ phép kiểm giao diện/in ấn nào.

---

## 2. Số đo

| Hạng mục / Phép kiểm | Trước WP3 | Sau WP3 |
|---|---:|---:|
| `lint_chu.py` trên `web/src/chu/vi.ts` | `chan = 28, cb = 33` *(lẫn 5 lỗi thật + dương tính giả)* | **`chan = 0`**, `cb = 2` |
| `lint_chu.py` trên `cau_noi.yaml`, `doan_loi/menh.yaml`, `cau_bo_sung/menh.yaml` | `cau_noi.yaml` chứa cụm `"giữ nhịp"` / khẩu ngữ | **`chan = 0`** trên cả 3 tệp (`cb = 0 / 0 / 4`) |
| `test_lint_chu.py` (6 Trước, 5 Sau, 36 câu nối) | Đạt | **100% đạt** (`exit 0`) |
| Lộ nhãn kỹ thuật trong 5 mẫu HTML WP5 (`Đoạn lõi`, `Câu bổ sung`, `Nói thẳng`, `gia_dinh`, `Bài nền`) | Còn xuất hiện trên cột Đọc bài | **0/5 tệp** (`HTML_LEAK_CHECK: 0`) |
| `chay_cham_menh.py` trên 50 lá số giả | `50/50` (`223..343,9..429` chữ) | **`50/50`** trên cả 7 cổng (`217..342,2..429` chữ) |
| `npm.cmd run build` + `tsc --noEmit` + `eslint .` (`web/`) | Đạt | **Đạt** (`exit 0`) |
| Kiểm tương tác & in (`kiem_tuong_tac_tu_vi`, `kiem_tuong_tac_bat_tu`, `kiem_in`) | `45/45` · `55/55` · đạt | **`45/45`** · **`55/55`** · **tất cả đạt** |

---

## 3. Đã đổi gì (tệp và mã băm SHA-256)

| Tệp | Thay đổi chính | SHA-256 (sản phẩm chính) |
|---|---|---|
| `luan/chung/SOAT_CHU_GIAO_DIEN.md` | Bảng đối chiếu đầy đủ các sửa đổi WP3, bảng nhãn tab Tử Vi và ghi chú thay thế khối mẫu `luan.ts`/`pa4_luan.js` ở WP7 | — |
| `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md` | Đổi nhãn độ chắc `Nói thẳng / Có điều kiện / Xu hướng` → `Rõ nét / Tùy điều kiện / Xu hướng`; cấm lộ nhãn kỹ thuật ra cột Đọc bài | — |
| `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md` | Thống nhất `Tử Vi` & `Bát Tự`; thêm quy tắc chỉ ghép câu nối trong cùng chủ đề và cấm lộ thuật ngữ nội bộ | — |
| `luan/chung/cau_noi.yaml` | Thay 6 cụm suồng sã/cấm bằng cụm trang nhã (`Bên cạnh đó,`, `Tuy nhiên,`, `Nhờ vậy,`...) | `3E2B5EA8915279D92F551E2D97F37AD9E0C46F9EBF133A8BBA7FE80AFA883E38` |
| `luan/chung/lint_chu.py` | Tinh chỉnh `lint_ui_file` bỏ dương tính giả `${...}` và tên môn/nhãn cấu trúc lá số hợp lệ | — |
| `luan/tu_vi/ghep/viet.py` | Đổi nhãn `Rõ nét / Tùy điều kiện / Xu hướng`; chỉ nối câu đầu đoạn khi cùng `chu_de` | — |
| `luan/tu_vi/ghep/xuat_mau_html_menh.py` | Ẩn hoàn toàn nhãn kỹ thuật khỏi cột Đọc bài; Việt hóa tên chủ đề ở cột Xem căn cứ | — |
| `luan/tu_vi/kiem/bai_menh_50.json` | Tái sinh 50 bài theo `cau_noi.yaml` và `viet.py` mới | `B09F37109B6CEBB6357F733975D03702E00627390DE0B6396FE1AD8857B07963` |
| `web/src/chu/vi.ts` | Thống nhất `Bát Tự`, thay thế toàn bộ cụm dịch đen/kỹ thuật (`cửa sổ`, `sợi chỉ`, `Bộ máy`, `Cơ chế`, `Làm sáng`, `Hội về`, `Thu về`, `chỗ vênh`, `phần luận chưa nối`...) | `ED03F22222D81DE79F4880CCB31B5AEC69E93DC3B36462477AD2B5B700EFB592` |
| `web/src/components/tuvi/phan-tich.tsx` | Đổi chú giải `miếu địa`/`hãm địa` theo chuẩn `05`, đổi tiêu đề `Tóm lược`, `Trích dẫn sách cổ`, sửa `"hội về"` → `"có"` | — |
| `web/src/lib/ho-so.ts`, `DaLap.tsx`, `TrangBatTu.tsx`, `bat-tu/page.tsx`, `phuong-phap/page.tsx`, `api/bat-tu/route.ts` | Thống nhất chữ `Bát Tự` (và giữ đồng bộ trong `kiem_in.mjs`, `kiem_tuong_tac_tu_vi.mjs`) | — |

---

## 4. Ví dụ (Trước → Sau)

1. **Cột Đọc bài mẫu HTML:** `"Đoạn lõi · Nói thẳng"` / `"Câu bổ sung · gia_dinh · Xu hướng"` → **Ẩn hẳn khỏi bài đọc**, chỉ hiện văn xuôi liền mạch; phần Xem căn cứ bên phải hiện **`Gia đình`** · **`Xu hướng`**.
2. **Nhãn độ chắc (`03`, `viet.py`):** `"Nói thẳng"` / `"Có điều kiện"` → **`"Rõ nét"`** / **`"Tùy điều kiện"`**.
3. **Thước vận Bát Tự (`vi.ts`):** `"chấm là tháng phiếu luận ghi cửa sổ"` → **`"dấu chấm đánh dấu tháng đáng chú ý"`**.
4. **Cấu trúc Bát Tự (`vi.ts`):** `"Bộ máy lá số — Phiếu luận chưa có khối này; trang dựng từ dòng Nền và các cơ chế C."` → **`"Cấu trúc lá số — Tóm lược nền và các tương tác chính của lá số."`**.
5. **Tương tác chip (`vi.ts`):** `"Làm sáng các chữ căn cứ trên lá số"` / `"Đã gỡ chữ đang sáng."` → **`"Đánh dấu vị trí căn cứ trên lá số"`** / **`"Đã bỏ đánh dấu."`**.
6. **Chủ đề Tử Vi (`vi.ts`):** `"Hội về ${tot} sao tốt, ${xau} sao xấu."` → **`"Có ${tot} sao tốt và ${xau} sao cần lưu ý."`**.
7. **Mạch câu nối (`viet.py`):** Trước đây nối `"Bên cạnh đó,"`, `"Ở một góc khác,"` khi chuyển từ *Tính cách* sang *Tiền bạc*; nay để câu mở tự nhiên của mỗi chủ đề đứng đầu đoạn, chỉ nối khi cùng chủ đề.

---

## 5. Chưa xong và rủi ro

1. **Khối sinh văn mẫu trong `web/src/lib/tuvi/luan.ts` (và `pa4_luan.js`):** vẫn mang 58 lỗi chữ mẫu cũ theo thiết kế của WP3 vì sẽ được **thay thế hoàn toàn** bằng bộ luận nền thật trong WP7 (sau khi xong WP6).
2. **`BAT_TU_CA_MAU` / dữ liệu test nội bộ:** `kiem_tuong_tac_bat_tu.mjs` dòng 81 vẫn kiểm lớp CSS `.bt-bomay` và log kiểm tra dùng nhãn nội bộ `"Bộ máy lá số"` nhưng không chặn người dùng.
3. **`tu_can_nhac` trong `vi.ts` (`"Tài lộc"`):** giữ nguyên chữ `"Tài lộc"` ở tab cung Tài Bạch theo bảng `05` mục 4 đã duyệt.

---

## 6. Cần người dùng quyết

- Mở xem lại diện mạo mới của 5 mẫu HTML cung Mệnh (`luan/tu_vi/kiem/mau_menh/index.html`) — cột đọc bài đã bỏ sạch nhãn kỹ thuật và cột căn cứ hiển thị nhãn mới **`Rõ nét` / `Tùy điều kiện` / `Xu hướng`**.
- Xác nhận xem toàn bộ cách dùng chữ mới trong WP3 đã hợp ý chưa để làm chuẩn cố định trước khi mở **WP6 (nhân ra 11 cung còn lại)**.
