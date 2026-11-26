# PLAN: website Tử Vi và Bát tự

Trí nhớ chung của dự án. Ai làm xong việc gì thì cập nhật tệp này. Bối cảnh đầy đủ ở `docs/BAN_GIAO.md`.

## Quy ước phối hợp

- **Claude ở ứng dụng chat (claude.ai):** lên kế hoạch, thảo luận, thiết kế, viết tri thức. Kết quả ghi vào `PLAN.md` hoặc `docs/` để Claude Code đọc được.
- **Claude Code:** thực thi trong kho này: viết mã, chạy thử, commit, đẩy lên GitHub. Không tự đổi hướng lớn mà không ghi lại ở đây.
- **Antigravity:** quét và chắt lọc tri thức ở `D:\AI AGENTS\Daily chat` (và sách Tử Vi vào `tuvi_kb.sqlite`); kết quả chép sang kho này dưới dạng tệp.
- Skill và cơ sở tri thức Bát tự chỉ sửa ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` (dự án "Bát Tự"). Ở đây chỉ dùng bản chép (`goi_bat_tu/`, `engine/bat_tu/`).
- Ngày giờ sinh và bài luận của người thật chỉ nằm trong kho riêng tư `huyen-hoc-web`.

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
