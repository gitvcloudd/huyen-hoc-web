# Thành phần giao diện của `web/`

Ghi theo `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md` mục 3. Cập nhật cuối: Việc 1 (04/12/2026). Chữ của mọi thành phần lấy từ `web/src/chu/vi.ts`.
Cột "Dùng lại" đánh dấu ✓ cho thành phần dùng được nguyên cho môn mới.

| Thành phần | Tệp | Làm gì | Đầu vào chính | Biến dùng | Dùng ở đâu | Dùng lại | Trạng thái |
|---|---|---|---|---|---|---|---|
| `ThanhDau`, `ChanTrang` | `web/src/components/khung/ThanhDau.tsx` | thanh đầu trang chung (tên "Vấn Thiên Các", menu môn, Lá số đã lập, theme, lối bỏ qua tới nội dung) và chân trang gọn (đã dời dòng phiên bản sang `/phuong-phap`) | không | `--bg`, `--ink2`, `--rule` | trang nhập, Sắp có, Phương pháp, 404, trang lỗi, trang nhập mã | ✓ | xong |
| `ThanhKetQua` | `web/src/components/khung/ThanhKetQua.tsx` | thanh đầu trang kết quả: Quay lại, hồ sơ, công tắc Tử Vi / Bát tự, tầng thời gian, Chia sẻ, ba tab điện thoại, lối bỏ qua, dòng nhắc "lập theo giờ Tý" kèm lối nhập giờ | `hs`, `mon`, `tang` (nút tầng của môn), `mtab`, `onMTab` | như PA4 (`.top`, `.mtabs`) | Tử Vi, Bát tự | ✓ | xong |
| `DaLap`, `DanhSachDaLap`, `useDanhSach` | `web/src/components/khung/DaLap.tsx` | menu và danh sách "Lá số đã lập" (localStorage, tối đa 500): xóa từng mục, hoàn tác 10 giây, xuất, nhập tệp, báo khi trình duyệt không lưu được | `mon`, `onMo` (danh sách) | `--paper`, `--rule`, `.ds-*` | mọi thanh đầu, trang nhập | ✓ | xong |
| `ChiaSe` | `web/src/components/khung/ChiaSe.tsx` | chép đường dẫn lá số, mặc định không kèm tên; ô "Kèm tên" | `hs`, `mon` | `.cs-*` | thanh kết quả | ✓ | xong |
| `GhiChuUngDung` | `web/src/components/khung/GhiChuUngDung.tsx` | dòng nhắc mở bằng trình duyệt khi trang chạy trong Zalo, Messenger, Facebook (tải ảnh không chạy ở đó) | không | `.ud-note` | Tử Vi, Bát tự | ✓ | xong |
| `NhapMa` | `web/src/components/vao/NhapMa.tsx` | ô nhập mã vào trang, báo mã sai, quay lại trang đang mở | `tiep` | `.vao-f` | `/vao` | | xong |
| Trang 404, trang lỗi | `web/src/app/not-found.tsx`, `error.tsx`, `global-error.tsx` | báo không có trang, báo lỗi kèm Thử lại và lối về trang chủ | `retry` (trang lỗi) | `.loi-trang` | mọi đường dẫn | ✓ | xong |
| `ThemeMenu` | `web/src/components/khung/ThemeMenu.tsx` | chọn Sáng, Ấm, Tối, lưu `hh-theme` | không | theme | mọi thanh đầu | ✓ | xong |
| `HoiAI` | `web/src/components/khung/HoiAI.tsx` | khung Hỏi AI, chưa nối AI, ghi rõ "chưa nối" | `khoa` (hồ sơ + môn), `goiY` | `.ai2` của PA4 | Tử Vi, Bát tự | ✓ | khung, chưa nối |
| `SapCo` | `web/src/components/khung/SapCo.tsx` | trang "Sắp có" | `nhan`, `tieuDe` | theme | Thư viện, Xem hợp (`/phuong-phap` đã thành trang riêng) | ✓ | xong |
| `KetQua` | `web/src/components/khung/KetQua.tsx` | đọc mã và phần `#` của đường dẫn (đổi đường dẫn `?` cũ sang `#`), dựng trang của môn | `mon` | không | `/ho-so/[ma]/*` | ✓ | xong |
| `TrangChu` | `web/src/components/trang-chu/TrangChu.tsx` | trang chủ máy tính và điện thoại, bốn tranh (hiện sẵn mô tả không cần rê chuột, hạ cấp thị giác 2 thẻ Sắp có) | không | `--c-art-*` | `/` | | xong |
| `LapLaSo` | `web/src/components/nhap/LapLaSo.tsx` | trang nhập chung: thứ tự Ngày–Tháng–Năm, gập tùy chọn phụ (`.fc-phu`), ô để trống, báo lỗi từng ô và ngày không có thật, miền Bắc/Nam (1947–1975), sinh ở nước ngoài, sửa hồ sơ, Xem lá số mẫu (`GIA_MAU`), danh sách đã lập | `monDau` | `.fc` của PA4, `.mg*`, `.fc-phu` | `/lap-la-so` | ✓ | xong |
| `LaSo`, `Cell` | `web/src/components/tuvi/LaSo.tsx` | bản vẽ lá số Tử Vi (một bản gốc, thu phóng đều; phân cấp sao; Thiên Bàn có nạp âm và thuận/nghịch lý) | `m`, `van`, `sel` | `--u`, `--c-cell-*` | Tử Vi | | xong |
| `TrangTuVi` | `web/src/components/tuvi/TrangTuVi.tsx` | trang kết quả Tử Vi (cột ~38/62, tab 6+7 Hướng 2 kèm phụ đề `.ch-phu`, 1 cụm chọn vận phía trên ẩn ở Bản mệnh, bỏ Lưu nhật/Lưu thời, tấm chi tiết, phóng to, xuất, giữ chỗ `#`) | `hs` | PA4, `site.css` | `/ho-so/[ma]/tu-vi` | | xong |
| `BanTuTru`, `ChuGiai`, `XuongBan` | `web/src/components/bat-tu/BanTuTru.tsx` | bàn tứ trụ lưới `7:5` bằng chiều cao 4 trụ, mỗi chữ một nút; đường nối dây ngoặc (SVG) và chú giải 1 dòng; khung xương khi chờ bộ tính | `p` (phieu.json), `qh`, `hienTang`, `chon`, `sang`, `sangQh` | `--hd/--hv/--hn` theo `data-h`, `--bt-nen`, `--bt-nhan` | Bát tự | | xong |
| `KhoiNguHanh` | `web/src/components/bat-tu/KhoiNguHanh.tsx` | vòng ngũ hành, thanh lực kèm hàng nhãn hành + `%` (bỏ `"tính tự động"` và chip lặp), thanh vượng/nhược | `may` (phieu_may.json), `nhatChu`, `nen` | `--nh-*` | Bát tự | | xong |
| `ThuocVan` | `web/src/components/bat-tu/ThuocVan.tsx` | thước vận ba tầng (lưới Đại vận 5 cột trên desktop `>=761px`, cuộn ngang trên mobile, lưu niên, lưu nguyệt), dải hai màu, chấm cửa sổ | `p`, `pl`, `chon`, `onDV`, `onNam`, `onThang` | `--nh-*`, `--bt-nhan` | Bát tự | gần ✓ (cùng dạng thẻ vận) | xong |
| `KhungLuan` | `web/src/components/bat-tu/KhungLuan.tsx` | nội dung khung luận: Tổng quan, chương, Vận trình, hai chế độ Đọc bài / Xem căn cứ, lọc ẩn mã bảng nội bộ kiểu `(LK-3)` ở chữ người đọc | ngữ cảnh `NC` (phiếu, phiếu luận, chế độ, hàm làm sáng), `chuong`, `bai` | `--f-read`, `--c-card-*` | Bát tự | khung ✓, phần chương riêng Bát tự | xong |
| `TheChon` | trong `KhungLuan.tsx` | thẻ chữ hoặc đường đang chọn ở đầu khung luận | `chon` | `--hn`, `--hv` | Bát tự | | xong |
| `OCanCu` | trong `KhungLuan.tsx` | ô căn cứ của một kết luận (mã, mức, độ chắc, lý giải, chip) | `k` (kết luận) | `--bt-nhan` | Bát tự | ✓ khi có dữ liệu cùng dạng | xong |
| `Chips` (chip căn cứ) | trong `KhungLuan.tsx` | chip làm sáng chữ khi rê, chạm, bấm | `ds` (Chip[]) | `--line` | Bát tự | ✓ | xong |
| `DangLuan`, `LoiLuan`, `ChuaCo` | trong `KhungLuan.tsx` | trạng thái đang luận (tiến độ 10 chương), lỗi kèm Thử lại, chưa có bài | `td`, `loi` | theme | Bát tự | ✓ | xong (dữ liệu giả lập) |
| `TrangBatTu` | `web/src/components/bat-tu/TrangBatTu.tsx` | trang kết quả Bát tự: tab 6+5 Hướng 2, nạp dữ liệu (lưu trong phiên), năm xem, giữ chỗ đang đọc trong `#`, Esc, ⤢, ⤓ | `hs` | | `/ho-so/[ma]/bat-tu` | | xong |

Các thành phần `KhayLaSo`, `TabChuong`, `DoanLuan`, `TheThoiDiem` trong danh sách mẫu của `03` mục 3 chưa tách thành tệp riêng: khay và tab chương đang viết thẳng trong `TrangTuVi` và `TrangBatTu` theo lớp CSS của PA4 (`.lcol`, `.tabs`). Tách khi làm môn thứ ba.
