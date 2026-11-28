# Ghi chú cho Claude

Đây là thư mục dự án website cá nhân lập lá số và luận Tử Vi, Bát tự của Vương Nguyễn.

Trước khi làm bất cứ việc gì, đọc `docs/chuyen_giao/00_DOC_TRUOC.md` (bộ chuyển giao: phạm vi v1, quy tắc vận hành, thiết kế, bộ luận, chuẩn tiếng Việt), rồi `docs/BAN_GIAO.md`, rồi `PLAN.md` (việc đã làm, việc kế tiếp, quy ước phối hợp), rồi `goi_bat_tu/DANH_MUC.md`.

Cấu trúc kho:
- `docs/`: bàn giao, báo cáo nghiên cứu, đặc tả thiết kế (`docs/thiet_ke/`), bộ chuyển giao (`docs/chuyen_giao/`).
- `luan/`: bộ luận nền không cần AI, thư viện lời, bộ ca chuẩn (Antigravity cầm, xem `docs/chuyen_giao/04_KIEN_TRUC_BO_LUAN.md`).
- `goi_bat_tu/`: gói Bát tự chép từ dự án "Bát Tự", giữ nguyên.
- `engine/bat_tu/`: skill R12 giải nén từ gói Claude (phiên bản và SHA-256 trong `NGUON.md`). Chỉ dùng, không sửa.
- `nghien_cuu/tu_vi/`: mã kiểm bộ lập lá số Tử Vi và nguyên mẫu bộ từ vựng điều kiện.
- `web/`: website "Vấn Thiên Các" (Next.js). **Từ 28/11/2026 do Antigravity giữ; Claude Code không sửa `web/` trừ khi người dùng giao lại.** Đọc `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` trước khi đụng vào.

Nhắc nhanh:
- Trả lời bằng tiếng Việt, văn xuôi, gọn. Người dùng xưng "mình", gọi Claude là "bạn". Không bắt người dùng làm tay nhiều bước, không hỏi dồn từng câu.
- Claude tự quyết phần chuyên môn và kỹ thuật; chỉ hỏi những gì thuộc về người dùng (phong cách, phái Tử Vi, có chat hay không).
- Mục 3b của bàn giao là giới hạn của skill Bát tự R12. Nó chỉ áp khi chạy skill đó, không phải chủ đích của người dùng, và không áp cho Tử Vi hay phần luận riêng của website.
- Mọi chữ cho người đọc theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`.
- Ngày giờ sinh và bài luận của bạn bè là thông tin riêng: kho GitHub để riêng tư.
- Không sửa skill và cơ sở tri thức tại đây; bản gốc ở `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` (dự án "Bát Tự"). Ở đây chỉ dùng bản chép.
