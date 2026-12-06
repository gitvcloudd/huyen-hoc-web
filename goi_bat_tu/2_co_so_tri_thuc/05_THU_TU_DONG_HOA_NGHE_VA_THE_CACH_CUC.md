# 05. THỬ TỰ ĐỘNG HÓA PHẦN NGHỀ, THẺ CÁCH CỤC VÀ KIỂM TRÊN CA HỒI QUY

Ngày 24/11/2026.

## 1. Thử để máy tự đoán cách kiếm sống: không đạt

**Dữ liệu.** Từ 437 lá số của sách Manh phái, lọc được 48 lá số có câu ghi nghề thật rõ ràng ("thực tế là...", "người này là..."). Gắn mỗi lá số vào một trong bốn lớp:

- A, làm trong tổ chức hoặc có chức vụ;
- B, kinh doanh hoặc điều hành doanh nghiệp;
- C, chuyên môn bằng trí lực hoặc tay nghề (luật, y, sáng tác, huyền học, biểu diễn);
- D, lao động thể lực, nông nghiệp, xưởng.

Chia đôi: 24 lá số để viết luật, 24 lá số để kiểm.

**Hai bản luật đã thử** (nguyên mẫu `nguyen_mau/to_cong.py`):

1. Đếm các quan hệ hợp, xung, hại, hình, mộ có liên hệ với trụ ngày hoặc trụ giờ, rồi cộng điểm theo nhóm Thập Thần hai đầu.
2. Xác định phe chủ (trụ ngày, trụ giờ) chế chữ nào ở khách vị (trụ năm, trụ tháng), lấy nhóm bị chế và nhóm tác công để quyết định lớp.

**Kết quả:**

| Bản | Bộ viết luật | Bộ kiểm |
| --- | --- | --- |
| Bản 1 | 8 trên 24 | 6 trên 24 |
| Bản 2 | 9 trên 24 | 8 trên 24 |
| Luôn đoán lớp nhiều nhất (A) | khoảng 10 đến 13 trên 24 | tương tự |

Cả hai bản đều kém hơn cách đoán bừa lớp đông nhất. Không tiếp tục chỉnh ngưỡng, vì chỉnh tiếp trên 24 lá số chỉ là khớp theo dữ liệu mẫu (tránh áp dụng máy móc).

**Kết luận thiết kế:** cách đọc nghề của Manh Phái (thể và dụng, thế cục, chế triệt để hay không, hiệu suất, tượng của từng chữ) không quy được về vài luật đếm. Vì vậy phần nghề trong R12 không giao hẳn cho máy, mà chia việc như sau:

- **Script làm phần đo được:** bảng vị trí của từng Thập Thần (chủ vị hay khách vị), danh sách quan hệ liên kết tới chủ vị kèm nhãn Thập Thần hai đầu, cách cục theo nguyệt lệnh, Thập Thần nào bị hợp mất tác dụng.
- **Mô hình làm phần phán đoán,** nhưng phải đi qua thẻ (NG ở tài liệu 04 và CC ở mục 2 dưới đây), và phải ghi ít nhất hai kiểu môi trường có điều kiện, không đoán một nghề.
- **Phần nghề cụ thể để cho tái luận,** khi người xem cho biết nghề thật. Ca Vũ Quang Trung ở R10.3 và R11.5 đều cho thấy tái luận làm phần này tốt.

Đây cũng là giới hạn cần nói thẳng với người dùng: lá số chạy mù chỉ chỉ ra được kiểu việc và kiểu môi trường hợp, không chỉ ra được tên nghề.

## 2. Thẻ cách cục (Tử Bình Chân Thuyên)

Nguồn: bản bình chú của Từ Nhạc Ngô trong kho, chương 31 đến 46. Số trang theo mục lục của bản dịch. Cách cục xác định theo nguyệt lệnh và chữ thấu, script tính được.

| Mã | Cách và điều kiện thành | Lời đời thường | Kiểu môi trường | Nguồn |
| --- | --- | --- | --- | --- |
| CC-01 | Chính Quan cách, có Tài sinh hoặc Ấn hộ, không bị Thương Quan, không lẫn Sát | Bạn hợp phát triển trong tổ chức có hệ thống rõ ràng và dễ tiến thân từng bước qua chuyên môn, chức danh. | NG.NN, NG.DN | ch.31, tr.149 |
| CC-02 | Tài cách, thân cường, Tài vượng sinh Quan, không Thương Quan, không Sát hỗn | Bạn có năng lực điều phối nguồn lực hoặc kinh doanh thực tế để gây dựng vị thế vững vàng. | NG.KD, NG.DN | ch.33, tr.156 |
| CC-03 | Tài cách, Tài vượng mà thân nhược | Tiền bạc và quy mô lớn dễ thành gánh nặng nếu bạn ôm đồm một mình; bạn nên làm cùng cộng sự hoặc dựa vào nền tảng tổ chức thay vì tự bỏ vốn lớn. | TCH.HAO góp vốn, nghĩa vụ | ch.33, tr.156 (Từ chú: "thân nhược tuy có Tài cũng không thể gánh được") |
| CC-04 | Ấn cách, thân Ấn đều vượng, dùng Thực Thương tiết tú | Bạn có điều kiện phát huy rõ năng lực chuyên môn và kiến thức của mình qua giảng dạy, tư vấn hoặc công việc sáng tạo. | NG.DV, NG.TN, NG.TD | ch.35, tr.167 |
| CC-05 | Ấn cách, Ấn nhiều, gặp Tài thấu căn khinh | Bạn hợp làm việc trong các tổ chức hoặc đơn vị có bộ phận quản lý ngân sách, nguồn lực ở quy mô vừa phải. | NG.NN, NG.DN | ch.9, đoạn tổng hợp cách thành |
| CC-06 | Ấn khinh mà Tài trọng phá Ấn | Đường học hành bài bản hoặc chỗ dựa ban đầu của bạn dễ bị gián đoạn, nên bạn thường phải tự lập sớm. | — | ch.35, Từ chú tr.168 |
| CC-07 | Thực Thần cách, Thực sinh Tài, thân cường | Bạn có khả năng trực tiếp tạo ra sản phẩm hoặc dịch vụ chất lượng và bán được ra thị trường. | NG.KD, NG.TN | ch.37, tr.172 |
| CC-08 | Thực tàng, Thương lộ | Tính cách của bạn khá cứng rắn, thẳng thắn và quyết đoán khi xử lý công việc. | — | ch.37, tr.172 |
| CC-09 | Mộc sinh mùa hạ dụng Tài, hỏa nóng thổ khô | Bạn hợp với những công việc đòi hỏi hành động dứt khoát và kỷ luật chặt chẽ hơn là công việc bàn giấy thuần túy. | NG.VT, NG.XN | ch.37, tr.172 |
| CC-10 | Thất Sát cách, Thực chế Sát, thân kiện | Bạn có xu hướng đảm nhận những vai trò nhiều trách nhiệm, quyền hạn rõ và giải quyết các việc khó dưới áp lực cao. | NG.VT, NG.NN, quản lý | ch.39, tr.183 |
| CC-11 | Thương Quan sinh Tài, thân cường có căn | Bạn có khiếu dùng trực tiếp tài năng chuyên môn hoặc sự sáng tạo của mình để tạo ra thu nhập. | NG.TN, NG.TD, NG.KD | ch.41, tr.193 |
| CC-12 | Thương Quan bội Ấn | Năng lực chuyên môn và trình độ học thuật của bạn dễ được giới chuyên môn hoặc tổ chức ghi nhận chính thức. | NG.DV, NG.NN | ch.41 |
| CC-13 | Thương Quan gặp Quan, không Ấn cứu | Bạn dễ va chạm với quy trình hành chính nhiều tầng nấc, nên thường thấy gò bó khi làm trong bộ máy tổ chức cứng nhắc. | khó ở NG.NN, NG.DN | ch.41 |
| CC-14 | Dương Nhận cách, Quan Sát chế, Tài Ấn hỗ trợ | Bạn hợp với môi trường đòi hỏi tính kỷ luật nghiêm ngặt, khả năng kiểm soát quy chuẩn hoặc công việc gánh trách nhiệm lớn. | NG.VT, pháp quy | ch.43, tr.204 |
| CC-15 | Lộc Kiếp (Kiến Lộc, Nguyệt Kiếp) dùng Quan có Tài Ấn | Bạn thường gây dựng vị trí vững vàng trong tổ chức nhờ chính sự tự lực và nỗ lực bền bỉ của bản thân. | NG.NN, NG.DN | ch.45, tr.209 |
| CC-16 | Lộc Kiếp dùng Tài, cần có Thực Thương làm cầu nối | Bạn hợp tự làm ra sản phẩm bằng tay nghề của mình rồi trực tiếp đưa ra thị trường kinh doanh. | NG.KD, NG.TN | ch.45, tr.209 |
| CC-17 | Lộc Kiếp không Tài Quan, dùng Thực Thương | Bạn hợp phát triển theo hướng tay nghề tinh xảo, sáng tạo hoặc chuyên môn độc lập nhờ sức làm việc dẻo dai của riêng mình. | NG.TN, NG.TD | ch.45, tr.210 |

Một lời bình của Từ Nhạc Ngô dùng được cho tính cách và cách làm việc (ch.31): dụng Tài thì thường thân vượng, "gánh được trọng trách, tự mình phấn đấu"; dụng Ấn thì thường thân nhược, "được sự che chở của người khác". Đây là trục TC.TC (mức tự lực) ở Tầng A1.

**Luật Tầng C từ chương 4:** Thập Thần bị can khác hợp (năm với tháng, tháng với giờ; không tính hợp với nhật chủ) thì mất tác dụng, trừ khi có gốc vững ở địa chi. Ví dụ Quan bị hợp thì không luận Quan. Cần đặc trưng **F19. Thập Thần bị hợp mất tác dụng.**

## 3. Kiểm trên ba ca hồi quy

Đây là lần đầu dùng tệp dữ kiện đời thật. Không thẻ nào được sửa sau bước này.

**Tính cách (máy khớp, không có người can thiệp):**

- Vũ Quang Trung: máy khớp TT-03 (Hỏa quá mạnh được thấp thổ Sửu ở trụ ngày thu). Đúng với xác nhận của đương số (kín, tập trung sâu, không phô).
- Tiền Giang, Ninh Thuận: không khớp thẻ nào. Bộ thẻ hiện chưa phủ lá số thế vừa; không có kết luận.

**Nghề (thẻ cách cục áp bằng tay theo bảng trên, vì phần này không tự động hóa được):**

| Ca | Cách cục | Thẻ áp được | Kiểu môi trường suy ra | Đời thật | Nhận xét |
| --- | --- | --- | --- | --- | --- |
| Vũ Quang Trung | Đinh sinh tháng Tỵ: Nguyệt Kiếp; không Tài Quan thấu; Mậu Thương Quan thấu năm, Thực Thần Sửu tọa ngày | CC-17 | NG.TN, NG.TD | xăm nghệ thuật, làm một mình | khớp |
| Tiền Giang | Đinh sinh tháng Dần: Ấn cách; Canh Tài thấu tháng, Dậu Tài tọa ngày; thân không nhược | CC-05 hoặc CC-06 tùy cân Ấn và Tài | làm trong đơn vị có quản lý nguồn lực (NG.DN), hoặc tự lực sớm | văn phòng, admin rồi quản lý bưu cục ở nhiều doanh nghiệp; nay tự do | khớp phần trong tổ chức và quản lý; phần chuyển sang tự do chưa giải thích được nếu không xét vận |
| Ninh Thuận | Quý sinh tháng Tỵ: Tài cách; Bính, Tỵ, Ngọ Tài vượng; Quý thân nhược; Mậu Quan hợp nhật chủ | CC-03 | dịch vụ, buôn bán có người cùng làm; ngại tự ôm vốn | từng làm F&B; nay tự do | khớp hướng dịch vụ, nhưng thẻ không chỉ ra được ngành ăn uống |

**Đánh giá trung thực:**

- Ba trên ba ca, hướng nghề suy từ thẻ không mâu thuẫn với đời thật, và ở ca Vũ Quang Trung thì khớp rõ. Nhưng việc áp thẻ cách cục ở đây do Claude làm, không phải máy, và với Tiền Giang có hai thẻ cạnh tranh nhau. Gemini áp cùng bảng này có thể ra kết quả khác.
- Cả hai ca nữ hiện đều làm tự do, làm từ xa. Không thẻ nguyên cục nào nói được điều này. Đây là chuyện của đại vận và bối cảnh thời đại (làm từ xa là hình thức mới), cần thẻ vận ở giai đoạn sau.
- Ba ca là quá ít để kết luận độ chính xác. Đây chỉ là kiểm tra để biết thẻ không sai hướng hiển nhiên.

## 4. Kiến trúc đề xuất cho R12 sau giai đoạn này

| Miền | Mức tự động | Lý do |
| --- | --- | --- |
| Tính cách, thế cực mạnh | máy khớp thẻ TT | khớp 16 trên 16 mẫu gốc, đúng ca Vũ Quang Trung ngoài mẫu |
| Tính cách, độ điều hòa chung và thế vừa | máy đưa đặc trưng, mô hình áp thẻ | thẻ TT-01, TT-02 chỉ khớp 2 trên 7 khi kiểm độc lập; cần F14, F15 |
| Nghề | máy đưa cách cục, bảng tố công, Thập Thần bị hợp; mô hình áp thẻ CC và NG, ghi tối thiểu hai kiểu môi trường | tự động hóa thua đoán bừa |
| Nghề cụ thể | tái luận khi có dữ kiện | lá số không đủ thông tin |

## 5. Việc tiếp theo

- Thêm F14 (hữu tình hay chiến giữa trụ kề), F15 (thanh trọc), F19 (Thập Thần bị hợp) vào nguyên mẫu; kiểm lại TT-01, TT-02 trên 8 ca độc lập.
- Viết thẻ cho lá số thế vừa từ Trích Thiên Tủy chương Cương Nhu, Thuận Nghịch, Hàn Thử, Táo Thấp.
- Viết thẻ vận cho nghề và tài chính (Tử Bình Chân Thuyên chương 32, 34, 36, 38, 40, 42, 44, 46: thủ vận của từng cách), để giải thích được các bước chuyển như của hai ca nữ.
- Sau đó mới sang các miền tình cảm, gia đình, sức khỏe.
