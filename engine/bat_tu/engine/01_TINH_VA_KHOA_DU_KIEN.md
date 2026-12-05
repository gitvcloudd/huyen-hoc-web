# 01. BƯỚC TÍNH: LẬP PHIẾU LÁ SỐ BẰNG SCRIPT

Mọi dữ kiện lịch pháp do `scripts/bazi_calc.py` tính. Mô hình không tự tính trụ, tiết khí, khởi vận hay quan hệ can chi từ trí nhớ.

## 1. Thu thập đầu vào

Cần bốn thông tin: ngày sinh, giờ sinh (giờ đồng hồ nơi sinh), giới tính, nơi sinh. Hỏi thêm khi thiếu:

- **Ngày âm lịch:** hỏi người xem đó là ngày âm hay dương. Ngày âm dùng `--am-lich`; nếu là tháng nhuận thêm `--thang-nhuan`. Lịch âm Việt Nam khác lịch Trung Quốc ở một số năm (ví dụ năm 1984 lịch Việt không nhuận tháng 10 mà nhuận tháng 2 năm 1985), nên luôn đổi bằng script, không tra lịch Trung Quốc.
- **Sinh ở Việt Nam giai đoạn 1947 đến 1975:** hỏi miền Bắc hay miền Nam để chọn `--mien bac` hoặc `--mien nam`, vì hai miền dùng múi giờ khác nhau.
- **Sinh ở nước ngoài:** hỏi thành phố, rồi nhập `--tz` theo giờ chuẩn nơi đó tại thời điểm sinh, kể cả giờ mùa hè nếu có.
- **Sinh ở Nam bán cầu** (Úc, New Zealand, Nam Mỹ, Nam Phi...): một số sách (Bát tự trân bảo) khuyên đảo nguyệt lệnh vì mùa ngược, ví dụ tháng Mão thành Dậu. Script không tự đổi. Báo người xem điểm này trong bảng dữ kiện đầu bài, luận theo lá số script in, và nói rõ phần điều hậu (nóng lạnh) có thể đọc ngược.
- **Không nhớ giờ sinh:** xem mục 4.
- **Chỉ có Tứ Trụ, không có ngày sinh:** chạy `--tim-ngay "Giáp Tuất, Nhâm Thân, Canh Ngọ, Canh Thìn"`; script liệt kê các ngày dương lịch và khung giờ cho ra đúng bốn trụ đó trong 1900 đến 2100. Hỏi người xem chọn ngày đúng rồi chạy như bình thường. Nếu không có ngày nào, Tứ Trụ người xem đưa bị sai (can tháng hoặc can giờ không khớp), hãy báo lại.
- **Năm xem:** mặc định là năm hiện tại. Lưu Niên mặc định tính 5 năm từ năm xem (`--so-nam 5`; nhận giá trị từ `1` đến `20`).

## 2. Chạy script

```
python3 scripts/bazi_calc.py --ngay 1994-08-12 --gio 07:20 --gioi nu --nam-xem 2026
python3 scripts/bazi_calc.py --ngay 1994-07-06 --gio 07:20 --gioi nu --am-lich --nam-xem 2026
python3 scripts/bazi_calc.py --tu-kiem
python3 scripts/bazi_calc.py --ngay 1994-08-12 --gio 07:20 --gioi nu --nam-xem 2026 --json --luu phieu.json
```

Trên Gemini Web, thay `scripts/` bằng `r12/scripts/` sau khi chạy đoạn chuẩn bị ở `SKILL.md` mục 3. Luôn lưu thêm bản JSON (`--json --luu phieu.json`): `kiem_bai.py` cần tệp này để đối chiếu năm, tuổi và Can Chi trong bài.

Cách tìm script trên từng nền tảng được ghi trong `SKILL.md` mục 3. Lần đầu dùng trong một phiên, chạy `--tu-kiem` một lần; nếu có dòng LỖI thì dừng và báo người xem.

Script in ra **Phiếu lá số**: lịch dương và âm, tiết khí, Tứ Trụ, tàng can, Thập Thần, Trường Sinh hai hệ, thông căn, quan hệ trong nguyên cục, Không Vong, Dịch Mã, ô Điều Hậu, khởi vận, mười Đại Vận kèm quan hệ với nguyên cục, các năm Lưu Niên kèm quan hệ với nguyên cục và Đại Vận đang hiệu lực, cùng phần cảnh báo.

Phiếu lá số là dữ kiện cứng. Không sửa trụ, không đổi giờ, không bỏ bớt cảnh báo. Phiếu chỉ liệt kê quan hệ có mặt; việc hợp có hóa hay không, xung có mở khố hay không, mạnh hay yếu, tốt hay xấu là việc của bước Luận.

## 3. Đọc phần cảnh báo

- **Sát ranh giờ (trong vòng 30 phút):** ghi số phút vào bảng dữ kiện đầu bài. Nếu người xem đã xác nhận phút sinh, luận theo một trụ giờ chính, không dựng lá số thứ hai. Chỉ khi người xem không chắc phút sinh mới dùng trụ giờ canh kế bên (script đã in sẵn) để so xem kết luận nào đổi.
- **Giờ Tý (23:00 đến 00:59):** skill mặc định đổi ngày lúc 00:00. Ghi rõ trụ ngày theo quy ước đổi ngày lúc 23:00 mà script in ra, và nói với người xem nếu hai quy ước cho trụ ngày khác nhau.
- **Sát tiết (dưới 3 giờ):** trụ tháng, và trụ năm nếu tiết đó là Lập Xuân, nhạy với sai số giờ sinh. Ghi vào bảng dữ kiện; nếu người xem không chắc giờ thì nói rõ phần nào của bài phụ thuộc trụ tháng.
- **Múi giờ chưa chắc:** hỏi lại người xem trước khi luận.

## 4. Không biết giờ sinh

Chạy script với một giờ bất kỳ (ví dụ 12:00) và chỉ dùng ba trụ năm, tháng, ngày. Đại Vận và Lưu Niên vẫn dùng được vì khởi vận chỉ lệch vài tháng trong cùng một ngày. Nói rõ với người xem những phần không luận được hoặc chỉ luận được một nửa: con cái, hậu vận, những gì gắn với trụ giờ. Không đoán giờ sinh từ tính cách.

## 5. Khi không chạy được Python

Chỉ khi nền tảng thật sự không chạy được Python, mới tra bảng theo `calendar/HUONG_DAN_TRA_2_BANG.md` (bảng ngày `calendar/TRA_NGAY_1900_2050.csv`, bảng tiết `calendar/TIET_DOI_THANG_1899_2050.csv`, múi giờ `calendar/VN_HISTORICAL_TIMEZONE.csv`) và các bảng trong `rules/nen/`. Khi tra tay, ghi rõ trong bảng dữ kiện rằng lá số được lập bằng tra bảng, và tự kiểm lại trụ ngày bằng công thức checksum trong tệp hướng dẫn. Tra bảng không đổi được âm lịch sang dương lịch; khi đó đề nghị người xem cung cấp ngày dương lịch.

## 6. Bảng dữ kiện đầu bài

Bảng đầu bài lấy từ Phiếu lá số, gồm: ngày giờ sinh dương lịch và âm lịch, nơi sinh, múi giờ, năm xem, tuổi dương lịch và tuổi mụ, khoảng cách tới mốc đổi canh, tiết khí, Tứ Trụ, tàng can, Không Vong, Dịch Mã, khởi vận, Đại Vận hiện hành. Không in tên phiên bản skill, mã nội bộ hay tên tệp.
