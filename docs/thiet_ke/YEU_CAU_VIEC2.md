# YÊU CẦU VIỆC 2: website thật, Bát tự hoàn chỉnh (Claude chat soạn, 27/11/2026)

**Đây là tài liệu yêu cầu duy nhất cho Việc 2.**
- Nó thay mục "Việc 2" trong `GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md` và mục 9 của `YEU_CAU_PA4.md`. Không còn làm "2–3 hướng PA1 mới".
- Mỗi phiên mới hoặc sau khi nén ngữ cảnh, đọc lại **toàn bộ** tài liệu này cùng danh sách ô ở mục 12 trước khi làm tiếp.
- Không làm lại ô đã `[x]`. Không bỏ sót ô còn `[ ]`.

**Đọc kèm:**
- `docs/thiet_ke/bat_tu/NGHIEN_CUU_GIAO_DIEN_BAT_TU.md`: lý do của từng quyết định ở phần Bát tự.
- `docs/thiet_ke/bat_tu/bat_tu_pa4_mau.html`: nguyên mẫu Bát tự, chỉ để **tham khảo cách tương tác**.
  - Đừng chép mã của nguyên mẫu này. Nó viết vội để xem thử.
  - Chữ luận trong đó là chữ mẫu.
- `docs/thiet_ke/YEU_CAU_PA4.md` và `docs/thiet_ke/phuong_an/PA4_BAO_CAO.md`: chuẩn của PA4.

## 1. Mục tiêu

Đưa website từ các file HTML thử nghiệm sang **ứng dụng thật trong `web/`** (Next.js). Ưu tiên theo thứ tự:
1. **Khung chung cho nhiều môn:** trang chủ, trang nhập, hồ sơ, thanh đầu, theme, Hỏi AI.
2. **Trang Bát tự hoàn chỉnh về giao diện**, dùng bộ tính thật và bài luận R12 có sẵn.
3. **Trang Tử Vi:** chuyển PA4 sang, giữ nguyên như đã duyệt.

Xem hợp lá số và Thư viện chỉ có chỗ trên trang chủ và trong menu, ghi "Sắp có".

## 2. Giữ nguyên từ PA4 (không thiết kế lại)

- Ba theme Sáng, Ấm "Kem và đồng", Tối với đúng bộ biến trong `phuong_an/nguon/pa4_theme.css`, gồm cả nét đồng `#9C7A3A` đã chốt.
- Phông chữ: Be Vietnam Pro, Fraunces (chính tinh, can chi và tiêu đề ở theme Ấm), IBM Plex Mono.
- Khung trang kết quả:
  - thanh đầu có tầng thời gian;
  - khay lá số bên trái, khung phân tích bên phải;
  - nút ⤢ để mở rộng, ⤓ để tải và in.
- Trên điện thoại: ba tab Lá số / Luận giải / Hỏi AI, mặc định mở Luận giải.
- Trang chủ: tranh xếp dọc như PA4 (tranh ở `phuong_an/assets/tranh/`, đã có `battu.webp`).
- Lá số Tử Vi: một bản vẽ gốc, thu phóng đều, kèm mọi phép kiểm của PA4.
- Không dùng tài sản của Ouranic (logo, tranh, câu chữ).

## 3. Kiến trúc kỹ thuật

- **Next.js 16 trong `web/`.** Đọc `web/AGENTS.md` và tài liệu trong `node_modules/next/dist/docs/` trước khi viết mã, vì bản này có thay đổi lớn.
- **Chuyển PA4 sang:**
  - logic trong `core.js`, `pa4_o.js`, `pa4_luan.js` thành mô-đun TypeScript và thành phần React;
  - `pa4_theme.css` thành bộ biến toàn cục;
  - phông tự chứa (`@fontsource` hoặc `next/font` cục bộ), không gọi Google Fonts lúc chạy.
- **Bộ tính Bát tự giữ đúng một nguồn:** `engine/bat_tu/scripts/bazi_calc.py` và `phieu_may.py`, không viết lại bằng TypeScript.
  - Mặc định: một hàm Python của Vercel nhận hồ sơ, trả về `phieu.json` và `phieu_may.json`. Lúc chạy máy nhà thì gọi cùng script.
  - Phải kiểm tra trên tài liệu Vercel hiện hành rằng hàm Python chạy được trong dự án Next.js này. Không chạy được thì ghi lý do vào báo cáo và hỏi trước khi đổi cách.
  - **Kiểm khớp:** kết quả qua trang web phải giống từng byte với khi chạy thẳng script, trên lá số giả 12/08/1994 07:20 nữ và ba ca trong `goi_bat_tu/3_ca_mau_R12.0/`.
- **Không sửa** `engine/` và `goi_bat_tu/`. Cần thêm gì cho skill thì ghi vào mục "Cần dự án Bát Tự làm" của báo cáo.
- **Định tuyến** (đề xuất, có thể đổi tên cho gọn nếu có lý do):
  - `/`: trang chủ;
  - `/lap-la-so`: trang nhập chung;
  - `/ho-so/[ma]/tu-vi` và `/ho-so/[ma]/bat-tu`: trang kết quả;
  - `/phuong-phap`: phương pháp và nguồn sách (một trang chữ ngắn, viết sau);
  - `/thu-vien` và `/xem-hop`: trang "Sắp có".
- Các trang cũ `/thiet-ke/*` giữ nguyên nhưng không đặt lối vào từ menu. Xóa hay không thì hỏi người dùng.
- **Hồ sơ:**
  - Gồm: `ma` (chuỗi ngẫu nhiên khó đoán), tên (không bắt buộc), ngày giờ sinh, lịch dương hoặc âm, giới, nơi sinh (không bắt buộc).
  - Việc 2 chưa có cơ sở dữ liệu. Danh sách "Lá số đã lập" lưu trong trình duyệt (localStorage, bọc try/catch). Thông tin lá số mã hóa trên URL như bản hiện có, để gửi được đường dẫn.
- **Dữ liệu bài luận:**
  - Viết bộ đổi `phieu_luan.md` → JSON và `bai_luan.md` → JSON (chương → đoạn), đặt trong `web/scripts/` hoặc `nghien_cuu/bat_tu/`.
  - Phiếu luận có định dạng dòng cố định (`MÃ | trường: …`); xem cách `kiem_phieu.py` đọc nó.
  - Ghép bài luận với lá số bằng mã hồ sơ.
- **Riêng tư:**
  - Ba ca trong `3_ca_mau_R12.0/` là người thật. Chỉ dùng khi chạy máy nhà, bật bằng biến môi trường. Không đưa vào bản dựng sẽ triển khai, không chụp vào ảnh báo cáo.
  - Ảnh báo cáo dùng lá số giả.

## 4. Khung chung cho nhiều môn

- **Thanh đầu:** tên trang · menu môn · "Lá số đã lập" · bộ chọn theme.
- **Trên trang kết quả, thanh đầu có thêm:**
  - ‹ Quay lại;
  - tên và ngày sinh của hồ sơ;
  - **công tắc Tử Vi / Bát tự**, đổi môn ngay trên cùng hồ sơ, không nhập lại;
  - tầng thời gian Bản mệnh / Đại vận / Lưu niên / Lưu nguyệt.
- **Trang chủ:** như PA4, có đủ bốn tranh: Tử Vi, Bát tự, Xem hợp (Sắp có), Thư viện (Sắp có).
- **Trang nhập chung:**
  - Một biểu mẫu cho mọi môn, gồm các trường của hồ sơ.
  - Dòng giờ giữ như PA4: một dòng, một điểm nhấn.
  - Chọn môn muốn xem trước: Tử Vi, Bát tự, hoặc cả hai. Mặc định là môn của tranh người dùng vừa bấm.
  - Có lối "Dùng hồ sơ đã có" để chọn từ danh sách đã lập.
- **Hỏi AI:** giữ khung và trạng thái như PA4, chưa nối AI, ghi rõ "chưa nối".

## 5. Trang Bát tự: bố cục

- **Máy tính:** khay trái rộng `clamp(440px, 38vw, 760px)`, phần còn lại cho khung luận. Màn ≤ 1100 px thì xếp chồng như PA4.
- **Khay**, từ trên xuống:
  1. bàn tứ trụ, kèm đường nối hợp xung;
  2. công tắc "Hiện tàng can và trường sinh" (mặc định bật);
  3. khối Ngũ hành: vòng ngũ hành, thanh lực, thanh vượng/nhược, các chip Cách, Dụng, Hỉ, Kỵ;
  4. thước vận ba tầng.
- **Mọi kích thước trong khay theo bề ngang khay** (container query), như lá số Tử Vi. Khay hẹp thì tàng can tự xếp hai dòng: can, rồi thập thần nhỏ bên dưới.
- **Khung luận:**
  - hàng nút "Phân tích lá số / Hỏi AI" và "Đọc bài / Xem căn cứ", nút ⤢ ở góc;
  - hàng tab chương, rồi nội dung.
  - Dòng văn tối đa khoảng 760 px; thẻ và bảng dùng hết bề ngang.
  - Khung luận rộng từ khoảng 1.040 px thì ô căn cứ nằm ở lề phải.

## 6. Bàn tứ trụ

**Bốn thẻ cột** Năm, Tháng, Ngày, Giờ, xếp trái sang phải. Mỗi thẻ, từ trên xuống:
1. Tên trụ và **dòng nghĩa cung vị**: gốc rễ, tổ tiên · cha mẹ, anh em · bản thân, vợ chồng · kết quả, con cái.
2. Thập thần của can. Trụ Ngày ghi "Nhật chủ".
3. **Ô can** rồi **ô chi**. Mỗi ô là một hình vuông bo góc khoảng 52 px ở khay rộng nhất, tô nền nhạt màu ngũ hành, viền màu ngũ hành, chữ Hán màu đậm ở giữa (kiểu tuvicac, không làm to hơn). Dưới ô là tên Việt (Fraunces ở theme Ấm), rồi âm dương và hành.
4. Tàng can, mỗi dòng gồm can (màu hành) và thập thần.
5. Trường sinh.
6. Chip Không vong, Dịch Mã nếu có.

- Thẻ trụ Ngày viền màu nhấn của theme.
- Mỗi chữ là một nút bấm được (mục 9).
- Chỉ hiện dữ kiện có trong `phieu.json`. Nạp âm và thần sát chưa có trong bộ tính, nên chưa làm.

## 7. Đường nối hợp xung: kiểu dây ngoặc

Ảnh mẫu: `docs/thiet_ke/bat_tu/anh/duong_noi_mau.png` (ba theme Ấm, Sáng, Tối).

Người dùng đã loại hai kiểu trước:
- **đường cong:** rối, nhãn đè lên nhau;
- **làn ngang có chấm, không chân:** rời rạc, không thấy chữ nào nối với chữ nào.

Kiểu chốt:
- **Mỗi quan hệ một đường ngang riêng.** Quan hệ thiên can nằm trên các thẻ, quan hệ địa chi nằm dưới. Đường ngắn ở gần thẻ, đường dài ở xa hơn.
- **Mỗi chữ tham gia có một chân thẳng đứng** đi từ mép thẻ tới đường ngang của quan hệ, góc bo khoảng 7 px. Quan hệ có ba chữ (ví dụ Giáp xung hai Canh) có ba chân.
- **Các chân chạy song song.** Một cột có nhiều quan hệ thì chia khe, mỗi chân lệch khoảng 12 px, để chân không chồng lên nhau.
- **Chỗ chân cắt đường của quan hệ khác thì có khe hở:** vẽ một nét màu nền rộng khoảng 7 px dưới mỗi nét.
- **Nhãn** là viên thuốc nền giấy, đặt giữa hai chân đầu tiên. Lời ngắn, ví dụ "Tuất Ngọ hợp Hỏa", "Tuất xung Thìn · phản ngâm".
- **Màu mang nghĩa, không tô tùy ý** (người dùng chốt 27/11):
  - **Hợp, củng, hội, ngũ hợp, lục hợp:** nét liền, **màu bậc vừa của hành mà quan hệ đó hợp thành** (mục 8). Lấy từ chuỗi quan hệ trong `phieu.json`: "cục Hỏa", "hướng Thổ"… Ví dụ Tuất Ngọ hợp Hỏa vẽ màu Hỏa, Thân Thìn củng Thủy vẽ màu Thủy.
  - **Xung:** nét đứt, màu mực phụ của theme (`--ink2`).
  - **Hình, hại, phá:** nét chấm, cùng màu mực phụ.
  - Không quan hệ nào dùng màu đỏ trừ khi nó hợp thành Hỏa, để đỏ chỉ còn nghĩa là Hỏa.
  - Viền viên nhãn cùng màu với đường.
  - Đường nối cần độ tương phản từ 3:1 trên nền khay ở cả ba theme.
  - Dưới bàn có một dòng chú giải nhỏ: "Nét liền: hợp, màu theo hành hợp thành · nét đứt: xung · nét chấm: hình, hại, phá".
- Gộp quan hệ lặp lại thành một đường nhiều chân.
- Chỉ vẽ quan hệ có trong `quan_he_nguyen_cuc`.
- Rê chuột hoặc chọn thì đường đó đậm lên, các đường khác nhạt đi.
- Kiểm ở mọi khổ (2048, 1536, 1440, 1280, 1024, 768, 390), cả ba theme, với vài lá số có nhiều quan hệ: không nhãn nào đè nhãn, không chân nào chồng chân. Thêm vào bộ kiểm tự động như `kiem_tuan_triet`.

## 8. Màu: Bát tự giàu màu hơn Tử Vi

**Ngũ hành là bảng màu chính của trang Bát tự.** Tử Vi theo Ouranic tiết chế màu; Bát tự dùng năm màu hành rõ hơn nhưng vẫn trong khuôn của từng theme.

Mỗi hành có ba bậc:
- **đậm:** chữ, cần đạt 4,5:1 trên nền giấy và trên bậc nhạt;
- **vừa:** nền đặc của thanh, chấm, nút vòng; nét cần từ 3:1;
- **nhạt:** nền ô.

Giá trị khởi điểm dưới đây, chỉnh cho đạt ngưỡng bằng `kiem_tuong_phan`:

| Hành | Ấm (đậm / vừa / nhạt) | Sáng | Tối (chữ / vừa / nhạt) |
|---|---|---|---|
| Mộc | `#1F6237` / `#3E8A55` / `#E3F0E2` | `#1F7445` / `#2E9E5B` / `#E6F4EA` | `#86C3A0` / `#4FA373` / `#1D2E24` |
| Hỏa | `#A52A1D` / `#C8452F` / `#F8E1DA` | `#B3312A` / `#E0533F` / `#FCE8E4` | `#E8968A` / `#D2604F` / `#3A2220` |
| Thổ | `#7A5000` / `#B07A1E` / `#F5E9CF` | `#8A5A00` / `#C98A12` / `#FBF0D9` | `#D9B26A` / `#B8862E` / `#33291A` |
| Kim | `#4E5561` / `#7C828C` / `#ECEDEF` | `#5B616B` / `#8A9099` / `#F0F1F3` | `#C9C6BF` / `#8E8B85` / `#2A2B2E` |
| Thủy | `#1F3B60` / `#2F5D8F` / `#E1EAF4` | `#2955B0` / `#3F74D9` / `#E6EEFB` | `#93B1E6` / `#4F7CC7` / `#1E2838` |

**Màu dùng ở đâu:**
- **Ô can chi:** nền nhạt, viền vừa, chữ Hán đậm.
- **Thẻ trụ:** một dải mảnh khoảng 4 px ở mép trên, màu vừa của hành can.
- **Vòng ngũ hành:** nét đặc trưng của trang Bát tự, đặt trong khối Ngũ hành của khay.
  - Năm nút trên một vòng tròn theo thứ tự tương sinh: Mộc → Hỏa → Thổ → Kim → Thủy.
  - Diện tích nút tỉ lệ với lực máy đo, kèm số %.
  - Cung tương sinh nối các nút liền kề (nét mảnh, có hướng). Đường tương khắc là ngôi sao bên trong, nét rất mờ.
  - Nút của hành nhật chủ có nhãn "Nhật chủ".
  - Vòng ngoài đánh dấu Dụng (vòng đôi), Hỉ (vòng đơn), Kỵ (vòng nét đứt). Dụng, Hỉ, Kỵ lấy từ dòng NỀN của phiếu luận; chưa có bài thì không vẽ vòng ngoài.
  - Dưới vòng là thanh xếp chồng màu vừa, ghi "máy đo".
- **Thanh vượng/nhược:** 5 nấc, nấc hiện tại màu vừa của hành nhật chủ.
- **Thước vận:** mỗi thẻ đại vận, lưu niên có tên can chi tô màu đậm theo hành từng chữ, và một dải hai màu mảnh ở đáy (hành can, hành chi).
- **Đầu khung luận:** một dải đầu trang mang màu hành nhật chủ (nền nhạt pha sang nền giấy, có chữ Hán của nhật chủ in mờ cỡ lớn), chứa chip và câu định giọng.
- **Không tô màu** đoạn văn, tab chương, nút chính. Những chỗ đó giữ màu của theme.
- **Không tô** đại vận tốt hay xấu theo điểm máy (máy chưa đáng tin ở phần này).

Dùng skill `frontend-design` và `ui-ux-pro-max` để làm phần này cho chỉn chu. Mọi lựa chọn phải nằm trong ba theme ở trên.

## 9. Tương tác, gồm cả tab căn cứ hai chiều

- **Lá số → bài (mọi lúc):**
  - Bấm một chữ: đầu khung luận hiện thẻ "Chữ Nhâm ở trụ Tháng · Thủy · Thực Thần", kèm các cơ chế có chữ đó và lối "Đọc →" tới chương chủ.
  - Bấm một đường nối: hiện cơ chế dùng quan hệ đó.
  - Bấm một đại vận hoặc lưu niên: mở chương Vận trình tại đúng thời điểm.
  - Trên điện thoại, mấy thao tác này tự chuyển sang tab Luận giải.
- **Bài → lá số (chỉ ở tab "Xem căn cứ", người dùng đã chốt):**
  - Rê chuột hoặc chạm vào một đoạn, một chip căn cứ, một sợi chỉ thì các chữ căn cứ sáng lên, phần còn lại của bàn mờ đi.
  - Trên điện thoại, chạm chip căn cứ thì chuyển sang tab Lá số với chữ đã sáng.
- **Esc:** gỡ chọn, thu ⤢. Làm như PA4, gỡ từng lớp.
- Toàn bộ dùng được bằng bàn phím. Vùng chạm từ 44 px.

## 10. Khung luận Bát tự

**Tab chương:** Tổng quan · Tính cách · Gia đình · Sự nghiệp · Tài chính · Tình cảm · Con cái, hậu vận · Sức khỏe · Nơi ở · Nguyên tắc · Vận trình.

- **Đọc bài:** đúng văn R12.2, không chen chữ lý pháp nào.
- **Xem căn cứ:** giữ nguyên văn R12.2, thêm lớp lý pháp kiểu R10.3 **bên cạnh**. Không chen vào câu văn.

**Tổng quan gồm:**
- dải đầu trang màu nhật chủ (mục 8);
- tiêu đề lớn là câu định giọng, rồi đoạn tóm tắt;
- **"Nét riêng":** thẻ lấy từ các dòng `P` của phiếu luận, mỗi thẻ có vế "Không phải:";
- **"Những sợi chỉ chạy qua cả bài":** lấy từ các dòng `C`, mỗi sợi một câu đời thường và lối tới chương chủ. Ở tab căn cứ hiện thêm dòng lý pháp;
- chỉ ở tab căn cứ: **"Bộ máy lá số"** gồm Nền, Nút thắt thiên can, Trục địa chi, mỗi khối có chip làm sáng chữ;
- cuối cùng là bảng dữ kiện đã khóa.

**Thân chương:**
- Văn xuôi khoảng 17 px, dòng thưa.
- Ở tab căn cứ, mỗi đoạn có ô ghi chú gồm:
  - mã kết luận và mức (Riêng hoặc Nhóm);
  - nhãn độ chắc: đã kiểm ngoài mẫu / theo sách / xu hướng;
  - một hai câu lý giải kiểu R10.3;
  - các chip căn cứ.
- **Hiện bài R12.2 chưa ghi đoạn nào viết từ kết luận nào, và chưa có trường lý giải `ly:`.** Giao diện phải chạy được khi thiếu hai thứ này:
  - thiếu mối nối đoạn → K: ô căn cứ hiện ở **cuối mỗi chương**, liệt kê các K của chương đó;
  - thiếu `ly:`: dùng trường "căn cứ" của K;
  - thiếu khối "Bộ máy": dùng dòng NỀN và các dòng C (lời kỹ thuật).
  - Ghi những thiếu sót này vào báo cáo, mục "Cần dự án Bát Tự làm".

**Các phần riêng trong chương:**
- **Công việc** (dòng `D3`): hai thẻ "Hợp, có điều kiện" và "Khó".
- **Tình cảm** (dòng `T5`): một thẻ khoảng năm tình cảm, kèm ô "Kể một mốc thật" (loại mốc, năm). Mốc lưu trong trình duyệt, ghi rõ là để lần luận sau dùng.
- **Sức khỏe** (dòng `H7`): giữ đúng câu miễn trừ của skill.
- **"Không đủ căn cứ":** một dòng chữ nhạt cuối chương: "Lá số không trả lời được: …".

**Vận trình:**
- Bảng đại vận, vận đang đi tô nền nhạt. Trên điện thoại, bảng thu thành dạng xếp chồng.
- Mỗi năm một thẻ:
  - đoạn chủ đề;
  - ở tab căn cứ: dòng **tương tác can chi** lấy từ `phieu.json`;
  - danh sách cửa sổ tháng (ngày theo tiết in chữ đơn cách, miền đời sống, biểu hiện), mỗi cửa sổ ở tab căn cứ có thêm dòng tương tác của tháng đó;
  - dòng "Nên làm".
- Trên khay, ô lưu nguyệt có chấm ở các tháng là cửa sổ.

**Trạng thái "đang luận":**
- Lá số hiện ngay. Khung luận hiện danh sách 10 chương kèm tiến độ, chương xong thì mở được.
- Việc 2 chỉ dựng giao diện trạng thái này, với dữ liệu giả lập, theo một hợp đồng API ghi rõ trong báo cáo. Đường ống luận thật là Việc 3.
- Có thêm trạng thái lỗi, kèm nút thử lại.

## 11. Kiểm tra trước khi báo xong

- `next build` và `lint` sạch, không lỗi console ở mọi trang.
- **Kiểm khớp bộ tính Bát tự** (mục 3).
- Trang Tử Vi: so điểm ảnh với `pa4_kieu_ouranic.html` ở 2048, 1440, 390, ba theme. Chỉ chấp nhận sai khác do làm tròn; sai khác khác thì giải thích.
- **Các phép kiểm của PA4 chuyển sang và chạy trên bản Next.js:** tương phản, tương tác, trợ năng, Tuần/Triệt, ô cung.
- **Phép kiểm mới cho Bát tự:**
  - đường nối ở 7 khổ × 3 theme × ít nhất 4 lá số (có lá số nhiều quan hệ);
  - tương phản của bảng ngũ hành;
  - tương tác hai chiều;
  - trạng thái đang luận và lỗi.
- `design:accessibility-review` cho các trang mới.
- **Bộ ảnh** (lá số giả): trang chủ, trang nhập, Bát tự (chưa chọn, chọn một chữ, chọn một đường nối, tab căn cứ, ⤢, Vận trình, đang luận), Tử Vi; ở 2048, 1440, 390 (dpr 3); ba theme.
- Viết `docs/thiet_ke/VIEC2_BAO_CAO.md` theo từng giai đoạn: đã làm, ảnh bằng chứng, chỗ lệch so với yêu cầu, "Cần dự án Bát Tự làm", "Cần người dùng quyết". Cập nhật `PLAN.md`.

## 12. Kế hoạch theo giai đoạn

### Giai đoạn 0. Chốt PA4
- [ ] Commit toàn bộ PA4 vòng 3 hiện trạng (kèm ảnh, các phép kiểm) và đẩy lên kho riêng tư.

### Giai đoạn 1. Nền ứng dụng
- [ ] Đọc tài liệu Next.js 16 theo `web/AGENTS.md`. Ghi vào báo cáo những điểm khác ảnh hưởng tới cách làm.
- [ ] Bộ biến ba theme từ `pa4_theme.css`, kèm bảng ngũ hành ở mục 8. Phông tự chứa. Theme lưu trong trình duyệt.
- [ ] Khung trang dùng chung: thanh đầu, menu môn, bộ chọn theme, "Lá số đã lập", chân trang.
- [ ] Mô hình hồ sơ: mã khó đoán, localStorage bọc try/catch, mã hóa URL. Định tuyến theo mục 3.

### Giai đoạn 2. Trang chủ và trang nhập
- [ ] Chuyển trang chủ PA4 sang, đủ bốn tranh (Xem hợp, Thư viện ghi "Sắp có"), giữ hành vi máy tính và điện thoại như PA4.
- [ ] Trang nhập chung (mục 4): chọn môn, "Dùng hồ sơ đã có", dòng giờ như PA4.

### Giai đoạn 3. Trang Tử Vi
- [ ] Chuyển lá số và khung phân tích PA4 sang thành phần React, có công tắc Tử Vi / Bát tự trên thanh đầu.
- [ ] So điểm ảnh với `pa4_kieu_ouranic.html` (mục 11). Chạy lại các phép kiểm của PA4.

### Giai đoạn 4. Dữ liệu Bát tự
- [ ] Hàm Python gọi `bazi_calc.py` và `phieu_may.py` (mục 3). Kiểm khớp từng byte trên lá số giả và ba ca mẫu (ba ca chỉ chạy ở máy nhà).
- [ ] Bộ đổi `phieu_luan.md` và `bai_luan.md` sang JSON, có kiểm thử trên ba ca. Ghi lại các trường thiếu.
- [ ] Chỉ trỏ căn cứ tới chữ: tra tên can, chi, quan hệ trong `phieu.json` để gắn chip vào ô (`ngay-chi`…); không tra được thì chip vẫn hiện nhưng không sáng chữ nào. Ghi tỉ lệ tra được.

### Giai đoạn 5. Giao diện Bát tự trên máy tính
- [ ] Bàn tứ trụ (mục 6), có container query.
- [ ] Đường nối kiểu dây ngoặc (mục 7), kèm phép kiểm tự động.
- [ ] Khối Ngũ hành: vòng ngũ hành, thanh lực, thanh vượng/nhược, chip nền (mục 8).
- [ ] Thước vận ba tầng: dải hai màu, chấm cửa sổ tháng, vạch khoảng năm tình cảm.
- [ ] Khung luận: tab chương, Đọc bài / Xem căn cứ, các phần Tổng quan, thân chương, D3, T5, H7, Không đủ căn cứ, Vận trình (mục 10).
- [ ] Tương tác hai chiều và Esc (mục 9).
- [ ] ⤢ (lề căn cứ) và ⤓ (tải ảnh khay, in bài).
- [ ] Trạng thái đang luận và lỗi, kèm hợp đồng API ghi trong báo cáo.

### Giai đoạn 6. Điện thoại và ba theme
- [ ] Điện thoại: ba tab, khay vừa 390 px không cần thu phóng, thước vận trượt ngang, lưu nguyệt lưới 4 cột, chuyển tab theo thao tác (mục 9).
- [ ] Đủ Sáng, Ấm, Tối cho mọi thành phần Bát tự. `kiem_tuong_phan` đạt cho bảng ngũ hành.

### Giai đoạn 7. Kiểm cuối và báo cáo
- [ ] Chạy đủ phép kiểm ở mục 11.
- [ ] Bộ ảnh ở mục 11.
- [ ] `VIEC2_BAO_CAO.md`, cập nhật `PLAN.md`, commit.
- [ ] Bản bàn giao mã web `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` theo `docs/thiet_ke/YEU_CAU_BAN_GIAO_CODE.md` (thêm 27/11: sau nghiệm thu, `web/` chuyển cho Antigravity), kèm cập nhật `web/AGENTS.md` và `web/README.md`.
- [ ] Báo người dùng, kèm ảnh chính: Bát tự máy tính (Ấm), Bát tự tab căn cứ, Bát tự điện thoại, trang chủ, trang nhập.

## 13. Không làm trong Việc 2

- Đường ống sinh bài luận bằng Gemini và việc đo thời gian. Đây là Việc 3, chờ người dùng quyết dùng bản miễn phí hay trả phí, vì chuyện riêng tư.
- Bộ luận local (R13). Việc này thuộc dự án "Bát Tự".
- Nội dung Xem hợp, Thư viện, Phương pháp.
- Sửa `engine/`, `goi_bat_tu/`, skill và cơ sở tri thức Bát tự.
- Triển khai công khai trước khi có lớp riêng tư (mã truy cập hoặc đường dẫn khó đoán cho trang bài luận). Hỏi người dùng trước khi đưa lên Vercel.
