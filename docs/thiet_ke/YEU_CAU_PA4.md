# Yêu cầu hoàn thiện PA4 (bản đầy đủ duy nhất, 27/11/2026)

**Tài liệu này thay toàn bộ** `GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md` (phần Việc 1) và `GIAO_VIEC_BO_SUNG_TY_LE_3_7.md`. Chỗ nào hai file cũ nói khác thì làm theo file này.

**Mỗi phiên làm việc đều đọc lại toàn bộ file này trước khi làm**, không dựa vào trí nhớ của phiên trước. Tiến độ ghi vào `PLAN.md`. Chỗ nào phải đoán ý người dùng thì ghi vào mục "Cần người dùng quyết" ở cuối báo cáo, không tự quyết.

Luật chung giữ như cũ:
- làm trên bản HTML độc lập (`docs/thiet_ke/phuong_an/nguon/`), chưa chuyển sang Next.js;
- sửa phần lõi dùng chung thì PA1 đến PA3 phải giữ nguyên đến từng điểm ảnh;
- không lấy logo, tranh hay câu chữ của Ouranic;
- kho GitHub để riêng tư, không ghi khóa API vào file;
- skill dùng: `ui-ux-pro-max`, `design-system`, `frontend-design`, `design:design-critique`, `design:accessibility-review`, `design:ux-copy`, `superpowers:writing-plans`, `superpowers:verification-before-completion`.

## 1. Đã đạt, giữ nguyên

- **Theme Sáng trên máy tính** đã khá giống Ouranic.
- **Cỡ lá số hiện tại trên màn người dùng** (2560 điểm ảnh, Windows đặt 125%, tức khoảng 2048 px CSS; khay lá số rộng khoảng 830 px CSS) đẹp và hiện đủ thông tin. **Giữ đúng cỡ này.** Không đổi về 3:7.
- **Màu của theme Tối** ổn. Phần còn lại của theme Tối sửa theo những gì bản Sáng thay đổi.
- **Tương tác một chiều** (bấm cung thì phần luận đổi theo, không có chiều ngược lại), **làm mờ các cung không liên quan**, **chữ phần luận dày và đậm màu**: giữ.

## 2. Nguyên tắc: trải nghiệm đồng nhất trên mọi màn hình

Người dùng muốn trang co giãn được với mọi cỡ và tỉ lệ màn hình, nhưng điều quan trọng hơn là ở đâu cũng là cùng một trải nghiệm.

Áp dụng như sau: **phần trang** co giãn bình thường (thanh đầu, khung luận, Hỏi AI, thẻ vận). **Lá số chỉ có một bản vẽ gốc**, chỉ thu phóng đều, không bao giờ tự xếp lại bên trong. Chi tiết ở mục 3.

Về ba theme:
- **Sáng và Tối trung thành với Ouranic**: bố cục, nhịp trang, tương tác.
- **Ấm được tự do hơn**, học từ các trang tử vi, huyền học khác. Chi tiết ở mục 7.

## 3. Lá số: một bản vẽ gốc, thu phóng đều

**Vì sao.** Một ô chứa tới 14 sao cần rộng khoảng 140–200 px mới xếp đủ chữ. Điện thoại chỉ rộng khoảng 360–412 px. Mọi cách cho bố cục tự xếp lại theo bề ngang đều dẫn tới một trong hai lỗi:
- chữ đè lên nhau, tên bị cắt (Ouranic trên điện thoại hỏng đúng như vậy);
- phải giấu bớt sao (PA4 trên điện thoại hiện tại).

Lá số của tuvicac.vn trên điện thoại vẫn đọc được cả phụ tinh, vì họ thu nhỏ đều nguyên khối. Màn điện thoại có mật độ điểm ảnh gấp khoảng 3, nên chữ chỉ cỡ khoảng 5 px CSS vẫn hiện bằng khoảng 15 điểm ảnh thật, đủ nét.

**Cách làm:**

1. **Bản vẽ gốc** là lá số đang hiện ở khổ 2048 px CSS, khay rộng khoảng 830 px CSS. Gọi bề rộng này là `W0`.
2. **Mọi kích thước bên trong lá số tính theo bề ngang khung chứa**, bằng đơn vị container query, ví dụ `--u: calc(100cqi / 830)` rồi mọi cỡ là `calc(N * var(--u))`. Phạm vi gồm cỡ chữ, khoảng đệm, khoảng cách giữa các ô, viền, góc bo, nhãn Tuần/Triệt và các hướng quanh khung. Chữ vẫn sắc nét ở mọi cỡ. Không dùng `transform: scale` cho cả khối và không chụp thành ảnh.
3. **Đường nối, chấm và nhãn** vẽ lại theo kích thước thật sau khi khung đổi cỡ (đã có ResizeObserver).
4. **Cỡ hiển thị theo màn hình:**
   - máy tính: lá số đứng cột trái, rộng bằng `W0` nếu đủ chỗ. Màn hẹp hơn thì thu đều, nhưng không thu dưới khoảng 0,75 `W0`; khi đó phần luận nhường chỗ;
   - máy tính bảng và điện thoại xoay ngang: lá số và phần luận xếp chồng, lá số rộng hết khung;
   - điện thoại dọc: lá số rộng hết bề ngang trừ lề khoảng 12–15 px.
5. **Bản vẽ gốc phải giữ được nét khi thu nhỏ.** Học theo tuvicac:
   - chữ đậm vừa (500 trở lên) và đậm màu, không có chữ xám nhạt;
   - phụ tinh hai cột: cát tinh căn trái, sát tinh căn phải, khoảng trống giữa hai cột rõ;
   - độ sáng viết tắt một chữ trong khung nhỏ, đặt ngay cạnh tên, không thêm dòng riêng;
   - viền và đường kẻ không mỏng hơn một điểm ảnh thật ở mọi cỡ (`max(1px, …)`);
   - Tuần, Triệt và mọi nhãn nằm trong khay lá số, không chìa ra ngoài;
   - không còn "+n", không còn dấu "…", ở mọi cỡ.
6. **Thêm cho điện thoại:**
   - **phóng to**: chụm hai ngón hoặc bấm nút "Phóng to" để mở lá số toàn màn hình, kéo được, phóng tới khoảng 2,5 lần;
   - **chạm vào một ô**: hiện đường nối, đồng thời một tấm trượt lên từ đáy ghi ô đó ở cỡ chữ thật, kèm tóm tắt tam phương tứ chính và nút "Đọc luận cung này" (chuyển sang tab Luận giải);
   - **tải lá số**: xuất PNG ở bề rộng 2 × `W0`. Thư viện vẽ DOM thành ảnh phải gói luôn vào file HTML để chạy được bằng file://.
7. **Kiểm tra bằng mô phỏng điện thoại**: chụp bằng Playwright với `deviceScaleFactor: 3`, khung nhìn 390 × 844. So với ảnh mục tiêu `xem_thu_am/am_dien_thoai_3x.png` (mình dựng bằng cách co đều lá số Ấm xem thử). Phụ tinh phải đọc được ít nhất bằng mức đó.

## 4. Điện thoại: làm theo Ouranic, trừ phần lá số

Xem ảnh Ouranic chụp trên điện thoại do người dùng gửi.

**Trang chủ:**
- thanh đầu có tên thương hiệu và phụ đề bên trái, nút giao diện và nút menu (ba gạch) bên phải;
- các mục là những tấm tranh rộng hết màn, xếp dọc. Trên phần dưới mỗi tranh ghi số thứ tự và tên mục nhỏ giãn chữ, tên mục lớn, một câu mô tả;
- cuộn dọc mượt, dừng nhẹ theo từng tấm (`scroll-snap-type: y proximity`). Tấm đi vào màn thì rõ dần, khoảng 300–400 ms. Tôn trọng tùy chọn giảm chuyển động;
- nút menu mở một tấm danh sách các mục cùng liên kết chân trang;
- bỏ hàng chip các mục đang có ở đầu trang.

**Trang lá số:**
- thanh đầu: "‹", ngày sinh, nút giao diện;
- ngay dưới là **ba tab: Lá số, Luận giải, Hỏi AI. Mặc định mở Luận giải**;
- tab Lá số gồm: hàng tầng thời gian (Bản mệnh, Đại hạn, Lưu niên, Lưu nguyệt) trượt ngang; hai nút "Phóng to" và "Tải lá số"; lá số thu đều theo mục 3; dòng gợi ý; các thẻ đại hạn và lưu niên trượt ngang;
- **bỏ bộ ba nút "Chính tinh / Tam hợp, đủ sao / Vận hạn"** ở mọi khổ màn. Khi lá số luôn hiện đủ sao, các nút này thừa, lại lệch thiết kế. Tầng vận đã nằm ở hàng tầng thời gian;
- tab Luận giải và Hỏi AI dùng chung nội dung với máy tính, xếp một cột;
- vùng chạm tối thiểu 44 × 44 px.

## 5. Trang nhập: bớt điểm nhấn ở phần giờ

Hiện con dấu tròn "Tuất", số "20:00" chữ đơn cách in đậm và "giờ Tuất" in đậm cỡ lớn dùng quá nhiều kiểu chữ và quá nhiều điểm nhấn cho một dòng phụ.

Sửa thành một dòng, một phông, một điểm nhấn: "20:00 thuộc **giờ Tuất** (19:00–20:59)". Bỏ con dấu tròn và chữ đơn cách. Áp dụng cho cả ba theme. Dùng `design:ux-copy` để soát chữ.

## 6. Hai nút phóng to và tải ở góc khung phân tích

Hiện hai nút này không làm gì. Phải cho chạy được:
- **⤢ Mở rộng**: phần luận chiếm toàn bộ bề ngang, lá số ẩn đi. Bấm lại hoặc nhấn Esc thì về như cũ.
- **⤓ Tải về**: một menu nhỏ gồm "Ảnh lá số (PNG)" (như mục 3) và "Bài luận (in hoặc lưu PDF)" (mở `window.print()` với một trang in riêng, gọn, có lá số ở đầu).

Nút nào chưa làm kịp thì ẩn đi. Không để nút bấm mà không có tác dụng.

## 7. Theme Ấm mới: "Kem và đồng"

**Bản hiện tại bị chê**:
- nền giấy có vân;
- con dấu "TỬ VI" nghiêng;
- viền đỏ đôi quanh lá số;
- cái gì cũng chữ có chân, kể cả số;
- đỏ dùng tràn lan.

**Nguồn học**: bảng màu và cách dựng lá số của tuvicac.vn rất tốt (nền kem, dải vàng nhạt sau lá số, màu ngũ hành, chính tinh chữ có chân). Nhưng không học bố cục nhồi thông tin của họ.

**Bản xem thử** mình đã dựng trên chính PA4 hiện tại, ở `docs/thiet_ke/phuong_an/xem_thu_am/`:
- `am_may_tinh.png`, `am_trang_nhap.png`, `am_the_van.png`, `am_dien_thoai_3x.png`, `am_la_so_ban_goc.png`: ảnh xem thử;
- `am_moi.css`: phần CSS ghi đè, dùng làm điểm xuất phát. Phần "vòng 2" ở cuối file thay cho các chỉ dẫn mực lam ở trên. Chuyển phần này vào `pa4_theme.css` (tầng biến) và phần trình bày, không để dạng ghi đè.

**Nguyên tắc:**
- **Nền kem phẳng**, không vân, không ảnh nền.
- **Chiều sâu bằng các lớp chồng nhau**: nền trang, rồi khay lá số kem đậm hơn có quầng vàng nhạt phía trên và viền đồng mảnh, bo khoảng 22 px, rồi 12 ô cung là những thẻ kem sáng tách rời, cách nhau khoảng 7 px, viền mảnh, bo khoảng 11 px, bóng rất nhẹ. Ô giữa là thẻ bán trong suốt.
- **Phần ngoài lá số không dùng mảng màu tối** (đen, chàm, mực lam). Người dùng thấy thiếu thẩm mỹ. Điểm nhấn đi theo hai lớp:
  - **chọn và đánh dấu**: nhóm nút và hàng tab có rãnh kem `--soft`; mục đang chọn là thẻ kem sáng nổi lên (bóng nhẹ), chữ mực, có gạch chân màu đồng 2 px. Áp dụng cho tầng thời gian, Phân tích / Hỏi AI, thẻ chủ đề, Dương lịch / Âm lịch, chế độ xem;
  - **nút hành động chính** ("Lập lá số", "Gửi", "+ Cuộc trò chuyện mới", "Đọc luận cung này"): màu đồng chuyển nhẹ `#86672B` → `#6A4F1C`, chữ kem `#FFF8EA`, bo tròn hẳn, bóng ấm nhẹ.
- **Mục đang chọn dạng thẻ** (đại hạn, lưu niên, giới tính): nền vàng nhạt `#F5E8C8`, viền đồng `#B8924A`, chữ đồng đậm.
- **Ảnh đại diện**: vòng tròn vàng nhạt, chữ đồng đậm. **Biểu đồ lục giác**: nét đồng, nền đồng nhạt.
- **Màu đỏ chỉ dành cho Mệnh, sao Hỏa và Tuần.** Tiêu đề biểu mẫu và các nhãn đang đỏ đổi sang màu đồng. **Màu đồng** dùng cho trang trí, đường nối, chữ Hán; khi dùng làm chữ thì phải là bản đậm `#7D5F25`.
- **Mọi sao tô màu theo ngũ hành, tông sậm.** Sao chưa xếp hành dùng màu chữ phụ.
- **Phông chữ:**
  - Fraunces (có dấu tiếng Việt, gói từ `@fontsource/fraunces`) cho tiêu đề, chính tinh, can chi và tên cung;
  - Be Vietnam Pro cho giao diện và thân bài luận;
  - IBM Plex Mono chỉ cho số và giờ;
  - không dùng chữ có chân cho thân bài.
- **Ô giữa**: chữ Hán 紫微斗數 nhỏ màu đồng, ngay dưới là "TỬ VI" Fraunces đậm, giãn chữ, **đặt ngay ngắn, không nghiêng, không khung đỏ**.
- **Nhãn cung**: Fraunces đậm màu mực. Riêng Mệnh là nhãn đỏ đặc chữ kem.
- **Tuần** là viên tròn đỏ, **Triệt** là viên tròn xám tím `#4B4862`.
- **Khi chọn cung**:
  - các cung không liên quan mờ đi (bản xem thử đang thiếu, phải có như bản Sáng);
  - cung đang chọn viền màu mực;
  - các cung trong tam phương tứ chính viền đồng;
  - đường nối nét đứt màu đồng.

**Bảng màu** (đo tương phản theo WCAG, khay tính ở màu `#F2EBDB`; vài số ở cột khay đo trên khay cũ đậm hơn nên thực tế còn cao hơn):

| Biến | Giá trị | Dùng cho | Trên nền trang / khay / thẻ |
|---|---|---|---|
| `--bg` | `#F7F3EA` | nền trang | |
| `--tray` | `#F2EBDB` + quầng `#FAEFCF` | khay lá số | |
| `--paper` | `#FFFDF7` | ô cung, thẻ | |
| `--soft` | `#F1EADB` | nền nhóm nút, tab | |
| `--ink` | `#18232A` | chữ chính | 14,5 / 13,2 / 15,7 |
| `--ink2` | `#3B464E` | chữ phụ | 8,7 / 7,8 / 9,5 |
| `--ink3` | `#625B4F` | chú thích | 6,1 / 5,7 / 6,6 |
| `--kim` | `#4E5561` | sao hành Kim | 6,8 / 6,1 / 7,4 |
| `--thuy` | `#1F3B60` | sao hành Thủy, Hóa Khoa | 10,2 / 9,1 / 11,1 |
| `--moc` | `#1F6237` | sao hành Mộc, Hóa Lộc | 6,6 / 5,9 / 7,2 |
| `--hoa` | `#A52A1D` | sao hành Hỏa, Mệnh, Tuần, Hóa Kỵ | 6,4 / 6,0 / 7,0 |
| `--tho` | `#7A5000` | sao hành Thổ | 6,4 / 5,7 / 6,9 |
| `--tu` | `#6A2F63` | Hóa Quyền | 8,6 / 7,7 / 9,4 |
| `--gold-ink` | `#7D5F25` | chữ màu đồng | 5,4 / 5,0 / 5,8 |
| `--gold` | `#B8924A` | đường nối, viền liên quan, trang trí | không dùng làm chữ |
| `--line` | `#D6C8A8` | viền ô | |
| `--edge` | `#C2AD7E` | viền khay | |
| `--bronze` | `#7D5F25` → `#6A4F1C` (chữ `#FFF8EA`) | nút hành động chính | 5,0 đến 7,2 |
| `--gold-s` | `#F5E8C8` | nền mục đang chọn dạng thẻ | |

Cập nhật `kiem_tuong_phan.mjs` theo bảng này và chạy trước khi báo xong.

## 8. Kiểm tra trước khi báo xong

- **Chụp màn hình** bằng Playwright, cả ba theme:
  - máy tính ở các khổ 2048, 1536, 1440 và 1280 px CSS;
  - điện thoại 390 × 844 với `deviceScaleFactor: 3`.
- **Các trạng thái cần chụp**: trang chủ (đầu trang và sau khi cuộn), trang nhập, lá số chưa chọn, lá số chọn cung Mệnh, tấm chi tiết cung trên điện thoại, chế độ phóng to trên điện thoại, đang xem đại hạn, tab Luận giải, tab Hỏi AI.
- **Đặt cạnh nhau để so**:
  - điện thoại Ấm với `xem_thu_am/am_dien_thoai_3x.png`;
  - điện thoại Sáng với ảnh Ouranic trên điện thoại (trang chủ, tab).
- **Chạy kiểm tra**: script tương phản, `design:accessibility-review`, điều hướng bằng bàn phím, so điểm ảnh PA1 đến PA3.
- **Báo cáo** vào `PA4_BAO_CAO.md`, viết theo từng mục 3 đến 7.

## 10. Kế hoạch làm (theo thứ tự)

Làm lần lượt từng giai đoạn. Mỗi giai đoạn xong thì dựng lại, chụp ảnh và đánh dấu vào `PLAN.md` rồi mới sang giai đoạn sau.

**Chống mất ngữ cảnh.** Trước khi bắt đầu, chép danh sách kiểm dưới đây vào `PLAN.md` thành các ô `[ ]`. Mỗi mục xong thì đổi thành `[x]` kèm tên file ảnh làm bằng chứng. Khi phiên bị nén ngữ cảnh hoặc mở phiên mới, đọc lại file này và danh sách trong `PLAN.md` trước khi làm tiếp. Không làm lại mục đã `[x]`, không bỏ sót mục còn `[ ]`.

### Giai đoạn 1. Theme Ấm mới (mục 7)
- [ ] Chuyển `xem_thu_am/am_moi.css` vào `pa4_theme.css` (tầng màu gốc và tầng vai trò) và phần trình bày. Xóa các quy tắc Ấm cũ: vân giấy, `--tex-*`, con dấu nghiêng, viền đỏ đôi, chữ có chân cho thân bài và số.
- [ ] Gói phông Fraunces (400 đến 700, có bộ chữ tiếng Việt) trong `build.mjs`.
- [ ] Khi chọn cung ở theme Ấm, các cung không liên quan mờ đi như ở theme Sáng.
- [ ] Cập nhật `kiem_tuong_phan.mjs` theo bảng màu mục 7 rồi chạy. Mọi cặp chữ trên nền đạt từ 4,5:1.
- [ ] Chụp ở khổ 2048 và đặt cạnh `xem_thu_am/am_may_tinh.png`, `am_the_van.png`, `am_trang_nhap.png`. Phải trùng tinh thần, sai khác nhỏ thì ghi lý do.

### Giai đoạn 2. Trang nhập và hai nút góc (mục 5, 6)
- [ ] Dòng giờ còn một dòng, một phông, một điểm nhấn. Bỏ con dấu tròn và chữ đơn cách, ở cả ba theme.
- [ ] Nút ⤢ chạy được: mở rộng phần luận, bấm lại hoặc nhấn Esc thì thu về.
- [ ] Nút ⤓ chạy được: tải ảnh lá số (PNG) và in bài luận. Nếu chưa làm được thì ẩn nút, không để nút không có tác dụng.

### Giai đoạn 3. Lá số thu phóng đều (mục 3)
Đây là giai đoạn khó nhất. Làm theo thứ tự:
- [ ] Đổi mọi kích thước trong lá số sang đơn vị theo bề ngang khung chứa. Ở khổ 2048, lá số phải **giống hệt bản hiện tại**: so điểm ảnh, chỉ chấp nhận sai khác do làm tròn.
- [ ] Đường nối, chấm, nhãn Tuần/Triệt và các hướng vẽ đúng ở mọi cỡ. Thử ở 2048, 1536, 1440, 1280, 1024, 768 và 390.
- [ ] Không còn "+n" và "…" ở mọi cỡ. Kiểm bằng `thu_o_cung.html` với 6 lá số khó.
- [ ] Đặt cỡ tối thiểu 0,75 `W0` trên máy tính. Máy tính bảng xếp chồng.
- [ ] Trên điện thoại: phóng to (chụm hai ngón và nút "Phóng to"), chạm ô thì hiện tấm chi tiết cung, nút "Tải lá số".
- [ ] Chụp mô phỏng điện thoại với `deviceScaleFactor: 3` và đặt cạnh `xem_thu_am/am_dien_thoai_3x.png`. Phụ tinh phải đọc được ít nhất bằng ảnh đích.
- Nếu một yêu cầu nào trong giai đoạn này không làm được, **dừng lại và báo**, kèm lý do và các cách thay thế. Không tự đổi sang giấu bớt sao.

### Giai đoạn 4. Bố cục điện thoại theo Ouranic (mục 4)
- [ ] Trang chủ: thanh đầu có nút menu, tranh rộng hết màn xếp dọc, chữ đè lên tranh, cuộn mượt dừng theo từng tấm, menu mở dạng tấm. Bỏ hàng chip ở đầu trang.
- [ ] Trang lá số: ba tab Lá số / Luận giải / Hỏi AI ở đầu trang, mặc định mở Luận giải.
- [ ] Bỏ bộ ba nút Chính tinh / Tam hợp, đủ sao / Vận hạn ở mọi khổ màn.
- [ ] Vùng chạm từ 44 × 44 px trở lên.
- [ ] Chụp và đặt cạnh ảnh Ouranic điện thoại cho theme Sáng.

### Giai đoạn 5. Theme Tối theo kịp
- [ ] Mọi thay đổi bố cục của bản Sáng đều có ở bản Tối, giữ màu hiện tại. Chạy lại kiểm tương phản.

### Giai đoạn 6. Kiểm tra cuối và báo cáo (mục 8)
- [ ] Bộ ảnh đủ các khổ, các theme, các trạng thái ghi ở mục 8.
- [ ] `design:accessibility-review`, kiểm bàn phím, so điểm ảnh PA1 đến PA3.
- [ ] Viết `PA4_BAO_CAO.md` theo từng giai đoạn: đã làm, ảnh bằng chứng, chỗ lệch so với yêu cầu, mục "Cần người dùng quyết".
- [ ] Báo người dùng kèm các ảnh so sánh chính: máy tính Ấm, điện thoại Ấm, điện thoại Sáng, trang chủ điện thoại.

## 9. Việc 2 (làm lại PA1 cho website nhiều môn)

> **Đã thay (27/11/2026, tối):** Việc 2 nay theo `docs/thiet_ke/YEU_CAU_VIEC2.md` (website thật trong `web/`, Bát tự hoàn chỉnh). Không làm "2–3 hướng PA1 mới".

Giữ nguyên như mục "Việc 2" trong `GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md`. Chỉ bắt đầu sau khi người dùng duyệt xong PA4.
