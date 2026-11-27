# Yêu cầu: phần hậu trường của website

Claude chat soạn ngày 28/11/2026, sau khi đọc mã `web/` cuối Việc 2. **Người làm: Claude Code, trong Việc 2b** (`docs/thiet_ke/YEU_CAU_VIEC2B.md`; đổi ngày 28/11, trước đây giao Antigravity ở WP13). Danh sách ô để làm nằm ở `YEU_CAU_VIEC2B.md`; tệp này giữ chi tiết từng mục.

Mỗi lần nén ngữ cảnh: đọc lại tệp này và danh sách ô. Không làm lại ô đã `[x]`.

## 1. Vì sao có việc này

Bề mặt website đã xong và đã kiểm kỹ. Phần này nói về những chỗ người dùng không nhìn thấy, nhưng sẽ gặp hậu quả:
- lá số sai mà không biết;
- dữ liệu sinh của bạn bè đi tới chỗ không nên đến;
- danh sách lá số tự mất;
- trang lỗi hiện tiếng Anh;
- mở bằng Zalo thì hỏng.

Mọi mục dưới đây đều có tệp và dòng cụ thể, đọc từ mã ngày 27/11. Dòng có thể đã lệch sau WP11, nên tìm theo nội dung.

Có ba mức:
- **Chặn**: sửa trước khi bất kỳ ai ngoài người dùng mở trang, kể cả bản xem trước ở D8.
- **Nên**: cần cho v1.
- **Sau**: để sau v1.

## 2. Chặn

### A1. Năm xem bị cố định là 2026
- **Hiện trạng:**
  - `LapLaSo.tsx` (danh sách năm `for (let k = 2026; …)` và `lap({…, nam: 2026})`);
  - `TrangTuVi.tsx` (`lap({…, nam: 2026})`);
  - `api/bat_tu.py` (`NAM_XEM = 2026`).
- **Hậu quả:** từ đầu năm 2027, lưu niên, đại vận đang đi, tầng thời gian và cửa sổ tháng đều sai mà không ai báo. Người sinh năm 2027 không nhập được.
- **Việc:**
  - [ ] Năm xem lấy theo ngày hiện tại ở múi giờ `Asia/Ho_Chi_Minh`.
  - [ ] Ranh đổi năm do bộ tính quyết, không tự tính: Bát tự đổi ở Lập Xuân, Tử Vi theo năm âm lịch.
  - [ ] Danh sách năm ở trang nhập chạy tới năm hiện tại.
  - [ ] Có tham số năm xem trên đường dẫn (ví dụ `nx=2027`), để mở lại đúng như lúc xem. Bài luận và bản in ghi năm xem.
- **Đạt khi:** giả đồng hồ ở các ngày 03/02/2027, 05/02/2027 và 10/02/2027 (quanh Lập Xuân và Tết 2027) thì cả hai môn ra đúng năm can chi, và bộ kiểm tự động có ca này.

### A2. Ngày giờ sinh, tên, nơi sinh nằm trên đường dẫn
- **Hiện trạng:** `ho-so.ts` (`thamSo`, `duongDan`) đưa `d`, `gio`, `g`, `ten`, `noi` vào phần truy vấn `?…`.
- **Hậu quả:**
  - Phần truy vấn được gửi tới máy chủ, nên nằm trong nhật ký của Vercel.
  - Khi dán đường dẫn vào Zalo hay Messenger, máy chủ của họ tải trang để làm ô xem trước, tức là nhận luôn ngày sinh, tên, nơi sinh.
  - Tên và nơi sinh đi theo mọi đường dẫn được chia sẻ.
- **Việc:**
  - [ ] Chuyển toàn bộ thông tin sinh sang **phần sau dấu `#`** (fragment). Phần này không gửi lên máy chủ và máy dò đường dẫn không nhận được. Trang kết quả đã dựng hoàn toàn ở trình duyệt nên không cần máy chủ đọc.
  - [ ] Đường dẫn cũ dạng `?…` vẫn mở được: đọc xong thì đổi sang `#…` bằng `history.replaceState`.
  - [ ] `ten`, `noi` mặc định **không** có trong đường dẫn chia sẻ (xem B2). Tên vẫn hiện được từ "Lá số đã lập" trong trình duyệt của người lập.
  - [ ] Tiêu đề tab (`document.title` ở `TrangTuVi.tsx`, `TrangBatTu.tsx`) dùng ngày sinh, không dùng tên, khi hồ sơ mở từ đường dẫn chia sẻ.
- **Đạt khi:** bộ kiểm ghi mọi yêu cầu mạng lúc mở trang kết quả, và không yêu cầu nào chứa ngày sinh, tên hay nơi sinh. Riêng `POST /api/bat-tu` gửi ngày giờ trong thân yêu cầu là chấp nhận được (thân yêu cầu không vào nhật ký), nhưng không gửi `ten`, `noi`.

### A3. Đầu HTTP bảo vệ
- **Hiện trạng:** `next.config.ts` chưa có `headers()`. Có `robots: noindex` trong thẻ meta, nhưng đường `/api/*` thì không có.
- **Việc:**
  - [ ] Thêm cho mọi đường: `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
  - [ ] Thêm `robots.txt` chặn tất cả.
- **Đạt khi:** bộ kiểm đọc đầu trả về của `/`, `/ho-so/…`, `/api/bat-tu` và thấy đủ các đầu trên.

### A4. Trang lỗi và trang không tìm thấy còn tiếng Anh
- **Hiện trạng:** nhóm `(site)` chưa có `not-found.tsx`, `error.tsx`, `global-error.tsx`. Next hiện trang mặc định bằng tiếng Anh.
- **Việc:**
  - [ ] Ba trang tiếng Việt, theo `03` mục 6 và `05`: một câu nói chuyện gì xảy ra, một lối về (Lập lá số, Trang chủ), nút thử lại ở trang lỗi.
  - [ ] Dùng khung chung (thanh đầu, theme), không hiện chi tiết kỹ thuật.
- **Đạt khi:** mở `/khong-co`, và giả một lỗi trong trang kết quả, đều ra trang tiếng Việt ở cả ba theme.

### A5. "Lá số đã lập" mất dữ liệu âm thầm
- **Hiện trạng:**
  - `ho-so.ts` `DS.them` cắt danh sách còn 20 (`slice(0, 20)`), không báo;
  - `DaLap.tsx`: "Xóa danh sách" xóa ngay, không hỏi lại, không xóa được từng mục;
  - danh sách chỉ nằm trong trình duyệt, đổi máy hay xóa dữ liệu trình duyệt là mất.
- **Việc:**
  - [ ] Bỏ giới hạn 20 (hoặc nâng lên 500 và báo khi gần đầy).
  - [ ] Xóa từng mục.
  - [ ] Xóa cả danh sách thì có dòng "Đã xóa · Hoàn tác" trong 10 giây.
  - [ ] **Xuất và nhập tệp** (JSON, kèm mốc tình cảm `hh-moc:*` và Hỏi AI `hh-chat`), để chuyển máy. Nhập thì gộp, không ghi đè, trùng mã thì giữ bản mới hơn.
  - [ ] Khi trình duyệt chặn bộ nhớ (chế độ ẩn danh, webview), hiện một dòng nhạt: "Trình duyệt này không lưu được danh sách. Lá số vẫn mở được qua đường dẫn."
- **Đạt khi:** bộ kiểm lập 25 hồ sơ thì còn đủ 25; xóa rồi hoàn tác thì danh sách trở lại; xuất rồi nhập trên một hồ sơ trình duyệt mới thì ra đúng danh sách.

### A6. Trang nhập điền sẵn lá số mẫu
- **Hiện trạng:** `LapLaSo.tsx` khởi đầu bằng 19/9/1990, 20:00, nam. Người vội bấm "Lập lá số" sẽ ra lá số của người khác mà không biết.
- **Việc:**
  - [ ] Năm, tháng, ngày, giờ để trống, bắt buộc chọn.
  - [ ] Giữ lối "Xem lá số mẫu" riêng, ghi rõ là lá số mẫu.
  - [ ] Báo lỗi ngày không có thật cho cả dương lịch ("Tháng 2 năm 1990 không có ngày 30"), không chỉ âm lịch như hiện nay.
- **Đạt khi:** bấm "Lập lá số" khi chưa chọn thì hiện lỗi ở đúng ô thiếu, tiêu điểm nhảy vào ô đó.

### A7. Không biết giờ sinh mà trang kết quả không nhắc
- **Hiện trạng:** trang nhập ghi "lập theo giờ Tý". Trang kết quả không nhắc gì, nên người đọc tưởng lá số có giờ thật.
- **Việc:**
  - [ ] Trên thanh kết quả của cả hai môn, thêm một dòng nhạt: "Lập theo giờ Tý vì chưa rõ giờ sinh. Phần cung Mệnh (Tử Vi) và trụ Giờ (Bát tự) có thể khác."
  - [ ] Kèm lối "Nhập giờ sinh" mở lại trang nhập với hồ sơ đó.
  - [ ] Bát tự ba trụ (bỏ trụ Giờ) là việc của skill. Ghi vào đề xuất cho dự án Bát Tự, không tự làm ở web.
- **Đạt khi:** mở hồ sơ không giờ ở cả hai môn thì thấy dòng nhắc, và trình đọc màn hình đọc được dòng đó.

## 3. Nên làm cho v1

### B1. Chữ Hán trong ô can chi phụ thuộc phông của máy
- **Hiện trạng:** `bat-tu.css` `--f-han` gọi Noto Serif CJK, Songti, SimSun… của hệ điều hành. Windows thường ra SimSun mảnh, Android ra kiểu không chân, nên mỗi máy một vẻ, và ảnh PNG tải về cũng khác nhau.
- **Việc:**
  - [ ] Tự chứa một tập con nhỏ của Noto Serif SC (giấy phép OFL), chỉ gồm 10 can, 12 chi, 5 hành và các chữ Hán khác thật sự xuất hiện trên trang.
  - [ ] Tệp woff2 dưới 30 KB, `font-display: block` cho riêng phông này để không nháy.
- **Đạt khi:** ảnh ô can chi giống nhau giữa Chromium trên Windows và trên Linux.

### B2. Chia sẻ đường dẫn
- **Hiện trạng:** chưa có nút nào. Gửi cho bạn bè là cách dùng chính của trang.
- **Việc:**
  - [ ] Nút "Sao chép đường dẫn", đặt trong menu ⤓ hoặc trên thanh kết quả. Trên điện thoại dùng bảng chia sẻ của máy (Web Share).
  - [ ] Một ô chọn "Kèm tên", mặc định tắt.
  - [ ] Một câu nhắc ngắn: "Ai có đường dẫn này đều xem được lá số."
- **Đạt khi:** bộ kiểm sao chép xong, mở đường dẫn ở trình duyệt mới thì ra đúng lá số, không có tên.

### B3. Giữ chỗ đang đọc trên đường dẫn
- **Hiện trạng:** chương đang mở, cung đang chọn, tầng thời gian, tab căn cứ đều mất khi tải lại trang hay bấm quay lại.
- **Việc:**
  - [ ] Ghi các trạng thái đó vào phần `#`, ví dụ `#…&c=tai-chinh&t=can-cu`. Tải lại, quay lại, gửi đường dẫn thì mở đúng chỗ.
  - [ ] Đổi chương không tạo mục lịch sử mới cho từng lần bấm. Chỉ đổi môn hay mở hồ sơ mới mới tạo.
- **Đạt khi:** mở chương Tài chính, tab căn cứ, tải lại trang thì vẫn ở đó.

### B4. Bát tự tính lại mỗi lần mở trang
- **Hiện trạng:** `TrangBatTu.tsx` gọi `POST /api/bat-tu` mỗi lần, tức là chạy Python mỗi lần. Trên Vercel còn có độ trễ khởi động.
- **Việc:**
  - [ ] Lưu kết quả trong `sessionStorage` theo khóa băm của (hồ sơ, năm xem, phiên bản bộ tính).
  - [ ] Trong lúc chờ, hiện khung khay dạng xương (bốn thẻ trụ rỗng đúng kích thước) thay cho chữ, để trang không nhảy.
  - [ ] Đo thời gian chờ thật trên bản xem trước D8 và ghi vào báo cáo.
- **Đạt khi:** mở lại lá số trong cùng phiên thì không có yêu cầu `POST /api/bat-tu` thứ hai.

### B5. Phiên bản ghi cứng
- **Hiện trạng:** `api/bat_tu.py` trả `{"calc": "R11-calc", "may": "R12-may"}` cố định. Chân trang không có phiên bản.
- **Việc:**
  - [ ] Đọc phiên bản và 8 ký tự đầu SHA-256 từ `engine/bat_tu/NGUON.md`.
  - [ ] Chân trang, bản in, ảnh PNG ghi "bản dựng `<git sha ngắn>` · bộ tính `<phiên bản>` · bộ luật `<phiên bản gói luận>`" (`01` mục 4, việc 15).
- **Đạt khi:** đổi `NGUON.md` thì dòng phiên bản trên trang đổi theo, không phải sửa mã.

### B6. Lỗi máy chủ
- **Hiện trạng:**
  - `api/bat_tu.py` trả 400 ký tự cuối của stderr cho trình duyệt, có thể lộ đường dẫn trên máy;
  - `chay-py.ts` không có hạn chờ (Python có 60 giây mỗi lệnh, phía Node thì không);
  - không giới hạn kích thước thân yêu cầu.
- **Việc:**
  - [ ] Trình duyệt chỉ nhận câu cho người đọc. Chi tiết ghi vào nhật ký máy chủ, **không kèm ngày sinh**.
  - [ ] Hạn chờ 30 giây ở `chay-py.ts`, quá hạn thì dừng tiến trình.
  - [ ] Thân yêu cầu tối đa 2 KB.
- **Đạt khi:** gửi ngày sai, gửi thân 10 KB, và giả Python treo, thì cả ba đều trả lời đúng mã và câu tiếng Việt trong hạn.

### B7. Biểu tượng và thẻ meta
- **Hiện trạng:** chỉ có `app/favicon.ico` (cần xem có phải biểu tượng mặc định của create-next-app không). Chưa có `apple-touch-icon`, `manifest`, `theme-color`.
- **Việc:**
  - [ ] Biểu tượng riêng, đơn giản, theo tinh thần `03` mục 1, không lấy của trang khác.
  - [ ] `manifest.webmanifest` (tên, màu nền).
  - [ ] `theme-color` đổi theo theme, để thanh trình duyệt trên điện thoại cùng màu trang.
  - [ ] Ô xem trước khi dán đường dẫn (Open Graph): chỉ một tiêu đề chung và một ảnh chung, **không có dữ liệu người**. Làm sau A2.
- **Đạt khi:** dán đường dẫn vào một trình xem trước Open Graph thì chỉ thấy tên trang.

### B8. Trình duyệt trong ứng dụng
- **Hiện trạng:** bộ kiểm chỉ chạy Chromium. Bạn bè sẽ mở đường dẫn trong Zalo, Messenger hay Facebook nhiều hơn mở bằng trình duyệt.
- **Việc:**
  - [ ] Kiểm tay trên Zalo (iOS và Android), Messenger, Safari iOS:
    - container query và subgrid (khay Bát tự);
    - localStorage (có thể bị tách riêng);
    - tải PNG (thường không chạy trong webview);
    - in.
  - [ ] Chỗ nào không chạy được thì hiện hướng dẫn "Mở bằng trình duyệt" thay vì để nút không phản hồi.
  - [ ] Thêm WebKit vào bộ kiểm Playwright cho các trang chính.
- **Đạt khi:** báo cáo có bảng (trình duyệt × chức năng) kèm ảnh, không chức năng nào hỏng mà không có lời giải thích.

### B9. Giờ sinh: múi giờ lịch sử và giờ Tý (quyết định D12)
- **Hiện trạng:** mã coi mọi giờ nhập là giờ Việt Nam hiện nay (UTC+7). Nhưng Việt Nam từng đổi múi giờ, nhất là miền Nam trước 1975. Người sinh ở nước ngoài cũng nhập giờ nơi họ sinh.
- **Việc:**
  - [ ] Tra lại và ghi nguồn các mốc đổi giờ chính thức ở Việt Nam (theo miền) từ 1920. Không viết theo trí nhớ.
  - [ ] Nếu năm sinh rơi vào giai đoạn khác UTC+7, trang nhập hiện một dòng: "Giai đoạn này đồng hồ ở miền Nam chạy theo UTC+8. Đổi giờ sinh về UTC+7?", kèm nút đổi. Không tự đổi.
  - [ ] Thêm ô múi giờ (ẩn sau "Sinh ở nước ngoài"), mặc định Việt Nam.
  - [ ] Kiểm giờ Tý từ 23:00 đến 23:59 sang ngày nào. Hai môn phải cùng một cách, và trang nhập ghi rõ cách đó.
  - [ ] Đề xuất của Claude cho D12: v1 chỉ quy giờ đồng hồ về giờ chuẩn của nơi sinh (múi giờ lịch sử); **không** chỉnh theo giờ Mặt Trời (kinh độ). Cách tính giờ Tý giữ như bộ tính hiện dùng. Chọn phái là việc của người dùng.
- **Đạt khi:**
  - bộ kiểm có ca sinh ở Sài Gòn năm 1970 (có cảnh báo), Hà Nội năm 1970 (không cảnh báo), sinh ở Paris (đổi múi giờ);
  - ca 23:30 ra cùng ngày can chi ở hai môn.

## 4. Sau v1

- Content-Security-Policy chặt, dùng nonce cho đoạn script chọn theme.
- Chạy được khi mất mạng (PWA), cho trang đã mở.
- Lưu hồ sơ lên máy chủ khi có tài khoản.
- Nhật ký lỗi tập trung, không có dữ liệu người.

## 5. Kiểm tra chung

- [ ] Viết `scripts/kiem/kiem_hau_truong.mjs`, gồm các ca của A1–A7, B2–B4, B6, B9. Thêm vào Phần 5 của `07_BAN_GIAO_MA_WEB.md`.
- [ ] Chạy lại toàn bộ Phần 5 của `07`. Không phép kiểm cũ nào tụt.
- [ ] Mọi chữ mới qua `lint_chu.py` (WP2) và `05`.
- [ ] Báo cáo `docs/chuyen_giao/BAO_CAO_WP13.md` theo `02` mục 5, gửi Claude chat soát trước khi người dùng duyệt.
