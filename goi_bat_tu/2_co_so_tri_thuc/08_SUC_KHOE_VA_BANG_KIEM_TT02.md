# 08. SỨC KHỎE VÀ BẢNG KIỂM ĐỘ ĐIỀU HÒA (TT-02)

Ngày 24/11/2026. Nguồn: Trích Thiên Tủy chương 24 Trọc Khí (tr.94), chương 25 Bệnh Tật (tr.184–188); tài liệu 03, 06 trong thư mục này.

## 1. Bảng kiểm TT-02 (thay cho chỉ số duy nhất)

Kiểm độc lập ở tài liệu 04 cho thấy "trọc" không đo được bằng một tỷ lệ. Nhâm Thiết Tiều chương Trọc Khí tự liệt kê các kiểu trọc, mỗi kiểu một nguyên nhân. Bảng kiểm dưới đây gộp các kiểu đó với hai kiểu đã gặp trong kiểm độc lập (ca 403 thuần âm, ca 275 hàn thấp cực).

| Mục | Kiểu trọc | Đặc trưng máy hỗ trợ | Nguồn |
| --- | --- | --- | --- |
| T1 | Chính thần thất thế, tà khí cầm quyền: dụng thần yếu, kỵ thần nắm lệnh hoặc kề nhật chủ | lực dụng thần so với kỵ thần (F01, F02); vị trí kỵ thần so với trụ ngày | Trọc Khí, Nhâm chú |
| T2 | Đề cương bị tổn, dụng thần ở xa (cách trọc) | nguyệt chi bị xung, hình, hợp mất; khoảng cách trụ của dụng thần | Trọc Khí, Nhâm chú |
| T3 | Chữ xen vào phá đường dụng: Quan suy hỉ Ấn mà Tài khắc Ấn; Quan suy hỉ Tài mà Tỷ Kiếp tranh Tài; Tài vượng hỉ Kiếp mà Quan chế Kiếp; thân cường Sát nhẹ mà Thực Thương chế Sát | đường tiết F04 có bị chữ kỵ chặn ở giữa không | Trọc Khí, Nhâm chú (bốn câu) |
| T4 | Sát không được chế cũng không được hóa | F16–F18: có Thực Thương chế hoặc Ấn hóa không | tài liệu 04, ca 270 |
| T5 | Thuần một khí âm hoặc dương, không có hành đối trọng | đếm âm dương 8 chữ | tài liệu 04, ca 403 |
| T6 | Hàn thấp hoặc táo nhiệt cực, không có hành điều hậu | F12 chỉ số hàn nhiệt, thấp táo | tài liệu 04, ca 275 |

**Thanh khô** là trạng thái khác, không phải trọc: nhật chủ vô căn, hoặc dụng thần vô khí dù cục nhìn sạch. Nhâm Thiết Tiều nói thà trong thanh có trọc còn hơn thanh mà khô. Thêm mục:

| K1 | Dụng thần vô căn, không được sinh | lực dụng thần ≤ ngưỡng thấp, không có chữ sinh kề | Trọc Khí, Nhâm chú |

**Cách dùng:** mô hình ghi mục nào trúng. Một mục: nói "có một điểm nghẽn", không nói cả cục trọc. Từ hai mục trở lên: TT-02 có hiệu lực, lời đời thường là "đời có nhiều đợt lên xuống, phải tự gỡ từng nút". Câu then chốt cần mang sang phần thời gian: trọc thì vận khử được chữ trọc là giai đoạn gỡ được (Nhâm: "gặp vận khử trọc khí cũng có cơ khởi phát"), nên mỗi mục trúng phải ghi chữ trọc là chữ nào để bảng vận (van_tra.py) đánh dấu vận nào khử được nó.

## 2. Thẻ sức khỏe

Ranh giới (giữ nguyên `engine/04` và quy tắc dự án): không chẩn đoán, không nêu bệnh cụ thể, không nói tuổi thọ. Chỉ nói **vùng cơ thể và nếp sinh hoạt nên chăm sóc**, theo nhóm hệ cơ quan, kèm lời khuyên khám định kỳ khi cần. Bảng ngũ hành ↔ tạng phủ dùng như ngôn ngữ của sách, khi viết ra đời thường thì dùng tên hệ cơ quan rộng.

| Hành | Tạng/phủ theo sách | Lời đời thường được phép |
| --- | --- | --- |
| Mộc | gan, mật, gân | gan mật, gân cơ, sự căng thẳng thần kinh |
| Hỏa | tim, ruột non | tim mạch, giấc ngủ, nóng trong |
| Thổ | tỳ, vị | tiêu hóa, ăn uống thất thường |
| Kim | phổi, ruột già | hô hấp, da, đường ruột |
| Thủy | thận, bàng quang | thận tiết niệu, nội tiết, sức bền |

| Mã | Mẫu cấu trúc | Lời đời thường | Nguồn |
| --- | --- | --- | --- |
| SK-01 | Ngũ hành hòa: vượng thần có đường tiết, nhược thần có căn được phù, chỉ cần một thần có lực chế hóa đúng | nền sức khỏe tốt, ít khi gục vì bệnh | Bệnh Tật, nguyên chú và Nhâm chú |
| SK-02 | Khí huyết loạn: hai hành tương chiến trên dưới (can khắc chi trong cùng trụ, trụ kề khắc nhau), hỉ nghịch gặp thuận | sức khỏe hay chập chờn, dễ mệt theo đợt | Bệnh Tật, "Huyết khí loạn" |
| SK-03 | Hành thái quá khắc ngược (hỏa vượng thủy khô, thủy vượng thổ trôi, thổ vượng mộc gãy, kim vượng hỏa hư, mộc vượng kim mẻ) | vùng của hành bị khắc ngược là vùng yếu, cần chăm sóc | Bệnh Tật, Nhâm chú |
| SK-04 | Kỵ thần tàng ở địa chi, không bị chế, hóa, xung, tán, khắc hành của một tạng (kỵ Mộc nhập Thổ, kỵ Hỏa nhập Kim, kỵ Thổ nhập Thủy, kỵ Kim nhập Mộc, kỵ Thủy nhập Hỏa) | vùng của hành bị kỵ thần khắc là điểm yếu kéo dài; nên khám định kỳ vùng đó | Bệnh Tật, "Kỵ thần nhập ngũ tạng" |
| SK-05 | Khách thần (kỵ nhẹ) lộ ở thiên can, không có gốc | mệt vặt, đến rồi đi, ít để lại hậu quả | Bệnh Tật, "Khách thần du lục kinh" |
| SK-06 | Thấp thổ quá nặng hoặc táo thổ quá nặng (F05) | nhạy với thời tiết ẩm hoặc khô nóng, tiêu hóa là chỗ đầu tiên phản ứng | Bệnh Tật ví dụ Đinh sinh cuối hạ, táo thổ; tài liệu 03 F05 |

**Nối với thời gian:** sách chỉ rõ bệnh phát khi vận làm mạnh thêm chính hành đang khắc ngược (ví dụ "vận Tuất hội hỏa cục" làm Thủy khô thêm). Vì vậy thẻ SK chỉ nói ở nguyên cục; sang Đại Vận và Lưu Niên, máy đánh dấu năm làm mạnh kỵ thần của thẻ SK-03, SK-04 và lời viết là "năm nên giữ nếp nghỉ ngơi, khám định kỳ vùng X", không hơn.

## 3. Vị trí trong phiếu R12

Dòng TÍNH dùng bảng kiểm T1–T6, K1. Dòng SỨC KHỎE dùng SK-01 đến SK-06, luôn kèm chữ gây ra (hành nào, ở trụ nào) để biên tập kiểm được. Hai dòng chia chung một số đặc trưng (F05, F12, F16–F18), nên đây là chỗ xâu chuỗi: một cục táo nhiệt cực (T6) vừa là nguồn tính nóng vội (TT), vừa là vùng tim mạch, giấc ngủ cần giữ (SK-03), vừa làm vận Thủy thành vận gỡ (bảng vận). Một chữ, ba miền, một câu giải thích chung.

## 4. Máy tính bảng kiểm sau khi có NỀN (`nguyen_mau/kiem_nen.py`)

Các mục T1–T4, K1, CH và SK-03, SK-04 phụ thuộc dụng, hỉ, kỵ. Vì vậy chúng được tính ở **bước 2**: mô hình chọn NỀN ở bước 1, rồi script tính lại theo đúng lựa chọn đó và ghi chữ gây ra từng mục. Nhờ vậy mọi miền dùng chung một hỉ kỵ, và mô hình không tự đếm (chỗ Gemini hay sai).

| Mục | Cách máy tính |
| --- | --- |
| T1 | lực dụng thần dưới một nửa lực kỵ thần mạnh nhất, kỵ thần nắm nguyệt lệnh và có chữ kỵ đứng kề nhật chủ (R12.1; bản R12.0 nhạy quá, trúng cả ba ca chạy thử) |
| T2 | nguyệt chi bị xung, hoặc bị từ hai quan hệ tổn (hình, hại, phá) trở lên; hoặc dụng thần chỉ có ở trụ năm |
| T3 | chữ kỵ (không tính nhật chủ) kề và khắc chữ dụng, với lực hành kỵ lớn hơn lực hành dụng |
| T4 | Thất Sát có lực từ 15% mà không có Thực Thần chế, không có Ấn hóa |
| T5, T6 | như mục 1 |
| K1 | dụng thần dưới 8% và không có chữ sinh dụng đứng kề |
| TT-17 (F13) | hỉ dụng trải từ bốn hành, hoặc dụng thần ở từ năm ô trở lên |
| CH-01 | tỷ lệ lực phe hỉ dụng trên phe kỵ từ 0,8, và hỉ đứng kề dụng hoặc dụng từ 15% (R12.1) |
| CH-02 | tỷ lệ từ 0,35 trở xuống và có xung (R12.1) |
| CH-03 | còn lại: nền trung bình (R12.1; bản R12.0 để trống ở cả ba ca chạy thử) |
| SK-03 | hành từ 40% mà hành vốn khắc nó dưới 10% |
| SK-04 | kỵ thần ở chi khắc một hành dưới 15% |

Ngưỡng là ước lượng ban đầu và **chưa kiểm ngoài mẫu**: Trích Thiên Tủy chương Thanh Khí, Trọc Khí chỉ có bốn mệnh lệ, không đủ làm bộ kiểm. Công cụ này bảo đảm sự nhất quán, chưa bảo đảm độ đúng.

Ghi chú 24/11 chiều: T1 và CH sửa sau lần chạy thử R12.0 vì tần suất bật (T1 bật ở cả ba ca, CH không bật ở ca nào), không phải vì đối chiếu với dữ kiện đời thật.
