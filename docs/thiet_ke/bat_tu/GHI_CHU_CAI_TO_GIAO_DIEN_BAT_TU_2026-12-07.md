# Ghi chú cải tổ giao diện trang Bát Tự (`Vấn Thiên Các`, 07/12/2026)

> **Tài liệu nguồn gốc cũ hơn:** [NGHIEN_CUU_GIAO_DIEN_BAT_TU.md](NGHIEN_CUU_GIAO_DIEN_BAT_TU.md) (27/11/2026).  
> **Bản nguyên mẫu HTML mở thẳng trình duyệt:** [preview_bat_tu_4_tang.html](preview_bat_tu_4_tang.html) (minh họa trên hồ sơ mẫu giả chuẩn `12/08/1994 · 07:20 · Nữ` — *Giáp Tuất · Nhâm Thân · Canh Ngọ · Canh Thìn*).  
> **Trạng thái:** Chưa chỉnh sửa vào mã nguồn `web/`; lưu làm thiết kế chuẩn cho đợt nâng cấp trang Bát Tự trên `alt-thien-ban` và đồng bộ `WP9` (`R12.5`).

---

## 1. Vì sao cách làm của `tuvivansu.com` khác hẳn kiểu luận của skill `R12`

| Tiêu chí | Kiểu của `tuvivansu.com` (Tra cứu công thức cơ học) | Kiểu của skill `R12` đang dùng (Luận văn xuôi đời sống) |
|---|---|---|
| **Cách chốt Dụng thần & Vượng/Nhược** | Quy 8 chữ thành điểm số 5 hành, đặt lên chiếc cân đòn bẩy (*Phe Nhật chủ* vs *Phe còn lại*, ví dụ `60/100`), thấy bên nào nhẹ/thiếu hành nào thì tự phán hành đó làm Dụng thần. | **Không dùng cân cộng điểm để chốt Dụng thần** (kiểm chứng nội bộ dự án cho thấy công thức máy chỉ đúng ngang đoán bừa ~50%). Phải xét tổng thể mùa sinh (*Điều Hậu*), cấu trúc xung–hợp (*Manh phái*) và cách cục (*Tử Bình*) rồi mới chốt trong *Phiếu luận*. |
| **Hình thức thể hiện** | Liệt kê rời rạc từng mảnh giải nghĩa từ điển theo linh kiện kỹ thuật (*Cách cục là gì → Mộc dục là gì → Lâm quan là gì → Dịch Mã là gì...*) kèm khuyên màu sắc/hướng bàn phong thủy bề nổi. | Cất toàn bộ thuật ngữ vào hậu trường; viết **10 chương văn xuôi đời thường** (~6.500–9.000 chữ) xoay quanh đời sống (*Tính cách, Gia đình, Sự nghiệp, Tài chính, Tình cảm, Con cái, Sức khỏe, Nơi ở, Nguyên tắc sống, Vận trình*), có vế *"Không phải:"* tránh hiệu ứng Barnum và nối hai chiều từng câu về chữ trên bàn Tứ Trụ. |
| **Hệ quả thực tế** | Đồ họa mở đầu thoáng mắt, nhưng đọc xuống dưới dài và mỏi, các mảnh kết luận dễ tự đá nhau (ví dụ: vừa khuyên đại vận `2026–2035` *"giữ hơn tiến"*, dòng dưới lại khuyên năm `2026` *"mạnh dạn nắm cơ hội"*). | Chiều sâu phân tích nhất quán và sát thực tế vượt trội, nhưng giao diện buộc phải tối ưu cho việc **đọc hiểu mạch lạc**, không được chất bảng biểu kỹ thuật chắn trước mặt người xem. |

---

## 2. Bốn bất cập lớn trên trang Bát Tự hiện tại (`alt-thien-ban`)

1. **Ngược thứ tự ưu tiên (4 khối kỹ thuật dài chắn trước bài đọc):** Mở trang kết quả phải cuộn qua *Bàn 4 Trụ* → *Ấn tròn Nhật chủ* → *Vòng Ngũ hành & thang 5 nấc* → *Thước vận 3 tầng* rồi mới gặp phần Bài luận ở đáy trang.
2. **Chưa đồng bộ đường chạy bài sâu AI `R12.5` (`WP9`) từ `main` sang `alt-thien-ban`:** Hồ sơ mới lập trên `alt-thien-ban` chỉ chạy **Bài nền (`WP8`)** (~1.900 chữ, cố ý không chốt Dụng/Hỉ/Kỵ, không có thẻ *Nét riêng* / *Sợi chỉ xuyên suốt* / *Cửa sổ tháng*), làm trải nghiệm hụt hơn hẳn chất lượng bài `R12` mà người dùng quen thuộc.
3. **Thiếu lớp "Từ điển chạm giải nghĩa bình dân" cho người không biết lý thuyết:** Khác với Tử Vi đã có *Hộp xem nhanh* và *Popover giải nghĩa 37 sao*, người xem Bát Tự chưa có nơi chạm giải thích đơn giản xem *Thực Thần*, *Thất Sát*, *Đế Vượng*, *Không Vong* là gì, cũng như chưa có cảnh báo để không hiểu nhầm *"thiếu `%` hành nào là phải đi bù hành đó"*.
4. **Cắt vụn bài luận thành 11 tab rời rạc (`6 + 5`):** Làm Bài nền bị cụt từng chương mỏng, còn Bài sâu bị đứt mạch đọc liền như một cuốn hồ sơ xuyên suốt.

---

## 3. Nguyên tắc "Gạn đục khơi trong" khi tham khảo giao diện `tuvivansu.com`

### Những điểm ĐƯỢC HỌC & NÂNG CẤP
1. **Màu nền trang đọc (Background dịu, trong trẻo hơn):**
   - Tách sắc vàng giấy dó `#F3EDE2` dùng cho Thiên Bàn Trang chủ khỏi trang đọc chữ dài (Bát Tự / Tử Vi).
   - Ở chế độ Sáng trang kết quả: hạ độ bão hòa vàng xuống trắng xám ngà trung tính (`#F1EFEB` / `#F6F3EC`), mặt thẻ trắng kem sáng (`#FBFAF8`), kết hợp lớp chuyển sắc `radial-gradient` / `linear-gradient` **pha `10%–12%` ánh vàng đồng mỏng ở đỉnh khối rồi tan dần vào trắng ngà** thay vì tô nền vàng đặc bệt.
2. **Cách vẽ Bàn 4 Trụ (thoáng, giữ nét thư pháp Á Đông):**
   - Bỏ kiểu đóng "hộp lồng trong hộp" (8 khung vuông con bọc quanh từng chữ Can/Chi). Chuyển sang **4 thẻ sớ dọc liền mạch** ngăn bằng kẻ ngang mờ `10%` (riêng *Trụ Ngày* có viền đỉnh đỏ son/đồng và quầng sáng nhẹ).
   - Đảo vai trò: đưa **chữ Quốc ngữ phông có chân `Tinos` cỡ lớn** tô màu Ngũ hành làm nhân vật chính; còn **chữ Hán phóng lớn làm bóng chìm mờ `14%` lệch phải** để người Việt đọc lướt 1 giây hiểu ngay.
   - Đặt biểu tượng **con giáp** dưới Địa Chi (tái sử dụng bộ **12 linh thú mộc bản** sẵn có trong `linh-thu-trien.tsx` để đồng bộ thẩm mỹ toàn trang) kèm dòng *Nạp âm in nghiêng* khóa chân thẻ và hàng Tàng can chia ô viền mảnh.
   - Giữ nguyên đặc sản sẵn có của mình: **dây ngoặc Hợp/Xung SVG** trên–dưới và **thẻ Từ điển chạm giải nghĩa**.
3. **Hộp "Lời khuyên" cuối bài (chỉ học cái vỏ bố cục):**
   - Đặt hộp đúc kết 2 cột đối xứng (**`Nên phát huy`** viền xanh liền — **`Cần lưu ý tránh`** viền đỏ đứt + dải **`Trọng tâm năm nay`**) vào *Chương 9 (Nguyên tắc ứng xử)* hoặc cuối sách luận như phần takeaway 15 giây.
   - **Ruột bên trong** tuyệt đối **không** lấy kiểu khuyên màu áo/màu xe/hướng bàn theo Ngũ hành, mà đổ trực tiếp từ các mục **`việc nên làm`** và nguyên tắc hành xử thực tế của skill `R12`.
4. **Phụ lục "Bốn trụ được lập thế nào" (`1 – 2 – 3 – 4`) ở chân trang:**
   - Học trọn cách giải thích lịch pháp minh bạch ở đáy trang (*1. Trụ Năm theo Lập Xuân · 2. Trụ Tháng theo ngày giờ Tiết khí · 3. Trụ Ngày theo 60 Hoa Giáp · 4. Trụ Giờ & Quy đổi Đại vận*), lấy thẳng số liệu giờ phút tiết khí và hiệu chỉnh lịch sử múi giờ Việt Nam `1947–1975` đã tính sẵn trong `phieu.json` của `bazi_calc.py`.

### Những điểm KIÊN QUYẾT BỎ
- **Bỏ hẳn** chiếc cân vượng nhược chia điểm máy `60/100` và phép tự phán *"thiếu đâu bù đó"*.
- **Bỏ hẳn** lối chẻ vụn bài luận theo từng linh kiện lý thuyết gây rời rạc và tự mâu thuẫn giữa Đại vận và Lưu niên.

---

## 4. Kiến trúc đề xuất 4 tầng + 2 khối kết trang & Hình xem trước

Bố cục mới sắp xếp từ **dễ đọc, gần gũi với người không biết lý thuyết** đi dần tới **bảng kỹ thuật và căn cứ lý pháp**:

- **Tầng 1 — Chân dung cốt lõi mở đầu:** Ấn tròn Nhật chủ + giải nghĩa bình dân bản thể, câu định giọng lớn, công tắc `[Bài sâu R12 | Bài nền nhanh WP8]`, nút kích hoạt `Luận chuyên sâu R12.5` (nối `WP9` AI miễn phí), dải `Dụng / Hỉ / Kỵ` (ghi rõ do bài luận chốt) và lưới **Nét riêng** (kèm vế *"Không phải:..."*).
- **Tầng 2 — Bàn Tứ Trụ thu gọn + Từ điển chạm + Ngũ hành:** Cột trái dựng Bàn 4 Trụ kèm nghĩa cung vị đời thường, dây ngoặc Hợp/Xung và **thẻ Từ điển chạm** đặt ngay bên dưới không che Can Chi; cột phải dựng Vòng Ngũ hành + 5 thanh `%` thẳng trục kèm hộp lưu ý chống hiểu lầm cân điểm.
- **Tầng 3 — Sách luận 10 chương đọc liền mạch:** Có **Mục lục dính** nhảy nhanh bên trái, **văn xuôi thuần Việt** chảy liền ở giữa, và công tắc `[Đọc bài thuần văn | Xem căn cứ]` (khi bật *Xem căn cứ* mới mở **Cột ghi chú lý pháp** bên lề phải cùng chip bấm làm sáng chữ trên Bàn Tứ Trụ).
- **Tầng 4 — Thước Vận trình gắn liền Chương 10:** Dải *Đại vận hình thoi → 10 Lưu niên → 12 Lưu nguyệt tiết khí* nằm ngay đầu phần giải đọc Vận trình, bấm chọn đâu hiện lời phân tích năm & bảng *Cửa sổ tháng đáng lưu ý* ngay bên dưới.
- **Khối kết trang:** **Hộp đúc kết `Nên làm / Cần tránh / Trọng tâm năm nay`** (ruột từ `R12`) + **Phụ lục lịch pháp `1–2–3–4` "Bốn trụ được lập thế nào"**.

### Bộ ảnh xem trước (Preview 1440px)

![Tổng thể bố cục trang Bát Tự đề xuất](anh_preview_2026-12-07/preview_bt_0_toan_trang.png)

| Tầng 1 · Chân dung cốt lõi mở đầu | Tầng 2 · Bàn Tứ Trụ + Từ điển chạm & Ngũ hành |
|---|---|
| ![Tầng 1](anh_preview_2026-12-07/preview_bt_1_chan_dung.png) | ![Tầng 2](anh_preview_2026-12-07/preview_bt_2_tu_tru_tu_dien.png) |

| Tầng 3 · Sách luận liền mạch + Xem căn cứ | Tầng 4 · Thước Vận trình gắn Chương 10 |
|---|---|
| ![Tầng 3](anh_preview_2026-12-07/preview_bt_3_sach_luan_can_cu.png) | ![Tầng 4](anh_preview_2026-12-07/preview_bt_4_thuoc_van_trinh.png) |
