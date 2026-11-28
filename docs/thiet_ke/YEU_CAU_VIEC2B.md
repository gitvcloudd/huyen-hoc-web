# YÊU CẦU VIỆC 2b: hoàn thiện trước khi bàn giao `web/` (Claude chat soạn, 28/11/2026)

**Đây là tài liệu yêu cầu duy nhất cho phiên này của Claude Code.**
- Người dùng quyết ngày 28/11: Claude Code làm thêm một phiên trước khi chuyển `web/` cho Antigravity. Kế hoạch bàn giao hoãn tới khi Việc 2b xong và được nghiệm thu.
- Mỗi phiên mới hoặc sau khi nén ngữ cảnh: đọc lại **toàn bộ** tài liệu này và danh sách ô ở mục 4 và mục 5. Không làm lại ô đã `[x]`.
- Ghi bằng chứng của từng ô vào `PLAN.md` (dòng bắt đầu bằng "V2b:"), như Việc 2.

**Đọc kèm:**
- `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md`: chi tiết từng mục A1–A7, B1–B9 (hiện trạng, việc, đạt khi). Danh sách ô ở mục 4 dưới đây trỏ vào đó; khi hai nơi khác nhau thì theo tệp này.
- `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`: bản bàn giao bạn đã viết. Sửa nó cho đúng sau mỗi thay đổi.
- `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md` và `05_CHUAN_TIENG_VIET_VA_AUDIT.md`: quy tắc giao diện và chữ.

## 1. Mục tiêu

Làm cho website **an toàn để người khác mở** và **không sai âm thầm**, và đặt tên chính thức cho trang. Không thêm tính năng luận mới.

**Đổi ngày 28/11, 03:05:** người dùng hoãn triển khai Vercel (đang làm việc từ xa). Việc 2b không triển khai gì; chỉ chuẩn bị sẵn để lần sau triển khai được ngay.

## 2. Phạm vi

**Làm:**
1. Toàn bộ nhóm Chặn (A1–A7) và nhóm Nên (B1–B9) của `YEU_CAU_HAU_TRUONG.md`.
2. Các nợ kỹ thuật đã ghi ở WP11 (`06_GOI_VIEC_DOT_1.md`).
3. Ba quyết định người dùng đã chốt:
   - D9: xóa các trang cũ `/thiet-ke/*`;
   - D10: giữ nhãn đường nối 28–32 px;
   - D8 (triển khai bản xem trước): **hoãn**, chỉ làm phần chuẩn bị.
4. Gom chữ giao diện về một tệp và đổi nhãn tab Tử Vi theo `05` mục 4.
5. Lớp mã vào trang tối thiểu, cần có trước khi triển khai.
6. **Tên chính thức của trang: "Vấn Thiên Các"** (người dùng chốt 28/11). Xem mục 3.
7. Phần mở rộng ở mục 5 (kiểm tự động trên GitHub, in và PDF, khung bài nền và tab căn cứ cho Tử Vi, trang Phương pháp nháp, hiệu năng), làm sau khi xong mục 4.

**Không làm:**
- bộ luận nền (`luan/`, WP5–WP8);
- đường ống luận bằng Gemini;
- sửa `engine/`, `goi_bat_tu/`, skill và tri thức Bát tự;
- mọi việc triển khai lên Vercel, kể cả bản xem trước; gắn tên miền.

## 3. Ghi chú cho vài mục

- **B9 (múi giờ lịch sử).** D12 chưa có trả lời của người dùng, nên làm theo đề xuất ở `YEU_CAU_HAU_TRUONG.md` mục B9 và ghi rõ là đang theo đề xuất.
  - Các mốc đổi giờ phải tra từ nguồn, ghi nguồn vào báo cáo.
  - Không tìm được nguồn đáng tin thì chỉ làm ô múi giờ cho người sinh ở nước ngoài. Ghi phần còn thiếu vào "Cần người dùng quyết".
- **A7 (không biết giờ sinh).** Bát tự ba trụ là việc của skill. Đề xuất đã ghi cho dự án Bát Tự ở `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`, nên ở web chỉ làm dòng nhắc và lối nhập giờ.
- **Đổi nhãn tab Tử Vi theo `05` mục 4:**
  - Thiên Di đổi thành "Đi xa";
  - Phu Thê đổi thành "Tình duyên";
  - Huynh Đệ đổi thành "Anh chị em";
  - Nô Bộc đổi thành "Bạn bè, cộng sự";
  - Điền Trạch đổi thành "Nhà đất";
  - tên cung Hán Việt in nhỏ hoặc hiện khi rê chuột.

  Câu `LINH_VUC` của Thiên Di sửa theo `05` mục 4. Bài luận mẫu Tử Vi (`lib/tuvi/luan.ts`) **không** viết lại: nó sẽ được thay bằng bộ luận nền. Chỉ sửa những câu có chữ "ra ngoài".
  - Các bộ kiểm tìm theo chữ (`hasText`) phải sửa theo.
  - So điểm ảnh với PA4 sẽ lệch ở hàng tab. Ghi rõ đó là lệch có chủ đích, và cập nhật nguồn PA4 (`docs/thiet_ke/phuong_an/nguon/pa4_luan.js`) cho khớp.
- **Gom chữ:**
  - Gom vào `web/src/chu/vi.ts` (hoặc tên tương tự, ghi vào `07`).
  - Gom nhãn, nút, thông báo, trạng thái của khung chung, trang chủ, trang nhập, Tử Vi, Bát tự.
  - Không gom bài luận mẫu và dữ liệu luận.
- **Lớp mã vào trang (tối thiểu, cho bản xem trước):**
  - Mã đặt bằng biến môi trường (ví dụ `MA_VAO_TRANG`), không ghi trong mã nguồn hay tệp nào trong kho.
  - Nhập đúng thì lưu cookie `HttpOnly`, `Secure`, `SameSite=Lax`, hạn 30 ngày.
  - Mọi trang và `/api/*` bị chặn khi chưa có cookie, trừ trang nhập mã và `robots.txt`.
  - Biến không có giá trị (chạy máy nhà) thì không chặn.
  - Trang nhập mã dùng khung chung, chữ theo `05`.
  - Đây là lớp tạm cho bản xem trước. Lớp riêng tư đầy đủ (F8 ở `01`) làm sau.
- **Chuẩn bị triển khai (D8 hoãn):**
  - Viết script chép `engine/bat_tu` vào `web/` lúc dựng, có kiểm SHA-256 với `engine/bat_tu/NGUON.md`. Thư mục chép ra nằm trong `.gitignore`. Chạy thử ở máy nhà: dựng xong, bản dựng gọi đúng bản chép.
  - Ghi vào `07` Phần 10 các bước triển khai dự kiến: hàm Python theo cách Next.js đang dùng, phương án dự phòng là Vercel Services, biến môi trường cần đặt, phép kiểm phải chạy lại trên bản triển khai (kiểm khớp bộ tính, ba ca không có trong bản dựng). **Không chạy `vercel`, không đăng nhập, không tạo dự án.**
- **Tên trang "Vấn Thiên Các":**
  - Thay mọi chỗ đang ghi tên tạm "Tử Vi · Bát tự" làm tên trang: `metadata` trong `src/app/(site)/layout.tsx` (tiêu đề mặc định, mẫu tiêu đề `%s · Vấn Thiên Các`, mô tả), tên trên thanh đầu, chân trang, trang 404 và trang lỗi, trang nhập mã, bản in, ảnh PNG tải về, `manifest` (B7), Open Graph (B7). Tên môn ("Tử Vi", "Bát tự") vẫn giữ trong menu và công tắc môn.
  - Tên viết đúng dấu: "Vấn Thiên Các". Chữ Hán 問天閣 chỉ dùng nếu người dùng duyệt (xem dòng biểu tượng dưới đây).
  - Biểu tượng (B7): làm hai phương án để người dùng chọn qua ảnh. (a) chữ cái "V" hoặc hình đơn giản theo `03` mục 1; (b) chữ Hán 問 hoặc dấu triện 問天閣. Nếu dùng chữ Hán thì đưa các chữ này vào tập phông ở B1. Không lấy hình của trang khác.
  - Gom tên trang vào tệp chữ (`src/chu/vi.ts`), một chỗ duy nhất, để đổi về sau chỉ sửa một dòng.
  - Sửa `README.md`, `web/AGENTS.md`, `07` nếu có nhắc tên trang.

## 4. Kế hoạch theo giai đoạn

### Giai đoạn 0. Mốc sạch
- [ ] `git status` sạch, `main` đã đẩy lên kho riêng tư (D11). Nếu còn tài liệu chưa vào git (`docs/chuyen_giao/`, `docs/de_xuat/`, `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md`, `YEU_CAU_VIEC2B.md`, `AGENTS.md`, `CLAUDE.md`) thì commit riêng một lần trước.
- [ ] Làm Việc 2b trên nhánh `viec2b`, gộp vào `main` ở Giai đoạn 6.

### Giai đoạn 1. Chặn: dữ liệu và độ đúng
- [ ] A1. Năm xem theo ngày hiện tại, có `nx=` trên đường dẫn, kiểm quanh Lập Xuân và Tết 2027.
- [ ] A2. Thông tin sinh chuyển sang phần `#`; đường dẫn cũ vẫn mở được; không có `ten`, `noi` trong đường dẫn chia sẻ; bộ kiểm yêu cầu mạng.
- [ ] A6. Trang nhập để trống, bắt buộc chọn, lối "Xem lá số mẫu", báo lỗi ngày không có thật cho cả hai lịch.
- [ ] A7. Dòng nhắc "lập theo giờ Tý" trên thanh kết quả của cả hai môn, kèm lối nhập giờ.

### Giai đoạn 2. Chặn: trang, đầu HTTP, danh sách
- [ ] A3. Đầu HTTP bảo vệ và `robots.txt`.
- [ ] A4. `not-found.tsx`, `error.tsx`, `global-error.tsx` tiếng Việt.
- [ ] A5. Danh sách "Lá số đã lập": bỏ giới hạn 20, xóa từng mục, hoàn tác, xuất và nhập tệp, báo khi trình duyệt không lưu được.

### Giai đoạn 3. Nên
- [ ] B1. Phông chữ Hán tự chứa (tập con).
- [ ] B2. Chia sẻ đường dẫn, mặc định không kèm tên.
- [ ] B3. Giữ chỗ đang đọc trong phần `#`.
- [ ] B4. Lưu kết quả bộ tính Bát tự trong phiên; khung xương khi chờ.
- [ ] B5. Phiên bản đọc từ `NGUON.md` và git; hiện ở chân trang, bản in, PNG.
- [ ] B6. Lỗi máy chủ: câu cho người đọc, hạn chờ 30 giây, thân tối đa 2 KB, nhật ký không có ngày sinh.
- [ ] B7. Biểu tượng riêng, `manifest`, `theme-color` theo theme, Open Graph chung không có dữ liệu người.
- [ ] B8. Thêm WebKit vào bộ kiểm cho các trang chính. Phần kiểm tay trên Zalo và Messenger thì ghi danh sách việc cho người dùng làm (ngắn, có ảnh mẫu), vì cần điện thoại thật.
- [ ] B9. Múi giờ (theo mục 3).

### Giai đoạn 4. Nợ kỹ thuật, chữ, dọn dẹp
- [ ] Playwright vào `devDependencies`; bỏ đường dẫn mặc định trỏ sang `astro-lens`.
- [ ] `chay-py.ts`: đường dẫn tuyệt đối từ gốc `web/`; lệnh Python chọn được qua biến môi trường.
- [ ] Lối "bỏ qua tới nội dung" ở `ThanhDau`, `ThanhKetQua`; vùng `aria-live` đọc tên chữ căn cứ khi bấm chip.
- [ ] D9: xóa `src/app/(thiet-ke)/` và các tệp chỉ phục vụ nó (`lib/tuvi.ts`, `lib/mau.ts`, `components/tuvi/{BirthForm,ChatBox,useChart}`, `tuvi-base.css` nếu không còn ai dùng). Dựng và lint sạch sau khi xóa.
- [ ] Gom chữ giao diện về một tệp; đổi nhãn tab Tử Vi (mục 3); sửa bộ kiểm và nguồn PA4 cho khớp.
- [ ] `ChuaCo` (trạng thái "chưa có bài"): giữ, nhưng đổi chữ cho thật: "Phần luận tự động chưa nối. Trang đang hiện lá số và các phép tính." Ghi trong `07` rằng trạng thái này phải bỏ khi có bài nền.

### Giai đoạn 5. Tên trang, lớp mã vào trang, chuẩn bị triển khai
- [ ] Tên "Vấn Thiên Các" ở mọi chỗ liệt kê ở mục 3; hai phương án biểu tượng kèm ảnh cho người dùng chọn.
- [ ] Lớp mã vào trang (mục 3), có bộ kiểm: chưa có mã thì bị chặn, mã sai thì báo, mã đúng thì vào, `/api/*` cũng bị chặn. Chạy được ở máy nhà bằng cách đặt biến môi trường.
- [ ] Script chép `engine/bat_tu` kèm kiểm SHA-256, chạy thử ở máy nhà.
- [ ] Các bước triển khai dự kiến ghi vào `07` Phần 10. **Không triển khai** (D8 hoãn).

### Giai đoạn 6. Kiểm cuối và báo cáo
- [ ] `scripts/kiem/kiem_hau_truong.mjs` (các ca ở mục 5 của `YEU_CAU_HAU_TRUONG.md`, cộng lớp mã vào trang).
- [ ] Chạy lại toàn bộ Phần 5 của `07`. Không phép kiểm nào tụt; lệch có chủ đích (hàng tab Tử Vi) thì giải thích.
- [ ] Bộ ảnh rút gọn (lá số giả): trang chủ và thanh đầu có tên "Vấn Thiên Các", hai phương án biểu tượng, trang nhập trống và có lỗi, 404, trang lỗi, thanh kết quả có dòng "giờ Tý", danh sách "Lá số đã lập" có xóa và hoàn tác, chia sẻ, trang nhập mã. Khổ 1440 và 390, ba theme.
- [ ] `docs/thiet_ke/VIEC2B_BAO_CAO.md` theo từng giai đoạn: đã làm, bằng chứng, chỗ lệch, "Cần người dùng quyết". Viết theo `05`.
- [ ] Cập nhật `07_BAN_GIAO_MA_WEB.md` (mọi phần bị ảnh hưởng, nhất là Phần 2, 3, 4, 5, 8, 9, 10), `THANH_PHAN.md`, `PLAN.md`.
- [ ] Gộp `viec2b` vào `main`, đẩy lên kho riêng tư.
- [ ] Báo người dùng kèm ảnh chính và hai phương án biểu tượng. **Không ghi mã vào trang trong báo cáo hay tin nhắn.**

## 5. Phần mở rộng: làm tiếp sau Giai đoạn 6

> **Điều chỉnh 28/11 (chiều), để chạy nhanh và bớt tốn token. Mục này thay thế mọi chỗ khác trong mục 5 nếu có mâu thuẫn.**
> - **Giai đoạn 7:** đã xong. Nếu nhánh `viec2b-ci` chưa gộp vào `main` thì gộp và đẩy ngay.
> - **Giai đoạn 8 (in và PDF):** làm bản gọn. Chỉ gồm: kiểu in A4 cho hai môn, đầu trang "Vấn Thiên Các", chân trang có năm xem, phiên bản và số trang, bảng và đoạn không bị cắt đôi, ô "ẩn tên", một phép kiểm `page.pdf()` mỗi môn (số trang, có chữ, không tràn). Không chụp bộ ảnh mới, không làm thêm bản in ra ảnh.
> - **Giai đoạn 9, 10, 11: bỏ khỏi phiên này.** Giai đoạn 9 chờ Antigravity chốt định dạng gói luận; giai đoạn 10 do Claude chat soạn bản nháp chữ trước, Code chỉ gắn vào trang sau; giai đoạn 11 cần bản xem trước đã triển khai, mà D8 đang hoãn.
> - **Kiểm sau Giai đoạn 8:** chạy lint, `tsc`, `npm run build`, nhóm kiểm `kiem_hau_truong` liên quan tới in và hai bộ tương tác (Chromium). Không chạy lại toàn bộ Phần 5 của `07`, vì GitHub Actions đã kiểm phần lớn. Chỉ chạy lại bộ nào bản thay đổi chạm tới.
> - **Báo cáo:** thêm một mục ngắn "Giai đoạn 8" vào `VIEC2B_BAO_CAO.md`, cập nhật `PLAN.md` và `07` đúng chỗ bị đổi. Không viết báo cáo mới. Đánh dấu giai đoạn 9–11 là "hoãn, theo điều chỉnh 28/11".
> - **Kết thúc:** gộp `viec2b-in` vào `main`, đẩy lên kho, rồi dừng và báo người dùng. Báo cáo cuối không quá một màn hình: những gì xong, chỗ nào lệch, mục "Cần người dùng quyết" giữ nguyên.

Người dùng muốn Claude Code làm hết những gì làm được trước khi bàn giao (28/11, 03:12). Các giai đoạn dưới đây **không chờ** Vercel, Gemini hay bộ luận của Antigravity.

Thứ tự ưu tiên từ trên xuống. Mỗi giai đoạn:
- làm trên một nhánh riêng (`viec2b-<tên>`);
- gộp vào `main` khi đạt;
- ghi thêm một mục vào `VIEC2B_BAO_CAO.md`;
- cập nhật `07`.

Hết phiên giữa chừng thì dừng ở ranh một giai đoạn, ghi rõ đang ở đâu.

### Giai đoạn 7. Kiểm tự động trên GitHub Actions
Mục đích: khi Antigravity nhận `web/`, mọi thay đổi đều được kiểm lại tự động, không phụ thuộc máy ai.
- [ ] Workflow chạy khi đẩy lên mọi nhánh và khi mở pull request, trên Ubuntu:
  - `npm ci`, `eslint`, `tsc --noEmit`, `next build`;
  - kiểm khớp bộ tính với **lá số giả** (Python có sẵn trên máy chạy);
  - `kiem_hau_truong.mjs`;
  - một tập con Playwright (tương tác Tử Vi, Bát tự, trợ năng) chạy trên Chromium và WebKit.
- [ ] Không cần khóa bí mật nào. **Ba ca người thật không bao giờ chạy trên máy chạy của GitHub:** không đặt `BAT_TU_CA_MAU`, và có một bước kiểm thất bại nếu biến đó được đặt.
- [ ] Bộ đệm `node_modules` và trình duyệt Playwright. Ghi số phút mỗi lần chạy vào báo cáo. Hạn mức kho riêng tư bản miễn phí là 2.000 phút mỗi tháng, mục tiêu dưới 8 phút mỗi lần.
- [ ] Bảo vệ nhánh `main` (bắt buộc kiểm đạt mới gộp): chỉ **ghi hướng dẫn** cho người dùng bật, không tự đổi cài đặt kho.

### Giai đoạn 8. In và PDF
`01` F9. Bản in hiện dựa vào hộp thoại in của trình duyệt, chưa được chăm chút.
- [ ] Trang in khổ A4 cho cả hai môn:
  - đầu trang: "Vấn Thiên Các", tên môn, ngày sinh;
  - chân trang: năm xem, dòng phiên bản (B5), số trang (`@page` margin boxes; nơi nào không hỗ trợ thì bỏ số trang);
  - lá số ở trang đầu, rồi bài theo chương;
  - không cắt đôi bảng, thẻ, đoạn;
  - đổi màu cho in đen trắng vẫn đọc được.
- [ ] Ô chọn "Ẩn tên khi in và tải", mặc định theo cài đặt chia sẻ (B2).
- [ ] Bộ kiểm dùng `page.pdf()` của Playwright để xuất PDF cho lá số giả ở ba theme. Kiểm: số trang hợp lý, không trang trắng, phông tiếng Việt và chữ Hán nhúng đúng (đọc lại văn bản trong PDF thấy đúng dấu).
- [ ] Không thêm dịch vụ dựng PDF phía máy chủ. Người dùng in hoặc lưu PDF từ trình duyệt; bản này chỉ làm cho kết quả đẹp và ổn định.

### Giai đoạn 9. Khung bài nền và tab "Xem căn cứ" cho Tử Vi
`01` F4 và F6 (phần giao diện). Antigravity đang làm dữ liệu (WP5); bên web làm sẵn chỗ để dữ liệu vào, theo `04_KIEN_TRUC_BO_LUAN.md` mục 8.
- [ ] `src/lib/luan/`: kiểu dữ liệu của gói luận (`mo_ta`, `y_luan`, `loi`, `can_cu`) đúng như `04` mục 8, cùng bộ nạp gói theo môn và theo phần.
  - **Chưa viết bộ khớp và bộ ghép.** Bản TypeScript phải khớp bản Python của Antigravity, nên chờ có bản Python.
  - Bài nền nạp ở dạng **đã ghép sẵn** (chương → đoạn → câu, mỗi câu có mã ý luận).
- [ ] Viết `luan/goi/DINH_DANG.md` mô tả đúng định dạng web đọc. Ghi rõ đây là **đề xuất của bên web**: Antigravity là chủ định dạng, đổi gì thì sửa tệp này và báo lại.
- [ ] Gói mẫu nhỏ cho lá số giả Tử Vi:
  - bài vài chương, chữ lấy tạm từ `lib/tuvi/luan.ts` và ghi rõ là chữ mẫu;
  - căn cứ là **luật thật** trong `D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite`: sách, trang, `exact_quote`, khoảng 30–50 luật khớp lá số giả.
  - Chỉ đọc cơ sở dữ liệu, mở ở chế độ chỉ đọc, không ghi gì vào đó.
- [ ] Khung luận Tử Vi có hai tab "Đọc bài" và "Xem căn cứ", dùng lại thành phần của Bát tự (`OCanCu`, chip căn cứ, nhãn độ chắc theo `03` mục 5):
  - bấm cung thì sáng các câu nói về cung đó;
  - ở tab căn cứ, rê câu thì sáng cung và sao liên quan;
  - ô căn cứ hiện tên sách, trang, câu trích nguyên văn.
- [ ] `GET /api/bat-tu/bai` và nguồn bài Tử Vi nhận thêm `nguon: "nen"`. Khung luận ghi nhỏ đầu bài "Bài nền, bộ luật bản x.y" theo `03` mục 5.
- [ ] Bộ kiểm tương tác hai chiều cho Tử Vi, như của Bát tự.

### Giai đoạn 10. Trang Phương pháp (nháp)
`01` F10. Hiện chỉ ghi "Sắp viết".
- [ ] Viết nháp một trang ngắn (khoảng 600–900 chữ) theo `05`:
  - trang này là gì, dành cho ai;
  - Tử Vi và Bát tự tính bằng gì;
  - sách nguồn (lấy danh sách tên sách từ bảng `documents` của `tuvi_kb.sqlite` và `goi_bat_tu/4_ghi_chep/SOURCES_INDEX.md`, chỉ ghi tên sách và tác giả);
  - máy làm gì, AI làm gì;
  - giới hạn của luận: nói xu hướng, không đoán nghề và thời điểm chắc chắn, không thay lời khuyên y tế hay pháp lý;
  - riêng tư: dữ liệu ở đâu, ai xem được.
- [ ] Đầu trang ghi rõ "Bản nháp, chờ duyệt". Chỉ nói điều có thật trong kho. Không quảng cáo, không hứa độ chính xác.
- [ ] Gửi người dùng nguyên văn để duyệt, trong báo cáo.

### Giai đoạn 11. Hiệu năng
`03` mục 8.
- [ ] Đo Lighthouse (hoặc Web Vitals qua Playwright) cho trang chủ, trang nhập, Tử Vi, Bát tự ở khổ 390 có giả lập mạng 4G và CPU chậm: LCP, CLS, INP, tổng dung lượng tải.
- [ ] Sửa những chỗ vượt ngân sách (lá số hiện dưới 1 giây). Chẳng hạn: phông chỉ tải độ đậm đang dùng, tranh trang chủ đúng kích thước, mã của tab chưa mở tải sau.
- [ ] Ghi bảng trước và sau vào báo cáo; thêm ngưỡng vào bộ kiểm nếu đo ổn định.

### Không làm trong phần mở rộng
- Bộ khớp và bộ ghép bài nền bằng TypeScript (chờ bản Python của Antigravity).
- Hỏi AI, đường ống Gemini (chờ D5).
- Triển khai (D8 hoãn).
- Viết lời luận thật. Chữ luận trong gói mẫu là chữ tạm, có ghi rõ.

## 6. Sau Việc 2b

Claude chat nghiệm thu Việc 2b và bản `07` đã cập nhật. Người dùng xác nhận thì `web/` chuyển cho Antigravity như `02_QUY_TAC_VAN_HANH.md` mục 11. Từ lúc đó Claude Code không sửa `web/` nữa.
