# 11. BẢN ĐỒ CƠ SỞ TRI THỨC R12

Ngày 24/11/2026. Đây là trang mở đầu để đọc toàn bộ thư mục `co_so_tri_thuc`. Đọc kèm tài liệu 12 để biết thẻ nào đã kiểm ngoài mẫu. Skill R11.7 vẫn giữ nguyên trong lúc nghiên cứu.

## 1. Thư mục có gì

| Tài liệu | Nội dung | Thẻ |
| --- | --- | --- |
| 00 | dữ kiện đời thật ba ca hồi quy; **chỉ dùng để kiểm cuối, không dùng để viết hay chỉnh thẻ** | — |
| 01 | kiểm kê 16 tài liệu nguồn | — |
| 02 | Tầng A: không gian kết quả theo 10 miền đời sống | mã kết quả TC., NG., HN... |
| 03 | đặc trưng máy F01–F13, thẻ tính cách TT-01 đến TT-12 | 12 |
| 04 | thẻ TT-13 đến TT-17, thẻ nghề NG-01 đến NG-11, F16–F18 | 16 |
| 05 | thử tự động hóa nghề (có số liệu), thẻ cách cục CC-01 đến CC-17, F19 | 17 |
| 06 | xâu chuỗi: dòng NỀN, Thập Thần ↔ miền, chuỗi thời gian, bảng vận | 48 loại cách vận |
| 07 | tình cảm TY-01 đến TY-11 (ngang hàng hôn nhân), đời sống chung HN-01 đến HN-18, cha mẹ GD, anh em AE, con cái CC2; kiểm trên mệnh lệ | 41 |
| 08 | bảng kiểm độ điều hòa T1–T6, K1; sức khỏe SK-01 đến SK-06 | 13 |
| 09 | tài chính TI, vị thế VT, nền thuận và nền khó CH | 26 |
| 10 | học tập HV, di chuyển DC, giấy tờ PL, ghi chú không vong | 18 |
| 13 | môi trường sống, phương vị, khí hậu MT-01 đến MT-07 | 7 |
| 12 | **bảng kết quả kiểm ngoài mẫu**: cái gì đã đứng được, cái gì chưa; ảnh hưởng tới kế hoạch | — |
| `co_so_the.json` | toàn bộ thẻ ở dạng máy đọc (sinh bằng `nguyen_mau/tong_hop_the.py`) | 150 thẻ, 48 loại cách vận |

## 2. Chia việc giữa máy và mô hình

Kết quả kiểm cho đến nay cho một quy luật lặp lại ở mọi miền: **máy đếm và liệt kê cấu trúc tốt, nhưng không phán được tốt xấu nếu chưa biết hỉ kỵ.** Chọn hỉ kỵ là phần phán đoán của mô hình, và phải chọn một lần ở dòng NỀN rồi dùng chung.

| Phần việc | Ai làm | Bằng chứng |
| --- | --- | --- |
| Tính lá số, quan hệ, đại vận, Lưu Niên | máy (`bazi_calc.py`) | đã kiểm ở R11 |
| Lực ngũ hành, thế, thẻ tính cách thế cực mạnh | máy | 16/16 trên mẫu Trích Thiên Tủy; ca VQT đúng |
| Độ điều hòa chung | máy đưa F14 và mục T5, T6; mô hình xét T1–T4, K1 | chỉ số đơn lẻ chỉ khớp 2/7 |
| Ứng viên cách, cả hai cách lấy | máy liệt kê; mô hình chọn | ca Tiền Giang: bản khí và thấu cho hai cách khác nhau |
| Nghề | máy đưa đặc trưng; mô hình áp CC, NG với ít nhất hai môi trường | máy tự xếp nghề chỉ 8–9/24, thua đoán theo số đông |
| Hôn nhân nguyên cục | máy liệt kê cung, sao, tranh; mô hình phán theo hỉ kỵ | dấu hiệu xung khắc có ở 23/24 ca kém nhưng cũng ở 3/3 ca tốt |
| Thời điểm tình cảm | không dự báo ở bài đầu; máy liệt kê năm tác động tới sao hoặc cung để đối chiếu khi có mốc thật | trúng 9/10 trên tập dựng thẻ nhưng ngoài mẫu (Lục thân cao cấp) gần ngẫu nhiên ở cả mức năm (phân vị 53%), đại vận (7/21, ngẫu nhiên 8,1) và sớm muộn (không khác) |
| Vận thuận nghịch | máy tra bảng theo loại cách mô hình chọn | bảng 48 loại từ Tử Bình Chân Thuyên |
| Lời viết | mô hình, theo thẻ, ranh giới `engine/04` | — |

**Bài học chung sau kiểm ngoài mẫu:** quy tắc nào chỉ đúng trên đúng những ca sách dùng để minh họa thì chưa được tính là đã kiểm. Từ nay mỗi quy tắc thời điểm phải qua một tập mệnh lệ khác với tập dựng thẻ trước khi được dùng để viết.

## 3. Luật xâu chuỗi giữa các miền (Tầng C)

1. **Một chữ, nhiều miền, một lời giải thích.** Khi cùng một chữ gây hệ quả ở nhiều miền, phiếu ghi chữ đó một lần cùng các miền liên quan, và bài viết giải thích một lần rồi dẫn lại. Ví dụ đã ghi trong các tài liệu: Tài của nam là cả tiền lẫn người yêu (TY và TI cùng năm); Tài phá Ấn (TI-15, T3, HV-08), cục táo nhiệt (T6, SK-03, vận Thủy là vận điều hòa), Tài của nam (TI và HN-10 đến HN-14), phu tinh nữ là dụng thần (HN-15 và đường đời chính).
2. **Thứ tự phán:** NỀN (cách, dụng, hỉ, kỵ) → TÍNH (TT, bảng kiểm) → các miền nguyên cục (nghề, tiền, vị thế, lục thân, học tập, sức khỏe, di chuyển) → ĐẠI VẬN theo bảng vận → LƯU NIÊN. Mỗi bước chỉ dùng hỉ kỵ đã chọn ở NỀN.
3. **Mức nặng của vận nghịch theo nền:** có CH-01 thì viết "chậm lại, gặp cản"; có CH-02 thì mới viết "giai đoạn khó". Nguyên cục trọc (từ hai mục T trở lên) thì vận khử được chữ gây trở ngại là giai đoạn thuận lợi hơn.
4. **Khi các phái nói khác nhau:** giữ cả hai ứng viên, chỉ khẳng định phần chúng cùng chỉ ra; phần khác nhau viết ở mức điều kiện. Đã áp cho sao con cái, phu tinh nữ, cách lấy.
5. **Tín hiệu đơn lẻ không đủ:** dịch mã đơn lẻ, năm chỉ có tín hiệu phụ về tình cảm, một mục bảng kiểm T đều không được viết thành kết luận.

## 4. Khung phiếu R12

`nguyen_mau/phieu_r12.py` chạy toàn bộ phần máy và để trống phần mô hình (đánh dấu `[MÔ HÌNH]`). Đầu vào là ngày giờ sinh (gọi `bazi_calc.py`) hoặc tứ trụ. Đầu ra gồm: NỀN (cách theo máy, ứng viên, ứng viên theo bản khí nếu khác, loại cách trong bảng vận, lực ngũ hành), TÍNH, LỤC THÂN, DI CHUYỂN và không vong, bảng ĐẠI VẬN theo từng loại cách ứng viên, bảng LƯU NIÊN 5 năm có cột năm tác động sao hoặc cung phối ngẫu (chỉ để đối chiếu khi có mốc thật) và dịch mã. Phiếu không mặc định người xem đã hoặc sẽ kết hôn.

**Bước 2** (`--nen "cach=LK-6;dung=Thổ;hi=Kim;ky=Mộc,Thủy"`): sau khi mô hình chọn NỀN, phiếu tính lại bảng kiểm độ điều hòa, nền thuận hoặc khó, vùng sức khỏe theo đúng lựa chọn đó (`kiem_nen.py`), và chỉ giữ cột vận của loại cách đã chọn. Đây là khung cho gate của R12: mô hình phán một lần, script lan lựa chọn ra mọi miền.

Đã chạy được trên ba ca hồi quy. Chưa đối chiếu với dữ kiện đời thật ở tài liệu 00; việc đó để đến khi phần mô hình được điền.

## 5. Việc còn lại trước khi đưa vào skill

1. Đã xong: nguyên mẫu dùng bộ quan hệ của `bazi_calc.py` qua `nguyen_mau/quan_he_chuan.py`; các bài kiểm chạy lại cho cùng kết luận.
2. Đã kiểm bảng vận ngoài mẫu (tài liệu 12): chuỗi máy chọn cách rồi tra bảng không hơn đoán bừa. Bảng vận chuyển thành tư liệu cho lập luận từng ca, kèm bước so với phù ức.
3. Viết bước gate cho phần `[MÔ HÌNH]`: mỗi thẻ được chọn phải trích mã thẻ và chữ gây ra, để `kiem_phieu.py` kiểm được, đúng kiểu Gemini cần (làm theo script, không làm theo lời dặn).
4. Trích thêm mệnh lệ có kết quả từ sách Lục thân cao cấp và Manh phái làm bộ kiểm cho HN, HV, TI; giữ nguyên tắc không chỉnh thẻ theo kết quả kiểm.
5. Thử điền phần mô hình cho ba ca hồi quy bằng một mô hình, rồi mới mở tài liệu 00 để đối chiếu.
