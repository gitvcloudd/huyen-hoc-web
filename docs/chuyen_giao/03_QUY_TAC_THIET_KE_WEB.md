# 03. Quy tắc thiết kế web

Tài liệu này gom các nguyên tắc đã chốt qua PA4 (Tử Vi) và Việc 2 (Bát tự, khung chung) thành một chỗ, để mọi trang mới làm theo cùng một kiểu. **Chi tiết kỹ thuật vẫn nằm ở `docs/thiet_ke/YEU_CAU_VIEC2.md`** (đang thực hiện) và `docs/thiet_ke/YEU_CAU_PA4.md`. Tệp này không thay hai tệp đó, mà nói phần chung và phần lâu dài.

## 1. Tinh thần

- **Lá số là trung tâm, bài luận là thứ người ta đọc lâu nhất.** Lá số phải đẹp, rõ, bấm được; bài phải dễ đọc như sách tốt.
- **Yên tĩnh, có chiều sâu.** Không hiệu ứng ồn, không màu rực vô nghĩa, không biểu tượng huyền bí kiểu chợ. Cảm giác của một cuốn sách in đẹp.
- **Tử Vi tiết chế, Bát tự giàu màu.** Tử Vi theo tinh thần Ouranic: mực, giấy, một điểm nhấn. Bát tự dùng năm màu ngũ hành làm bảng màu chính. Cả hai dùng chung theme, phông, khung trang.
- **Màu luôn có nghĩa.** Mỗi màu trên trang Bát tự là một hành; đỏ chỉ có nghĩa là Hỏa. Không tô màu đoạn văn, nút chính, tab chương. Không tô tốt xấu theo điểm máy.
- **Không giấu căn cứ, không ép người ta đọc căn cứ.** Tab "Đọc bài" chỉ có văn; tab "Xem căn cứ" có thêm lý pháp bên cạnh, không chen vào câu.

## 2. Đã chốt, không thiết kế lại

| Mảng | Chốt | Nguồn |
|---|---|---|
| Giao diện | Sáng Lam Ngọc Yên Vũ, Tối Huyền Dạ Tinh Hà | `alt-theme.css` |
| Phông | Be Vietnam Pro (chữ), Tinos (tiêu đề, chính tinh), IBM Plex Mono (số và mốc thời gian), Noto Serif SC (chữ Hán). Các phông tự chứa. | Lam Ngọc |
| Khung trang kết quả | Thanh đầu 1 hàng 54 px có thời điểm xem; khay lá số trái (Tử Vi ~38/62 ở 1440 px), khung phân tích phải; ⤢ mở rộng, ⤓ tải và in | PA4, Việc 1 |
| Điện thoại | Ba tab Lá số / Luận giải / Hỏi AI, mặc định Luận giải | PA4 |
| Trang chủ | Thiên Bàn bốn vòng, dải tiết khí neo đáy màn đầu, Song Quyển, nhật lịch và thẻ con giáp | Kế hoạch Lam Ngọc R11 |
| Lá số Tử Vi | Một bản vẽ gốc, thu phóng đều | PA4 |
| Bát tự | Bàn tứ trụ, ô can chi kiểu tuvicac, đường nối dây ngoặc màu theo hành hợp thành, vòng ngũ hành, thước vận ba tầng | `YEU_CAU_VIEC2.md` mục 5–8 |
| Căn cứ | Hai tab Đọc bài / Xem căn cứ; tương tác hai chiều | `YEU_CAU_VIEC2.md` mục 9–10 |
| Hồ sơ | Một hồ sơ chung cho mọi môn, công tắc đổi môn trên thanh đầu | `YEU_CAU_VIEC2.md` mục 4 |

Trên nhánh Lam Ngọc, vùng đọc sáng ở giữa và sâu nhẹ về hai bên. Vân mây và tinh đồ ở biên chỉ hiện từ 1.280 px. Trang chủ Sáng có dải Nhật lịch và chân trang màu mực lam, xen với các thẻ sứ sáng. Sắc lam đánh dấu mục đang chọn, kim dùng cho đường chỉ mảnh và các chi tiết Hoàng đạo, Chu Sa dùng cho dấu triện và cảnh báo. Mục lục Đọc liền dùng một cột từ 1.059 px ở cả hai môn. [Đặc tả R11](../thiet_ke/KE_HOACH_R11_THI_CONG.md).

**Đã thay ở R12 theo yêu cầu trực tiếp ngày 08/12/2026:** trục toàn trang khóa `1260px`, lá số Tử Vi `1060px`, khay Bát Tự `1080px`; năm màu hành áp dụng cho cả chính tinh, phụ tinh và lưu tinh. Thiên Bàn trang chủ dùng vành lam đặc với chữ Triện vàng, tâm sứ và nút kim khí 28 px có vùng chạm 44 px. Ô giữa lá số dùng Mệnh Điệp ba tầng; chữ Hán trang trí trên công cụ được thay bằng SVG hoặc nhãn Việt. Giữ chuyển động đầy đủ khi cho phép, dùng CSS timeline và cơ chế dự phòng, luôn hiện nội dung khi in hoặc giảm chuyển động. [Đặc tả R12](../thiet_ke/KE_HOACH_R12_THI_CONG.md) và [biên bản chờ Antigravity rà soát](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).

Muốn đổi một dòng trong bảng này: viết đề xuất vào `docs/de_xuat/`, kèm ảnh trước và sau, chờ người dùng duyệt.

## 3. Bộ biến và thành phần

**R13 đã thay theo chỉ định 10/12/2026:** Thiên Bàn dùng hai tầng kính Lam Băng Tinh Hà theo các stop/opacity trong đặc tả R13, thay vành lam đặc R12; tâm tròn cả mobile, chuyển ba mặt lịch, bỏ vòng Thiên Can và nút dừng rời. Chữ Triện và linh thú quay đồng bộ 220s, dừng khi tương tác. Huy hiệu cư Thân viết đầy đủ, bỏ M thừa cạnh tiêu đề Mệnh; màu Can và Chi trong Mệnh Điệp độc lập. Xem tuổi xếp ba thẻ trên, thẻ xông đất toàn hàng dưới; sáu nét Nhật chủ xếp 3×2 trên desktop. Chờ Antigravity duyệt mỹ thuật cuối theo [biên bản R13](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).

- **Mọi màu, cỡ, khoảng cách lấy từ bộ biến** (`--paper`, `--ink`, `--ink2`, `--accent`, bậc ngũ hành `--moc-dam`…). Không viết mã màu trực tiếp trong thành phần.
- Tên biến theo ba tầng: gốc (giá trị) → nghĩa (`--chu-phu`, `--nen-khay`) → thành phần (`--o-can-vien`). Thành phần chỉ dùng tầng nghĩa và tầng thành phần.
- **Một thành phần một việc**, dùng lại cho mọi môn: `ThanhDau`, `KhayLaSo`, `KhungLuan`, `TabChuong`, `DoanLuan`, `OCanCu`, `ChipCanCu`, `TheThoiDiem`, `TrangThaiDangLuan`, `TrangThaiLoi`. Môn mới thì viết phần lá số riêng, còn lại dùng chung.
- **Kích thước trong khay theo bề ngang khay** (container query), không theo bề ngang màn.
- Thêm thành phần mới thì ghi vào `docs/thiet_ke/THANH_PHAN.md` (tên, việc, biến dùng, trạng thái).

## 4. Chữ trên giao diện

- **Mọi chữ người đọc thấy theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md`**, kể cả tên tab, nút, thông báo lỗi, chú thích.
- Nhãn tab cung Tử Vi dùng bảng ở `05` mục 4. Thay "Ra ngoài" và các nhãn dịch máy.
- Chữ giao diện để trong **một tệp chữ** (`web/src/chu/vi.ts` hoặc tương tự), không rải trong thành phần. Soát chữ là soát tệp đó.
- Câu ngắn, động từ trước. Nút nói việc sẽ xảy ra: "Lập lá số", "Xem căn cứ", "Tải bài", không phải "OK", "Gửi".
- **Không dùng thuật ngữ khi có lời thường**; khi cần thuật ngữ (Hóa Kỵ, Thất Sát, dụng thần) thì có chú giải khi rê chuột hoặc chạm. Bỏ các nhãn kỹ thuật/nội bộ kiểu `"Xem trước"`, `"tính tự động"`, `"(Esc)"`, mã bảng kiểu `(LK-3)` khỏi chữ cho người đọc; chuỗi phiên bản kỹ thuật đặt ở `/phuong-phap` thay cho chân trang.
- **Thanh tab chương *(đã thay 07/12/2026 theo yêu cầu đối chiếu trực tiếp với Ouranic; bản cũ Việc 1 bỏ nền xám và cắt cứng 6+7 / 6+5)*:** Dùng hộp khung nền xám nhạt bo góc `12px` trải kín **100% chiều ngang cột phải** (mép trái thẳng `.big`, mép phải thẳng cụm nút `[ ⤢ ] [ ⤓ ]`), các nút tab tự dàn đều hết bề ngang hàng trước khi xuống hàng kế tiếp, tab đang chọn nổi nền thẻ sáng (`--c-seg-on`) có bóng nhẹ.
- **Thiên Bàn Tử Vi & chọn vận:** Thiên Bàn hiện nạp âm bản mệnh (`napAm`) và thuận/nghịch lý, Mệnh/Cục đồng hay khắc (`thuanLy`, `menhCuc`). Chỉ đặt một cụm chọn Đại hạn/Lưu niên/Lưu nguyệt phía trên lá số và ẩn khi đang xem `Bản mệnh`.

## 5. Bài luận trên trang

- *(Đã thay 07/12/2026 theo yêu cầu đối chiếu Ouranic; bản cũ khóa dòng văn tối đa 760 px cỡ 17 px)*: Khung đọc, hộp tiến độ AI và các thẻ tóm tắt trải kín **100% chiều ngang cột phải** thẳng trục với thanh tab; cỡ chữ thân `16 px`, dòng thoáng (`1,8`), tiêu đề chương gọn `21–25 px` đậm kèm đường kẻ phân cách.
- Mỗi đoạn văn chính gom liền mạch (tránh tách vụn từng câu ngắn 1 dòng), **in đậm câu luận điểm mở đầu ngay trong đoạn**, bên dưới có khối tóm tắt trọng tâm một câu kẻ vạch dọc trái (`.one`).
- Đoạn ngắn, 3–5 câu. Không gạch đầu dòng trong văn luận, trừ các thẻ riêng (Hợp/Khó, Nên làm).
- **Nhãn độ chắc** ở tab căn cứ *(đã cập nhật 29/11 theo WP3)*: ba mức dùng chung cho mọi môn:
  - **Rõ nét** *(tên cũ "Nói thẳng")*: nhiều căn cứ cùng chiều, hoặc nhiều sách cùng nói (`so_sach >= 2` và không có CAVEAT/EXCEPTION);
  - **Tùy điều kiện** *(tên cũ "Có điều kiện")*: đúng khi kèm một điều kiện hoặc ngoại lệ đi kèm, nói rõ điều kiện đó;
  - **Xu hướng**: nguồn đơn lẻ hoặc suy luận có giới hạn (`do_chac = xu_huong`).
  - Tuyệt đối **không** gắn nhãn kỹ thuật (`Đoạn lõi`, `Câu bổ sung`, mã chủ đề không dấu) hay nhãn độ chắc lên cột **Đọc bài**; các thông tin đó chỉ nằm ở tab/ô **Xem căn cứ**.
  - Nguồn gốc (theo mấy sách, đã kiểm ngoài mẫu hay chưa) ghi thành một dòng nhỏ riêng trong ô căn cứ, không gộp vào nhãn.
- Bài nền (không AI) và bài AI có **cùng khung chương**, để người đọc đổi qua lại không lạc. Đầu bài ghi nhỏ: `"Luận giải theo sách"` hoặc `"Bài viết sâu bởi AI từ căn cứ sách"` *(thay dòng kỹ thuật cũ "Bài nền, bộ luật bản x.y")*.
- Câu không có căn cứ không được hiện trong bài nền.

## 6. Trạng thái trang

Mọi khung có dữ liệu phải có đủ bốn trạng thái, thiết kế cùng lúc:

| Trạng thái | Cách hiện |
|---|---|
| Đang tính / đang luận | Lá số hiện ngay; khung luận hiện danh sách chương kèm tiến độ; chương xong mở được. Không có trang trắng chờ. |
| Có dữ liệu | Bình thường. |
| Thiếu một phần | Hiện phần có, ghi một dòng nhạt phần thiếu và lý do ("Chưa có giờ sinh nên chưa lập được trụ Giờ"). |
| Lỗi | Một câu nói chuyện gì xảy ra bằng lời thường, một nút thử lại. Không hiện mã lỗi cho người đọc (ghi vào nhật ký). |

Không có trạng thái "chưa có bài": người dùng luôn vào từ trang nhập, nên hoặc đang luận, hoặc đã có.

## 7. Trợ năng và khổ màn

- Tương phản chữ 4,5:1, nét và đồ họa 3:1, ở cả hai chế độ. Kiểm bằng `kiem_tuong_phan`.
- Dùng được hoàn toàn bằng bàn phím; Esc gỡ từng lớp; vùng chạm từ 44 px.
- Không dùng màu làm tín hiệu duy nhất: đường xung nét đứt, hình hại phá nét chấm, Dụng vòng đôi.
- Khổ kiểm bắt buộc: 2048, 1440, 1280, 1024, 768, 540, 390, 320.
- Chạy `design:accessibility-review` cho mỗi trang mới.

## 8. Hiệu năng

- Trang kết quả hiện lá số dưới 1 giây trên điện thoại tầm trung với mạng 4G.
- Gói dữ liệu luận tải theo môn và theo phần, không tải cả kho (xem `04` mục 8). Gói nén cho một môn mục tiêu dưới 3 MB.
- Không gọi dịch vụ ngoài lúc hiện trang, trừ khi người dùng bấm vào phần AI.

## 9. Riêng tư trên giao diện

- Không có danh sách hồ sơ công khai. "Lá số đã lập" chỉ lưu trong trình duyệt của người lập.
- Đường dẫn hồ sơ dùng mã khó đoán.
- Trước khi gửi cho AI: một dòng nói rõ gửi gì ("Gửi lá số, không gửi tên và nơi sinh").
- Ảnh và bản in không có tên thật nếu người dùng chọn ẩn tên.

## 10. Thêm trang hoặc môn mới

1. Viết yêu cầu theo mẫu `YEU_CAU_VIEC2.md`: mục tiêu, giữ nguyên gì, bố cục, tương tác, kiểm tra, danh sách ô.
2. Dùng lại thành phần chung trước khi viết mới.
3. Nguyên mẫu (nếu có) chỉ để tham khảo cách tương tác, không chép mã.
4. Bộ ảnh bằng chứng ở các khổ nghiệm thu và hai chế độ, dùng lá số giả.
5. Người dùng duyệt ảnh trước khi đưa vào `main`.
