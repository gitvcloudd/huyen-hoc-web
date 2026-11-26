# Chọn bộ lập lá số Tử Vi và bộ từ vựng điều kiện

Claude, ngày 26/11/2026. Người dùng đã chốt theo Nam phái (lối Việt). Tài liệu này ghi lại quyết định chọn thư viện lập lá số và bản nháp bộ từ vựng điều kiện dùng cho bước "biên dịch điều kiện" của cơ sở tri thức Tử Vi. Mã kèm theo nằm trong `nghien_cuu/tu_vi/`.

## 1. Kết luận

- **Lập lá số: dùng thư viện Nhật Nguyệt.**
  - Gói JavaScript `@nhatnguyet/ziwei` (bản 0.4.0 trên npm) chạy ngay trên trình duyệt cho website.
  - Gói Python `nhatnguyet` dùng ở phía xử lý dữ liệu. Thư viện cam kết hai bản cho cùng kết quả.
  - Mặc định tính theo lịch Việt (UTC+7) và bám sát *Tử Vi Đẩu Số Tân Biên*. Có tùy chọn phái cho các chỗ sách bất đồng, mỗi tùy chọn đều ghi nguồn.
- **Không dùng `iztro` cho lối Việt.**
  - Thư viện này tính theo lịch Trung Quốc (UTC+8) và theo bảng miếu hãm của Trung Quốc.
  - Thiếu 23 sao hoặc vòng sao của lối Việt.
  - Một số sao an theo Toàn Thư chứ không theo Tân Biên.
- **Chuẩn an sao: Tân Biên.** Riêng Tứ Hóa can Canh theo mặc định của Nhật Nguyệt (xem mục 3).

## 2. Cách kiểm

Claude viết một bộ an sao tham chiếu độc lập (`ref_tanbien.py`) theo đúng chương "Lập thành" của Tân Biên. Chương này lấy từ cơ sở dữ liệu `tuvi_kb.sqlite` (doc 18), và bảng miếu hãm lấy từ Phần II (doc 19).
- Lịch âm tính bằng thuật toán Hồ Ngọc Đức, múi giờ +7.
- Bộ tham chiếu tự kiểm bằng các ví dụ in trong sách: bảng Bản mệnh, Lộc Tồn, Khôi Việt, Tuần, Quan Phúc, Lưu Hà, Lưu Niên Văn Tinh, Hỏa Linh. Tất cả đều đạt.

Sau đó chạy cả hai thư viện trên **3.014 lá số**:
- ngày ngẫu nhiên từ 1930 đến 2030, giờ và giới tính ngẫu nhiên;
- cộng thêm các ngày đã biết là lịch Việt và lịch Trung lệch nhau.

Mỗi lá số được so từng mục với bộ tham chiếu: cung Mệnh, cung Thân, Cục, vị trí từng sao, Tuần, Triệt, miếu hãm của 14 chính tinh, Tứ Hóa.

| Mục | Nhật Nguyệt (mặc định) | iztro (tiếng Việt) |
|---|---|---|
| Lịch âm (so thuật toán Hồ Ngọc Đức) | 0 lệch | 108/3.014 lá lệch ngày (3,6%), kéo theo lệch cả lá số |
| Số mục khớp 100% | **111/112** | 6/87 |
| 14 chính tinh, Mệnh, Thân, Cục | 100% | 96,5–98,7% (do lịch và cách tính tháng nhuận) |
| Miếu hãm 14 chính tinh | 100% | 32,6% (bảng Trung Quốc) |
| Hỏa Tinh, Linh Tinh | 100% | 57%, 59% (cả hai sao đều đếm thuận, theo Toàn Thư) |
| Thiên Quý | 100% | 16,6% |
| Khôi Việt (can Canh, Tân), Thiên Trù (can Quý) | 100% | 89–90% |
| Sao của lối Việt: vòng Thái Tuế (Thiếu Dương, Thiếu Âm, Tử Phù, Tuế Phá, Phúc Đức, Trực Phù), Quốc Ấn, Đường Phù, Lưu Hà, Lưu Niên Văn Tinh, Đẩu Quân, Thiên Giải, Địa Giải, Thiên Y, Thiên La, Địa Võng, Kiếp Sát | có đủ | thiếu 23 sao hoặc vòng |
| Tứ Hóa can Canh | 50% (khác bảng Tân Biên, có chủ ý; xem mục 3) | 99,3% |
| Đại hạn (600 lá) | 600/600 | không kiểm |
| Tiểu hạn (600 lá) | 600/600 | không kiểm |

## 3. Chỗ sách bất đồng hoặc mất bảng, và cách chốt

Tân Biên bản số hóa có vài chỗ in lệch, hoặc bảng là ảnh nên bị mất khi số hóa.

| Chỗ | Sách ghi | Chốt |
|---|---|---|
| Tứ Hóa can Canh | Tân Biên và Toàn Thư: Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ. Huyền Vi, Thiên Lương, Việt Viêm Tử: Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ. | Dùng mặc định của Nhật Nguyệt (Đồng Khoa, Âm Kỵ). Lý do: ba sách cùng phe này đều nằm trong kho (Thiên Lương thuộc Đợt A, Áo Bí thuộc Đợt A, Huyền Vi đã quét), nên luật trích ra khớp cách an. Trên lá số ghi một dòng chú thích. Tùy chọn `transformations: "quanshu"` cho kết quả khớp Tân Biên 1.144/1.144. |
| Tứ Hóa can Tân | Bản số hóa in "Cự, Lương, Khúc, Xương" | Nghi lỗi chép "Dương" thành "Lương". Dùng Cự, Thái Dương, Khúc, Xương như mọi sách khác. |
| Hỏa Linh tuổi Hợi Mão Mùi | Bản số hóa in Hỏa khởi ở Dần | Dùng Dậu, theo Việt Viêm Tử, Thiên Lương và Toàn Thư. Nhật Nguyệt cũng đọc đây là lỗi chép. |
| Triệt | Ví dụ "Canh Ngọ, Triệt ở Thân Dậu" trái với quy tắc chuẩn (Ất, Canh: Ngọ Mùi); bảng gốc đã mất | Dùng quy tắc chuẩn. |
| Thiên Riêu, Phong Cáo | Câu hướng dẫn bị rơi khi số hóa | Quy tắc chuẩn: Riêu khởi từ Sửu ở tháng Giêng, đếm thuận; Phong Cáo ở cung Văn Khúc lùi hai cung. |
| Bảng Cục, bảng an Tử Vi, Thiên Phủ, Lộc Tồn, Tuần | Là ảnh, bị mất | Dùng thuật toán chuẩn tương đương. Kết quả khớp các ví dụ còn lại trong sách. |
| Sinh tháng nhuận | Sách không nói | Tính cả tháng nhuận như tháng thường (mặc định Nhật Nguyệt). |
| Sinh từ 23 giờ đến 24 giờ | Sách không nói | Lấy ngày đang nhập (mặc định Nhật Nguyệt), lá số có ghi chú. Ai theo lối tính sang ngày hôm sau thì nhập ngày hôm sau. |

## 4. Bộ từ vựng điều kiện (bản nháp v0)

Mỗi luật sau khi biên dịch có dạng `{palace, all: [nguyên tử...]}`. Trong đó `palace` là cung đang xét; để trống nghĩa là "cung nào có sao này". Mỗi nguyên tử là một phép kiểm trả lời được ngay trên lá số của Nhật Nguyệt.

| Nguyên tử | Nghĩa | Căn cứ hoặc cách tính |
|---|---|---|
| `toa_thu(sao...)` | Các sao cùng nằm trong cung đang xét | vị trí sao |
| `don_thu(sao)` | Sao chính đứng một mình trong cung | không có chính tinh khác trong cung |
| `vo_chinh_dieu` | Cung không có chính tinh | |
| `chi(...)` | Cung ở một trong các chi. Nhóm: Tứ Mộ, Tứ Sinh, Tứ Chính | |
| `trang_thai(sao, mức)` | Miếu, Vượng, Đắc, Bình, Hãm | 14 chính tinh theo bảng Tân Biên (Nhật Nguyệt đã có sẵn); phụ tinh theo danh sách đắc địa ở Tân Biên Phần II (Kình Đà, Hỏa Linh, Xương Khúc, Không Kiếp, Mã, Hình, Riêu, Khốc Hư, Tang Môn) |
| `sang_sua` | Sao ở Miếu, Vượng hoặc Đắc địa | Tân Biên định nghĩa: "sao sáng sủa tốt đẹp" là sao tốt, hoặc sao an ở Miếu, Vượng, Đắc địa; "mờ ám" là Hãm địa. Nhờ vậy nhiều điều kiện tưởng mơ hồ như "sáng sủa" đổi được thành phép kiểm. |
| `chieu(sao, loại)` | `xung`: cung đối diện (+6). `tam_hop`: +4, +8. `hoi`: +4, +6, +8. `nhi_hop`: cung nhị hợp. `gap`: chính cung cộng tam phương tứ chính | Tân Biên, mục "Định hướng chiếu": xem một cung phải xem cả hai cung tam hợp, cung xung chiếu và cung nhị hợp |
| `giap(sao, sao)` | Hai cung kề hai bên | |
| `nhom(tên, loại)` | Có sao thuộc nhóm. Lục Sát và Lục Bại theo Tân Biên; Lục Cát (Xương, Khúc, Khôi, Việt, Tả, Hữu) theo quy ước chung | |
| `tuan`, `triet`, `tuan_hoac_triet` | Cung bị Tuần hoặc Triệt án ngữ | |
| `hoa(sao, loại)`, `gap_hoa(loại, phạm vi)` | Tứ Hóa gắn với sao, hoặc gặp Hóa trong phạm vi | |
| `gioi`, `am_duong`, `can_nam`, `chi_nam`, `ban_menh`, `cuc`, `than_cu` | Thuộc tính của người và lá số | |
| `gio(ngày/đêm)` | Sinh ban ngày hay ban đêm | quy ước: ban ngày tính từ giờ Mão đến giờ Thân (cần xác nhận lại theo sách) |
| `thuan_ly_nam_menh` | Âm dương của năm sinh và cung Mệnh cùng chiều | Tân Biên, mục "Những điều cần chú ý", điểm 5 |
| `menh_cuc` | Bản mệnh sinh, khắc Cục | Tân Biên, điểm 4 |
| `khung(đại hạn / tiểu hạn / lưu niên)`, `luu(sao)` | Luật áp cho cung của hạn, hoặc cho sao lưu | Hàm `horoscope` của Nhật Nguyệt trả đủ đại hạn, tiểu hạn, năm, Tứ Hóa của năm và sao lưu; nguyên mẫu chưa nối vào |
| `khong(nguyên tử)` | Phủ định | |
| phần `con_lai` | Điều kiện chưa đổi được | Chờ bước biên dịch bằng AI, hoặc gắn cờ để người xem |

Nhật Nguyệt có sẵn các hàm tương ứng với nhiều nguyên tử trên:
- `palace_has`, `palace_is_empty`, `surrounding_palaces`, `flanking_palaces`;
- `flies_to`, `self_transformed` (phi hóa);
- `find_patterns` (nhận diện cách cục có tên).

Nên bộ khớp ở phía website không phải tự tính lại.

## 5. Thử trên dữ liệu thật

Đã biên dịch bằng quy tắc cố định, không dùng AI (`tvdsl.py`):

| Tập luật | Số luật | Biên dịch trọn | Ghi chú |
|---|---|---|---|
| Luật v2 (hai shard canary chạy bằng API) | 620 | **528 (85%)** | Phần còn lại: 26 luật phi hóa của Khâm Thiên (ngoài lõi Nam phái), vài mẫu lạ như "gặp: Tả Phụ", "Thái Âm sáng sủa" |
| Luật v1 (7.224 luật Swarm cũ) | 7.224 | 1.817 (25%) | Đúng như dự đoán: điều kiện viết tự do, phải qua bước biên dịch bằng AI |

Bộ khớp chạy toàn bộ 7.844 luật trên một lá số mẫu (lá số công khai trong tài liệu của Nhật Nguyệt) **mất khoảng 5 ms bằng Python**. Với cỡ vài chục nghìn luật, website chạy mượt mà không cần máy chủ.

Ba điều rút ra cho phần luận:
1. Có luật không mang điều kiện (lời giải thích chung, ví dụ "cung Mệnh thể hiện tư cách bản thân"). Loại này khớp mọi lá số, nên phải tách thành "luật nền" để hiển thị riêng, không trộn vào phần luận theo lá số.
2. Điều kiện kiểu "nhiều sao tốt", "nhiều sát tinh" cần một ngưỡng. Nguyên mẫu đang coi "có ít nhất một sao" là đủ, nên khớp quá rộng. Ngưỡng nên chốt khi biên dịch, có ghi căn cứ.
3. Luật phi hóa (Khâm Thiên) và luật theo hạn để ở lớp riêng. Lõi luận Nam phái làm trước.

## 6. Bước tiếp

- **Bước biên dịch điều kiện (sau Pha 4 gộp luật):**
  - Dùng bộ từ vựng này làm đích.
  - Quy tắc cố định xử lý phần lớn luật v2; AI chỉ xử lý phần `con_lai` và luật v1, có kiểm lại bằng bộ khớp.
  - Mỗi luật biên dịch xong được thử trên một tập lá số mẫu, để bắt luật khớp quá rộng hoặc không bao giờ khớp.
- **Website:** dùng `@nhatnguyet/ziwei` để lập lá số ngay trên trình duyệt. Bộ khớp và luật đã biên dịch xuất thành JSON tĩnh.
- **Chưa làm:** nối lớp vận hạn (`khung`, `luu`) vào bộ khớp; bảng đắc hãm đầy đủ cho các phụ tinh khác (cần rút thêm từ sách); ngưỡng "nhiều sao".

## Tệp kèm theo (`nghien_cuu/tu_vi/`)

- `ref_tanbien.py`: bộ an sao tham chiếu theo Tân Biên, kèm lịch âm Hồ Ngọc Đức và phần tự kiểm.
- `compare.py`, `iz.mjs`: bộ so với Nhật Nguyệt và iztro. Cần clone Nhật Nguyệt vào `nn/` và cài `iztro`.
- `compare_result.json`: kết quả chi tiết của 3.014 lá số.
- `tvdsl.py`: nguyên mẫu bộ biên dịch và bộ khớp.
- `tanbien_p1.txt`: chương Lập thành của Tân Biên, rút từ DB để đối chiếu.
