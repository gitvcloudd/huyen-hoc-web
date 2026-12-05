# HƯỚNG DẪN TRA LỊCH BÁT TỰ RÚT GỌN 1900–2050

Hai bảng lịch chính được tái cấu trúc **từ bảng lịch v1.3**, không tự thay đổi Can Chi hoặc thời điểm tiết khí.

## 1. Tra trụ ngày + checksum độc lập

Trong `TRA_NGAY_1900_2050.csv`, tìm hàng `thang=YYYY-MM` rồi đọc đúng cột `ngay_DD`. Ví dụ sinh 18/09/1994, tìm `1994-09`, lấy cột `ngay_18`. Để trống các ngày 29–31 không tồn tại trong tháng. Bảng dùng quy ước ngày dân sự đổi lúc **00:00**; đối với giờ Tý 23:00–23:59 phải ghi rõ dị bản đổi ngày 23:00 và kiểm lại nếu cần. Không lấy tên tháng âm lịch thay cho tháng Bát Tự.

**Checksum độc lập 1900–2050:** đánh số Lục Thập Hoa Giáp với `Giáp Tý = 0 ... Quý Hợi = 59`. Mốc `1900-01-01 = Giáp Tuất = index 10`. Với ngày Gregory cần tra, tính `N = số ngày kể từ 1900-01-01`, rồi `index = (N + 10) mod 60`. Nếu có code/calculator, dùng phép này để đối chiếu bảng. Nếu bảng và checksum không khớp, **dừng bước kiểm dữ kiện**; không tự chọn một bên. Checksum chỉ kiểm trụ ngày, không thay quy tắc múi giờ hay ranh giới ngày.

Mốc tự kiểm: `1900-01-01 Giáp Tuất`, `1900-02-01 Ất Tỵ`, `1988-06-15 Tân Sửu`, `2000-01-01 Mậu Ngọ`, `2026-11-05 Quý Mùi`, `2050-12-31 Ất Dậu`.

## 2. Tra trụ năm và tháng (theo 12 Tiết)

Tìm `TIET_DOI_THANG_1899_2050.csv`, lấy **dòng cuối cùng** có `moc_utc` không muộn hơn thời điểm sinh đã đổi sang UTC. Đọc hai cột `tru_nam_sau_tiet` và `tru_thang_sau_tiet` của dòng đó. Tiết khởi tháng là Tiểu Hàn, Lập Xuân, Kinh Trập, Thanh Minh, Lập Hạ, Mang Chủng, Tiểu Thử, Lập Thu, Bạch Lộ, Hàn Lộ, Lập Đông, Đại Tuyết. Đừng chọn dòng theo tháng dương lịch đơn thuần; một tháng dân sự có thể chứa hai trụ tháng.

`moc_UTC7_de_tham_khao` chỉ là giờ Việt Nam UTC+07 tính toán tiện tra, **không áp đặt cho những giai đoạn hoặc nơi sinh có múi giờ lịch sử khác**. Với người sinh ở Việt Nam hiện đại và không sát chuyển tiết, đổi giờ địa phương sang UTC bằng cách trừ 7 giờ. Với người sinh trước năm 1975, sinh ở nước ngoài hoặc sát giờ giao tiết, kiểm tra `VN_HISTORICAL_TIMEZONE.csv` và nơi sinh trước khi chốt năm/tháng. Với giai đoạn chiến tranh hay vùng kiểm soát lãnh thổ không chắc chắn, giữ phương án phụ về múi giờ thay vì đoán.

## 3. Tra trụ giờ

Chi giờ theo giờ địa phương: Tý 23:00–00:59, Sửu 01:00–02:59, ... Hợi 21:00–22:59. Can giờ dùng `rules/nen/NGU_THU_DON_60.csv` với can ngày đã xác định. Không tự giả định giờ sinh khi người xem không biết.

## 4. Dữ kiện và giới hạn

Bảng `TRA_NGAY_1900_2050.csv` gồm 1812 dòng tháng, bao trọn 55152 ngày từ 1900-01-01 đến 2050-12-31. Bảng Tiết gồm các mốc khởi tháng từ năm 1899 đến 2050 theo dữ liệu v1.3. Các dòng có thể được tra trực tiếp trong Gemini Web mà không bắt buộc có Python. Tuy nhiên nếu môi trường có mã tính hoặc công cụ tính, checksum trụ ngày ở mục 1 là lớp kiểm thêm bắt buộc khi thuận tiện; nó không thay bảng chuẩn chính thức. Cần so khớp đúng hàng/cột; nếu không thể truy xuất hoặc hai lớp kiểm lệch nhau thì nói rõ, không tự bịa trụ.

Nếu thiếu giờ sinh, trình bày Tam Trụ năm–tháng–ngày (sau khi kiểm tra nếu ngày có chuyển tiết), chừa trụ giờ. Tuổi khởi Đại Vận cần thêm dữ kiện và phép tính riêng, không mặc định từ bảng này. Đây là tham chiếu lập lá số, không phải phép chứng minh ứng nghiệm huyền học.
