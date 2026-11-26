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
- Ba bản thiết kế chạy được: `/thiet-ke/a` (cổ điển Việt), `/thiet-ke/b` (hiện đại tối giản), `/thiet-ke/c` (lai, bài luận kiểu tạp chí). Mỗi bản có trang `/bai-luan`. Trang `/thiet-ke` là mục lục ba bản.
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

Chạy thử: `cd web`, `npm install`, `npm run dev`, mở http://localhost:3000.

## Việc kế tiếp

1. **Người dùng chọn hướng thiết kế** (a, b, c, d, hoặc ghép), rồi làm bản thật: trang chủ, trang lá số, trang bài luận theo hướng đã chọn. Bỏ các bản không chọn khỏi `/thiet-ke`.
2. **Bát tự qua hàm Python:** dùng nguyên `engine/bat_tu/scripts/bazi_calc.py` và `phieu_may.py` làm hàm Python trên Vercel (miễn phí), trả JSON lá số và phiếu máy cho trang web. Kiểm bằng ba ca trong `goi_bat_tu/3_ca_mau_R12.0/` (chạy lại bằng R12.2).
3. **Bộ khớp luật Tử Vi:** chuyển nguyên mẫu `nghien_cuu/tu_vi/tvdsl.py` sang TypeScript chạy trên trình duyệt, khớp trên đối tượng lá số của Nhật Nguyệt; luật đã biên dịch xuất thành JSON tĩnh. Theo bộ từ vựng điều kiện v0 ở `docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`. Tách "luật nền", chốt ngưỡng "nhiều sao", lớp phi hóa và vận hạn để riêng.
4. Thiết kế dữ liệu chừa chỗ cho lớp luận máy: lá số → đặc trưng → danh sách thẻ bật (mã, độ chắc, nguồn) → văn bản.

## Còn mở (thuộc về người dùng)

- Phong cách giao diện: chọn một trong bốn bản ở `/thiet-ke` (hoặc ghép).
- Phái Tử Vi: đã nghiêng Nam phái (lối Việt), chuẩn an sao Tân Biên.
- Cách luận cho phần riêng của website (mục 3b bàn giao chỉ là giới hạn của skill R12).
