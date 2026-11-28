# Báo cáo Việc 2b: hoàn thiện trước khi bàn giao `web/`

Làm theo `docs/thiet_ke/YEU_CAU_VIEC2B.md` và `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md`. Danh sách ô có bằng chứng nằm trong `PLAN.md` (dòng bắt đầu bằng "V2b:"). Làm trên nhánh `viec2b`.

Mọi ảnh và ca kiểm dùng lá số giả. Ảnh nằm trong `docs/thiet_ke/viec2b_anh/`.

Bộ kiểm mới: `web/scripts/kiem/kiem_hau_truong.mjs`, gồm các nhóm a1 đến a7, b1 đến b9, tn (trợ năng), ma (mã vào trang), chep (bản chép bộ tính). Chạy một nhóm: `node scripts/kiem/kiem_hau_truong.mjs a1,b9`.

## Giai đoạn 0: mốc sạch

- Tài liệu chưa vào git (yêu cầu Việc 2b, yêu cầu hậu trường, bộ chuyển giao) đã commit riêng (`9ab3098`) và đẩy `main` lên `huyen-hoc-web`.
- Việc 2b làm trên nhánh `viec2b`, mỗi giai đoạn một commit.

## Giai đoạn 1: dữ liệu và độ đúng

**A1. Năm xem.** Không còn số 2026 ghi cứng.
- Tử Vi: năm âm lịch chứa hôm nay (giờ `Asia/Ho_Chi_Minh`), đổi bằng `@nhatnguyet/am-lich`, cùng thư viện bộ lập số dùng (`web/src/lib/nam-xem.ts`).
- Bát tự: trang gửi ngày giờ hôm nay; hàm Python chạy bộ tính rồi lùi một năm nếu hôm nay còn trước lúc lưu niên đầu tiên bắt đầu. Mốc Lập Xuân đọc từ chính phiếu bộ tính trả về, trang không tự tính (`chon_nam_xem` trong `web/api/bat_tu.py`).
- Năm xem ghi lên đường dẫn (`nx=`); mở lại đường dẫn có `nx` thì ra đúng năm đó. Bản in và ảnh PNG ghi năm xem.
- Danh sách năm ở trang nhập chạy tới năm hiện tại.
- Kiểm (`a1`, 8/8), giả đồng hồ trình duyệt:

| Lúc | Tử Vi | Bát tự |
|---|---|---|
| 03/02/2027 | Bính Ngọ 2026 | Bính Ngọ 2026 |
| 05/02/2027 (sau Lập Xuân 04/02 08:46, trước Tết 06/02) | Bính Ngọ 2026 | Đinh Mùi 2027 |
| 10/02/2027 | Đinh Mùi 2027 | Đinh Mùi 2027 |

**A2. Thông tin sinh ở phần `#`.**
- Đường dẫn: `/ho-so/<mã>/<môn>#l=…&d=…&g=…&gio=…&nx=…`. Phần sau dấu `#` không gửi lên máy chủ.
- Đường dẫn cũ dạng `?…` vẫn mở được; đọc xong thì đổi sang `#` bằng `history.replaceState`, tên và nơi sinh giữ vào danh sách trong trình duyệt, không còn trên đường dẫn.
- Tên lấy từ "Lá số đã lập" của trình duyệt người lập. Tiêu đề tab luôn là ngày sinh, không dùng tên.
- Kiểm (`a2`, 9/9): ghi mọi yêu cầu mạng khi lập lá số, mở Bát tự, đổi sang Tử Vi; không yêu cầu nào có ngày sinh, giờ, tên, nơi sinh trong đường dẫn. `POST /api/bat-tu` chỉ gửi lịch, ngày, giờ, giới (và năm xem hoặc hôm nay), không gửi tên, nơi sinh.

**A6. Trang nhập để trống.** Năm, tháng, ngày, giờ, giới tính để trống và bắt buộc chọn. Thiếu ô nào thì báo ở ô đó, tiêu điểm nhảy vào ô đó. Báo ngày không có thật cho cả hai lịch ("Tháng 2 năm 1990 không có ngày 30.", "Tháng 1 âm lịch năm 1990 chỉ có 29 ngày.", "Năm 2025 âm lịch không có tháng 5 nhuận."). Lá số mẫu thành lối riêng "Xem lá số mẫu", ghi rõ không phải lá số của người dùng. Kiểm `a6` 10/10.

**A7. Không biết giờ sinh.** Thanh kết quả của cả hai môn có dòng nhạt "Lập theo giờ Tý vì chưa rõ giờ sinh…", kèm lối "Nhập giờ sinh" mở trang nhập điền sẵn hồ sơ (giữ mã cũ). Bát tự ba trụ đã ghi vào đề xuất cho dự án Bát Tự. Kiểm `a7` 9/9.

## Giai đoạn 2: trang, đầu HTTP, danh sách

**A3.** `next.config.ts` thêm năm đầu cho mọi đường, kể cả `/api/*`: `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. `robots.txt` chặn tất cả. Kiểm `a3` 5/5.

**A4.** `not-found.tsx`, `error.tsx`, `global-error.tsx` tiếng Việt, dùng khung chung, có lối về và nút "Thử lại", không lộ chi tiết kỹ thuật. Để có trang 404 chung, các trang website chuyển từ nhóm `(site)` lên gốc `src/app/` (chỉ còn một layout gốc sau D9). Kiểm `a4` 6/6 (ba theme).

**A5. "Lá số đã lập".** Giới hạn nâng lên 500 (báo khi còn dưới 50 chỗ); xóa từng mục; xóa một mục hay cả danh sách đều có dòng "Đã xóa · Hoàn tác" trong 10 giây; xuất và nhập tệp JSON (kèm mốc tình cảm và Hỏi AI; nhập thì gộp, trùng mã giữ bản sửa sau cùng); trình duyệt chặn bộ nhớ thì hiện dòng báo. Danh sách dùng chung ở menu thanh đầu và trang nhập. Kiểm `a5` 9/9 (25 hồ sơ còn đủ 25; xuất rồi nhập ở trình duyệt mới ra đủ 25, kèm mốc).

## Giai đoạn 3: nhóm Nên

**B1.** Tập con Noto Serif SC (OFL, giấy phép ở `web/public/phong/OFL.txt`), 34 chữ (10 can, 12 chi, 5 hành, các chữ Hán có trên trang và 問天閣), 6,6 KB, `font-display: block`. Tạo lại bằng `web/scripts/phong_han.mjs` (chỉ gọi Google Fonts lúc làm, gửi danh sách chữ Hán, không có dữ liệu người). Kiểm `b1` 3/3. So ảnh Windows với Linux: chưa làm, để cho kiểm tự động trên GitHub (Giai đoạn 7).

**B2.** Nút "Chia sẻ" trên thanh kết quả: câu nhắc "Ai có đường dẫn này đều xem được lá số.", ô "Kèm tên" mặc định tắt; điện thoại dùng bảng chia sẻ của máy; không ghi được bộ nhớ tạm thì hiện đường dẫn để chép tay. Đường dẫn giữ chỗ đang đọc. Kiểm `b2` 4/4.

**B3.** Chỗ đang đọc ghi vào phần `#` bằng `history.replaceState` (không tạo mục lịch sử): Bát tự `c` (chương, ví dụ `c=tai-chinh`), `t=can-cu`, tầng thời gian; Tử Vi chủ đề, cung đang chọn, tầng thời gian. Kiểm `b3` 5/5.

**B4.** Kết quả bộ tính lưu trong `sessionStorage` theo khóa băm FNV của (hồ sơ, năm xem, phiên bản bộ tính); mở lại trong phiên không gọi `POST /api/bat-tu` lần hai. Trong lúc chờ có khung xương bốn thẻ trụ. Thời gian chờ trên bản xem trước: chưa đo vì D8 hoãn. Kiểm `b4` 3/3.

**B5.** Dòng "bản dựng `<git sha>` · bộ tính `R12.2 (d59ea815)` · bộ luật chưa có" đọc lúc dựng (`next.config.ts`, từ git và `NGUON.md`); hiện ở chân trang, cuối khay kết quả, bản in, ảnh PNG. Hàm Python cũng đọc `NGUON.md` để trả phiên bản.

**B6.** Trình duyệt chỉ nhận câu cho người đọc; chi tiết vào nhật ký máy chủ với ngày giờ đã thay bằng `<…>`. Hạn chờ 30 giây ở `chay-py.ts` (quá hạn thì dừng tiến trình, 504). Thân yêu cầu tối đa 2 KB (413). Kiểm `b6` 5/5, có ca giả Python treo (máy chủ riêng chạy `scripts/kiem/gia/py_treo.py`, hạn chờ 3 giây).

**B7.** Biểu tượng riêng hai phương án (ảnh: `viec2b_anh/bieu_tuong_hai_phuong_an.png`), đang dùng (a). `manifest.webmanifest`, `theme-color` đổi theo theme, Open Graph chung (tên trang, ảnh `og.png`, không có dữ liệu người). Kiểm `b7` 7/7.

**B8.** WebKit thêm vào bộ kiểm (`TRINH_DUYET=webkit`). Trong Zalo, Messenger, Facebook, Instagram, LINE, trang hiện hướng dẫn "Mở bằng trình duyệt" cạnh nút tải và in. Danh sách kiểm tay cho bạn: `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`. Kiểm `b8` 2/2.

**B9. Múi giờ.** D12 chưa có trả lời, nên làm theo đề xuất ở `YEU_CAU_HAU_TRUONG.md` mục B9: chỉ quy giờ đồng hồ về giờ chuẩn của nơi sinh, không chỉnh theo giờ Mặt Trời.
- **Nguồn các mốc:** cơ sở dữ liệu múi giờ IANA (tzdata), tệp `asia` mục Asia/Ho_Chi_Minh và tệp `backzone` mục Asia/Hanoi, tải từ kho `eggert/tz` ngày 28/11/2026. Hai mục này dẫn sách của Trần Tiến Bình, "Lịch Việt Nam: thế kỷ XX-XXI (1901-2100)", NXB Văn Hoá - Thông Tin, Hà Nội, 2005, tr. 49-50, và Công báo các năm 1945, 1955, 1960. Bộ tính Bát tự (`bazi_calc.py`, bảng `_TZ_ALL`) đã dùng đúng các mốc này; trang chép lại cùng bảng (`web/src/lib/mui-gio.ts`).
- **Mốc:** cả nước UTC+7 từ 01/05/1911; UTC+8 từ 31/12/1942 23:00; UTC+9 từ 14/03/1945 23:00; UTC+7 từ 02/09/1945; từ 01/04/1947 vùng Pháp kiểm soát UTC+8. Miền Bắc về UTC+7 từ tháng 10/1954 (sách chỉ ghi tháng). Miền Nam: UTC+7 từ 01/07/1955 01:00, UTC+8 từ 31/12/1959 23:00, UTC+7 từ 13/06/1975.
- **Trên trang nhập:** sinh ở Việt Nam từ 04/1947 đến 06/1975 thì hỏi miền (bộ tính cần miền); giai đoạn đồng hồ không phải UTC+7 thì hiện "Giai đoạn này đồng hồ ở miền Nam chạy theo UTC+8. Đổi giờ sinh về UTC+7?" kèm nút đổi và nút hoàn lại, không tự đổi. Ô "Sinh ở nước ngoài" chọn múi giờ (dữ liệu múi giờ của trình duyệt), bộ tính nhận độ lệch (`--tz`).
- **Lỗi đã sửa nhờ việc này:** trước đây người sinh ở Việt Nam từ 1947 đến 1975 không lập được lá số Bát tự (bộ tính báo "cần --mien", trang chưa hỏi).
- **Giờ Tý:** cả hai môn đổi ngày lúc 0:00; sinh 23:00–23:59 vẫn tính ngày đang ghi, giờ Tý. Trang nhập ghi rõ.
- Kiểm `b9` 9/9: Sài Gòn 1970 có cảnh báo; Hà Nội 1970 không cảnh báo và lập được Bát tự; Paris 10:00 thành 09:00 UTC; 23:30 ra cùng ngày Đinh Hợi ở hai môn.
- **Chỗ khác nhau còn lại:** với giờ 23:00–23:59, can của trụ giờ khác giữa hai môn (Bát tự Nhâm Tý, lấy can theo ngày hôm sau; ô giữa lá số Tử Vi ghi Canh Tý). Ngày giống nhau. Xem "Cần người dùng quyết".

## Giai đoạn 4: nợ kỹ thuật, chữ, dọn dẹp

- Playwright 1.62.1 vào `devDependencies`; `scripts/kiem/chung.mjs` nạp gói `playwright`, không trỏ sang dự án khác.
- `chay-py.ts`: chạy trong thư mục gốc `web/` (đường dẫn tuyệt đối đặt lúc dựng), chọn lệnh Python bằng `BAT_TU_PYTHON`, hạn chờ 30 giây.
- Lối "bỏ qua tới nội dung" ở `ThanhDau` (tới `#noi-dung`) và `ThanhKetQua` (tới lá số, tới phần luận); vùng `aria-live` đọc tên các chữ căn cứ khi bấm chip. Kiểm `tn` 3/3.
- D9: xóa `src/app/(thiet-ke)/`, `lib/tuvi.ts`, `lib/mau.ts`, `components/tuvi/{BirthForm,ChatBox,useChart,tuvi-base.css}`.
- Gom chữ về `web/src/chu/vi.ts`: tên trang, khung chung, trang chủ, trang nhập, Tử Vi, Bát tự, khung luận, trạng thái, trang lỗi, trang nhập mã. Không gom bài luận mẫu Tử Vi (`lib/tuvi/luan.ts`, `components/tuvi/phan-tich.tsx`) và chữ trong bản vẽ lá số PA4 (`components/tuvi/LaSo.tsx`, `lib/tuvi/core.ts`), vì bài mẫu sẽ thay bằng bộ luận nền và bản vẽ phải khớp nguồn PA4.
- Nhãn tab Tử Vi theo `05` mục 4: Tình duyên, Anh chị em, Đi xa, Bạn bè, cộng sự, Nhà đất; tên cung Hán Việt hiện khi rê chuột. Câu `LINH_VUC` và lời cung Thiên Di bỏ chữ "ra ngoài". Nguồn PA4 (`pa4_luan.js`, `core.js`) sửa cùng. So điểm ảnh chỉ so khung lá số nên không lệch vì việc này.
- `ChuaCo` đổi chữ thành "Phần luận tự động chưa nối. Trang đang hiện lá số và các phép tính."

## Giai đoạn 5: tên trang, mã vào trang, chuẩn bị triển khai

**Tên "Vấn Thiên Các".** Một chỗ duy nhất (`TEN_TRANG` trong `vi.ts`). Dùng ở tiêu đề mặc định và mẫu `%s · Vấn Thiên Các`, mô tả, thanh đầu (chữ in hoa bằng CSS, nguồn giữ đúng dấu), chân trang, 404, trang lỗi, trang nhập mã, bản in, ảnh PNG, manifest, Open Graph. Tên môn giữ trong menu và công tắc môn.

**Biểu tượng.** Hai phương án dựng bằng phông của trang (`web/scripts/bieu_tuong.mjs`): (a) chữ "V" Fraunces trên nền kem, viền và chấm sao màu đồng; (b) dấu triện chữ 問 màu kem trên nền đồng. Chữ 問天閣 đã có trong tập phông chữ Hán. Đổi phương án: `node scripts/bieu_tuong.mjs b`.

**Lớp mã vào trang** (tạm, cho bản xem trước):
- mã đặt bằng biến `MA_VAO_TRANG`, không có trong kho; biến trống thì không chặn (máy nhà);
- `web/src/proxy.ts` chặn mọi trang (chuyển tới `/vao?tiep=…`, trình duyệt giữ phần `#`) và `/api/*` (401), trừ `/vao`, `POST /api/vao`, `robots.txt` và tệp tĩnh cần cho trang nhập mã;
- đúng mã thì đặt cookie `HttpOnly; Secure; SameSite=Lax`, hạn 30 ngày; cookie chứa băm SHA-256, không chứa mã; sai mã thì chờ 0,6 giây rồi báo;
- kiểm `ma` 12/12 với một máy chủ riêng, mã sinh ngẫu nhiên lúc kiểm.

**Chép bộ tính.** `web/scripts/chep_bo_tinh.mjs` (chạy trước `next build` qua `npm run build`): kiểm SHA-256 của zip gốc với `NGUON.md`, kiểm từng tệp trong `engine/bat_tu` trùng zip, rồi chép sang `web/bo-tinh/bat_tu` (trong `.gitignore`). Sửa thử một tệp thì script dừng, không chép. Hàm Python ưu tiên bản chép. Kiểm `chep` 1/1 (`phien_ban.nguon = "ban-chep"`). Kiểm khớp từng byte vẫn 4/4.

**Triển khai:** không làm (D8 hoãn). Các bước dự kiến ghi ở `07`, Phần 10.

## Giai đoạn 6: kiểm cuối

**Kiểm cuối** (28/11, bản dựng nhánh `viec2b` ở cổng 3100; bảng đủ ở `07` Phần 5):

| Phép kiểm | Việc 2 | Việc 2b |
|---|---|---|
| Lint, kiểu | đạt | đạt |
| Hậu trường (`kiem_hau_truong.mjs`, mới) | chưa có | 109/109 |
| Kiểm khớp bộ tính | 4/4 | 4/4 |
| Bộ đổi bài luận | 3/3 | 3/3 |
| Căn cứ → chữ | 367/554 | 367/554 |
| Tương phản | đạt hết | đạt hết |
| Trợ năng | đạt hết | đạt hết, Chromium và WebKit, thêm phép kiểm tràn ngang ở 390 |
| Tương tác Bát tự | 55/55 | 55/55, Chromium và WebKit |
| Tương tác Tử Vi và khung chung | 45/45 | 45/45, Chromium và WebKit |
| Đường nối | 105/105 | 105/105 |
| Ô cung và Tuần/Triệt | đạt hết | đạt hết |
| So điểm ảnh Tử Vi | 15/18 | 13/18 (giải thích dưới đây) |
| Bộ ảnh Việc 2b (`chup_2b.mjs`, mới) | chưa có | 66 ảnh và ảnh biểu tượng, không tràn, không lỗi |

**Lỗi bộ ảnh bắt được và đã sửa:** ở khổ 390, tên "VẤN THIÊN CÁC" dài hơn tên tạm nên đẩy nút Giao diện ra ngoài màn hình 67 px ở trang nhập, 404, trang lỗi, trang nhập mã. Sửa: thu cỡ tên ở thanh đầu chung trên điện thoại (`site.css`), tên xuống hai dòng khi chật. Bộ trợ năng nay kiểm cả tràn ngang ở khổ 390 và thêm trang 404, trang nhập mã, nên lỗi kiểu này không lọt lần nữa.

**So điểm ảnh Tử Vi, 13/18:**
- Ba ca Tối chưa chọn cung (2048, 1440, 390): như Việc 2, do chữ đặt ở vị trí lẻ điểm ảnh con.
- Hai ca 390 chọn Mệnh (Ấm 1,34%, Tối 2,15% điểm ảnh khác; lệch lớn nhất 40 và 70, không điểm nào quá 96): không phải lỗi trang. So ảnh trang lần này với ảnh trang cuối Việc 2 thì chỉ 12 điểm ảnh lệch quá 8/255; phần còn lại là những khối chữ nhật lệch 1–8/255 sau các ô bị làm mờ, do trình duyệt ghép lớp khác đi, mắt không thấy. Phép so đếm mọi điểm lệch dù chỉ 1/255, nên vượt ngưỡng 0,5%. Ảnh khác biệt phóng đại: `viec2b_anh/so_tu_vi_khac_390_toi_menh.png` (trên: Việc 2, giữa: Việc 2b, dưới: chỗ khác tô đỏ).
- Hàng tab Tử Vi đổi nhãn nằm ngoài khung lá số nên không ảnh hưởng phép so này.

**Ba ca người thật không có trong bản dựng:** `.next` không có tên thư mục, đoạn bài hay ngày sinh của ba ca. Bản chép bộ tính `bo-tinh/` có ngày giờ sinh ba ca trong ca tự kiểm và ví dụ của chính bộ tính gốc; ghi ở "Cần dự án Bát Tự làm" và "Cần người dùng quyết".

**Bộ ảnh rút gọn** (`docs/thiet_ke/viec2b_anh/v2b_<khổ>_<theme>_<trạng thái>.png`, khổ 1440 và 390, ba theme): `chu` (trang chủ, tên trang), `nhap_trong`, `nhap_loi`, `khong_co` (404), `trang_loi`, `gio_ty` (dòng "lập theo giờ Tý"), `da_lap` (đã xóa một mục, hiện Hoàn tác), `chia_se`, `vao` (trang nhập mã), `bt_laso`, `ung_dung` (mở trong Zalo); cộng `bieu_tuong_hai_phuong_an.png`.

## Giai đoạn 7: kiểm tự động trên GitHub Actions

Nhánh `viec2b-ci`. Tệp `.github/workflows/kiem-web.yml`, chạy khi đẩy lên mọi nhánh và khi mở pull request, trên Ubuntu. Không cần khóa bí mật nào.

**Các bước:** chặn ba ca người thật → lấy mã → Node 26, bộ đệm npm → `npm ci` → bộ đệm trình duyệt Playwright (khóa theo phiên bản Playwright) → `eslint` → `tsc --noEmit` → `npm run build` (chép bộ tính có kiểm SHA-256, rồi `next build`) → chạy bản dựng ở cổng 3100 → kiểm khớp bộ tính (lá số giả) → `kiem_hau_truong.mjs` → tương tác Tử Vi, tương tác Bát tự, trợ năng trên Chromium rồi WebKit. Có lỗi thì in 200 dòng cuối nhật ký máy chủ.

**Ba ca người thật không chạy ở đây:**
- workflow không đặt `BAT_TU_CA_MAU`; bước đầu tiên thất bại nếu biến này có giá trị (chẳng hạn ai đó đặt nó thành biến của kho);
- `kiem_khop.mjs` cũng tự dừng với mã lỗi nếu thấy `BAT_TU_CA_MAU` trên máy kiểm tự động (`CI` hoặc `GITHUB_ACTIONS`);
- nhật ký lần chạy ghi "1/1 ca khớp từng byte": chỉ lá số giả.

**Sửa để chạy được trên Linux:**
- Năm tệp CSV trong `engine/bat_tu/rules/nen/` có xuống dòng CRLF trong zip gốc, nhưng git lưu LF. Trên Windows bản làm việc trùng zip nhờ `core.autocrlf`; trên Linux thì khác, bước chép bộ tính sẽ dừng. Thêm `.gitattributes` (`engine/bat_tu/** -text`) và lưu lại năm tệp đúng từng byte như zip (đã kiểm: 75/75 tệp trong git trùng zip). Nội dung bộ tính không đổi.
- `kiem_hau_truong.mjs` dừng máy chủ phụ cả nhóm tiến trình trên Linux (trước đó chỉ dừng vỏ shell, máy chủ có thể còn chạy).

**Kết quả:**

| Lần chạy | Bộ đệm trình duyệt | Kết quả | Thời gian |
|---|---|---|---|
| 1 (`46126326969`) | chưa có, tải Chromium, WebKit và thư viện hệ thống (41 s) | đạt hết | 7 phút 9 giây |
| 2 (`46126924133`, `actions/cache@v5`) | có: lấy từ bộ đệm 8 s, cài thư viện hệ thống 29 s | đạt hết, không cảnh báo | 7 phút 16 giây |

Thời gian từng phần ở lần 1: cài gói 14 s, lint 10 s, kiểu 5 s, dựng 17 s, kiểm hậu trường 106 s, ba bộ Chromium 87 s, ba bộ WebKit 122 s. Bộ đệm trình duyệt gần như không rút ngắn thời gian (37 s so với 41 s tải mới), vì trên máy mới vẫn phải cài thư viện hệ thống; giữ lại vì nó bớt phụ thuộc vào máy chủ tải của Playwright. Bộ đệm npm do `actions/setup-node` lo (thư mục `~/.npm`, không lưu `node_modules`). Với khoảng 7 phút mỗi lần, hạn mức 2.000 phút mỗi tháng của kho riêng tư bản miễn phí đủ cho khoảng 280 lần đẩy. Nhánh bị đẩy liên tiếp thì lần chạy cũ bị hủy (`concurrency`), không tốn thêm.

**Chưa đưa vào máy kiểm:** đường nối, ô cung, so điểm ảnh với PA4, tương phản, bộ ảnh (mỗi bộ 1–4 phút, sẽ vượt mục tiêu 8 phút; vẫn chạy ở máy nhà theo `07` Phần 5). So ảnh ô can chi giữa Windows và Linux (B1) chưa làm.

**Bảo vệ nhánh `main` (bạn tự bật, mình không đổi cài đặt kho):**
1. Lưu ý trước: với kho **riêng tư**, GitHub chỉ áp quy tắc bảo vệ nhánh khi tài khoản dùng gói GitHub Pro (hoặc Team) trở lên. Bản miễn phí vẫn cho tạo quy tắc nhưng không bắt buộc được. Nếu không nâng gói, workflow vẫn chạy và báo đỏ hoặc xanh ở mỗi commit, chỉ là không chặn gộp.
2. Vào trang kho `huyen-hoc-web` → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch ruleset**.
3. Đặt tên (ví dụ "Bảo vệ main"), **Enforcement status: Active**.
4. **Target branches** → **Add target** → **Include default branch** (`main`).
5. Đánh dấu **Require status checks to pass** → **Add checks** → gõ và chọn **Dựng và kiểm (Ubuntu)** (tên việc trong workflow). Nên đánh dấu thêm **Require branches to be up to date before merging**.
6. Muốn mọi thay đổi đi qua pull request thì đánh dấu thêm **Require a pull request before merging** (số người duyệt để 0 nếu chỉ một mình bạn làm). Giữ **Block force pushes**.
7. Bấm **Create**. Từ đó, gộp vào `main` chỉ được khi workflow đạt.

## Giai đoạn 8: in và PDF (bản gọn, theo điều chỉnh 28/11)

Nhánh `viec2b-in`.
- **Trang in A4 cho hai môn** (`web/src/styles/in.css`, `web/src/lib/in.ts`):
  - đầu mỗi trang "Vấn Thiên Các · môn · ngày sinh"; chân mỗi trang có năm xem, dòng phiên bản và "Trang i / n". Đầu, chân trang dùng `@page` margin boxes (Chrome, Edge). Trình duyệt không hỗ trợ thì không có đầu, chân và số trang; bản in vẫn có đầu trang đầu và dòng phiên bản dưới lá số;
  - lá số ở trang đầu (khay Bát tự thu còn 82% để vừa một trang), rồi bài theo chương, mỗi chương sang trang mới. Tử Vi nay in đủ các chủ đề (trước chỉ in chủ đề đang mở), nên dài khoảng 39 trang;
  - không cắt đôi đoạn, bảng, thẻ (`break-inside: avoid`, tối thiểu ba dòng đầu và cuối đoạn, tiêu đề không đứng cuối trang);
  - in luôn bằng màu theme Sáng, nền trắng, dù đang xem theme nào. In đen trắng vẫn đọc được vì độ tương phản (đã kiểm 4,5:1) tính theo độ sáng; đường nối phân biệt bằng nét liền, đứt, chấm. Đã xem ảnh xám của trang đầu hai môn;
  - Bát tự chưa có bài vẫn in được lá số (trước đó nút in bị tắt).
- **Ô "Ẩn tên khi in và tải"** trong menu Tải về của hai môn, chỉ hiện khi hồ sơ có tên. Mặc định theo cài đặt chia sẻ (B2): chưa chọn "Kèm tên" khi chia sẻ thì ẩn. Lựa chọn "Kèm tên" nay được nhớ. Ẩn tên áp cho trang in và ảnh PNG Bát tự; tên tệp tải về chưa bao giờ có tên.
- **Kiểm** `web/scripts/kiem/kiem_in.mjs` (Chromium, vì chỉ Chromium có `page.pdf()`): hai môn × ba theme, xuất PDF rồi đọc lại bằng `pdfjs-dist` (thêm vào `devDependencies`): số trang, không trang trắng, lá số gọn trang đầu, đầu và chân, số trang ở mọi trang, chữ Việt đúng dấu, chữ Hán của bàn tứ trụ đúng, mọi phông nhúng; cộng ba ca ẩn tên mỗi môn và ca Bát tự chưa có bài. 70 mục đạt, 160 s. Chưa đưa vào GitHub Actions vì sẽ vượt 8 phút.
- **Kiểm lại:** lint, `tsc`, `npm run build` sạch; `kiem_hau_truong b2,b7` 11/11; tương tác Bát tự 55/55, tương tác Tử Vi 45/45 (Chromium).
- **Lệch:** các câu trích sách chữ Hán trong bài mẫu Tử Vi không có trong tập phông chữ Hán nên trình duyệt lấy phông hệ thống (vẫn nhúng vào PDF). Bài mẫu sẽ được thay bằng bộ luận nền nên chưa mở rộng tập phông.

## Giai đoạn 9, 10, 11: hoãn, theo điều chỉnh 28/11

Giai đoạn 9 chờ Antigravity chốt định dạng gói luận; Giai đoạn 10 chờ Claude chat soạn bản nháp chữ; Giai đoạn 11 cần bản xem trước đã triển khai (D8 hoãn).

## Chỗ lệch so với yêu cầu

- B1 "ảnh giống nhau giữa Windows và Linux": chưa so; để cho kiểm tự động trên GitHub.
- B4 "đo thời gian chờ trên bản xem trước": chưa đo vì D8 hoãn.
- B8 phần kiểm tay trên điện thoại thật: chờ bạn làm theo `KIEM_TAY_TRINH_DUYET.md`.
- `YEU_CAU_HAU_TRUONG.md` mục 5 nhắc `lint_chu.py` (WP2) và báo cáo `BAO_CAO_WP13.md`: kho chưa có `lint_chu.py`; chữ mới soát tay theo `05`. Báo cáo viết ở tệp này thay cho `BAO_CAO_WP13.md`, vì `YEU_CAU_VIEC2B.md` ghi tên tệp này.
- Gom chữ: không gom bài luận mẫu Tử Vi và chữ trong bản vẽ lá số PA4 (lý do ở Giai đoạn 4).
- Thanh đầu còn dòng phụ "Tử Vi · Bát tự" dưới tên trang ở trang chủ (thay cho "ĐẨU SỐ · NAM PHÁI" của PA4).

## Cần dự án Bát Tự làm

1. Bát tự ba trụ khi không biết giờ sinh (đã ghi trong `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`).
2. Các mục còn mở của Việc 2 (trường `ly:`, mối nối đoạn → kết luận, khối "Bộ máy lá số", nhãn độ chắc) vẫn giữ như `VIEC2_BAO_CAO.md`.
3. **Thay ngày sinh của ba ca người thật trong bộ tính bằng ca giả.** Bộ tính R12.2 dùng ngày giờ sinh, giới tính của ba ca người thật làm ca tự kiểm (cuối `scripts/bazi_calc.py`) và làm ví dụ trong bốn tệp hướng dẫn (`engine/01_TINH_VA_KHOA_DU_KIEN.md`, `engine/06_KHUNG_BAI_LUAN.md` có cả nơi sinh, `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md`, `calendar/HUONG_DAN_TRA_2_BANG.md`). Bản chép vào web mang theo các dòng này. Không có bài luận, tên hay phiếu của ba ca. Đã thêm thành mục A11 trong `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`.

## Cần người dùng quyết

1. **Biểu tượng:** phương án (a) chữ "V" hay (b) dấu triện 問. Ảnh: `docs/thiet_ke/viec2b_anh/bieu_tuong_hai_phuong_an.png`.
2. **D12 (múi giờ và giờ Tý):** đang làm theo đề xuất (giờ đồng hồ theo giờ chuẩn nơi sinh, không chỉnh giờ Mặt Trời; đổi ngày lúc 0:00). Bạn xác nhận hay chọn phái khác. Kèm câu hỏi nhỏ: với giờ 23:00–23:59, can trụ giờ đang khác giữa hai môn (Bát tự Nhâm Tý, Tử Vi Canh Tý); giữ như bộ tính của từng môn, hay muốn một cách chung.
3. **Kiểm tay trên điện thoại** (Zalo, Messenger, Safari): theo `KIEM_TAY_TRINH_DUYET.md`.
4. **Mã vào trang:** khi triển khai, bạn đặt `MA_VAO_TRANG` trên Vercel và gửi mã cho bạn bè qua kênh riêng. Mã không được ghi ở đâu trong kho hay báo cáo.
5. **Ngày sinh ba ca trong bộ tính:** trước khi triển khai, chờ dự án Bát Tự thay bằng ca giả (mục 3 của "Cần dự án Bát Tự làm"), hay chấp nhận để bản chép mang theo (chỉ nằm ở phía máy chủ, không phục vụ ra trình duyệt).
