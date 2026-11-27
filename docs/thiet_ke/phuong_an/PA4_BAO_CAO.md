# Báo cáo hoàn thiện PA4 (Việc 1, 27/11/2026)

Làm theo `docs/thiet_ke/GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md`, Việc 1. Bản dựng: `pa4_kieu_ouranic.html` (mở thẳng bằng trình duyệt). Trang thử ô cung: `thu_o_cung.html`. Đánh giá đầu vào: `PA4_DANH_GIA.md`. Kế hoạch: `docs/superpowers/plans/2026-11-27-pa4-hoan-thien.md`.

## Cách tổ chức mã

Phần riêng của PA4 được tách khỏi `nguon/pa4.html` thành bốn file, chỉ PA4 và trang thử nạp:

| File | Việc |
|---|---|
| `nguon/pa4_theme.css` | Ba tầng biến (gốc, vai trò, thành phần) cho ba theme Sáng, Ấm, Tối |
| `nguon/pa4_o.js`, `nguon/pa4_o.css` | Ô cung đủ sao; cho vừa ô; nhãn Tuần, Triệt trong khung; trạng thái bấm cung; menu theme |
| `nguon/pa4_luan.js` | Bộ ghép bài luận mẫu thành đoạn văn |

`core.js` chỉ thêm hai chỗ, mặc định giữ hành vi cũ:
- `mountChart` nhận tùy chọn `o.cellHTML`;
- `TV.HOA_Y` và `TV.SANG` được xuất ra.

`build.mjs` thêm các việc sau:
- chỗ giữ riêng cho PA4, chỉ thay khi khuôn có;
- nhúng tranh `assets/tranh/<muc>.webp` dạng base64 nếu có;
- cờ `--den` để ghi thẳng ra tên file cuối;
- phông IBM Plex Sans Condensed và Noto Sans cho PA4.

Script kiểm, đều nằm trong `nguon/`:

| Script | Kiểm gì | Kết quả |
|---|---|---|
| `so_sanh_pa123.mjs` | PA1–PA3 trước và sau, ở 1440 và 390, 2 theme, 3 trạng thái | 36/36 ảnh trùng từng điểm ảnh |
| `kiem_tuong_phan.mjs` | 66 cặp màu mỗi theme; mọi chữ thật trên trang ở 3 theme × 6 trạng thái | Tất cả đạt |
| `do_o_cung.mjs` | Chữ bị cắt, ô tràn, chữ dưới 10,5 px trên trang thử | 0, 0, 0 ở cả 1440, 1920, 2560 |
| `kiem_tuan_triet.mjs` | 12 cặp cung kề nhau và 12 trường hợp một cung | 24/24 đạt ở cả 390, 1440, 1920, 2560 |
| `kiem_tuong_tac.mjs` | Một chiều, bàn phím, Esc, Hỏi AI, trang chủ, menu theme | 19/19 đạt |
| `kiem_tro_nang.mjs` | Vùng chạm 44 px, nhãn, tên nút, phóng 200% | Tất cả đạt |
| `tim_la_so_kho.mjs` | Quét 1.500 lá số, chọn 6 lá số khó | |
| `chup_pa4.mjs` | Chụp bộ ảnh `anh/pa4v2_*` | |

Về phép so PA1–PA3:
- Ảnh `pa2_toi_la-so_1440` lệch 1 điểm ảnh ở (580,632) giữa hai lần chụp bản gốc, ngay cả khi chưa sửa gì. Đó là chỗ trình duyệt vẽ không ổn định.
- So với lần chụp gốc thứ hai thì cả 36 ảnh trùng.

## Đã sửa theo từng mục

### 1.1 Trang chủ
- **Cuộn:** mỗi mục là một màn, cuộn dừng đúng một mục (`scroll-snap-type: y mandatory`, `scroll-snap-stop: always`).
- **Menu trái và nhãn phải:** menu sáng mục đang xem; bấm menu thì cuộn mượt 450 ms, tạm tắt snap trong lúc chạy. Nhãn phải và số 01–04 đổi theo mục.
- **Tranh:**
  - tranh mục đang xem nằm giữa màn; tranh mục kế ló ra dưới đáy, mờ và nhỏ hơn;
  - độ mờ và tỉ lệ tính theo vị trí cuộn, chuyển 450 ms `cubic-bezier(.2,.7,.2,1)`;
  - khi máy bật giảm chuyển động thì đổi tức thì.
- **Bấm và hover:**
  - bỏ nút "Lập lá số"; trên tranh có tên mục, phụ đề giãn chữ và câu mời, bấm tranh là sang trang nhập;
  - hover và focus bằng bàn phím: tranh phóng 1.025, bóng sâu hơn, nền sau chữ đậm hơn, trong 220 ms;
  - ba mục chưa có (Bát tự, Xem hợp lá số, Thư viện sách) có tranh mờ, ghi "Sắp có", không bấm được.
- **Bốn tranh SVG mới,** nhiều lớp, tông sơn mài và mực:
  - trời đêm, trăng, lưới 12 cung nét vàng, đồi núi;
  - bốn trụ sơn son;
  - hai vòng tròn trên nền men ngọc;
  - giá sách.
  - Có file `assets/tranh/<muc>.webp` thì `build.mjs` nhúng ảnh đó thay cho tranh SVG.
- **Chân trang** luôn ở đáy màn.

### 1.2 Lá số hiện đủ sao
- **Số liệu quét lại** khớp với số của bạn:
  - 1.500 lá số, cung đông nhất 14 sao;
  - 90,8% số cung có từ 8 sao trở xuống, 99,7% có từ 11 sao trở xuống;
  - tạp diệu trong một cung nhiều nhất 11.
- **Thứ tự cho vừa ô**, đo sau mỗi bước:
  1. **Lưới hai cột,** mỗi sao một ô, độ sáng viết tắt nhỏ ngay sau tên. Tên dài hơn nửa ô thì chiếm cả hàng, không cắt. Ở 1440 có 65 sao phải chiếm cả hàng, ở 1920 và 2560 còn 9.
  2. **Phông IBM Plex Sans Condensed 500.** Đo 69 tên sao ở 12 px:

     | Phông | Tên thứ 5 dài nhất | Trung vị |
     |---|---|---|
     | IBM Plex Sans Condensed | 60,5 px | 46,5 px |
     | Noto Sans | 72,4 px | 53,4 px |
     | Be Vietnam Pro | 72,7 px | 54,5 px |
     | Noto Sans hẹp 75% | 59,6 px | |

     Noto Sans hẹp 75% gọn ngang IBM Plex Sans Condensed nhưng nét mảnh hơn. Chụp mẫu so nhau thì IBM Plex Sans Condensed rõ nhất.
  3. **Cột lá số `clamp(600px, 44vw, 860px)`,** chiều cao ô theo nội dung, cột trái tự cuộn. Bề ngang ô đo được: 137 px ở 1440, 189 px ở 1920, 193 px ở 2560.
  4. **Thu chữ:** không cần. Trên trang thử, số ô phải thu chữ là 0.
- **Chân ô:**
  - ba vòng sao bên trái; đại hạn, can chi đậm và tên cung màu son bên phải;
  - khi ô hẹp (lần đo đầu ở 1440 có 53 chỗ cắt chữ, toàn ở chân ô), chân ô chuyển sang hai tầng: hàng vòng sao, rồi hàng đại hạn, can chi, tên cung.
- **Trang thử `thu_o_cung.html`** gồm 6 lá số khó (ba lá 14 sao, hai lá 13, một lá 12) và lá số mẫu. Ảnh ở `anh/thu_o_cung_{1440,1920,2560}.png` và bản tối `_toi`.
- **Tuần, Triệt:**
  - nhãn đè lên đường biên chung, nằm trong khung lá số, nền đặc;
  - ô kề nhãn được chừa chỗ để nhãn không che chữ;
  - áp ở mọi khổ màn, vì đề bài ghi "luôn nằm trong phạm vi lá số";
  - thử đủ 24 vị trí.

### 1.3 Khung, đường kẻ, chữ
- **Viền ngoài lá số** dày 1,75 px, bo 12 px, bóng nhẹ. Tương phản: 3,71:1 (Sáng), 3,80:1 (Ấm), 3,65:1 (Tối).
- **Đường kẻ ô:**

  | Theme | Màu | Tương phản |
  |---|---|---|
  | Sáng | `#959BA6` | 2,79:1 (trước là `#CDD1D8`, 1,53:1) |
  | Ấm | `#9F927D` | 3,05:1 |
  | Tối | `#5E626B` | 2,57:1 (rõ mà không chói) |

- **Chữ trong ô:**
  - chính tinh đậm 600, phụ tinh đậm 500;
  - bỏ xám nhạt; tạp diệu dùng `--tap` đậm;
  - can chi đậm 600, tuổi đại hạn đậm 500, chữ đơn cách;
  - mọi chữ dưới 14 px đạt từ 4,5:1, đo bằng script.

### 1.4 Bấm vào cung
- **Cung không liên quan:** chữ mờ còn 0,4, nền ô giữ đặc. Bản trước làm mờ cả ô nên lộ màu đường kẻ, ô ngả xỉn ở theme ấm và tối.
- **Viền:** cung chọn viền mực 2 px; cung xung chiếu và tam hợp viền xám đậm 1,5 px.
- **Đường nối:** chỉ còn tam phương tứ chính, nét đứt mảnh xám, chấm nhỏ ở hai đầu, neo trên mép hướng vào ô giữa. Đường nhị hợp và giáp bị ẩn, giống Ouranic.
- **Chuyển cảnh:** mờ, rõ và đường nối hiện dần trong 180 ms. Lá số không dựng lại khi chọn cung, chỉ đổi dấu trên ô.
- **Một chiều:**
  - bấm cung thì thẻ chủ đề nhảy sang cung đó và mở sẵn mục "Tam phương tứ chính";
  - bấm thẻ chủ đề chỉ đổi phần luận; đoạn gán `S.sel` trong `paintR()` đã bỏ;
  - bấm lại cung đang chọn, hoặc nhấn Esc, thì bỏ chọn.

### 1.5 Phần luận
- **Chữ thân bài:**
  - Noto Sans 400, 17 px, giãn dòng 1,75, màu chữ chính;
  - dòng tối đa 62ch, khoảng 80 ký tự tiếng Việt;
  - chọn sau khi chụp so với Be Vietnam Pro trên cùng đoạn văn: Noto Sans nét đậm hơn và gọn hơn.
- **Bộ ghép mới `pa4_luan.js`:**
  - mỗi thẻ chủ đề ra ba đoạn: cốt cách của cung (chính tinh, độ sáng, Tứ Hóa, Tuần, Triệt), tam phương tứ chính (cát tinh, sát tinh, xung chiếu, tam hợp), và đại hạn hiện tại (vai của cung trong vận, Tứ Hóa đại hạn, lưu niên);
  - mỗi đoạn mở bằng câu in đậm, rồi nối bằng "vì vậy", "tuy nhiên", "thêm vào đó"…;
  - Lời khuyên, Luận điểm chính và các mục gập đều viết thành câu;
  - giữ dòng "Bản mẫu".
- **Ba thẻ:** có biểu tượng SVG, mỗi thẻ 2–3 câu viết hoa đầu câu. "Cách quan hệ" lấy từ Nô Bộc và Phu Thê.
- **Tiêu đề phần** 24 px, có vạch mảnh dưới.

### 1.6 Hỏi AI
- **Bố cục:**
  - khung bo góc cao hết phần còn lại;
  - cột lịch sử 280 px: nút "+ Cuộc trò chuyện mới", nhãn "Lịch sử trò chuyện", trạng thái trống;
  - vùng trò chuyện trống: vòng tròn nét vẽ tay, tiêu đề "Hỏi thêm về lá số này", một câu mô tả, 3 câu hỏi gợi ý;
  - ô nhập dính đáy; ẩn hàng thẻ chủ đề.
- **Gửi tin:** hiện câu trả lời giả bắt đầu bằng "Phần trò chuyện chưa nối". Lịch sử lưu ở `tv-pa4-chat` theo từng lá số, có try/catch. Không có tường thu phí.

### 1.7 Giao diện tối
- **Nền và chữ:**
  - nền than `#17191D`; bề mặt `#212329`, sáng hơn một bậc;
  - chữ chính `#E6E4DF`; chữ phụ `#C9C6BF` và `#A7A39B`, đều đạt từ 6,6:1.
- **Màu nhấn dịu:** son `#E8968A`, xanh `#93B1E6`, lục `#86C3A0`, tím `#C0A2E3`.
- **Tứ Hóa:** ô màu dịu, chữ tối (từ 7,7:1), thay cho ô bão hòa chữ trắng.

### 1.8 Theme Ấm
- **Bảng màu:** đúng bảng khởi điểm của bạn.
  - Đường kẻ ô cần đậm hơn `#BDB2A0`, nên dùng `#9F927D` (3,05:1).
  - Viền ngoài `#8A7D68`.
- **Bộ biến:** ba tầng; ba theme chỉ khác nhau ở tầng gốc và tầng vai trò. Phần thành phần không còn mã màu cứng (đã soát bằng tìm kiếm). Chỉ tranh SVG giữ màu riêng của tranh.
- **Menu theme:** ba lựa chọn Sáng, Ấm, Tối, có điều khiển bằng phím mũi tên và Esc. Lưu ở khóa riêng `tv-theme-pa4`, vì PA1–PA3 cùng gốc file:// dùng `tv-theme`. Script kiểm đã xác nhận đổi theme ở PA4 không làm đổi khóa của PA1–PA3.

### 1.9 Điện thoại
- **Giữ:** bản đồ thu nhỏ, thẻ chi tiết cung dưới bản đồ, hàng thẻ trượt ngang.
- **Sửa:**
  - tên cung dài ("Tài Bạch · Thân") xuống dòng thay vì bị cắt;
  - Tuần, Triệt nằm trong khung;
  - menu theme gọn lại thành nút "Sáng ⌄";
  - trang chủ hết tràn ngang.
- **Vùng chạm ≥ 44 × 44 px:** nút tầng thời gian, chip, thẻ chủ đề, thẻ vận, chế độ xem, lớp sao, liên kết chân trang, logo.
- **Ba theme** đều chạy trên điện thoại.

## Đã lấy gì từ skill nào

| Skill | Đã lấy |
|---|---|
| `design:design-critique` | Khung đánh giá trong `PA4_DANH_GIA.md` và ba ưu tiên: đủ sao, độ rõ, một chiều |
| `superpowers:writing-plans` | Kế hoạch 9 việc trong `docs/superpowers/plans/2026-11-27-pa4-hoan-thien.md` |
| `ui-ux-pro-max` | (1) Tra `"dark mode contrast" --domain ux`: chữ thân bài đủ đậm, tương phản 4,5:1, viền tiêu điểm 2 px. (2) Mục `color-dark-mode` và `color-accessible-pairs` (trong `SKILL.md`; file `references/quick-reference.md` không có trong bản cài): màu nhấn dịu hơn cho nền tối, đo từng cặp. (3) `--domain typography`: cặp "Vietnamese Friendly" Be Vietnam Pro và Noto Sans, nên dùng Noto Sans cho thân bài. (4) `--domain google-fonts`: danh sách phông hẹp có bộ chữ tiếng Việt, rồi đo thật. (5) Mục Touch & Interaction: vùng chạm 44 px, cách nhau 8 px. Không lấy các gợi ý bố cục trang bán hàng. |
| `design-system` | Quy ước ba tầng biến: gốc, vai trò, thành phần |
| `frontend-design` | Tranh trang chủ tự vẽ theo tông sơn mài và mực, tránh hình minh họa đại trà |
| `design:ux-copy` | Sửa chữ: "Xóa lá số gần đây" thay "Xóa hết"; lỗi ngày sinh nói rõ việc gì, vì sao, sửa thế nào; trạng thái trống của lịch sử nói chỗ sẽ hiện câu hỏi; bỏ cụm "để thử luồng dùng" |
| `design:accessibility-review` | Script `kiem_tro_nang.mjs`; sửa vùng chạm chân trang và logo |
| `dataviz` | Không dùng thêm: biểu đồ lục giác giữ nguyên, chỉ đổi màu sang biến và thêm nhãn đọc màn hình có số liệu |
| `superpowers:verification-before-completion` | Chạy lại mọi script trên bản dựng cuối trước khi báo |

## Còn chưa làm được, và vì sao
- **Thử bằng trình đọc màn hình thật** (NVDA, VoiceOver): chưa làm, máy không có. Phần máy kiểm được (tên nút, nhãn, vai trò, thứ tự Tab) đều đạt.
- **Thứ tự Tab qua 12 ô** đi theo chi (Tý → Hợi), không theo vị trí trên lưới. Giữ như vậy vì đó là thứ tự đọc quen của Tử Vi.
- **Độ sáng của phụ tinh** chưa hiện, vì bộ lập số Nhật Nguyệt không trả độ sáng cho phần lớn phụ tinh và tạp diệu.
- **Nút "Mở rộng khung" và "Tải bài luận"** chỉ là chỗ giữ, chưa có chức năng.
- **Tranh trang chủ** dựng bằng thuật toán (vòng 2), chưa phải tranh vẽ tay hay tranh người thật như Ouranic.

## Cần người dùng quyết
1. **Tuần, Triệt nằm trong khung ở mọi khổ màn** (máy tính cũng vậy). Bạn có muốn máy tính giữ kiểu cũ, nhãn ngồi trên viền ngoài?
2. **Khi bấm cung, chỉ vẽ tam phương tứ chính** như Ouranic. Đường nhị hợp và giáp bị ẩn. Có cần bật lại hai loại này không, ví dụ bằng một công tắc?
3. **Tranh trang chủ:** dùng SVG tự vẽ, hay bạn sẽ đưa tranh thật vào `assets/tranh/`?
4. **Ba mục chưa có** (Bát tự, Xem hợp lá số, Thư viện sách) đang để mờ, ghi "Sắp có". Bát tự có nên bấm được, để vào một trang giữ chỗ?
5. **Theme mặc định:** đang theo cài đặt sáng hay tối của máy. Có muốn mặc định là Ấm không?

Người dùng đã trả lời (27/11/2026):
1. Tuần, Triệt nằm trong khung ở mọi khổ.
2. Đường nối kiểu Ouranic; viền cung liên quan vừa phải, không mờ như bản cũ, không đậm như vòng 1.
3. Chưa có tranh; hỏi Claude có vẽ đẹp như Ouranic không.
4. Bát tự chưa bấm được.
5. Theme mặc định giữ nguyên.

## Vòng 2 (27/11/2026): sửa theo góp ý

### Bấm cung theo lối Ouranic
- Đường tam phương tứ chính giờ nối **chấm ở giữa mỗi cung**, nét đứt 1 px chạy thẳng qua lá số, đè lên cả phần giữa. Trước đây đường xuất phát từ góc ô và chụm vào khung giữa. PA4 dùng hàm riêng `PA4.veDuong` trong `pa4_o.js`; `core.js` không đổi.
- Không còn làm mờ cung nào, phần giữa lá số cũng giữ nguyên.
- Bốn cung tam phương tứ chính có cùng một viền 1,5 px màu vừa phải (biến `--c-rel-edge`):
  - Sáng: xám #8B9099, 3,3:1;
  - Tối: xám #8A8E97;
  - Ấm: son nhạt #B4554C.

### Theme Ấm làm lại từ đầu
- **Bảng màu:**
  - nền giấy dó #EEE4CE có thớ giấy rất nhẹ, vẽ bằng SVG noise, không dùng ảnh;
  - mực #221A14;
  - son chu sa #A3241C;
  - chàm #2B4570 cho cát tinh và Hóa Khoa;
  - lục #2F6046 cho Hóa Lộc và vòng Bác Sĩ;
  - tử #6A2F63 cho Hóa Quyền.
  - Mọi cặp chữ đều đo lại, đạt 4,5:1.
- **Chữ:** Noto Serif cho tiêu đề, chính tinh, can chi, số đại hạn, Tuần/Triệt và cả bài luận. Phụ tinh vẫn dùng chữ hẹp để vừa ô.
- **Con dấu:** chữ "TỬ VI" giữa lá số, tên cung Mệnh và ấn tên người dùng là ấn son đặc, viền khắc trong, có vệt giấy lốm đốm. Các tên cung khác là ấn son viền.
- **Khung lá số:** viền son hai nét, góc vuông như lá số in.
- **Nút:**
  - nút đang chọn (lớp vận, khung phải, chế độ lá số, âm/dương lịch) tô mực;
  - thẻ chủ đề đang chọn gạch chân son;
  - nút hành động (Lập lá số, Gửi, Cuộc trò chuyện mới) tô son.
- **Biểu đồ và thẻ:** biểu đồ năm mặt đổi sang son, nhãn chữ có chân. Ba thẻ dưới biểu đồ có gạch son trên đầu. Tiêu đề mục có hình thoi son.
- Sáng và Tối giữ nguyên màu; chỉ đổi viền và đường tam phương.

### Dàn chữ phần luận
- Bỏ giới hạn 62 ký tự. Đoạn văn trải kín bề ngang khung phải như Ouranic: chữ 17,5 px, khoảng dòng 1,9; từ 1900 px trở lên chữ 18,5 px.
- Chỉ "Một câu định giọng" thụt vào thành khối trích dẫn có vạch trái (son ở theme Ấm).
- Điện thoại vẫn giữ cỡ chữ riêng.

### Tranh trang chủ
- Bốn tranh mới dựng hoàn toàn bằng mã trong `nguon/ve_tranh.html`, xuất ra `assets/tranh/*.webp` bằng `node nguon/ve_tranh.mjs <playwright>`. Bản dựng tự nhúng các file này.
  - Tử Vi: trời chàm vân mực, vòng mười hai cung nhũ vàng, chòm Bắc Đẩu và sao Tử Vi, núi xa.
  - Bát tự: nền mực nâu, bốn trụ sáng, năm đốm ngũ hành.
  - Xem hợp: nền hồng tím, hai vòng nhũ vàng giao nhau.
  - Thư viện: nền ngọc, trăng khuyết, chồng sách.
- Nền là vân mực loang có gân nhũ vàng (domain-warped noise).
- Giới hạn: tranh Ouranic là tranh vẽ người, kiểu hội họa, mà bằng mã thì không vẽ được người đẹp như vậy. Muốn có tranh nhân vật thì cần tranh thật, do người vẽ hoặc tạo bằng công cụ vẽ ảnh, đặt vào `assets/tranh/` cùng tên file.

### Sửa thêm
- Đo tràn chữ bằng Range thay cho scrollWidth. scrollWidth làm tròn nên bỏ sót những chữ tràn dưới nửa điểm ảnh, ví dụ "Văn Xương" ở khổ 1440 bị cắt mất dấu móc. Chữ sát mép dưới 1 px giờ cũng chiếm cả hàng. `do_o_cung.mjs` đo theo cách mới.
- Phông chữ tải xong thì lá số tự đo lại (sự kiện `loadingdone`).
- `kiem_tuan_triet.mjs` có thêm biến `THEME=am`; `kiem_tuong_phan.mjs` có thêm các cặp viền, đường tam phương và nút đang chọn.
- `build.mjs` thêm Noto Serif 400, 600, 700 cho PA4. File PA4 tăng từ 1,08 MB lên khoảng 1,8 MB, gồm cả bốn tranh.

### Kết quả kiểm vòng 2
- Tương phản: 72/72 cặp tĩnh ở mỗi theme đạt; quét chữ thật trên trang ở cả ba theme đều đạt.
- Ô cung (6 lá số khó và lá số mẫu, khổ 1440, 1920, 2560, cả ba theme): 0 chữ bị cắt, 0 ô tràn, 0 ô phải thu chữ.
- Tuần, Triệt: 24/24 vị trí ở 390, 1440, 1920, 2560, cả theme Sáng và Ấm.
- Tương tác: 19/19. Trợ năng: đạt.
- PA1–PA3: 36/36 ảnh trùng từng điểm ảnh với vòng trước.

### Còn để ý
- Ở khổ 1440 theme Ấm, chính tinh chữ có chân rộng hơn, nên nhãn Tứ Hóa của "Thái Dương", "Thiên Đồng" xuống dòng dưới tên sao. Không bị cắt, nhưng chưa gọn bằng theme Sáng.

## Vòng 3: theo `docs/thiet_ke/YEU_CAU_PA4.md` (27/11/2026, tối)

File yêu cầu ở `docs/thiet_ke/` lúc đầu thiếu mục 10. Bản đầy đủ nằm ở `Claude outputs/YEU_CAU_PA4.md`, chỉ thêm mục 10 so với bản kia. Mình chép bản đầy đủ đè lên bản ở `docs/thiet_ke/`.

Kế hoạch: `docs/superpowers/plans/2026-11-27-pa4-vong3.md`. Danh sách kiểm có bằng chứng từng mục nằm trong `PLAN.md`.

### Giai đoạn 1: theme Ấm "Kem và đồng" (mục 7)

**Đã làm:**
- Bỏ hết bản Ấm cũ:
  - vân giấy và `--tex-*`;
  - ấn "TỬ VI" nghiêng;
  - viền son hai nét;
  - chữ có chân cho thân bài và cho số.
- Bảng màu mục 7 nằm ở tầng gốc (`--p-kem-*`, `--p-dong-*`, `--p-kim`, `--p-thuy`, `--p-moc`, `--p-hoa`, `--p-tho`, `--p-tu`, `--p-triet`) và tầng vai trò của `pa4_theme.css`. Phần trình bày viết thẳng vào `pa4_o.css`, không còn dạng ghi đè.
- Lá số:
  - khay kem đậm, quầng vàng nhạt, viền đồng mảnh, bo 22;
  - 12 thẻ cung tách rời, cách 7, bo 11, bóng rất nhẹ; ô giữa bán trong suốt;
  - mọi sao tô theo ngũ hành;
  - độ sáng là chữ tắt trong khung nhỏ;
  - Mệnh là nhãn đỏ đặc chữ kem;
  - Tuần là viên đỏ, Triệt là viên xám tím;
  - ô giữa có chữ 紫 微 斗 數 màu đồng, dưới là "TỬ VI" đặt ngay ngắn.
- Phông:
  - Fraunces 400–700, có bộ chữ tiếng Việt, gói trong `build.mjs`, dùng cho tiêu đề, chính tinh, can chi, tên cung;
  - Be Vietnam Pro cho giao diện và thân bài;
  - IBM Plex Mono cho số.
- Điểm nhấn:
  - nhóm nút và tab: rãnh kem; mục đang chọn là thẻ kem sáng có gạch đồng;
  - nút chính tô đồng chuyển nhẹ, chữ kem;
  - mục chọn dạng thẻ (vận, giới tính): nền vàng nhạt, viền đồng;
  - ảnh đại diện vàng nhạt; biểu đồ nét đồng.
  - Đỏ chỉ còn ở Mệnh, sao Hỏa, Tuần và Hóa Kỵ.
- Chọn cung: cung không liên quan mờ đi (ở cả ba theme, xem ghi chú bên dưới). Cung chọn viền mực, tam phương tứ chính viền đồng, đường nối nét đứt màu đồng.

**Kiểm:** `kiem_tuong_phan.mjs` có thêm toàn bộ bảng mục 7, đo trên nền trang, khay và thẻ.
- Mọi cặp chữ đạt từ 4,5:1, cả phần tĩnh lẫn phần động, ở ba theme.
- Script mới đo đúng nền chuyển màu (nút đồng) và màu `color-mix`.

**Ảnh:** `anh/v3_so_am_may_tinh.png`, `anh/v3_so_am_the_van.png`, `anh/v3_so_am_trang_nhap.png`.

**Chỗ lệch:**
- Bảy nét trang trí trong bảng mục 7 thấp hơn ngưỡng 3:1 của nét giao diện:
  - viền ô `#D6C8A8`: 1,63;
  - viền khay `#C2AD7E`: 1,98–2,16;
  - đường nối và viền tam phương `#B8924A`: 2,85.
  - Script ghi nhận các nét này, không tính là trượt. Lá số vẫn rõ nhờ ô tách rời, bóng và phần làm mờ. Xem mục "Cần người dùng quyết".
- Chữ 紫微斗數 dùng phông Hán có sẵn trong máy (không gói phông Hán), nên trên Windows nét chữ hơi khác ảnh xem thử.

### Giai đoạn 2: trang nhập và hai nút góc (mục 5, 6)

**Dòng giờ:** "20:00 thuộc **giờ Tuất** (19:00–20:59)", một phông, chỉ tên giờ đậm.
- Khi chọn "không biết giờ sinh", dòng đổi thành "Lập theo **giờ Tý** (23:00–00:59)".
- Bỏ con dấu tròn và chữ đơn cách, ở cả ba theme.
- Đã soát chữ bằng `design:ux-copy`; giữ đúng câu của yêu cầu.

**⤢ Mở rộng:** phần luận chiếm hết bề ngang, lá số ẩn đi. Bấm lại hoặc nhấn Esc thì về như cũ.
- Esc gỡ từng lớp một, theo thứ tự: menu tải, lá số phóng to, tấm chi tiết, mở rộng, cung đang chọn.

**⤓ Tải về:** menu nhỏ, có điều khiển bằng bàn phím, gồm hai mục.
- "Ảnh lá số (PNG)":
  - dựng riêng một lá số ngoài màn ở bề rộng gốc, xuất ảnh rộng 1662 px (2 × 831);
  - thư viện `html-to-image` 1.11.11 gói sẵn trong file, chạy được bằng file://;
  - tên file dạng `la-so-19-09-1990.png`.
- "Bài luận (in hoặc lưu PDF)": trang in riêng gồm tiêu đề, lá số ở đầu trang, rồi bài luận của chủ đề đang xem, các mục gập mở hết.

**Kiểm:** `nguon/kiem_vong3.mjs`, ba theme, mọi ca đạt.

**Ảnh:** `anh/pa4v3_1536_am_morong.png`, `anh/pa4v3_xuat_*.png`, `anh/pa4v3_in_*.png`.

### Giai đoạn 3: lá số một bản vẽ gốc, thu phóng đều (mục 3)

**Đã làm:**
- `W0` = 831 px CSS, là bề rộng khung lá số đo được ở khổ 2048.
- Mọi kích thước trong lá số viết theo `calc(N * var(--u))`, với `--u = 100cqi / 831`. Container là `.fr-c`; `--u` là biến `@property` kiểu độ dài. Phạm vi gồm:
  - chữ, khoảng đệm, khoảng cách ô, viền, góc bo;
  - nhãn Tuần/Triệt, các hướng;
  - nét và chấm của đường nối.
- Không dùng `transform: scale`, không chụp thành ảnh.
- Phần "cho vừa ô" (sao nào chiếm cả hàng, chân ô hai tầng, ô thu chữ) luôn đo ở cỡ gốc rồi giữ nguyên ở mọi cỡ. Nhờ vậy bố cục bên trong không bao giờ tự xếp lại.
- Cỡ theo màn:
  - máy tính: cột lá số `clamp(652px, 44vw, 860px)`, tức rộng `W0` khi đủ chỗ và không dưới 0,75 `W0` (u = 0,748 ở 1440 và 1280);
  - từ 1100 trở xuống: xếp chồng, lá số rộng hết khung;
  - điện thoại: lề 13 px.
- Mục 3.5: phụ tinh xếp hai cột như tuvicac, cát tinh cột trái, sát tinh cột phải căn phải. Tạp diệu và sao lưu xếp tiếp bên dưới.
- Điện thoại:
  - nút "Phóng to" hoặc chụm hai ngón mở lá số toàn màn;
  - trong đó lá số được dựng lại ở bề rộng 1 đến 2,5 lần màn hình nên chữ vẫn sắc; kéo để xem, chụm để phóng, có nút −/+;
  - chạm một cung thì hiện đường nối, kèm tấm trượt lên từ đáy;
  - trong tấm: ô đó vẽ lại ở cỡ chữ thật, câu tam phương tứ chính, nút "Đọc luận cung này" (chuyển sang tab Luận giải);
  - "Tải lá số" dùng chung phần xuất PNG.

**Kiểm:**
- `nguon/so_la_so.mjs`: trước và sau khi đổi đơn vị, 6/6 ảnh khung lá số ở 2048 (ba theme, chưa chọn và chọn Mệnh) trùng 0 điểm ảnh.
- `do_o_cung.mjs` (viết lại): 7 lá số khó, 7 khổ (2048, 1536, 1440, 1280, 1024, 768, 390), ba theme:
  - 0 chữ bị cắt, 0 ô tràn, không "+n", không "…";
  - không chữ nào nhỏ hơn cỡ gốc;
  - vị trí từng sao trong lưới trùng nhau ở mọi khổ.
- `kiem_tuan_triet.mjs` (thêm phần đường nối và hướng), 7 khổ, ba theme đều đạt:
  - Tuần/Triệt đúng ở 24 vị trí;
  - chấm nằm đúng giữa cung, đủ 4 nét, cho cả 12 cung;
  - 12 hướng nằm trong khung và không đè lên lá số.

**Ảnh:** `anh/v3_so_am_dien_thoai.png` (đặt cạnh ảnh đích; lá số rộng 364 px, ảnh đích khoảng 343 px; đủ phụ tinh), `anh/thu_o_cung_*.png`.

**Chỗ lệch và lý do:**
- Sau khi đã kiểm trùng điểm ảnh, mình mới thêm hai thay đổi, nên lá số ở 2048 nay khác bản cũ đúng hai chỗ:
  - cột cát/sát theo mục 3.5;
  - sửa lỗi cũ: đường nối và nhãn Tuần/Triệt lệch 1,75 đơn vị vì tính từ mép ngoài viền khung.
- Nét không mỏng hơn một điểm ảnh thật: mức sàn là `--dp`, tức 1 px CSS trên màn thường, 1/3 px CSS trên màn mật độ 3. Nếu dùng sàn 1 px CSS như ví dụ trong yêu cầu, viền sẽ lấy mất bề ngang ô khi lá số nhỏ và cắt chữ chân ô.
- Ở cỡ rất nhỏ, chữ vòng sao ở chân ô có thể nhô vào khoảng trống 6 đơn vị trước cột can chi (dưới 1,5 px) thay vì bị cắt. Đã kiểm không đè lên chữ khác.
- Máy tính bảng xếp chồng, lá số rộng tối đa 960 px, tức u khoảng 1,15, để chữ không quá to.
- Chụm hai ngón chỉ kiểm được qua hàm phóng: Playwright không giả lập ổn cử chỉ hai ngón. Cần thử trên điện thoại thật.

### Giai đoạn 4: điện thoại theo Ouranic (mục 4)

**Trang chủ:**
- thanh đầu có chữ hiệu và phụ đề bên trái, nút giao diện và nút ☰ bên phải;
- bốn tranh rộng hết màn, tỉ lệ 4:5, xếp dọc;
- chữ đè phần dưới tranh: "0N / tên phụ" nhỏ giãn chữ, tên mục lớn, một câu mô tả; mục chưa có ghi "Sắp có";
- cuộn dừng nhẹ (`scroll-snap-type: y proximity`);
- tấm đi vào màn rõ dần trong 350 ms, bỏ khi người dùng chọn giảm chuyển động;
- ☰ mở tấm danh sách mục kèm liên kết chân trang;
- hàng chip đã bỏ.

**Trang lá số:**
- thanh đầu: "‹", ngày sinh, nút giao diện;
- ngay dưới là ba tab Lá số, Luận giải, Hỏi AI; mặc định mở Luận giải;
- tab Lá số gồm, từ trên xuống: tầng thời gian trượt ngang, "Phóng to", "Tải lá số", lá số, dòng gợi ý, thẻ đại hạn và lưu niên trượt ngang;
- bộ ba nút Chính tinh / Tam hợp, đủ sao / Vận hạn đã bỏ ở mọi khổ.

**Kiểm:** `kiem_tro_nang.mjs` chạy 8 trạng thái điện thoại: 0 vùng chạm dưới 44 × 44, không thiếu tên hay nhãn, phóng 200% không tràn ngang.

**Ảnh:** `anh/v3_so_sang_dien_thoai.png`, `anh/v3_so_trang_chu_dien_thoai.png`.

**Chỗ lệch:** trên điện thoại ẩn hàng bật/tắt lớp sao (Chính tinh, Phụ tinh, Tạp diệu) vì danh sách tab Lá số trong yêu cầu không có. Máy tính vẫn giữ hàng này.

### Giai đoạn 5: theme Tối

Mọi thay đổi bố cục đều dùng biến chung nên Tối có đủ, màu giữ nguyên.

Riêng phần làm mờ khi chọn cung: nay chỉ làm mờ chữ trong ô, nền ô giữ đặc. Trước đây cả ô bán trong suốt nên nền khung lộ ra thành màu xám.

**Ảnh:** `anh/v3_toi_dien_thoai.png`, `anh/pa4v3_2048_toi_*.png`.

### Giai đoạn 6: kiểm cuối

**Bộ ảnh:** `anh/pa4v3_<khổ>_<theme>_<trạng thái>.png`, 133 ảnh.
- Khổ: 2048, 1536, 1440, 1280, và 390 với `deviceScaleFactor` 3.
- Theme: Sáng, Ấm, Tối.
- Trạng thái:
  - trang chủ đầu trang và sau khi cuộn (`chu1`, `chu2`), menu điện thoại (`menu`);
  - trang nhập (`nhap`);
  - lá số chưa chọn (`laso`), chọn Mệnh (`menh`), có tấm chi tiết trên điện thoại;
  - phóng to (`phong`), đại hạn (`daihan`);
  - Luận giải (`luan`), Hỏi AI (`ai`).

**Kết quả các phép kiểm, đều đạt:**
- `kiem_tuong_phan`;
- `kiem_tuong_tac` (19/19);
- `kiem_vong3` (ba theme, cộng 11 ca điện thoại);
- `kiem_tro_nang`;
- `kiem_tuan_triet`;
- `do_o_cung`.

**PA1–PA3:** bản dựng lại trùng từng byte với file đang có. So ảnh 36 ảnh có một điểm ảnh khác, nhưng điểm này cũng khác khi chụp chính file cũ hai lần, nên là nhiễu của lúc chụp.

**Rà trợ năng** (`design:accessibility-review`), đã sửa ba chỗ:
- lớp phóng to và tấm menu trang chủ giờ giữ tiêu điểm bên trong;
- mở tấm chi tiết bằng bàn phím thì tiêu điểm vào nút đóng;
- ba tab trỏ tới vùng nội dung (`aria-controls`).

Còn lại không có lỗi nặng. Chữ trong cung bị làm mờ thấp hơn 4,5:1 là chủ ý, để làm nền cho cung đang chọn.

File PA4 nay 1,73 MB. Chưa commit.

### Cần người dùng quyết

1. **Nét đồng của Ấm:** đường nối và viền tam phương `#B8924A` chỉ đạt 2,85:1 trên thẻ, viền ô 1,63:1. Có hai cách:
   - đổi nét đồng sang `#9C7A3A` (3,93:1 trên thẻ, 3,36:1 trên khay) để đạt chuẩn nét giao diện;
   - giữ đúng bảng mục 7.
2. **Trang in:** hiện in đúng theme đang xem, kể cả nền, nên in từ Tối sẽ ra trang tối. Có muốn trang in luôn dùng nền sáng không?
3. **Tấm chi tiết cung trên điện thoại** cao tối đa 58% màn, che nửa dưới lá số (đường nối phần dưới bị che). Có hai cách:
   - giữ như vậy;
   - cho tấm thấp hơn và cuộn bên trong.
4. **Cột cát trái, sát phải** (mục 3.5) làm ô chỉ có sát tinh dư một hàng trống ở cột trái. Hỏi để chắc đây đúng là cách bạn muốn.
5. **Làm mờ cung không liên quan:** vòng 2 đã bỏ phần này, nhưng mục 1 của yêu cầu ghi "giữ". Mình đã dựng lại ở cả ba theme. Cần bạn xác nhận.

### Vòng 3, bổ sung theo trả lời của người dùng

**Trả lời của người dùng:**
- Theme nào thì in ra màu đó. Giữ như hiện tại.
- Tấm chi tiết cung che lá số là hợp lý, được phép che nhiều hơn. Cần thêm mô tả ngắn về cung.
- Xếp cát trái, sát phải thì được. Nếu các trang khác trình bày khác thì nêu ra để xem xét.
- Giữ phần làm mờ cung không liên quan.

**Đã làm:**
- **Trang chủ máy tính:** tranh mặc định hiện sáng rõ, không lớp phủ, không chữ, như Ouranic. Mô tả chỉ hiện khi:
  - di chuột vào tranh;
  - tranh có tiêu điểm bàn phím;
  - trên máy cảm ứng: chạm lần đầu để hiện mô tả, chạm lần nữa mới mở mục.
  - Mục "Sắp có" cũng nhận tiêu điểm bàn phím để đọc được mô tả. Bỏ lớp làm nhạt màu cho các mục này.
  - Ảnh: `anh/v3_so_trang_chu_may_tinh.png`.
- **Tấm chi tiết cung:**
  - thêm một câu ngay dưới tên cung, ví dụ "Cung Mệnh nói về con người, tính cách và khuynh hướng chung của cả đời. Đinh Hợi, đại hạn 5–14 tuổi.";
  - tấm cao tối đa 72% màn (trước là 58%).
  - Ảnh: `anh/pa4v3_390_am_menh.png`.
- **Nét đồng của Ấm:** ảnh so hai màu ở `anh/v3_so_net_dong.png`. Chưa đổi, chờ người dùng chọn.

**Cách các trang khác xếp phụ tinh trong ô** (theo ảnh khảo sát trong `docs/khao_sat/` và `gop_y/`):
1. **Lá số Việt truyền thống** (tuvicac, các phần mềm Tử Vi kiểu Tân Biên): sao tốt cột trái, sao xấu cột phải. PA4 đang theo cách này.
2. **Ouranic:** không chia trái phải theo tốt xấu.
   - Mọi sao xếp hai cột theo thứ tự: chính tinh trước, rồi phụ tinh.
   - Loại sao phân bằng màu: chính tinh đỏ, phụ tinh xanh hoặc tím.
   - Mỗi sao có một dòng chữ nhỏ ghi độ sáng ngay dưới tên.
3. **ziwei.pub (dùng iztro):**
   - cột trái: chính tinh và phụ tinh chính, độ sáng ghi liền sau tên;
   - cột phải: tạp diệu chữ nhỏ màu xám, căn phải;
   - sao lưu và vận ở dòng dưới.
4. **Nhật Nguyệt (nhatnguyet.org):** trang lập số đặt bài tóm tắt lên trước. Lá số dùng lưới chữ đều cỡ, không chia cột theo tốt xấu.

**Lượt sau, theo trả lời tiếp của người dùng:**
- **Nét đồng:** người dùng chọn bản đậm hơn. Đường nối, chấm và viền ba cung tam phương của Ấm nay dùng `--p-dong-net` `#9C7A3A`, đạt 3,93:1 trên thẻ. Trang trí (hình thoi đầu mục, viền trên thẻ ba ý, quầng khay) vẫn giữ `#B8924A`. Phép kiểm tương phản nay chỉ còn ghi nhận 4 nét trang trí: viền ô và viền khay.
- **Phụ tinh xếp lệch:** người dùng giữ cách cát trái, sát phải, nhưng thấy nhiều chỗ xếp lệch. Có hai nguyên nhân:
  - tạp diệu xếp thành khối riêng bên dưới, nên cột phải lẫn sát tinh căn phải với tạp diệu căn trái;
  - ô nhiều sát tinh hơn cát tinh bị trống ô trái phía trên.
- **Cách sửa** (`PA4.xepCot`): tạp diệu và sao lưu lấp vào cột đang ngắn hơn; cột trái căn trái, cột phải căn phải. Không còn ô trống, mép chữ hai cột thẳng, lá số gọn hơn.
- Ảnh trước và sau: `anh/v3_so_xep_phu_tinh.png`.
- Chạy lại mọi phép kiểm, đều đạt:
  - ô cung 7 khổ × 3 theme, bố cục trong ô trùng nhau ở mọi khổ;
  - Tuần/Triệt, đường nối, hướng ở 7 khổ × 3 theme;
  - tương phản, tương tác 19/19, vòng 3.
- Đã chụp lại toàn bộ ảnh có lá số.
