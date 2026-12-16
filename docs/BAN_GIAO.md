# BÀN GIAO TỔNG THỂ: WEBSITE "VẤN THIÊN CÁC" (TỬ VI VÀ BÁT TỰ)

> **Đã cập nhật 04/12/2026 (sau WP0–WP7):** Chỉnh lại sau khi hoàn tất trọn luồng Tử Vi nền v1 (`WP0–WP7`, `WP10`, `WP11`) và chuyển sang mô hình **một đầu mối kỹ thuật duy nhất (Antigravity)** làm việc trực tiếp với người dùng (không còn Claude chat / Claude Code tham gia).

**Đọc theo thứ tự:** tệp này → `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` (quy tắc & bất biến) → `docs/chuyen_giao/00_DOC_TRUOC.md` (quyết định đang chờ & mục lục bộ chuyển giao) → tài liệu chuyên đề của mảng đang làm (bảng ở mục 9). Sau mỗi lần nén ngữ cảnh, đọc lại `AGENTS.md`, `00` và `02`.

## 1. Người dùng và cách làm việc

- Vương Nguyễn, nói tiếng Việt, xưng "mình" hoặc "tôi", gọi tác tử là "bạn". Thích văn xuôi, gọn, đi thẳng vào việc. Không muốn làm tay nhiều bước, không muốn bị hỏi dồn từng câu.
- Người dùng không tự xem được Tử Vi hay Bát Tự. Antigravity tự quyết phần chuyên môn và kỹ thuật; chỉ hỏi điều thuộc về người dùng (phong cách, phái, giọng luận, ai được xem, chi phí).
- Câu hỏi chưa được trả lời thì làm theo đề xuất đã ghi ở `00`, và nói rõ là đang theo đề xuất.
- Mọi chữ cho người đọc (giao diện, bài luận, báo cáo) theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`.

## 2. Mục tiêu

Một website cá nhân lập lá số và luận **Tử Vi** và **Bát Tự**, cho người dùng và bạn bè. Không thương mại, không thu tiền, chỉ hai môn này. Tên trang: **Vấn Thiên Các**.

Website v1 (`docs/chuyen_giao/01_TAM_NHIN_V1_VA_LO_TRINH.md`): nhập ngày giờ sinh → lá số → **bài nền tự sinh không cần AI**, có mục căn cứ dẫn về sách gốc; AI chỉ là lớp làm bài sâu hơn và Hỏi AI. Xem hợp, Thư viện để sau v1.

## 3. Hiện trạng theo mảng (04/12/2026)

### Bản Lam Ngọc & Đại tu Bát Tự `R12.6`

**Chốt giao diện mới trên GitHub & Vercel, xóa nhánh thiên bàn cũ · 16/12/2026:** Chốt xóa bỏ hoàn toàn nhánh thiên bàn cũ `alt-thien-ban` (`2e67894`, đã nằm trong lịch sử tổ tiên `main`) trên GitHub và nhánh xem trước Vercel; thống nhất làm việc duy nhất trên giao diện mới Lam Ngọc R16 tại nhánh `main` (`https://vanthiencac.vercel.app`) và đồng bộ kiểm thử CI R12.6.

**Đại tu Lý pháp & Giọng văn Bát Tự (Pha 1–3, Xem ngay Pattern-First + Luận sâu `R12.6`) · 14/12/2026 21:11 +07:00 · ĐÃ LÊN `main`:** Hoàn tất đại tu trọn vẹn Bát Tự cả hai chế độ trước khi sang Tử Vi: khóa bảng `120/120` Điều Hậu `TEXT_VERIFIED`, vá 7 lỗi tính toán và 8 prompt/cổng kiểm AI thành gói chính thức **`LUAN_BAT_TU_R12.6_2026-12-14.zip`** (`86` tệp, SHA-256 `094F08A5...`, đồng bộ sang `goi_bat_tu/1_skill_R12.6/`, `engine/bat_tu/`, `web/bo-tinh/bat_tu/`); thiết lập [CHUAN_GIONG_VAN_BAT_TU.md](chuyen_giao/CHUAN_GIONG_VAN_BAT_TU.md) và đại tu hoàn toàn bộ **Xem ngay** sang kiến trúc **Pattern-First + Signal Bag** (`40` tổ hợp động `to_hop.yaml`, tổng `374` mục, `to_hop.py` ↔ `to-hop.ts` 1:1, lọc Điều Hậu theo nhiệt/hàn thực tế, Lộ Can/Nguyệt Lệnh vi trọng, khóa cực tính & lọc độ tuổi `<22` / `22–59` / `>=60`). Đạt `cham.py` **12/12 tiêu chí trên 50/50 lá số** (`SWAP_OK=True`, trùng lặp chéo `14,09%`, chip sáng `>= 94,48%`), khớp Python ↔ TypeScript **50/50 từng byte** (`8,44 ms` TB, `mo_ta.json` SHA-256 `F74C52FE...`), `kiem_khop.mjs` `4/4`, Playwright Bát Tự `79/79`, `tsc`/`eslint`/`build 26/26`, `0` lộ PII và rà soát mù độc lập V3 đạt **4,57–4,77/5** (`0` lỗi nặng); cổng 3100 trống.

**Rà soát tổng thể hậu R16 & vá 9 lỗi phát sinh · 13/12/2026 15:51 +07:00 · ĐÃ LÊN `main`:** Đã kiểm định toàn bộ 9 tuyến, các lớp phủ/hộp thoại (`#menuS`, `#zoom`, `.cc-drawer`, `#tv-sao-pop`, `.tai-m`), mobile `390 px` và bản xem ngoại tuyến (`81/81` tiêu chí tự động, `34/34` ảnh Sáng/Tối, `kiem_la_so_tu_vi` `70/70`, bộ tính `4/4`, khớp luận `50/50` cả hai môn, tương phản `178/178` tĩnh + `64/64` động, `kiem_r16` `11/11`, `kiem_r14` `14/14` + bổ sung `4/4`, ngoại tuyến `4/4` Chromium & WebKit) và vá triệt để 9 lỗi phát hiện (`position: relative` cho `.bt-nh`/`.bt-tv`, nền đục + viền vàng `#tv-sao-pop`, kính mờ nổi cho `.tv-th-box`, giữ viền đỏ son thẻ `Tuổi Ngọ` Sáng, đồng bộ kính mờ cho form/pill/subtabs, thu gọn khe `/ho-so`, đệm kính `.alt-cal-legend` & `.bt-cb`, căn giữa `.tv-xem-chips`, ẩn `.vtc-demo-bar` khi mở menu/hộp thoại ngoại tuyến). HTML ngoại tuyến mới [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) `4.112.313` byte, SHA-256 `00349841...`; cổng 3100 trống.

**R16 · Liền mạch toàn trang (Trường Quyển Sương Ngọc & Tinh Hà Sơn Lam) · 13/12/2026 12:03 +07:00 · ĐÃ LÊN `main`:** Gỡ toàn bộ băng màu cắt khúc giữa các section trên tất cả các trang (kể cả Section 3 Nhật lịch Trang chủ); đưa bức tranh sơn thủy thành lớp nền cố định xuyên suốt (`#vtc-world` trong `layout.tsx`), nâng toàn bộ thẻ, thanh điều hướng, khung lá số Tử Vi và 4 trụ Bát Tự sang hệ kính mờ đa tầng + hộc lún (`web/src/styles/alt-chieu-sau.css`, chế độ Sáng *Trường Quyển Sương Ngọc* và chế độ Tối *Tinh Hà Sơn Lam* đồng chất đĩa Thiên Bàn), bổ sung vệt sáng ánh kim theo con trỏ và chiều sâu cuộn nhẹ (`HieuUngCuon.tsx`). Đạt toàn bộ bộ kiểm (`tsc`/`eslint`/`build 26/26`, tương phản `178/178` tĩnh + `64/64` động, `kiem_r16` `11/11`, `kiem_r14` `14/14`, `kiem_r13`, `cong_cu_muc3` `24/24`, `duong_noi` `70/70`, Tử Vi `46/46` & Bát Tự `79/79` cả Chromium & WebKit, trợ năng `0` lỗi, hậu trường `112/112`, in PDF `29/26/17` trang, `8/8` ảnh Sáng/Tối đạt chuẩn, bản ngoại tuyến [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) `4.112.972` byte SHA-256 `b0c7d616...` đạt `4/4` Chromium & WebKit); cổng 3100 trống.

**Đổi thứ tự sắp xếp trang Chọn ngày tốt · 12/12/2026 22:56 +07:00 · ĐÃ LÊN `main`:** Trang `/chon-ngay-tot` (`locNgayTot` trong `web/src/lib/lich/chon-ngay.ts`) nay đẩy toàn bộ ngày **Rất thuận** lên đầu danh sách, kế đến **Cân nhắc** rồi **Nên tránh** (trong mỗi nhóm xếp theo thứ tự ngày tăng dần trong tháng), áp dụng đồng bộ cho cả web thực lẫn bản xem ngoại tuyến [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`4.094.994` byte, SHA-256 `c8ffc0b1...`, kèm hỗ trợ lọc *"Chỉ hiện ngày Rất thuận"* ngoại tuyến). Đạt `kiem_lich` `5/5`, `tsc`/`eslint`/`build 26/26`, `kiem_cong_cu_muc3` `24/24`, `kiem_r14` `14/14`, `kiem_standalone_alt` `4/4` Chromium & WebKit; cổng 3100 trống.

**Chỉnh tương tác lá số Tử Vi · 12/12/2026 22:27 +07:00 · ĐÃ LÊN `main`:** Bấm hoặc chạm vào ô cung trên lá số 4×4 nay chỉ vẽ 4 đường Tam hợp / Xung chiếu, nổi Tam phương tứ chính và âm thầm cập nhật Hộp xem nhanh + tab chương tương ứng mà **không tự cuộn trang** (cả web thực mobile lẫn bản ngoại tuyến máy tính & điện thoại); các nút chuyển chủ động (*"Đọc bài luận cung này ↓"*, thanh tab chương, *"↑ Về lá số"*) vẫn cuộn mượt bình thường. Bản ngoại tuyến [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`4.094.553` byte, SHA-256 `343a2750...`) cũng được đồng bộ tô cung (`data-co`/`data-rel`), bấm ô giữa bỏ chọn và chọn cung đúng ngay cả khi chạm trúng tên sao trong ô. Đạt `tsc`/`eslint`/`build 26/26`, `kiem_tuong_tac_tu_vi` `46/46` và `kiem_standalone_alt` `4/4` trên cả Chromium lẫn WebKit; cổng 3100 trống.

**Hoàn tất Lam Ngọc (`R11–R15.1` + vá `390 px` / Chương 8) · 11/12/2026 07:53 +07:00 · ĐÃ GỘP VÀO `main`:** Trọn bộ giao diện Lam Ngọc (Thiên Bàn bốn vòng `R13A`, bảng màu Bạch Sứ & Ngân Thạch `R14.1`, đại tu tiếng Việt Bát Tự Xem ngay `R15` & 12 điểm vá lý pháp–hiển thị `R15.1`, cộng 6 điểm hoàn thiện cuối: hết lặp chip tháng Chương 8, 3 lỗi `390 px` & trục hàng 2 Đại vận `bat-tu.css`, hết cắt nhãn `Thân` và tách 2 lượt đo `ttTrong` chấm dứt `Tuần`/`Triệt` đè `Tiểu hạn` trên `390 px`) đã vượt qua đủ bộ kiểm (`cham.py` `50/50 × 10`, khớp từng byte Python ↔ TypeScript `50/50` cả hai môn, `4/4` bộ tính, `tsc`/`eslint`/`build 26/26`, `13/13` lượt Playwright gồm kiểm `.pf .th-badge`, `8/8` ảnh kiểm chứng cuối và bản xem ngoại tuyến [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) `4.092.346` byte SHA-256 `ad323fc0...` đạt `4/4` Chromium & WebKit `0` yêu cầu mạng). Biên bản đầy đủ tại [KE_HOACH_REDESIGN_LAM_NGOC.md](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md); cổng 3100 trống; đã commit trên `redesign-lam-ngoc` và gộp sạch vào `main`.

**R14.1 · 11/12/2026 · ĐẠT (Antigravity đã kiểm tra đủ 28 ảnh và 12 nhóm kiểm thử):** Đổi trọn bảng màu sang **Phương án A · Bạch Sứ & Ngân Thạch** (`#FFFFFF` / `#F5F7F9` / `#121B25` / `#192430`) giữ **Màu chữ Cách 1**, xóa sạch 100% tông ngà vàng & nâu bùn, vá trọn 8 lỗi của R14 (`Chỷ`→`Chỉ`, che ngày sinh trên tiêu đề Tử Vi khi bật `Ẩn ngày sinh`, chấm Hoàng đạo không đè ngày âm, bỏ lặp chú thích lịch tháng, tách 2 liên kết Lịch ngày `22 px`, giữ thẳng hàng nhãn mobile `/chon-ngay-tot` & `/xem-tuoi`, hết cắt chữ `Năm xem`, thống nhất 10 chương Bát Tự), không ảnh hưởng Thiên Bàn `R13A`. Bộ ảnh mới tại [r14_1/README.md](thiet_ke/anh_mau_lam_ngoc/r14_1/README.md), bản xem thử ngoại tuyến [alt_thien_ban_standalone.html](thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`4.098.271` byte, SHA-256 `87d4bc8f...`), biên bản tại [KE_HOACH_REDESIGN_LAM_NGOC.md](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Sẵn sàng chờ người dùng chốt để sang **`R15`** (viết lại văn xuôi tiếng Việt cho Bát Tự xem ngay).

**R14 · 10/12/2026 · CHỜ SỬA QUA R14.1:** Thi công đủ 14A–14E; 12/12 cổng, R14 10/10 và bổ sung 4/4; giữ nền R13. [28 ảnh R14](thiet_ke/anh_mau_lam_ngoc/r14/README.md), [biên bản và SHA-256 HTML ngoại tuyến](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Cổng 3100 đã dừng; chưa commit/gộp nhánh, chuyển sang gói vá `R14.1`.

**R13 · 10/12/2026 · ĐẠT (Antigravity đã duyệt mắt & tinh chỉnh cuối):** Đủ 13A–13I trên `redesign-lam-ngoc` kèm 12 điểm tinh chỉnh cuối của Antigravity (tia vàng hội tụ mọi góc, nút Tam Hợp/Xung Chiếu sứ trắng chế độ Tối, nút `34px` Mobile Tối, nhãn tâm **`Lịch hôm nay`**, đồng bộ `Thân` & 4 màu Tứ Hóa, 31/31 thẻ `/chon-ngay-tot` `Ngày 11..30` + pill gọn, lưới canh giờ `3×4` mobile). Đạt đủ 12/12 cổng kiểm (Tử Vi `46/46`, Bát Tự `79/79`, hậu trường `111/111`, tương phản `178/178` tĩnh + `64/64` động, in PDF `29/26/17` trang); [17 ảnh chốt R13](thiet_ke/anh_mau_lam_ngoc/r13_chot/) và [HTML ngoại tuyến mới](thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`4.090.599` byte, SHA-256 `7e8ea3b8...`); [biên bản R13 tại Mục 7](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Sẵn sàng bước sang **`R14`** (phối màu 60–30–10 + hình học 7 trang con + lỗi P0–P2) và **`R15`** (đại tu tiếng Việt Bát Tự xem ngay).

Nhánh `redesign-lam-ngoc` có hai chế độ Sáng và Tối, dùng chung hai bộ luận nền với nhánh chính. R11 hợp nhất hai nghiên cứu về chiều sâu bề mặt, đưa Thiên Bàn bốn vòng vào màn đầu, nối tranh sơn thủy qua các trang và sửa mục lục Đọc liền cho cả Tử Vi lẫn Bát Tự. Antigravity nghiệm thu độc lập theo [kế hoạch và biên bản Lam Ngọc](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md#7-sổ-nhật-ký-thực-thi-đa-ai-live-execution-log).

**R12 (08/12/2026): CHỜ RÀ SOÁT.** Codex đã thi công đủ 12A–12G theo chỉ định của người dùng: trục 1260 px, vành Thiên Bàn lam đặc khảm vàng, Song Quyển hội họa, hiệu ứng cuộn và cơ chế dự phòng, lá số Tử Vi 1060 px với sao đủ năm hành và Mệnh Điệp ba tầng, khay Bát Tự 1080 px, dọn chữ Hán trang trí. Đã chạy đủ 12 cổng, xuất lại HTML ngoại tuyến, lưu 18 ảnh chính, 18 ảnh WebKit và 240 ảnh đa khổ trong [r12/](thiet_ke/anh_mau_lam_ngoc/r12/). [Biên bản R12](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md) ghi số đo, các điểm không thống nhất trong đặc tả và nhật ký kiểm. Antigravity duyệt mắt, tinh chỉnh cuối; thay đổi đang ở thư mục làm việc, chưa gộp vào `main`.

[Bản xem thử HTML](thiet_ke/phuong_an/alt_thien_ban_standalone.html) mở qua `file:///` và nhúng hai tranh nền, phông cùng hai hồ sơ giả. Dùng bản chạy Next.js khi cần tính hồ sơ mới hoặc dùng AI.

### 3.1 Website (`web/`): đã có bài nền thật cho cả Tử Vi lẫn Bát Tự, chạy ở máy nhà

- **Đã có:** ứng dụng Next.js 16 với khung chung nhiều môn; trang chủ, trang nhập, "Lá số đã lập" (lưu tối đa 500, xóa, hoàn tác, xuất/nhập tệp); trang Tử Vi (khung lá số PA4 từ `@nhatnguyet/ziwei` + **bài luận nền 13 chương Nam phái WP7** chạy tại chỗ bằng TypeScript trong `< 20 ms`/lá số, kèm mục "Căn cứ sách" tải lười nguyên văn sách cổ); trang Bát Tự (bàn tứ trụ từ bộ tính Python **R12.5** kiểm SHA-256, đường nối hợp xung, ngũ hành, thước vận ba tầng, **bài luận nền 10 chương WP8** chạy tại chỗ trong `< 25 ms`/lá số + nút kích hoạt **Luận chuyên sâu bằng AI** chạy tách bước qua Gemini API và nút chuyển **Bài sâu / Bài nền**); **Hỏi AI thật** (`/api/hoi-ai`) cho cả hai môn dùng ngữ cảnh ẩn danh B4; ba theme Sáng, Ấm, Tối; in A4 / lưu PDF; ảnh PNG.
- **Hậu trường:** thông tin sinh nằm ở phần `#` của đường dẫn (không lên máy chủ); năm xem theo ngày hiện tại; múi giờ lịch sử Việt Nam 1947–1975 và sinh ở nước ngoài; đầu HTTP bảo vệ, `robots.txt` chặn; trang 404 và trang lỗi tiếng Việt; lớp mã vào trang (`MA_VAO_TRANG`); dòng phiên bản ở chân trang, bản in, ảnh.
- **Kiểm:** đủ bộ kiểm tự động Playwright (tương tác Tử Vi 45/45, Bát Tự 67/67 Chromium & WebKit, hậu trường 112/112, trợ năng 0 lỗi, tương phản 87/87 × 3 theme, in PDF) cộng kiểm khớp bộ tính Bát Tự (`4/4` giả, `7/7` cờ nhà), `tu-vi/kiem_khop_luan.mjs` (50/50 vector Tử Vi) và `bat-tu/kiem_khop_luan.mjs` (50/50 vector Bát Tự). GitHub Actions (`.github/workflows/kiem-web.yml`) tự chạy khi đẩy.
- **Cần làm tiếp trên `web/`:**
  1. *(Đã cập nhật 16/12/2026: đã xóa nhánh `alt-thien-ban` cũ, chốt chính thức giao diện mới Lam Ngọc trên `main` và `https://vanthiencac.vercel.app`)* Người dùng xem thử giao diện mới tại bản triển khai Vercel theo `docs/chuyen_giao/HUONG_DAN_VERCEL_D8.md` hoặc tệp HTML ngoại tuyến.
  2. Xem hợp, Thư viện và mở rộng Đợt B/C cho v1.1 (`D3` / `D6` / `D7`).

### 3.2 Tri thức và bộ luận nền Tử Vi (`tuvi-kb` và `luan/`): hoàn tất trọn luồng v1

- **Cơ sở tri thức (`D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite`):** 33 sách PDF (28 sách chữ + 5 sách scan đã OCR/Vision) và 2.172 bài Markdown từ kho web đã nạp toàn văn (`13.381` chunks). Đã trích **26.045 luật** (chủ yếu từ 14 sách trụ cột Nam phái Đợt A + cổ thư; `85/266` shards, `12` sách xong 100%).
- **Bộ luận nền `luan/tu_vi/` (`WP2–WP7`):** biên dịch điều kiện qua `nghien_cuu/tu_vi/tvdsl.py`; gom **7.539 ý luận** cho 12 cung; viết đủ **1.728 đoạn lõi** (`144` × 12 cung) + **1.495 câu bổ sung** sạch (`lint_chu.py` `0` lỗi chặn, `chay_cham_12_cung.py` đạt `50/50` trên 50 lá số giả ở cả 7 cổng); xuất gói web `luan/goi/tu_vi/v1/` (`4.128` luật căn cứ duy nhất, kiểm khớp Python ↔ TypeScript **50/50 từng byte**).
- **Để sang v1.1 (có chủ đích):** 9 sách Nam phái bổ trợ (Đợt B), các phái Trung Châu / Phi Tinh (Đợt C, theo `D7`), kho bài web (Pha 3B, theo `D6`), vận hạn Đại hạn / Lưu niên (1.534 luật hạn đã có trong DB), và lượt rà gọt diễn đạt câu chữ cuối.
- **Bộ lập lá số Tử Vi:** `@nhatnguyet/ziwei`, kiểm trên 3.014 lá số, lịch Việt 0 lệch (`docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`).

### 3.3 Bát Tự: skill `R12.6` và bài Xem ngay Pattern-First (`v1`)

- Bản gốc skill và tri thức ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE`. Kho này chỉ giữ bản chép: `goi_bat_tu/` (`goi_bat_tu/DANH_MUC.md`) và `engine/bat_tu/` (`NGUON.md` ghi phiên bản và SHA-256). **Không sửa hai thư mục này trực tiếp từ đây.**
- **Đã xong (14/12/2026):** Đóng gói và phát hành **`R12.6`** (`LUAN_BAT_TU_R12.6_2026-12-14.zip`, `86` tệp, SHA-256 đầu `094F08A5`) với bảng `120/120` Điều Hậu `TEXT_VERIFIED`, 7 lỗi tính toán lý pháp đã vá, 8 prompt + cổng kiểm nâng cấp (`chay_tach_buoc.py` `R12-api 1.1` sửa lỗi bỏ trống Điều Hậu trong `an_danh_phieu()`, giữ ẩn danh B4 `0` PII).
- **Xem ngay `v1` (Pattern-First + Signal Bag, 14/12/2026):** `374` mục (`120` lõi Nhật chủ × Nguyệt lệnh + `254` bổ sung gồm `40` tổ hợp động `to_hop.yaml`), bộ ghép Python ↔ TypeScript khớp `50/50` vector từng byte (`8,44 ms` TB, `mo_ta.json` SHA-256 đầu `F74C52FE`), đạt `12/12` tiêu chí tự động (`SWAP_OK=True`, `14,09%`) và rà soát mù độc lập `4,57–4,77/5` (`0` lỗi nặng). Chuẩn giọng văn khóa tại `docs/chuyen_giao/CHUAN_GIONG_VAN_BAT_TU.md`.
- Các quy tắc nội dung viết trong skill R12 **chỉ là giới hạn của skill**, không tự động áp cho Tử Vi hay bài nền website.

## 4. Ai cầm gì

| Vai trò | Phạm vi |
|---|---|
| **Người dùng (Vương Nguyễn)** | Quyết phong cách, phái, phạm vi, giọng luận, ai được xem, chi phí (`D5`), chọn thứ tự ưu tiên, đọc thử mẫu. |
| **Antigravity** | Phụ trách toàn bộ kỹ thuật, thiết kế, dữ liệu, viết mã, soát chữ, kiểm thử và tài liệu: `web/`, `luan/`, `docs/`, `nghien_cuu/`, `D:\AI AGENTS\Daily chat\tuvi-kb` và `BAT_TU_WORKSPACE`. |

Chi tiết quy tắc và bất biến xem ở `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md`.

## 5. Kiến trúc đã dựng

- **Web:** Next.js 16.4, React 19.3, App Router, `cacheComponents`; CSS giữ theo PA4 + mở rộng ở `web/src/styles/site.css`. Chữ giao diện gom ở `web/src/chu/vi.ts`.
- **Trang kết quả dựng ở trình duyệt:** `/ho-so/<mã>/<môn>#l=…&d=…&g=…&gio=…&nx=…`. Hồ sơ lưu trong localStorage, có xuất/nhập tệp. Chưa dùng cơ sở dữ liệu máy chủ.
- **Tử Vi nền (WP7):** `prebuild` kiểm SHA-256 chép `luan/goi/tu_vi/v1/` sang `web/public/goi-luan/tu_vi/v1/`. Trình duyệt tải `y_luan.json` + `loi.json`, chạy `luanTuViNen()` (`web/src/lib/luan/tu-vi/`), và tải lười `can_cu/<cung>.json` khi mở "Căn cứ sách".
- **Bát Tự:** `POST /api/bat-tu` chạy `web/api/bat_tu.py` → bản chép `web/bo-tinh/bat_tu` (tạo lúc dựng từ `engine/bat_tu/`). Bài luận qua `GET /api/bat-tu/bai`.
- **Triển khai dự kiến:** Vercel, hàm Python cho bộ tính, dự phòng Vercel Services; các bước ở `07` Phần 10. Chưa triển khai.

## 6. Bản đồ kho

Kho git riêng tư `huyen-hoc-web` (GitHub), thư mục `D:\AI AGENTS\Antigravity\Huyen hoc cao cap`:

| Đường dẫn | Là gì |
|---|---|
| `AGENTS.md`, `CLAUDE.md` | cổng vào cho tác tử (`CLAUDE.md` chỉ trỏ về đây) |
| `PLAN.md` | trí nhớ chung: việc đã làm, có bằng chứng |
| `docs/BAN_GIAO.md` | tệp này |
| `docs/chuyen_giao/` | bộ quy tắc `00`–`07` và các báo cáo `BAO_CAO_WP*.md` |
| `docs/thiet_ke/` | yêu cầu, báo cáo từng việc web (`VIEC2*`, `YEU_CAU_VIEC_BO_LUAN.md`), PA4 (`phuong_an/`), ảnh |
| `docs/de_xuat/` | đề xuất cho dự án "Bát Tự" |
| `luan/` | bộ luận nền: chuẩn chữ `chung/`, mã & thư viện 12 cung `tu_vi/`, gói xuất `goi/tu_vi/v1/`, khung `bat_tu/` |
| `web/` | ứng dụng Next.js (`src/lib/luan/tu-vi/` chạy bộ luận nền Tử Vi) |
| `engine/bat_tu/`, `goi_bat_tu/` | bản chép skill Bát Tự, chỉ đọc; `goi_bat_tu/3_ca_mau_R12.0/` là ba ca người thật |
| `nghien_cuu/tu_vi/` | mã kiểm bộ lập lá số Tử Vi, bộ biên dịch điều kiện `tvdsl.py` |
| `.github/workflows/kiem-web.yml` | kiểm tự động trên GitHub (gồm `kiem_khop_luan.mjs`) |

Ngoài kho: `D:\AI AGENTS\Daily chat\tuvi-kb` (CSDL tri thức Tử Vi), `D:\AI AGENTS\Daily chat\Claude.md` (nhật ký `tuvi-kb`), `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` (skill và tri thức Bát Tự gốc).

## 7. Riêng tư và bất biến (tóm tắt; đầy đủ ở `02` mục 6, 7)

- Kho để riêng tư. Ngày giờ sinh và bài luận của bạn bè là thông tin riêng.
- Ba ca người thật (`goi_bat_tu/3_ca_mau_R12.0/`) chỉ dùng ở máy nhà (`BAT_TU_CA_MAU=1`); tuyệt đối không đưa vào bản dựng, ảnh, bộ ca chuẩn, máy kiểm GitHub. Lưu ý: bộ tính R12.2 còn ngày giờ sinh ba ca trong ca tự kiểm và `web/scripts/bat-tu/kiem_khop.mjs` (sẽ gỡ ở WP12/A11).
- Không ghi khóa API hay `MA_VAO_TRANG` vào tệp; chỉ đặt bằng biến môi trường.
- Không sửa `engine/`, `goi_bat_tu/` trong kho này.
- Ảnh và ca kiểm dùng lá số giả (Bát Tự: `12/08/1994 07:20` nữ; Tử Vi: `19/09/1990 20:00` nam).

## 8. Quyết định đang chờ người dùng

Bảng đầy đủ kèm đề xuất ở `00`:
1. Giọng luận (`D1`), phạm vi v1 (`D3`), riêng tư khi lên mạng (`D4`): đang theo đề xuất.
2. **`D5` đã chốt (06/12/2026):** Dùng **Gemini API miễn phí (`$0`)**, giữ ẩn danh kỹ thuật B4 (`BAO_CAO_WP9.md`).
3. Triển khai Vercel (`D8`): *(đã cập nhật 16/12/2026: đã xóa nhánh `alt-thien-ban` cũ, chốt chính thức giao diện mới Lam Ngọc trên `main` và `https://vanthiencac.vercel.app`)* đã dựng xong cầu nối Python + Step-Tick Serverless `$0`; người dùng đặt `MA_VAO_TRANG` và `GEMINI_API_KEYS` theo `docs/chuyen_giao/HUONG_DAN_VERCEL_D8.md`.
4. Múi giờ và giờ Tý (`D12`, `D12b`): đang theo đề xuất.
5. Ngày sinh ba ca trong bộ tính: làm ở `WP12` (A11) trước khi triển khai cho người ngoài.
6. Kiểm tay trên điện thoại thật (Zalo, Messenger, Safari): `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`.

## 9. Việc kế tiếp (theo thứ tự ưu tiên từ 04/12/2026)

| Thứ tự | Việc | Tài liệu đọc |
|---|---|---|
| **1** *(Xong 04/12)* | **Nâng cấp giao diện 4 phần + dọn chữ `web/` (Hướng 2):** thanh tab 2 hàng không viền xám, cân lại lá số Tử Vi ~38/62, tinh gọn Bát Tự & `/lap-la-so` & Trang chủ, `/phuong-phap` đủ chữ, rà `web/src/chu/vi.ts` → [VIEC1_GIAO_DIEN_BAO_CAO.md](thiet_ke/VIEC1_GIAO_DIEN_BAO_CAO.md) | `03`, `05`, `07` |
| **2** *(Xong 06/12)* | **Hoàn tất Bát Tự nền v1 (`WP12` → `R12.4` → `WP8` & `WP11`):** nối bài nền 10 chương lên `web/` và bỏ hẳn `ChuaCo` (`docs/chuyen_giao/BAO_CAO_WP8.md`) | `docs/chuyen_giao/BAO_CAO_WP8.md`, `04` mục 5–9, `06` WP8 |
| **3** *(Xong 06/12)* | **Hoàn thiện đường AI (`WP12 Nhóm B` + `WP9`) & sẵn sàng Vercel (`D8`):** Đã chốt `D5`, phát hành `R12.5` (`d1f91353`), nối bài sâu AI + `Hỏi AI` thật + Step-Tick Serverless `$0` lên cả `main` và `alt-thien-ban`, xuất HTML độc lập thử nghiệm giao diện và đẩy cả hai nhánh lên GitHub. | `BAO_CAO_WP9.md`, `HUONG_DAN_VERCEL_D8.md`, `07` Phần 10 |

### 9.1 Chi tiết Việc 1: Nâng cấp Giao diện 4 phần & Dọn chữ trên `web/` (người dùng đã duyệt Hướng 2)

Người dùng đã xem đối chiếu với `ouranic.cn` và chọn **Hướng 2** cho phần nâng cấp giao diện này:

- **Phần 1 — Thanh tab chương (Hướng 2 đã chốt):**
  - Bỏ khung hộp xám kiểu segmented-control bao quanh thanh tab nhiều dòng; chuyển sang thanh tab tối giản 2 hàng cân đối:
    - **Tử Vi (`6 + 7`):** Hàng 1 `Tổng quan · Mệnh (Tính cách) · Sự nghiệp · Tài lộc · Tình duyên · Phúc đức`; Hàng 2 `Đi xa · Nhà đất · Sức khỏe · Con cái · Cha mẹ · Anh chị em · Bạn bè, cộng sự` (hoặc giữ khóa tab hiện hành nhưng xếp cân `6+7`), kèm dòng phụ đề tiếng Việt tự nhiên ngay dưới tiêu đề mỗi chương.
    - **Bát Tự (`6 + 5`):** Chia 2 hàng cân đối cho 11 chương.
- **Phần 2 — Khung lá số & thanh đầu Tử Vi (`TrangTuVi.tsx`, `LaSo.tsx`, `ThanhKetQua.tsx`):**
  - Thanh đầu gọn 1 hàng (~54 px ở khổ `1440 px`): chữ `Giao diện` không bị rớt dòng, bỏ mũi tên cuộn thừa, ẩn 2 nút vô hiệu hóa `Lưu nhật / Lưu thời`.
  - Cân lại tỷ lệ 2 cột lá số / bài luận (~38/62 học nguyên tắc bố cục của `ouranic.cn`, không chép mã hay tài sản) để đủ 12 cung nằm gọn trong khung `1440×900` không bị cắt đáy.
  - Phân cấp thị giác sao trong ô cung: chính tinh nổi bật rõ, cát tinh / sát tinh tách nhóm dễ quét, tạp diệu nhỏ và nhạt hơn; đưa các trường đã tính sẵn (`napAm`, `thuanLy`, `menhCuc`) lên Thiên Bàn; chỉ giữ 1 cụm chọn Đại hạn/Lưu niên ở trên (bỏ lặp ở dưới); làm dịu độ mờ Tam phương tứ chính và chấm neo.
- **Phần 3 — Trang Bát Tự, Form `/lap-la-so` & Trang chủ (`BanTuTru.tsx`, `KhoiNguHanh.tsx`, `ThuocVan.tsx`, `LapLaSo.tsx`, `TrangChu.tsx`):**
  - **Bát Tự:** căn đều chiều cao 4 trụ trên điện thoại, chú giải đường nối gọn 1 dòng, gắn nhãn hành + `%` ngay trên thanh Ngũ hành, bỏ lặp chip `Cách/Dụng/Hỉ/Kỵ`, xếp lưới Đại vận gọn.
  - **Form `/lap-la-so`:** đổi thứ tự ngày sinh sang `Ngày → Tháng → Năm`; thu gọn trường phụ (`Nơi sinh`, `Sinh ở nước ngoài`); bỏ thanh `.fc-bar`, bỏ nhãn `"Xem trước"` và `"01 /"` để nút `"Lập lá số và xem luận giải"` nằm gọn ngay trên màn đầu ở `1440×900`.
  - **Trang chủ:** bỏ kiểu ẩn mô tả bắt rê chuột mới thấy; hạ cấp thị giác 2 thẻ `"Sắp có"` (*Xem hợp*, *Thư viện*); thống nhất 1 hồ sơ mẫu giả dùng chung cho cả Tử Vi và Bát Tự nếu phù hợp bộ kiểm.
- **Phần 4 — Dọn tiếng Việt giao diện (`web/src/chu/vi.ts` và các component Bát Tự):**
  - Thay các cụm còn cứng từ đợt dựng cũ: `"Xem trước"`, `"Tầng thời gian"`, `"Ảnh khay lá số (PNG)"`, `"Lực ngũ hành theo máy đo"`, `"tính tự động"`, `"Mạch xuyên suốt"`, `"Dòng khí"`, `"Điểm nghẽn"`, `"Nút thắt thiên can"`, `"Trục địa chi"`, hậu tố `"(Esc)"`; chuyển chuỗi phiên bản kỹ thuật dài ở chân trang vào `/phuong-phap`; ẩn mã nội bộ kiểu `LK-3`.
- **Lưu ý kiểm thử khi sửa `web/`:** `web/src/styles/pa4/*.css` do `chep_css_pa4.mjs` sinh — viết ghi đè có tổ chức ở `site.css` (hoặc sửa nguồn PA4 nếu đổi khung lá số có chủ đích để `so_tu_vi.mjs` khớp), cập nhật các câu assert tìm theo chữ/bố cục cũ trong `web/scripts/kiem/kiem_*.mjs` cùng `03` & `07`, rồi chạy đủ `tsc`, `eslint`, `build` và toàn bộ Playwright ở cổng `3100`.

### 9.2 Ghi chú gọt diễn đạt kho lời Tử Vi *(Đã hoàn tất 04/12/2026 trên `main`, nhánh `muc9-2-got-loi-tu-vi`)*

Đã hoàn tất 4 mẫu câu người dùng chỉ định (`vi_du_nguoi_dung.yaml`) và rà toàn diện 24 tệp YAML (`got_loi_muc9_2.py`, dọn `101` cụm ghép máy/lặp, bỏ `131` tiền tố giới tính thừa, sửa `12` mục `soat_50`, mềm hóa `14` đoạn sinh đẻ cổ, loại `1` mục nhạy cảm, khóa `13` cụm vào `tu_dien_thay.yaml`), thay liên từ `doi_lap` trong `cau_noi.yaml`, đồng bộ lọc mâu thuẫn 3 trục + chống lặp liên từ trong `chon.{py,ts}` và `viet.{py,ts}`, xuất lại `luan/goi/tu_vi/v1/` (SHA-256 `mo_ta.json`: `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D`) khớp `50/50` vector từng byte (`kiem_khop_luan.mjs`). Chi tiết kiểm định trước đây nêu ra khi bắt đầu:
1. `luan/tu_vi/loi/doan_loi/menh.yaml` (dòng ~306, 1266): đổi `"rất dám xông pha"` → `"mạnh dạn xông pha"` (xác nhận mở khóa sửa `menh.yaml` của WP5b trước khi sửa).
2. Cụm `"thu vén"` (`menh`, `dien_trach`, `tai_bach`, `phu_the`): do sách gốc dùng từ `"thu vén"` nên người dùng đồng ý giữ nguyên hoặc mở ngoặc giải nghĩa nhẹ nếu ngữ cảnh hiện đại dễ lạ tai.
3. `luan/tu_vi/loi/cau_bo_sung/menh.yaml` (dòng ~562): `"bản lĩnh tự tôn khá cao"` — tách rõ hoặc viết thẳng `"lòng tự tôn khá cao"` (`"bản lĩnh"` và `"tự tôn"` không phải một cụm đi liền).
4. `luan/tu_vi/loi/cau_bo_sung/tai_bach.yaml` (dòng ~593): đổi `"Nhờ tính cách chi tiêu rất dè sẻn"` → `"Nhờ thói quen chi tiêu..."` (dè sẻn là thói quen, không phải tính cách), đồng thời rà các cặp câu `tot`–`xau` nối bằng `"Đổi lại,"` bị chọi nhau trực diện trên cùng khía cạnh *"tích lũy"*.
5. Sau khi sửa YAML nhớ chạy lại `python luan/tu_vi/ghep/xuat_goi.py` và `node scripts/tu-vi/kiem_khop_luan.mjs` để đồng bộ gói `luan/goi/tu_vi/v1/`.

### 9.3 Lưu ý kỹ thuật thực chiến & Trạng thái Git cho phiên mới

- **Windows PowerShell 5.1:** luôn dùng `npm.cmd`, `npx.cmd`; không dùng `&&` (dùng `; if ($LASTEXITCODE -eq 0)`); mở rộng wildcard bằng `(Get-Item ...).FullName` khi gọi Python; đọc JSON người dùng lưu bằng `utf-8-sig`.
- **Chạy lại máy chủ kiểm cổng `3100`:** dừng hẳn tiến trình `node.exe` đang giữ cổng `3100` (`Get-NetTCPConnection -LocalPort 3100`) trước khi `npm.cmd run build` và `npx.cmd next start -p 3100`.
- **In PDF Tử Vi (`web/src/components/tuvi/phan-tich.tsx`):** giữ `<details className="fold">Tam phương tứ chính</details>` ở vị trí đầu tiên và không tự gọi `napCanCu` trong `onToggle` khi `moHet === true` (giữ bản in PDF gọn ~28 trang, dưới ngưỡng 40 trang của `kiem_in.mjs`).
- **Trạng thái Git *(đã thay 07/12/2026)*:** Bản PA4 / Ouranic 2 cột cũ đã được đóng băng nguyên vẹn sang nhánh lưu trữ **`origin-archived`** (`9f33e9b`). Nhánh **`alt-thien-ban`** (Mức 3 đầy đủ 6 mảng công cụ + cấu trúc phân tầng dọc) chính thức trở thành nhánh **`main`** duy nhất (triển khai trực tiếp trên `https://vanthiencac.vercel.app`), gỡ bỏ worktree phụ `VanThienCac-alt` để gom về một thư mục làm việc duy nhất. `Van thien cac demo2.html` đã chặn trong `.gitignore` (chỉ tham khảo cục bộ, không commit).

### 9.4 Nhánh giao diện thay thế `alt-thien-ban` → Chính thức lên `main` *(đã thay 07/12/2026)*

> **Đã thay 07/12/2026:** Người dùng chốt đóng băng `main` cũ thành **`origin-archived`** (`9f33e9b`) và đưa **`alt-thien-ban`** lên làm **`main`** chính thức của **Vấn Thiên Các**, chuẩn bị cho đợt Re-design thoát khỏi bóng dáng của `tuvivansu` (chờ người dùng chốt phong cách thẩm mỹ mới).

*(Ghi chú lịch sử 04/12/2026:)* Song song với `main`, người dùng chọn lập nhánh riêng **`alt-thien-ban`** trên cùng kho `huyen-hoc-web` (dùng chung `luan/goi/tu_vi/v1/` và `engine/bat_tu/`, không tách repo rời để tránh lệch dữ liệu; khi cần mở song song 2 cổng so sánh mới dùng `git worktree` tạm thời).

- **Đặc tả đầy đủ:** [docs/thiet_ke/YEU_CAU_ALT_THIEN_BAN.md](thiet_ke/YEU_CAU_ALT_THIEN_BAN.md).
- **Nguyên tắc:** viết mới 100% mã Next.js/React/CSS/SVG, không chép mã/ảnh/câu chữ từ `tuvivansu.com` hay `Van thien cac demo2.html`; phông tự chứa (`@fontsource/tinos`, `VTC Han` mở rộng từ `phong_han.mjs`), không gọi Google Fonts lúc chạy.
- **Phạm vi Mức 3:** giữ lõi `Tử Vi`, `Bát Tự`, `Hồ sơ` (`/ho-so`), `Phương pháp`, cộng thêm **3 tiện ích mới** dùng `@nhatnguyet/am-lich` sẵn có: `/lich-van-nien` (lịch ngày + tháng + đổi âm–dương), `/chon-ngay-tot` (1 bộ lọc chung theo việc), `/xem-tuoi` (mệnh nạp âm, sao hạn, Kim lâu/Hoang ốc/Tam tai, xông đất — có chú thích phép dân gian). Trang chủ dùng vòng **Thiên Bàn 12 cung Tử Vi**, loại bỏ toàn bộ 20 mục SEO/phương Tây/giải trí.

## 10. Mốc đã qua

| Ngày | Mốc |
|---|---|
| 24–25/11 | Bàn giao ban đầu từ dự án "Bát Tự"; chép gói skill R12.2 và tri thức sang. |
| 26/11 | Tạo kho, khảo sát giao diện (`docs/KHAO_SAT_GIAO_DIEN.md`), các bản thiết kế A–E; chốt bộ lập lá số Nhật Nguyệt. |
| 26–27/11 | Bản thiết kế PA4 ba vòng (`docs/thiet_ke/YEU_CAU_PA4.md`), người dùng duyệt hướng. |
| 27/11 | Bộ chuyển giao `00`–`06`; Việc 2 (Next.js, Tử Vi & Bát Tự); bàn giao mã `07`. |
| 28/11 | Việc 2b (hậu trường, tên "Vấn Thiên Các", mã vào trang, chép bộ tính có kiểm SHA-256, GitHub Actions, in PDF). Chuyển `web/` sang Antigravity. |
| 29/11–03/12 | Antigravity hoàn tất trọn **WP11, WP10, WP2, WP0, WP1, WP4, WP5/WP5b, WP3, WP6** (12 cung Nam phái + Tổng quan: `1.728` lõi + `1.495` bổ sung) và **WP7** (gói `v1` + bộ luận TS khớp `50/50` vector, nối vào `web/`). Đã push mốc lên `origin/main` (`c12c1c7`). |
| 04/12 | Tinh gọn bộ bàn giao về chế độ một tác tử duy nhất (Antigravity), cập nhật `AGENTS.md`, `CLAUDE.md`, `BAN_GIAO.md`, `00`, `02`, `PLAN.md`. |
| 04/12 | Chốt phương án giao diện thay thế `alt-thien-ban` (Mức 3, viết mã gốc 100%, đặc tả `YEU_CAU_ALT_THIEN_BAN.md`), chặn `Van thien cac demo2.html` trong `.gitignore`, đẩy `main` và mở nhánh `origin/alt-thien-ban`. |
| 07/12 | Đóng băng bản PA4 / Ouranic cũ sang nhánh lưu trữ **`origin-archived`** (`9f33e9b`); đưa **`alt-thien-ban`** lên làm nhánh **`main`** chính thức của Vấn Thiên Các trên Vercel (`https://vanthiencac.vercel.app`) và gỡ worktree phụ, sẵn sàng cho đợt Re-design mới. |
| 11–13/12 | Hoàn tất đợt thiết kế Lam Ngọc (`R11–R16` liền mạch sơn thủy + hậu kiểm 9 lỗi phát sinh) và gộp sạch lên `main`. |
| 14/12 | Hoàn tất đại tu lý pháp & giọng văn **Bát Tự** (Pha 1–3): phát hành **`R12.6`** (`094F08A5`), dựng bộ Xem ngay Pattern-First + Signal Bag (`374` mục, `12/12` tiêu chí, `50/50` từng byte, rà soát mù `4,57–4,77/5`). |
| 16/12 | Chốt xóa bỏ hoàn toàn nhánh thiên bàn cũ `alt-thien-ban` (`2e67894`, đã nằm trong lịch sử tổ tiên `main`) trên GitHub và nhánh xem trước Vercel; thống nhất làm việc duy nhất trên giao diện mới Lam Ngọc R16 tại nhánh `main` (`https://vanthiencac.vercel.app`) và đồng bộ kiểm thử CI R12.6. |
