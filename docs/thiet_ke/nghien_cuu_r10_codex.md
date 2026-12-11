# R10 · Chiều sâu và cách đổ màu của Vấn Thiên Các

**Đề xuất** — Giữ bảng màu Lam Ngọc Yên Vũ và Huyền Dạ Tinh Hà Tối v2. Tạo chiều sâu bằng nền có sáng tối ở hai biên, bề mặt đọc rõ hơn nền và một lớp nổi dành cho điều khiển quan trọng. Dùng Hổ Phách ở đường chỉ, nét đồ hình và nút chính đã chốt của chế độ Tối. Các lựa chọn thường ngày dùng lam, còn Chu Sa dành cho ấn, Mệnh, Nhật chủ và cảnh báo.

Bản dựng thử dùng DOM thật của bản dựng cục bộ ở mốc `72defbe` và bản HTML ngoại tuyến R8. Hai phía trong mỗi ảnh dùng cùng nội dung, chế độ, khổ màn và vị trí cuộn tương ứng. Chỉ thêm CSS trong phiên Chromium. Lá số đều là hồ sơ giả chuẩn. Nghiên cứu thực hiện độc lập với R9.

## 1. Kiểm toán bảy nhóm màn hình

Mình chụp 50 trạng thái hiện trạng, gồm 25 cảnh ở cả Sáng và Tối tại 1.680 px. Hai bảng kiểm ảnh giữ các cảnh đại diện. [Kiểm toán Sáng](anh_mau_lam_ngoc/r10_codex/00-kiem-toan-sang-1920.jpg) · [Kiểm toán Tối](anh_mau_lam_ngoc/r10_codex/00-kiem-toan-toi-1920.jpg).

| Nhóm | Quan sát từ ảnh và DOM | Hướng xử lý |
|---|---|---|
| 1. Trang chủ | Hero đã có sáng tối, tranh và tâm đồ hình. Từ Song Quyển trở xuống, nền tiếp tục phẳng trên cả hai khoảng biên, thẻ sách và ba tiện ích gần như cùng một cao độ. Nhật lịch và thẻ con giáp có nhịp nội dung riêng nhưng thiếu chuyển sắc ở điểm giao. | Giữ Hero như mốc đậm nhất. Tăng độ nổi ở Song Quyển, đổi hướng sáng ở Nhật lịch, giảm vân ở vùng lật thẻ. Giữ cả hai biên và kết thúc bằng nền chân trang trầm. |
| 2. Tử Vi | Lá mẫu và bàn 12 cung có phân cấp dữ liệu rõ. Khi xuống bài luận, nền ngoài tờ sách gần đồng sắc với nền trang. Trên web cục bộ mục lục Đọc liền đã xếp dọc. Trong HTML R8, từ khổ 1.120 px đã thử, mục lục rơi vào lưới 42 cột và cắt nhãn. Popover sao và phóng to đang dùng hai lớp phủ khác nhau. | Dành nền giấy sáng hơn tờ nền. Ghi quy tắc mục lục Đọc liền tách hẳn tab ngang, khóa ở một cột trên máy tính. Giữ ngăn sao đáy và giữ vùng thao tác của phóng to. |
| 3. Bát Tự | Lá mẫu và bốn trụ đã phân biệt Ngũ hành tốt. Sau bàn trụ, Ngũ hành và Thước vận có khung khá gần mức nổi của Bài luận. Trong Bài nền, đang luận, đã xong và lỗi, có chữ giải thích trạng thái, nhưng sắc Hổ Phách ở Tối dễ trở thành màu mặc định cho nhiều tín hiệu phụ. | Nâng bàn trụ khỏi nền, để Thước vận lùi một bậc. Dùng lam cho tiến độ, trạng thái đang chạy kèm số chương, và Chu Sa cho lỗi. Giữ lời giải thích và lối đọc Bài nền. Cảnh đang luận và lỗi kiểm bằng dữ liệu giả lập, quy tắc tạm dừng được rà cùng luồng hiện có. |
| 4. Lịch vạn niên | Lịch ngày có canh giờ hiện tại rõ. Lịch tháng và Đổi ngày nằm trên bề mặt gần cùng sắc với dải đầu trang, đường chủ yếu đến từ viền. | Dùng một mặt đọc liên tục cho lịch và một mặt nổi cho khối Đổi ngày. Ngày hôm nay, ngày được chọn và giờ Hoàng đạo cần các dấu khác nhau. |
| 5. Chọn ngày tốt và Xem tuổi | Chọn ngày tốt có lớp vàng nhạt trên nền bộ lọc, nền nút đang chọn và nhiều huy hiệu tròn. Xem tuổi thêm sắc vàng ở đầu thẻ và ở biểu tượng, làm bảng tra khó phân biệt ưu tiên giữa nút và kết quả. Mức Nên tránh đang có nhãn chữ và vạch Chu Sa, cần giữ. | Nền bộ lọc làm như mặt gốm, ô nhập sáng hơn một bậc. Trạng thái chọn có mặt lam và vạch nhận biết. Dùng màu mực cho can chi, giữ màu có nghĩa ở từng mức kết quả. |
| 6. Hồ sơ và Phương pháp | Hồ sơ gồm nhiều ô riêng, thanh hoàn tác và trạng thái rỗng đã có. Khi tất cả cùng nổi, tìm kiếm và mục hoàn tác khó nổi đúng lúc. Phương pháp là trang đọc dài nên viền từng khối dễ chia bài thành nhiều mảnh. | Một mặt chung cho danh sách, ô tìm như một lớp lồng. Chỉ nâng thanh hoàn tác lúc hiện. Phương pháp giữ một tờ đọc, mục phân bằng đường mảnh. |
| 7. Cổng vào, trang hệ thống, ngăn công cụ và chân trang | Cổng vào, 404 và lỗi trang kết quả đã có thẻ và lối thoát. Màn thưa nội dung có khoảng trống lớn. Ngăn công cụ có nhóm nút rõ, nhưng nhiều lớp viền cùng độ đậm. Chân trang có thông tin cần thiết và ngắt khá đột ngột với nền trên. | Đặt vùng sáng dưới thẻ hệ thống, dành nền nổi nhất cho ngăn đang mở và hộp Chia sẻ. Giảm viền trang trí trong ngăn. Dùng một dải chuyển trầm ở chân trang. Trang lỗi gốc được rà mã và bố cục dùng chung, chưa gây lỗi gốc để chụp riêng. |

### Tái hiện lỗi mục lục Đọc liền

- Tại **1.060 px**, HTML ngoại tuyến dùng flex dọc và không tràn. Tại **1.120, 1.440, 1.680, 1.920 px**, nó dùng grid 42 cột. Tại 1.920 px, mục lục rộng 194 px tính theo `clientWidth`, nội dung rộng 272 px và nút hẹp nhất còn 30 px.
- CSS cho `.tabs.tabs-2h.tabs-tv` định lưới ngang 42 cột ở khổ lớn. CSS Đọc liền đặt flex dọc với cùng mức ưu tiên. Trình xuất HTML hiện gộp CSS theo tên tệp trong `.next/static`, vì vậy kết quả có thể đổi theo thứ tự tải. R11 cần giới hạn lưới 42 cột vào chế độ từng cung, đồng thời dùng thứ tự CSS của trang thật khi đóng gói HTML. Kiểm cả hai đầu ra, tại 1.059, 1.060, 1.119, 1.120 px và các khổ lớn.
- Bản dựng định rõ một cột và bỏ `grid-column: span …` ở nút mục lục. Vùng trong của cột mới là **240 px**, nội dung cũng **240 px**, nút hẹp nhất **224 px**. Tại 390 px dải chương vẫn cuộn ngang bên trong và không kéo tràn trang.

## 2. Sáu tham chiếu độc lập

| Tham chiếu | Quan sát và điều áp dụng vào Vấn Thiên Các |
|---|---|
| *Mountain Market, Clearing Mist*, Hạ Khuê | Nét mực đậm và vùng sương nhạt tạo khoảng cách mà vẫn liền một cảnh. Ứng dụng bằng biên có quầng chênh độ sáng, giảm nét dần trước vùng chữ. [The Met](https://www.metmuseum.org/art/collection/search/36005) |
| *Giới Tử Viên Họa Truyện* | Bản khắc nhiều màu tổ chức họa pháp thành các ví dụ riêng. Từ cách chia lớp của bản in, dùng một mặt tờ sách chung với vạch nhỏ ở điểm đổi mục. [Library of Congress](https://www.loc.gov/resource/gdcwdl.wdl_13536/?sp=1&st=gallery) |
| Gốm men Long Tuyền đời Tống | Chiếc bát ít trang trí giúp bề mặt xanh ngọc và ánh men phát huy vai trò chính. Áp dụng bằng mặt thẻ đổi sáng rất nhẹ, cạnh và bóng tiếp xúc rõ hơn hoa văn. [Smithsonian National Museum of Asian Art](https://asia.si.edu/explore-art-culture/collections/search/edanmdm:fsg_F1935.3/) |
| Triển lãm số *Up the River During Qingming* | Cố Cung dùng một dải trình chiếu liền để tạo trải nghiệm lần theo trường quyển. Trên web, một trục rộng nhất cho nội dung chính, và đoạn sáng tối khác nhau để báo chuyển mục. [National Palace Museum](https://theme.npm.edu.tw/exh107/uptheriver/en/page-1.html) |
| IBM Carbon | Mỗi lớp có màu nền, ô nhập, viền và trạng thái phù hợp với lớp đó. Tối nâng mặt tương tác bằng độ sáng. Dùng nguyên tắc này để tránh một biến màu đổ cho mọi thẻ, nút và bảng. [Carbon Design System](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines) |
| GOV.UK Design System | Màu lấy nét có vai trò riêng và có đường nhận biết bằng bàn phím. Vấn Thiên Các dùng đường viền lệch 2 px với màu lam đủ tương phản, cùng vạch chọn và chữ đậm để trạng thái có nhiều tín hiệu. [GOV.UK Design System](https://design-system.service.gov.uk/get-started/focus-states/) |

Các ảnh dựng dùng đồ hình và tài sản sẵn có của Vấn Thiên Các. Tỷ lệ **60–30–10** bên dưới là quy tắc bố cục đề xuất cho dự án, dùng để rà độ nặng của từng màn hình, không phải số đo từ sáu tham chiếu.

## 3. Chiều sâu và khoảng trống hai biên

- **Nền chiếm khoảng 60% cảm nhận thị giác.** Bắt đầu bằng `#E4EFF4` / `#0D141C`, đậm dần ở mép về `#CCDFEB` / `#08111B`. Trục giữa sáng hơn theo từng dải, hướng sáng đổi ở Nhật lịch và con giáp. Giữ mặt đọc yên để mắt theo được chữ dài.
- **Bề mặt nội dung khoảng 30%.** Lớp thường dùng `#F5FAFC` / `#131D28`, mặt nâng dùng `#FFFFFF` / `#1A2938`, mặt chìm dùng `#E9F2F6` / `#111A24`. Sáng có bóng tiếp xúc nhẹ dưới thẻ. Tối nâng độ sáng ở cạnh và bề mặt, bóng sâu chỉ dùng ở thẻ nổi và ngăn kéo.
- **Tín hiệu mạnh tối đa khoảng 10%.** Gồm nút chính, Hổ Phách trên vài nét dẫn, ấn và các trạng thái có nghĩa. Trang tra cứu dùng nhấn nhỏ ở lọc đang chọn, để kết quả thuận hoặc nên tránh đủ khác biệt. Không áp tỷ lệ kiểu đếm pixel lên trang bàn lá số.
- **Hai biên ở 1.440–1.920 px.** Khối Trang chủ rộng 1.240 px, nên tại 1.920 px còn khoảng 340 px mỗi bên. Mẫu thử dùng vân cong bằng CSS rộng tối đa 230 px, cường độ bên phải gần một nửa bên trái. Ở 1.440 px, vân phải mờ trước mép thẻ hoặc giảm ngay cùng bề rộng biên. Khu đọc và tiện ích dùng dải lam loang, biểu đồ giữ phông sạch. Không có thêm yêu cầu ảnh, không đặt chữ hoặc nút vào vùng vân.
- **390 px và A4.** Gỡ vân mép trên khổ hẹp, chỉ giữ chênh mặt và đường viền cần thiết. Ở 390 px, chia sáu việc thành hai cột và giữ nút cao 50 px. Dưới 360 px, trả về một cột. Ở A4 đưa toàn bộ lớp trang trí màn hình về `@media screen`, giữ nền trắng, độ tương phản chữ, lề in và cách ngắt trang hiện hành. R11 đo lại mốc Tử Vi dưới 40 trang và độ rõ ở bản in xám.

## 4. Quy tắc đổ màu theo vai trò

| Vai trò | Sáng | Tối | Quy tắc sử dụng |
|---|---|---|---|
| Nền và dải mục | `#E4EFF4`, ánh `#EDF5F8` | `#0D141C`, ánh `#182737` | Giữ trục đọc. Dải đổi sáng khi chuyển nhiệm vụ. |
| Tờ sách, thẻ, bảng | `#F5FAFC`, mặt nâng `#FFFFFF` | `#131D28`, mặt nâng `#1A2938` | Mỗi nhóm dữ liệu chính có một mặt. Dùng đường mảnh cho hàng bảng. |
| Nút chính | Lam Khổng Tước `#134057` | Hổ Phách `#D8B46A`, chữ `#0D141C` | Một hành động chính trong mỗi ngữ cảnh. Ưu tiên màu nút đã chốt qua R1. |
| Nút phụ, ô nhập, select | Mặt cao, viền `#557786` | Mặt cao, viền `#6E8EA4` | Hover đổi độ sáng một bậc. Focus giữ vòng 2 px lệch 2 px. |
| Lựa chọn và chương đang đọc | Nền `#D7EAF2`, chữ `#0F3145`, vạch `#1F647D` | Nền `#213849`, chữ `#D5EAF5`, vạch `#9AC8DA` | Giữ `aria-pressed` hoặc `aria-selected`, chữ đậm và vạch nhận biết. |
| Huy hiệu và chip | Mặt chìm, chữ mực | Mặt chìm, chữ sáng | Dùng Ngũ hành trong dữ liệu Ngũ hành. Mức kết quả có tên, chữ và dấu. |
| Chỉ kim và cảnh báo | Hổ Phách `#C08E40`, Chu Sa `#A62B20` | Giữ biến Tối v2 và Chu Sa sáng tương ứng | Chỉ kim ở viền mảnh, nét đồ hình và dấu ngắt. Nền vàng nhạt có nghĩa ở cảnh báo cần chú ý, như đổi múi giờ lịch sử. |

Đã đo **9 cặp mỗi chế độ** từ màu thực của mẫu trong Chromium. Cặp chữ thấp nhất là **6,68:1 Sáng** và **5,67:1 Tối**. Viền điều khiển thấp nhất **4,81:1 Sáng** và **4,28:1 Tối**. Vạch chọn và vòng focus đạt từ **5,33:1 Sáng** và **6,75:1 Tối**. So với ngưỡng AA, mẫu này qua các cặp đã đo. R11 cần đo lại trên nền có gradient, ở mọi trạng thái và trong WebKit. [WCAG về tương phản chữ](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG về tương phản điều khiển](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## 5. Tiểu tiết và thứ tự đề xuất cho R11

1. **Mục lục Tử Vi.** Chốt điều kiện hiển thị một cột và kiểm lại mục đang đọc, kích thước nút tối thiểu 44 px, Tab, Escape và vị trí dính. Thử cả Next.js và tệp HTML. Danh sách 13 chương phải nhìn được bằng cuộn dọc, không để lại CSS span của tab ngang.
2. **Bộ lọc và huy hiệu.** Chuyển phiếu Chọn ngày tốt và Xem tuổi sang mặt gốm. Nút trạng thái chọn không dùng vàng pha loãng. Dấu Chọn ngày hiện tại, Hoàng đạo, Thuận và Nên tránh giữ tên rõ ràng, can chi dùng màu mực ở chỗ không mang ngũ hành.
3. **Trụ, lá mẫu và bề mặt.** Dừng vân bên ngoài khung lá số. Tách nhẹ viền và bóng tiếp xúc giữa lá mẫu, bàn thật và thẻ giải nghĩa. Bàn Bát Tự giữ các đường nối có kiểu nét riêng, trụ Ngày đóng vạch Chu Sa và Hải Lam của hành Thủy vẫn phân biệt được ở Tối.
4. **Biểu mẫu.** Dùng một độ cong 6 px cho ô và nút phụ trong phiếu. Giữ mũi tên chọn đủ rõ, vùng chạm tối thiểu 44 px, ô gõ chữ trên điện thoại từ 16 px. Focus và lỗi có hai mã khác nhau. Cảnh báo múi giờ có viền Hổ Phách, tiêu điểm chuyển về trường liên quan sau chỉnh sửa.
5. **Tấm đọc và chữ nhỏ.** Dùng một mặt cho bài luận, vạch Lam Ngọc ở tóm tắt. Nhãn tuổi, Tiểu hạn, nhãn sao, nhãn căn cứ phụ và chân trang dùng chữ phụ đủ tương phản. Hoa văn dành cho mép, không áp độ mờ lên các nhãn này.
6. **Ngăn kéo, trạng thái và chân trang.** Ngăn công cụ cao hơn nền, chia nhóm bằng khoảng cách. Chia sẻ phải mở lên trên, Escape gỡ đúng lớp. Trong Bát Tự, tiến độ là lam, tạm dừng giữ số chương, lỗi là Chu Sa và luôn có nút thử lại. Chân trang trầm, giữ trọn liên kết và dòng phiên bản.

Mình đề xuất R11 chốt **mục lục và bộ lọc trước**, rồi bật các lớp nền cho Trang chủ và hai trang chuyên môn. Nếu muốn thiên về vẻ yên hơn, giảm vân hai biên khoảng một nửa so với ảnh Song Quyển, giữ nguyên khác biệt sáng tối của nền và các bề mặt.

## 6. Bộ ảnh đối chứng và kết quả kiểm

Trong mỗi ảnh, **Hiện trạng** ở trên, **Đề xuất R10** ở dưới. Mỗi vùng desktop rộng **1.920 px**. Bộ gồm **14 ảnh đối chứng desktop**, **2 ảnh đối chứng điện thoại** và **2 bảng ảnh kiểm toán**.

| Màn hình | Sáng 1.920 px | Tối 1.920 px |
|---|---|---|
| Trang chủ · Song Quyển và tiện ích | [Sáng](anh_mau_lam_ngoc/r10_codex/01-song-quyen-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/01-song-quyen-toi-1920.png) |
| Trang chủ · Nhật lịch và con giáp | [Sáng](anh_mau_lam_ngoc/r10_codex/02-nhat-lich-con-giap-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/02-nhat-lich-con-giap-toi-1920.png) |
| Bàn 12 cung Tử Vi | [Sáng](anh_mau_lam_ngoc/r10_codex/03-ban-tu-vi-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/03-ban-tu-vi-toi-1920.png) |
| Tử Vi Đọc liền trên HTML ngoại tuyến | [Sáng](anh_mau_lam_ngoc/r10_codex/04-tu-vi-doc-lien-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/04-tu-vi-doc-lien-toi-1920.png) |
| Bàn bốn trụ Bát Tự | [Sáng](anh_mau_lam_ngoc/r10_codex/05-bat-tu-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/05-bat-tu-toi-1920.png) |
| Chọn ngày tốt | [Sáng](anh_mau_lam_ngoc/r10_codex/06-chon-ngay-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/06-chon-ngay-toi-1920.png) |
| Xem tuổi | [Sáng](anh_mau_lam_ngoc/r10_codex/07-xem-tuoi-sang-1920.png) | [Tối](anh_mau_lam_ngoc/r10_codex/07-xem-tuoi-toi-1920.png) |

[Chọn ngày tốt Sáng ở 390 px](anh_mau_lam_ngoc/r10_codex/06-chon-ngay-sang-390.png) · [Tử Vi Đọc liền Tối ở 390 px](anh_mau_lam_ngoc/r10_codex/04-tu-vi-doc-lien-toi-390.png).

Kiểm cục bộ đạt **16/16 cảnh mẫu không tràn trang**. Mục lục ngoại tuyến sau chỉnh thử đạt **8/8 tổ hợp**, gồm 1.060, 1.120, 1.440 và 1.920 px ở cả hai chế độ. Các số đo này thuộc mô hình nghiên cứu. Phép kiểm tương tác, WebKit, in A4 và tải trang sau khi thi công cần chạy lại trên bản R11.
