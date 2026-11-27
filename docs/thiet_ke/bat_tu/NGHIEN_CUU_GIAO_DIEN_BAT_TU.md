# Nghiên cứu giao diện Bát tự cho website (Claude, 27/11/2026)

Nguyên mẫu đi kèm: `docs/thiet_ke/bat_tu/bat_tu_pa4_mau.html`. Mở thẳng bằng trình duyệt, ba theme Ấm, Sáng, Tối.
- Dữ liệu tứ trụ, quan hệ, đại vận, lưu niên, lưu nguyệt và lực ngũ hành lấy thật từ `bazi_calc.py` và `phieu_may.py`, chạy cho một **lá số giả**: 12/08/1994 07:20, nữ.
- Chữ luận là chữ mẫu, chỉ để minh họa bố cục.

Tài liệu này để bàn với người dùng, **chưa giao cho Claude Code**.

## 1. Kết luận

**Tử Vi lấy lá số làm trung tâm, Bát tự lấy bài luận làm trung tâm.** Bàn tứ trụ đóng vai bảng chú thích của bài.

Hai môn vẫn chung một khung PA4: thanh đầu và tầng thời gian, khay bên trái, khung phân tích bên phải, ⤢ để mở rộng, điện thoại ba tab. Khác nhau ở bên trong:
- khay Bát tự nhỏ và gọn hơn: bốn trụ, các đường hợp xung, lực ngũ hành, thước vận ba tầng;
- khung phải là trang sách: văn xuôi, chương, và một lớp "căn cứ" bật tắt được.

## 2. Vì sao Bát tự phải khác Tử Vi

Kiểu luận của skill R12 quyết định giao diện:

- **Bài cho người xem là văn xuôi đời thường, dài 8.000–11.000 từ.** Gồm 10 chương, không gạch đầu dòng, thuật ngữ chỉ ở bảng dữ kiện và tên can chi ở chương 10 (`engine/06`). Bài mẫu `ca1` dài 9.617 từ.
  - Bố cục kiểu Ouranic (tiêu đề lớn, lục giác điểm, ba thẻ) chỉ hợp với phần mở đầu.
  - Phần thân phải là trang đọc dài.
- **Lý pháp chạy ở hậu trường và chỉ mở khi người xem hỏi căn cứ** (`engine/06` mục 5: hai chế độ trình bày). Giao diện nên có đúng hai chế độ: "Đọc bài" và "Xem căn cứ".
- **Phiếu luận là một mạng lập luận có cấu trúc.** Đây là thứ không trang nào khác có, và nên thành xương sống của giao diện:
  - `NC`: nhật chủ, thân, dòng khí;
  - `NEN`: cách, dụng, hỉ, kỵ;
  - 3–6 cơ chế `C`: mỗi cơ chế có lời kỹ thuật, lời đời thường và chương chủ;
  - 5–7 nét chân dung `P`: mỗi nét có vế "không phải";
  - các kết luận `K` theo chương: mức Riêng hoặc Nhóm, căn cứ, cảnh, điều kiện, mốc, độ chắc;
  - `D3` (công việc), `T5` (khoảng năm tình cảm), `H7` (sức khỏe);
  - dòng "Không đủ căn cứ";
  - thời vận theo năm, kèm cửa sổ tháng tính theo tiết.
- **Không chấm điểm.** Bảng cách và phù ức của máy "chưa hơn đoán bừa khi dùng một mình" (`phieu_may`). Vì vậy giao diện Bát tự **không** dùng lục giác điểm các mặt đời sống như PA4 Tử Vi, và không tô màu đại vận theo điểm máy.

## 3. Khảo sát

Đã xem trực tiếp bốn trang và đọc mô tả một loạt app:
- mingai.fun/bazi (Thái Bốc);
- masterseanchan.com/vi (máy tính Bát tự tiếng Việt);
- dao.qbb.me/bazi;
- ouranic.cn: không có Bát tự, chỉ có Tử Vi, Tiểu Lục Nhâm và học liệu;
- mô tả app trên App Store: Vấn Chân, Thiên Thời Tử Bình, BaZi Hero, Bazi Compass, Zhan Bazi.

Có bốn lối trình bày:

| Lối | Ví dụ | Cách làm | Học gì | Tránh gì |
|---|---|---|---|---|
| Bảng chuyên môn kiểu Trung Quốc | Thái Bốc, Vấn Chân, Luận Tử Bình | Mỗi trụ một cột. Hàng: thập thần, can, chi, tàng can (kèm thập thần), trường sinh, tự tọa, không vong, nạp âm, thần sát; tô màu ngũ hành. Dưới là ba dải chọn nối nhau: đại vận → 10 lưu niên → 12 lưu nguyệt. | Bảng cột chuẩn, màu ngũ hành, ba dải vận nối nhau | Mười hàng thuật ngữ cho người không học Bát tự; phần luận giao hết cho nút "hỏi AI" |
| Thẻ tóm tắt trước, bảng sau | Master Sean Chan (vi) | Thẻ nhật chủ có câu ví von, thanh cường nhược 5 nấc, chip Dụng/Hỷ/Kỵ và cách cục, rồi mới tới bốn trụ; tab Lá số gốc / Vận trình / Thần sát / Tương tác; biểu đồ ngũ hành và thập thần | Mở bằng "bạn là ai" trước "lá số là gì" | Chip dụng thần do máy tự chọn, nói như kết luận |
| Hai lối vào | dao.qbb.me | Tách "Giải đọc" và "Lá số chuyên môn" thành hai tab | Đúng tinh thần hai chế độ của R12 | Tách hẳn hai nơi, người đọc không thấy câu nào dựa trên chữ nào |
| Bài luận nhiều mục và chu kỳ | Bazi Compass, BaZiLab (app phương Tây) | Bài 8 mục cá nhân hóa, phần năm/tháng riêng, dòng thời gian các vận | Trang đọc dài, có dòng thời gian | Viết chung chung để bán gói |

**Khoảng trống mà mình lấp được:** chưa trang nào nối được câu luận với chữ trên lá số. Phiếu luận của R12 đã có sẵn mối nối đó ở trường "căn cứ" của từng kết luận.

## 4. Đề xuất: ánh xạ phần luận vào giao diện

Khung chung PA4, từ trên xuống: thanh đầu (‹ Quay lại · tên và ngày sinh · công tắc môn Tử Vi/Bát tự · tầng thời gian Bản mệnh/Đại vận/Lưu niên/Lưu nguyệt · giao diện), rồi khay trái và khung phải.

### Khay trái (lá số)

| Thành phần | Nguồn dữ liệu | Cách hiện |
|---|---|---|
| Bàn tứ trụ | `phieu.json` → `tu_tru` | Bốn thẻ cột Năm, Tháng, Ngày, Giờ (trái sang phải, đúng thứ tự skill viết). Thập thần trên cùng; can và chi chữ to tô màu ngũ hành (Fraunces ở theme Ấm), kèm chữ Hán nhỏ và tên hành; tàng can kèm thập thần; trường sinh; chip Không vong, Dịch Mã. Trụ Ngày là thẻ viền đồng, nhãn "Nhật chủ". Công tắc "Hiện tàng can và trường sinh". |
| Đường hợp, xung | `quan_he_nguyen_cuc` | Cung nối giữa các cột: quan hệ thiên can vẽ phía trên, địa chi phía dưới. Hợp là nét liền màu đồng, xung là nét đứt màu đỏ. Nhãn bấm được. Đây là bản Bát tự của đường tam phương bên Tử Vi. Chỉ vẽ quan hệ có trong Phiếu lá số. |
| Lực ngũ hành | `phieu_may` → lực ngũ hành | Một thanh xếp chồng có %, ghi rõ "máy đo". |
| Nhật chủ và nền | `NC`, `NEN` của phiếu luận | Thanh vượng/nhược 5 nấc và các chip Cách, Dụng, Hỉ, Kỵ. Ghi rõ "do bài luận chốt, không phải máy tự chọn". |
| Thước vận | `dai_van`, `luu_nien`, `luu_nguyet` | Ba dải nối nhau như Thái Bốc. Đại vận: 10 thẻ, chấm đỏ ở vận đang đi. Lưu niên: các năm của vận đang chọn, có một vạch ghi khoảng năm `T5`. Lưu nguyệt: 12 ô tháng theo tiết, ô có chấm là cửa sổ tháng bài luận nhắc tới. |

### Khung phải (luận giải)

| Thành phần | Nguồn | Cách hiện |
|---|---|---|
| Hai chế độ | `engine/06` mục 5 | Nút "Đọc bài / Xem căn cứ", đặt cạnh "Phân tích lá số / Hỏi AI". |
| Tab chương | 10 chương của bài | Tổng quan · Tính cách · Gia đình · Sự nghiệp · Tài chính · Tình cảm · Con cái, hậu vận · Sức khỏe · Nơi ở · Nguyên tắc · Vận trình |
| Tổng quan | Tóm tắt, `P`, `C`, Dữ kiện đã khóa | Chip (nhật chủ, cách, vận đang đi); câu định giọng làm tiêu đề lớn; đoạn tóm tắt; **thẻ "Nét riêng"**, mỗi thẻ có vế "Không phải:" lấy từ `P`; **"Những sợi chỉ chạy qua cả bài"** lấy từ `C`, mỗi sợi một câu đời thường và lối tới chương chủ (ở chế độ căn cứ thì hiện thêm dòng lý pháp); cuối cùng là bảng dữ kiện đã khóa. |
| Thân chương | đoạn văn của bài, gắn với `K` | Văn xuôi 17 px, dòng thưa. Ở chế độ căn cứ, mỗi đoạn có viền trái và một ô ghi chú: mã K, mức Riêng/Nhóm, nhãn độ chắc (đã kiểm ngoài mẫu / theo sách / xu hướng), các chip căn cứ. Bấm chip thì chữ đó sáng lên trên bàn tứ trụ. |
| Công việc | `D3` | Hai thẻ "Hợp, có điều kiện" và "Khó" trong chương Sự nghiệp. |
| Tình cảm | `T5` | Một thẻ khoảng năm tình cảm, kèm ô "Kể một mốc thật" (năm gặp, chia tay, sống chung) để lần sau luận lại. Đây là lời mời ở cuối chương 5 của R12, nay thành một ô nhập. |
| Không đủ căn cứ | dòng cùng tên | Một dòng chữ nhạt cuối chương: "Lá số không trả lời được: …". Giữ đúng tinh thần không bịa. |
| Vận trình | chương 10, `DV`, `N<năm>` | Bảng đại vận (vận đang đi tô nền nhạt). Mỗi năm một thẻ: đoạn chủ đề, rồi danh sách cửa sổ tháng (ngày theo tiết bằng chữ đơn cách, miền đời sống, biểu hiện), rồi một dòng "Nên làm". |
| ⤢ Mở rộng | | Ẩn khay; phần luận thành trang sách rộng khoảng 680 px, ô căn cứ chuyển ra lề phải như ghi chú bên lề sách. Đây là chế độ đọc trọn bài. |

## 5. Tương tác

- **Chiều chính, giống Tử Vi: lá số → bài.**
  - Bấm một chữ: đầu khung phải hiện thẻ "Chữ Nhâm ở trụ Tháng · Thủy · Thực Thần", kèm các sợi chỉ có chữ đó và lối đọc tiếp.
  - Bấm một đường nối: hiện sợi chỉ dùng quan hệ đó.
  - Bấm một đại vận hoặc lưu niên: chuyển sang chương Vận trình, đúng năm đó.
- **Chiều phụ, chỉ ở chế độ "Xem căn cứ": bài → lá số.** Rê chuột hoặc chạm vào một đoạn, một chip căn cứ, một sợi chỉ thì các chữ làm căn cứ sáng lên, phần còn lại mờ đi.
  - PA4 Tử Vi đã chốt "chỉ một chiều". Chiều phụ này là đề xuất mới, cần người dùng quyết (mục 9).
  - Lý do đề xuất: với Bát tự, "căn cứ nằm ở đâu trên lá số" chính là câu hỏi của chế độ căn cứ.

## 6. Ba trạng thái nội dung

1. **Chỉ có lá số** (người lạ, hoặc bạn bè chưa chạy bài): khay đủ như trên. Khung phải hiện phần máy đếm được, ghi rõ "máy đo":
   - lực ngũ hành;
   - các quan hệ;
   - bảng đại vận chỉ ghi can chi, không ghi tốt hay xấu;
   - các năm chạm sao hoặc cung phối ngẫu;
   - kèm Hỏi AI.
   Không hiện chip dụng, hỉ, kỵ, vì nền chưa được chốt.
2. **Có bài R12 chạy sẵn** (bạn bè): như nguyên mẫu.
3. **Bài máy tự sinh (R13, sau này):** cùng giao diện, vì cùng mô hình dữ liệu (cơ chế → kết luận K → đoạn văn). Đúng hướng "lá số → đặc trưng → thẻ bật → văn bản" ở mục 5c bàn giao.

## 7. Yêu cầu dữ liệu (việc cho dự án "Bát Tự" và cho phần mã)

- **Gắn đoạn văn với mã K.** Hiện `bai_luan.md` không ghi đoạn nào viết từ kết luận nào.
  - Đề xuất: ở bản skill sau, mỗi đoạn trong bài có một chú thích ẩn `<!-- K3.1 -->` (hoặc nhiều mã); `kiem_bai.py` bỏ qua chú thích này và kiểm mã có thật trong phiếu luận.
  - Không có mối nối này thì chế độ "Xem căn cứ" chỉ làm được ở mức chương, không tới từng đoạn.
  - Việc này sửa ở `BAT_TU_WORKSPACE`, không sửa bản chép ở đây.
- **Đổi phiếu luận sang JSON.** Một script nhỏ đọc `phieu_luan.md` (định dạng dòng `MÃ | trường: …` đã cố định, `kiem_phieu.py` đang đọc được) và xuất JSON cho trang web.
- **Căn cứ trỏ tới chữ trên lá số.**
  - Hiện trường "căn cứ" viết bằng lời, ví dụ "Kỷ Thực Thần tọa chi ngày Sửu; Sửu hại Ngọ".
  - Bộ đổi JSON tra tên can, chi và quan hệ trong `phieu.json` để gắn tới ô (`ngay-chi`, `gio-chi`…).
  - Trường hợp không tra được thì chip vẫn hiện nhưng không sáng chữ nào.
- Lá số và phiếu máy tính bằng hàm Python miễn phí trên Vercel, đúng như bàn giao mục 5. Bài R12 và phiếu luận đưa lên dạng tệp trong kho riêng tư.

## 8. Điện thoại

- Ba tab Lá số / Luận giải / Hỏi AI, mặc định mở Luận giải, giống Tử Vi.
- **Bàn tứ trụ vừa khít bề ngang 390 px**, không cần thu phóng như lá số 12 cung. Trên điện thoại, tàng can xếp hai dòng: can, rồi thập thần nhỏ bên dưới.
- Thước vận trượt ngang; lưu nguyệt thành lưới 4 cột.
- Bấm chữ trên tab Lá số thì tự chuyển sang tab Luận giải với thẻ của chữ đó. Bấm chip căn cứ ở tab Luận giải thì chuyển về tab Lá số với chữ đã sáng.

## 9. Cần người dùng quyết

1. **Chiều phụ "bài → lá số" ở chế độ căn cứ:** có làm không, hay giữ một chiều như Tử Vi?
2. **Chữ Hán trên bàn tứ trụ:** giữ chữ nhỏ (như nguyên mẫu) hay bỏ?
3. **Lực ngũ hành % và thanh vượng/nhược của máy:** hiện ở khay (như nguyên mẫu) hay chỉ hiện ở chế độ căn cứ?
4. **Trang của người chưa có bài luận:** hiện phần máy đếm được như mục 6, hay chỉ hiện lá số và mời Hỏi AI?

## 10. Bước tiếp

Chưa giao Claude Code. Khi PA4 đã duyệt và các câu ở mục 9 đã có lời đáp, phần này gộp vào Việc 2: trang Bát tự trong PA1 mới cho website nhiều môn, thay cho "trang Bát tự dạng khung" đang ghi trong `GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md`.
