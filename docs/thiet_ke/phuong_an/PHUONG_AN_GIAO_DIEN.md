# Ba phương án giao diện lá số (26/11/2026)

Thay cho E2. Mỗi phương án là **một file HTML mở thẳng bằng trình duyệt** (bấm đúp, không cần server, không cần mạng): `pa1_ban_va_so.html`, `pa2_so_doc.html`, `pa3_la_so_day.html`, `pa4_kieu_ouranic.html`. Phông chữ và bộ lập số Nhật Nguyệt đã gói sẵn bên trong. Bản nào cũng có giao diện sáng và tối (nút ở góc trên phải), trang nhập ngày giờ, lá số thật, khung giải thích, bộ chọn vận, phần luận, bảng sao và chỗ giữ cho Hỏi AI. Nhập ngày giờ khác là lá số đổi theo.

## 1. Vì sao E2 hỏng

1. **Trang trí chiếm chỗ của thông tin.** Vòng tuổi chỉ lặp lại số đại hạn đã ghi ở mỗi ô, và thông tin bản mệnh bị ghi hai, ba lần. Khối son ở giữa lại kéo mắt vào vùng ít quan trọng nhất.
2. **Một màu son làm năm việc**, nên đường nối vẽ qua khối đỏ thì biến mất. Đường còn cắt ngang chữ trong các cung khác.
3. **Cùng một việc có nhiều chỗ điều khiển**: chọn vận có ba chỗ, điều hướng có hai. Ba hàng vận lại nằm xa lá số nên bấm xong không thấy lá số đổi gì.
4. **Phần luận chưa có hình dạng riêng** và không nối về lá số.

Gốc chung là chưa trả lời câu hỏi người xem làm gì, theo thứ tự nào. Câu trả lời của bạn:
- người xem nhìn lá số của mình trước;
- rồi theo phản xạ bấm vào ô, bắt đầu từ Mệnh;
- khi bấm thì đường nối hiện ra, và khung bên cạnh phải giải thích ô đó cùng từng đường nối;
- sau đó mới đọc các phần khác.

## 2. Nguyên tắc chung cả ba bản

- **Bấm cung thì có đủ ba thứ cùng lúc**:
  - các đường nối;
  - các ô liên quan được viền theo đúng màu đường, các ô không liên quan mờ đi;
  - phần giải thích gồm: cung nói về gì, luận ngắn, sao trong cung, từng đường nối với mẫu nét, lời giải thích và các sao nó mang tới, và tổng số sao tốt, xấu hội về.
- **Rê chuột lên một dòng giải thích** thì đường tương ứng đậm lên, các đường khác mờ đi. **Bấm vào một sao** trong phần giải thích thì sao đó nháy sáng trên lá số.
- **Đường nối chỉ chạy trong ô giữa.** Điểm neo nằm trên mép mỗi cung hướng vào trong, nên đường không bao giờ cắt chữ. Khi đang chọn cung, ô giữa mờ hẳn để nhường chỗ cho đường. Không có nhãn chữ đè trên đường.
- **Bốn loại quan hệ, bốn kiểu nét**:
  - xung chiếu: nét liền đậm;
  - tam hợp: nét liền, kèm nét chấm nối hai cung tam hợp;
  - nhị hợp: nét đứt mảnh;
  - giáp: vạch dày nằm trên biên chung.
  - Màu của các nét không trùng với màu nào khác trên lá số.
- **Màu son chỉ dùng cho nhãn Mệnh và đường xung chiếu** (ở bản 3, xung chiếu dùng màu mực). Cung đang chọn được viền bằng màu mực.
- **Tuần và Triệt nằm ngay ngoài khung**, đúng vị trí biên chung của hai cung, có vạch nhỏ chỉ vào biên. Chúng không còn đè lên chữ.
- **Mật độ tự động theo bề ngang ô** (ngưỡng khoảng 160 px):
  - ô chật thì gập tạp diệu thành "+n";
  - ô vẫn tràn thì giấu dần từ cuối.
  - Ở màn lớn (1900 px và 2300 px trở lên), chữ to lên theo, để không còn cảm giác "chữ bé" như bản D.
- **Vận hạn gắn liền với lá số.** Chọn vận thì mỗi ô ghi thêm tên cung theo vận, có ký hiệu Đ (đại hạn), N (lưu niên), T (lưu nguyệt). Hóa của vận được viền, Hóa gốc được tô đặc. Khi xem lưu niên, sao lưu cũng hiện trong ô.
- **Giữ bản sắc chữ đơn cách (IBM Plex Mono) của D** cho can chi, tuổi, độ sáng (M, V, Đ, B, H), Hóa và nguồn sách.

## 3. Ba phương án

| | PA1 Bàn và sổ | PA2 Sổ đọc | PA3 Lá số dày |
|---|---|---|---|
| Dành cho | cả bạn bè lẫn người biết xem | bạn bè, người đọc dài | người biết xem, dùng như công cụ |
| Bố cục máy tính | lá số khoảng 70%, khung giải thích dính bên phải, phần luận cuộn bên dưới | lá số là cột hẹp dính bên trái (khoảng 3:7), bài luận là trang sách bên phải | thanh nhập ngày giờ ngay đầu trang, dải công cụ, 12 thẻ cung tách rời, khung giải thích bên phải, phần luận chia thẻ |
| Khi bấm cung | khung bên phải chuyển sang cung đó | trang sách lật tới chương của cung đó, mở sẵn mục "các đường nối"; đọc tới chương nào thì lá số sáng cung đó | khung bên phải chuyển sang cung đó; lúc chưa chọn, khung này là bảng chú giải |
| Chọn vận | thước vận nằm ngay dưới lá số: hàng đại hạn, bấm thì mở hàng năm, bấm năm thì mở hàng tháng | một dãy nút Gốc, Đại hạn, Năm, Tháng, kèm nút lùi tới | ba dải màu (đại hạn, lưu niên, lưu nguyệt) gắn liền dưới lá số |
| Màu sao | theo loại sao | theo loại sao | theo ngũ hành, có nút đổi sang theo loại |
| Phông chữ | IBM Plex Serif, Plex Sans, Plex Mono | Literata (chữ đọc sách), Plex Mono | IBM Plex Sans Condensed (dày mà gọn), Plex Mono |
| Giao diện sáng | giấy trắng, mực, son | trắng, cột lá số màu men ngọc, son | xám nhạt, thẻ trắng, con dấu son ở ô giữa |
| Giao diện tối | sơn mài: nền then, cánh gián, son, đường tam hợp vàng thếp | mực tàu: nền chàm thẫm, đường tam hợp vàng | đêm xanh đá, màu ngũ hành sáng lên |
| Phần luận | một cột dễ đọc; mỗi cung có câu kết luận lớn, cột phải ghi nguồn và căn cứ; cách cục ghi chữ Hán lớn kèm lời sách | chữ đọc sách, câu kết luận in nghiêng lớn, nguồn ghi ở lề | lưới thẻ dày theo lối web Việt; có thẻ vận hạn cho đủ 12 đại hạn và bảng sao có cột hành |
| Thanh điều hướng | một thanh dính cho các phần luận | không có thanh riêng; lá số chính là mục lục của 12 cung | các thẻ ngay dưới lá số |

## 3b. Phương án 4: dựng theo Ouranic

Làm theo yêu cầu thêm của bạn: dựng lại bố cục, nhịp trang và cách tương tác của Ouranic, gồm ba trang. Tên, logo, hình minh họa và câu chữ là của dự án này, không chép của Ouranic.

- **Trang chủ:**
  - chữ thương hiệu lớn "TỬ VI" ở góc trái, phụ đề giãn chữ;
  - menu dọc các mục: Lá số Tử Vi, Bát tự, còn Xem hợp lá số và Thư viện sách để mờ;
  - một tấm minh họa dọc ở giữa, mình tự vẽ bằng SVG: lá số 12 cung nét vàng trên trời đêm;
  - tấm của mục kế tiếp ló ra bên dưới;
  - nhãn mục và số thứ tự ở bên phải;
  - hàng liên kết ở chân trang.
  - Bấm mục bên trái thì đổi tấm minh họa; bấm tấm hoặc nút "Lập lá số" thì sang trang nhập.
- **Trang nhập:**
  - bên trái: tiêu đề lớn và danh sách lá số gần đây, lưu trong trình duyệt;
  - bên phải: một thẻ biểu mẫu gồm chọn năm, tháng, ngày, nút Dương lịch / Âm lịch, giờ và phút, con dấu tròn hiện tên giờ và khoảng giờ, ô "Không biết giờ sinh", ô nơi sinh (để mờ, sắp có), giới tính, và nút tối "Lập lá số · Xem luận giải".
- **Trang lá số:**
  - Thanh trên có "Quay lại", ngày sinh, và dãy nút tầng thời gian: Bản mệnh, Đại hạn, Lưu niên, Lưu nguyệt; Lưu nhật và Lưu thời để mờ.
  - Lá số dính bên trái, khung bo góc, hướng (Chính Nam, Nam lệch Tây…) ghi quanh khung. Chân mỗi cung có ba vòng sao bên trái; đại hạn, can chi và nhãn tên cung bên phải. Ô giữa ghi âm dương, Cục, tứ trụ, mệnh chủ, thân chủ, giờ, viên "Đại hạn hiện tại" và chú giải Tứ Hóa.
  - Dưới lá số là nút chế độ xem (Chính tinh, Tam hợp đủ sao, Vận hạn), các thẻ đại hạn (xanh lá), lưu niên (xanh dương), lưu nguyệt, công tắc bật tắt từng tầng sao, và các nút Sửa ngày sinh, Ẩn ngày sinh, Lập lá số mới.
  - Bấm cung: các cung khác mờ đi, đường nét đứt xám nối tới tam phương tứ chính, khung phải nhảy sang thẻ chủ đề của cung đó và mở sẵn mục "Tam phương tứ chính".
  - Khung phải có hai nút lớn Phân tích lá số / Hỏi AI, hàng thẻ chủ đề (Tổng quan, Tài lộc, Sự nghiệp, Tình cảm, Tính cách, Sức khỏe, rồi các cung còn lại), các chip, câu tiêu đề lớn, đoạn tóm tắt, biểu đồ lục giác sáu mặt (chỉ ở Tổng quan), ba thẻ, các phần Tổng quan, Lời khuyên, Một câu định giọng, Luận điểm chính có trích nguồn, rồi các mục gập lại. Từ chuyên môn có giải nghĩa khi rê chuột.
- **Khác Ouranic, để hợp lối Việt:**
  - chữ ngang;
  - Tuần và Triệt nằm trên biên ngoài khung;
  - không vẽ mũi tên phi hóa;
  - giao diện tối do mình làm thêm, nền than với nhấn xanh.

**Bản điện thoại của PA4 (27/11/2026).** Mọi thay đổi chỉ nằm trong khối CSS cho màn hẹp hơn 760 px và trong vài nhánh mã chỉ chạy trên màn hẹp. Ảnh chụp máy tính trước và sau khi sửa trùng nhau từng điểm ảnh.

- Trang chủ: tấm minh họa và nút "Lập lá số" đặt lên trên; các mục thành hàng chip trượt ngang.
- Trang nhập: thẻ biểu mẫu đặt lên trên, danh sách lá số gần đây xuống dưới.
- Trang lá số:
  - thanh trên chia hai tầng: hàng Quay lại, ngày và nút Sáng/Tối, rồi hàng tầng thời gian trượt ngang;
  - lá số thành bản đồ thu nhỏ, mỗi ô chỉ còn chính tinh, Tứ Hóa, tuổi đại hạn và tên cung;
  - chạm vào ô thì hiện đường nối, kèm **thẻ chi tiết cung ngay dưới bản đồ**: đủ sao chia cát, sát, tạp diệu; tóm tắt tam phương tứ chính; nút "Đọc luận cung …";
  - thẻ đại hạn, lưu niên, lưu nguyệt thành hàng trượt ngang;
  - thẻ chủ đề thành một hàng trượt ngang; biểu đồ lục giác vừa khung.

## 4. Cái gì là thật, cái gì là mẫu

- **Thật**, tính trực tiếp bằng Nhật Nguyệt:
  - an sao, độ sáng, Tứ Hóa, Tuần và Triệt;
  - đại hạn, tiểu hạn, nguyệt hạn;
  - Hóa và sao lưu của từng tầng vận;
  - tứ trụ, mệnh chủ, thân chủ;
  - Mệnh và Cục, âm dương thuận nghịch;
  - cách cục (có điều kiện, lời sách chữ Hán);
  - quan hệ giữa các cung và việc phát hiện cặp sao giáp.
- **Mẫu**:
  - câu luận ghép từ một từ điển tính chất sao ngắn;
  - tên nguồn sách là giả định, chỉ để thấy hình dạng bài luận.
  - Bài thật sẽ do bộ khớp luật sinh ra từ cơ sở tri thức.
- **Cần đối chiếu**: bảng ngũ hành của sao ở PA3. Mình chỉ tô màu những sao chắc chắn; các sao còn lại để màu trung tính.

## 5. Hạn chế đã biết

- **Điện thoại (PA1 đến PA3) mới ở mức dùng tạm; PA4 đã có bản điện thoại riêng.** Lưới 4×4 thu gọn còn tên cung, chính tinh và Hóa. Phần giải thích trượt lên từ dưới, che mất nửa dưới lá số. Đúng như báo cáo khảo sát của bạn, điện thoại cần một bố cục riêng, làm sau khi chọn hướng.
- **Ô giờ sinh hiển thị 12 hay 24 giờ** tùy theo cài đặt ngôn ngữ của máy.

## 6. Bước tiếp

1. Bạn mở ba file, bấm thử: chọn Mệnh, rê chuột lên từng đường, đổi vận, đổi sáng tối.
2. Chọn một bản, hoặc ghép (ví dụ bố cục PA1, giao diện tối của PA1, phần luận của PA2, màu ngũ hành của PA3 dưới dạng tùy chọn).
3. Claude Code chuyển bản đã chọn thành thành phần Next.js. Phần lõi `nguon/core.js` đã tách sẵn:
   - lập số;
   - quan hệ cung;
   - nội dung khung giải thích;
   - hình học đường nối;
   - nhãn Tuần, Triệt;
   - mật độ ô.
   - Phần này chuyển sang TypeScript gần như nguyên vẹn.

## Dựng lại từ nguồn

**Nguồn** ở `nguon/`:
- `core.js`, `base.css`;
- bốn khuôn `pa1.html` … `pa4.html` và trang thử `thu_o_cung.html`;
- phần riêng PA4: `pa4_theme.css`, `pa4_o.js`, `pa4_o.css`, `pa4_luan.js`;
- `build.mjs`.

**Cách dựng** (cập nhật 27/11/2026):
1. Tạo một thư mục dựng ngoài kho.
2. Trong đó chạy:
   ```
   npm i @nhatnguyet/ziwei@0.4.0 @nhatnguyet/am-lich@0.4.0 esbuild @fontsource/ibm-plex-sans @fontsource/ibm-plex-serif @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans-condensed @fontsource/literata @fontsource/be-vietnam-pro @fontsource/noto-sans @fontsource/noto-serif @fontsource/fraunces html-to-image@1.11.11
   ```
3. Tạo `src` là liên kết (junction) tới `nguon/`.
4. Chép `nguon/entry.js` vào thư mục dựng, rồi gói thư viện:
   ```
   esbuild entry.js --bundle --minify --format=iife --global-name=NN --outfile=nn.js
   ```
5. Chạy `node src/build.mjs --den <đường dẫn tới docs/thiet_ke/phuong_an>`. Lệnh này ghi thẳng ra các file `pa*_*.html` và `thu_o_cung.html`.
6. Tranh trang chủ PA4 (chỉ cần khi sửa tranh): `node nguon/ve_tranh.mjs <playwright/index.mjs>` ghi ra `assets/tranh/*.webp`, rồi dựng lại.

**Script kiểm** nằm trong `nguon/`, mỗi file ghi cách chạy ở đầu file. Xem bảng trong `PA4_BAO_CAO.md`.
