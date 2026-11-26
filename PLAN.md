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

Chạy thử: `cd web`, `npm install`, `npm run dev`, mở http://localhost:3000.

## Việc kế tiếp

1. **Khảo sát giao diện** (lộ trình bước 1): xem các site và repo mẫu ở mục 4 bàn giao, làm hai, ba bản thiết kế trang chủ và trang bài luận theo ba hướng phong cách để người dùng chọn bằng mắt. Chờ người dùng nói bắt đầu.
2. **Bát tự qua hàm Python:** dùng nguyên `engine/bat_tu/scripts/bazi_calc.py` và `phieu_may.py` làm hàm Python trên Vercel (miễn phí), trả JSON lá số và phiếu máy cho trang web. Kiểm bằng ba ca trong `goi_bat_tu/3_ca_mau_R12.0/` (chạy lại bằng R12.2).
3. **Bộ khớp luật Tử Vi:** chuyển nguyên mẫu `nghien_cuu/tu_vi/tvdsl.py` sang TypeScript chạy trên trình duyệt, khớp trên đối tượng lá số của Nhật Nguyệt; luật đã biên dịch xuất thành JSON tĩnh. Theo bộ từ vựng điều kiện v0 ở `docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`. Tách "luật nền", chốt ngưỡng "nhiều sao", lớp phi hóa và vận hạn để riêng.
4. Thiết kế dữ liệu chừa chỗ cho lớp luận máy: lá số → đặc trưng → danh sách thẻ bật (mã, độ chắc, nguồn) → văn bản.

## Còn mở (thuộc về người dùng)

- Phong cách giao diện.
- Phái Tử Vi: đã nghiêng Nam phái (lối Việt), chuẩn an sao Tân Biên.
- Cách luận cho phần riêng của website (mục 3b bàn giao chỉ là giới hạn của skill R12).
