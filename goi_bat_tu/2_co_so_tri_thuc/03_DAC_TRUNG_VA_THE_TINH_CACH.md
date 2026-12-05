# 03. ĐẶC TRƯNG CẤU TRÚC, ĐỊNH DẠNG THẺ VÀ BỘ THẺ TÍNH CÁCH ĐẦU TIÊN

Bản nháp 1, ngày 24/11/2026.

## 1. Đặc trưng cấu trúc script cần tính

Những đặc trưng dưới đây là thứ mô hình đang phải tự ước lượng (và ước lượng sai). Script tính sẵn thì thẻ ở Tầng B mới so khớp được bằng máy.

| Mã | Đặc trưng | Cách tính (bản đầu, sẽ hiệu chỉnh bằng mệnh lệ) |
| --- | --- | --- |
| F01 | Nhật chủ | can, âm dương, hành |
| F02 | Lệnh tháng | hành và Thập Thần bản khí của chi tháng; trạng thái vượng, tướng, hưu, tù, tử của từng hành trong tháng sinh |
| F03 | Điểm lực ngũ hành | can thấu tính 1; tàng can tính theo bản khí 1, trung khí 0,5, dư khí 0,3; chi tháng nhân 2; nhân hệ số mùa của hành. Trả về điểm và tỷ lệ từng hành |
| F04 | Hành vượng nhất và mức | tỷ lệ cao nhất; "thái quá" khi từ 40% trở lên và đắc lệnh; "cực vượng" khi từ 55% trở lên hoặc thành phương, cục |
| F05 | Thân vượng hay nhược | tổng điểm phe ta (Tỷ Kiếp, Ấn) so với phe khác (Thực Thương, Tài, Quan Sát) |
| F06 | Đường tiết của hành vượng | hành do hành vượng sinh ra có mặt không, ở đâu, có gốc không; tiếp tục chuỗi sinh tới đâu (ví dụ Mộc sinh Hỏa sinh Thổ là chuỗi ba bậc) |
| F07 | Thấp thổ, táo thổ | Sửu, Thìn là thấp thổ; Mùi, Tuất là táo thổ; vị trí (trụ nào, có kề trụ ngày không), có bị xung không |
| F08 | Kích thần | hành khắc hành vượng và hành bị hành vượng khắc, có mặt với lực bao nhiêu, có kề khối vượng không |
| F09 | Biểu hiện tĩnh hay động | chữ nhận khí vượng (F06) ở trạng thái nào. Tĩnh: chỉ tàng trong chi, hoặc là thấp thổ, khố không bị xung, nằm ở trụ ngày hoặc giờ. Động: thấu trên can, hoặc chi bị xung, hoặc đứng ở trụ năm, tháng |
| F10 | Thập Thần thấu và có gốc | danh sách Thập Thần thấu can, có gốc ở chi nào, lực ước lượng |
| F11 | Thanh hay trọc của cách | ví dụ Thương Quan có gặp Quan không, Quan Sát có hỗn không, có Tài thông hoặc Ấn phối không |
| F12 | Hàn, nhiệt, táo, thấp | chỉ số theo mùa sinh và tỷ lệ Thủy, Hỏa, thấp thổ, táo thổ |
| F13 | Số hành tranh vai dụng | khi nhiều hành cùng có thể làm dụng mà không hành nào trội (Trích Thiên Tủy: "dụng thần nhiều thì tính tình không thường") |

## 2. Định dạng thẻ

Mỗi thẻ là một khối, máy đọc được, người đọc được:

```
mã: TT-03
miền: tính cách
mẫu:
  - F04 hành vượng = Hỏa, mức thái quá trở lên
  - F07 có thấp thổ (Sửu hoặc Thìn) ở trụ ngày hoặc trụ giờ, không bị xung
  - F08 kích thần Kim, Thủy yếu hoặc không kề khối Hỏa
chức năng: thấp thổ thu khí Hỏa quá mạnh; năng lượng được nén lại và dẫn vào việc
nhánh:
  - kết quả: TC.NL vào trong; TC.CX đều; TC.NN cứng mà không gắt; TC.XH không phô
    lời đời thường: có uy mà không lấn người, nghiêm mà không gay gắt, ít khoe dù năng lực lớn
    điều kiện: thấp thổ có lực, không bị xung
  - kết quả: TC.CX dễ bùng khi bị kích
    điều kiện: đại vận hoặc năm đưa Kim, Thủy xung vào khối Hỏa, hoặc xung thấp thổ
phản điều kiện: thấp thổ bị xung mạnh hoặc bị hợp mất thì chuyển sang TT-04
độ chắc: trung bình đến cao
nguồn: Trích Thiên Tủy, chương Tính Tình, câu "hỏa liệt mà tính táo, gặp kim thủy là kích động", Nhâm chú "chỉ có thể dụng thấp thổ để nhuận"; ca 405, 416 (bản dịch tr.174, 178)
```

Quy ước:

- **Mẫu** chỉ dùng đặc trưng F01 đến F13 và chữ, quan hệ có thật trong Phiếu lá số.
- **Kết quả** trỏ tới mã ở Tầng A. Lời đời thường là gợi ý viết, không phải câu bắt buộc.
- **Lời cổ được chuyển sang hành vi trung tính.** Không giữ nhãn đạo đức ("hung bạo vô lễ", "tiểu nhân", "lòng dạ đàn bà", "nịnh hót"). Ví dụ "hung bạo vô lễ" chuyển thành "dễ bùng nổ, va chạm khi bị chặn".
- **Mệnh lệ trong sách là nguồn minh họa,** không dùng tiểu sử của họ (đỗ đạt, mất chức, chết) làm dự báo cho người mới.

## 3. Bộ thẻ tính cách đầu tiên (từ Trích Thiên Tủy, chương Tính Tình)

Nguồn: bản dịch trong `evidence/SOURCE_REAUDIT.md` và `SOURCE_DIFFERENTIATION.md` (tr.173 đến 179). Những câu chính văn nằm sau tr.179 ghi rõ là chờ đối chiếu với bản gốc.

### TT-01. Ngũ hành điều hòa

- **Mẫu:** không hành nào thái quá (F04 dưới 40%), có đường sinh liên tục, không có xung chiến lớn ở trụ tháng và trụ ngày.
- **Kết quả:** TC.CX đều; TC.NN mềm vừa; ít cực đoan ở mọi trục.
- **Lời đời thường:** Bạn ứng xử có chừng mực, không quá tay theo hướng nào và ít khi làm người khác khó chịu, dù tính cách không quá nổi bật.
- **Nguồn:** "Ngũ khí không hung, tính tình trung hòa"; ca 402 (tr.173 đến 174).

### TT-02. Thiên lệch, hỗn loạn

- **Mẫu:** một hai hành thái quá, hành khác cạn; có xung kích trong khối vượng; thuần âm hoặc thuần dương.
- **Kết quả:** TC.CX dao động; dễ cực đoan ở trục bị lệch.
- **Lời đời thường:** Khi thuận ý bạn tỏ ra rất rộng rãi, nhưng lúc trái ý lại hay so đo từng chút một, khiến người ngoài khó đoán được tâm trạng thật của bạn.
- **Nguồn:** "Trọc loạn thiên khô, tính tình lại nghịch"; ca 403, 404 (tr.174). Ca 404: "tính thuận theo ngàn vàng không tiếc, tính nghịch một hạt cải cũng phải chia".

### TT-03. Hỏa quá mạnh được thấp thổ thu

- **Mẫu:** Hỏa thái quá; có thấp thổ (Sửu hoặc Thìn) ở trụ ngày hoặc trụ giờ, không bị xung; Kim, Thủy yếu hoặc không kề khối Hỏa. Thấp thổ bị xung mạnh hoặc bị hợp mất thì chuyển sang TT-04.
- **Kết quả:** TC.NL vào trong; TC.CX đều; TC.NN cứng mà không gắt; TC.XH không phô.
- **Lời đời thường:** Bạn giữ được sự điềm tĩnh và uy tín tự nhiên, nghiêm nhưng không gay gắt và ít khi khoe khoang năng lực. Chỉ khi gặp giai đoạn áp lực dồn dập từ bên ngoài, cơn nóng nảy nén lâu mới dễ bộc phát.
- **Nguồn:** "Hỏa liệt mà tính táo, gặp kim thủy là kích động"; Nhâm chú "chỉ có thể dụng thấp thổ để nhuận"; ca 405, 416 (tr.174, 178).

### TT-04. Hỏa quá mạnh, không thổ thu, gặp Kim Thủy kích

- **Mẫu:** Hỏa thái quá; không có Sửu, Thìn có lực; Kim hoặc Thủy có mặt kề khối Hỏa nhưng không đủ lực chế.
- **Kết quả:** TC.CX dễ bùng; TC.EP đối đầu; TC.SS công khai tranh; TC.AT mạo hiểm.
- **Lời đời thường:** Khi bị ngăn trở hoặc thách thức, bạn thường phản ứng gay gắt và khó ngồi yên. Năng lượng dư thừa của bạn cần được giải tỏa qua vận động mạnh hoặc những công việc đòi hỏi nhiều công sức.
- **Điều kiện tách:** năm, đại vận đưa thêm Kim Thủy vào thì rõ hơn; năm, đại vận đưa thấp thổ vào thì dịu.
- **Nguồn:** ca 404, 406 (tr.174).

### TT-05. Thủy quá mạnh được Kim thuận, Mộc tiết

- **Mẫu:** Thủy cực vượng (thành thế); Kim thuận theo; có Mộc có gốc để tiết.
- **Kết quả:** TC.PV rộng; TC.NQ nhanh; TC.NN cứng bên trong mềm bên ngoài; học nhanh.
- **Lời đời thường:** Bạn suy nghĩ nhanh nhạy và xoay xở được nhiều việc cùng lúc. Bề ngoài bạn tỏ ra mềm mỏng, dễ chịu, nhưng một khi đã quyết định hướng đi nào thì bạn rất kiên định và ít khi lùi bước.
- **Nguồn:** "Thủy bôn mà tính nhu, toàn nhờ thần Kim Mộc"; Nhâm chú "dễ tiến khó thoái, tuy là trí xảo đa năng"; ca 407, 408 (tr.175).

### TT-06. Thủy quá mạnh bị Hỏa Thổ kích

- **Mẫu:** Thủy cực vượng; Thổ hoặc Hỏa có mặt nhưng không đủ chế, nhất là ở trụ giờ hoặc trụ năm.
- **Kết quả:** TC.CX dễ bùng; TC.KK phá khung; TC.EP đối đầu.
- **Lời đời thường:** Khi bị cản trở, bạn hay phản ứng cứng rắn và vội vàng, nên dễ nói hoặc làm quá mức cần thiết. Lúc bình tĩnh lại, chính bạn thường tự nhận ra mình đã đi hơi xa.
- **Nguồn:** ca 409, 415 (tr.175, 177).

### TT-07. Mộc tiết khí quá mức sang Hỏa, có cứu

- **Mẫu:** Mộc làm nhật chủ hoặc khối chính, sinh mùa hạ hoặc Hỏa rất vượng; có Thủy có gốc hoặc Thìn thổ thu Hỏa.
- **Kết quả:** TC.NN mềm, có chừng mực; TC.CX đều.
- **Lời đời thường:** Bạn cư xử lịch thiệp, biết nhường nhịn và giữ phép tắc với người xung quanh mà vẫn giữ vững lập trường của mình.
- **Nguồn:** "Mộc chạy phương Nam mà sợ hãi yếu đuối"; ca 410 (tr.175 đến 176).

### TT-08. Mộc tiết khí quá mức sang Hỏa, không cứu

- **Mẫu:** như TT-07 nhưng không có Thủy có gốc, không có Thìn; Kim bị Hỏa khắc hết.
- **Kết quả:** TC.NQ chậm, do dự; TC.CC tính toán lợi trước mắt; TC.CX dễ đổi ý.
- **Lời đời thường:** Bạn thường cân nhắc khá lâu trước khi quyết định, dễ đổi ý giữa chừng và hay để tâm tới những được mất nhỏ trước mắt.
- **Nguồn:** ca 411 (tr.176): "việc làm hồ nghi, thiếu quyết đoán".

### TT-09. Kim vượng gặp Thủy lưu thông

- **Mẫu:** Kim vượng (mùa thu hoặc có Thân, Dậu); có Thủy tiết, nhất là tọa chi ngày hoặc thấu can.
- **Kết quả:** TC.NQ dứt khoát; TC.KK tự đặt khung; TC.TN phân rõ; gánh việc lớn có phương pháp.
- **Lời đời thường:** Bạn ăn nói thẳng thắn nhưng biết giữ chừng mực, dám quyết những việc khó và làm mọi thứ theo trình tự rõ ràng, bên trong giữ nguyên tắc vững mà bên ngoài vẫn chu đáo.
- **Nguồn:** "Kim thấy thủy để lưu thông"; ca 412 (tr.176).

### TT-10. Kim suy, Thủy tràn

- **Mẫu:** nhật chủ Kim suy; Thủy thành cục hoặc thấu nhiều.
- **Kết quả:** TC.KK linh hoạt quá mức; TC.CC tính toán; lời và việc không luôn khớp.
- **Lời đời thường:** Bạn ứng biến rất nhanh trước hoàn cảnh mới, nhưng lại dễ bị cuốn theo môi trường xung quanh nên cần đặt cho mình nguyên tắc riêng để giữ hướng đi.
- **Nguồn:** ca 413 (tr.176 đến 177). Bỏ các nhãn đạo đức trong nguồn.

### TT-11. Thuận sinh liền mạch

- **Mẫu:** hành vượng có chuỗi tiết thuận ít nhất hai bậc (ví dụ Mộc sang Hỏa sang Thổ), không bị kích.
- **Kết quả:** TC.CX đều; TC.NN thẳng; học nhanh.
- **Lời đời thường:** Bạn có tính cách cởi mở, nói năng thẳng thắn và tiếp thu mọi việc khá nhanh nhạy.
- **Điều kiện tách:** gặp kích thần trong cục hoặc trong vận thì người vượng thành nóng nảy, người suy thành nhút nhát. Đại vận, năm kích cũng làm tính đổi tạm thời.
- **Nguồn:** "Cơ thuận sinh, gặp kích thần mà kháng"; Nhâm chú "vượng thì hùng dũng nóng tính, suy thì nhu nhược hèn nhát... gặp tuế vận kích thần cũng có thể biến thành mạnh mẽ"; ca 418, 419 (tr.178).

### TT-12. Cực vượng hoặc cực suy gặp nhàn thần

- **Mẫu:** nhật chủ tòng thế (cực vượng hoặc cực suy); có chữ nghịch thế ở trụ giờ hoặc đến bằng vận.
- **Kết quả:** giai đoạn căng thẳng, khó tự cân bằng khi hoàn cảnh biến động.
- **Lời đời thường:** Vào những giai đoạn hoàn cảnh biến động mạnh, bạn dễ rơi vào trạng thái căng thẳng và khó tự cân bằng cảm xúc, cần chủ động giảm tải công việc.
- **Ranh giới:** không chẩn đoán tâm lý; chỉ nói giai đoạn dễ căng và cách giảm tải.
- **Nguồn:** "Thứ tự nghịch sinh, thấy nhàn thần mà cuồng"; ca 420 đến 422 (tr.178 đến 179).

### Các câu chính văn sau tr.179, chờ đối chiếu với bản gốc

- **TT-13. Dương Nhận:** "Dương nhận cục, chiến thì sính uy, nhược thì sợ việc." Dương Nhận có lực và gặp Sát chế thì hiển uy, gánh việc nặng; Dương Nhận yếu thì ngại va chạm.
- **TT-14. Thương Quan thanh hay trọc:** "Thương quan cách, thanh thì khiêm hòa, trọc thì cương mãnh." Thanh: Thương Quan có Tài để thông hoặc có Ấn phối, không gặp Quan. Trọc: Thương Quan gặp Quan, hỗn loạn. Thanh cho người tài mà nhã nhặn; trọc cho người sắc sảo, dễ va với khuôn phép.
- **TT-15. Dụng thần nhiều:** "Dụng thần đa giả, tình tính bất thường." Nhiều hành cùng tranh vai mà không hành nào trội (F13) thì người hay đổi hướng, khó theo một việc lâu.
- Hai câu về "dương minh gặp Kim" và "âm trọc tàng Hỏa" cần đọc bản gốc và lời Nhâm chú trước khi viết thẻ, vì cách hiểu khác nhau giữa các bản.

## 4. Thứ tự áp thẻ tính cách (Tầng C, bản đầu)

1. Xét TT-01 hoặc TT-02 (độ điều hòa chung) để biết các trục lệch mạnh hay nhẹ.
2. Xét hành vượng nhất và đường tiết (TT-03 đến TT-11). Thẻ ở bước này quyết định trục TC.NL, TC.CX, TC.NN. Đây là bước mà Gemini đã bỏ qua ở ca Vũ Quang Trung.
3. Xét cách cục và Thập Thần nổi (TT-13, TT-14 và các thẻ Thập Thần sẽ viết tiếp từ Tử Bình Chân Thuyên) để gọi tên hành vi cụ thể.
4. Khi thẻ bước 3 ngược với thẻ bước 2, thẻ bước 2 thắng ở trục năng lượng và cảm xúc; thẻ bước 3 chỉ thêm điều kiện (với ai, việc gì).
5. Đại vận, năm: dùng nhánh "điều kiện tách" của từng thẻ để nói phần đổi theo vận.

## 5. Thử nguyên mẫu trên mệnh lệ của chương Tính Tình

Nguyên mẫu `nguyen_mau/dac_trung.py` tính F03 đến F08 (bản giản lược) và khớp thẻ TT-01 đến TT-11 bằng máy, chỉ từ bốn trụ. `nguyen_mau/test_ttt24.py` chạy trên 16 mệnh lệ có lời nhận xét tính cách của Nhâm Thiết Tiều (ca 402 đến 419, trừ 403 và 417).

- Lần chạy đầu khớp 12 trên 16. Bốn ca sai chỉ ra hai chỗ phải mã hóa đúng khái niệm của sách: "thế" của một hành gồm cả hành sinh ra nó (Thủy ở phương Tây có Kim làm nguồn; Hỏa có Mộc khô trợ), và "kích thần" xét theo vị trí (thấu can hoặc chi kề), không chỉ theo tỷ lệ.
- Sau khi mã hóa hai khái niệm đó, khớp 16 trên 16.

**Lưu ý trung thực:** ngưỡng đã được chỉnh trên chính 16 ca này, nên 16 trên 16 chưa chứng minh thẻ đúng cho lá số mới. Cần một bộ ca độc lập (mệnh lệ ở các chương khác của Trích Thiên Tủy, sách Manh phái, Thiên Lý Mệnh Cảo) để kiểm.

Một tín hiệu ngoài mẫu: chạy trên ca Vũ Quang Trung (không dùng để chỉnh ngưỡng), máy khớp TT-03 (Hỏa quá mạnh được thấp thổ Sửu ở trụ ngày thu), đúng hướng bản R10.3 mà đương số xác nhận. Đây mới là một điểm dữ liệu. Ca Tiền Giang và Ninh Thuận chưa khớp thẻ nào, vì bộ thẻ hiện mới phủ các thế cực mạnh của một hành; cần thêm thẻ cho lá số có thế vừa.

## 6. Việc tiếp theo

- Đọc bản Hán văn chương Tính Tình để chốt TT-13 đến TT-15 và hai câu còn lại.
- Viết thẻ Thập Thần cho tính cách và nghề từ Tử Bình Chân Thuyên (cần đọc bản gốc trong kho sách).
- Viết thẻ nghề theo các cách kinh điển: Thực Thần sinh Tài, Thương Quan bội Ấn, Thương Quan kiến Quan, Sát Ấn tương sinh, Quan Ấn song toàn, Kiêu thần đoạt Thực, Tỷ Kiếp đoạt Tài, Tài đa thân nhược; mỗi cách trỏ tới các kiểu môi trường ở Tầng A4 kèm điều kiện.
- Dựng F03 đến F09 trong script và kiểm bằng khoảng 20 mệnh lệ của chương Tính Tình: thẻ do máy khớp phải trùng với lời Nhâm Thiết Tiều trong từng ca.
