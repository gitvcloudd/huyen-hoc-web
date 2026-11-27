> **Đã thay bằng `docs/thiet_ke/YEU_CAU_PA4.md` (27/11/2026).** Phần Việc 1 và mọi chỉ dẫn về PA4 trong file này không còn hiệu lực; chỉ phần Việc 2 (làm lại PA1) vẫn dùng, và chỉ làm sau khi PA4 được duyệt.

# Giao việc cho Claude Code: hoàn thiện PA4 và làm lại PA1 (27/11/2026)

Người soạn: Claude (chat), theo góp ý của Vương Nguyễn. Đọc hết file này trước khi làm. Ghi tiến độ vào `PLAN.md`.

## 0. Bối cảnh và luật chung

- **Bốn phương án giao diện** nằm ở `docs/thiet_ke/phuong_an/`. Mỗi bản là một file HTML mở thẳng bằng trình duyệt, không cần server. Mã nguồn ở `docs/thiet_ke/phuong_an/nguon/`:
  - `core.js`: lõi dùng chung cho cả bốn bản (lập số bằng Nhật Nguyệt, quan hệ cung, đường nối, nội dung luận mẫu, ô cung);
  - `base.css`: phần trình bày dùng chung;
  - `pa1.html` … `pa4.html`: khuôn riêng của từng bản;
  - `build.mjs`: gộp tất cả, kèm phông chữ nhúng sẵn, thành một file HTML. Hướng dẫn dựng lại ở cuối `PHUONG_AN_GIAO_DIEN.md`.
- **Ảnh góp ý** ở `docs/thiet_ke/phuong_an/gop_y/`:
  - các ảnh `ouranic_*` là bản gốc để so;
  - các ảnh `pa4_*` là chỗ đang hỏng;
  - `13_tham_khao_mau_am.png` là ảnh tham khảo màu cho theme ấm.
- **Vẫn làm trên bản HTML độc lập.** Chưa chuyển sang Next.js. Việc chuyển chỉ làm sau khi người dùng duyệt.
- **Sửa `core.js` hay `base.css` thì không được làm hỏng PA1 đến PA3.** Cách làm:
  - dựng lại cả bốn bản;
  - chụp màn hình trước và sau ở khổ 1440;
  - với bản không định sửa, so từng điểm ảnh, phải trùng nhau.
  - Nếu một thay đổi chỉ dành cho PA4 thì đặt trong `pa4.html`, hoặc thêm tùy chọn có giá trị mặc định giữ nguyên hành vi cũ.
- **Không lấy tài sản của Ouranic**: không logo, không tên, không tranh, không câu chữ. Chỉ học bố cục, nhịp trang, cách tương tác và cách trình bày.
- **Luật của dự án vẫn giữ**:
  - kho GitHub để riêng tư;
  - không ghi khóa API vào file;
  - không sửa skill và cơ sở tri thức Bát tự;
  - không dùng dữ liệu người thật để chỉnh luật.
- **Skill phải dùng** (đã cài trong `.claude/skills/` hoặc có sẵn):
  - `ui-ux-pro-max`: tra cứu bằng `python .claude/skills/ui-ux-pro-max/scripts/search.py "<truy vấn>" --domain <miền>`;
  - `design-system`: biến thiết kế ba tầng;
  - `ui-styling`: tham khảo, chưa dùng Tailwind cho bản HTML;
  - `frontend-design`, `design:design-critique`, `design:accessibility-review`, `design:ux-copy`, `dataviz`;
  - `superpowers:writing-plans` và `superpowers:verification-before-completion`.
  - Không dùng `design`, `brand`, `banner-design`, `slides`, vì chúng phục vụ logo, banner và trình chiếu, lại có script gọi dịch vụ tạo ảnh bên ngoài.
- **Kết quả tra skill chỉ là gợi ý.** Ví dụ, khi tra "astrology" nó đề xuất bố cục trang bán hàng có mục cảm nhận khách hàng, không hợp. Chỉ lấy những gì khớp với hướng dưới đây, và ghi rõ đã lấy gì trong báo cáo.

## Việc 1. Hoàn thiện PA4 (`pa4.html`, theo lối Ouranic)

Trình tự:
1. Chạy `design:design-critique` trên ảnh PA4 so với ảnh Ouranic, ghi kết quả ngắn vào `docs/thiet_ke/phuong_an/PA4_DANH_GIA.md`.
2. Dùng `superpowers:writing-plans` viết kế hoạch.
3. Làm theo từng mục 1.1 đến 1.9 dưới đây.
4. Kiểm tra theo mục 1.10.

### 1.1 Trang chủ: cuộn được, chuyển động mượt, giống nhịp Ouranic

- Mỗi mục (Lá số Tử Vi, Bát tự, Xem hợp lá số, Thư viện sách) là một màn, xếp dọc. Cuộn chuột hoặc vuốt thì đổi mục, mỗi lần cuộn dừng đúng một mục (`scroll-snap-type: y mandatory`).
- Menu trái tự sáng mục đang xem khi cuộn. Bấm vào menu thì cuộn mượt tới mục đó. Nhãn bên phải ("Luận theo sách…" và số 01, 02…) đổi theo mục.
- Tranh của mục đang xem nằm giữa màn. Tranh của mục kế tiếp ló ra phía dưới, mờ hơn và nhỏ hơn, như ảnh `01_ouranic_trang_chu.png`.
- Chuyển mục: tranh mới trượt lên và rõ dần, tranh cũ mờ đi, khoảng 400–500 ms với easing dạng `cubic-bezier(.2,.7,.2,1)`. Khi người dùng bật giảm chuyển động (`prefers-reduced-motion`) thì đổi tức thì.
- **Hover trên tranh**: tranh phóng nhẹ (khoảng 1.02–1.03), bóng đổ sâu hơn, chữ trên tranh rõ hơn, con trỏ thành bàn tay, trong khoảng 200–250 ms. Có cả trạng thái focus bằng bàn phím tương đương.
- **Bỏ nút "Lập lá số"** dưới tranh. Giống bản gốc, trên tranh ghi tên mục, một phụ đề giãn chữ và một câu mời ngắn. Bấm vào tranh là đi tiếp. Mục chưa có ("Sắp có") thì tranh mờ và không bấm được.
- **Tranh minh họa**:
  - mỗi mục có một ô tranh, đọc từ file `assets/tranh/<muc>.webp` nếu có;
  - nếu chưa có file thì dùng tranh SVG tự vẽ, làm kỹ hơn bản hiện tại: nhiều lớp, có chiều sâu, cùng tông sơn mài và mực;
  - người dùng có thể thay tranh thật sau.
  - Vì cần mở được bằng file://, khi dựng, `build.mjs` nhúng ảnh dưới dạng base64.
- Chân trang và hàng liên kết giữ như hiện tại, nhưng luôn nằm ở đáy màn, không bị phần cuộn che.

### 1.2 Lá số: hiện đủ sao, không cắt chữ (việc lớn nhất, phải nghiên cứu trước khi làm)

**Số liệu.** Mình đã quét 1.500 lá số ngẫu nhiên bằng Nhật Nguyệt, chưa tính ba vòng sao Bác Sĩ, Tràng Sinh, Thái Tuế:
- một cung nhiều nhất có 14 sao;
- 91% số cung có từ 8 sao trở xuống, 99,6% có từ 11 sao trở xuống;
- tạp diệu có thể lên tới 13 sao trong một cung.

Thiết kế phải chịu được trường hợp 14 sao.

**Cách Ouranic làm** (xem `08_ouranic_la_so_du_sao.png`):
- không gập sao;
- sao xếp hai cột sát nhau, tên sao một dòng, độ sáng ghi dòng nhỏ ngay dưới tên;
- màu chữ theo loại sao;
- phông chữ hẹp, đậm vừa, kích thước nhỏ nhưng nét rõ;
- chân ô: ba vòng sao bên trái; can chi đậm và tên cung màu đỏ bên phải.

**Yêu cầu**:
- Trên máy tính, ở khổ 1440 trở lên, không còn "+n", không còn dấu "…" cắt tên sao, không có chữ nào bị che.
- Khi chưa bấm gì, các ô hiện đủ mọi sao.
- Tìm cách cho vừa theo thứ tự ưu tiên sau, mỗi bước đo thật rồi mới đi tiếp:
  1. Xếp sao thành lưới hai cột, mỗi sao chiếm một ô của lưới, độ sáng viết tắt nhỏ ngay sau tên hoặc ở dòng dưới.
  2. Chọn phông chữ hẹp có dấu tiếng Việt chuẩn. Ứng viên: Noto Sans (gần phông của Ouranic nhất), IBM Plex Sans Condensed, Be Vietnam Pro. Dùng `ui-ux-pro-max --domain google-fonts` hoặc `--domain typography` để so, chọn phông rõ nhất ở cỡ 11–12 px.
  3. Nới cột lá số. Ouranic để cột lá số khoảng 760–830 px ở màn 2560 và khoảng 45% bề ngang ở màn 1440. Thử `clamp(600px, 44vw, 860px)`, chiều cao ô theo nội dung, cho phép lá số cao hơn màn hình (cột trái tự cuộn).
  4. Chỉ khi ba bước trên vẫn không đủ cho trường hợp 14 sao thì mới thu cỡ chữ trong ô đó, và không nhỏ hơn 10,5 px.
- Làm một trang thử `docs/thiet_ke/phuong_an/thu_o_cung.html` gồm:
  - 6 lá số "khó" lấy từ lượt quét (những lá số có cung 12–14 sao);
  - lá số mẫu 19/9/1990 20:00 nam;
  - chụp ở 1440, 1920, 2560.
- **Điện thoại** (390 px) vẫn dùng bản đồ thu nhỏ như hiện tại.
- **Tuần, Triệt** phải luôn nằm trong phạm vi lá số. Hiện trên điện thoại nhãn bị đẩy ra ngoài khung. Ở màn hẹp, đặt nhãn đè lên đường biên chung của hai cung, nằm bên trong khung, chữ nền đặc. Kiểm tra với mọi vị trí Tuần, Triệt có thể có (12 cặp cung kề nhau).

### 1.3 Khung, đường kẻ và chữ phải rõ nét hơn

- **Viền ngoài lá số** đậm và nổi hơn: dày 1,5–2 px, màu tương phản với nền ít nhất 3:1, góc bo khoảng 12 px, thêm bóng rất nhẹ cho khối lá số nhô lên khỏi nền.
- **Đường kẻ giữa các ô** 1 px, tương phản với nền ít nhất 2,5:1. Màu đang dùng là `#CDD1D8`, chỉ khoảng 1,6:1, quá nhạt.
- **Chữ trong ô**:
  - tên sao đậm 500–600;
  - không dùng xám nhạt cho chữ cần đọc;
  - mọi chữ cỡ dưới 14 px phải đạt tương phản ít nhất 4,5:1 trên nền ô, kiểm bằng script;
  - can chi và tuổi đại hạn dùng chữ đơn cách nhưng phải đậm hơn hiện tại.

### 1.4 Bấm vào cung: tinh tế hơn, và tương tác chỉ một chiều

- **Giữ** việc làm mờ các cung không liên quan (người dùng thích điểm này). Độ mờ khoảng 0,35–0,45.
- **Cung đang chọn** viền đậm màu mực, dày 2 px.
- **Cung trong tam phương tứ chính** viền xám đậm 1,5 px như Ouranic (`09_ouranic_bam_cung.png`), không viền màu.
- **Đường nối** nét đứt mảnh màu xám, có chấm nhỏ ở hai đầu. Điểm neo vẫn đặt trên mép hướng vào ô giữa để không cắt chữ.
- **Chuyển trạng thái** mờ và rõ dần trong khoảng 150–200 ms, không nhảy cứng.
- **Một chiều**:
  - bấm cung thì khung phải nhảy sang thẻ chủ đề của cung đó và mở phần luận tương ứng;
  - chiều ngược lại phải bỏ: bấm thẻ chủ đề ở khung phải thì chỉ đổi nội dung luận, không chọn cung, không vẽ đường nối, không đổi trạng thái lá số.
  - Hiện trong `paintR()`, đoạn xử lý bấm `data-tab` đang gán `S.sel`. Phải bỏ.
- Bấm lại đúng cung đang chọn, hoặc nhấn Esc, thì bỏ chọn.

### 1.5 Phần luận: chữ dày hơn, văn dài và liền mạch như Ouranic

So hai ảnh `11_ouranic_van_ban_luan.png` và `12_pa4_van_ban_luan.png`.

- **Chữ nội dung**:
  - cỡ 16–17 px, giãn dòng khoảng 1,75;
  - màu gần đen với nền sáng (không dùng xám trung tính nhạt);
  - phông có nét dày hơn: thử Noto Sans 400 hoặc Be Vietnam Pro 400 với màu đậm, chọn bản đọc dễ hơn trên Windows;
  - dòng không dài quá khoảng 80 ký tự.
- **Mỗi phần viết thành đoạn văn**:
  - mở bằng một câu in đậm nêu ý chính;
  - sau đó diễn giải liền mạch bằng các câu nối ("vì vậy", "tuy nhiên", "trong đại hạn này"…);
  - không liệt kê câu rời.
- **Nội dung vẫn là bản mẫu**, nhưng phải dựng sao cho ra đoạn dài như thật. Viết lại bộ ghép câu trong `core.js`, hoặc một bộ ghép riêng cho PA4: gộp tính chất chính tinh, độ sáng, Tứ Hóa, cát tinh, sát tinh, Tuần, Triệt, tam phương và đại hạn hiện tại thành 2–3 đoạn cho mỗi thẻ chủ đề. Giữ dòng ghi chú "Bản mẫu".
- **Ba thẻ** "Điểm mạnh cốt lõi", "Cách quan hệ", "Bài học trưởng thành":
  - mỗi thẻ có biểu tượng nhỏ (SVG, không dùng emoji) và 2–3 câu đầy đủ;
  - viết hoa đầu câu;
  - thẻ "Cách quan hệ" lấy từ cung Nô Bộc và Phu Thê cho hợp nghĩa.
- **Tiêu đề phần** dùng cỡ lớn hơn, có đường kẻ mảnh dưới tiêu đề như Ouranic.
- **Các mục gập** ở cuối giữ nguyên, nhưng nội dung bên trong cũng viết thành câu.
- Dùng `design:ux-copy` để soát chữ trên nút, nhãn, trạng thái trống.

### 1.6 Màn Hỏi AI: làm theo bố cục Ouranic

Xem `04_ouranic_hoi_ai.png`. Bố cục:
- Một khung bo góc chiếm toàn bộ chiều cao còn lại của cột phải.
- Bên trái là cột lịch sử rộng khoảng 280 px, gồm:
  - nút tối "+ Cuộc trò chuyện mới";
  - nhãn "Lịch sử trò chuyện";
  - trạng thái trống "Chưa có cuộc trò chuyện nào".
- Bên phải là vùng trò chuyện. Khi trống, ở giữa có:
  - một biểu tượng vòng tròn nét vẽ tay (SVG);
  - tiêu đề "Hỏi thêm về lá số này";
  - một câu mô tả;
  - 3 câu hỏi gợi ý dạng nút.
- Ô nhập dính ở đáy.
- Khi đang mở Hỏi AI thì ẩn hàng thẻ chủ đề.

Không có tường thu phí. Gửi tin thì hiện câu trả lời giả "Phần trò chuyện chưa nối" và lưu cuộc trò chuyện vào lịch sử (localStorage, có try/catch), để thấy được luồng dùng.

### 1.7 Làm lại giao diện tối

Giao diện tối hiện tại gây đau mắt. Trước khi làm, tra `ui-ux-pro-max`:
- `"dark mode contrast" --domain ux`;
- mục `color-dark-mode` và `color-accessible-pairs` trong `references/quick-reference.md`.

Hướng làm:
- **Nền** xám than ngả ấm hoặc ngả lam rất nhẹ, khoảng `#16181C`–`#1B1D21`, không đen tuyệt đối.
- **Bề mặt nổi** (thẻ, ô lá số) sáng hơn nền một bậc.
- **Chữ chính** trắng ngà khoảng `#E6E4DF`, không trắng tuyệt đối. Chữ phụ đạt tương phản ít nhất 4,5:1.
- **Màu nhấn** giảm độ bão hòa so với bản sáng: đỏ, xanh và màu Tứ Hóa đều dịu đi nhưng vẫn đạt 4,5:1 khi dùng làm chữ.
- **Đường kẻ ô lá số** rõ nhưng không chói.
- **Tránh** mảng màu bão hòa lớn và chữ nhỏ màu đỏ tươi trên nền tối.

### 1.8 Thêm theme thứ ba: Ấm

Người dùng muốn tông ấm như PA1, tham khảo `13_tham_khao_mau_am.png`. Cụ thể:
- nền kem rất nhạt, có thể nhạt hơn ảnh;
- chữ đậm màu để dễ đọc.
- Bản A cũ bị bỏ vì vàng quá trông giả, nên nền phải gần trắng: màu ấm chỉ nằm ở nền.

Bảng khởi điểm, mình đã đo tương phản với nền `#FBF8F1` / nền phụ `#F3EDE1` / thẻ `#FFFFFF`:

| Biến | Giá trị | Dùng cho | Tương phản |
|---|---|---|---|
| `--bg` | `#FBF8F1` | nền trang | |
| `--soft` | `#F3EDE1` | nền nhóm nút, thẻ phụ | |
| `--paper` | `#FFFFFF` (có thể `#FFFDF8`) | ô lá số, thẻ | |
| `--ink` | `#1E2420` | chữ chính | 14,9 : 1 |
| `--ink2` | `#46413A` | chữ phụ | 9,5 : 1 |
| `--ink3` | `#6B645A` | chú thích nhỏ | 5,5 : 1 (5,0 trên `--soft`) |
| `--son` | `#A3302A` | Mệnh, tên cung, sát tinh | 6,6 : 1 |
| `--green` | `#1D6A4C` | điểm nhấn, đại hạn đang chọn | 6,2 : 1 |
| `--blue` | `#2B5A94` | cát tinh, lưu niên | 6,6 : 1 |
| `--purple` | `#6E3A8E` | Hóa Quyền, nhóm sao tím | 7,5 : 1 |
| `--rule` | `#E4DCCD` | vạch chia mảnh, không mang nghĩa | 1,3 : 1 |
| đường ô lá số | cần đậm hơn `#BDB2A0` (mới 2,0 : 1) | | phải đạt ≥ 2,5 : 1 |

Cách làm:
- Dùng skill `design-system` dựng ba tầng biến: màu gốc, biến theo vai trò, biến cho thành phần. Ba theme Sáng, Ấm, Tối chỉ khác nhau ở tầng gốc và tầng vai trò. Không viết mã màu cứng trong phần thành phần.
- Viết script nhỏ `docs/thiet_ke/phuong_an/nguon/kiem_tuong_phan.mjs`, đo mọi cặp chữ trên nền của cả ba theme. Chạy script trước khi báo xong.
- Bộ chọn theme: đổi nút "Giao diện tối" ở góc trên thành một menu nhỏ ba lựa chọn Sáng, Ấm, Tối, lưu lựa chọn vào localStorage.

### 1.9 Điện thoại

- Giữ bản điện thoại vừa làm: bản đồ thu nhỏ, thẻ chi tiết cung dưới bản đồ, hàng thẻ trượt ngang.
- Sửa lỗi Tuần, Triệt như mục 1.2.
- Áp dụng cả ba theme.
- Vùng chạm tối thiểu 44 × 44 px (tra `ui-ux-pro-max`, mục Touch & Interaction).
- Mọi thay đổi cho máy tính không được làm hỏng điện thoại, và ngược lại.

### 1.10 Kiểm tra trước khi báo xong (`superpowers:verification-before-completion`)

- Chụp màn hình bằng Playwright, mỗi lần chụp chờ phông chữ tải xong:
  - các khổ 390, 1440, 1920, 2560;
  - cả ba theme;
  - các trạng thái: trang chủ (mục 1 và mục 2 sau khi cuộn), trang nhập, lá số chưa chọn, lá số đã chọn cung Mệnh, lá số đang xem đại hạn, thẻ Tổng quan, thẻ Sự nghiệp, Hỏi AI.
- Lưu ảnh vào `docs/thiet_ke/phuong_an/anh/pa4v2_*.png`.
- Chạy `design:accessibility-review` trên PA4. Chạy script kiểm tương phản. Kiểm điều hướng bằng bàn phím: Tab đi qua các ô cung, Enter chọn cung, Esc bỏ chọn.
- So điểm ảnh PA1 đến PA3 trước và sau, phải trùng nhau.
- Ghi báo cáo `docs/thiet_ke/phuong_an/PA4_BAO_CAO.md` gồm:
  - đã sửa gì theo từng mục 1.1–1.9;
  - đã lấy gì từ skill nào;
  - còn gì chưa làm được và lý do.

## Việc 2. Lên ý tưởng làm lại PA1, cho website nhiều môn

> **Đã thay (27/11/2026, tối):** mục Việc 2 dưới đây không còn hiệu lực. Làm theo `docs/thiet_ke/YEU_CAU_VIEC2.md`.

**Lý do.** Website không chỉ có Tử Vi: Bát tự sắp vào, sau còn Xem hợp lá số, Thư viện sách, và có thể các môn khác. PA1 hiện được thiết kế như một trang lá số Tử Vi đơn lẻ, và giao diện vẫn chưa thật tốt.

**Việc 2 chỉ làm đến bước đề xuất rồi dừng lại cho người dùng chọn.** Không dựng bản hoàn chỉnh.

Trình tự:
1. **Đánh giá PA1 hiện tại** bằng `design:design-critique`: điểm nào giữ (khung giải thích đứng cạnh lá số, thước vận gắn dưới lá số, giao diện tối sơn mài…), điểm nào hỏng. Ghi vào `docs/thiet_ke/phuong_an/PA1_DANH_GIA.md`.
2. **Dựng khung thông tin cho cả trang web** (sơ đồ trang). Gồm:
   - trang chủ;
   - trang của từng môn, mỗi môn có trang nhập và trang kết quả;
   - trang thư viện;
   - trang giới thiệu phương pháp và nguồn sách;
   - phần chung giữa các môn: thanh đầu, cách chọn môn, danh sách lá số đã lập, bộ chọn theme, Hỏi AI.

   Xác định cái gì dùng chung (khung trang, bộ biến thiết kế, thành phần) và cái gì riêng từng môn (lá số 12 cung của Tử Vi, bảng tứ trụ và đại vận của Bát tự).
3. **Chạy `ui-ux-pro-max --design-system`** với vài truy vấn hợp hướng. Ví dụ:
   - "Vietnamese astrology reading editorial warm";
   - "classical knowledge reading tool";
   - "personal divination library".

   Chỉ giữ phần hợp, ghi rõ đã lấy gì.
4. **Đề xuất 2–3 hướng** cho PA1 mới. Mỗi hướng gồm:
   - một đoạn mô tả;
   - bảng màu cho cả ba theme Sáng, Ấm, Tối, đã đo tương phản;
   - phông chữ;
   - nguyên tắc bố cục;
   - khung ASCII cho trang chủ và trang kết quả.

   Gợi ý để cân nhắc, không bắt buộc:
   - một hướng giữ tinh thần mực son trên giấy và sơn mài của PA1 nhưng gọn hơn;
   - một hướng biên tập kiểu sách, gần PA2;
   - một hướng giữa PA1 và PA4.

   Dùng `frontend-design` để tránh lối mẫu đại trà.
5. **Dựng mẫu thô cho từng hướng**: một file HTML mỗi hướng, đặt ở `docs/thiet_ke/phuong_an/pa1v2_huong_<x>.html`. Mỗi file gồm:
   - trang chủ có ít nhất hai môn;
   - trang lá số Tử Vi (dùng lại `core.js`);
   - một trang Bát tự dạng khung, dùng tứ trụ có sẵn trong `core.js` (`m.tuTru`) làm dữ liệu mẫu, không gọi bộ luận Bát tự;
   - đủ ba theme.
6. **Chụp ảnh** từng hướng ở 1440 và 390. Viết `docs/thiet_ke/phuong_an/PA1V2_DE_XUAT.md`, tóm mỗi hướng trong vài dòng kèm ảnh và hướng mình khuyên chọn. Sau đó **dừng lại**.

## Thứ tự làm và báo cáo

1. Làm Việc 1 trước. Xong thì báo lại kèm ảnh, rồi mới sang Việc 2.
2. Mỗi phiên làm xong thì cập nhật `PLAN.md`: đã làm gì, còn gì, file nào mới.
3. Chỗ nào phải đoán ý người dùng thì ghi vào cuối báo cáo dưới mục "Cần người dùng quyết". Không tự quyết những gì thuộc về sở thích của người dùng.
