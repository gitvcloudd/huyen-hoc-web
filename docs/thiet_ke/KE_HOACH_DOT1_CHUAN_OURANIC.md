# Kế hoạch Đợt 1: Chuẩn hóa Giao diện, Khung Tab & Bố cục Dàn chữ theo Ouranic

> **Ngày lập:** 07/12/2026 · **Nhánh thực thi:** `dot1-giao-dien-ouranic` → gộp vào `main` (tự động triển khai lên Vercel).  
> **Tài liệu đối chiếu trực tiếp:** ảnh chụp màn hình người dùng ở khổ `2048px` CSS (`2560px` @ `125%`), cùng bộ ảnh chuẩn Ouranic tại `docs/thiet_ke/phuong_an/gop_y/07_ouranic_the_chu_de.png` và `11_ouranic_van_ban_luan.png`.

---

## 1. Bảng đối chiếu chi tiết: Ouranic vs `main` hiện tại vs Đích Đợt 1

| Hạng mục | Ouranic chuẩn (`07_`, `11_`, màn `2048px`) | Lỗi trên `main` hiện tại | Đặc tả sửa Đợt 1 |
|---|---|---|---|
| **1. Thanh điều khiển đầu cột phải (`.rhead`)** | Nhóm nút chuyển chế độ (`Chart analysis \| AI Chats`) cao `40px` đặt trong rãnh xám bo `11px`, nút chọn nổi thẻ trắng có bóng nhẹ; 2 nút hành động `[ ⤢ ] [ ⤓ ]` (`40×40px`) neo sát mép phải cột. | Trên Bát Tự, `.bt-che` và `.bt-nguon` cao `50px` (`min-height: 44px` + `padding: 3px`) lệch chiều cao với `.big` (`48px`). | Đồng bộ chiều cao, đệm trong và độ nổi thẻ trắng của `.big`, `.bt-nguon`, `.bt-che` trên máy tính (`min-height: 38px` trong rãnh `padding: 4px`, tổng `46px`; trên màn cảm ứng giữ vùng chạm `>= 44px`). |
| **2. Khung Tab các cung / chương (`.tabs`)** | **Một hộp khung nền xám nhạt bo góc `12px` trải kín `100%` chiều ngang cột phải** (mép trái thẳng `.big`, mép phải thẳng `[ ⤓ ]`). Các tab tự dàn đều hết hàng 1 rồi mới xuống hàng 2 trong lòng hộp; tab đang chọn là thẻ trắng nổi, không viền đen. | `site.css` xóa nền hộp xám và JSX cắt cứng thành 2 thẻ `<div class="tabs-hang">` (`6+7` Tử Vi, `6+5` Bát Tự). Ở màn `2048px` (cột phải rộng `~1.210px`), hàng 1 mới đi được nửa trang đã tự ngắt dòng, để trống mảng trắng lớn bên phải. | **Gỡ bỏ hoàn toàn `.tabs-hang`** trong `TrangTuVi.tsx` và `TrangBatTu.tsx`. Đặt `.tabs` `width: 100%`, `background: var(--c-seg-track)` (theme Ấm dùng `var(--soft)`), `border-radius: 12px`, `padding: 6px`, `display: flex; flex-wrap: wrap; gap: 4px 2px; border: 0`. Tab đang chọn nổi nền `var(--paper)` + `box-shadow: 0 1px 3px var(--shadow-2)` (theme Ấm giữ vạch đồng `inset 0 -2px 0 var(--c-seg-mark)`). Điện thoại `≤ 760px` cuộn ngang 1 hàng gọn. |
| **3. Chiều rộng toàn bộ khung đọc cột phải (`.rcol`)** | Toàn bộ khối nội dung dưới `.tabs` (3 thẻ ngang, tiêu đề mục, đoạn văn, khối tóm tắt 1 câu, danh sách mục gập) căng khít **`100%` chiều rộng cột phải**, gióng thẳng một trục dọc trái–phải từ đầu đến cuối trang. | `bat-tu.css` khóa cứng `max-width: 760px` trên `.bt-vb`, `.bt-nen-hang`, `.bt-nen-ghi`, `.bt-dang`, `.bt-loi`, `.bt-le`; `.ttl` khóa `28ch`/`30ch`. Trên màn `2048px`, bài luận Bát Tự và hộp tiến độ `Đang luận lá số này` bị bóp còn 2/3 chiều ngang bên trái. | **Xóa bỏ toàn bộ `max-width: 760px` và `28ch`/`30ch`** trên `.ttl`, `.bt-dau .ttl`, `.bt-vb`, `.bt-nen-hang`, `.bt-nen-ghi`, `.bt-dang`, `.bt-loi`, `.bt-le`. Khi bật `Xem căn cứ` Bát Tự ở khung rộng (`@container luan (min-width: 980px)`), lưới `.bt-ch.co-le` chia `minmax(0, 1.65fr) minmax(300px, 1fr)` lấp kín `100%` bề ngang (ở `1440px` chưa mở rộng vẫn xếp dưới như chuẩn kiểm tự động). |
| **4. Thanh ghi chú Bài nền & nút AI Bát Tự (`.bt-nen-hang`)** | Khối thông báo kèm hành động phụ xếp gọn thành 1 dải ngang `100%` bề rộng. | Hộp `.bt-nen-ghi` cụt ở `760px`, nút `Luận chuyên sâu bằng AI` rớt lẻ xuống hàng dưới. | Chuyển `.bt-nen-hang` thành 1 thanh ngang `100%` bề rộng (`display: flex; flex-direction: row; align-items: center; justify-content: space-between; gap: 16px`), chữ giải thích bên trái, nút pill `Luận chuyên sâu bằng AI` căn gọn bên phải (trên `≤ 760px` xếp dọc). |
| **5. Tỷ lệ chữ, Tiêu đề & Cấu trúc ghép đoạn văn** | Tiêu đề mục `Destiny Overview` gọn `22px` đậm, có kẻ mảnh phân cách; thân chữ sans-serif sạch cỡ `15.5–16px`, `line-height: 1.78`. **Đầu mỗi đoạn in đậm câu chủ đề (`<strong>`)**, nối liền các ý thành 2 đoạn văn dày dặn (5–8 dòng/đoạn) chạy hết chiều ngang. Bên dưới tách riêng khối **`One-sentence summary`** kẻ vạch dọc `3px` bên trái. | • Tiêu đề `40px` quá lớn + lặp 3 tầng tiêu đề phụ.<br>• Tử Vi in đúp nguyên văn `cau_mo` 2 lần; băm từng câu bổ sung thành 5–6 thẻ `<p>` cụt lủn nửa dòng.<br>• Bát Tự `Tổng quan` băm 4 câu ngắn thành 4 `<p>` rời rạc, lặp câu ghi chú bài nền và **lộ chữ kỹ thuật `"theo cách máy ứng viên"`**. | • **Cỡ chữ & tiêu đề:** Hạ tiêu đề chương về `22–24px` đậm có đường kẻ mảnh dưới chân; thân bài `16px`, `line-height: 1.78`, chữ đậm rõ.<br>• **Tử Vi `Tổng quan`:** Giữ `.radar` → thêm **3 thẻ ngang `.three`** (`Điểm tựa bản mệnh` · `Sự nghiệp & Tài lộc` · `Quan hệ & Đời sống`) đúng bố cục `11_ouranic_van_ban_luan.png` → mục `Tổng quan bản mệnh` gồm 2 đoạn văn liền mạch có câu đầu in đậm → khối `Tóm tắt một câu` (`.one` vạch dọc trái) + dải nút nhảy nhanh tới các cung.<br>• **Tử Vi 12 tab cung:** Bỏ in đúp `cau_mo` và bỏ tiêu đề phụ lặp `Luận cung...`; gom `cac_muc` thành **1–2 đoạn văn liền mạch** (nhóm chính tinh & mặt thuận ở đoạn 1, nhóm lưu ý/điều kiện ở đoạn 2; câu mở đầu mỗi đoạn in đậm `<strong>`) → khối `Điểm cốt lõi` (`.one` vạch dọc trái) → các mục gập `<details>`.<br>• **Bát Tự `Tổng quan` & Chương `1..9`:** Sửa sạch `khop.py` & `khop.ts` (bỏ hẳn `"cách máy ứng viên"`, bỏ câu thứ 4 lặp `.bt-nen-ghi`, viết `so_y` thành 2 đoạn tổng hợp đầy đặn), xuất lại `bat_tu/v1` khớp `50/50` vector; hạ `.bt-dau .ttl` về `clamp(19px, 1.45vw, 23px)`; lưới `.bt-net-r` chia đều 3 cột ngang; trong `Khois` gộp các câu ngắn liên tiếp trong cùng một `Muc` thành đoạn văn liền mạch (hợp nhất `maK` để `Xem căn cứ` giữ nguyên tương tác rê sáng và khớp 100% văn bản với `Đọc bài`), in đậm câu mở đầu đoạn đầu mỗi mục. |

---

## 2. Danh sách tệp cần chỉnh sửa

1. **Dữ liệu & bộ ghép Bát Tự (xóa chữ kỹ thuật lộ ra ngoài & gộp mở bài):**
   - `luan/bat_tu/ghep/khop.py` & `web/src/lib/luan/bat-tu/khop.ts`
   - Chạy `python luan/bat_tu/ghep/xuat_goi.py` cập nhật `luan/goi/bat_tu/v1/` (`vectors.json`, `mo_ta.json`).
2. **Thành phần React hiển thị khung tab & bài luận:**
   - `web/src/components/tuvi/TrangTuVi.tsx` (bỏ `.tabs-hang`, trả `.tabs` phẳng).
   - `web/src/components/tuvi/phan-tich.tsx` (bố cục chuẩn Ouranic cho `Tổng quan` 3 thẻ + 2 đoạn + `.one`, và 12 tab cung gom đoạn in đậm câu đầu + bỏ lặp `cau_mo`).
   - `web/src/components/bat-tu/TrangBatTu.tsx` (bỏ `.tabs-hang`, trả `.tabs` phẳng).
   - `web/src/components/bat-tu/KhungLuan.tsx` (gom đoạn liền mạch trong `Khois` giữ nguyên `maK`, in đậm câu đầu mỗi mục, trình bày `TongQuan` gọn sắc).
3. **Hệ thống CSS (trên lớp `site.css` và `bat-tu.css` — không sửa tay `pa4/*.css` để bảo toàn `so_tu_vi.mjs` 18/18):**
   - `web/src/styles/site.css` (khôi phục khung hộp `.tabs` `100%` chuẩn Ouranic, tinh chỉnh cỡ chữ `.ttl`, `.blk`, `.three`, `.one` trên màn hình đọc).
   - `web/src/styles/bat-tu.css` (bỏ mọi trần `max-width: 760px` / `30ch`, đồng bộ `.bt-che`/`.bt-nguon` với `.big`, dàn ngang `.bt-nen-hang`, chia 3 cột `.bt-net-r`, cân lưới `.bt-ch.co-le` `100%`).
4. **Kiểm thử & Tài liệu quy tắc:**
   - `web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs` (cập nhật câu kiểm `.tabs` từ "không nền xám 6+7" sang kiểm hộp `.tabs` nền xám rộng `100%` khớp mép `.rhead`, đủ 13 tab).
   - `docs/chuyen_giao/03_QUY_TAC_THIET_KE_WEB.md` (ghi chú `"đã thay 07/12/2026"` ở mục 4 & mục 5 theo quy tắc mục 10 của `02_QUY_TAC_VAN_HANH.md`).

---

## 3. Cổng nghiệm thu bắt buộc trước khi đẩy lên Vercel

- `node scripts/tu-vi/kiem_khop_luan.mjs` → `50/50` vector từng byte.
- `node scripts/bat-tu/kiem_khop_luan.mjs` → `50/50` vector từng byte (`0` cụm `"cách máy ứng viên"`).
- `npx.cmd tsc --noEmit` & `npx.cmd eslint .` & `npm.cmd run build` → `0` lỗi, `0` cảnh báo.
- Trên cổng `3100`:
  - `kiem_tuong_tac_tu_vi.mjs` (Chromium) → đạt `100%`.
  - `kiem_tuong_tac_bat_tu.mjs` (Chromium) → đạt `100%` (cả khớp đoạn `Đọc bài === Xem căn cứ` và vị trí `.bt-le`).
  - `kiem_tro_nang.mjs` & `kiem_tuong_phan.mjs` → `0` lỗi trợ năng, đạt tương phản cả 3 theme `Sáng`, `Ấm`, `Tối`.
- **Kiểm tra thị giác bằng ảnh chụp thực tế ở đúng khổ màn người dùng (`2048px` CSS) + `1440px` + `390px`:**
  - Chụp Tử Vi (`Tổng quan` & `Con cái`), Bát Tự (`Tổng quan` & `Sự nghiệp` & `Đang luận lá số này`), mở đọc trực tiếp so với `07_ouranic_the_chu_de.png` và `11_ouranic_van_ban_luan.png` trước khi gộp `main` và `git push`.

---

## 4. Bổ sung Đợt 1b (07/12/2026): Kiểm toán UX thực chiến & Responsive 7 khổ màn hình trên cả hai website (`main` & `alt-thien-ban`)

| Hạng mục đo (846 lượt trên `360`, `390`, `768`, `1024`, `1280`, `1440`, `2048` × 3 theme) | Trước khi sửa | Sau khi sửa |
|---|---|---|
| Tràn ngang tài liệu trên `main` (`360px` trang chủ, `768px` & `1024px` `.top` / `.n-top`) | **68** lượt tràn (`+8px`..`+505px`), **186** nút bị cắt | **0** lượt tràn, **0** phần tử bị cắt |
| Tràn ngang & cắt nút điều hướng trên `alt-thien-ban` (`768px` & `1024px` `.alt-nav-in`) | **117** lượt tràn (`+92px`..`+376px`), **408** nút bị `overflow-x: clip` cắt khuất | **0** lượt tràn, **0** phần tử bị cắt |
| Tệp độc lập `alt_thien_ban_standalone.html` (tràn ngang, đè 2 thanh sticky, lệch `Triệt`) | **66** lượt tràn, đè sticky `112–122px`, `597` vùng chạm `32px`, trôi `Triệt` ở `768px` | **0** tràn, **0px** đè sticky, **0** nút `< 44px`, `Tuần/Triệt` định vị động chuẩn |
| Thanh `.top` sticky trên điện thoại `360×800` & `390×844` (`main`) | Rớt 3 tầng lệch (`171px`, chiếm >21% chiều cao màn) | Gọn 2 tầng cân đối (**`121px`**, tiết kiệm `50px`) |
| `PopoverSao` khi cuộn trang trên `alt-thien-ban` (`768px`–`2048px`) | Trôi lệch **`220px`** khỏi ngôi sao | **`0px`** (tự bám theo sao và tự đóng khi cuộn khuất) |
| Kiểm điểm ảnh khung lá số `so_tu_vi.mjs` (`2048, 1440, 390` × 3 theme) | `18/18` | **`18/18`** (`0.006%–0.027%`) |
