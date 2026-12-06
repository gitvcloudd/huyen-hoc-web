# Hướng dẫn triển khai bản xem trước trên Vercel (D8 · $0)

Tài liệu này tóm tắt kiến trúc đã dựng sẵn trong mã nguồn cho cả hai nhánh **`main`** và **`alt-thien-ban`**, cùng 4 bước kết nối kho GitHub riêng tư lên gói **Vercel Hobby (`$0`)**.

---

## 1. Kiến trúc chạy trên Vercel Hobby đã tích hợp sẵn

1. **Đóng gói bộ tính & gói luận có kiểm SHA-256 (`prebuild`):**
   - Trước khi `next build` chạy, `scripts/chep_bo_tinh.mjs` đối chiếu SHA-256 từng tệp của bộ tính Bát Tự **R12.5** (`87` tệp) rồi chép vào `web/bo-tinh/bat_tu/`; `scripts/chep_goi_luan.mjs` chép hai gói luận nền Tử Vi (`tu_vi/v1`) và Bát Tự (`bat_tu/v1`) vào `web/public/goi-luan/`.
   - `web/vercel.json` khai báo hàm Python `api/bat_tu.py` với `maxDuration: 60` giây và đính kèm `bo-tinh/bat_tu/**`.
2. **Cầu nối tự động Node ↔ Python (`web/src/lib/bat-tu/chay-py.ts`):**
   - Khi chạy ở máy nhà: gọi trực tiếp tiến trình Python cục bộ (`spawn`), giữ nguyên tốc độ và luồng kiểm thử.
   - Khi chạy trên Vercel (`VERCEL=1`): tự động chuyển sang gọi hàm Python nội bộ `/api/bat_tu` kèm cookie phiên mã vào trang và đầu `x-vercel-protection-bypass` (nếu bật bảo vệ xem trước của Vercel).
3. **Luận chuyên sâu AI tách bước không cần cơ sở dữ liệu ngoài (`Step-Tick Serverless`):**
   - Bài luận Bát Tự chuyên sâu bằng AI (`R12.5`) gồm 14 bước nhỏ (`b1a` → `b1b` → `b1c` → `c01..c10` → `b3`), tổng thời gian khoảng `140–160` giây nên không thể nhét vào một lượt gọi `60` giây của gói Hobby.
   - Trên Vercel, khi người xem bấm **«Luận chuyên sâu bằng AI»**, trình duyệt tự điều phối từng bước qua `POST /api/bat-tu/buoc` (`2–26` giây/bước), cập nhật thanh tiến độ trực tiếp sau mỗi chương và lưu kết quả theo khóa băm ẩn danh trong `localStorage` (`hh-ai-bt:<mã>`).
   - **Chi phí hạ tầng:** `$0` (không cần thuê Upstash Redis hay Vercel Blob), đồng thời giữ nguyên bất biến riêng tư **B4** (không lưu ngày sinh hay bài luận người xem trên máy chủ).

---

## 2. Bốn bước bật bản xem trước cho cả `main` và `alt-thien-ban`

1. **Chọn kho nguồn:**
   - Mở bảng điều khiển Vercel → **Add New… → Project** → chọn kho GitHub riêng tư **`gitvcloudd/huyen-hoc-web`**.
2. **Đặt thư mục gốc `web` và cho phép đọc thư mục cha:**
   - Tại mục **Root Directory**, bấm **Edit** và chọn **`web`**.
   - Bật tùy chọn **Include source files outside of the Root Directory** (`ON`) *(nếu khung tạo mới chưa hiện nút này, vào **Project Settings → General → Root Directory** tích bật sau khi tạo rồi bấm **Redeploy**)*. Tùy chọn này giúp bước `prebuild` đọc được `engine/bat_tu/`, `goi_bat_tu/` và `luan/goi/` nằm ở thư mục cha của `web/`.
3. **Khai báo biến môi trường (Environment Variables):**
   - Thêm hai biến sau cho cả môi trường **Production** và **Preview**:
     - `MA_VAO_TRANG` — mật khẩu vào trang do bạn tự đặt để gửi riêng cho bạn bè.
     - `GEMINI_API_KEYS` *(hoặc `GEMINI_API_KEY`)* — một hoặc nhiều khóa Gemini API bản miễn phí ngăn cách bằng dấu phẩy (theo quyết định `D5`).
   - **Tuyệt đối không đặt** biến `BAT_TU_CA_MAU` trên Vercel để 3 ca người thật không bao giờ được nạp trên môi trường mạng.
4. **Triển khai và mở song song hai giao diện:**
   - Bấm **Deploy**. Kiểm tra nhật ký dựng có dòng `87 tệp, bộ tính R12.5 (d1f91353)`.
   - Sau khi dựng xong, bạn có ngay **hai đường dẫn hoạt động độc lập** trên cùng một dự án:
     - **Nhánh `main`** (giao diện hiện đại PA4 / Ouranic): đường dẫn chính thức trong mục **Domains / Production**.
     - **Nhánh `alt-thien-ban`** (giao diện Á Đông cổ điển Vòng 3.5c): vào tab **Deployments** (hoặc **Git → Branches**), mở bản dựng của nhánh `alt-thien-ban` để lấy đường dẫn xem trước riêng trên điện thoại và máy tính.

*(Lưu ý nếu dùng Vercel CLI tại máy: phiên đăng nhập lưu sẵn trong máy hiện đã hết hạn `login_required`. Nếu muốn triển khai bằng lệnh thay vì giao diện web, chỉ cần chạy `npx.cmd vercel login` rồi `npx.cmd vercel`.)*

---

## 3. Kiểm tra nhanh sau khi triển khai

1. Mở đường dẫn trên trình duyệt ẩn danh → xác nhận trang chuyển về `/vao` yêu cầu nhập đúng mã vào trang.
2. Mở lá số mẫu Tử Vi và Bát Tự → kiểm tra bài luận nền hiện tức thì, thử bấm **«Hỏi thêm về lá số này»** và **«Luận chuyên sâu bằng AI»** (thanh tiến độ nhảy từng chương từ `1` đến `10`).
3. Nếu muốn bắn bộ kiểm tự động từ máy nhà vào bản xem trước (khi tạm tắt `MA_VAO_TRANG` hoặc truyền cookie):
   ```powershell
   Set-Location 'd:\AI AGENTS\Antigravity\Huyen hoc cao cap\web'
   $env:BASE = "https://<ten-du-an>.vercel.app"
   node scripts/bat-tu/kiem_khop.mjs
   node scripts/kiem/kiem_hau_truong.mjs a2,a3
   ```
