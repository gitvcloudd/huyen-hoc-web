# PLAN: website Tử Vi và Bát tự

Trí nhớ chung của dự án. Ai làm xong việc gì thì cập nhật tệp này. Bối cảnh đầy đủ ở `docs/BAN_GIAO.md`.

## Quy ước phối hợp (cập nhật 04/12/2026)

- **Từ 04/12/2026:** Dự án vận hành trực tiếp giữa **Người dùng (Vương Nguyễn)** và **Antigravity** (không còn Claude chat / Claude Code tham gia). Antigravity cầm toàn bộ `web/`, `luan/`, `docs/`, `nghien_cuu/`, `D:\AI AGENTS\Daily chat\tuvi-kb`, và dự án "Bát Tự" ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE`.
- Ở kho này chỉ giữ bản chép chỉ đọc của skill Bát Tự (`goi_bat_tu/`, `engine/bat_tu/`).
- Ngày giờ sinh và bài luận của người thật chỉ nằm trong kho riêng tư `huyen-hoc-web`.

## Trạng thái (06/12/2026)

- **Đã xong trọn WP0–WP13 (`WP8`, `WP9`, `WP12 Nhóm B` `R12.5`), Việc 1 và Mục 9.2:** Website "Vấn Thiên Các" chạy bộ luận nền Tử Vi 13 chương + Bát Tự 10 chương tại chỗ trên trình duyệt, đồng thời nối xong đường AI chuyên sâu Bát Tự tách bước (`R12.5`, SHA-256 đầu `d1f91353`) và **Hỏi AI** thật cho cả hai môn dùng Gemini API miễn phí (`D5`, `$0`) kèm ẩn danh 2 tầng B4.
- **Bàn giao tổng thể mới nhất:** [docs/BAN_GIAO.md](docs/BAN_GIAO.md), [docs/chuyen_giao/BAO_CAO_WP8.md](docs/chuyen_giao/BAO_CAO_WP8.md) và [docs/chuyen_giao/BAO_CAO_WP9.md](docs/chuyen_giao/BAO_CAO_WP9.md). Quy tắc & bất biến: [docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md](docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md).
- **Việc kế tiếp:** Người dùng trải nghiệm thử `alt_thien_ban_standalone.html` (hoặc bật dự án Vercel theo `docs/chuyen_giao/HUONG_DAN_VERCEL_D8.md`) để chốt giao diện chính trước khi sang v1.1.

## Đã làm

**26/11/2026, khởi tạo kho (Claude Code):**
- Chuyển bản bàn giao thành `docs/BAN_GIAO.md`; `CLAUDE.md` trỏ đúng đường dẫn mới và có sơ đồ thư mục.
- Giải nén gói skill Claude R12.2 vào `engine/bat_tu/` (75 tệp), `NGUON.md` ghi phiên bản và SHA-256. `goi_bat_tu/` giữ nguyên (riêng `DANH_MUC.md` trong đó vẫn nhắc tên cũ `BAN_GIAO_WEBSITE_TU_VI_BAT_TU.md`; nay là `docs/BAN_GIAO.md`).
- Dựng `web/`: Next.js 16 (App Router, TypeScript, Turbopack) + Tailwind 4, phông Be Vietnam Pro. Trang thử ở `/`: nhập ngày, giờ, giới tính → lá số Tử Vi vẽ bằng `@nhatnguyet/ziwei` 0.4.0 (`castZiWei` + `toSvg`, tiếng Việt), chạy hoàn toàn trên trình duyệt (`web/src/app/LaSoTuVi.tsx`).
- `.gitignore`, kho git, kho GitHub riêng tư `huyen-hoc-web`.

**26/11/2026, khảo sát giao diện và ba bản thiết kế (Claude Code):**
- `docs/KHAO_SAT_GIAO_DIEN.md`: khảo sát iztro.com, ziwei.pub, ouranic.cn, StarAsk, tuvi-mcp, nhatnguyet.org, astro-lens. Với mỗi nơi ghi: cách vẽ lá số, cách bấm cung, bố cục, giao diện điện thoại. Cuối tài liệu có danh sách nên học và nên tránh. Ảnh chụp ở `docs/khao_sat/`, chụp lại bằng `docs/khao_sat/chup.mjs`.
  - ouranic bắt đăng nhập nên không xem được trang kết quả.
- Ba bản thiết kế chạy được: `/thiet-ke/a` (cổ điển Việt), `/thiet-ke/b` (hiện đại tối giản), `/thiet-ke/c` (lai, bài luận kiểu tạp chí). Mỗi bản có trang `/bai-luan`. Trang `/thiet-ke` là mục lục ba bản. (B và C đã bỏ ngày 26/11, xem bên dưới.)
- Phần dùng chung ở `web/src/lib/tuvi.ts` và `web/src/components/tuvi/`:
  - chuẩn hóa dữ liệu `@nhatnguyet/ziwei` và tự vẽ lá số 12 cung (không dùng `toSvg`);
  - tầng sao: chính tinh kèm miếu hãm, Tứ Hóa màu, cát tinh và sát tinh, tạp diệu, ba vòng gập được;
  - Tuần, Triệt đặt trên đường giáp ranh, có đại hạn và cung Thân;
  - bấm cung thì nổi tam phương tứ chính và hai cung giáp;
  - form nhập ngày dương hoặc âm (có tháng nhuận), giờ 24 tiếng hoặc chọn theo chi;
  - trên điện thoại lá số chuyển sang danh sách cung, có nút xem lưới rút gọn;
  - lá số mã hóa trên URL (`?l=duong&d=1990-9-19&gio=20:00&g=nam`).
- Nội dung luận, "các luật khớp", điểm biểu đồ sáu mặt đều là chữ mẫu ở `web/src/lib/mau.ts`, nguồn sách là giả định. Ô chat chưa nối AI.
- Thêm thư viện `@nhatnguyet/am-lich` (đổi âm sang dương, vốn đã có sẵn vì `ziwei` phụ thuộc vào nó). Phông Noto Serif chỉ nạp trong `/thiet-ke`.
- Ảnh ba bản (máy tính 1440 px, điện thoại 390 px, có cả lúc chọn cung và trang bài luận) ở `docs/thiet_ke/`, chụp lại bằng `docs/thiet_ke/chup.mjs`.
  - Playwright mượn từ `D:\AI AGENTS\Daily chat\astro-lens\node_modules`, không thêm vào `web/`.

**26/11/2026, bản D: nguyên mẫu astro-lens (Claude Code):**
- `/thiet-ke/d` chép nguyên giao diện Thiên Văn Đài của astro-lens (repo riêng của người dùng, `D:\AI AGENTS\Daily chat\astro-lens`):
  - đầu trang, năm tab (Tổng quan, 12 Cung, Đại Vận, Luận giải, Vận hạn);
  - lá số có vòng đại vận ở giữa, rê chuột vẽ tam hợp và xung chiếu;
  - ngăn kéo chi tiết cung, bài luận trên "giấy", chat nổi ✦.
- Mã chép nằm ở `web/src/app/thiet-ke/d/al/`.
  - CSS ở `d/astro.css`, mọi quy tắc toàn cục đã giới hạn vào `.tk-d`.
  - Phần đa ngôn ngữ rút còn tiếng Việt (`al/i18n.tsx`).
- Dữ liệu: `al/adapter.ts` chuyển lá số Nhật Nguyệt sang kiểu `ChartData` của astro-lens, thay iztro.
  - Vận năm và tháng lấy từ `yearlyLuck`.
  - Mệnh chủ, thân chủ, bốn trụ (tháng theo âm lịch) và cung hoàng đạo tính thêm.
- Thêm so với bản gốc: nhãn Tuần, Triệt trên ô cung và trong "Điểm nổi bật"; mục "các luật khớp" (mẫu) trong ngăn kéo chi tiết.
- Bớt so với bản gốc:
  - không gọi Gemini: bài luận và chat là chữ mẫu, nhãn ghi "Bài mẫu" và "chưa nối AI";
  - xuất ảnh, PDF chỉ gọi lệnh in của trình duyệt, không thêm `html2canvas-pro`, `jspdf`;
  - không có trang chủ và luồng định giờ sinh của astro-lens; nút "Lập lá số mới" mở form dùng chung.
- Trên điện thoại giữ nguyên cách của astro-lens: lá số cuộn ngang.
- Dễ đọc hơn trên màn lớn (theo góp ý người dùng):
  - `d.css` phóng cả trang bằng CSS `zoom`: 1,15 từ 1600 px, 1,3 từ 1900 px, 1,5 từ 2300 px, 1,8 từ 2900 px;
  - nâng chữ nhỏ nhất từ 8,5–10 px lên 11 px trở lên, chữ xám phụ sáng hơn một bậc;
  - `al/rel-overlay.ts` chia lại hệ số phóng khi vẽ đường tam hợp, xung chiếu; đã kiểm ở 1440, 1920, 2560 px, lệch không quá 1 px.

**26/11/2026, bản E kiểu Ouranic; bỏ bản B và C (Claude Code):**
- Làm theo `docs/YEU_CAU_BAN_E_KIEU_OURANIC.md` (Claude ứng dụng chat viết), kèm ảnh `docs/khao_sat/ouranic_*.jpg` và `Báo cáo giao diện lá số Tử Vi.docx`.
- Đã xóa `/thiet-ke/b`, `/thiet-ke/c`, ảnh `docs/thiet_ke/b_*`, `c_*`, cùng mã chỉ hai bản đó dùng (`AspectRadar`, `aspectScores`). Còn A, D, E; mục lục `/thiet-ke` đã cập nhật.
- `/thiet-ke/e` (mã ở `web/src/app/thiet-ke/e/`):
  - **Không có ngày sinh trên URL thì hiện trang nhập kiểu Ouranic** (`NhapLieu.tsx`): chọn năm, tháng, ngày; Dương/Âm lịch, tháng nhuận; giờ và phút kèm con dấu tròn tên giờ theo chi; "Không biết giờ sinh" (lập theo giờ Tý, ghi `kb=1`); tên tùy chọn (`ten=`). "Lá số gần đây" lưu `localStorage` (khóa `tuvi-e-gan-day`).
  - **Thanh trên:** Quay lại, tên lá số kèm menu chuyển lá số, nút tầng Bản mệnh · Đại hạn · Tiểu hạn · Lưu niên; Lưu nguyệt, Lưu nhật để mờ.
  - **Lá số** (`BangSo.tsx`): thẻ tách rời như tuvihuyenkhong.
    - Chính tinh to kèm miếu hãm, sao Hãm xám; cát tinh trái, sát tinh phải.
    - Chân thẻ: năm tiểu hạn ("N. Mão"), Tràng Sinh, tháng lưu nguyệt, vòng Bác Sĩ và Thái Tuế.
    - Tuần, Triệt là nhãn trên biên hai cung.
    - Ba chế độ xem: Đủ sao (có sao lưu "L." khi chọn lưu niên); Chính tinh & Tứ Hóa (ô đặc là Hóa gốc, ô viền có chữ ĐH/TH/LN là Hóa của tầng đang chọn, không vẽ mũi tên phi hóa); Vận hạn (tô cung đại hạn, tiểu hạn, lưu niên, chân cung ghi tên cung theo hạn).
    - Bấm cung: cung khác mờ, nét đứt tới tam phương tứ chính, tô hai cung giáp, khung phải chuyển sang tab của cung.
  - **Dưới lá số:** hàng thẻ đại hạn và hàng thẻ lưu niên (mười năm của đại hạn đang chọn), bấm là đổi tầng; công tắc Chính tinh 14 · Phụ tinh, sát tinh · Tạp diệu.
  - **Khung phải** (`KhungPhai.tsx`): "Phân tích lá số" / "Hỏi AI"; 13 tab theo thứ tự yêu cầu.
    - Phần trên: chip chính tinh thủ Mệnh, chip cách cục (từ `findPatterns` của Nhật Nguyệt), câu tiêu đề lớn, tóm tắt, lục giác 6 mặt có sao chủ từng đỉnh và chú thích "không phải điểm số", ba thẻ.
    - Tầng luận: Tổng quan → Lời khuyên → Một câu định giọng → Luận điểm chính (trích 〔sách〕) → Suy luận chính + 〔Từ ngữ〕.
    - Mục gập: Căn cứ (luật khớp: câu, nguồn, nhãn độ chắc), Cung Thân, Diễn giải lá số, Tam phương tứ chính, Đường đi của Tứ Hóa, Xuất xứ kinh điển (điều kiện và nguyên văn từ Nhật Nguyệt), Lưu ý rủi ro.
    - Thuật ngữ có giải nghĩa khi rê chuột hoặc chạm (`Term.tsx`, từ điển trong `noi-dung.ts`); trên điện thoại hiện thành thẻ ở đáy màn hình.
  - **Điện thoại** (`BanDo.tsx`): bản đồ 4×4 thu nhỏ (tên cung, chính tinh viết tắt, dấu Tuần, Triệt); chạm ô thì tô tam phương tứ chính và hiện thẻ chi tiết cung bên dưới; khung phân tích xếp dưới.
  - **Dữ liệu vận hạn** (`van.ts`) lấy thẳng từ `chart.horoscope({ date })` và `yearlyLuck` của Nhật Nguyệt: đại hạn, tiểu hạn, lưu niên, Tứ Hóa từng tầng, tên cung theo hạn, sao lưu. Lưu ý: `horoscope` nhận `{ date }`; nếu truyền chuỗi, thư viện lặng lẽ dùng ngày hôm nay.
  - Mặc định là lá số 26/10/1998 13:00 nam đã đối chiếu với Ouranic: tứ trụ, Cục, Mệnh, Thân, Tứ Hóa năm Mậu, đại hạn 22–31 đều khớp.
- `lib/tuvi.ts`: `Chart` giữ thêm `raw` (đối tượng Nhật Nguyệt), thêm `fourPillars`, `menhChu`, `thanChu` dùng chung.
- Ảnh: `docs/thiet_ke/e_*.png` (máy tính 1440 px, điện thoại 390 px; trang nhập, lúc mới mở, chọn cung, ba chế độ xem, chọn đại hạn).

**26/11/2026, bản E2 "mực son"; bỏ bản A (Claude Code):**
- Theo yêu cầu người dùng: hình ảnh mực son trên nền trắng, tương tác của bản D, cấu trúc trang tử vi Việt dày và cuộn dọc.
- **Bỏ bản A**: xóa `/thiet-ke/a`, ảnh `docs/thiet_ke/a_*`, cùng các thành phần chỉ A dùng (`components/tuvi/ChartGrid`, `PalaceList`, `PalaceDetail`, `Extras`). Còn D, E, E2 để so.
- **D2 không làm riêng**: phần tương tác của D (vòng đại hạn, đường tam hợp và xung chiếu) đã gộp vào E2.
- `/thiet-ke/e2` (mã ở `web/src/app/thiet-ke/e2/`; dùng lại `../e/van.ts`, `../e/noi-dung.ts`, `../e/NhapLieu.tsx`, `../e/Term.tsx` và `../d/al/rel-overlay.ts`):
  - **Màu và chữ:**
    - nền `#F6F6F4`, khối trắng; mực `#1E1E1E`; son `#A8322A` (đậm `#8E2A20`) cho tên cung, nhãn Mệnh và Thân, Tứ Hóa gốc dạng ô đặc, vạch đầu mục;
    - sao theo loại: chính tinh `#C2372B`, cát tinh `#2B59C3`, sát tinh `#6B3FA0`, tạp diệu `#2E2E2E`, vòng sao `#1F7A7A`;
    - can chi, số liệu dùng IBM Plex Mono; tiêu đề Noto Serif; thân bài Be Vietnam Pro 16 px; cỡ chữ nhỏ nhất 12 px (đã đo trên trang, không phần tử nào dưới 12 px).
  - **Lá số liền khối** (`LaSo.tsx`):
    - trong ô: can chi viết đủ; chính tinh kèm miếu hãm đủ chữ ở dòng dưới; cát tinh và sát tinh hai cột căn trái; tạp diệu; chân ô có vòng sao, tiểu hạn, tháng;
    - Tuần, Triệt đặt ở giữa cạnh chung;
    - ba chế độ xem như E, mặc định Đủ sao;
    - rê chuột hoặc bấm cung thì vẽ tam hợp, xung chiếu bằng `rel-overlay` của D, các cung khác mờ đi, hai cung giáp được tô.
  - **Ô giữa son đậm:** Tứ Trụ, Cục, âm dương, Mệnh chủ, Thân chủ, và vòng đại hạn nét ngà kiểu D. Bấm (hoặc Enter) vào vạch là đổi đại hạn.
  - **Bảng thông tin nhanh:**
    - bản mệnh, Cục, sinh khắc Mệnh–Cục (Tân Biên điểm 4); âm dương thuận hay nghịch lý (Tân Biên điểm 5);
    - Mệnh chủ, Thân chủ, Thân cư; Tuần, Triệt; cách cục;
    - đại hạn hiện tại, lưu niên năm nay;
    - tầng thời gian, chế độ xem, lọc sao (Chính tinh, Cát và sát tinh, Tạp diệu, Vòng sao).
    - Hàm tính ở `e2/du-lieu.ts`.
  - **Dải vận hạn:** 12 thẻ đại hạn, 10 thẻ lưu niên, 12 thẻ lưu nguyệt (cung của từng tháng, lấy từ `yearlyLuck`).
  - **Phần luận cuộn dọc** (`Luan.tsx`), mục lục dính bên trái, mỗi mục có vạch son:
    - Tổng luận (câu định giọng, ba thẻ, lục giác, bản gọn);
    - Luận 12 cung (sao trong cung, luận điểm có nguồn và nhãn độ chắc);
    - Cách cục (từ `findPatterns`);
    - Vận hạn (đại hạn đang chạy, năm nay, 12 tháng);
    - Bảng sao đầy đủ;
    - Hỏi AI.
    - Khi cuộn tới phần luận, lá số thu nhỏ hiện ở góc phải dưới, tô cung đang đọc; bấm cung thì nhảy tới mục đó.
  - **Điện thoại:** bản đồ 4×4 (chạm ô thì tô tam phương tứ chính và hiện thẻ cung có nút đọc luận), bảng thông tin, dải vận hạn cuộn ngang, rồi các mục luận; mục lục thành hàng nút cuộn ngang dính ở đầu.
  - Không có ghi chú kỹ thuật trên giao diện. Chữ luận vẫn là mẫu (`lib/mau.ts`, `e/noi-dung.ts`).
- Ảnh: `docs/thiet_ke/e2_*.png`: máy tính 1440 và 1920 px (đầu trang, chọn cung, đổi đại hạn bằng vòng, giữa phần luận có lá số thu nhỏ); điện thoại (đầu trang, chọn cung, phần luận).

Chạy thử: `cd web`, `npm install`, `npm run dev`, mở http://localhost:3000.
- Lưu ý khi phát triển: chạy `npm run build` trong lúc `npm run dev` đang chạy có lúc làm máy chủ dev giữ mã cũ (lỗi kiểu `raw` rỗng). Gặp thì khởi động lại `npm run dev`.

## Việc kế tiếp

1. **Người dùng chọn hướng thiết kế** (d, e, e2, hoặc ghép), rồi làm bản thật: trang chủ, trang lá số, trang bài luận theo hướng đã chọn. Bỏ các bản không chọn khỏi `/thiet-ke`.
   - Câu hỏi còn mở từ báo cáo .docx: bảng miếu hãm nào (Việt hay của engine); mệnh chủ theo chi cung Mệnh (đang dùng) hay theo năm sinh; mặc định sáng hay tối; ô thông tin nào hiện sẵn; có ghi hướng phương quanh viền không.
2. **Bát tự qua hàm Python:** dùng nguyên `engine/bat_tu/scripts/bazi_calc.py` và `phieu_may.py` làm hàm Python trên Vercel (miễn phí), trả JSON lá số và phiếu máy cho trang web. Kiểm bằng ba ca trong `goi_bat_tu/3_ca_mau_R12.0/` (chạy lại bằng R12.2).
3. **Bộ khớp luật Tử Vi:** chuyển nguyên mẫu `nghien_cuu/tu_vi/tvdsl.py` sang TypeScript chạy trên trình duyệt, khớp trên đối tượng lá số của Nhật Nguyệt; luật đã biên dịch xuất thành JSON tĩnh. Theo bộ từ vựng điều kiện v0 ở `docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`. Tách "luật nền", chốt ngưỡng "nhiều sao", lớp phi hóa và vận hạn để riêng.
4. Thiết kế dữ liệu chừa chỗ cho lớp luận máy: lá số → đặc trưng → danh sách thẻ bật (mã, độ chắc, nguồn) → văn bản.

## Còn mở (thuộc về người dùng)

- Phong cách giao diện: chọn một trong ba bản D, E, E2 ở `/thiet-ke` (hoặc ghép); A, B, C đã bỏ.
- Phái Tử Vi: đã nghiêng Nam phái (lối Việt), chuẩn an sao Tân Biên.
- Cách luận cho phần riêng của website (mục 3b bàn giao chỉ là giới hạn của skill R12).

**26/11/2026, ba phương án thay E2 (Claude chat):**

- E2 bị đánh giá lại là chưa đạt: khối son giữa và vòng tuổi chỉ để trang trí, đường nối trùng màu, chọn vận có ba chỗ, điều hướng có hai, phần luận đều đều. Chi tiết ở `docs/thiet_ke/phuong_an/PHUONG_AN_GIAO_DIEN.md`.
- Hành vi đã chốt với người dùng: bấm vào cung thì hiện đường nối, và khung bên cạnh giải thích cung đó cùng từng đường nối.
- Ba phương án là ba file HTML độc lập trong `docs/thiet_ke/phuong_an/` (mở thẳng bằng trình duyệt), mỗi file có giao diện sáng và tối: PA1 Bàn và sổ, PA2 Sổ đọc (3:7), PA3 Lá số dày. Phần lõi dùng chung ở `docs/thiet_ke/phuong_an/nguon/core.js`.
- Claude Code: **chưa làm gì**, chờ người dùng chọn hoặc ghép. Sau đó chuyển bản đã chọn sang Next.js (lõi chuyển sang TypeScript trong `web/src/lib/`, thành phần trong `web/src/components/tuvi/`), rồi bỏ D, E, E2 khỏi `/thiet-ke`.

**27/11/2026, Việc 1 của `docs/thiet_ke/GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md`: hoàn thiện PA4 (Claude Code), đã xong, chờ người dùng xem trước khi sang Việc 2.**

- **Đã làm** (báo cáo đầy đủ ở `docs/thiet_ke/phuong_an/PA4_BAO_CAO.md`, đánh giá đầu vào ở `PA4_DANH_GIA.md`, kế hoạch ở `docs/superpowers/plans/2026-11-27-pa4-hoan-thien.md`):
  - trang chủ cuộn từng màn có snap; tranh là nút; bốn tranh SVG mới;
  - lá số hiện đủ sao, không "+n", không cắt chữ, đã kiểm trên 6 lá số 12–14 sao;
  - Tuần, Triệt nằm trong khung;
  - khung và chữ rõ hơn;
  - bấm cung tinh tế hơn, chỉ một chiều cung → thẻ;
  - phần luận thành đoạn văn;
  - Hỏi AI theo bố cục có lịch sử;
  - ba theme Sáng, Ấm, Tối trên bộ biến ba tầng;
  - điện thoại có vùng chạm 44 px.
- **File mới** trong `docs/thiet_ke/phuong_an/`:
  - nguồn: `nguon/pa4_theme.css`, `nguon/pa4_o.js`, `nguon/pa4_o.css`, `nguon/pa4_luan.js`, `nguon/thu_o_cung.html`;
  - script kiểm: `nguon/so_sanh_pa123.mjs`, `nguon/kiem_tuong_phan.mjs`, `nguon/do_o_cung.mjs`, `nguon/kiem_tuan_triet.mjs`, `nguon/kiem_tuong_tac.mjs`, `nguon/kiem_tro_nang.mjs`, `nguon/tim_la_so_kho.mjs`, `nguon/chup_pa4.mjs`;
  - bản dựng: `thu_o_cung.html`;
  - ảnh: `anh/pa4v2_*.png`, `anh/thu_o_cung_*.png`.
- **Sửa:**
  - `nguon/pa4.html` (viết lại);
  - `nguon/core.js`: thêm tùy chọn `o.cellHTML`, xuất `TV.HOA_Y` và `TV.SANG`;
  - `nguon/build.mjs`: chỗ giữ riêng PA4, nhúng tranh, cờ `--den`.
  - Ảnh PA1–PA3 trước và sau trùng từng điểm ảnh.
- **Còn:**
  - Việc 2 (lên ý tưởng PA1 mới cho website nhiều môn), chưa làm theo đúng yêu cầu;
  - năm câu "Cần người dùng quyết" ở cuối báo cáo PA4.

**27/11/2026 (tiếp), vòng 2 PA4 theo góp ý của người dùng (Claude Code), đã xong, vẫn chưa sang Việc 2.**
- Đường tam phương kiểu Ouranic: chấm giữa cung, nét đứt mảnh. Không làm mờ cung; viền vừa phải.
- Theme Ấm làm lại: giấy dó, mực, son, con dấu, chữ có chân, khung son hai nét, biểu đồ son.
- Phần luận trải kín bề ngang, chỉ câu định giọng thụt vào.
- Bốn tranh trang chủ dựng bằng mã: `nguon/ve_tranh.html`, `nguon/ve_tranh.mjs`, xuất ra `assets/tranh/*.webp`.
- Người dùng chốt: Tuần, Triệt trong khung; Bát tự chưa bấm được; theme mặc định giữ nguyên.
- Chi tiết và kết quả kiểm: mục "Vòng 2" trong `docs/thiet_ke/phuong_an/PA4_BAO_CAO.md`.
- Chưa commit.

**27/11/2026 (tối), vòng 3 PA4 theo `docs/thiet_ke/YEU_CAU_PA4.md` (Claude Code), đã xong giai đoạn 1–6, chờ người dùng duyệt; chưa commit, chưa sang Việc 2.**
- File yêu cầu thay mọi bản giao việc PA4 trước. Mỗi phiên mới hoặc sau khi nén ngữ cảnh: đọc lại toàn bộ `docs/thiet_ke/YEU_CAU_PA4.md` và danh sách dưới đây trước khi làm tiếp. Không làm lại mục đã `[x]`, không bỏ sót mục còn `[ ]`.
- Kế hoạch chi tiết: `docs/superpowers/plans/2026-11-27-pa4-vong3.md`.

Giai đoạn 1. Theme Ấm mới (mục 7)
- [x] Chuyển `xem_thu_am/am_moi.css` vào `pa4_theme.css` (tầng màu gốc và tầng vai trò) và phần trình bày. Xóa các quy tắc Ấm cũ: vân giấy, `--tex-*`, con dấu nghiêng, viền đỏ đôi, chữ có chân cho thân bài và số. Bằng chứng: `anh/pa4v3_2048_am_laso.png`.
- [x] Gói phông Fraunces (400 đến 700, có bộ chữ tiếng Việt) trong `build.mjs`. Bằng chứng: `build.mjs` (`fraunces` 400–700, có bộ chữ tiếng Việt), `anh/pa4v3_2048_am_laso.png`.
- [x] Khi chọn cung ở theme Ấm, các cung không liên quan mờ đi như ở theme Sáng. Bằng chứng: `anh/pa4v3_2048_am_menh.png`.
- [x] Cập nhật `kiem_tuong_phan.mjs` theo bảng màu mục 7 rồi chạy. Mọi cặp chữ trên nền đạt từ 4,5:1. Bằng chứng: 121 cặp tĩnh Ấm đạt phần chữ (7 nét trang trí theo bảng mục 7 ghi nhận, xem báo cáo), phần động ba theme đạt.
- [x] Chụp ở khổ 2048 và đặt cạnh `xem_thu_am/am_may_tinh.png`, `am_the_van.png`, `am_trang_nhap.png`. Phải trùng tinh thần, sai khác nhỏ thì ghi lý do. Bằng chứng: `anh/v3_so_am_may_tinh.png`, `anh/v3_so_am_the_van.png`, `anh/v3_so_am_trang_nhap.png`.

Giai đoạn 2. Trang nhập và hai nút góc (mục 5, 6)
- [x] Dòng giờ còn một dòng, một phông, một điểm nhấn. Bỏ con dấu tròn và chữ đơn cách, ở cả ba theme. Bằng chứng: `anh/pa4v3_2048_am_nhap.png`, `nguon/kiem_vong3.mjs` (ca dòng giờ, ba theme).
- [x] Nút ⤢ chạy được: mở rộng phần luận, bấm lại hoặc nhấn Esc thì thu về. Bằng chứng: `anh/pa4v3_1536_am_morong.png`, `nguon/kiem_vong3.mjs` (bấm lại, Esc, Esc gỡ từng lớp).
- [x] Nút ⤓ chạy được: tải ảnh lá số (PNG) và in bài luận. Nếu chưa làm được thì ẩn nút, không để nút không có tác dụng. Bằng chứng: `anh/pa4v3_xuat_am.png` (PNG 1662 px), `anh/pa4v3_in_sang.png` (trang in), `nguon/kiem_vong3.mjs`.

Giai đoạn 3. Lá số thu phóng đều (mục 3)
- [x] Đổi mọi kích thước trong lá số sang đơn vị theo bề ngang khung chứa. Ở khổ 2048, lá số phải giống hệt bản hiện tại: so điểm ảnh, chỉ chấp nhận sai khác do làm tròn. Bằng chứng: `nguon/so_la_so.mjs`: 6/6 ảnh `#fr` ở 2048 (ba theme, chưa chọn và chọn Mệnh) trùng 0 điểm ảnh trước và sau khi đổi đơn vị. Sau đó mới thêm cát tinh trái, sát tinh phải (mục 3.5) và sửa lệch viền của đường nối.
- [x] Đường nối, chấm, nhãn Tuần/Triệt và các hướng vẽ đúng ở mọi cỡ. Thử ở 2048, 1536, 1440, 1280, 1024, 768 và 390. Bằng chứng: `nguon/kiem_tuan_triet.mjs` ở 2048, 1536, 1440, 1280, 1024, 768, 390, ba theme: đạt (24 vị trí Tuần/Triệt, 12 cung đường nối, 12 hướng).
- [x] Không còn "+n" và "…" ở mọi cỡ. Kiểm bằng `thu_o_cung.html` với 6 lá số khó. Bằng chứng: `nguon/do_o_cung.mjs` (7 lá số, 7 khổ, ba theme): 0 cắt, 0 tràn, 0 "+n"/"…", bố cục trong lá số trùng nhau ở mọi khổ; ảnh `anh/thu_o_cung_*.png`.
- [x] Đặt cỡ tối thiểu 0,75 `W0` trên máy tính. Máy tính bảng xếp chồng. Bằng chứng: cột trái `clamp(652px,44vw,860px)`: u = 0,748 ở 1280 và 1440; ≤1100 xếp chồng (u = 1,153 ở 1024, 0,874 ở 768).
- [x] Trên điện thoại: phóng to (chụm hai ngón và nút "Phóng to"), chạm ô thì hiện tấm chi tiết cung, nút "Tải lá số". Bằng chứng: `anh/pa4v3_390_am_phong.png` (phóng 2×, chữ dựng lại sắc nét), `anh/pa4v3_390_am_menh.png` (tấm chi tiết), nút "Tải lá số" dùng chung hàm xuất PNG đã kiểm ở `kiem_vong3.mjs`.
- [x] Chụp mô phỏng điện thoại với `deviceScaleFactor: 3` và đặt cạnh `xem_thu_am/am_dien_thoai_3x.png`. Phụ tinh phải đọc được ít nhất bằng ảnh đích. Bằng chứng: `anh/v3_so_am_dien_thoai.png` (lá số rộng 364 px so với khoảng 343 px của ảnh đích, đủ phụ tinh).
- Không làm được yêu cầu nào trong giai đoạn này thì dừng lại báo người dùng, kèm lý do và cách thay thế. Không tự đổi sang giấu bớt sao.

Giai đoạn 4. Bố cục điện thoại theo Ouranic (mục 4)
- [x] Trang chủ: thanh đầu có nút menu, tranh rộng hết màn xếp dọc, chữ đè lên tranh, cuộn mượt dừng theo từng tấm, menu mở dạng tấm. Bỏ hàng chip ở đầu trang. Bằng chứng: `anh/pa4v3_390_sang_chu1.png`, `anh/pa4v3_390_sang_menu.png`, `kiem_vong3.mjs` (ca điện thoại).
- [x] Trang lá số: ba tab Lá số / Luận giải / Hỏi AI ở đầu trang, mặc định mở Luận giải. Bằng chứng: `anh/pa4v3_390_sang_luan.png`, `anh/pa4v3_390_sang_laso.png`, `anh/pa4v3_390_sang_ai.png`.
- [x] Bỏ bộ ba nút Chính tinh / Tam hợp, đủ sao / Vận hạn ở mọi khổ màn. Bằng chứng: `kiem_vong3.mjs`: không còn nút `data-mode` ở máy tính lẫn điện thoại.
- [x] Vùng chạm từ 44 × 44 px trở lên. Bằng chứng: `kiem_tro_nang.mjs`: 8 trạng thái điện thoại, 0 vùng chạm nhỏ.
- [x] Chụp và đặt cạnh ảnh Ouranic điện thoại cho theme Sáng. Bằng chứng: `anh/v3_so_sang_dien_thoai.png`.

Giai đoạn 5. Theme Tối theo kịp
- [x] Mọi thay đổi bố cục của bản Sáng đều có ở bản Tối, giữ màu hiện tại. Chạy lại kiểm tương phản. Bằng chứng: ``anh/v3_toi_dien_thoai.png``, ``anh/pa4v3_2048_toi_menh.png``; ``kiem_tuong_phan.mjs`` phần tĩnh và động (gồm 5 trạng thái điện thoại) đạt.

Giai đoạn 6. Kiểm tra cuối và báo cáo (mục 8)
- [x] Bộ ảnh đủ các khổ, các theme, các trạng thái ghi ở mục 8. Bằng chứng: 133 ảnh `anh/pa4v3_*.png` (2048, 1536, 1440, 1280, 390 dpr 3; ba theme; các trạng thái mục 8).
- [x] `design:accessibility-review`, kiểm bàn phím, so điểm ảnh PA1 đến PA3. Bằng chứng: đã chạy, sửa 3 chỗ quản lý tiêu điểm; `kiem_tuong_tac` 19/19, `kiem_tro_nang` đạt; PA1–PA3 dựng lại trùng từng byte.
- [x] Viết `PA4_BAO_CAO.md` theo từng giai đoạn: đã làm, ảnh bằng chứng, chỗ lệch so với yêu cầu, mục "Cần người dùng quyết". Bằng chứng: mục "Vòng 3" trong `docs/thiet_ke/phuong_an/PA4_BAO_CAO.md`.
- [x] Báo người dùng kèm các ảnh so sánh chính: máy tính Ấm, điện thoại Ấm, điện thoại Sáng, trang chủ điện thoại. Bằng chứng: `anh/v3_so_am_may_tinh.png`, `anh/v3_so_am_dien_thoai.png`, `anh/v3_so_sang_dien_thoai.png`, `anh/v3_so_trang_chu_dien_thoai.png`.

**27/11/2026 (đêm), bổ sung vòng 3 theo trả lời của người dùng (Claude Code), đã xong, chưa commit.**
- Trang chủ máy tính: tranh mặc định sáng rõ; mô tả chỉ hiện khi di chuột, khi có tiêu điểm bàn phím, hoặc khi chạm lần đầu trên máy cảm ứng.
- Tấm chi tiết cung trên điện thoại: thêm câu mô tả cung, cao tối đa 72% màn.
- Người dùng chốt: in theo theme đang xem; giữ cát trái, sát phải; giữ làm mờ cung không liên quan.
- Người dùng chọn nét đồng đậm `#9C7A3A` cho đường nối và viền tam phương của Ấm, và giữ cách cát trái, sát phải.
- Sửa chỗ phụ tinh xếp lệch: tạp diệu lấp vào cột ngắn hơn, mỗi cột căn một phía (`anh/v3_so_xep_phu_tinh.png`). Mọi phép kiểm chạy lại đều đạt.
- Chưa commit, chưa sang Việc 2.
**27/11/2026 (đêm), Việc 2 theo `docs/thiet_ke/YEU_CAU_VIEC2.md` (Claude Code), đang làm.**
- Tài liệu này là yêu cầu duy nhất cho Việc 2. Mỗi phiên mới hoặc sau khi nén ngữ cảnh: đọc lại toàn bộ `docs/thiet_ke/YEU_CAU_VIEC2.md` và danh sách dưới đây. Không làm lại ô đã `[x]`, không bỏ sót ô còn `[ ]`.
- Báo cáo: `docs/thiet_ke/VIEC2_BAO_CAO.md`.

Giai đoạn 0. Chốt PA4
- [x] V2: Commit toàn bộ PA4 vòng 3 hiện trạng (kèm ảnh, các phép kiểm) và đẩy lên kho riêng tư. Bằng chứng: commit `5ca71c5` (PA4) và commit yêu cầu Việc 2, đã đẩy `main` lên `huyen-hoc-web` (riêng tư).

Giai đoạn 1. Nền ứng dụng
- [x] V2: Đọc tài liệu Next.js 16 theo `web/AGENTS.md`. Ghi vào báo cáo những điểm khác ảnh hưởng tới cách làm. Bằng chứng: mục "Giai đoạn 1" của `docs/thiet_ke/VIEC2_BAO_CAO.md`.
- [x] V2: Bộ biến ba theme từ `pa4_theme.css`, kèm bảng ngũ hành ở mục 8. Phông tự chứa. Theme lưu trong trình duyệt. Bằng chứng: `web/src/styles/pa4/*` chép tự động bằng `web/scripts/chep_css_pa4.mjs`; `web/src/styles/ngu-hanh.css`; `web/src/styles/fonts.css` (@fontsource); `web/src/lib/theme.ts` (khóa `hh-theme`, script chạy trước lần vẽ đầu).
- [x] V2: Khung trang dùng chung: thanh đầu, menu môn, bộ chọn theme, "Lá số đã lập", chân trang. Bằng chứng: `web/src/components/khung/` (ThanhDau, ThanhKetQua, DaLap, ThemeMenu, HoiAI, SapCo).
- [x] V2: Mô hình hồ sơ: mã khó đoán, localStorage bọc try/catch, mã hóa URL. Định tuyến theo mục 3. Bằng chứng: `web/src/lib/ho-so.ts` (mã 12 ký tự từ crypto.getRandomValues); tuyến `/`, `/lap-la-so`, `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/phuong-phap`, `/thu-vien`, `/xem-hop`.

Giai đoạn 2. Trang chủ và trang nhập
- [x] V2: Chuyển trang chủ PA4 sang, đủ bốn tranh (Xem hợp, Thư viện ghi "Sắp có"), giữ hành vi máy tính và điện thoại như PA4. Bằng chứng: `web/src/components/trang-chu/TrangChu.tsx`; `web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs` (ca trang chủ máy tính và điện thoại).
- [x] V2: Trang nhập chung (mục 4): chọn môn, "Dùng hồ sơ đã có", dòng giờ như PA4. Bằng chứng: `web/src/components/nhap/LapLaSo.tsx`; ca trang nhập trong `kiem_tuong_tac_tu_vi.mjs`.

Giai đoạn 3. Trang Tử Vi
- [x] V2: Chuyển lá số và khung phân tích PA4 sang thành phần React, có công tắc Tử Vi / Bát tự trên thanh đầu. Bằng chứng: `web/src/lib/tuvi/{core,hinh,luan}.ts`, `web/src/components/tuvi/`.
- [x] V2: So điểm ảnh với `pa4_kieu_ouranic.html` (mục 11). Chạy lại các phép kiểm của PA4. Bằng chứng: `web/scripts/kiem/so_tu_vi.mjs`: 18 ca (2048, 1440, 390 × ba theme × chưa chọn/chọn Mệnh), khác dưới 0,05% điểm ảnh, chỉ ở mép chữ; `kiem_la_so_tu_vi.mjs` (ô cung 7 lá số × 5 khổ × 3 theme, Tuần/Triệt 7 khổ × 3 theme) đạt; `kiem_tuong_tac_tu_vi.mjs` 45/45; `kiem_tuong_phan.mjs` đạt.

Giai đoạn 4. Dữ liệu Bát tự
- [x] V2: Hàm Python gọi `bazi_calc.py` và `phieu_may.py` (mục 3). Kiểm khớp từng byte trên lá số giả và ba ca mẫu (ba ca chỉ chạy ở máy nhà). Bằng chứng: `web/api/bat_tu.py`, `web/src/app/api/bat-tu/route.ts`; `web/scripts/bat-tu/kiem_khop.mjs`: 4/4 ca (lá số giả và ba ca, ba ca chạy với `BAT_TU_CA_MAU=1`) trùng từng byte cả phieu.json lẫn phieu_may.json.
- [x] V2: Bộ đổi `phieu_luan.md` và `bai_luan.md` sang JSON, có kiểm thử trên ba ca. Ghi lại các trường thiếu. Bằng chứng: `web/src/lib/bat-tu/doi.ts`; `web/scripts/bat-tu/kiem_doi.mjs` 3/3 ca (số cơ chế, chân dung, kết luận khớp BAO_CAO.md của gói); trường thiếu ghi trong báo cáo.
- [x] V2: Chỉ trỏ căn cứ tới chữ: tra tên can, chi, quan hệ trong `phieu.json` để gắn chip vào ô (`ngay-chi`…); không tra được thì chip vẫn hiện nhưng không sáng chữ nào. Ghi tỉ lệ tra được. Bằng chứng: `web/src/lib/bat-tu/can-cu.ts`, `phieu.ts`; `web/scripts/bat-tu/kiem_can_cu.mjs`: 367/554 chip tra được (66%), phần không tra được là căn cứ nói về vận hoặc lời chung.

Giai đoạn 5. Giao diện Bát tự trên máy tính
- [x] V2: Bàn tứ trụ (mục 6), có container query. Bằng chứng: `web/src/components/bat-tu/BanTuTru.tsx`, `web/src/styles/bat-tu.css` (container `khay`, hàng thẻ dùng subgrid).
- [x] V2: Đường nối kiểu dây ngoặc (mục 7), kèm phép kiểm tự động. Bằng chứng: `web/src/lib/bat-tu/ve-duong.ts`; `web/scripts/kiem/kiem_duong_noi.mjs`: 5 lá số giả × 7 khổ × 3 theme = 105/105 ca đạt (không nhãn đè nhãn, không chân chồng chân, nét ≥ 3:1).
- [x] V2: Khối Ngũ hành: vòng ngũ hành, thanh lực, thanh vượng/nhược, chip nền (mục 8). Bằng chứng: `web/src/components/bat-tu/KhoiNguHanh.tsx`.
- [x] V2: Thước vận ba tầng: dải hai màu, chấm cửa sổ tháng, vạch khoảng năm tình cảm. Bằng chứng: `web/src/components/bat-tu/ThuocVan.tsx`, `web/src/lib/bat-tu/van.ts`.
- [x] V2: Khung luận: tab chương, Đọc bài / Xem căn cứ, các phần Tổng quan, thân chương, D3, T5, H7, Không đủ căn cứ, Vận trình (mục 10). Bằng chứng: `web/src/components/bat-tu/KhungLuan.tsx`.
- [x] V2: Tương tác hai chiều và Esc (mục 9). Bằng chứng: `web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs` 55/55.
- [x] V2: ⤢ (lề căn cứ) và ⤓ (tải ảnh khay, in bài). Bằng chứng: ca ⤢, PNG trong `kiem_tuong_tac_bat_tu.mjs`; trang in `#in` (khay rồi 11 chương).
- [x] V2: Trạng thái đang luận và lỗi, kèm hợp đồng API ghi trong báo cáo. Bằng chứng: `web/src/app/api/bat-tu/bai/route.ts` (`&gia=dang`, `&gia=loi`), mục "Hợp đồng API" của `VIEC2_BAO_CAO.md`.

Giai đoạn 6. Điện thoại và ba theme
- [x] V2: Điện thoại: ba tab, khay vừa 390 px không cần thu phóng, thước vận trượt ngang, lưu nguyệt lưới 4 cột, chuyển tab theo thao tác (mục 9). Bằng chứng: phần "Điện thoại 390" của `kiem_tuong_tac_bat_tu.mjs`; `kiem_tro_nang.mjs`.
- [x] V2: Đủ Sáng, Ấm, Tối cho mọi thành phần Bát tự. `kiem_tuong_phan` đạt cho bảng ngũ hành. Bằng chứng: `kiem_tuong_phan.mjs dong` (87 cặp tĩnh mỗi theme, 19 trang và trạng thái × 3 theme) đạt; Sáng chỉnh Kim vừa `#868C95`, Thổ vừa `#BA800E`.

Giai đoạn 7. Kiểm cuối và báo cáo
- [x] V2: Chạy đủ phép kiểm ở mục 11. Bằng chứng: bảng ở mục "Giai đoạn 7" của `VIEC2_BAO_CAO.md` và Phần 5 của `07_BAN_GIAO_MA_WEB.md`; rà trợ năng ghi ở cùng mục.
- [x] V2: Bộ ảnh ở mục 11. Bằng chứng: `docs/thiet_ke/viec2_anh/bo/` (90 ảnh: 10 trạng thái × 2048, 1440, 390 × ba theme, lá số giả).
- [x] V2: `VIEC2_BAO_CAO.md`, cập nhật `PLAN.md`, commit. Bằng chứng: báo cáo đủ giai đoạn 0–7, "Cần dự án Bát Tự làm", "Cần người dùng quyết"; commit Việc 2 trên `main` (chưa đẩy).
- [x] V2: Bản bàn giao mã web `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` theo `docs/thiet_ke/YEU_CAU_BAN_GIAO_CODE.md`, kèm cập nhật `web/AGENTS.md` và `web/README.md`. Bằng chứng: `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` (11 phần, mọi lệnh ở Phần 2 đã chạy thật), `docs/thiet_ke/THANH_PHAN.md`.
- [x] V2: Báo người dùng, kèm ảnh chính: Bát tự máy tính (Ấm), Bát tự tab căn cứ, Bát tự điện thoại, trang chủ, trang nhập.

## Việc 2b (theo docs/thiet_ke/YEU_CAU_VIEC2B.md, chép 28/11/2026)

Giai đoạn 0. Mốc sạch
- [x] V2b: `git status` sạch, `main` đã đẩy lên kho riêng tư. Tài liệu chưa vào git đã commit riêng một lần trước. Bằng chứng: commit `9ab3098` (yêu cầu Việc 2b, yêu cầu hậu trường, bộ chuyển giao) đã đẩy `main` lên `huyen-hoc-web`; `git status` sạch.
- [x] V2b: Làm Việc 2b trên nhánh `viec2b`, gộp vào `main` ở Giai đoạn 6. Bằng chứng: nhánh `viec2b` tách từ `9ab3098`.

Giai đoạn 1. Chặn: dữ liệu và độ đúng
- [x] V2b: A1. Năm xem theo ngày hiện tại, có `nx=` trên đường dẫn, kiểm quanh Lập Xuân và Tết 2027. Bằng chứng: `web/src/lib/nam-xem.ts` (Tử Vi theo năm âm lịch qua `am-lich`), `web/api/bat_tu.py` `chon_nam_xem` (mốc Lập Xuân đọc từ phiếu); `kiem_hau_truong.mjs a1` 8/8 (03/02, 05/02, 10/02/2027, `nx` trên đường dẫn, năm ở trang nhập).
- [x] V2b: A2. Thông tin sinh chuyển sang phần `#`; đường dẫn cũ vẫn mở được; không có `ten`, `noi` trong đường dẫn chia sẻ; bộ kiểm yêu cầu mạng. Bằng chứng: `web/src/lib/ho-so.ts` (`duongDan`, `docDuongDan`, `datHash`), `KetQua.tsx`; `kiem_hau_truong.mjs a2` 9/9.
- [x] V2b: A6. Trang nhập để trống, bắt buộc chọn, lối "Xem lá số mẫu", báo lỗi ngày không có thật cho cả hai lịch. Bằng chứng: `LapLaSo.tsx`, `web/src/lib/kiem-ngay.ts`; `kiem_hau_truong.mjs a6` 10/10.
- [x] V2b: A7. Dòng nhắc "lập theo giờ Tý" trên thanh kết quả của cả hai môn, kèm lối nhập giờ. Bằng chứng: `ThanhKetQua.tsx` (`#gio-ty`), `duongDanSua`; `kiem_hau_truong.mjs a7` 9/9.

Giai đoạn 2. Chặn: trang, đầu HTTP, danh sách
- [x] V2b: A3. Đầu HTTP bảo vệ và `robots.txt`. Bằng chứng: `web/next.config.ts` (`headers()`), `web/src/app/robots.ts`; `kiem_hau_truong.mjs a3` 5/5.
- [x] V2b: A4. `not-found.tsx`, `error.tsx`, `global-error.tsx` tiếng Việt. Bằng chứng: `web/src/app/{not-found,error,global-error}.tsx`; `kiem_hau_truong.mjs a4` 6/6 (ba theme).
- [x] V2b: A5. Danh sách "Lá số đã lập": bỏ giới hạn 20, xóa từng mục, hoàn tác, xuất và nhập tệp, báo khi trình duyệt không lưu được. Bằng chứng: `DaLap.tsx` (`DanhSachDaLap`), `ho-so.ts` (`xuatDanhSach`, `nhapDanhSach`, giới hạn 500); `kiem_hau_truong.mjs a5` 9/9.

Giai đoạn 3. Nên
- [x] V2b: B1. Phông chữ Hán tự chứa (tập con). Bằng chứng: `web/public/phong/noto-serif-sc-han-500.woff2` (6,6 KB, 34 chữ, OFL), `web/scripts/phong_han.mjs`; `kiem_hau_truong.mjs b1` 3/3. So ảnh Windows với Linux: để cho kiểm tự động trên GitHub (Giai đoạn 7).
- [x] V2b: B2. Chia sẻ đường dẫn, mặc định không kèm tên. Bằng chứng: `web/src/components/khung/ChiaSe.tsx`; `kiem_hau_truong.mjs b2` 4/4.
- [x] V2b: B3. Giữ chỗ đang đọc trong phần `#`. Bằng chứng: `TrangTuVi.tsx`, `TrangBatTu.tsx` (`datHash`, `docHash`); `kiem_hau_truong.mjs b3` 5/5.
- [x] V2b: B4. Lưu kết quả bộ tính Bát tự trong phiên; khung xương khi chờ. Bằng chứng: `TrangBatTu.tsx` (`khoaPhien`, sessionStorage), `XuongBan` trong `BanTuTru.tsx`; `kiem_hau_truong.mjs b4` 3/3. Đo thời gian chờ trên bản xem trước: chưa làm vì D8 hoãn.
- [x] V2b: B5. Phiên bản đọc từ `NGUON.md` và git; hiện ở chân trang, bản in, PNG. Bằng chứng: `web/next.config.ts` (`NEXT_PUBLIC_BAN_DUNG`, `NEXT_PUBLIC_BO_TINH`), `web/src/lib/phien-ban.ts`, `api/bat_tu.py` `phien_ban()`.
- [x] V2b: B6. Lỗi máy chủ: câu cho người đọc, hạn chờ 30 giây, thân tối đa 2 KB, nhật ký không có ngày sinh. Bằng chứng: `route.ts`, `chay-py.ts`, `api/bat_tu.py` (`LoiNhap`, `ghi_nhat_ky`); `kiem_hau_truong.mjs b6` 5/5 (giả Python treo bằng `scripts/kiem/gia/py_treo.py`).
- [x] V2b: B7. Biểu tượng riêng, `manifest`, `theme-color` theo theme, Open Graph chung không có dữ liệu người. Bằng chứng: `web/scripts/bieu_tuong.mjs` (hai phương án), `src/app/{icon.png,apple-icon.png,favicon.ico,manifest.ts}`, `public/og.png`; `kiem_hau_truong.mjs b7` 7/7.
- [x] V2b: B8. Thêm WebKit vào bộ kiểm cho các trang chính; danh sách kiểm tay Zalo, Messenger cho người dùng. Bằng chứng: `TRINH_DUYET=webkit` cho mọi script kiểm (WebKit: tương tác Bát tự 55/55, Tử Vi 45/45, trợ năng đạt); `GhiChuUngDung.tsx`; `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`; `kiem_hau_truong.mjs b8` 2/2.
- [x] V2b: B9. Múi giờ (theo mục 3 của yêu cầu). Bằng chứng: `web/src/lib/mui-gio.ts` (nguồn: tzdata IANA), hỏi miền 1947–1975, ô "Sinh ở nước ngoài"; sửa lỗi người sinh 1947–1975 không lập được Bát tự; `kiem_hau_truong.mjs b9` 9/9.

Giai đoạn 4. Nợ kỹ thuật, chữ, dọn dẹp
- [x] V2b: Playwright vào `devDependencies`; bỏ đường dẫn mặc định trỏ sang `astro-lens`. Bằng chứng: `playwright` 1.62.1 trong `web/package.json`; `scripts/kiem/chung.mjs` nạp gói `playwright`, `TRINH_DUYET=webkit` để chạy WebKit.
- [x] V2b: `chay-py.ts`: đường dẫn tuyệt đối từ gốc `web/`; lệnh Python chọn được qua biến môi trường. Bằng chứng: `chay-py.ts` (`BAT_TU_GOC_DUNG` đặt lúc dựng, `BAT_TU_WEB_GOC`, `BAT_TU_PYTHON`, hạn chờ 30 giây).
- [x] V2b: Lối "bỏ qua tới nội dung" ở `ThanhDau`, `ThanhKetQua`; vùng `aria-live` đọc tên chữ căn cứ khi bấm chip. Bằng chứng: `.bo-qua` trong hai thanh đầu, `DOC_SANG` trong `TrangBatTu.tsx`; `kiem_hau_truong.mjs tn` 3/3.
- [x] V2b: D9: xóa `src/app/(thiet-ke)/` và các tệp chỉ phục vụ nó. Dựng và lint sạch sau khi xóa. Bằng chứng: đã xóa `(thiet-ke)`, `lib/tuvi.ts`, `lib/mau.ts`, `components/tuvi/{BirthForm,ChatBox,useChart,tuvi-base.css}`; trang website chuyển lên gốc `src/app/` (một layout gốc); dựng và lint sạch.
- [x] V2b: Gom chữ giao diện về một tệp; đổi nhãn tab Tử Vi; sửa bộ kiểm và nguồn PA4 cho khớp. Bằng chứng: `web/src/chu/vi.ts` (khung chung, trang chủ, trang nhập, Tử Vi, Bát tự, khung luận); nhãn tab Tình duyên, Anh chị em, Đi xa, Bạn bè cộng sự, Nhà đất, tên cung Hán Việt hiện khi rê chuột; `pa4_luan.js`, `core.js` sửa cùng. Không gom: bài luận mẫu Tử Vi (`luan.ts`, `phan-tich.tsx`) và chữ trong bản vẽ lá số PA4 (`LaSo.tsx`).
- [x] V2b: `ChuaCo`: đổi chữ "Phần luận tự động chưa nối. Trang đang hiện lá số và các phép tính."; ghi trong `07` là phải bỏ khi có bài nền. Bằng chứng: `LUAN.chua` trong `vi.ts`; ghi ở `07` Phần 8.

Giai đoạn 5. Tên trang, lớp mã vào trang, chuẩn bị triển khai
- [x] V2b: Tên "Vấn Thiên Các" ở mọi chỗ; hai phương án biểu tượng kèm ảnh. Bằng chứng: `TEN_TRANG` (một dòng) trong `web/src/chu/vi.ts`, dùng ở metadata (tiêu đề, mẫu `%s · Vấn Thiên Các`), thanh đầu, chân trang, 404, trang lỗi, trang nhập mã, bản in, PNG, manifest, Open Graph; hai phương án `web/public/bieu-tuong/{a,b}/` (dựng bằng `scripts/bieu_tuong.mjs`, đang dùng a).
- [x] V2b: Lớp mã vào trang, có bộ kiểm; chạy được ở máy nhà bằng biến môi trường. Bằng chứng: `web/src/proxy.ts`, `web/src/lib/ma-vao.ts`, `/vao`, `POST /api/vao`; `kiem_hau_truong.mjs ma` 12/12 (máy chủ riêng với `MA_VAO_TRANG` sinh ngẫu nhiên lúc kiểm).
- [x] V2b: Script chép `engine/bat_tu` kèm kiểm SHA-256, chạy thử ở máy nhà. Bằng chứng: `web/scripts/chep_bo_tinh.mjs` (SHA-256 của zip với `NGUON.md`, từng tệp với zip; sửa thử một tệp thì dừng), `prebuild` trong `package.json`, `/bo-tinh/` trong `.gitignore`; `kiem_hau_truong.mjs chep` 1/1 (bản dựng gọi `nguon: ban-chep`).
- [x] V2b: Các bước triển khai dự kiến ghi vào `07` Phần 10. Không triển khai. Bằng chứng: `07` Phần 10 (hàm Python, Vercel Services dự phòng, biến môi trường, phép kiểm chạy lại); chưa chạy `vercel`, chưa tạo dự án.

Giai đoạn 6. Kiểm cuối và báo cáo
- [x] V2b: `scripts/kiem/kiem_hau_truong.mjs`. Bằng chứng: `web/scripts/kiem/kiem_hau_truong.mjs`, 109/109 đạt (28/11, bản dựng ở cổng 3100), gồm lớp mã vào trang và bản chép bộ tính.
- [x] V2b: Chạy lại toàn bộ Phần 5 của `07`; không phép kiểm nào tụt. Bằng chứng: bảng `07` Phần 5 (28/11): mọi bộ đạt như Việc 2, thêm WebKit; so điểm ảnh 13/18, hai ca 390 chọn Mệnh lệch 1–8/255 do ghép lớp, không phải lỗi trang (giải thích và ảnh ở `VIEC2B_BAO_CAO.md` Giai đoạn 6). Bộ ảnh bắt được tràn ngang 67 px ở thanh đầu khổ 390, đã sửa, bộ trợ năng nay kiểm tràn ở 390.
- [x] V2b: Bộ ảnh rút gọn (1440 và 390, ba theme). Bằng chứng: `web/scripts/kiem/chup_2b.mjs`, 66 ảnh `docs/thiet_ke/viec2b_anh/v2b_*.png` và `bieu_tuong_hai_phuong_an.png`, lá số giả, không tràn, không lỗi console.
- [x] V2b: `docs/thiet_ke/VIEC2B_BAO_CAO.md`. Bằng chứng: tệp đó, từng giai đoạn 0–6, chỗ lệch, "Cần dự án Bát Tự làm", "Cần người dùng quyết".
- [x] V2b: Cập nhật `07_BAN_GIAO_MA_WEB.md`, `THANH_PHAN.md`, `PLAN.md`. Bằng chứng: `07` viết lại Phần 1–11 cho Việc 2b; `THANH_PHAN.md` thêm `ChiaSe`, `GhiChuUngDung`, `NhapMa`, `DanhSachDaLap`, `XuongBan`, trang 404 và trang lỗi; `web/README.md`, `web/AGENTS.md` sửa theo.
- [x] V2b: Gộp `viec2b` vào `main`, đẩy lên kho riêng tư. Bằng chứng: commit gộp `a201ccb` trên `main`, đã đẩy `origin/main` và nhánh `viec2b`.
- [x] V2b: Báo người dùng kèm ảnh chính và hai phương án biểu tượng (không ghi mã vào trang). Bằng chứng: tin nhắn 28/11 kèm `bieu_tuong_hai_phuong_an.png`, `v2b_1440_am_chu.png`, `v2b_1440_sang_gio_ty.png`, `v2b_390_sang_nhap_loi.png`.

Phần mở rộng (sau Giai đoạn 6, mỗi giai đoạn một nhánh `viec2b-<tên>`)
- [x] V2b: Giai đoạn 7. Kiểm tự động trên GitHub Actions (Chromium và WebKit, chặn `BAT_TU_CA_MAU`, bộ đệm, dưới 8 phút; hướng dẫn bảo vệ nhánh).. Bằng chứng: `.github/workflows/kiem-web.yml`; lần chạy `46126326969` (7 phút 9 giây) và `46126924133` (7 phút 16 giây) trên nhánh `viec2b-ci` đều đạt; bước chặn `BAT_TU_CA_MAU`; hướng dẫn bảo vệ nhánh ở `VIEC2B_BAO_CAO.md` Giai đoạn 7.
- [x] V2b: Giai đoạn 8. In và PDF (bản gọn theo điều chỉnh 28/11). Bằng chứng: `web/src/styles/in.css`, `web/src/lib/in.ts`, ô "Ẩn tên khi in và tải"; `web/scripts/kiem/kiem_in.mjs` đạt hết (hai môn × ba theme, ẩn tên, Bát tự chưa có bài); mục Giai đoạn 8 trong `VIEC2B_BAO_CAO.md`.
- [-] V2b: Giai đoạn 9. Khung bài nền và tab "Xem căn cứ" cho Tử Vi (`src/lib/luan/`, `luan/goi/DINH_DANG.md`, gói mẫu, kiểm hai chiều). Hoãn, theo điều chỉnh 28/11 trong `YEU_CAU_VIEC2B.md`.
- [-] V2b: Giai đoạn 10. Trang Phương pháp (nháp). Hoãn, theo điều chỉnh 28/11 trong `YEU_CAU_VIEC2B.md`.
- [-] V2b: Giai đoạn 11. Hiệu năng (đo, sửa, bảng trước và sau). Hoãn, theo điều chỉnh 28/11 trong `YEU_CAU_VIEC2B.md`.

## Đợt 1 sau bàn giao (Antigravity, từ 29/11/2026)

- [x] WP11 (nhận `web/`): chạy lại Phần 2 và Phần 5 của `07` trên máy làm việc (build 14,18s, eslint 28,43s, tsc 5,40s; 15/15 phép kiểm Phần 5 khớp Việc 2b). Xác nhận `main` tại `9268353` sạch, các nhánh cũ đã gộp đủ. Báo cáo ở `docs/chuyen_giao/BAO_CAO_NHAN_VIEC.md`.
- [x] WP10 (sao lưu `tuvi_kb.sqlite`): tạo `tuvi-kb/scripts/sao_luu.py` (SQLite Backup API, SHA-256, `quick_check`, giữ 10 bản), tạo bản sao đầu tiên trước Pha 3A. Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP10.md`.
- [x] WP2 (chuẩn chữ chạy được `luan/`): tạo cấu trúc `luan/`, `chu_de.json` (14 chủ đề), `tu_dien_thay.yaml` (74 mục + 38 cụm nhạy cảm), `cau_noi.yaml` (36 câu nối), `lint_chu.py` và `test_lint_chu.py` (6/6 câu "Trước" bị chặn, 5/5 câu "Sau" đạt). Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP2.md`.
- [x] WP0 (Pha 3A đợt chạy 29/11): hoàn tất `doc 17` 5/5 (`+2.336` luật, `tvdsl = 78,2%`), chạy xong API `d4866_07..08` và nạp `d4866_07` (`+521` luật, `tvdsl = 84,5%`). Tổng DB `26.045` luật (`85/266` shards, `12` sách 100%). Tạm giữ `d4866_08` (`2,8%` `tvdsl`) và dừng mở rộng Đợt B theo ngưỡng `< 75%` để ưu tiên WP1, WP4, WP5. Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP0.md` và `D:\AI AGENTS\Daily chat\Claude.md`.
- [x] WP1 (soát độ trung thành luật): thêm `rules.status` và bảng `rule_audit`; chạy `20_kiem_trung_thanh.py` trên `26.045` luật; soát người 200 luật phân tầng (`163 ok`, `31 can_sua`, `6 sai`, ước lượng lỗi chung toàn DB `13,97%` > 10%, `sai` hẳn `2,97%`); đo 100 luật Swarm v1 (`tvdsl` 15% trước và sau `19`). Chạm ngưỡng dừng `> 10%` và báo trong `docs/chuyen_giao/BAO_CAO_WP1.md`.
- [x] WP4 (bộ ca chuẩn): sinh 50 lá số giả Tử Vi (`dac_trung_50.json`, 50/50 qua `tvdsl.Chart`), rút `ca_sach.json` (31 ca sách, 172 ý, soát 10/10 ca khớp), viết `cham.py`, sinh 50 lá số giả Bát tự qua `bazi_calc.py` + `phieu_may.py`. Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP4.md`.
- [x] Chốt D7 (29/11/2026): chia 2 phái cho cả an sao và luận giải là Nam phái (Tam hợp) và Phi Tinh Tứ Hóa (Bắc phái); v1 chỉ tập trung Nam phái, gắn sẵn trường `phai: nam_phai` trong dữ liệu luận (`luan/`) để mở khóa Phi Tinh ở v1.1.
- [x] WP5 (lát mỏng cung Mệnh, 29/11/2026): gom 4.399 luật sạch -> 2.791 `y_luan` (0/100 gom nhầm); hoàn thiện và vá cứng WP5b: tách đủ **144 đoạn lõi** (`120` chính tinh + `24` Vô Chính Diệu đúng cặp đối cung) + `193` câu bổ sung sạch (sau lọc 7 mảnh cụt), vá `don_thu`, `min_count`, `EXCEPTION` xuyên chủ đề, chống lặp từ nối ở `viet.py`; `lint_chu.py` 0 lỗi chặn; chạy `bo_luan.py` & `cham.py` trên 50 lá số giả đạt `50/50` ở cả 7 cổng; soát 50 câu ngẫu nhiên đạt `48/50 dat` (TB `4,56/5`, min `4`); xuất 5 mẫu HTML 2 cột và cập nhật `docs/chuyen_giao/BAO_CAO_WP5.md`. Chờ người dùng duyệt trước khi mở Đợt 2.
- [x] WP3 (soát và chuẩn hóa tiếng Việt toàn dự án, 29/11/2026): viết `luan/chung/SOAT_CHU_GIAO_DIEN.md`; cập nhật `03`, `05` (đổi `Nói thẳng / Có điều kiện / Xu hướng` → `Rõ nét / Tùy điều kiện / Xu hướng`, ẩn nhãn kỹ thuật khỏi bài đọc, thống nhất `Tử Vi` & `Bát Tự`); chuẩn hóa `cau_noi.yaml`, `lint_chu.py`, `viet.py` (chỉ nối khi cùng chủ đề), `xuat_mau_html_menh.py`, `web/src/chu/vi.ts`, `phan-tich.tsx` và 6 tệp `web/src/`; kiểm lại `lint_chu.py` (`chan=0`), `cham.py` (`50/50`, `217–429` chữ, TB `342,2`), `build`/`tsc`/`eslint`, `kiem_tuong_tac_tu_vi` (`45/45`), `kiem_tuong_tac_bat_tu` (`55/55`), `kiem_in` (đạt hết). Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP3.md`.
- [x] WP6 (Pha 4 đầy đủ 12 cung Tử Vi & Chương Tổng quan, 03/12/2026 21:10 +07:00): gom 5.472 luật cho 11 cung còn lại thành 4.748 `y_luan` (toàn 12 cung: 8.973 luật → 7.539 `y_luan`, 0/25 gom nhầm); hoàn tất 1.728 đoạn lõi (`144` × 12 cung) + 1.495 câu bổ sung (trong đó 4 cung cuối `tu_tuc`, `phu_mau`, `huynh_de`, `no_boc` tạo nháp trên Gemini Pro web rồi Antigravity soát độc lập, cộng 4 đợt thanh lọc toàn 11 cung); siết `tu_dien_thay.yaml` + `cau_noi.yaml`, vá ghép `chon.py` & `viet.py`; `24/24` YAML đạt `lint_chu chan=0`; `12/12` cung lẻ + hồi quy `menh` + toàn bài 13 chương (`chay_cham_12_cung.py`, `2.530–3.447` chữ, TB `2.994,5`) đạt `50/50` ở cả 7 cổng; soát độc lập 50 câu 5 vòng (v4 `43/50`, TB `3,76`; v5 cuối `37/50`, 11 cung mới+TQ `36/46`); xuất 5 mẫu HTML 12 cung tại `luan/tu_vi/kiem/mau_12_cung/`; để phần Đại hạn/Lưu niên (1.534 luật hạn trong KB) sang v1.1. Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP6.md`.
- [x] WP7 (Gói dữ liệu Tử Vi & Bộ luận nền TypeScript trên web, 03/12/2026 21:56 +07:00): tạo `luan/tu_vi/ghep/xuat_goi.py` xuất `luan/goi/tu_vi/v1/` (1.495 `y_luan`, 1.728 đoạn lõi, 1.495 câu bổ sung, 12 tệp `can_cu/` = 4.128 luật, 50 vector = 650 chương, `lint_chan=0`, SHA-256 15/15 tệp); viết bộ luận nền TS `web/src/lib/luan/tu-vi/` khớp **50/50 vector từng byte** (`kiem_khop_luan.mjs`, TB 17,9 ms, max 35,4 ms, 100% `can_cu_ids`), thêm `chep_goi_luan.mjs` vào `prebuild` và CI GitHub; nối vào `TrangTuVi.tsx`, `phan-tich.tsx`, `vi.ts`, `site.css` kèm tải lười "Căn cứ sách"; đạt sạch `tsc`, `eslint`, `build`, quét riêng tư (`0` rò rỉ), `kiem_tuong_tac_tu_vi` (`45/45`), `kiem_tro_nang` (`0` lỗi), `kiem_hau_truong` (`109/109`), `kiem_tuong_phan` (`87/87` cặp & 19 trang × 3 theme), `kiem_in` (`28` trang Tử Vi). Đặc tả ở `docs/thiet_ke/YEU_CAU_VIEC_BO_LUAN.md` và báo cáo ở `docs/chuyen_giao/BAO_CAO_WP7.md`.
- [x] Tinh gọn bộ bàn giao & lưu mốc Git (04/12/2026 18:07 +07:00): lưu 3 commit `WP0–WP7` (`9c37b41`, `6693658`, `c12c1c7`) và đẩy lên `origin/main`; cập nhật `AGENTS.md`, `CLAUDE.md`, `docs/BAN_GIAO.md`, `00_DOC_TRUOC.md`, `02_QUY_TAC_VAN_HANH.md`, `PLAN.md` về chế độ một tác tử Antigravity làm việc trực tiếp với người dùng.
- [x] Mở nhánh giao diện thay thế `alt-thien-ban` (04/12/2026 18:45 +07:00): đối chiếu 51 công cụ của `tuvivansu.com`, người dùng chốt **Mức 3** (`Tử Vi`, `Bát Tự`, `Lịch vạn niên`, `Chọn ngày tốt`, `Xem tuổi nhanh`, `Hồ sơ`, `Phương pháp`, bỏ 20 mục SEO/phương Tây/giải trí); thêm `Van thien cac demo2.html` vào `.gitignore`; viết đặc tả `docs/thiet_ke/YEU_CAU_ALT_THIEN_BAN.md`, cập nhật `docs/BAN_GIAO.md`, đẩy `main` và tạo nhánh riêng `alt-thien-ban` (`origin/alt-thien-ban`).
- [x] Việc 1 — Nâng cấp giao diện 4 phần Hướng 2 & dọn chữ `web/` (04/12/2026 19:28 +07:00, nhánh `viec1-giao-dien` gộp về `main`): dựng lại PA4 qua `dung_pa4.mjs` + `chep_css_pa4.mjs`, cập nhật `pa4_{theme,o}.css`, `pa4_o.js`, `pa4.html`, `LaSo.tsx`, `TrangTuVi.tsx`, `phan-tich.tsx`, `BanTuTru.tsx`, `KhoiNguHanh.tsx`, `KhungLuan.tsx`, `TrangBatTu.tsx`, `LapLaSo.tsx`, `TrangChu.tsx`, `ThanhDau.tsx`, `phuong-phap/page.tsx`, `vi.ts`, `ho-so.ts`, `next.config.ts`, `site.css`, `bat-tu.css`; kiểm sạch `lint_chu`, `tsc`, `eslint`, `build`, `kiem_khop_luan`, `kiem_khop`, `kiem_doi`, `kiem_can_cu`, `kiem_hau_truong` (`110/110`), `kiem_tuong_tac_tu_vi` (Chromium + WebKit `45/45`), `kiem_tuong_tac_bat_tu` (Chromium + WebKit `55/55`), `kiem_tro_nang` (Chromium + WebKit), `kiem_la_so_tu_vi`, `so_tu_vi` (`18/18`), `kiem_tuong_phan` (`87/87` × 3), `kiem_duong_noi` (`105/105`), `kiem_in`, chụp 67 ảnh tại `docs/thiet_ke/viec1_anh/`, `0` rò rỉ `3_ca_mau` trong `.next`. Báo cáo ở `docs/thiet_ke/VIEC1_GIAO_DIEN_BAO_CAO.md`.
- [x] Mục 9.2 — Gọt diễn đạt kho lời Tử Vi & đồng bộ gói `luan/goi/tu_vi/v1/` (04/12/2026 19:53 +07:00, nhánh `muc9-2-got-loi-tu-vi` gộp về `main`): sửa 4 mẫu câu người dùng chỉ định và lưu `luan/chung/vi_du_nguoi_dung.yaml`; thay `"Đổi lại,"`, `"Bù lại,"`, `"Nhưng đổi lại,"` trong `luan/chung/cau_noi.yaml` bằng liên từ chuyển ý nhượng bộ trung tính; mở rộng lọc mâu thuẫn 3 trục (nhân số, tích lũy/giàu–nghèo, thừa kế) + chống lặp liên từ đồng bộ `chon.{py,ts}` và `viet.{py,ts}`; tạo `got_loi_muc9_2.py` rà 24 tệp YAML (dọn 101 cụm lặp/ghép máy WP6, bỏ 131 tiền tố giới tính thừa khi đã có `op=="gioi"`, sửa 12 mục `soat_50`, mềm hóa 14 đoạn sinh đẻ cổ, loại 1 mục nhạy cảm con ngoài hôn nhân) và khóa 13 từ cấm vào `tu_dien_thay.yaml`. Kiểm sạch `lint_chu` (`chan=0` trên 24 YAML + `cau_noi.yaml` + `vi.ts`), `test_lint_chu.py`, `chay_cham_menh.py` (`50/50`), `chay_cham_12_cung.py` (`50/50`, `2502..2960.1..3439` chữ), cập nhật 5 HTML mẫu, xuất `luan/goi/tu_vi/v1/` (`1.494` ý, `1.728` lõi, `1.494` bổ sung, SHA-256 `mo_ta.json` `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D`), `kiem_khop_luan.mjs` khớp `50/50` vector (TB `14,6 ms`), `tsc`/`eslint`/`next build`, `kiem_tuong_tac_tu_vi` (`45/45`) và `kiem_in` (`29` trang Tử Vi).
- [x] WP12 — Nâng skill Bát Tự R12.2 → R12.3 & đồng bộ website (05/12/2026 17:58 +07:00, nhánh `wp12-r12-3` gộp về `main`): dựng bản R12.3 trong `BAT_TU_WORKSPACE\08_R11_CLAUDE\3_PHAT_TRIEN\build_R12.3\` (gồm `A1–A8, A10, A11` và `HOP_DONG_PHIEU.md` `1.0` cho `18` khóa `phieu.json`, `15` khóa `phieu_may.json`, `150` thẻ, `48` mẫu vận, `5` thẻ `TY-01..04, TY-09` không ủng hộ ngoài mẫu), đóng gói `LUAN_BAT_TU_R12.3_CLAUDE_2026-12-05.zip` (SHA-256 `EEBCC9E39BE8BE8D549ED0F474A5694C015A3EB70108618213283CB5E4B318A6`), phát hành tách riêng sang `goi_bat_tu/` + `engine/bat_tu/` ở commit `32f5824`; chạy `A9` bài R12.3 thật cho lá số giả `12/08/1994 07:20` nữ (`kiem_phieu 2.1` `0` lỗi/`0` nhắc, `kiem_bai 2.1` `0` lỗi); cập nhật `phieu.ts`, `doi.ts`, `can-cu.ts`, `KhungLuan.tsx`, `kiem_khop.mjs` (`4/4` lá số giả & `7/7` khi bật cờ nhà), `kiem_doi.mjs` (`0` thiếu trên mẫu R12.3 + `3/3` R12.0), `kiem_can_cu.mjs` (`112/112 = 100%` trên mẫu R12.3), `tsc`/`eslint`/`next build` sạch (`.next` xóa dựng mới `0` rò rỉ), `kiem_tuong_tac_bat_tu` (`55/55`), `kiem_hau_truong` (`110/110`) và `kiem_in` (đạt 100%). Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP12.md`.
- [x] WP8.1 & Audit Ngôn ngữ Lý thuyết Bát Tự (05/12/2026 19:53 +07:00, nhánh `wp8-bat-tu-nen`): hoàn tất lát mỏng `120` đoạn lõi `luan/bat_tu/loi/nhat_chu_nguyet_lenh.yaml` và viết lại toàn bộ theo 8 phản hồi của người dùng + rà soát độc lập (`lint_chu` `chan=0`, `120/120`, `5` bài mẫu HTML + `20` câu trích ở `3dbaaf8`); đồng thời kiểm toán toàn diện ngôn ngữ, ngữ pháp, hành văn và đối chiếu `16` tài liệu gốc `09_SOURCE_CORPUS\` trên toàn gói `R12.3` (`137/150` thẻ `co_so_the.json` chưa hoàn chỉnh câu, `115/120` Điều Hầu `SOURCE_PENDING` với `55` dòng giọng kiếm hiệp và `50` dòng khí hậu cực đoan, `9/9` tệp `evidence/` bê nguyên dịch máy QuickViet, mâu thuẫn nội bộ `engine/02` vs `engine/07`). Báo cáo đầy đủ tại `docs/chuyen_giao/BAO_CAO_AUDIT_NGON_NGU_BAT_TU.md` và `BAT_TU_WORKSPACE\03_HANDOFF\AUDIT_NGON_NGU_LY_THUYET_R12_3_2026-12-05.md`.
- [x] Nâng skill & cơ sở tri thức Bát Tự R12.3 → R12.4 (dọn sạch ngôn ngữ) & đồng bộ website (05/12/2026, nhánh `wp8-bat-tu-nen`, chuẩn bị `WP8.2`): xây bản sạch tại `BAT_TU_WORKSPACE\08_R11_CLAUDE\3_PHAT_TRIEN\build_R12.4\`, sửa `tong_hop_the.py` / `sinh_the_md.py`, viết lại đủ `150` thẻ lời đời thường và dọn `120` dòng Điều Hậu (`DH-001..DH-120`), làm sạch `SKILL.md` + `engine/01..08` + `domains/01..09` + `15` tệp `references/` + `calendar/` + lời dẫn ngoài khối trích của `9` tệp `evidence/SOURCE_*.md` (giữ nguyên SHA-256 `103/103` khối trích gốc), nâng `bazi_calc.py` (`1.4`), `phieu_may.py` (`1.3`), `kiem_phieu.py` (`2.2`), `kiem_bai.py` (`2.2`) giữ nguyên hợp đồng `1.0`; qua rà soát độc lập từ subagent `research` và đóng gói `LUAN_BAT_TU_R12.4_2026-12-05.zip` (SHA-256 `653292E1E9D96C92B89C0E281E7B3BB5795A1379559FE48E61A57C8C2E2815EC`), phát hành riêng sang `engine/bat_tu/` + `goi_bat_tu/` (`5753a5a`, `f07d06a`); đồng bộ `doi.ts`, `KhungLuan.tsx`, `vi.ts`, `kiem_doi.mjs`, `kiem_hau_truong.mjs` (tương thích ngược `R12.0`–`R12.4`), biên tập sạch `bat-tu-mau` (`kiem_phieu` `0` lỗi/`0` nhắc, `kiem_bai` `0` lỗi), `chep_bo_tinh` (`653292e1`), `dung_mau`, `sinh_la_so_gia_bat_tu` (`50/50`), `kiem_can_cu` (`112/112`), `tsc`/`eslint`/`next build`, `kiem_khop` (`4/4` & `7/7`), `kiem_tuong_tac_bat_tu`, `kiem_hau_truong` (`110/110`), `kiem_in`, quét `.next` (`470` tệp, `0` rò rỉ). Báo cáo ở `docs/chuyen_giao/BAO_CAO_R12_4.md`.
- [x] WP8.2 & WP8.3 — Bộ luận nền Bát Tự v1 & bỏ hẳn `ChuaCo` (WP11) (06/12/2026 17:45 +07:00, nhánh `wp8-bat-tu-nen` gộp cục bộ về `main`): hoàn tất `WP8.2a` (`f1094d8`), `WP8.2b` (`b2d2f7d`: `cham.py` `50/50` đạt 10/10 cổng, chip `96,61%–100%`, soát 50 câu vòng 2 `50/50` TB `4,44/5`), `WP8.3a` (`77173e4`: `bat_tu/v1/` SHA-256 `bf9b741b...`, TS vs Python `50/50` khớp từng byte TB `6,86 ms` gắn CI), và `WP8.3b` (nối `/api/bat-tu/bai` trả `nen`, xóa `ChuaCo`, thêm nút **"Bài sâu" / "Bài nền"**, `flex:none` ở `site.css` sửa `.tabs` `390px`, `tsc`/`eslint`/`next build`, `kiem_khop` `4/4` & `7/7`, `kiem_tuong_tac_bat_tu` `66/66` Chromium & WebKit, `kiem_tuong_tac_tu_vi` `45/45`, `kiem_tro_nang` `0` lỗi, `kiem_tuong_phan` `87/87` × 3, `kiem_in` 17 trang nền + 26/29 trang sâu, `kiem_hau_truong` `110/110`, quét riêng tư `0` rò rỉ, ảnh `docs/thiet_ke/wp8_anh/`). Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP8.md`.
- [x] WP12 Nhóm B (`R12.5`) & WP9 — Đường AI Bát Tự tách bước + Hỏi AI thật (06/12/2026 22:05 +07:00, nhánh `wp9-duong-ai-bat-tu` gộp cục bộ về `main`, chờ đồng bộ `alt-thien-ban` trước khi push `D8`): người dùng chốt `D5` dùng Gemini API miễn phí (`$0`); dựng `R12.5` trong `build_R12.5/` (`86` tệp, SHA-256 `D1F913534DC02D148A04B7872C0248A6B5AEF32E0594E44C3FAB65A679E4ADB3`), phát hành tách riêng tại commit `ff7431a`; chạy đo `chay_do_wp9.py` trên 3 lá số giả (`CA_GIA_1..3` qua `gemini-3.5-flash-lite`) đạt `3/3` `0` lỗi `kiem_phieu` & `kiem_bai`, `api_tb_s = 146,98s`, `tokens_tb = 405.069`, qua cổng lần đầu `69,7%`, chip sáng `98,9%–100%`, `B4` `0` vết PII; nối bài luận AI tách bước (`/api/bat-tu/bai` `GET`/`POST`, `web/api/bat_tu.py`, `.luu-ai/` trong `.gitignore`) và `/api/hoi-ai` thật cho cả Bát Tự lẫn Tử Vi; kiểm đạt `lint_chu chan=0`, `tsc`, `eslint`, `next build` `0` cảnh báo, `kiem_khop_luan` `50/50` × 2, `kiem_khop` `4/4` & `7/7`, `kiem_hau_truong` `112/112`, `kiem_tuong_tac_tu_vi` `45/45`, `kiem_tuong_tac_bat_tu` `67/67` (Chromium + WebKit), `kiem_tro_nang` `0` lỗi, `kiem_tuong_phan` `87/87` × 3, `kiem_in` đạt hết, quét `0` vết PII/khóa API; ghi đề xuất kiến trúc Step-Tick Serverless cho Vercel Hobby 60s tại `docs/chuyen_giao/BAO_CAO_WP9.md`.
- [x] Đồng bộ `WP9/R12.5` + Step-Tick Serverless Vercel (`D8`), xuất HTML standalone & đẩy GitHub (06/12/2026 22:50 +07:00): dựng `web/vercel.json`, cầu nối `chay-py.ts`, `/api/bat-tu/buoc` (`maxDuration = 60`, allowlist tệp `buoc/`, lưu khóa băm `hh-ai-bt:<mã>` ở `localStorage`, `$0` không cần DB ngoài) trên `main` (`97ac0ca`); đồng bộ trọn vẹn `R12.5` + `WP9` + `D8` sang `alt-thien-ban` (giữ nguyên Khai Môn Vòng 3.5c, Popover 37 sao, Chép cho AI, bố cục dọc `1240px`); xuất tệp HTML độc lập tự chứa `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` trên nhánh `alt-thien-ban`; viết hướng dẫn triển khai `docs/chuyen_giao/HUONG_DAN_VERCEL_D8.md`, quét sạch bảo mật/PII (`0` vết) và đẩy cả `main` lẫn `alt-thien-ban` lên `origin`.
- [x] Đợt 1 — Chuẩn hóa giao diện, khung Tab 100% & bố cục dàn chữ theo Ouranic (07/12/2026 00:48 +07:00, nhánh `dot1-giao-dien-ouranic` gộp về `main` và đẩy lên Vercel): đối chiếu trực tiếp với ảnh Ouranic (`07_`, `11_`) và ảnh người dùng ở khổ `2048px` CSS (`docs/thiet_ke/KE_HOACH_DOT1_CHUAN_OURANIC.md`); bỏ ngắt dòng cưỡng bức `.tabs-hang` và khôi phục hộp `.tabs` nền xám bo góc trải kín `100%` chiều ngang cột phải trên cả Tử Vi lẫn Bát Tự; gỡ bỏ toàn bộ trần `max-width: 760px` / `28ch`–`30ch` trên `.bt-vb`, `.bt-nen-hang`, `.bt-nen-ghi`, `.bt-dang`, `.bt-loi`, `.bt-le`, `.ttl` và dàn ngang thanh `.bt-nen-hang`; cấu trúc lại `phan-tich.tsx` (3 thẻ ngang `.three` + 2 đoạn liền mạch in đậm câu đầu + khối `.one` vạch dọc trái, bỏ in đúp `cau_mo` và bỏ băm câu lẻ 1 dòng) và `KhungLuan.tsx` + `khop.{py,ts}` + `viet.{py,ts}` (xóa sạch cụm lộ máy `"cách máy ứng viên"`, viết mới 2 đoạn mở bài đầy đặn, gộp đoạn ngắn liên tiếp giữ nguyên `maK` căn cứ); xuất lại `bat_tu/v1/` đạt `cham.py` `50/50` (10/10 cổng), `kiem_khop_luan` Tử Vi `50/50` & Bát Tự `50/50`, `tsc`/`eslint`/`next build` `0` lỗi, `kiem_tuong_tac_tu_vi` `45/45`, `kiem_tuong_tac_bat_tu` `67/67`, `kiem_tro_nang` `0` lỗi, `kiem_tuong_phan` `87/87` × 3 và kiểm mắt 4 ảnh `2048px`.
- [x] Đợt 1b — Kiểm toán trải nghiệm thực & chuẩn hóa responsive đa thiết bị trên cả hai website (`main` & `alt-thien-ban`) + tệp độc lập (07/12/2026 01:50 +07:00, nhánh `dot1b-audit-responsive` gộp về `main` và đồng bộ `alt-thien-ban`): chạy 846 phép đo hình học tự động trên 7 khổ màn hình (`360×800`, `390×844`, `768×1024`, `1024×768`, `1280×800`, `1440×900`, `2048×1100`) × 3 theme (`sang`, `am`, `toi`) kết hợp kiểm mắt 95 ảnh; vá dứt điểm toàn bộ lỗi tràn ngang (`main`: `68 → 0` ca, `alt`: `117 → 0` ca, `standalone`: `66 → 0` ca) và cắt mất nút điều hướng ở `768px`/`1024px` (`clippedTotal`: `819 → 0`); gom gọn thanh `.top` điện thoại trên `main` từ 3 tầng (`171px`) xuống 2 tầng (`121px`), thu gọn `Hỏi AI` (`.ai2`) dùng `100dvh` để ô nhập hiện ngay màn đầu điện thoại, căn lại thẻ `.three`, bổ sung `@fontsource/fraunces/800.css` (giữ `so_tu_vi.mjs` khớp `18/18`), xóa mã nội bộ `ma_nhom_loi` trong `Dữ kiện đã khóa` (`bat_tu/v1` `vector.json` SHA-256 `0cb494e0...`); trên `alt-thien-ban` và `alt_thien_ban_standalone.html` đồng bộ trọn bố cục dàn đoạn Đợt 1, khôi phục `backdrop-filter` thanh đầu, neo `PopoverSao` theo cuộn trang (`drift: 220px → 0px`), sửa cỡ chữ `.vcd` mobile, sửa cắt chữ tâm Thiên Bàn & nút PNG Bát Tự ở `360px`, bỏ đè 2 thanh sticky và định vị động `Tuần/Triệt` + tia Tam hợp ở mọi khổ màn hình. Đạt `100%` `tsc`, `eslint`, `next build`, `kiem_khop_luan` `50/50` × 2, `kiem_tuong_tac_tu_vi`, `kiem_tuong_tac_bat_tu`, `kiem_cong_cu_muc3`, `kiem_tro_nang`, `kiem_tuong_phan`, `kiem_hau_truong`, `so_tu_vi` (`18/18`).
- [x] Vá nóng lỗi kẹt trạng thái AI & quá hạn chờ Bát Tự trên Vercel (07/12/2026 02:30 +07:00, commit `b25a420` trên `main` và `2e67894` trên `alt-thien-ban`): gỡ cơ chế tự chiếm quyền màn hình từ `localStorage` (`hh-ai-bt:<mã>`) khi mở lại/chuyển tab Bát Tự để luôn mở thẳng **Bài nền** 11 tab (`< 25 ms`); bổ sung nút chuyển `Tiến độ AI | Bài nền` + nút `Đọc bài nền trong lúc chờ` / `Tạm dừng · Quay về bài nền` và tự rơi về Bài nền kèm thông báo rõ nếu bước AI gặp lỗi; bên Python (`web/api/bat_tu.py`) chuyển model mặc định sang `gemini-3.5-flash-lite,gemini-3.1-flash-lite` (bước `b1a` trên Vercel hạ từ quá hạn `55,7s` xuống `7,2s`, `b1b` còn `22,0s`), tách mã lỗi `LoiAi` khỏi `CAU_LOI` bộ tính, và thêm `luan/goi/** -text` vào `.gitattributes`. Kiểm đạt `kiem_tuong_tac_bat_tu.mjs` (`71/71` Chromium & WebKit trên `main`, `79/79` trên `alt-thien-ban`) và xác nhận chạy thật `b1a` + `b1b` trên `https://vanthiencac.vercel.app`.
- [x] Chốt kiến trúc một nhánh chính thức (07/12/2026 02:44 +07:00): đóng băng bản PA4 / Ouranic cũ sang nhánh lưu trữ `origin-archived` (`9f33e9b` trên GitHub), hợp nhất `alt-thien-ban` (`2e67894`) lên làm `main` chính thức của Vấn Thiên Các (triển khai tự động lên `https://vanthiencac.vercel.app`), dọn bỏ worktree phụ `VanThienCac-alt` và cập nhật `docs/BAN_GIAO.md`; chờ người dùng chốt phong cách Re-design thoát bóng `tuvivansu`.
- [x] Vòng 4 — Đại tu Hệ màu 2 Chế độ, Định danh Đầu trang & Cải tổ 4 Tầng Trang Bát Tự + Đọc liền mạch (07/12/2026 04:06 +07:00, nhánh `main`, 4 commit cục bộ):
  - **Đợt 1 (`3600806`):** Loại bỏ hoàn toàn theme `"am"`, chỉ giữ `"sang"` và `"toi"` với nút bật/tắt 1 chạm `.thm-b`; tinh chỉnh nền Sáng dịu mắt (`--bg: #F3F0EA`, `--bg-2: #EAE4D8`, `--card: #FCFBF8`, `--util-bg: #F8F6F1`, `--hero-bg: #F5EFE3`, `--grid-line`, `--card-sheen`), chuyển phân khu `.alt-sec-alt` sang gradient mềm không viền cắt ngang và căn giữa `.alt-sec-head`.
  - **Đợt 2 (`c63947c`):** Mở 2 tuyến riêng `/tu-vi` và `/bat-tu` (cập nhật `ThanhDau.tsx`, `TrangChu.tsx`, `TrangXemTuoi.tsx`; giữ `/lap-la-so` tương thích ngược); xây dựng `<DauTrang />` (`.alt-hero-band` dùng lưới CSS `64×64` không phụ thuộc URL ngoài, thẻ mẫu riêng cho 8 `loai`: Tử Vi 12 cung, Bát Tự 4 trụ, Cả hai, Lịch, Chọn ngày, Xem tuổi, Hồ sơ, Phương pháp) và cân lại bố cục ngang của `LapLaSo.tsx` (`max-width: 980px`).
  - **Đợt 3 (`35f5f82` + tinh chỉnh Vòng 4):** Tạo từ điển bình dân `web/src/lib/bat-tu/tu-dien.ts` (`lint_chu.py`: `chan=0`); nâng cấp `BanTuTru.tsx` sang thẻ sớ dọc liền mạch (chữ Quốc ngữ `Tinos` lớn + chữ Hán mờ giữ text node cho PDF + `<LinhThuCoDai />` + *Nạp âm* `@nhatnguyet/am-lich`); chỉnh `KhoiNguHanh.tsx` thẳng trục `84px` + hộp lưu ý chống hiểu nhầm bù màu/đồ hành; đặt `<TheChon />` có từ điển chạm ngay dưới `#ban`; tái cấu trúc `TrangBatTu.tsx` + `KhungLuan.tsx` + `KhoiKet.tsx` theo đúng 4 tầng (Tầng 1 Nhật chủ & Nét riêng lên đầu -> Tầng 2 Bàn Tứ Trụ + Từ điển chạm + Ngũ hành -> Tầng 3 Sách luận liền mạch 11 chương với Mục lục dính bên trái + công tắc `[Đọc liền mạch | Từng chương]`, hạ ngưỡng `@container luan (min-width: 740px)` giữ cột căn cứ sticky -> Tầng 4 `<ThuocVan />` gắn đầu Chương 10) + 2 khối kết cuối bài (`KhoiDucKet` 2 cột Nên làm / Cần lưu ý tránh / Trọng tâm năm và `PhuLucLapTru` `1–2–3–4` từ `phieu.json`), bảo toàn trang 1 PDF.
  - **Đợt 4 (Tử Vi & Nghiệm thu):** Đồng bộ chế độ đọc liền mạch 13 chương + Mục lục dính (`.tv-kieu`, `.tv-sach-grid.co-lien`) cho `TrangTuVi.tsx` / `phan-tich.tsx` / `alt-tu-vi.css`; vá tiêu điểm `Escape` Popover 37 sao cho WebKit (`TrangTuVi.tsx#207`), lớp chữ mẫu Hero `/tu-vi`, và pill/Hán tự mobile `390px` (`bat-tu.css`); kiểm sạch `tsc`, `eslint`, `next build` (26 route), `kiem_tuong_phan` (`87/87` × 2 + động), `kiem_duong_noi` (`70/70`), `kiem_la_so_tu_vi`, `kiem_tuong_tac_tu_vi` (`42/42` Chromium & WebKit), `kiem_tuong_tac_bat_tu` (`79/79` Chromium & WebKit), `kiem_cong_cu_muc3` (`22/22`), `kiem_tro_nang` (đạt hết), `kiem_hau_truong` (`111/111`), `kiem_in` (`29` tr. Tử Vi / `28` tr. Bát Tự / `17` tr. bài nền), `64` ảnh `chup_alt.mjs` (đã xóa ảnh `*_am_*`) kèm audit qua subagent, và `alt_thien_ban_standalone.html` (`3457.0 KB`, `0` lỗi ngoại tuyến). Báo cáo chi tiết tại Phần X của `docs/thiet_ke/ALT_THIEN_BAN_BAO_CAO.md`.
- [x] Vòng 5 — Tách riêng trọn vẹn `/tu-vi`, `/bat-tu`, `/ho-so` rộng `1240px`, xóa sổ `/lap-la-so` + `.kq-subwrap`, gắn Thanh công cụ lề phải & áp đúng bảng màu chuyển vùng Sáng (07/12/2026 09:22 +07:00, nhánh `main`):
  - **1) Bỏ hẳn trang gộp `/lap-la-so` & xóa sổ `ThanhKetQua.tsx` (`.kq-subwrap`):** Đổi nút bên phải trên `ThanhDau.tsx` thành nút viền mảnh `.alt-cta-vien` dẫn về `/ho-so` (*«Hồ sơ của tôi»*), bỏ hẳn nút đỏ đặc trên header; chuyển `KetQua.tsx` (`/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`) và `lap-la-so/page.tsx` thành cầu nối `location.replace` bảo toàn `#` và riêng tư không lộ tên lên URL.
  - **2) Ba trang độc lập `/tu-vi`, `/bat-tu`, `/ho-so` rộng đủ `1240px`:** Nâng `DauTrang.tsx` thành Hero lớn 2 cột `1240px` với thẻ mẫu đặc thù (*Lá mẫu 12 cung* có tia Tam phương qua thiên bàn, *Lá mẫu Bốn trụ*, *Hồ sơ mẫu*); tạo `DaiTuDienHoSo.tsx` (dải mỏng tự điền từ Hồ sơ) và `FormMonRieng.tsx` (`PhieuNhapTuVi` bo mềm `24px` 3 khu `壹/貳/參`, `PhieuNhapBatTu` ke góc chữ L lưới `3×2`, `PhieuTaoHoSo` trên `/ho-so`); hiển thị 4 phân vùng kết quả ngay bên dưới theo từng section `1240px` khoảng cách thoáng `62px–88px` kèm tờ sách luận `.kq-luan-sheet` (`#FBFAF8` viền đỉnh vàng) và `ThanhCongCuNoi.tsx` (viên thuốc dọc `[冊 · CÔNG CỤ]` neo sát lề phải + nút tròn `↑` + ngăn kéo trượt); khôi phục hiệu ứng cuộn thật (`use-reveal.ts` `threshold: 0`, bỏ `setTimeout` 2,2s làm tắt sớm animation).
  - **3) Bảng màu Sáng chuyển vùng & nghiệm thu toàn diện:** Áp đúng dải màu đá ngà `#F1EFEB` (`--bg`), trắng sữa `#FBFAF8` (`--card`), cát ấm tan biên `#EBE3D4` (`.kq-sec-alt` / `.alt-sec-alt`), quầng tơ vàng `.alt-dem-band` và chân trang lụa dệt `#F6ECD6 → #EADBBB` đính thoi `◇`. Kiểm đạt `tsc`, `eslint` (`0` lỗi, `0` cảnh báo), `next build` (`26` route), `kiem_khop_luan` Tử Vi `50/50` & Bát Tự `50/50`, `kiem_khop` `4/4`, `kiem_tuong_phan` (`87/87` × 2 tĩnh + `60/60` động Sáng/Tối), `kiem_tuong_tac_tu_vi` (`46/46` Chromium & WebKit), `kiem_tuong_tac_bat_tu` (`79/79` Chromium & WebKit), `kiem_cong_cu_muc3` (`22/22`), `kiem_tro_nang` (`0` vùng chạm `< 44px`, `0` tràn ngang ở `390px` & `720px` phóng `200%`), `kiem_duong_noi` (`70/70`), `kiem_la_so_tu_vi` (`100%`), `kiem_in` (`29` tr. Tử Vi / `26` tr. Bát Tự / `17` tr. bài nền), `kiem_hau_truong` (`111/111`), xuất lại `alt_thien_ban_standalone.html` (`3502,4 KB`, `8` màn × `2` khổ × `2` theme `0` tràn ngang, hiệu ứng cuộn `IntersectionObserver` & thanh công cụ nổi hoạt động ngoại tuyến `100%`), và giữ máy chủ chạy thật tại `http://localhost:3100`.
- [x] Vòng 6 — Thiết kế lại Bốn Trụ cổ điển (`BanTuTru.tsx`, `TrangBatTu.tsx`, `bat-tu.css`, `DauTrang.tsx`) (07/12/2026 10:26 +07:00, nhánh `main`):
  - **Phông chữ Hán tự chứa (`phong_han.mjs`, `fonts.css`):** Bổ sung 12 chữ Hán Thập Thần (`主比肩劫食神傷偏正七殺印`) vào `noto-serif-sc-han-500.woff2` (`108` chữ, `21.236` byte `< 30 KB`).
  - **Thẻ sớ Bốn Trụ vuông góc cổ điển (`BanTuTru.tsx`, `bat-tu.css`):** Gỡ hẳn khay viền bo tròn bao ngoài `.bt-ban` (chuyển `#lcol` về dải phẳng `--bg` `#F1EFEB`, đảo nhịp `#bt-chan-dung` và `#rc` sang `.kq-sec-alt` `#EBE3D4` giữ nguyên nền đặc `--bt-nen: var(--bg)` cho hào quang đường nối); dựng 4 thẻ sớ góc vuông `0px` có vạch ngang đỉnh vàng đồng `#B08034` + tán giấy ngà ấm từ đỉnh xuống (`Trụ ngày` vạch đỉnh chu sa `#9A2A1E` + vạch đáy vàng đồng); đặt huy hiệu viên thuốc Thập Thần đồng bộ cả 4 cột (chỉ `Nhật chủ` tô chu sa đặc, hạ nút `#taiM` sang viền mảnh + dòng tóm ngày giờ sinh `.bt-sinh-tom`) kèm ấn chữ Hán Thập Thần 2 chữ dọc góc phải trên (`偏/財`, `食/神`, `日/主`, `比/肩`); bỏ hoàn toàn hộp pastel bo tròn quanh Thiên Can / Địa Chi, chuyển sang khoang giấy ngà chia vạch mảnh với chữ `Tinos` `42px` căn giữa mang màu Ngũ hành + chữ Hán chìm `50px` bên phải + chạm khắc linh thú `36×36px` đặt cân dưới Địa Chi; xếp Tàng Can thành 1 hàng ngang ô vuông mảnh (`min-width: 660px`, tự chuyển 1 cột `>= 44×44px` trên di động `390px`) giữ 4 trụ bằng chiều cao tuyệt đối, bên dưới là *Nạp âm* in nghiêng và chú thích *Trường sinh / Không vong / Dịch Mã* tiết chế. Đồng bộ thẻ mẫu `LÁ MẪU · BỐN TRỤ` trên Hero `/bat-tu` (`DauTrang.tsx`, `alt.css`).
  - **Nghiệm thu & xuất bản:** Đạt `tsc` & `eslint` (`0` lỗi), `next build` (`26` route), `kiem_hau_truong b1,b8,b9,tn` (`17/17`), `kiem_tuong_phan dong` (`87/87` × 2 + `60/60` động), `kiem_duong_noi` (`70/70`), `kiem_tuong_tac_bat_tu` (`79/79` Chromium & WebKit), `kiem_tro_nang` (`0` vùng chạm `< 44px`, `0` tràn ngang), `kiem_in` (`29`/`26`/`17` trang, trang 1 Bát Tự đủ `甲戌壬申庚午辰`), cập nhật `alt_thien_ban_standalone.html` (`3.510,1 KB`) và bật sẵn `http://localhost:3100`.
- [x] Vòng 7 — Tối ưu chống méo đa thiết bị & màn hình xoay dọc (`320px` → `1440px`), thiết kế lại `Lá mẫu 12 cung` Tử Vi & nâng cấp toàn diện Hero + thân trang các công cụ (`Chọn ngày tốt`, `Xem tuổi`, `Lịch vạn niên`, `Hồ sơ`, `Phương pháp`) (07/12/2026 11:41 +07:00, nhánh `main`):
  - **Thiết kế lại `LÁ MẪU · MƯỜI HAI CUNG` trên Hero `/tu-vi` (`DauTrang.tsx`, `alt.css`) & `MinhHoa4x4` trên Trang chủ (`TrangChu.tsx`):** Thay khung ô xám bo tròn và nét gạch thô đè chữ bằng Địa bàn `4×4` góc vuông viền vàng đồng, đủ `12` cung an chuẩn cách *Tử Phủ đồng cung tại Dần* tô đúng `5` màu Ngũ hành, tia tơ mảnh `vector-effect="non-scaling-stroke"` (`1,2px` / `1,05px`) kèm hạt ngọc neo góc đi hoàn toàn phía sau bảng hiệu trung tâm `Tử Phủ triều viên` (`0%` cắt ngang chữ).
  - **Nâng cấp Hero 2 cột & thân trang các công cụ (`TrangChonNgayTot.tsx`, `TrangXemTuoi.tsx`, `TrangLichVanNien.tsx`, `phuong-phap/page.tsx`, `SapCo.tsx`):** Bổ sung tiêu đề hai sắc thái, dải điểm nhấn, nút điều hướng nhanh và 5 thẻ minh họa cổ điển riêng biệt (*Bàn Trạch Nhật 6 việc `開囍土宅行契` + 12 Trực*, *Niên giám Hoa giáp* gắn linh thú khắc gỗ `<LinhThuCoDai />` cập nhật trực tiếp theo tuổi đang chọn, *Tờ lịch đại tự hôm nay*, *Sổ mệnh lưu cục bộ*, *Tàng thư đối chiếu* cập nhật `R12.5`); nâng bàn lọc lên khung sớ ke góc vàng đồng `.alt-so-panel` và thẻ ngày chọn việc sang bố cục 2 phần có lịch xé bên trái.
  - **Chống méo bề ngang hẹp & màn hình xoay dọc (`alt.css`, `bat-tu.css`, `alt-tu-vi.css`):** Giữ Hero 2 cột cân xứng ở khổ màn dọc `880px–1080px` (`900px`, `950px`, `1024px`, `1080×1920`), căn trục giữa đồng bộ ở `540px–879px` xóa sạch khoảng trống lệch phải, khóa trần chiều cao `.alt-hero` (`min(..., 760px)`), cố định tỉ lệ `aspect-ratio: 1000/150` cho cung Mặt Trời Bézier, chia thước Đại vận `2×5` ở `560px–959px`, căn giữa dọc ô Tàng Can ở `521px–879px`, khóa phẳng đường gióng 4 trụ & tự ngắt dòng nút dài ở khổ siêu hẹp `320px`.
  - **Nghiệm thu & audit độc lập:** Đạt `80/80` tổ hợp hình học (`8` khổ `320×640`, `390×844`, `540×960`, `768×1024`, `864×1536`, `950×980`, `1080×1920`, `1440×900` × `10` tuyến: `0` tràn ngang, `0` méo tỉ lệ, `0` trống lệch phải), `tsc` & `eslint` (`0` lỗi), `kiem_tuong_phan dong` (`100%`), `kiem_tro_nang` (`0` lỗi), `kiem_cong_cu_muc3` (`22/22`), `kiem_tuong_tac_tu_vi` (`46/46`), `kiem_tuong_tac_bat_tu` (`79/79`), `kiem_duong_noi` (`70/70`), `kiem_la_so_tu_vi` (`100%`), `kiem_hau_truong b1,b8,b9,tn` (`17/17`), audit mắt qua subagent `9/9` ảnh cuối **PASS 100%**, xuất mới `alt_thien_ban_standalone.html` (`3.671,0 KB`) và giữ `http://localhost:3100` chạy trực tiếp.
- [x] Vòng 8 — Tái cấu trúc khung màn đầu theo Hướng 2, tối ưu co giãn đa tỉ lệ khung hình (`16:9`, `16:10`, màn xoay dọc, điện thoại) & kỷ luật 1 điểm nhấn đỏ (07/12/2026 14:02 +07:00, nhánh `main`):
  - **Khung bề ngang linh hoạt & phân tách vai trò Màn 1 (`alt.css`, `DauTrang.tsx`):** Mở rộng `.alt-in` lên `clamp(1240px, 86vw, 1520px)` và khóa `white-space: nowrap` cho cụm in nghiêng trong `h1`. Ba trang nghi thức (`/`, `/tu-vi`, `/bat-tu`) làm chủ trọn khung nhìn đầu `calc(100svh - 118px)` trên màn ngang (`16:9`, `16:10`, tự cân lề ở `1366×768` và khóa trần + hạ nút cuộn ở màn dọc cao `864×1536`, `1080×1920`) với thẻ mẫu phóng lên `592px` (`Lá mẫu 12 cung` `504px`, `Thiên Bàn` `640px`). Năm trang công cụ (`/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`) bỏ Hero cuộn giả, chuyển sang dải tiêu đề ngang `<TieuDeCongCu />` đưa thẳng tờ lịch + cung Mặt Trời + 12 canh giờ, bàn lọc 6 việc 1 hàng + 2 cột kết quả ngày tốt, 4 khối Xem tuổi và danh sách Hồ sơ lên ngay Màn 1.
  - **Kỷ luật điểm nhấn đỏ & bản standalone (`alt.css`, `alt-tu-vi.css`, `xuat_standalone_alt.mjs`):** Đổi `.alt-subtabs` và `.alt-viec-pills` đang chọn sang thẻ ngà viền vàng đồng + ấn tròn `26px`; thu gọn `.vtc-demo-bar` của `alt_thien_ban_standalone.html` (`3.647,4 KB`) thành nút trung tính `❖ Đổi màn xem thử` ở góc dưới trái.
  - **Nghiệm thu toàn diện (`http://localhost:3100`):** Đạt `81/81` kịch bản đa tỉ lệ (`10` kích thước từ `320×640` tới `1920×1080` & `1920×1200` + standalone `1920×1080`: `0` tràn ngang, `<= 1` nút đỏ trên mọi khung hình, `0` lộ nửa vời Section 2), `tsc` & `eslint` (`0` lỗi), `kiem_tuong_phan dong` (`87/87` × 2 + `60/60` động), `kiem_tro_nang` (`0` lỗi), `kiem_cong_cu_muc3` (`22/22`), `kiem_tuong_tac_tu_vi` (`46/46`), `kiem_tuong_tac_bat_tu` (`79/79`), `kiem_duong_noi` (`70/70`), `kiem_hau_truong a5,a6,b1,b8,b9,tn` (`36/36`), và rà soát pixel qua subagent `17/17` ảnh đạt `100%`.
- [x] Vòng 8b — Lấp đầy chiều sâu 4 lớp Màn 1 cho `/bat-tu` và `/tu-vi`, đóng gói bản HTML độc lập mới (07/12/2026 17:44 +07:00, nhánh `main`, đã tắt cổng `3100`):
  - **4 lớp cân xứng Màn 1 (`DauTrang.tsx`, `TrangMonTuVi.tsx`, `TrangMonBatTu.tsx`, `alt.css`):** Bổ sung đồ hình chìm đồng tâm `HaloNenHero` (La kinh 24 Tiết khí & Tinh bàn 12 cung); làm đầy thẻ `Lá mẫu Bốn Trụ` (thêm linh thú `<LinhThuCoDai />`, Tàng Can, ngoặc *Tuất Ngọ hợp Hỏa*, tỷ lệ 5 hành) và thẻ `Lá mẫu 12 Cung` (thêm dải Tứ Hóa *Lộc · Quyền · Khoa · Kỵ*, xếp `2×2` ở `<= 1080px`); thêm câu đề nghiêng `.alt-hb-lead` + 3 chỉ số đại tự `.alt-hb-stats` (`24 | 11 | 150`, `12 | 13 | 4.128`) bên cột trái; gắn dải neo đáy `.alt-hb-cue` cho màn rộng (`1920×1080`, `1440×900`, tự ẩn khi `max-height: 800px` hoặc màn dọc).
  - **Đóng gói & nghiệm thu:** Xuất mới `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` (`3.708,2 KB`, `0` rò rỉ dữ liệu người thật/khóa API), dựng `next build` (`26/26` tuyến), đạt `81/81` kiểm hình học đa tỉ lệ, `kiem_tuong_phan dong` (`87/87` × 2 + `60/60`), `kiem_tro_nang` (`0` lỗi), `kiem_tuong_tac_tu_vi` (`46/46`), subagent rà soát `5/5` ảnh cuối đạt `100%`, và đã dừng hẳn máy chủ tạm cổng `3100` (`port3100_listen=0`).
- [x] Vòng 9 — Thiết kế lại lá số Tử Vi gọn tỷ lệ `831px` + bố cục 2 cột cạnh thẻ xem nhanh & nâng mật độ chi tiết chuẩn Nam phái (07/12/2026 21:09 +07:00, nhánh `main`, không đụng nhánh `redesign-lam-ngoc`):
  - **Khung lá số gọn trọn 1 màn hình desktop (`TrangTuVi.tsx`, `alt-tu-vi.css`):** Khóa bề ngang khung `#fr` về chuẩn `831px` (`831×893px` ở `1920×1080`, `757×842px` ở `1440×900`, thay vì phình `~1436×1436px`), đặt thành sân khấu 2 cột `.tv-stage` cạnh thẻ xem nhanh `#tv-xem` dán dọc bên phải trên màn `>= 1120px`, giúp toàn bộ 12 cung hiển thị trọn vẹn trong một khung nhìn.
  - **Mật độ chi tiết ngang chuẩn tra cứu (`core.ts`, `LaSo.tsx`, `alt-tu-vi.css`):** Gắn dải màu đầu cung `.c-rib` cho **Đại hạn hiện tại** (đỏ son) và **Tiểu hạn năm xem** (vàng kim); tô đủ **5 màu Ngũ hành** cho hơn 108 phụ tinh cùng hai vòng Bác Sỹ / Thái Tuế và tách vào 2 cột Cát (trái) / Hung (phải), trả lại chân cung gọn 1 hàng (`Tràng Sinh` · `Tuần/Triệt` · `Tiểu hạn`) xóa triệt để lỗi đè chữ `Bạch Hổ` / `Tiểu hạn`; thêm độ sáng Nam phái `(M)(V)(Đ)(B)(H)` cho Lục Sát, Văn Xương, Văn Khúc, Thiên Hình, Thiên Riêu, Thiên Mã; hiện mặc định **Nguyệt hạn (`Th. 1–12`)** và **sao Lưu Niên** trên dòng gạch đứt mảnh; làm gọn Thiên Bàn `2×2` thành bảng 2 cột (`Dương lịch, Âm lịch, Giờ sinh, Can chi, Âm dương, Bản mệnh, Cục, Mệnh / Thân, Năm xem`) kèm thanh chú giải 5 hành & độ sáng `.tv-chart-leg` nằm ngay trong `.frame` (hiện cả trên web lẫn ảnh PNG `1662px`, `flex-wrap: nowrap` chống rớt dòng trên ảnh PNG).
  - **Nghiệm thu & xuất bản:** Đạt `tsc` & `eslint` (`0` lỗi), `next build` (`26/26`), `kiem_la_so_tu_vi.mjs` (`7` lá số nặng × `5` khổ `2048..390px` × `2` theme: `0` tràn ô, `0` cắt chữ, `0` chạm Tuần/Triệt), `kiem_tuong_tac_tu_vi.mjs` (`46/46`, gồm ảnh PNG `1662px` & đủ 5 màu Ngũ hành), `kiem_tuong_phan.mjs dong` (`87/87` × 2 + `60/60`), `kiem_tro_nang.mjs` (`0` lỗi), `kiem_in.mjs` (`29`/`26`/`17` trang), rà soát thị giác qua subagent xác nhận **ĐẠT** trên cả web desktop/mobile lẫn ảnh PNG xuất ra, xuất lại `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` (`3.705,3 KB`) và tắt sạch máy chủ tạm cổng `3100`.
