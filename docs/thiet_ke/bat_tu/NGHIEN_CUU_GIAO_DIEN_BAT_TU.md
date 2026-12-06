# Nghiên cứu giao diện Bát tự cho website (Claude, 27/11/2026)

> **Cập nhật 07/12/2026:** Toàn bộ kết luận thảo luận cải tổ giao diện Bát Tự + bộ ảnh và nguyên mẫu HTML xem trước mới nhất đã được lưu tại [GHI_CHU_CAI_TO_GIAO_DIEN_BAT_TU_2026-12-07.md](GHI_CHU_CAI_TO_GIAO_DIEN_BAT_TU_2026-12-07.md).

> **21:30, 27/11:** Đặc tả để làm nay nằm ở `docs/thiet_ke/YEU_CAU_VIEC2.md`; tài liệu này chỉ còn giữ lý do. Có hai điểm đã đổi so với bên dưới:
> - Đường nối đổi sang **kiểu dây ngoặc**, có chân thẳng đứng tới từng chữ (`anh/duong_noi_ngoac.png`).
> - **Bát tự giàu màu hơn Tử Vi**: ngũ hành là bảng màu chính, có thêm vòng ngũ hành (mục 7 và 8 của YEU_CAU_VIEC2).

> **Cập nhật tối 27/11, sau góp ý của người dùng:**
> - Chữ Hán lồng vào ô theo kiểu tuvicac, cỡ vừa.
> - Lực ngũ hành và thanh vượng/nhược hiện luôn ở khay.
> - Thêm mục 5b: cân giữa R10.3 và R12.2.
> - Mục 6 viết lại: không có trạng thái "chưa có bài", chỉ có "đang luận".
> - Mục 9 đã chốt ba câu.
>
> **Cập nhật 21:15:**
> - Tab căn cứ hai chiều.
> - Khay co giãn theo màn: `clamp(440px, 38vw, 760px)`.
> - Đường cong hợp, xung thay bằng làn ngang.
> - Mục 6 thêm phương án chạy Gemini API chia bước, và hướng bộ luận local.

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
| Bàn tứ trụ | `phieu.json` → `tu_tru` | Bốn thẻ cột Năm, Tháng, Ngày, Giờ (trái sang phải, đúng thứ tự skill viết). Dòng nghĩa cung vị dưới tên trụ (gốc rễ, tổ tiên · cha mẹ, anh em · bản thân, vợ chồng · kết quả, con cái), rồi thập thần. Mỗi can, chi là một ô vuông tô nhạt màu ngũ hành, chữ Hán ở giữa (kiểu tuvicac, khoảng 52 px); dưới ô là tên Việt và âm dương, ngũ hành. Tiếp theo là tàng can kèm thập thần; trường sinh; chip Không vong, Dịch Mã. Trụ Ngày là thẻ viền đồng, nhãn "Nhật chủ". Công tắc "Hiện tàng can và trường sinh". |
| Đường hợp, xung | `quan_he_nguyen_cuc` | **Mỗi quan hệ một làn ngang song song**, không vẽ đường cong: quan hệ thiên can nằm trên các thẻ, địa chi nằm dưới. Mỗi làn có chấm tròn đặt đúng dưới các cột tham gia. Nhãn nằm trong khoảng giữa hai chấm đầu, nên không đè chấm và không có đường nào cắt nhau. Hợp là nét liền màu đồng, xung là nét đứt màu đỏ. Cùng một quan hệ lặp ở nhiều cặp thì gộp thành một làn nhiều chấm ("Giáp xung hai Canh"). Bình thường hiện nhạt, rê chuột hoặc chọn thì đậm lên. Chỉ vẽ quan hệ có trong Phiếu lá số. |
| Cỡ khay | | Bề ngang `clamp(440px, 38vw, 760px)`, phần còn lại cho luận. Khay hẹp thì tàng can tự xếp hai dòng (container query). |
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
- **Chiều thứ hai, chỉ ở tab "Xem căn cứ": bài → lá số** (người dùng đã chốt 27/11). Rê chuột hoặc chạm vào một đoạn, một chip căn cứ, một sợi chỉ thì các chữ làm căn cứ sáng lên, phần còn lại mờ đi.
- Khung luận đủ rộng (từ khoảng 1.040 px) thì ô căn cứ tự ra lề phải, không cần bấm ⤢. Dòng văn giữ tối đa khoảng 760 px; thẻ và bảng dùng hết bề ngang.

## 5b. Cân giữa R10.3 và R12.2

**Hai bản viết khác nhau thế nào.** So trên cùng một lá số (ca nữ Tiền Giang, 01/03/1996, đúng lá số trong ảnh tuvicac):
- **R10.3** đưa căn cứ mệnh lý ra ngoài.
  - Có chương 1 "Lập lá số, kiểm chứng lịch pháp" và chương 2 "Định cục và biện công": Nền Tử Bình và Điều Hậu, nút thắt thiên can, trục làm công địa chi theo Manh phái.
  - Mỗi nhận định kèm lý trong ngoặc, ví dụ "(Bính đoạt Canh)", "Canh Tài tọa trên Dần Ấn".
  - Bảng lưu niên có hai cột: "tương tác can chi" và "trọng tâm đời sống".
- **R12.2** cất hết những thứ đó vào phiếu luận, bài chỉ còn lời đời thường.

**Trên web không phải chọn một trong hai.** Hai tab "Đọc bài" và "Xem căn cứ" làm được cả hai:
- **Đọc bài:** đúng văn R12.2, không chen chữ lý pháp nào.
- **Xem căn cứ:** giữ nguyên văn R12.2, thêm lớp R10.3 **bên cạnh**, không chen vào câu văn:
  1. **Lời lý giải ở từng đoạn.** Một, hai câu bằng ngôn ngữ mệnh lý kiểu R10.3, kèm chip chữ căn cứ và nhãn độ chắc. Ở chế độ ⤢, lời này nằm ở lề phải như ghi chú bên lề sách.
  2. **Mục "Bộ máy lá số" trong Tổng quan.** Chính là chương 2 của R10.3, gồm ba khối: Nền, Nút thắt thiên can, Trục địa chi. Mỗi khối có chip để làm sáng chữ trên lá số.
  3. **Dòng tương tác can chi** ở từng năm và từng cửa sổ tháng (cột trái của bảng lưu niên R10.3). Dữ liệu này máy đã tính sẵn trong `phieu.json`.
  4. **Bảng dữ kiện đã khóa** (chương 1 của R10.3) giữ ở cuối Tổng quan.
- Bàn tứ trụ, lực ngũ hành và thanh vượng/nhược hiện ở cả hai tab, theo ý người dùng.

**Dữ liệu cần thêm:** mỗi kết luận `K` có thêm trường `ly:`, viết một hai câu theo lối R10.3; phiếu luận có thêm khối `MAY` gồm ba ý Nền, Nút thắt, Trục.
- Phiếu luận R12.2 đã có lời kỹ thuật của từng cơ chế `C`, nên phần thêm không lớn.
- Việc này làm ở dự án "Bát Tự" (một bản skill cho web), không sửa bản chép ở đây.

## 6. Luồng nhập và thời gian luận

Không có trạng thái "chưa có bài": ai cũng vào qua ô nhập thông tin. Điểm cần tính là **bài R12 chạy mất 13–14 phút**, nên bài chỉ chưa có trong mấy phút đang viết. Lá số thì có ngay.

- **Một hồ sơ cho cả hai môn.**
  - Ô nhập chung: tên, ngày giờ sinh, nơi sinh, giới. Đã nhập bên Tử Vi thì sang Bát tự chọn "lấy hồ sơ có sẵn".
  - Công tắc Tử Vi / Bát tự trên thanh đầu đổi môn trên cùng hồ sơ.
- **Sau khi bấm Lập lá số:**
  - Bàn tứ trụ, lực ngũ hành, thước vận hiện ngay (hàm Python tính trong vài giây).
  - Khung phải hiện trạng thái "đang luận", điền dần từng chương khi chương đó qua cổng `kiem_bai.py`.
  - Người xem đóng trang được, quay lại bằng đường dẫn riêng.
  - Bài đã viết thì lưu lại, lần sau mở ra ngay.
- **Chạy ở đâu, miễn phí:**
  - Hàm của Vercel bản miễn phí chỉ chạy tối đa 5 phút mỗi lần gọi, không đủ cho 13–14 phút.
  - Đề xuất: chạy skill bằng **GitHub Actions** của chính kho riêng tư. Ô nhập gửi yêu cầu, Actions chạy R12 với khóa Gemini miễn phí, ghi bài vào kho riêng tư, trang đọc bài từ đó.
  - Gói GitHub Free có 2.000 phút Actions mỗi tháng cho kho riêng tư, tức khoảng 130 bài mỗi tháng nếu mỗi bài 15 phút. Đủ cho dùng cá nhân.
  - Rủi ro cần thử: hạn mức Gemini miễn phí cho một lần chạy đầy đủ, và tỷ lệ bài phải viết lại vì không qua cổng kiểm.
- **Chạy thẳng Gemini API, chia bước** (người dùng hỏi 27/11). Không nhất thiết phải dùng GitHub Actions.
  - 13–14 phút là thời gian Antigravity chạy cả skill như một agent: đọc tài liệu, tự kiểm, sửa lại. Một đường ống gọi API trực tiếp có thể nhanh hơn nhiều, vì các bước tính đã là script:
    1. lá số và phiếu máy: vài giây;
    2. phiếu luận: một lần gọi, khoảng 16 nghìn token đầu ra (bản mẫu 65 KB);
    3. `kiem_phieu`;
    4. 10 chương gọi **song song**, mỗi chương khoảng 1,5 nghìn token;
    5. `kiem_bai`, chương nào trượt thì viết lại chương đó.
  - Ước chừng 3–6 phút, **cần đo thật**.
  - Mỗi bước là một lần gọi hàm riêng dưới 5 phút, nên vừa giới hạn Vercel bản miễn phí. Trình duyệt điều phối và hiện tiến độ từng chương.
  - GitHub Actions giữ làm đường dự phòng khi một bước quá dài.
- **Lưu ý riêng tư với Gemini bản miễn phí.**
  - Điều khoản ghi dữ liệu gửi qua phần miễn phí được dùng để cải thiện sản phẩm của Google, và người duyệt có thể đọc.
  - Vì vậy không gửi tên và nơi sinh, chỉ gửi giới tính, tứ trụ, mốc vận.
  - Muốn chặt hơn thì phải dùng phần trả phí. Việc này người dùng quyết.
- **Hướng bộ luận local (R13), người dùng muốn tiến tới:**
  - Phiếu luận làm trục: luật máy chọn nền và bật thẻ, rồi ghép **đoạn diễn giải viết sẵn** theo cơ chế và thẻ, có chỗ điền theo lá số. AI chỉ còn chuốt câu và trả lời hỏi đáp.
  - Kho đoạn diễn giải nên dựng từ ca công khai trong sách (`du_lieu/`) và lá số giả, không từ lá số bạn bè, đúng nguyên tắc không dùng dữ liệu người thật.
  - Giai đoạn đầu chạy AI vẫn có ích: mỗi lần chạy sinh ra một cặp (phiếu luận, bài), dùng để soát xem đoạn viết sẵn đã phủ đủ các tình huống chưa.
  - Phần khó nhất là luật chọn nền: máy hiện chưa hơn đoán bừa. Đây là việc R13 ở dự án "Bát Tự".
- **Khi R13 xong:** bài hiện ngay, cùng giao diện.

## 7. Yêu cầu dữ liệu (việc cho dự án "Bát Tự" và cho phần mã)

- **Trường `ly:` cho từng K và khối `MAY`** (mục 5b).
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

## 9. Quyết định

Đã chốt (27/11):
- Kiểu hiển thị khay giữ như nguyên mẫu; chữ Hán lồng vào ô kiểu tuvicac, không làm to hơn.
- Lực ngũ hành và thanh vượng/nhược hiện luôn.
- Lý pháp theo hướng mục 5b: tab "Xem căn cứ" mang lớp R10.3.
- Không có trạng thái "chưa có bài"; dùng hồ sơ chung và luồng "đang luận" ở mục 6.
- Tab căn cứ hai chiều (27/11, 21:11).

Còn mở:
1. Đo thật đường ống Gemini API chia bước trên một ca (thời gian, hạn mức, tỷ lệ trượt cổng kiểm) để chọn giữa gọi thẳng và GitHub Actions.
2. Gemini bản miễn phí hay trả phí, vì chuyện riêng tư ở mục 6.

## 10. Bước tiếp

Chưa giao Claude Code. Khi PA4 đã duyệt và các câu ở mục 9 đã có lời đáp, phần này gộp vào Việc 2: trang Bát tự trong PA1 mới cho website nhiều môn, thay cho "trang Bát tự dạng khung" đang ghi trong `GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md`.
