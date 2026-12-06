# BÁO CÁO NÂNG CẤP SKILL & CƠ SỞ TRI THỨC BÁT TỰ R12.3 → R12.4

- **Ngày hoàn tất:** 05/12/2026
- **Nhánh làm việc:** `wp8-bat-tu-nen` (chưa gộp, chưa đẩy lên kho từ xa)
- **Gói phát hành:** `LUAN_BAT_TU_R12.4_2026-12-05.zip` (76 tệp; `BAT_TU_WORKSPACE\08_R11_CLAUDE\1_DUNG_NGAY\` và `goi_bat_tu/1_skill_R12.4/`)
- **SHA-256 gói ZIP:** `653292E1E9D96C92B89C0E281E7B3BB5795A1379559FE48E61A57C8C2E2815EC`
- **Phiên bản các script:** `bazi_calc.py` (`R11-calc 1.4`), `phieu_may.py` (`R12-may 1.3`), `kiem_phieu.py` (`R12-phieu 2.2`), `kiem_bai.py` (`R12-kiem 2.2`), `xuat_docx.py` (`R11-docx 1.0`), hợp đồng phiếu giữ nguyên `1.0` (`HOP_DONG_PHIEU.md`).

---

## 1. Mục tiêu và phạm vi nâng cấp

Sau đợt kiểm toán ngôn ngữ toàn diện bản `R12.3` (`docs/chuyen_giao/BAO_CAO_AUDIT_NGON_NGU_BAT_TU.md`), bản nâng cấp `R12.4` tập trung **dọn sạch ngôn ngữ, ngữ pháp, thuật ngữ hiển thị và văn phong tiếng Việt** trên toàn bộ hệ thống Bát Tự trước khi bước vào `WP8.2`, đồng thời giữ nguyên:
- 100% logic tính toán lịch pháp, Tứ Trụ, khởi vận, Đại Vận, Lưu Niên và quy tắc định cục;
- 100% lược đồ JSON hợp đồng `1.0` (`18` khóa `phieu.json`, `15` khóa `phieu_may.json`, `150` mã thẻ, `48` mã vận, `3` nhãn độ chắc);
- Tính tương thích ngược trong `kiem_phieu.py`, `kiem_bai.py` và `web/src/lib/bat-tu/doi.ts` để các hồ sơ cũ `R12.0`–`R12.3` tiếp tục đọc và hiển thị đầy đủ;
- Tuyệt đối không chứa bất kỳ dữ liệu cá nhân nào của 3 ca mẫu người thật (`goi_bat_tu/3_ca_mau_R12.0/`).

---

## 2. Tóm tắt các hạng mục đã thực hiện

1. **150 thẻ tri thức và 13 tài liệu `co_so_tri_thuc/`:**
   - Sửa `tong_hop_the.py` (parse đủ `Lời đời thường` cho `TT-13..TT-17`, tránh mất lời khi gộp bảng 2 cột từ tài liệu `08`) và `sinh_the_md.py` (gỡ vá cứng/chữ giữ chỗ); sửa lỗi gõ `F01/F02/F04` → `F03/F06` trong tài liệu `08` và `134` → `150` trong tài liệu `11`.
   - Viết lại toàn bộ lời đời thường của 150 thẻ (`co_so_the.json` và `THE_R12.md`) và làm sạch `XAU_CHUOI_VA_DO_CHAC.md`. Sau lượt rà soát độc lập, chỉnh tiếp các thẻ còn lọt từ kỹ thuật (`TT-13`, `HN-05`, `MT-07`), mơ hồ (`CC-05`) hoặc lặp từ (`TT-07`, `TT-09`, `TI-11`, `K1`, `HV-01`, `NG-08`, `TY-03`, `MT-01..05`).
2. **Bảng 120 dòng Điều Hậu (`BANG_TRA_120_DIEU_HAU.csv`):**
   - Chuyển văn phong giật gân, kiếm hiệp hoặc định mệnh sang phân tích điều hòa ngũ hành điềm tĩnh; rà và sửa sạch toàn bộ lỗi lặp từ liên tiếp và lỗi gõ (bao gồm sửa nhầm tên Can ở `DH-036` từ `Đinh hỏa` sang `Bính hỏa`, chỉnh `DH-012`, `DH-002`, `DH-031`, `DH-042`, `DH-043`, `DH-055`, `DH-091`, `DH-097`, `DH-116`, thống nhất `use_rule` thành `"điều hậu"`).
3. **`SKILL.md`, `engine/01..08`, `domains/01..09`, `references/` (15 tệp), `calendar/` và `evidence/` (9 tệp):**
   - Chuẩn hóa hệ thống thuật ngữ: `Bộ máy lá số` → `Cấu trúc lá số`, `dòng khí` → `hướng sinh hóa`, `đầu ra` → `biểu hiện`, `vướng` → `điểm vướng`, `nhịp` → `cách làm`, `cửa sổ tháng` → `mốc tháng`, `làm công` → `tác công (tố công)`, `gia đình gốc` → `gia đình bên cha mẹ`.
   - Đồng bộ tên Chương 9 (`Nguyên tắc làm việc, giấy tờ và trách nhiệm`), bỏ ví dụ `"ngọn đèn"` trong `engine/02` gây mâu thuẫn với `engine/07`, thống nhất `"khám sức khỏe định kỳ"` trong danh sách cụm đại trà.
   - Việt hóa toàn bộ từ tiếng Anh chêm vào văn xuôi trong 15 tệp `references/` và `calendar/HUONG_DAN_TRA_2_BANG.md`.
   - Với 9 tệp `evidence/SOURCE_*.md`: chỉ làm sạch phần lời dẫn/nhận xét bên ngoài khối ` ```text ... ``` `; đối chiếu SHA-256 103/103 khối trích gốc đều nguyên vẹn từng byte so với `R12.3`.
4. **Cập nhật bộ script và đồng bộ giao diện `web/` + bài mẫu `bat-tu-mau`:**
   - Cập nhật `bazi_calc.py` (`1.4`), `phieu_may.py` (`1.3`), `kiem_phieu.py` (`2.2`), `kiem_bai.py` (`2.2`), `scripts/r12/kiem_nen.py`, `HOP_DONG_PHIEU.md`; đồng bộ `co_so_tri_thuc/nguyen_mau/bazi_calc.py` với bản sạch.
   - Đồng bộ `web/src/lib/bat-tu/doi.ts`, `KhungLuan.tsx`, `vi.ts`, `kiem_doi.mjs`, `kiem_hau_truong.mjs`.
   - Viết lại cho tự nhiên [phieu_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/phieu_luan.md) và [bai_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/bai_luan.md), xuất lại `bat-tu-mau.json` và `la_so_gia_50.json`.

---

## 3. Mười ví dụ Trước (`R12.3`) và Sau (`R12.4`) thực tế

| # | Vị trí | Trước (`R12.3`) | Sau (`R12.4`) |
| :-: | --- | --- | --- |
| 1 | Thẻ `TT-03` (`co_so_the.json` / `THE_R12.md`) | *(trống — thiếu lời đời thường trong JSON)* | `Bạn giữ được sự điềm tĩnh và uy tín tự nhiên, nghiêm nhưng không gay gắt và ít khi khoe khoang năng lực. Chỉ khi gặp giai đoạn áp lực dồn dập từ bên ngoài, cơn nóng nảy nén lâu mới dễ bộc phát.` |
| 2 | Thẻ `TT-13` (`THE_R12.md`) | *(chỉ có nguyên chú/Nhâm chú, thiếu câu đời thường trong JSON)* | `Bề ngoài mọi việc của bạn trông khá suôn sẻ, nhưng trong lòng bạn hay thấy ấm ức vì kết quả chưa trọn như ý; bước sang giai đoạn hoàn cảnh thuận lợi hơn thì tâm trạng nhẹ nhõm hẳn.` |
| 3 | Thẻ `HN-05` (`THE_R12.md`) | `quan hệ có điểm cọ rõ; mức nặng nhẹ theo mức phá` | `Đời sống vợ chồng dễ có va chạm quan điểm rõ rệt, mức độ nặng nhẹ tùy theo bối cảnh và sức ép thực tế từng giai đoạn.` |
| 4 | Thẻ `MT-07` (`THE_R12.md`) | `sách khuyên đảo nguyệt lệnh vì mùa ngược (tháng Mão thành Dậu); skill không tự đổi, chỉ báo và hỏi người xem` | `Nếu bạn sinh ở Nam bán cầu, bốn mùa ngoài thực tế đảo ngược so với Bắc bán cầu nên cần cân nhắc kỹ điều kiện khí hậu thực tế khi đọc phần nóng lạnh.` |
| 5 | Ô Điều Hậu `DH-036` (Bính, Sửu) | `KỶ THỔ (bùn nhão lấp lửa), QUÝ THỦY (mưa phùn băng giá).` | `KỶ THỔ (Thổ ẩm làm suy yếu Bính hỏa), QUÝ THỦY (làm hàn thấp mùa đông tăng cao).` |
| 6 | Ô Điều Hậu `DH-089` (Tân, Ngọ) | `NHÂM THỦY (giọt nước cam lộ cứu mạng, đào tẩy châu báu).` | `NHÂM THỦY (dụng thần chính hạ nhiệt và giữ vẻ sáng cho Tân kim).` |
| 7 | Ô Điều Hậu `DH-112` (Quý, Tỵ) | `TÂN KIM (Đệ nhất cứu tinh sinh suối ngầm mát lạnh).` | `TÂN KIM (dụng thần chính sinh nguồn Quý thủy mát lành).` |
| 8 | Khung `phieu_luan.md` (`NC`, `D3`, `N<năm>`) | `## Bộ máy lá số`, `dòng khí:`, `đầu ra:`, `vướng:`, `nhịp:`, `cửa sổ:` | `## Cấu trúc lá số`, `hướng sinh hóa:`, `biểu hiện:`, `điểm vướng:`, `cách làm:`, `mốc tháng:` *(giữ tương thích ngược `R12.0`–`R12.3`)* |
| 9 | `phieu_luan.md` (`K6.2`, `K7.3`) | `Trụ cuối đời mang sự đan xen giữa chăm sóc và đối xung với nếp gốc...` / `...làm khối nặng tăng thêm...` | `Về sau nếp sống vẫn đan xen giữa chăm lo cho người thân và nhu cầu tách riêng khỏi nếp cũ...` / `...dễ tạo cảm giác nặng nề và trì trệ trong sinh hoạt...` |
| 10 | `bai_luan.md` (Chương 5 & Chương 10) | `...chuyện tình cảm dễ được đặt lên bàn nghiêm túc nhất do có nhiều nhịp tương tác chạm thẳng vào vị trí gắn bó bản thân.` / `Cửa sổ đáng lưu ý đầu tiên...` | `...chuyện tình cảm dễ có bước tiến nghiêm túc nhất khi hoàn cảnh thúc đẩy mạnh nhu cầu gắn bó lâu dài.` / `Mốc đáng lưu ý đầu tiên...` |

---

## 4. Kết quả kiểm chứng

| Hạng mục kiểm | Kết quả |
| --- | --- |
| Tự kiểm `engine/bat_tu/scripts/bazi_calc.py --tu-kiem` | **TẤT CẢ ĐẠT** (`18/18` mốc lịch sử, lá số giả, giờ Tý, Tết âm lịch, đổi âm dương 1900–2050) |
| Kiểm hợp đồng thẻ & khối `evidence/` trong `build_R12.4\` | **0 lỗi**: `150/150` thẻ, `48/48` mẫu vận, `103/103` khối ` ```text ``` ` trong 9 tệp `SOURCE_*.md` khớp SHA-256 từng byte với `R12.3` |
| Các bộ kiểm trong `co_so_tri_thuc/nguyen_mau/` | `test_ttt24.py`: **16/16**; `test_hon_nhan.py`, `test_tinh_cam.py`, `test_tinh_cam_bien_the.py`, `test_dai_van_tinh_cam.py`, `test_som_muon.py` đều chạy xanh |
| Kiểm phiếu & bài mẫu (`kiem_phieu 2.2`, `kiem_bai 2.2`) | `kiem_phieu`: **0 PHẢI SỬA, 0 NÊN XEM LẠI (`ĐẠT`)**; `kiem_bai`: **0 PHẢI SỬA (`ĐẠT CÁC KIỂM TRA MÁY`)** *(1 nhắc độ dài bài mẫu 5.345 từ)* |
| Rà soát độc lập bởi subagent `research` trên 4 tệp trọng tâm | Đã đọc trọn 150 thẻ, 120 dòng Điều Hậu, `phieu_luan.md`, `bai_luan.md`; toàn bộ điểm `PHẢI SỬA` và gợi ý được tiếp thu xử lý triệt để |
| Tái tạo dữ liệu (`chep_bo_tinh`, `dung_mau`, `sinh_la_so_gia_bat_tu`) | `77` tệp chép khớp SHA-256 `653292e1`; `bat-tu-mau.json` (`4` cơ chế, `6` chân dung, `43` kết luận, `5` năm); `50/50` lá số giả Bát Tự |
| `kiem_doi.mjs` & `kiem_can_cu.mjs` | `mẫu R12.4` + `ca1`, `ca2`, `ca3` (`R12.0`) **đạt 100%**; `112/112` chip bài mẫu (`100%`), tổng `483/625` chip |
| `tsc --noEmit`, `eslint .`, `npm.cmd run build` | **Đạt sạch**, 0 cảnh báo lỗi |
| `kiem_khop.mjs` (mặc định & `BAT_TU_CA_MAU=1`) | **4/4** lá số giả khớp từng byte; **7/7** ca nhà khớp từng byte với API |
| Playwright trên cổng `3100` (`kiem_tuong_tac_bat_tu`, `kiem_hau_truong`, `kiem_in`) | `kiem_tuong_tac_bat_tu`: **đạt 100%**; `kiem_hau_truong`: **110/110**; `kiem_in`: **Tất cả đạt** (Bát Tự 26 trang × 3 theme + Tử Vi + ẩn tên) |
| Quét riêng tư `.next` và `web/src/du-lieu/bat-tu-mau*` | Đã kiểm `470` tệp với `6` khóa nhận diện của 3 ca mẫu người thật: **0 vết rò rỉ** |
