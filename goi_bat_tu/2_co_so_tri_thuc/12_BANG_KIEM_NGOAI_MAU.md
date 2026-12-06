# 12. BẢNG KẾT QUẢ KIỂM: CÁI GÌ ĐÃ ĐỨNG ĐƯỢC, CÁI GÌ CHƯA

Ngày 24/11/2026. Mọi số chạy với bộ quan hệ của `bazi_calc.py`. "Trong mẫu" là kiểm trên đúng những ca dùng để dựng quy tắc; "ngoài mẫu" là kiểm trên tập khác. Chỉ ngoài mẫu mới tính là bằng chứng.

## 1. Bảng tổng

| Quy tắc | Trong mẫu | Ngoài mẫu | Kết luận | Script |
| --- | --- | --- | --- | --- |
| Thẻ tính cách thế cực mạnh (TT-03 đến TT-11) | 16/16 (Trích Thiên Tủy ch.24) | 1/1 (VQT, đương số xác nhận); 2/7 cho nhóm điều hòa | **đứng được cho thế cực mạnh**; nhóm điều hòa phải qua bảng kiểm | `test_ttt24.py` |
| Máy tự xếp nhóm nghề | — | 8/24, thua đoán theo số đông | **không dùng**; máy chỉ đưa đặc trưng | `test_nghe.py` |
| Hôn nhân nguyên cục (dấu hiệu xung khắc) | có ở 23/24 ca kém nhưng cũng ở 3/3 ca tốt | — | **không phân biệt** khi chưa có hỉ kỵ | `test_hon_nhan.py` |
| Năm xác lập quan hệ (TY-02) | 9/10, nền 27% | 5/21, nền 24%; phân vị 53% | **không dự báo được** | `test_tinh_cam.py`, `test_tinh_cam_bien_the.py` |
| Năm gặp người yêu (TY-01) | — | 2/8; phân vị 44% | **không dự báo được** | như trên |
| Đại vận chứa sự kiện tình cảm | — | 7/21, ngẫu nhiên 8,1/21 | **không dự báo được** | `test_dai_van_tinh_cam.py` |
| Duyên sớm, muộn (TY-03, TY-04) | — | tuổi trung bình 23,6 so với 23,3 | **không thấy khác** | `test_som_muon.py` |
| Mô hình luận từng ca chọn 2 năm tình cảm trong khung 5 năm (kiểm mù) | — | 15/36; chọn bừa 17,7/36 | **không hơn chọn bừa** | `cham_kiem_mu.py` |
| Bảng vận theo cách, cách do máy chọn | — | 16/31 đúng; luôn đoán "tốt" được 74% | **không hơn đoán bừa** | `test_bang_van.py` |
| Đối chứng phù ức đơn giản cho đại vận | — | 19/25 đúng; luôn đoán "tốt" được 72% | **hơn rất ít, không đủ tin** | `test_bang_van.py` |

Ghi chú cho hai dòng cuối: nhãn tốt xấu của đại vận lấy bằng từ khóa trong lời sách Manh phái, nên có nhiễu; sách Manh phái luận vận bằng tố công chứ không bằng bảng của Tử Bình Chân Thuyên; và cách do máy chọn có thể sai. Vì vậy kết quả này chưa bác bỏ bảng vận, nhưng cho thấy **chuỗi "máy chọn cách → tra bảng vận" không được dùng một mình**.

## 2. Điều rút ra

1. **Sách luận từng ca, không luận bằng phép đếm.** Kiểm mù cho thấy chính cách luận từng ca, khi mô hình làm, cũng chưa hơn chọn bừa ở thời điểm tình cảm. Ở mọi miền đã kiểm ngoài mẫu (nghề, tình cảm, vận), lời giải của sách dựa vào việc chọn một chữ cụ thể làm nhân vật hay việc, rồi xét vận mở hay chặn chữ đó. Quy tắc đếm theo loại Thập Thần giải thích lại được ví dụ minh họa trong sách nhưng không áp dụng cho ca mới.
2. **Phần đứng được là phần tả thế của lá số**: hành nào quá mạnh, có đường thoát không, khối nào chọi khối nào. Đó cũng là phần mà đương số VQT xác nhận đúng.
3. **Cơ sở tri thức vẫn cần**, nhưng vai trò đổi: nó là **bộ từ vựng và khung lập luận** để mô hình luận từng ca đúng sách, không phải máy dự báo. Mỗi thẻ ghi rõ độ chắc theo bảng trên.
4. **Thời điểm cụ thể** (năm gặp, năm cưới, vận tốt xấu): cả quy tắc máy lẫn mô hình luận từng ca (kiểm mù) đều chưa hơn chọn bừa. Theo quyết định của người dùng, bài vẫn nói năm tình cảm vì đây là phần người trẻ quan tâm, nhưng bằng lời mềm, có lý do, tối đa hai năm mỗi khung. Khi người xem cho mốc thật, tái luận dùng mốc đó để chọn chữ cụ thể, rồi mới nói tiếp. Đây là cách sách làm, và là cách duy nhất có cơ sở.

## 3. Ảnh hưởng tới kế hoạch R12

- Giữ: phần máy của phiếu (lá số, lực, thế, thẻ tính cách thế cực mạnh, ứng viên cách cả hai cách lấy, bảng kiểm theo NỀN, dịch mã).
- Đổi: bảng vận và bảng năm không còn là căn cứ để viết "vận tốt, vận xấu". Phiếu vẫn in ra, nhưng mô hình phải viết vận bằng lập luận từng ca (chữ nào được vận mở, chữ nào bị chặn) và ghi độ chắc. Gate kiểm rằng mỗi nhận định về thời điểm có chữ gây ra và nhãn độ chắc.
- Thêm: một bước **so phù ức với bảng cách**; khi hai hướng ngược nhau ở một vận, bài viết phải nói vận đó có hai mặt, không chọn một.
- Tái luận được nâng lên: bài đầu nên mời người xem cho hai, ba mốc thật (năm đổi việc, năm có chuyện tình cảm, năm chuyển chỗ ở) để lần sau luận chắc hơn.
