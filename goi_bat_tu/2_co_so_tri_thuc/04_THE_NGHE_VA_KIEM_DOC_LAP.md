# 04. THẺ TÍNH CÁCH BỔ SUNG, KIỂM ĐỘC LẬP VÀ BỘ THẺ NGHỀ ĐẦU TIÊN

Bản nháp 1, ngày 24/11/2026. Kho sách gốc đã đọc được tại `09_SOURCE_CORPUS` (16 tài liệu, khoảng 960.000 từ sau khi trích văn bản).

## 1. Hoàn tất chương Tính Tình (Trích Thiên Tủy, tr.179 đến 184)

Phần cuối chương có trong bản gốc, thay cho phần "chờ đối chiếu" ở tài liệu 03:

- **TT-13. Dương minh gặp Kim ẩn.** Nguyên chú: Dần, Ngọ, Tuất là dương minh; có khí Kim phục bên trong (ví dụ Tân ẩn trong Sửu) thì uất ức, nhiều phiền muộn. Nhâm chú: Hỏa không khắc được Kim, Kim không sinh được Thủy, nên "cả đời ít đắc ý, nhiều thất ý". Cần vận âm trọc (Tây Bắc) dẫn thông Kim Thủy mới toại. Ca 423, 424.
  - Lời đời thường: bề ngoài thông suốt, nhưng trong lòng hay ấm ức vì việc không ra như ý; giai đoạn có vận Kim Thủy thì nhẹ hẳn.
- **TT-14. Âm trọc tàng Hỏa.** Nguyên chú: Dậu, Sửu, Hợi là âm trọc; có Hỏa tàng bên trong thì không phát sáng, không thông. Nhâm chú: "lâm việc mà không quyết đoán, cho nên tâm tính đa nghi". Cần vận dương minh (Đông Nam) dẫn thông. Ca 425 đến 427.
  - Lời đời thường: nghĩ nhiều, khó chốt, hay nghi ngại; khi gặp giai đoạn Mộc Hỏa thì bung ra được.
- **TT-15. Dương Nhận.** Nhâm chú: "vượng thì tâm cao chí ngạo; chiến thì dựa thế ra oai; nhược thì đa nghi nhút nhát; hợp thì già mồm lập dị". Nguyên chú định nghĩa: lấy ví dụ Bính có Ngọ là Nhận; thấu Đinh là lộ Nhận; gặp Tý xung là chiến; gặp Mùi hợp là tàng; gặp Hợi, Nhâm, Quý chế hoặc Sửu, Thìn tiết là nhược. Ca 428 đến 432.
- **TT-16. Thương Quan thanh hay trọc.** Nguyên chú: chi hội Thương cục, can hóa Thương, không trùng lắp, không lẫn Thực, thân vượng có Tài, thân nhược có Ấn thì gọi là thanh; ngược lại là trọc. Nhâm chú: thanh mà đắc dụng là người "cung kính có lễ, hòa nhã, nhân tài trác việt, học vấn uyên thâm"; trọc là người "kiêu ngạo, cương mà vô lễ". Ca 433, 434.
  - Lời đời thường (thanh): tài năng rõ nhưng cư xử nhã nhặn. (Trọc): sắc sảo, dễ va chạm với khuôn phép và người có quyền.
- **TT-17. Dụng thần nhiều.** Nhâm chú: "thiếu ý chí, tâm dễ thay đổi". Cần đặc trưng F13.

## 2. Kiểm độc lập thẻ tính cách

Lấy 8 mệnh lệ ngoài chương Tính Tình (các chương Thanh khí, Trọc khí, Nữ mệnh, Tài đức, Bệnh tật) có lời nhận xét tính cách, chạy nguyên mẫu `dac_trung.py` mà không chỉnh ngưỡng.

| Ca | Lời của Nhâm Thiết Tiều | Thẻ mong đợi | Máy ra |
| --- | --- | --- | --- |
| 265 | cương nhu hòa hợp | TT-01 | TT-01 (kèm TT-07) |
| 267 | hòa nhã nhân hậu | TT-01 | TT-01 |
| 437 | ngũ hành hòa | TT-01 | không thẻ |
| 268 | cương quyết, công tư phân minh | TT-09 | không thẻ |
| 275 | khí trọc thần khô | TT-02 | không thẻ |
| 270 | không hóa được Sát | TT-02 | không thẻ |
| 314 | tượng tà âm | TT-02 | TT-11 (sai) |
| 258 | thanh khô | TT-01 hoặc khác | không thẻ |

**Kết luận:** chỉ 2 trên 7 ca rõ ràng là khớp. Các thẻ về thế cực mạnh của một hành (TT-03 đến TT-10) hoạt động tốt trên mẫu gốc, nhưng thẻ về độ điều hòa chung (TT-01, TT-02) không thể định nghĩa bằng tỷ lệ phần trăm. Sách dùng khái niệm "hữu tình", "sinh hóa", "chiến", "thanh trọc", vốn phụ thuộc vị trí các chữ đứng cạnh nhau. Việc tiếp theo là thêm đặc trưng:

- **F14. Hữu tình hay chiến giữa các trụ kề nhau:** can và chi của hai trụ cạnh nhau sinh nhau hay khắc nhau, chữ nào có lực.
- **F15. Thanh hay trọc:** có hai loại Quan Sát lẫn nhau, Thực Thương lẫn nhau, Ấn lẫn nhau không; dụng thần có bị chữ kỵ kề sát không.

Kết quả này cũng là lời nhắc: không để máy khớp những thẻ mà đặc trưng còn thô. Thẻ nào chưa qua kiểm độc lập thì chỉ được dùng làm gợi ý, không dùng làm căn cứ chính trong Phiếu luận.

## 3. Bộ thẻ nghề đầu tiên (từ sách Manh phái)

Sách Manh phái trong kho (`Manh phái sơ, Trung, Cao cấp mệnh lý học`) có hai phần trực tiếp về nghề:

- **Thập Thần hữu dụng ứng với nhóm nghề** (dòng 135 đến 167 trong bản trích văn bản).
- **Năm cách lấy tài** (Lễ 2, dòng 3060 trở đi): kinh doanh, phong hiểm, trí lực, thể lực, tiền lương; cộng thêm chương **quan mệnh** (dòng 3362 trở đi).

Điểm then chốt của Manh phái là **"tố công"**: chữ nào làm việc (chế, hợp, mộ, xung) với chữ nào, có dính tới chủ vị (trụ ngày, trụ giờ) hay không, hiệu suất cao hay thấp. Nghề đọc từ chữ làm công, không đọc từ chữ nhiều nhất. Đây chính là chỗ Gemini đang đọc sai: nó đếm nhãn nhiều nhất rồi gán nghề.

Mỗi thẻ dưới đây trỏ tới kiểu môi trường ở Tầng A4, không trỏ tới một tên nghề. Tên nghề trong sách chỉ dùng làm ví dụ cùng nhóm.

| Mã | Mẫu cấu trúc (Manh phái) | Kiểu môi trường (Tầng A4) | Cách lấy tài (A5) | Nguồn |
| --- | --- | --- | --- | --- |
| NG-01 | Thực Thần ở địa chi làm công ("nội thực thần"), hoặc Thực Thần sinh Tài có công | NG.KD, NG.DN (điều hành, quản lý doanh nghiệp) | lợi nhuận kinh doanh | MP Lễ 2, mục Nhất.1 |
| NG-02 | Tài tinh ở trụ giờ hoặc trụ năm làm công; Tài phối Ấn ở trụ giờ | NG.KD (mở cửa hàng, có mặt tiền), NG.DV | lợi nhuận, bán hàng | MP Lễ 2, mục Nhất.2 |
| NG-03 | Thực Thương và Quan Sát chế nhau, Quan Sát chế không sạch thì xem như tài | NG.KD quy mô lớn, nhiều mảng | lợi nhuận, vận hành vốn | MP Lễ 2, mục Nhất.3 |
| NG-04 | Tỷ Kiếp làm công, chế hoặc đoạt Tài | NG.TD, NG.KD theo đợt | thu nhập rủi ro, theo đợt | MP Lễ 2, mục Hai |
| NG-05 | Thương Quan hoặc Thực Thần ở chủ vị hoặc làm công cùng chủ vị; Mộc Hỏa thành thế | NG.TN, NG.TD, NG.DV (tư vấn, thiết kế, kỹ thuật, nghề sáng tạo) | thu theo sản phẩm, theo việc | MP Lễ 2, mục Tam |
| NG-06 | Tỷ Kiếp, Lộc làm công, hiệu suất thấp; hoặc Tỷ Kiếp làm công hiệu suất cao kèm danh | NG.XN, NG.DD, NG.TN; hoặc thể thao, biểu diễn | thu theo công sức | MP Lễ 2, mục Bốn |
| NG-07 | Quan Ấn có công, Tài đứng trên Quan; Ấn chủ đơn vị | NG.NN, NG.DN | lương cố định | MP Lễ 2, mục Năm |
| NG-08 | Có Quan Sát và Ấn có gốc, làm công có chữ ở chủ vị | NG.NN, NG.DN, NG.VT (có chức vụ) | lương và quyền | MP chương 9, mục Nhất đến Ba |
| NG-09 | Dương Nhận gặp Thất Sát; hoặc Thương Quan gặp Quan Sát | NG.VT, chấp pháp, thanh tra | lương và quyền | MP chương 9, mục Năm |
| NG-10 | Thực Thần hợp Ấn | giáo dục, văn hóa, tư tưởng (NG.NN, NG.DV) | lương | MP chương 9, mục Năm |
| NG-11 | Dương Nhận có chế | NG.VT, nghề nặng thể lực, ngoại khoa, thể thao | lương, theo công sức | MP dòng 2386 |

**Bảng Thập Thần hữu dụng ứng với nhóm nghề** (chỉ áp khi Thập Thần đó làm công, không áp vì nó nhiều):

| Thập Thần làm công | Nhóm nghề trong sách | Kiểu môi trường gần nhất |
| --- | --- | --- |
| Chính Ấn | công chức, giáo viên, văn hóa, tôn giáo, từ thiện, y tá | NG.NN, NG.DV |
| Thiên Ấn | chức vụ kỹ thuật, thầy thuốc, nghệ nhân, cố vấn, luật sư, phóng viên, biên tập, thiết kế, kỹ thuật viên | NG.TN, NG.DV, NG.TD |
| Chính Quan | công chức, quan văn, giáo viên, quan tòa | NG.NN |
| Thất Sát | cảnh sát, quan tòa, kiểm tra kỷ luật, quân chức, chấp pháp, luật sư, thầy thuốc | NG.VT, NG.NN |
| Chính Tài | làm công ăn lương, giáo viên | NG.DN, NG.NN |
| Thiên Tài | làm ăn, xí nghiệp, dịch vụ, tư vấn, diễn thuyết | NG.KD, NG.DV |
| Thực Thần | học giả, giáo viên, thầy thuốc, cố vấn, tác giả, ẩm thực, người dẫn chương trình, âm nhạc, biểu diễn | NG.DV, NG.TN, NG.TD |
| Thương Quan | nghệ thuật, thiết kế, diễn viên, luật sư, kỹ thuật, làm ăn, hướng dẫn du lịch, tác giả | NG.TN, NG.TD, NG.KD |
| Tỷ Kiên | vận động viên, huấn luyện viên, lao động tay chân, môi giới, làm ăn, tài xế | NG.XN, NG.KD, NG.TD |
| Kiếp Tài | vận động viên, quân nhân, môi giới, vận hành vốn | NG.VT, NG.TD |

Ranh giới khi chuyển sang bài viết: không nói tên một nghề như khẳng định; nói nhóm và kiểu môi trường kèm điều kiện. Các nhóm nghề phi pháp trong sách (cờ bạc, lừa gạt...) không bao giờ được nêu; chỉ chuyển thành rủi ro tài chính (đầu tư theo phong trào, thỏa thuận lỏng lẻo).

## 4. Đặc trưng cần thêm cho thẻ nghề

- **F16. Chủ vị và khách vị:** chủ vị là trụ ngày (và trụ giờ theo nhiều trường hợp), khách vị là trụ năm, trụ tháng. Đặc trưng cho biết mỗi Thập Thần nằm ở vị nào.
- **F17. Tố công:** danh sách cặp chữ làm việc với nhau (chế, hợp, mộ, xung, hại), chữ nào chế chữ nào, có dính chủ vị không, chế sạch hay không sạch. Script `bazi_calc.py` đã có danh sách quan hệ; phần còn thiếu là xác định chiều chế và mức "sạch".
- **F18. Hiệu suất:** ước lượng theo lực hai bên và việc chế có sạch không. Đây là phần khó nhất, cần hiệu chỉnh bằng mệnh lệ có nghề thật trong sách Manh phái (sách có hàng chục ca kèm nghề thật).

## 5. Việc tiếp theo

1. Trích toàn bộ mệnh lệ có nghề thật trong sách Manh phái thành bộ dữ liệu (Tứ Trụ, nghề, lời phân tích tố công), tách một nửa để viết luật, một nửa để kiểm.
2. Dựng F16 đến F18 trong nguyên mẫu, chạy thẻ NG-01 đến NG-11 trên nửa kiểm.
3. Đọc Tử Bình Chân Thuyên chương 31 đến 48 (luận từng Thập Thần và thủ vận) để viết thẻ cách cục, dùng song song với thẻ Manh phái; đọc chương 4 (thiên can phối hợp tính tình) cho thẻ tính cách thế vừa.
4. Chỉ sau các bước trên mới chạy trên ba ca hồi quy có dữ kiện đời thật (tệp `00_DU_KIEN_DOI_THAT_KHONG_DUNG_DE_CHINH.md`).
