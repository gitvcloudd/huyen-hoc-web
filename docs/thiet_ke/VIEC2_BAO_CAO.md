# Báo cáo Việc 2: website thật, Bát tự hoàn chỉnh

Làm theo `docs/thiet_ke/YEU_CAU_VIEC2.md`. Danh sách ô có bằng chứng nằm trong `PLAN.md` (các dòng bắt đầu bằng "V2:").

Mọi ảnh chụp ở đây dùng lá số giả:
- Tử Vi: 19/9/1990 20:00, nam;
- Bát tự: 12/8/1994 07:20, nữ.

Ảnh lưu trong `docs/thiet_ke/viec2_anh/`.

## Giai đoạn 0: chốt PA4

Đã commit PA4 vòng 3 (`5ca71c5`), commit yêu cầu Việc 2, và đẩy `main` lên kho riêng tư `huyen-hoc-web`.

## Giai đoạn 1: nền ứng dụng

### Những điểm của Next.js 16.4 ảnh hưởng tới cách làm

Đọc trong `web/node_modules/next/dist/docs/`.

- **Cache Components đang bật** (`cacheComponents: true` trong `next.config.ts`):
  - phần nào đọc URL (`useSearchParams`, `params`) hoặc dữ liệu chỉ có ở trình duyệt thì phải nằm trong `<Suspense>`;
  - trang kết quả dùng `use(browser())` của React 19.3, nên chỉ dựng trong trình duyệt; phần còn lại vẫn dựng sẵn;
  - trang nhập đọc `?mon=` trong một thành phần máy chủ bất đồng bộ đặt trong `Suspense`. Trong lúc chờ, biểu mẫu mặc định hiện ra trước.
- **`params` và `searchParams` chỉ đọc bất đồng bộ.** Kiểu `PageProps`, `LayoutProps` do Next tự sinh lúc dựng.
- **Turbopack là mặc định.** `next dev` và `next build` ghi ra hai thư mục riêng, chạy song song được.
- **`next lint` đã bỏ**, dùng `eslint` trực tiếp. Bộ quy tắc mới của React Compiler bắt nhiều lỗi mà trước đây không bị bắt:
  - tạo thành phần ngay trong lúc dựng;
  - gọi `setState` trực tiếp trong effect;
  - gọi `Date.now()` trong thân thành phần.
- **Theme** đặt bằng một đoạn script trong `<head>`, chạy trước lần vẽ đầu (theo hướng dẫn "Preventing Flash"), kèm `suppressHydrationWarning` trên `<html>`.
- **Nhiều layout gốc:** các trang thiết kế cũ `/thiet-ke/*` chuyển vào nhóm tuyến `(thiet-ke)` có layout gốc riêng. Website mới ở nhóm `(site)`. Hai bên không dùng chung CSS; đi từ bên này sang bên kia thì trang tải lại.

### Đã làm

- **Bộ biến ba theme:** `web/src/styles/pa4/` chép nguyên từ PA4 bằng `web/scripts/chep_css_pa4.mjs`. Sửa giao diện Tử Vi thì sửa ở PA4 rồi chạy lại script này.
- **Bảng ngũ hành ba bậc** (mục 8): `web/src/styles/ngu-hanh.css`.
  - Chỉnh duy nhất một màu khởi điểm: Thổ bậc vừa ở theme Sáng đổi từ `#C98A12` (2,95:1 trên nền trắng) sang `#C48610` (3,10:1).
- **Phông tự chứa** (`@fontsource`, đúng các độ đậm PA4 dùng), không gọi Google Fonts lúc chạy.
- **Theme** lưu trong trình duyệt (khóa `hh-theme`).
- **Khung trang** (`web/src/components/khung/`):
  - thanh đầu: tên trang, menu môn, "Lá số đã lập", bộ chọn theme;
  - chân trang;
  - trang "Sắp có";
  - thanh đầu trang kết quả: quay lại, ngày sinh, công tắc Tử Vi / Bát tự, tầng thời gian, ba tab trên điện thoại;
  - Hỏi AI (chưa nối, ghi rõ).
- **Hồ sơ** (`web/src/lib/ho-so.ts`):
  - mã 12 ký tự ngẫu nhiên lấy từ `crypto.getRandomValues`, bỏ các chữ dễ nhầm;
  - danh sách lưu trong localStorage, bọc try/catch;
  - ngày giờ sinh mã hóa trên URL, ví dụ `/ho-so/<mã>/tu-vi?l=duong&d=1990-09-19&g=nam&gio=20:00`.
- **Tuyến:** `/`, `/lap-la-so`, `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/phuong-phap` (trang chữ ngắn, ghi "Sắp viết"), `/thu-vien`, `/xem-hop` ("Sắp có").

## Giai đoạn 2: trang chủ và trang nhập

- **Trang chủ** (`web/src/components/trang-chu/TrangChu.tsx`), chuyển nguyên PA4:
  - máy tính: cuộn từng tranh có dừng, tranh sáng rõ, mô tả chỉ hiện khi di chuột, có tiêu điểm hoặc chạm lần đầu;
  - điện thoại: tranh rộng hết màn xếp dọc, menu dạng tấm (có thêm "Lá số đã lập");
  - đủ bốn tranh. Bát tự nay bấm vào được; Xem hợp và Thư viện ghi "Sắp có".
- **Trang nhập chung** (`web/src/components/nhap/LapLaSo.tsx`):
  - một biểu mẫu cho mọi môn;
  - chọn xem trước Tử Vi, Bát tự hoặc cả hai, mặc định theo tranh vừa bấm;
  - lối "Dùng hồ sơ đã có";
  - dòng giờ như PA4;
  - ô nơi sinh không bắt buộc; ô tháng nhuận hiện khi chọn âm lịch.
- **Kiểm:** các ca trang chủ và trang nhập trong `web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs` đều đạt.

## Giai đoạn 3: trang Tử Vi

**Đã làm:**
- `core.js`, `pa4_o.js`, `pa4_luan.js` chuyển thành ba mô-đun TypeScript:
  - `web/src/lib/tuvi/core.ts`: lập số, vận, quan hệ cung, luận mẫu;
  - `hinh.ts`: đo cho vừa ô ở cỡ gốc, cột cát/sát, Tuần/Triệt, đường nối, hướng;
  - `luan.ts`: bài luận mẫu.
- Ô cung, ô giữa, khung phân tích, Hỏi AI, tấm chi tiết, lớp phóng to và trang in là thành phần React (`web/src/components/tuvi/`). Cấu trúc thẻ và lớp CSS giữ đúng như PA4.

**So điểm ảnh** (`web/scripts/kiem/so_tu_vi.mjs`): khung lá số `#fr` của PA4 so với bản Next.js; 2048, 1440, 390 (dpr 3) × ba theme × chưa chọn / chọn Mệnh; 18 ca.
- 15 ca trùng theo ngưỡng (dưới 0,5% điểm ảnh khác, không điểm nào lệch quá 96/255). Ở 2048, chỉ 30–45 điểm ảnh khác, đều ở mép chữ.
- 3 ca vượt ngưỡng, đã xem từng ca, đều do làm tròn khi vẽ:
  - Tối 1440 và Tối 390, chưa chọn: 9–10 điểm ảnh lệch tới 113/255, nằm trên nét đứng của chữ "l" trong "Âm lịch". Nguyên nhân là chữ đặt ở vị trí lẻ điểm ảnh con. Ảnh phóng to: `viec2_anh/so_tu_vi/zoom_lech.png`.
  - Tối 390, chọn Mệnh: 0,57% điểm ảnh khác, lệch tối đa 70/255. Chỉ khoảng 250 điểm lệch quá 8/255, nằm dọc nét đứt của đường nối qua ô giữa. Phần còn lại chênh 1–8 mức sáng ở mép chữ.
- Khi so lá số, tấm chi tiết cung trên điện thoại được ẩn đi, vì đó là lớp đè lên trang chứ không thuộc lá số.

**Các phép kiểm PA4 chạy trên bản Next.js**, đều đạt:
- `kiem_la_so_tu_vi.mjs`:
  - ô cung: 7 lá số khó × 5 khổ (2048, 1440, 1024, 768, 390) × 3 theme: 0 cắt chữ, 0 tràn ô, không "+n" hay "…", không chữ nào nhỏ hơn cỡ gốc, bố cục trong ô trùng nhau ở mọi khổ;
  - Tuần/Triệt 24 vị trí, đường nối 12 cung, 12 hướng × 7 khổ × 3 theme.
- `kiem_tuong_tac_tu_vi.mjs`: 45/45 ca, gồm 19 ca của PA4 và các ca vòng 3 (⤢, ⤓, PNG 1662 px, in, Esc gỡ từng lớp, ba tab, tấm chi tiết, phóng to 2,5 lần), cùng trang chủ và trang nhập.
- `kiem_tuong_phan.mjs`:
  - phần tĩnh: 85/85 cặp mỗi theme, gồm bảng ngũ hành;
  - phần động: mọi chữ trên các trang đã có.

**Chỗ khác PA4:**
- Thanh đầu bỏ ô tài khoản giả "Vương Nguyễn", thay bằng "Lá số đã lập" và công tắc môn, theo mục 4.
- "Lá số gần đây" ở trang nhập đổi thành "Lá số đã lập", dùng chung với thanh đầu.

## Giai đoạn 4: dữ liệu Bát tự

### Hàm Python và kiểm khớp

**Hàm Python** (`web/api/bat_tu.py`):
- chạy đúng hai dòng lệnh như người chạy tay: `bazi_calc.py --ngay … --gio … --gioi … --nam-xem 2026 --json --luu phieu.json`, rồi `phieu_may.py --phieu phieu.json --luu phieu_may.json [--nen …]`;
- đọc nguyên văn hai tệp kết quả và trả về dạng chuỗi;
- viết theo chuẩn Vercel (lớp `handler` nhận POST). Khi chạy máy nhà, route Next.js `POST /api/bat-tu` gọi cùng file này qua stdin và stdout.

**Kiểm khớp** (`web/scripts/bat-tu/kiem_khop.mjs`): 4/4 ca, cả `phieu.json` lẫn `phieu_may.json` qua trang web trùng từng byte với khi chạy thẳng script.
- Các ca: lá số giả và ba ca mẫu. Ba ca chạy với `BAT_TU_CA_MAU=1`, kèm NỀN lấy từ dòng NEN của phiếu luận.
- Đối chiếu thêm với tệp đã lưu trong thư mục ca: `phieu.json` trùng. `phieu_may.json` khác, vì tệp đã lưu do R12-may 1.0 tạo, còn `engine/` hiện là R12-may 1.1.

**Không biết giờ sinh:** hàm lập theo 00:30, tức giờ Tý, giống trang Tử Vi.

**Về Vercel:** tài liệu hiện hành (các trang functions/runtimes/python, api-directory, services, limitations) cho thấy ba điều.
- Thư mục `api/` có tệp `.py` thì mỗi tệp thành một hàm. Nhưng tài liệu không nói rõ cách này có chạy cùng một dự án Next.js hay không.
- Cách được ghi chính thức để chạy Python cùng một frontend là **Services**, đang ở bản beta. Mỗi service có thư mục gốc riêng, và đường dẫn công khai do mục `rewrites` của `vercel.json` định ra.
- Next.js không hỗ trợ `includeFiles` (phải dùng `outputFileTracingIncludes`). Hàm Python lại cần đọc `engine/` nằm ngoài thư mục `web/`.
- Vì chưa triển khai thật thì chưa kiểm chứng được, mình chưa đổi cách làm. Xem mục "Cần người dùng quyết".

### Bộ đổi bài luận

`web/src/lib/bat-tu/doi.ts`:
- `phieu_luan.md` → JSON: NC, NEN, KN, cơ chế, chân dung, kết luận theo chương, D3, T5, H7, các dòng "Không đủ căn cứ", DV, năm và cửa sổ tháng. Đọc đúng cách `kiem_phieu.py` đọc.
- `bai_luan.md` → JSON: chương → mục → đoạn, giữ bảng và danh sách.

**Kiểm thử** (`kiem_doi.mjs`): đúng trên cả ba ca, số cơ chế, chân dung, kết luận khớp `BAO_CAO.md` của gói (6/6/45, 6/6/52, 5/6/49), đủ 10 chương, bảng đại vận 10 hàng.

**Trường còn thiếu** (đưa vào "Cần dự án Bát Tự làm"):
- chưa có trường `ly:`;
- chưa ghi đoạn nào của bài viết từ kết luận nào;
- chưa có khối "Bộ máy lá số".

**Nhãn độ chắc:** R12 dùng "nói thẳng / nói kèm điều kiện / xu hướng", còn yêu cầu ghi "đã kiểm ngoài mẫu / theo sách / xu hướng". Giao diện hiện đúng nhãn của R12.

**Bài mẫu cho lá số giả** (`web/src/du-lieu/bat-tu-mau/`):
- viết tay đúng định dạng R12, để dựng giao diện và chụp ảnh báo cáo;
- không phải kết quả của skill, ghi rõ ngay đầu tệp;
- gồm 4 cơ chế, 5 chân dung, 20 kết luận, 5 năm, đủ D3, T5, H7 và "Không đủ căn cứ";
- `scripts/bat-tu/dung_mau.mjs` đổi bài mẫu sang `bat-tu-mau.json`.

**`GET /api/bat-tu/bai?ma=`** trả về:
- bài mẫu cho lá số giả;
- bài của ba ca, chỉ ở máy nhà khi bật biến môi trường, đọc qua hàm Python. Thư mục `goi_bat_tu/` nằm ngoài dự án web nên không vào bản triển khai;
- hồ sơ khác: `{"trang_thai": "chua"}`.

### Trỏ căn cứ tới chữ

`web/src/lib/bat-tu/can-cu.ts` tách trường "căn cứ" thành chip rồi tra từng chip:
- cơ chế C#: tra qua lời kỹ thuật của cơ chế;
- NC: trỏ tới nhật chủ;
- quan hệ: khớp với đường nối;
- chữ: có kèm trụ thì trỏ đúng trụ ("Nhâm tháng"), không kèm thì trỏ mọi chỗ có chữ đó.

Kết quả đo (`kiem_can_cu.mjs`): **367/554 chip tra được (66%)**.
- Lá số giả 83%; ca 1 61%, ca 2 76%, ca 3 59%.
- Tra được: mọi chip quan hệ, chữ, NC; cơ chế 157/175.
- Không tra được: các chip nói về đại vận, lưu niên, hoặc lời chung như "Kim vượng". Những chip này vẫn hiện, chỉ không làm sáng chữ nào.

Bộ đọc quan hệ (`web/src/lib/bat-tu/phieu.ts`):
- xác định thiên can hay địa chi, loại quan hệ (hợp, xung, hình, hại, phá) và hành hợp thành;
- gộp quan hệ lặp lại thành một đường nhiều chân, ví dụ "Giáp xung hai Canh" có ba chân;
- gắn "phản ngâm" vào quan hệ xung của cùng hai trụ.


## Giai đoạn 5: giao diện Bát tự trên máy tính

### Đã làm

Trang `/ho-so/[ma]/bat-tu` (`web/src/components/bat-tu/TrangBatTu.tsx`) nạp hai nguồn: `POST /api/bat-tu` (phieu.json, phieu_may.json từ bộ tính thật) và `GET /api/bat-tu/bai` (bài và phiếu luận). Khay trái rộng `clamp(440px, 38vw, 760px)`; màn ≤ 1100 px xếp chồng như PA4.

**Bàn tứ trụ** (`BanTuTru.tsx`):
- bốn thẻ, mỗi thẻ: dải 4 px màu vừa của hành can, tên trụ và dòng cung vị, thập thần (trụ Ngày ghi "Nhật chủ"), ô can, ô chi, tàng can, trường sinh, chip Không vong và Dịch Mã;
- ô can chi: nền nhạt, viền vừa, chữ Hán đậm, cỡ `clamp(44px, 11.5cqi, 52px)`; dưới ô là tên Việt (Fraunces ở Ấm) rồi âm dương và hành;
- các hàng của bốn thẻ thẳng nhau nhờ `grid-template-rows: subgrid`; mọi cỡ chữ theo bề ngang khay (container `khay`); khay hẹp hơn 560 px thì tàng can xếp hai dòng;
- thẻ Ngày viền màu nhấn của theme (Sáng: mực, Ấm: đồng `#9C7A3A`, Tối: mực phụ);
- mỗi chữ, kể cả tàng can, là một nút có tên đọc được ("Nhâm, can trụ Tháng, Dương Thủy, Thực Thần");
- trường sinh hiện hệ dương thuận âm nghịch; khi hệ ngũ hành đồng hành khác thì ghi thêm dòng nhỏ.

**Đường nối dây ngoặc** (`web/src/lib/bat-tu/ve-duong.ts`, thuần tính toán):
- mỗi quan hệ một làn; thiên can ở trên, địa chi ở dưới; làn xếp theo độ dài (ngắn gần thẻ), cùng độ dài thì đường bên trái trước;
- chân thẳng từ mép thẻ, góc bo 7 px; quan hệ ba chữ có ba chân;
- một cột nhiều chân thì chia khe 8–12 px. Thứ tự khe chọn để chân ít cắt đường khác nhất: chân của đường đi sang trái đứng trước, chân của đường đi sang phải đứng sau, đường xa hơn ra phía ngoài;
- đường vẽ từ làn gần ra làn xa, mỗi nét có nét màu nền rộng 7 px bên dưới, nên chỗ chân cắt đường khác có khe hở;
- nhãn là viên thuốc giữa hai chân đầu, viền cùng màu đường, giữ trong khung bàn; xung viền đứt, hình hại phá viền chấm, để không chỉ dựa vào màu;
- màu: hợp lấy bậc vừa của hành hợp thành ("cục Hỏa", "hướng Thổ"), xung nét đứt và hình hại phá nét chấm màu `--ink2`; đỏ chỉ còn cho Hỏa;
- rê hoặc chọn thì đường đó đậm, đường khác nhạt; chọn một chữ thì mọi đường có chữ đó đậm;
- quan hệ lặp lại gộp thành một đường nhiều chân; khi hai bên cùng lặp thì nhãn ghi "Hai Quý xung hai Đinh".

**Khối Ngũ hành** (`KhoiNguHanh.tsx`):
- vòng năm nút theo thứ tự tương sinh, Hỏa ở đỉnh; diện tích nút tỉ lệ lực máy đo, kèm số %;
- cung tương sinh có mũi tên; ngôi sao tương khắc nét mờ bên trong;
- nút nhật chủ ghi "Nhật chủ" cạnh tên hành;
- vòng ngoài: Dụng vòng đôi, Hỉ vòng đơn, Kỵ vòng đứt, lấy từ dòng NỀN; chưa có bài thì không vẽ và ghi rõ;
- thanh xếp chồng ghi "máy đo"; thanh vượng/nhược 5 nấc (theo phiếu luận nếu có, không thì theo máy); chip Cách, Dụng, Hỉ, Kỵ.

**Thước vận** (`ThuocVan.tsx`): đại vận (10 thẻ), lưu niên (5 năm bộ tính trả về), lưu nguyệt (12 tháng theo tiết). Tên can chi tô màu đậm theo hành từng chữ, dải hai màu ở đáy, chấm ở tháng là cửa sổ của phiếu luận, vạch "Tình cảm 2026–2028" dưới hàng lưu niên. Không tô đại vận tốt xấu.

**Khung luận** (`KhungLuan.tsx`):
- tab: Tổng quan · Tính cách · Gia đình · Sự nghiệp · Tài chính · Tình cảm · Con cái, hậu vận · Sức khỏe · Nơi ở · Nguyên tắc · Vận trình;
- Đọc bài: đúng văn bài, không chen gì. Xem căn cứ: giữ nguyên văn, thêm lớp căn cứ bên cạnh;
- Tổng quan: dải đầu trang màu hành nhật chủ (chữ Hán nhật chủ in mờ cỡ lớn) chứa chip và câu định giọng (câu đầu của phần Tóm tắt); rồi đoạn tóm tắt, thẻ "Nét riêng" có vế "Không phải:", "Những sợi chỉ chạy qua cả bài" (đời thường và lối tới chương chủ; tab căn cứ thêm dòng kỹ thuật), "Bộ máy lá số" (chỉ ở tab căn cứ), bảng dữ kiện đã khóa;
- thân chương 17 px; ô căn cứ gồm mã K, mức Riêng/Nhóm, nhãn độ chắc, lý giải, chip;
- D3 hai thẻ "Hợp, có điều kiện" và "Khó". T5 thẻ khoảng năm và ô "Kể một mốc thật" (khóa `hh-moc:<mã>` trong localStorage). H7 câu miễn trừ đúng nguyên văn skill, bỏ câu trùng trong bài để chỉ hiện một lần. "Lá số không trả lời được: …" chữ nhạt cuối chương;
- Vận trình: bảng đại vận (vận đang đi nền nhạt; tab căn cứ thêm cột quan hệ với nguyên cục); mỗi năm một thẻ (đoạn bài, dòng tương tác can chi ở tab căn cứ, cửa sổ tháng có ngày đơn cách và dòng tương tác của tháng, "Nên làm"); Tổng kết.

**Tương tác hai chiều:**
- lá số → bài (mọi lúc): bấm chữ hiện thẻ "Chữ Nhâm ở trụ Tháng · Thủy · Thực Thần", cơ chế có chữ đó, các đường có chữ đó và lối "Đọc ở chương … →". Bấm đường hiện chuỗi gốc trong phiếu, cơ chế và kết luận dùng quan hệ đó. Bấm đại vận, lưu niên, lưu nguyệt mở Vận trình đúng chỗ và đánh dấu;
- bài → lá số (chỉ ở tab căn cứ): rê chip, ô căn cứ, sợi chỉ, thẻ nét riêng thì chữ căn cứ sáng, phần còn lại mờ; bấm chip thì giữ sáng;
- Esc gỡ từng lớp: menu tải, chữ đang sáng, ⤢, chữ hoặc đường đang chọn;
- tầng thời gian trên thanh đầu (Bản mệnh, Đại vận, Lưu niên, Lưu nguyệt) chọn đúng tầng trên thước và mở Vận trình.

**⤢ và ⤓:**
- ⤢ ẩn khay, khung luận rộng hết. Khi phần nội dung rộng từ 980 px (khung luận khoảng 1.040 px trừ lề), ô căn cứ chuyển ra lề phải và dính theo khi cuộn.
- ⤓ "Ảnh khay lá số (PNG)": dựng riêng bàn và khối ngũ hành ở bề ngang 720, ảnh gấp đôi.
- ⤓ "Bài luận (in hoặc lưu PDF)": dựng trang in gồm khay rồi 11 chương ở chế độ Đọc bài.

**Bằng chứng:** `web/scripts/kiem/kiem_duong_noi.mjs` (105/105 ca), `web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs` (55/55 mục).

### Hợp đồng API

`POST /api/bat-tu`
- Vào: `{"lich": "duong"|"am", "d": "YYYY-MM-DD", "gio": "HH:MM"|null, "gt": "nam"|"nu", "nhuan": bool}`.
- Ra: `{"phieu": "<nguyên văn phieu.json>", "phieu_may": "<nguyên văn phieu_may.json>", "phien_ban": {...}}`, hoặc `{"loi": "..."}`.

`GET /api/bat-tu/bai?ma=<mã hồ sơ>` (thêm `&gia=dang` hoặc `&gia=loi` để giả lập):
- `{"trang_thai": "xong", "nguon": "mau"|"ca", "phieu_luan": PhieuLuan, "bai": BaiLuan}`: đã có bài. Kiểu `PhieuLuan`, `BaiLuan` ở `web/src/lib/bat-tu/doi.ts`.
- `{"trang_thai": "dang", "tien_do": TienDo, "phieu_luan"?: PhieuLuan, "bai"?: BaiLuan}`: đang luận. `bai` chỉ chứa các chương đã xong. Trang hỏi lại mỗi 10 giây cho tới khi có `xong`.
  - `TienDo = {"xong": số chương xong, "tong": 10, "cap_nhat": "ISO 8601", "chuong": [{"so": 1, "ten": "...", "trang_thai": "xong"|"dang"|"cho"}, …]}`.
- `{"trang_thai": "chua"}`: chưa có bài, chưa có việc luận nào.
- `{"trang_thai": "loi", "loi": "<lý do người đọc hiểu được>"}`, mã 4xx hoặc 5xx: trang hiện lý do và nút "Thử lại".

Ví dụ rút gọn (lá số giả, `&gia=dang`):
```json
{"trang_thai": "dang",
 "tien_do": {"xong": 4, "tong": 10, "cap_nhat": "2026-11-27T15:40:00Z",
   "chuong": [{"so": 1, "ten": "Bản thể, tính cách và con đường học tập", "trang_thai": "xong"},
              {"so": 5, "ten": "Tình cảm, bạn đời và gia đình riêng", "trang_thai": "dang"},
              {"so": 6, "ten": "Con cái, thế hệ sau và hậu vận", "trang_thai": "cho"}]},
 "phieu_luan": {"nen": {"cách": "LK-3", "dụng": "Hỏa", "hỉ": "Mộc, Thủy", "kỵ": "Kim, Thổ"},
                "coChe": [{"ma": "C1", "kyThuat": "Nhâm Thực Thần thấu tháng, gốc Thân…", "doiThuong": "nghĩ ra là muốn làm ngay…", "chuongChu": 3, "bieuHien": "…"}]},
 "bai": {"tieuDe": "LUẬN BÁT TỰ TỔNG QUAN", "mo": [],
         "chuong": [{"so": 1, "ten": "Bản thể, tính cách và con đường học tập", "khoi": [],
                     "muc": [{"ten": "Tính cách, cách ra quyết định…", "khoi": [{"kieu": "doan", "text": "Bạn quyết nhanh…"}], "con": []}]}]}}
```
Đường ống luận thật (Việc 3) chỉ cần trả đúng các dạng này, giao diện không phải sửa.

### Lệch so với yêu cầu

- Ô căn cứ nằm cuối chương (hoặc ở lề phải), không theo từng đoạn, vì phiếu R12.2 chưa nối đoạn với kết luận. Rê một đoạn văn vì thế chưa làm sáng chữ; rê ô căn cứ, chip, sợi chỉ, thẻ nét riêng thì có.
- Nhãn độ chắc hiện đúng nhãn R12 ("nói thẳng / nói kèm điều kiện / xu hướng"), không phải ba nhãn ghi trong yêu cầu.
- Nhãn đường nối có vùng chạm cao bằng khoảng cách làn (28–32 px, đạt 2.5.8 AA), chưa tới 44 px: cao 44 px thì các làn phải giãn gấp rưỡi. Mỗi quan hệ vẫn chọn được qua chữ ở hai đầu (thẻ chữ liệt kê quan hệ thành nút) và bằng bàn phím.
- Bộ tính chỉ trả 5 năm lưu niên (2026–2030), nên hàng lưu niên chỉ có 5 thẻ.
- Tầng thời gian của Bát tự chưa vẽ thêm trụ vận cạnh tứ trụ; nó chọn tầng trên thước và mở Vận trình.
- Mã hồ sơ của lá số giả Bát tự đổi từ `maubattu1994x` sang `maubattugia94`: mã cũ có chữ số `1`, không hợp quy tắc mã (`a–z`, `2–9`), nên trang báo "Không mở được lá số".

## Giai đoạn 6: điện thoại và ba theme

### Đã làm

- Điện thoại dùng ba tab của khung chung, mặc định Luận giải. Khay vừa 390 px: ô chữ 44 px, tàng can hai dòng, chữ nhỏ nhất 10,5 px.
- Thước đại vận trượt ngang; lưu niên 5 cột; lưu nguyệt lưới 4 cột.
- Chạm chữ, đường, đại vận, lưu niên thì tự sang tab Luận giải và đưa tiêu điểm vào thẻ chữ. Chạm chip căn cứ thì sang tab Lá số với chữ đã sáng, tiêu điểm vào chữ sáng đầu tiên.
- Bảng đại vận thu thành dạng xếp chồng. Nút "Tải lá số" ở đầu khay.
- Ba theme cho mọi thành phần Bát tự. Nền bàn: Sáng `--soft`; Ấm `--tray`, kèm viền và bóng như khung lá số Tử Vi; Tối `--soft`.

### Tương phản

`kiem_tuong_phan.mjs` đo thêm bậc vừa trên nền bàn (chỗ vẽ đường nối) thay vì trên giấy, nét `--ink2` trên nền bàn, chữ phụ trên thẻ. Hai màu khởi điểm của Sáng không đạt 3:1 trên nền bàn nên đã chỉnh:
- Kim vừa `#8A9099` (2,95:1) → `#868C95` (3,11:1);
- Thổ vừa `#C48610` (2,85:1) → `#BA800E` (3,11:1).

Phần động đo chữ thật trên nền thật ở 19 trang và trạng thái × 3 theme, trong đó có 7 trạng thái Bát tự (lá số, chọn chữ, chọn đường, căn cứ chương, vận trình, đang luận, lỗi; cả điện thoại).


## Giai đoạn 7: kiểm cuối và báo cáo

### Phép kiểm (mục 11)

Chạy trên bản dựng ở cổng 3100, sau một lần `npm ci` mới. Số đo đầy đủ, lệnh và ngưỡng ở `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`, Phần 5.

| Phép kiểm | Kết quả |
|---|---|
| `next build` | sạch, không cảnh báo |
| `eslint .` (cả `src` và `scripts`) | 0 lỗi, 0 cảnh báo |
| `tsc --noEmit` | sạch |
| Lỗi console ở mọi trang | không có (bộ chụp 90 ảnh và các bộ kiểm đều bắt lỗi trang, lỗi console) |
| Kiểm khớp bộ tính | 4/4 ca trùng từng byte |
| Bộ đổi bài luận | 3/3 ca |
| So điểm ảnh Tử Vi với PA4 | 15/18 trùng; 3 ca lệch như đã giải thích ở giai đoạn 3 (làm tròn ở theme Tối) |
| Phép kiểm PA4 chuyển sang: tương phản | đạt (87 cặp mỗi theme, 19 trang và trạng thái × 3 theme) |
| tương tác Tử Vi và khung chung | 45/45 |
| trợ năng (`kiem_tro_nang.mjs`, chuyển từ PA4, thêm 6 trạng thái Bát tự) | đạt |
| Tuần/Triệt, ô cung | đạt |
| Đường nối: 7 khổ × 3 theme × 5 lá số giả | 105/105 |
| Tương phản bảng ngũ hành | đạt sau khi chỉnh hai màu vừa của Sáng |
| Tương tác hai chiều, đang luận, lỗi | 55/55 |
| Ba ca người thật trong `.next` | không có (0 tệp chứa câu của ba bài, 0 tệp chứa `3_ca_mau`) |

### Rà trợ năng (`design:accessibility-review`, WCAG 2.1 AA)

**Phạm vi:** trang chủ, trang nhập, Tử Vi, Bát tự (mọi trạng thái), ba theme, máy tính và 390 px. Phần máy kiểm được chạy bằng `kiem_tro_nang.mjs`, `kiem_tuong_phan.mjs dong`, `kiem_tuong_tac_*.mjs`; phần còn lại rà bằng đọc mã và thao tác bàn phím trong các bộ kiểm. Chưa thử bằng trình đọc màn hình thật.

**Đã sửa trong lần rà này:**

| # | Vấn đề | Tiêu chí | Mức | Đã sửa |
|---|---|---|---|---|
| 1 | Trên điện thoại, chạm chữ thì trang tự sang tab Luận giải nhưng tiêu điểm còn ở nút đã ẩn | 2.4.3 | Nặng | tiêu điểm chuyển vào thẻ chữ; chạm chip căn cứ thì vào chữ sáng đầu tiên |
| 2 | Tab chương có `role="tab"` nhưng không có `tabpanel` | 4.1.2 | Vừa | thêm `role="tabpanel"`, `aria-controls`, `aria-labelledby` |
| 3 | Trang Bát tự không có tiêu đề cấp 1 | 1.3.1 | Vừa | thêm `h1` ẩn "Lá số Bát tự …" |
| 4 | Đi bằng phím phải qua khoảng 60 nút của khay mới tới phần luận | 2.4.1 | Vừa | thêm lối "Bỏ qua lá số, tới phần luận", hiện khi có tiêu điểm |
| 5 | Vùng chứa nhãn đường nối có `aria-label` nhưng không có vai trò | 4.1.2 | Nhẹ | thêm `role="group"` |
| 6 | Hai màu vừa (Kim, Thổ) của Sáng dưới 3:1 trên nền bàn | 1.4.11 | Nặng | chỉnh màu (giai đoạn 6) |
| 7 | Chip căn cứ hẹp 42 px trên điện thoại | 2.5.5 | Nhẹ | tối thiểu 44 × 44 px trên thiết bị cảm ứng |

**Còn lại:**

| # | Vấn đề | Tiêu chí | Mức | Đề xuất |
|---|---|---|---|---|
| 1 | Nhãn đường nối cao 28–32 px | 2.5.5 (AAA ở 2.1; AA chỉ cần 24 px theo 2.5.8 của 2.2) | Nhẹ | có lối khác qua thẻ chữ; giữ |
| 2 | Chữ "sáng lên" chỉ hiện bằng hình; người dùng trình đọc màn hình không biết chữ nào được trỏ tới | 1.3.1 | Vừa | thêm vùng `aria-live` đọc "Căn cứ: Tuất năm, Ngọ ngày" khi chip được bấm |
| 3 | Phần bàn mờ đi (độ mờ 0,26) khi có chữ sáng thì chữ mờ dưới 4,5:1 | 1.4.3 | Nhẹ | chủ ý làm lùi phần không liên quan; gỡ bằng Esc hoặc rời chuột |
| 4 | Chưa thử NVDA, VoiceOver | | Vừa | thử tay trước khi công khai |
| 5 | Các trang dùng chung chưa có lối "bỏ qua tới nội dung" ở thanh đầu | 2.4.1 | Nhẹ | thêm vào `ThanhDau` và `ThanhKetQua` |

**Bàn phím trên trang Bát tự:**

| Thành phần | Tab | Enter/Space | Esc | Mũi tên |
|---|---|---|---|---|
| Ô chữ, tàng can | theo thứ tự trụ, từ trên xuống | chọn, bấm lại thì bỏ | bỏ chọn | |
| Nhãn đường nối | sau bàn | chọn đường | bỏ chọn | |
| Thẻ vận | sau khối ngũ hành | mở Vận trình đúng chỗ | | |
| Tab chương | một điểm dừng (roving tabindex) | | | trái, phải đổi chương |
| Chip căn cứ | trong ô căn cứ | giữ sáng chữ | gỡ chữ sáng | |
| Menu tải | nút ⤓ | mở, tiêu điểm vào mục đầu | đóng, trả tiêu điểm về nút | lên, xuống |

### Bộ ảnh

`docs/thiet_ke/viec2_anh/bo/` (90 ảnh, lá số giả): `v2_<khổ>_<theme>_<trạng thái>.png`, khổ 2048, 1440, 390 (dpr 3), theme `sang`, `am`, `toi`. Trạng thái:
- `chu` trang chủ, `nhap` trang nhập, `tv_laso` Tử Vi;
- Bát tự: `bt_chua` chưa chọn, `bt_chu` chọn chữ Nhâm, `bt_duong` chọn đường nối, `bt_cancu` tab căn cứ, `bt_morong` ⤢ với ô căn cứ ở lề phải (trên điện thoại không có ⤢, ảnh là tab căn cứ chương Tính cách), `bt_van` Vận trình, `bt_dang` đang luận.
- Điện thoại mở tab Lá số cho các trạng thái của khay.

Ảnh chính: `v2_2048_am_bt_chua.png` (Bát tự máy tính, Ấm), `v2_2048_am_bt_morong.png` (tab căn cứ, lề phải), `v2_390_am_bt_chua.png` (điện thoại), `v2_1440_am_chu.png` (trang chủ), `v2_1440_am_nhap.png` (trang nhập).

### Bàn giao mã

`docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` (11 phần), `docs/thiet_ke/THANH_PHAN.md`, `web/AGENTS.md` (giữ ghi chú Next.js, thêm mục bàn giao), `web/README.md` (viết lại).

## Cần dự án Bát Tự làm

1. **Trường `ly:` cho từng kết luận** (một hai câu lý giải kiểu R10.3). Giao diện đang lấy lời kỹ thuật của cơ chế C được trỏ tới, hoặc trường "căn cứ".
2. **Ghi đoạn nào của bài viết từ kết luận nào** (ví dụ thẻ ẩn `<!-- K1.2 -->` sau mỗi đoạn, hoặc trường `doan:` trong phiếu). Có nó thì ô căn cứ đặt cạnh từng đoạn và rê đoạn văn làm sáng chữ được.
3. **Khối "Bộ máy lá số"** (Nền, Nút thắt thiên can, Trục địa chi) trong phiếu luận. Giao diện đang dựng từ NC, NEN và các dòng C.
4. **Chốt nhãn độ chắc**: R12 dùng "nói thẳng / nói kèm điều kiện / xu hướng", yêu cầu giao diện ghi "đã kiểm ngoài mẫu / theo sách / xu hướng". Một trong hai bên cần đổi.
5. **Câu định giọng**: giao diện lấy câu đầu của phần "Tóm tắt tổng quan". Nếu skill muốn câu khác, nên có trường riêng.
6. **Căn cứ nói về vận** ("đại vận Mậu Thìn", "lưu niên Bính Ngọ") và lời chung ("Kim vượng") chưa trỏ được tới chữ (34% chip). Nếu ghi kèm trụ hoặc chữ cụ thể thì tỉ lệ tra được sẽ cao hơn.
7. **Lưu niên chỉ 5 năm** (năm xem đến năm xem + 4). Nếu muốn thước vận đủ mười năm của đại vận thì `bazi_calc.py` cần tham số số năm.

## Cần người dùng quyết

1. **Chạy hàm Python trên Vercel.** Tài liệu Vercel hiện hành không nói rõ thư mục `api/*.py` chạy chung được với dự án Next.js; cách được ghi chính thức là **Services** (đang beta). Thêm nữa `engine/` nằm ngoài `web/`. Hai hướng: (a) dùng Services, mỗi phần một thư mục gốc; (b) chép `engine/bat_tu` vào `web/` lúc dựng. Chưa triển khai, chưa đổi cách.
2. **Xóa hay giữ các trang cũ `/thiet-ke/*`** (không có lối vào từ menu).
3. **Nhãn đường nối cao 28–32 px** thay vì 44 px (lý do ở giai đoạn 5). Giữ như vậy, hay giãn làn trên thiết bị cảm ứng (bàn cao hơn khoảng 40%)?
4. **Đẩy lên kho riêng tư:** commit Việc 2 đã có trên `main` ở máy, chưa đẩy.
