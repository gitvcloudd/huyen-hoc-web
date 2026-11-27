# Thành phần giao diện của `web/`

Ghi theo `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md` mục 3. Cập nhật cuối: Việc 2 (27/11/2026).
Cột "Dùng lại" đánh dấu ✓ cho thành phần dùng được nguyên cho môn mới.

| Thành phần | Tệp | Làm gì | Đầu vào chính | Biến dùng | Dùng ở đâu | Dùng lại | Trạng thái |
|---|---|---|---|---|---|---|---|
| `ThanhDau`, `ChanTrang` | `web/src/components/khung/ThanhDau.tsx` | thanh đầu trang chung (tên trang, menu môn, Lá số đã lập, theme) và chân trang | không | `--bg`, `--ink2`, `--rule` | trang nhập, Sắp có, Phương pháp | ✓ | xong |
| `ThanhKetQua` | `web/src/components/khung/ThanhKetQua.tsx` | thanh đầu trang kết quả: Quay lại, hồ sơ, công tắc Tử Vi / Bát tự, tầng thời gian, ba tab điện thoại | `hs`, `mon`, `tang` (nút tầng của môn), `mtab`, `onMTab` | như PA4 (`.top`, `.mtabs`) | Tử Vi, Bát tự | ✓ | xong |
| `DaLap` | `web/src/components/khung/DaLap.tsx` | menu "Lá số đã lập" (localStorage) | không | `--paper`, `--rule` | mọi thanh đầu | ✓ | xong |
| `ThemeMenu` | `web/src/components/khung/ThemeMenu.tsx` | chọn Sáng, Ấm, Tối, lưu `hh-theme` | không | theme | mọi thanh đầu | ✓ | xong |
| `HoiAI` | `web/src/components/khung/HoiAI.tsx` | khung Hỏi AI, chưa nối AI, ghi rõ "chưa nối" | `khoa` (hồ sơ + môn), `goiY` | `.ai2` của PA4 | Tử Vi, Bát tự | ✓ | khung, chưa nối |
| `SapCo` | `web/src/components/khung/SapCo.tsx` | trang "Sắp có" | `ten`, `mo` | theme | Thư viện, Xem hợp, Phương pháp | ✓ | xong |
| `KetQua` | `web/src/components/khung/KetQua.tsx` | đọc mã và tham số URL, dựng trang của môn | `mon` | không | `/ho-so/[ma]/*` | ✓ | xong |
| `TrangChu` | `web/src/components/trang-chu/TrangChu.tsx` | trang chủ máy tính và điện thoại, bốn tranh | không | `--c-art-*` | `/` | | xong |
| `LapLaSo` | `web/src/components/nhap/LapLaSo.tsx` | trang nhập chung, chọn môn, dùng hồ sơ đã có | `monDau` | `.fc` của PA4 | `/lap-la-so` | ✓ | xong |
| `LaSo`, `Cell` | `web/src/components/tuvi/LaSo.tsx` | bản vẽ lá số Tử Vi (một bản gốc, thu phóng đều) | `m`, `van`, `sel` | `--u`, `--c-cell-*` | Tử Vi | | xong |
| `TrangTuVi` | `web/src/components/tuvi/TrangTuVi.tsx` | trang kết quả Tử Vi (khay, khung phân tích, tấm chi tiết, phóng to, xuất) | `hs` | PA4 | `/ho-so/[ma]/tu-vi` | | xong |
| `BanTuTru`, `ChuGiai` | `web/src/components/bat-tu/BanTuTru.tsx` | bàn tứ trụ, mỗi chữ một nút; đường nối dây ngoặc (SVG) và nhãn | `p` (phieu.json), `qh`, `hienTang`, `chon`, `sang`, `sangQh` | `--hd/--hv/--hn` theo `data-h`, `--bt-nen`, `--bt-nhan` | Bát tự | | xong |
| `KhoiNguHanh` | `web/src/components/bat-tu/KhoiNguHanh.tsx` | vòng ngũ hành, thanh lực "máy đo", thanh vượng/nhược, chip Cách, Dụng, Hỉ, Kỵ | `may` (phieu_may.json), `nhatChu`, `nen` | `--nh-*` | Bát tự | | xong |
| `ThuocVan` | `web/src/components/bat-tu/ThuocVan.tsx` | thước vận ba tầng (đại vận, lưu niên, lưu nguyệt), dải hai màu, chấm cửa sổ, vạch T5 | `p`, `pl`, `chon`, `onDV`, `onNam`, `onThang` | `--nh-*`, `--bt-nhan` | Bát tự | gần ✓ (cùng dạng thẻ vận) | xong |
| `KhungLuan` | `web/src/components/bat-tu/KhungLuan.tsx` | nội dung khung luận: Tổng quan, chương, Vận trình, hai chế độ Đọc bài / Xem căn cứ | ngữ cảnh `NC` (phiếu, phiếu luận, chế độ, hàm làm sáng), `chuong`, `bai` | `--f-read`, `--c-card-*` | Bát tự | khung ✓, phần chương riêng Bát tự | xong |
| `TheChon` | trong `KhungLuan.tsx` | thẻ chữ hoặc đường đang chọn ở đầu khung luận | `chon` | `--hn`, `--hv` | Bát tự | | xong |
| `OCanCu` | trong `KhungLuan.tsx` | ô căn cứ của một kết luận (mã, mức, độ chắc, lý giải, chip) | `k` (kết luận) | `--bt-nhan` | Bát tự | ✓ khi có dữ liệu cùng dạng | xong |
| `Chips` (chip căn cứ) | trong `KhungLuan.tsx` | chip làm sáng chữ khi rê, chạm, bấm | `ds` (Chip[]) | `--line` | Bát tự | ✓ | xong |
| `DangLuan`, `LoiLuan`, `ChuaCo` | trong `KhungLuan.tsx` | trạng thái đang luận (tiến độ 10 chương), lỗi kèm Thử lại, chưa có bài | `td`, `loi` | theme | Bát tự | ✓ | xong (dữ liệu giả lập) |
| `TrangBatTu` | `web/src/components/bat-tu/TrangBatTu.tsx` | trang kết quả Bát tự: nạp dữ liệu, các lựa chọn, Esc, ⤢, ⤓ | `hs` | | `/ho-so/[ma]/bat-tu` | | xong |

Các thành phần `KhayLaSo`, `TabChuong`, `DoanLuan`, `TheThoiDiem` trong danh sách mẫu của `03` mục 3 chưa tách thành tệp riêng: khay và tab chương đang viết thẳng trong `TrangTuVi` và `TrangBatTu` theo lớp CSS của PA4 (`.lcol`, `.tabs`). Tách khi làm môn thứ ba.
