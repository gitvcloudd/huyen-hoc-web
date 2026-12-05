# Kế hoạch triển khai Bát Tự v1: `WP12` (R12.3) → `WP8` (Bài luận nền)

> **Ngày lập:** 05/12/2026  
> **Phạm vi:** Hoàn tất phát hành skill **Bát Tự R12.3** (`WP12`: Nhóm `A1–A11` + `C1`) và dựng **bộ luận nền Bát Tự chạy tại chỗ không cần AI** (`WP8`), đồng thời bỏ hẳn trạng thái "chưa có bài" (`ChuaCo` — ô cuối cùng của `WP11`).  
> **Mốc Git nền tại thời điểm lập kế hoạch:**
> - `main` (`D:\AI AGENTS\Antigravity\Huyen hoc cao cap`): **`3ae6e46`** (đã đồng bộ `origin/main`; đã xong Việc 1 giao diện Hướng 2 và biên tập diễn đạt Tử Vi Mục 9.2).
> - `alt-thien-ban` (`D:\AI AGENTS\Antigravity\VanThienCac-alt`, worktree riêng): **`bff9cf4`** (`ahead 1` so với `origin/alt-thien-ban`; đang hoàn thiện giao diện Á Đông cổ điển song song, đã đồng bộ bản biên tập diễn đạt Tử Vi).
> - **Nơi thực thi kế hoạch này:** tạo nhánh mới từ **`main`** tại `D:\AI AGENTS\Antigravity\Huyen hoc cao cap` (không chạm worktree `VanThienCac-alt` trong lúc làm; giữ đúng hợp đồng `PhieuLuan` / `BaiLuan` để đồng bộ gọn sang `alt-thien-ban` sau khi xong).

---

## 0. Đọc trước, bản đồ thư mục & bất biến bắt buộc

### 0.1 Thứ tự đọc tài liệu đầu phiên

Đọc theo đúng thứ tự sau trước khi sửa bất kỳ tệp nào:

1. `AGENTS.md` và `docs/BAN_GIAO.md`
2. `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md`
3. `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md` *(trọng tâm của `WP12`)*
4. `docs/chuyen_giao/04_KIEN_TRUC_BO_LUAN.md` *(mục 5 Bát Tự nền v1, mục 6 thư viện lời YAML, mục 8 gói web, mục 9 cổng chất lượng)*
5. `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md` *(chuẩn văn xuôi, bảng từ thay thế, tiêu chí chấm tự nhiên)*
6. `docs/chuyen_giao/06_GOI_VIEC_DOT_1.md` *(các mục `WP8`, `WP11`, `WP12`)*
7. `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` *(chỉ đọc khi vào phần nối `web/` và chạy bộ kiểm)*

### 0.2 Bản đồ thư mục đã xác minh (tránh nhầm nguồn)

| Đường dẫn | Vai trò thực tế | Quyền thao tác |
|---|---|---|
| `D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE` | Kho gốc skill & tri thức Bát Tự (**KHÔNG phải kho Git!**) | **Chỉ sửa trong thư mục làm việc mới** (`build_R12.3\`), giữ nguyên tệp zip R12.2 gốc |
| `...\08_R11_CLAUDE\1_DUNG_NGAY\LUAN_BAT_TU_R12.2_CLAUDE_2026-11-24.zip` | **Nguồn R12.2 hiện hành** (`75` tệp trong `luan-bat-tu-r12/`, SHA-256 `D59EA8153416B3421974A235757FAFFAB0F4F09126F39FEE632097747E03878D`) | **Chỉ đọc — giữ nguyên làm bản sao lưu** |
| `...\08_R11_CLAUDE\3_PHAT_TRIEN\co_so_tri_thuc\` | `co_so_the.json` (**150 thẻ** thuộc 17 miền: `9` đạt kiểm chứng ngoài mẫu, **`5` KHÔNG được ủng hộ qua kiểm chứng**, `136` theo sách), **`48` mẫu vận**, `11_BAN_DO_CO_SO_TRI_THUC.md`, `12_BANG_KIEM_NGOAI_MAU.md`, `tong_hop_the.py`, `sinh_the_md.py`, `nguyen_mau\test_*.py` | Đọc lấy ý, khóa mã thẻ (`C1.2`), không thay đổi nội dung luận R12.2 |
| `...\08_R11_CLAUDE\3_PHAT_TRIEN\KHO_MAU_SUA_VAN_2026-11-23.md` | Kho mẫu biên tập câu văn Bát Tự | Tham khảo giọng văn |
| `...\03_HANDOFF\` | Nơi lưu `DE_XUAT_TU_WEBSITE_2026-11-27.md` và báo cáo `RESPONSE_*.md` | Ghi thêm `RESPONSE_WP12_R12.3_*.md` |
| `...\01_SKILL_CURRENT\` | **BẢN CŨ `R10.4 Clean v2` (22/11/2026)** | **KHÔNG SỬA — dễ nhầm nhất!** |
| `...\06_CLAUDE_OUTPUT\` | Đầu ra lưu trữ cũ | **Chỉ đọc — không sửa** |
| `...\04_CASES\` | Hồ sơ người thật | **Không đưa vào bản dựng, ảnh hay báo cáo** |
| `Huyen hoc cao cap\engine\bat_tu\` & `goi_bat_tu\` | Bản chép chỉ đọc trong kho web (`engine/bat_tu/NGUON.md` khóa SHA-256) | **Không sửa tay trực tiếp**; chỉ cập nhật qua đúng quy trình phát hành mục 5 của `DE_XUAT` |
| `Huyen hoc cao cap\luan\bat_tu\` | Đã có sẵn `kiem/sinh_la_so_gia_bat_tu.py` và `kiem/ca/la_so_gia_50.json` (50 lá số giả) | Nơi dựng đặc trưng, kho YAML lời nền, bộ ghép Python tham chiếu & bộ chấm |
| `Huyen hoc cao cap\web\` | Ứng dụng Next.js 16 (`src/lib/bat-tu/`, `src/components/bat-tu/`, `scripts/bat-tu/`) | Nối R12.3 (`WP12b`) và bộ luận nền TS (`WP8.3`) |

### 0.3 Bất biến cứng (vi phạm là dừng ngay)

1. **Tách ranh giới hai kho:** Mọi chỉnh sửa skill Bát Tự (`bazi_calc.py`, `phieu_may.py`, `kiem_phieu.py`, `kiem_bai.py`, tài liệu `engine/`, `references/`, `calendar/`) **chỉ làm trong `BAT_TU_WORKSPACE`**, đóng zip mới, kiểm SHA-256, rồi mới phát hành sang `goi_bat_tu/` và `engine/bat_tu/`.
2. **Bảo mật & riêng tư tuyệt đối:**
   - Không ghi khóa API hay `MA_VAO_TRANG` vào bất kỳ tệp nào.
   - Ba ca mẫu trong `goi_bat_tu/3_ca_mau_R12.0/` là **người thật**: chỉ chạy kiểm cục bộ khi đặt `BAT_TU_CA_MAU=1`; tuyệt đối **không** dùng để tối ưu luật, **không** đưa tên / nơi sinh / ngày giờ sinh thật vào mã nguồn, bài mẫu, ảnh chụp, bộ ca chuẩn, báo cáo công khai hay CI GitHub.
   - Mọi ảnh chụp, ví dụ và ca kiểm công khai chỉ dùng lá số giả: **`12/08/1994 07:20` nữ** (Bát Tự) và **`19/09/1990 20:00` nam** (Tử Vi).
3. **Giới hạn nội dung của bài luận nền Bát Tự v1 (`04` mục 5):**
   - **Không chốt Dụng thần, Hỉ thần, Kỵ thần** trong bài nền (`phieu_luan.nen = undefined` để `KhoiNguHanh` tự ẩn vòng ngoài).
   - **Không phán tốt/xấu, hên/xui theo vận** — Đại vận và Lưu niên chỉ nêu chủ đề nổi bật.
   - **Nghề nghiệp và thời điểm chỉ nêu ở mức xu hướng** (khớp `12_BANG_KIEM_NGOAI_MAU.md`).
   - **Loại trừ 5 thẻ không được ủng hộ qua kiểm chứng ngoài mẫu** khỏi nội dung luận chính của bài nền.
   - **Bắt buộc giữ nguyên văn câu khuyến cáo ở cuối Chương 7 (*Sức khỏe*) (`KHUYEN_CAO_7`):**
     > `"Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."`
4. **Hạ tầng lệnh Windows PowerShell 5.1:**
   - Luôn dùng `npm.cmd`, `npx.cmd` (không gọi `npm`/`npx` trần).
   - Không dùng `&&` hay `||` (dùng `; if ($LASTEXITCODE -eq 0) { ... }`).
   - Trước khi `npm.cmd run build` và `npx.cmd next start -p 3100`, dừng hẳn tiến trình `node.exe` đang giữ cổng `3100`.
   - Không chạy `git push` nếu người dùng chưa yêu cầu rõ.
   - Không commit `Van thien cac demo2.html`, `*.sqlite`, `.env`, tệp tạm.
5. **Diễn đạt tiếng Việt:** Mọi chữ cho người đọc (bài luận, nhãn giao diện, báo cáo, lời commit) theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md`, tự nhiên, trong sáng, tránh từ ghép cứng/lạ tai.

---

## 1. Tổng quan 5 giai đoạn & phạm vi

| GĐ | Gói | Nhánh Git | Trọng tâm | Cổng kiểm chính | Cổng dừng |
|---|---|---|---|---|---|
| **1** | **`WP12a`** | `wp12-r12-3` | Nâng skill R12.2 → **R12.3** (`A1–A8, A10, A11` + `C1.1–C1.3`) tại `BAT_TU_WORKSPACE` và phát hành sang `engine/bat_tu/` | `chep_bo_tinh.mjs` SHA-256 khớp 100%, `bazi_calc.py` mặc định trùng từng byte với R12.2, `1` commit nâng skill riêng | Dừng nếu `kiem_khop` lệch không giải thích được bằng CHANGELOG |
| **2** | **`WP12b`** | `wp12-r12-3` | Chạy bài R12.3 thật cho lá số giả **`12/08/1994 07:20` nữ** (`A9`), cập nhật bộ đọc `web/`, tách ca thật khỏi `kiem_khop.mjs` mặc định, viết `BAO_CAO_WP12.md` | `kiem_can_cu.mjs` **≥ 85%** (so với nền ~66%), `tsc`/`eslint`/`build`/Playwright xanh | Báo cáo kết quả, gộp `wp12-r12-3` vào `main` |
| **3** | **`WP8.1`** | `wp8-bat-tu-nen` | **Lát mỏng:** dựng `dac_trung`, viết **120 đoạn lõi** Nhật chủ × Nguyệt lệnh, xuất **5 bài mẫu HTML hai cột** | `lint_chu.py` `chan = 0`, đủ `120/120` đoạn không chốt Dụng/Hỉ/Kỵ | **🛑 DỪNG BẮT BUỘC** chờ người dùng đọc duyệt 5 mẫu giọng văn |
| **4** | **`WP8.2`** | `wp8-bat-tu-nen` | **Kho lời đầy đủ & bộ ghép Python tham chiếu** cho cả 11 tab (`tong`, `c1`..`c9`, `van`) | Đạt đủ 10 cổng `04` mục 9.2 trên 50 lá số giả; soát độc lập 50 câu (≥ 95% trung thành, TB ≥ 4,0/5, min 3) | Dừng nếu điểm tự nhiên TB < 3,5 sau 2 vòng sửa |
| **5** | **`WP8.3`** | `wp8-bat-tu-nen` | **Xuất gói web `v1`, viết bộ luận TypeScript & bỏ hẳn `ChuaCo`** (`WP11`), nối CI GitHub Actions | `kiem_khop_luan.mjs` **50/50 vector khớp từng byte** (`< 50 ms`/lá số), `kiem_can_cu ≥ 85%`, Playwright xanh, `0` vết ca thật | Báo cáo `BAO_CAO_WP8.md` + danh sách tệp đồng bộ sang `alt-thien-ban` |

**Không làm trong kế hoạch này (để đúng mốc sau):**
- **`WP9` / Nhóm B** (tách bước skill chạy Gemini API cho bài sâu): chờ người dùng quyết định **`D5`** (miễn phí hay trả phí).
- **`R13` / Nhóm C2** (máy tự chốt cách cục & Dụng thần): để sau website v1.
- **Triển khai Vercel (`D8`):** để mốc `M4` sau khi ổn định bài nền v1 và chọn giao diện.

---

## 2. Giai đoạn 1 — `WP12a`: Nâng cấp & phát hành skill Bát Tự R12.3

**Nhánh Git:** tạo `wp12-r12-3` từ `main` (`3ae6e46`).

### 2.1 Đo số trước khi đổi (baseline)

Trong `D:\AI AGENTS\Antigravity\Huyen hoc cao cap\web`, chạy và ghi lại đầy đủ số đo **trước nâng cấp** để đưa vào bảng so sánh của `BAO_CAO_WP12.md`:

```powershell
node scripts/chep_bo_tinh.mjs
node scripts/bat-tu/kiem_khop.mjs
node scripts/bat-tu/kiem_doi.mjs
node scripts/bat-tu/kiem_can_cu.mjs
```

Lưu bản JSON đầu ra mẫu của `bazi_calc.py` R12.2 (tham số mặc định 5 năm) cho 3–5 lá số giả để kiểm chứng khớp từng byte sau khi sửa `A6`.

### 2.2 Sao lưu & bung nguồn R12.2 trong `BAT_TU_WORKSPACE`

Vì `BAT_TU_WORKSPACE` **không có Git**:

- [x] **Giữ nguyên, không chạm** `08_R11_CLAUDE\1_DUNG_NGAY\LUAN_BAT_TU_R12.2_CLAUDE_2026-11-24.zip` (xác minh lại SHA-256 bắt đầu bằng `D59EA815...`).
- [x] Giải nén zip R12.2 vào thư mục làm việc riêng:  
  `BAT_TU_WORKSPACE\08_R11_CLAUDE\3_PHAT_TRIEN\build_R12.3\luan-bat-tu-r12\`
- [x] Đọc `SKILL.md`, `02_CHANGELOG` (nếu có), toàn bộ `scripts/*.py` (`bazi_calc.py`, `phieu_may.py`, `kiem_phieu.py`, `kiem_bai.py`, `xuat_docx.py`, `scripts/r12/*.py`) và các tệp Markdown nêu trong `A1–A11` trước khi sửa.

### 2.3 Danh sách hạng mục cần thực hiện trong `build_R12.3\luan-bat-tu-r12\`

1. **`A6` — Tham số số năm lưu niên trong `bazi_calc.py`:**
   - [x] Thêm cờ CLI `--so-nam <N>` (mặc định **`5`**, giữ nguyên kiểu và cấu trúc đầu ra; kiểm tra biên hợp lý ví dụ `1..20`).
   - [x] Xác minh khi **không truyền** `--so-nam` (hoặc `--so-nam 5`), đầu ra khớp **từng byte** với R12.2 (ngoại trừ trường phiên bản hợp đồng `C1.3` nếu thêm vào `script` — tách rõ và ghi CHANGELOG để giải thích minh bạch).
2. **`A11` — Gỡ toàn bộ ngày sinh, tên, nơi sinh của người thật khỏi skill:**
   - [x] Thay ca tự kiểm cuối `scripts/bazi_calc.py` bằng ca giả nhưng **giữ đủ 3 tính chất kỹ thuật cần kiểm**: Dương Nam đại vận thuận, Âm Nữ, và ca sinh sát tiết khí.
   - [x] Rà và thay ví dụ ca thật trong 4 tệp tài liệu:
     - `engine/01_TINH_VA_KHOA_DU_KIEN.md`
     - `engine/06_KHUNG_BAI_LUAN.md` *(gỡ cả nơi sinh thật)*
     - `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md`
     - `calendar/HUONG_DAN_TRA_2_BANG.md` *(thay cả mốc lịch ví dụ gắn với ca thật nêu ở mục A11 của `DE_XUAT` sang một ngày giả khác cùng chức năng tra bảng)*
   - [x] Quét grep toàn bộ thư mục `build_R12.3\` để đảm bảo **0 vết** ngày sinh, tên, nơi sinh của 3 ca trong `3_ca_mau_R12.0/` và `NGAY_CAM` trong `sinh_la_so_gia_bat_tu.py`.
3. **`A1–A5, A7` — Chuẩn hóa định dạng phiếu luận và bài luận (không đổi nội dung luận R12.2):**
   - [x] **`A1`:** Quy định bắt buộc trường `ly:` (`lý:` / `ly:`) cho từng kết luận `K` — 1–2 câu giải thích bằng lời dễ hiểu vì sao lá số dẫn tới kết luận đó (không chỉ dán mã cơ chế).
   - [x] **`A2`:** Quy định thẻ ẩn nối đoạn văn `bai_luan.md` với kết luận `K`: `<!-- K1.2 K1.4 -->` đặt cuối đoạn viết từ các `K` đó (đoạn không từ `K` nào thì không ghi).
   - [x] **`A3`:** Chuẩn hóa khối `## Bộ máy lá số` trong phiếu luận gồm 3 phần: *Nền*, *Nút thắt thiên can*, *Trục địa chi* (mỗi phần 1–2 câu + danh sách chip căn cứ đúng chuẩn `A5`).
   - [x] **`A4`:** Thêm trường **câu định giọng** riêng (1 câu tóm người này) trong phiếu luận.
   - [x] **`A5`:** Chuẩn hóa quy ước ghi chip căn cứ nhằm đạt **≥ 85%** tra khớp trên bàn tứ trụ:
     - `chữ + trụ` (ví dụ: `"Canh ngày"`, `"Thân tháng"`, `"Nhâm tháng"`), **hoặc**
     - chuỗi quan hệ khớp đúng `quan_he_nguyen_cuc` trong `phieu.json`, **hoặc**
     - `can chi + (đại vận|lưu niên) + năm` (ví dụ: `"Mậu Thìn (đại vận 2024–2033)"`).
   - [x] **`A7`:** Khóa cố định đúng 3 chuỗi nhãn độ chắc được phép trong tài liệu định dạng phiếu: `"nói thẳng"`, `"nói kèm điều kiện"`, `"xu hướng"`. *(Lưu ý: `web/` giữ trách nhiệm ánh xạ hiển thị sang nhãn WP3 `"Rõ nét"`, `"Tùy điều kiện"`, `"Xu hướng"` — không đổi 3 chuỗi gốc trong skill.)*
4. **`A10` — Cập nhật cổng kiểm của skill:**
   - [x] `scripts/kiem_phieu.py`: kiểm đủ `A1` (`ly:` không rỗng), `A3` (`## Bộ máy lá số`), `A4` (câu định giọng), `A5` (cảnh báo/chặn chip căn cứ sai mẫu), `A7` (chặn nhãn độ chắc ngoài 3 chuỗi cố định).
   - [x] `scripts/kiem_bai.py`: kiểm `A2` (mọi mã `K` trong `<!-- ... -->` đều tồn tại trong phiếu luận; mọi `K` loại `"Riêng"` xuất hiện ít nhất 1 lần).
   - [x] Chạy thử kiểm thử đơn vị (kể cả `co_so_tri_thuc\nguyen_mau\test_*.py` nếu áp dụng) bảo đảm không vỡ logic R12.2.
5. **`C1.1–C1.3` — Hợp đồng dữ liệu cố định cho `WP8`:**
   - [x] **`C1.1`:** Tạo `HOP_DONG_PHIEU.md` trong gói skill, mô tả tên, kiểu, ý nghĩa, ví dụ và cam kết ổn định cho đầy đủ **18 khóa** của `phieu.json` (`am_lich`, `canh_bao`, `dai_van`, `dau_vao`, `dich_ma`, `dieu_hau`, `khoi_van`, `khong_vong`, `luu_nien`, `nguyet_lenh`, `nhat_chu`, `quan_he_nguyen_cuc`, `ranh_gio`, `script`, `thong_can`, `tiet`, `to_hop_ba_chu`, `tu_tru`) và **15 khóa** của `phieu_may.json` (`cach_may`, `dai_van`, `dich_ma_manh_phai`, `dich_ma_tu_binh`, `f14`, `gioi`, `khong_vong`, `kiem_nen`, `luc_ngu_hanh`, `luc_than`, `luu_nien`, `nen`, `script`, `the_tinh_cach_may`, `tu_tru`).
   - [x] **`C1.2`:** Khóa ổn định toàn bộ mã thẻ trong `co_so_the.json` (**150 thẻ**) và **48 mẫu vận**; ghi rõ quy tắc: đổi/bỏ mã phải ghi CHANGELOG và tăng phiên bản hợp đồng; đánh dấu rõ danh sách **5 thẻ không được ủng hộ qua kiểm chứng ngoài mẫu** (dẫn về `12_BANG_KIEM_NGOAI_MAU.md`).
   - [x] **`C1.3`:** Ghi rõ phiên bản hợp đồng (ví dụ `hop_dong: "1.0"`) và phiên bản bộ tính vào trường phiên bản đầu ra của `bazi_calc.py` và `phieu_may.py` (kiểm tra trước cách `web/src/lib/bat-tu/` đang đọc trường `phien_ban` / `script` để tương thích trơn tru).
6. **`A8` — Cập nhật `phieu_may.json` của 3 ca mẫu cục bộ:**
   - [x] Chạy lại `phieu_may.py` R12.3 cho 3 ca mẫu ở `BAT_TU_WORKSPACE` (chỉ giữ cục bộ, **không** đưa vào bản dựng, không chụp ảnh, không lộ dữ liệu trong commit log / báo cáo). Ghi nhận phiên bản bộ tính ở đầu tệp.
7. **Cập nhật phiên bản & đóng gói zip R12.3:**
   - [x] Cập nhật số phiên bản `R12.3` và ghi đầy đủ `CHANGELOG` (liệt kê rõ `A1–A8, A10, A11, C1.1–C1.3`).
   - [x] Đóng gói `LUAN_BAT_TU_R12.3_CLAUDE_2026-12-XX.zip` đặt tại `BAT_TU_WORKSPACE\08_R11_CLAUDE\1_DUNG_NGAY\`:
     - **Bắt buộc** dùng zip chuẩn **unencrypted store/deflate** (khuyến nghị `zipfile.ZipFile(..., compression=zipfile.ZIP_DEFLATED)` bằng Python, chuẩn hóa đường dẫn `/` và giữ thư mục gốc `luan-bat-tu-r12/` chứa `SKILL.md`) để `web/scripts/chep_bo_tinh.mjs` tự giải nén và đối chiếu từng byte sạch sẽ.
   - [x] Tính SHA-256 của tệp zip (`Get-FileHash -Algorithm SHA256`).

### 2.4 Phát hành sang kho website (**1 cam kết riêng**)

Theo đúng mục 5 của `DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`:

- [x] Chép zip vào `goi_bat_tu/1_skill_R12.3/` (giữ nguyên thư mục cũ hoặc ghi rõ thay thế theo quy ước `goi_bat_tu/DANH_MUC.md`).
- [x] Giải nén sạch sang `engine/bat_tu/` (không sót tệp mồ côi của R12.2, không chứa `__pycache__`).
- [x] Cập nhật `engine/bat_tu/NGUON.md` đúng 3 trường `chep_bo_tinh.mjs` đang đọc (`**Phiên bản gói:**`, `**Tệp gốc:**`, `**SHA-256:**`) và cập nhật `goi_bat_tu/DANH_MUC.md`.
- [x] Chạy kiểm tra ngay tại `web/`:
  ```powershell
  node scripts/chep_bo_tinh.mjs
  node scripts/bat-tu/kiem_khop.mjs
  node scripts/bat-tu/kiem_doi.mjs
  node scripts/bat-tu/kiem_can_cu.mjs
  ```
  - **Cổng dừng:** Nếu `kiem_khop.mjs` khác R12.2 ở bất kỳ phép tính nào ngoài trường `phien_ban`/`hop_dong` đã ghi trong CHANGELOG thì **dừng ngay**, điều tra trước khi commit.
- [x] Tạo **1 cam kết riêng chỉ chứa nâng cấp skill** (tách hoàn toàn khỏi sửa mã web ở GĐ 2), ví dụ: `Nâng bản chép skill Bát Tự từ R12.2 lên R12.3 (WP12a)`.

---

## 3. Giai đoạn 2 — `WP12b`: Bài R12.3 mẫu (`A9`) & tương thích `web/`

**Nhánh Git:** tiếp tục trên `wp12-r12-3`.

- [x] **Chạy `A9` (bài R12.3 thật cho lá số giả `12/08/1994 07:20` nữ):**
  - Chạy bộ tính R12.3 cho `12/08/1994 07:20` nữ (không dùng dữ liệu người thật).
  - Sinh đầy đủ `phieu_luan.md` và `bai_luan.md` đúng định dạng R12.3 (có `ly:`, `<!-- K... -->`, `## Bộ máy lá số`, câu định giọng, chip căn cứ chuẩn `A5`, đúng 3 nhãn độ chắc `A7`, cuối Chương 7 có nguyên văn `KHUYEN_CAO_7`).
  - Xác nhận **đạt 100%** cả `kiem_phieu.py` lẫn `kiem_bai.py`.
- [x] **Cập nhật bộ đọc trên `web/` (giữ tương thích ngược R12.0):**
  - Đọc kỹ `web/src/lib/bat-tu/doi.ts`, `web/src/lib/bat-tu/can-cu.ts`, `web/src/lib/bat-tu/phieu.ts` và `web/api/bat_tu.py`.
  - Đảm bảo `doi.ts` đọc trọn vẹn `ly:`, `<!-- K... -->`, `## Bộ máy lá số`, **câu định giọng** (`A4`), và 3 nhãn `A7` (ánh xạ hiển thị WP3: `"Rõ nét"`, `"Tùy điều kiện"`, `"Xu hướng"`), đồng thời vẫn mở được bài R12.0 cục bộ khi `BAT_TU_CA_MAU=1`.
  - Cập nhật `can-cu.ts` khớp chip chuẩn `A5` (`chữ + trụ`, chuỗi `quan_he_nguyen_cuc`, `can chi + (đại vận|lưu niên) + năm`).
  - Nếu thước vận muốn hiển thị nhiều hơn 5 năm, kiểm tra `web/api/bat_tu.py` xem có cần truyền `--so-nam` hay giữ mặc định `5` (chỉ đổi khi kiểm chứng không vỡ bố cục `ThuocVan.tsx` và các test hiện hành).
- [x] **Sinh lại `bat-tu-mau.json`:**
  - Dùng script dựng mẫu trong `web/scripts/bat-tu/` (kiểm tra tên tệp thực tế, ví dụ `dung_mau.mjs`) từ bài R12.3 thật của `12/08/1994 07:20` nữ.
- [x] **Hoàn tất phần web của `A11` (`kiem_khop.mjs`):**
  - Tách ngày giờ sinh 3 ca người thật ra khỏi đường chạy mặc định của `web/scripts/bat-tu/kiem_khop.mjs`: mặc định (trên CI và máy không bật cờ) chỉ kiểm trên lá số giả (`12/08/1994 07:20` nữ + các ca giả Dương Nam / Âm Nữ / sát tiết); chỉ chạy thêm 3 ca thật khi có biến môi trường `BAT_TU_CA_MAU=1` và tệp cục bộ tồn tại.
- [x] **Kiểm chứng đầy đủ `WP12`:**
  - `node scripts/bat-tu/kiem_khop.mjs` → PASS (cả mặc định lẫn khi có `BAT_TU_CA_MAU=1` ở máy nhà).
  - `node scripts/bat-tu/kiem_doi.mjs` → PASS, không cảnh báo thiếu trường mới trên bài mẫu `12/08/1994 07:20` nữ.
  - `node scripts/bat-tu/kiem_can_cu.mjs` → đạt **≥ 85%** chip tra được (ghi rõ số trước ~66% → số sau).
  - `npx.cmd tsc --noEmit -p .` → `0` lỗi.
  - `npx.cmd eslint .` → `0` lỗi, `0` cảnh báo.
  - `npm.cmd run build` → sạch.
  - Khởi động cổng `3100` và chạy `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` (và kiểm tra `kiem_hau_truong.mjs`, `kiem_in.mjs` nếu ảnh hưởng bài mẫu).
- [x] **Tài liệu & gộp nhánh:**
  - Ghi `BAT_TU_WORKSPACE\03_HANDOFF\RESPONSE_WP12_R12.3_2026-12-XX.md`.
  - Ghi `docs/chuyen_giao/BAO_CAO_WP12.md` đủ 6 mục chuẩn `02` mục 5 (kèm bảng số đo trước/sau và SHA-256 zip R12.3).
  - Đánh dấu `[x]` hai ô đầu của `WP12` trong `docs/chuyen_giao/06_GOI_VIEC_DOT_1.md` (giữ ô Nhóm B chưa đánh dấu vì chờ `D5`).
  - Cập nhật nhật ký giờ `+07:00` trong `PLAN.md`.
  - Commit mã web + báo cáo, rồi gộp `wp12-r12-3` vào `main` (chỉ cục bộ, chưa `git push`).

---

## 4. Giai đoạn 3 — `WP8.1`: Lát mỏng 120 đoạn lõi *(🛑 Cổng dừng duyệt)*

**Nhánh Git:** tạo `wp8-bat-tu-nen` từ `main` (sau khi đã gộp `wp12-r12-3`).

- [x] **Tái sinh bộ 50 lá số giả bằng R12.3:**
  - Chạy `python luan/bat_tu/kiem/sinh_la_so_gia_bat_tu.py` để cập nhật `luan/bat_tu/kiem/ca/la_so_gia_50.json` theo đúng hợp đồng R12.3 (`C1`). Xác nhận trải đều 10 Nhật chủ, 12 Nguyệt lệnh, 2 giới tính, nhiều năm sinh, **0 trùng ngày sinh người thật** (`NGAY_CAM`).
- [x] **Dựng lớp trích đặc trưng chuẩn (`luan/bat_tu/dac_trung/`):**
  - `DINH_DANG.md`: mô tả lược đồ đặc trưng phẳng rút từ `phieu.json` + `phieu_may.json`, bám sát `HOP_DONG_PHIEU.md` (dùng chung cho cả Python và TypeScript ở GĐ 5).
  - `chuyen_doi.py`: chuyển `(phieu, phieu_may)` → đặc trưng chuẩn tất định, không suy diễn Dụng/Hỉ/Kỵ; kiểm chạy qua `50/50` lá số trong `la_so_gia_50.json`.
- [x] **Soạn `luan/bat_tu/loi/nhat_chu_nguyet_lenh.yaml` — đủ `120` đoạn lõi (`10` Can × `12` Chi):**
  - Định dạng YAML theo `04` mục 6 (`id`, `loai: doan_loi`, `loi`, `chu_de`, `cuc`, `muc`, `xung_ho: ban`, `can_cu`, `soat`).
  - Độ dài mỗi đoạn **3–5 câu** tiếng Việt tự nhiên, viết mới hoàn toàn theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md` (tham khảo ý từ tri thức R12 và sách, ghi mã thẻ/nguồn làm căn cứ, **không chép nguyên văn**).
  - Khắc họa rõ bản chất Nhật chủ đặt vào tiết khí/khí hậu của Nguyệt lệnh; tránh rập khuôn một kiểu mở câu; tránh nhồi thuật ngữ Hán–Việt chưa giải nghĩa.
  - **Không** nhắc Dụng thần, Hỉ thần, Kỵ thần; **không** phán định mệnh cứng nhắc.
  - Chạy `python luan/chung/lint_chu.py` đạt **`chan = 0`** trên toàn bộ 120 đoạn.
  - Tự soát và chấm điểm `soat.trung_thanh: dat` + `soat.tu_nhien` (`1–5`).
- [x] **Xuất 5 bài mẫu lát mỏng hai cột:**
  - Chọn **5 lá số giả khác nhau rõ** (khác ngũ hành Nhật chủ, khác mùa sinh, có nam và nữ).
  - Xuất ra `luan/bat_tu/kiem/mau_lat_mong/*.html` + `index.html`: mỗi trang gồm 2 cột (*đoạn văn người đọc thấy* | *đặc trưng & căn cứ từng câu*).
  - Soạn kèm 20 câu trích tiêu biểu để người dùng lướt nhanh.

> **🛑 CỔNG DỪNG BẮT BUỘC:** Commit tạm trên `wp8-bat-tu-nen`, gửi tóm tắt số đo (`120/120` đoạn, `lint_chu chan = 0`), 20 câu mẫu và đường dẫn `luan/bat_tu/kiem/mau_lat_mong/index.html` để **người dùng đọc và duyệt giọng văn**. Mọi góp ý của người dùng ghi vào `luan/chung/vi_du_nguoi_dung.yaml` trước khi bước sang GĐ 4.

---

## 5. Giai đoạn 4 — `WP8.2`: Kho lời đầy đủ & bộ ghép Python tham chiếu

**Điều kiện vào:** Người dùng đã duyệt lát mỏng `WP8.1` (hoặc đồng ý rõ cho chạy tiếp).

### 5.1 Soạn các tệp lời bổ sung trong `luan/bat_tu/loi/`

Định dạng thống nhất theo `04` mục 6; các câu hay dùng có **≥ 2 biến thể `loi`** để chọn tất định theo băm lá số tránh lặp khuôn; toàn bộ qua `lint_chu.py` (`chan = 0`).

| Tệp YAML | Nội dung chính | Nguyên tắc bắt buộc |
|---|---|---|
| `do_manh.yaml` | 5 nấc vượng/nhược + hành chiếm ưu thế + hành yếu/khuyết | Mô tả cân bằng ngũ hành & nhịp sinh lực; **tuyệt đối không suy ra Dụng/Hỉ/Kỵ** |
| `thap_than.yaml` | `10` thập thần × `3` vị trí lộ can (năm/tháng/giờ) + các thẻ `the_tinh_cach_may` | Gắn đúng mã thẻ `co_so_the.json` (`C1.2`). **Loại trừ 5 thẻ không được kiểm chứng ngoài mẫu** từ `12_BANG_KIEM_NGOAI_MAU.md` khỏi luận chính |
| `quan_he.yaml` | Hợp, xung, hình, hại trong nguyên cục theo cặp trụ (năm–tháng–ngày–giờ) | Khớp chính xác chuỗi `quan_he_nguyen_cuc` trong `phieu.json` |
| `luc_than.yaml` | Cung vị & sao lục thân theo `phieu_may.luc_than` | Xưng hô `trung_tinh` khi nói về người thân, tôn trọng, tránh phán cực đoan |
| `than_sat.yaml` | Không vong, Dịch Mã (cả Tứ bình & Manh phái nếu `phieu_may` phân biệt rõ) | Giải nghĩa bằng đời sống hiện đại, giữ vai trò bổ trợ |
| `van_trinh.yaml` | Thập thần can chi Đại vận & Lưu niên + quan hệ với nguyên cục | **Chỉ nêu chủ đề công việc/đời sống**, tuyệt đối **không phán hên xui, tốt xấu** |

*(Nếu dùng câu nối, tái dùng `luan/chung/cau_noi.yaml` và lọc lặp liên từ tương tự cách đã làm ở Tử Vi.)*

### 5.2 Dựng bộ ghép Python tham chiếu (`luan/bat_tu/ghep/`)

Cấu trúc song song với `luan/tu_vi/ghep/`:

- `khop.py`: khớp đặc trưng với ý luận / thẻ đã biên dịch.
- `chon.py`: chấm điểm, khử trùng lặp, xử lý mâu thuẫn (`04` mục 7.2 — `EXCEPTION`, `CAVEAT`, ghép hai mặt cho ý trái cực cùng chủ đề, không để hai câu chọi nhau đứng rời).
- `viet.py`: lắp câu mở, đoạn lõi, câu bổ sung, chọn biến thể tất định theo SHA-256 lá số, chống lặp từ/liên từ, gắn thẻ ẩn `<!-- K... -->` (`A2`) và chip căn cứ chuẩn `A5` (`chữ + trụ`, chuỗi `phieu.json`, `can chi + (đại vận|lưu niên) + năm`).
- `bo_luan.py`: xuất đúng cấu trúc **`{ phieu_luan: PhieuLuan, bai: BaiLuan, nguon: "nen" }`** tương thích trực tiếp với `web/src/lib/bat-tu/doi.ts` và **11 tab** của `KhungLuan.tsx`:
  - `tong` (Tổng quan — có câu định giọng tóm tắt + 3–5 ý nổi bật)
  - `c1`..`c9` (9 chương đúng mã tab hiện hành của `KhungLuan.tsx`)
  - `van` (Vận trình hiện tại — chỉ chủ đề)
  - Đặt **`phieu_luan.nen = None` (`undefined` bên TS)** để không hiển thị Dụng/Hỉ/Kỵ.
  - Chương/mục nào máy tính không đủ dữ kiện chắc chắn thì điền trung thực `khongDu` (giải thích ngắn, **không độn câu**).
  - Cuối Chương 7 (*Sức khỏe*) luôn chèn **nguyên văn** `KHUYEN_CAO_7`:
    > `"Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."`
- `xuat_goi.py`: đóng gói `luan/goi/bat_tu/v1/` (dùng ở GĐ 5).

### 5.3 Kiểm định chất lượng (`luan/bat_tu/kiem/cham.py` + soát độc lập)

Chạy `cham.py` trên đủ **50 lá số giả** (`la_so_gia_50.json`), đạt toàn bộ ngưỡng ở `04` mục 9.2:

| Cổng | Ngưỡng bắt buộc |
|---|---|
| Truy nguyên (`id` + nguồn/mã thẻ + chip `A5`) | **100%** |
| Tỉ lệ chip căn cứ tra được trên bàn tứ trụ | **≥ 85%** |
| Đã soát (`soat.trung_thanh = dat`) | **100%** |
| Mâu thuẫn (cặp câu trái cực cùng chủ đề đứng rời) | **0** |
| Lặp cụm ≥ 4 chữ trong một chương | **≤ 2 lần** |
| Tất định (chạy 2 lần cùng lá số) | **Giống từng byte (50/50)** |
| `lint_chu.py` | **0 lỗi chặn** |
| Khuyến cáo Chương 7 (`KHUYEN_CAO_7`) | **50/50 bài có nguyên văn** |
| Dụng / Hỉ / Kỵ & phán vận hên xui trong bài nền | **0 xuất hiện** |
| Độ dài toàn bài | Ghi rõ min / TB / max, đồng đều và cân đối giữa các lá số |
| **Soát độc lập mẫu 50 câu** *(có thể giao subagent `research`)* | **≥ 95% trung thành**, tự nhiên **TB ≥ 4,0/5**, **không câu nào < 3** |

*(Nếu sau 2 vòng chỉnh sửa điểm tự nhiên trung bình vẫn dưới `3,5`, dừng và báo người dùng.)*

- [ ] Xuất **5 bài mẫu HTML đầy đủ 11 tab** (hai cột: bài nền | căn cứ) ra `luan/bat_tu/kiem/mau_day_du/`.

---

## 6. Giai đoạn 5 — `WP8.3`: Gói web, bộ chạy TypeScript & bỏ `ChuaCo`

**Nhánh Git:** tiếp tục trên `wp8-bat-tu-nen`.

### 6.1 Xuất gói dữ liệu & kiểm SHA-256 lúc dựng

- [ ] Chạy `python luan/bat_tu/ghep/xuat_goi.py` tạo:
  - `luan/goi/bat_tu/v1/mo_ta.json` (phiên bản, ngày, phiên bản hợp đồng `C1`, SHA-256 từng tệp, số ý, số lời)
  - `luan/goi/bat_tu/v1/y_luan.json`
  - `luan/goi/bat_tu/v1/loi.json`
  - `luan/goi/bat_tu/v1/can_cu.json` *(hoặc tách theo chương nếu dung lượng lớn, tải lười khi mở căn cứ)*
  - `luan/goi/bat_tu/v1/kiem/vector.json` (**50 lá số giả**: đầu vào `(phieu, phieu_may)` + đầu ra JSON chuẩn từ Python)
- [ ] Mở rộng `web/scripts/chep_goi_luan.mjs` (hoặc thêm script và gọi trong `prebuild` của `web/package.json`) để kiểm SHA-256 toàn bộ tệp của `luan/goi/bat_tu/v1/` trước khi chép sang `web/public/goi-luan/bat_tu/v1/` (tương tự Tử Vi `15/15` tệp).

### 6.2 Bộ luận nền thuần TypeScript (`web/src/lib/luan/bat-tu/`)

- [ ] Tái dùng `sha256.ts` sẵn có trong `web/src/lib/` (đảm bảo băm tất định giống hệt Python).
- [ ] Viết `dac-trung.ts`, `khop.ts`, `chon.ts`, `viet.ts`, `nap.ts`, `index.ts` (không phụ thuộc Node-only API để chạy ngay trên trình duyệt, tốc độ mục tiêu **`< 50 ms`/lá số**).
- [ ] Trả về đúng kiểu `{ phieu_luan: PhieuLuan, bai: BaiLuan, nguon: "nen" }` khớp `web/src/lib/bat-tu/doi.ts`.
- [ ] Viết `web/scripts/bat-tu/kiem_khop_luan.mjs`:
  - Kiểm **50/50 vector khớp từng byte** giữa Python và TypeScript.
  - Đo thời gian TB / max mỗi lá số.
  - Đo tỉ lệ chip căn cứ tra được (**≥ 85%**), kiểm `0` câu thiếu căn cứ, kiểm `KHUYEN_CAO_7`, kiểm `phieu_luan.nen === undefined`.
- [ ] Gắn `node scripts/bat-tu/kiem_khop_luan.mjs` vào `.github/workflows/kiem-web.yml` (cạnh kiểm khớp Tử Vi).

### 6.3 Nối giao diện & bỏ hẳn `ChuaCo` *(hoàn tất `WP11`)*

- [ ] **`web/src/components/bat-tu/TrangBatTu.tsx` & `KhungLuan.tsx`:**
  - Khi nhận xong `(phieu, phieu_may)` từ `POST /api/bat-tu`, nếu hồ sơ không có bài R12 sâu thì tự sinh và hiển thị **bài luận nền ngay lập tức**.
  - **Xóa bỏ hẳn trạng thái `ChuaCo`** (hoàn tất ô cuối của `WP11` trong `06`).
  - Khi hồ sơ **có** bài R12 sâu (lá số giả mẫu `12/08/1994 07:20` nữ hoặc 3 ca cục bộ khi `BAT_TU_CA_MAU=1`): mặc định hiển thị bài sâu và có **nút chuyển `"Bài sâu / Bài nền"`** (mọi nhãn tiếng Việt đưa vào `web/src/chu/vi.ts`).
  - Khi đang xem **`nguon === "nen"`**: hiển thị chú thích nhỏ, trung thực rằng đây là bài nền tự sinh không chốt Dụng/Hỉ/Kỵ; xác minh `KhoiNguHanh` **không vẽ vòng ngoài Dụng/Hỉ/Kỵ**.
  - Đảm bảo **in A4 / lưu PDF (`window.print()`)** chờ nạp xong gói `bat_tu/v1` trước khi render bản in và giữ tổng số trang gọn hợp lý.
- [ ] **`web/src/app/api/bat-tu/bai/route.ts`:**
  - Giữ nguyên tham số thử nghiệm `gia=dang` và `gia=loi` cho bộ kiểm giao diện.
  - Không trả `trang_thai: "chua"` theo nghĩa "hồ sơ mới không có bài"; đồng bộ hợp đồng với `TrangBatTu.tsx` (hồ sơ thường không có bài sâu → trả rõ trạng thái dùng bài nền tại trình duyệt).
- [ ] Cập nhật `web/src/chu/vi.ts` và các phép kiểm tìm theo chữ cũ trong `web/scripts/kiem/` (nếu có test từng mong đợi thấy `ChuaCo`).

### 6.4 Bộ kiểm nghiệm thu đầy đủ & tài liệu

Chạy tuần tự trong `D:\AI AGENTS\Antigravity\Huyen hoc cao cap\web` (PowerShell 5.1):

```powershell
node scripts/chep_bo_tinh.mjs
node scripts/chep_goi_luan.mjs
node scripts/bat-tu/kiem_khop.mjs
node scripts/bat-tu/kiem_khop_luan.mjs
node scripts/bat-tu/kiem_doi.mjs
node scripts/bat-tu/kiem_can_cu.mjs
node scripts/tu-vi/kiem_khop_luan.mjs
npx.cmd tsc --noEmit -p .
npx.cmd eslint .
npm.cmd run build
```

Sau khi dựng xong, dừng tiến trình `node.exe` cũ trên cổng `3100`, chạy `npx.cmd next start -p 3100`, kiểm đầy đủ Playwright (cả hồ sơ mẫu `12/08/1994 07:20` nữ chuyển qua lại *Bài sâu ↔ Bài nền*, lẫn **một hồ sơ giả mới lập từ `/lap-la-so`** để xác nhận có bài nền ngay và không còn `ChuaCo`):

- `kiem_tuong_tac_bat_tu.mjs`
- `kiem_tuong_tac_tu_vi.mjs` *(kiểm không thoái lui)*
- `kiem_hau_truong.mjs`
- `kiem_tro_nang.mjs` (`0` lỗi)
- `kiem_tuong_phan.mjs` (3 theme Sáng / Ấm / Tối)
- `kiem_in.mjs` (in PDF cả Tử Vi & Bát Tự)
- Quét rò rỉ dữ liệu người thật (tên, nơi sinh, ngày sinh 3 ca mẫu) trên toàn bộ `engine/bat_tu/`, `luan/`, `web/src/`, `web/public/`, `web/.next/`, `docs/` → **`0` kết quả**.
- Chụp ảnh màn hình đối chiếu cho lá số giả mới lập (Desktop `1440×900` & Mobile `390×844`) — không chụp ca người thật.

**Cập nhật tài liệu khi xong:**
- [ ] Viết `docs/chuyen_giao/BAO_CAO_WP8.md` đủ 6 mục theo `02` mục 5 (kèm bảng 10 cổng `04` mục 9.2, kết quả soát 50 câu, SHA-256 `luan/goi/bat_tu/v1/mo_ta.json`, 5–10 mẫu câu thật).
- [ ] Đánh dấu `[x]` toàn bộ `WP8` và ô cuối `ChuaCo` của `WP11` trong `docs/chuyen_giao/06_GOI_VIEC_DOT_1.md`.
- [ ] Cập nhật `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`, `docs/BAN_GIAO.md` và `PLAN.md` (múi giờ `+07:00`).
- [ ] Gộp `wp8-bat-tu-nen` vào `main` (cục bộ; chờ người dùng xác nhận trước khi `git push`).

### 6.5 Danh sách đường dẫn chuẩn bị đồng bộ sang nhánh `alt-thien-ban`

Sau khi `main` nghiệm thu xong `WP12 + WP8`, chỉ đồng bộ lớp **dữ liệu, engine và logic** sang `D:\AI AGENTS\Antigravity\VanThienCac-alt` (không kéo CSS/bố cục PA4 của `main`):

- `goi_bat_tu/` và `engine/bat_tu/`
- `luan/bat_tu/` và `luan/goi/bat_tu/v1/`
- `web/src/lib/bat-tu/` và `web/src/lib/luan/bat-tu/`
- `web/scripts/chep_goi_luan.mjs` và `web/scripts/bat-tu/`
- `.github/workflows/kiem-web.yml`
- Rà soát ghép có chọn lọc vào `TrangBatTu.tsx`, `KhungLuan.tsx`, `web/src/app/api/bat-tu/bai/route.ts` và `web/src/chu/vi.ts` của `alt-thien-ban` để giữ nguyên phong cách giao diện Á Đông cổ điển.

---

## 7. Các quyết định mở (không chặn `WP12` và `WP8`)

| Mã | Nội dung | Trạng thái | Khi nào cần chốt |
|---|---|---|---|
| **`D5`** | Dùng Gemini API miễn phí hay trả phí cho bài sâu Bát Tự AI | Chưa chốt | Trước khi mở **`WP9`** (Nhóm B) |
| **`D8`** | Triển khai bản xem trước Vercel kèm `MA_VAO_TRANG` | Hoãn có chủ đích | Mốc **`M4`** sau khi xong bài nền v1 |
| **Giao diện chính** | Chọn `main` (PA4/Ouranic hiện đại) hay `alt-thien-ban` (Á Đông cổ điển) | Đang hoàn thiện song song | Trước khi phát hành công khai cho bạn bè |
