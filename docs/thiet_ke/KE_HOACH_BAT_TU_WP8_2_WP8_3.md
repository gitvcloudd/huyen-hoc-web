# Kế hoạch triển khai Bát Tự v1 phần còn lại: `WP8.2` → `WP8.3` (Kho lời đầy đủ, Bộ luận TypeScript & Bỏ `ChuaCo`)

> **Ngày lập:** 06/12/2026 (`+07:00`)  
> **Phạm vi:** Tiếp nối trực tiếp trên nền `WP8.1` + `R12.4` đã hoàn tất để dựng trọn **kho lời luận Bát Tự nền**, **bộ ghép Python tham chiếu**, **gói dữ liệu web `bat_tu/v1`**, **bộ chạy thuần TypeScript trên trình duyệt**, và **xóa bỏ hoàn toàn trạng thái `ChuaCo`** (hoàn tất ô cuối của `WP11` trong `06_GOI_VIEC_DOT_1.md`), rồi gộp cục bộ về `main`.  
> **Ngoài phạm vi (tạm gác theo chỉ đạo của người dùng):**
> - **Không chạm** vào worktree/nhánh `alt-thien-ban` (`D:\AI AGENTS\Antigravity\VanThienCac-alt`) trong lúc thực hiện kế hoạch này — việc chốt giao diện, xuất HTML standalone và đồng bộ sang `alt-thien-ban` thực hiện ở lượt sau.
> - **`WP9` / Nhóm B** (đường AI Gemini bài sâu): tiếp tục chờ người dùng chốt `D5`.
> - **`R13` / Nhóm C2** (máy tự chốt cách cục & Dụng thần): để sau website v1.
> - **Triển khai Vercel (`D8`):** để mốc `M4`.

---

## 0. Bối cảnh xuất phát đã xác minh (06/12/2026) & quy tắc bắt buộc

### 0.1 Hiện trạng Git và những gì ĐÃ XONG (không làm lại)

- **Thư mục làm việc:** `D:\AI AGENTS\Antigravity\Huyen hoc cao cap`
- **Nhánh hiện tại:** **`wp8-bat-tu-nen`**, cây thư mục sạch tại commit **`72b91db`** (đi trước `main` `501f066` `7` commit).
- **Đã hoàn tất sẵn trước kế hoạch này:**
  1. **`WP12` (`R12.3`):** đã xong và gộp vào `main` (`501f066`). Xem [BAO_CAO_WP12.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/chuyen_giao/BAO_CAO_WP12.md).
  2. **`WP8.1` (Lát mỏng 120 đoạn lõi):** đã hoàn tất trên `wp8-bat-tu-nen` (`834d8d7` → `3dbaaf8`):
     - `luan/bat_tu/dac_trung/DINH_DANG.md`, `chuyen_doi.py`, `dac_trung_50.json` (`50/50` lá số giả).
     - `luan/bat_tu/loi/nhat_chu_nguyet_lenh.yaml`: đủ **120 đoạn lõi** (`10` Can × `12` Chi), đã viết lại tự nhiên theo 8 góp ý trực tiếp của người dùng trong `luan/chung/vi_du_nguoi_dung.yaml` (`lint_chu chan = 0`).
     - `luan/bat_tu/kiem/mau_lat_mong/` (`5` bài HTML hai cột + `20_cau_mau.txt`).
  3. **Kiểm toán & nâng cấp `R12.4` (dọn sạch ngôn ngữ):** đã hoàn tất trên `wp8-bat-tu-nen` (`46c1605` → `72b91db`, xem [BAO_CAO_R12_4.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/chuyen_giao/BAO_CAO_R12_4.md)):
     - Gói skill sạch `LUAN_BAT_TU_R12.4_2026-12-05.zip` (SHA-256 `653292E1E9D96C92B89C0E281E7B3BB5795A1379559FE48E61A57C8C2E2815EC`), **giữ nguyên hợp đồng phiếu `1.0`** (`18` khóa `phieu.json`, `15` khóa `phieu_may.json`, `150` mã thẻ, `48` mã vận).
     - `engine/bat_tu/`, `goi_bat_tu/`, `web/src/lib/bat-tu/doi.ts`, `KhungLuan.tsx`, `bat-tu-mau.json` và `luan/bat_tu/kiem/ca/la_so_gia_50.json` (`50/50`) đều đã đồng bộ sang `R12.4`.

### 0.2 Thứ tự đọc tài liệu đầu phiên

Đọc theo đúng thứ tự dưới đây trước khi viết mã:

1. `AGENTS.md` → `docs/BAN_GIAO.md`
2. `docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md`
3. `docs/chuyen_giao/04_KIEN_TRUC_BO_LUAN.md` *(mục 5 Bát Tự nền v1, mục 6 thư viện lời YAML, mục 8 gói web, mục 9 cổng chất lượng)*
4. `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md` *(chuẩn văn xuôi, bảng từ thay thế, tiêu chí chấm tự nhiên)*
5. `luan/chung/vi_du_nguoi_dung.yaml` *(đủ 12 mẫu người dùng đã sửa — gồm 8 mẫu Bát Tự mới nhất ngày 05/12)*
6. `docs/chuyen_giao/BAO_CAO_R12_4.md` *(hệ thuật ngữ R12.4: `Cấu trúc lá số`, `hướng sinh hóa`, `biểu hiện`, `điểm vướng`, `cách làm`, `mốc tháng`)*
7. `engine/bat_tu/HOP_DONG_PHIEU.md` và `luan/bat_tu/dac_trung/DINH_DANG.md`
8. `web/src/lib/bat-tu/doi.ts`, `web/src/lib/bat-tu/can-cu.ts` và `web/src/components/bat-tu/KhungLuan.tsx` *(cách dựng giao diện 11 tab)*

### 0.3 Bất biến cứng

1. **Không sửa trực tiếp** `engine/bat_tu/` hoặc `goi_bat_tu/` trong kho website (mọi dữ liệu tham khảo chỉ đọc từ `goi_bat_tu/2_co_so_tri_thuc/co_so_the.json` và `engine/bat_tu/references/`).
2. **Riêng tư dữ liệu 3 ca người thật (`goi_bat_tu/3_ca_mau_R12.0/`):**
   - Tuyệt đối không đưa tên, nơi sinh hay ngày giờ sinh của 3 ca thật vào mã nguồn, YAML, gói web, bài mẫu HTML, ảnh chụp, bộ kiểm CI hay báo cáo.
   - Ca thử nghiệm và ảnh chụp chỉ dùng lá số giả công khai (`12/08/1994 07:20` nữ hoặc `19/09/1990 20:00` nam).
3. **Giới hạn nội dung bắt buộc của Bát Tự nền v1 (`04` mục 5):**
   - **Không chốt Dụng thần, Hỉ thần, Kỵ thần** trong bài nền (`phieu_luan.nen` để `None` / `undefined`).
   - **Không phán tốt/xấu, cát/hung, hên/xui** theo Đại vận hay Lưu niên — chỉ nêu chủ đề công việc, đời sống và việc nên làm thực tế.
   - **Loại trừ hoàn toàn 5 thẻ không được ủng hộ qua kiểm chứng ngoài mẫu (`TY-01`, `TY-02`, `TY-03`, `TY-04`, `TY-09`)** khỏi luận chính.
   - Cuối Chương 7 (*Sức khỏe*) luôn giữ **nguyên văn** câu khuyến cáo `KHUYEN_CAO_7`:
     > `"Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."`
4. **Chuẩn tiếng Việt:** Theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md`, tuyệt đối tránh từ ghép gượng, dịch đen hoặc ẩn dụ thời tiết ép nhân quả tính cách (ưu tiên diễn đạt tự nhiên như `"biên tập / chỉnh sửa diễn đạt"`).
5. **Môi trường Windows PowerShell 5.1:** Luôn dùng `npm.cmd`, `npx.cmd`; không dùng `&&` hay `||` (dùng `; if ($LASTEXITCODE -eq 0) { ... }`). Không tự chạy `git push`.

---

## 1. Tổng quan 4 chặng thực thi

| Chặng | Gói | Đầu ra chính | Cổng đo lường bắt buộc | Điều kiện dừng |
|---|---|---|---|---|
| **1** | **`WP8.2a`** | Mở rộng nhẹ `chuyen_doi.py` (`ds_dai_van`, `ds_luu_nien`) + **6 tệp YAML** mới trong `luan/bat_tu/loi/` | Đủ `7/7` YAML qua `lint_chu.py` với **`chan = 0`**, `dac_trung_50.json` chạy xanh `50/50` | Dừng sửa nếu `lint_chu` còn lỗi chặn hoặc phát hiện chốt Dụng/Hỉ/Kỵ |
| **2** | **`WP8.2b`** | Bộ ghép Python `luan/bat_tu/ghep/` + `cham.py` + `5` mẫu HTML 11 tab + **rà soát độc lập 50 câu** | Đạt **10/10 cổng** `04` mục 9.2 trên 50 lá số giả (`chipCanCu >= 85%`); soát 50 câu **trung thành ≥ 95%**, **tự nhiên TB ≥ 4,0/5**, **min ≥ 3** | Sau 2 vòng sửa mà TB vẫn `< 3,5` hoặc trung thành `< 95%` thì dừng báo |
| **3** | **`WP8.3a`** | Gói `luan/goi/bat_tu/v1/` + bộ luận TS `web/src/lib/luan/bat-tu/` + `kiem_khop_luan.mjs` + CI | **50/50 vector khớp từng byte** Python ↔ TS, tốc độ **`< 50 ms`/lá số**, `chipCanCu >= 85%`, `chep_goi_luan.mjs` SHA-256 100% | Dừng nếu lệch bất kỳ byte nào giữa Python và TS trong `kiem_khop_luan.mjs` |
| **4** | **`WP8.3b`** | Nối `TrangBatTu.tsx` / `KhungLuan.tsx` / `bai/route.ts`, **xóa hẳn `ChuaCo` (`WP11`)**, cập nhật test, `BAO_CAO_WP8.md` & gộp `main` | `tsc`/`eslint`/`build` sạch; trọn bộ Playwright Chromium + WebKit cổng `3100` xanh; quét `.next` `0` rò rỉ ca thật | Lùi bước sửa trước khi gộp nếu bất kỳ phép kiểm nào trượt |

---

## 2. Chặng 1 (`WP8.2a`): Mở rộng `dac_trung` & Soạn 6 tệp YAML kho lời nền

### Bước 1.1 — Mở rộng `luan/bat_tu/dac_trung/chuyen_doi.py` & `DINH_DANG.md` cho phần Vận trình

Hiện tại `chuyen_doi.py` mới trích `dai_van_hien_tai` và `luu_nien_hien_tai` (1 năm), trong khi tab `van` của `KhungLuan.tsx` (dòng `364–436`) hiển thị bảng **đủ 10 Đại vận** (`p.dai_van`) và danh sách **đủ 5 năm Lưu niên** (`p.luu_nien`).

- [ ] Mở rộng `trich_dac_trung()` trong `luan/bat_tu/dac_trung/chuyen_doi.py` (giữ nguyên toàn bộ khóa cũ đã có ở `WP8.1`, chỉ bổ sung khóa mới):
  - `ds_dai_van`: danh sách đủ các Đại vận từ `phieu["dai_van"]`, mỗi mục giữ `can_chi`, `tuoi`, `tu`, `den`, `thap_than_can`, `quan_he_voi_nguyen_cuc`.
  - `ds_luu_nien`: danh sách đủ các năm từ `phieu["luu_nien"]`, mỗi mục giữ `nam`, `can_chi`, `tuoi_duong_lich`, `thap_than_can`, `theo_dai_van` (`[{ dai_van, quan_he }]`).
  - Bổ sung nếu còn thiếu ở `luc_than` / tàng can cần cho Chương 2, Chương 5, Chương 6 (giữ đúng hợp đồng `1.0` của `HOP_DONG_PHIEU.md`).
- [ ] Cập nhật `luan/bat_tu/dac_trung/DINH_DANG.md` ghi rõ 2 trường mới và quy ước chuyển đổi giữa Python ↔ TypeScript.
- [ ] Chạy lại `python luan/bat_tu/dac_trung/chuyen_doi.py` xuất `dac_trung_50.json` (`50/50` đạt).

### Bước 1.2 — Soạn 6 tệp YAML mới trong `luan/bat_tu/loi/`

Dùng cùng định dạng YAML chuẩn với `nhat_chu_nguyet_lenh.yaml` (`muc_loi`, `id`, `loai`, `chu_de`, `cuc`, `muc`, `xung_ho`, `nguon_can_cu`, `chip_mau`, `soat: { trung_thanh: "dat", tu_nhien: 4..5, ... }`, `loi`). Mọi mục thường xuyên xuất hiện phải có **từ 2 biến thể `loi` trở lên** để chọn tất định theo `sha256`, tránh lặp khuôn giữa các lá số.

1. **`do_manh.yaml`:**
   - `5` đoạn theo nấc thân (`0..4`: `cực nhược`, `nhược`, `trung hòa`, `cường`, `cực cường`) mô tả sức bền, nhịp làm việc, thiên hướng tự gánh vác hay dựa vào phối hợp tập thể — **không nhắc hay suy diễn Dụng/Hỉ/Kỵ**.
   - `5` mục hành trội (`ngu_hanh.hanh_troi`) + `5` mục hành yếu/khuyết (`ngu_hanh.hanh_yeu_khuyet` `< 0.10`) cho nét tính cách/công việc.
   - Nhóm mục xu hướng thể trạng **Chương 7 (*Sức khỏe*)** theo hành quá vượng (`>= 0.38`) hoặc quá yếu (`< 0.08`) dựa trên `engine/bat_tu/references/19_SUC_KHOE_THEO_BAT_TU.md` và `goi_bat_tu/2_co_so_tri_thuc/08_SUC_KHOE_VA_BANG_KIEM_TT02.md` (giữ `do_chac: "xu hướng"`, ngôn từ chừng mực, không chẩn đoán bệnh lý).
2. **`thap_than.yaml`:**
   - Đủ `10` Thập thần × `3` vị trí lộ can (`nam`, `thang`, `gio` = `30` mục × `>= 2` biến thể) ánh xạ vào chương phù hợp (`nam` → `c2` gia đình/nền tảng sớm; `thang` → `c3` sự nghiệp, `c4` tài chính, `c9` nguyên tắc/giấy tờ/trách nhiệm; `gio` → `c1` động lực riêng & `c6` hậu vận).
   - Toàn bộ mã thẻ tính cách máy bật trong `ngu_hanh.the_tinh_cach_may` (đối chiếu trực tiếp `engine/bat_tu/scripts/r12/dac_trung.py` và `goi_bat_tu/2_co_so_tri_thuc/co_so_the.json` bản `R12.4`):
     - ⚠️ **Lưu ý kỹ thuật:** `dac_trung.py` dòng 73 có sinh cả mã **`TT-04?`** bên cạnh `TT-01, TT-03, TT-04, TT-05..TT-11` — phải xử lý chuẩn cả `TT-04?` ở độ chắc `"nói kèm điều kiện"` để không rớt thẻ.
     - ⛔ **Tuyệt đối loại trừ 5 thẻ `TY-01, TY-02, TY-03, TY-04, TY-09`** (chỉ giữ mức không dùng cho luận chính vì kiểm chứng ngoài mẫu không ủng hộ).
   - Nhóm ý xu hướng Sự nghiệp (`c3`), Tài chính (`c4`) và Nguyên tắc làm việc (`c9`) dựa trên tổ hợp Thập thần nổi trội (giữ đúng `"nói kèm điều kiện"` / `"xu hướng"`).
3. **`quan_he.yaml`:**
   - Tương tác Thiên can (hợp, xung) và Địa chi (lục hợp, tam hợp, bán hợp, tam hội, lục xung, tương hình, tương hại, tương phá) từ `quan_he_nguyen_cuc` và `to_hop_ba_chu` theo các cặp trụ (`Năm - Tháng`, `Năm - Ngày`, `Năm - Giờ`, `Tháng - Ngày`, `Tháng - Giờ`, `Ngày - Giờ`), ánh xạ về chương cung vị tương ứng (`c2`, `c3`, `c5`, `c6`, `c8`).
   - Chip căn cứ dùng **nguyên chuỗi quan hệ** trong `phieu.json` để `khopQH()` sáng đúng đường nối trên bàn Tứ Trụ.
4. **`luc_than.yaml`:**
   - Cung phối ngẫu (`tu_tru[2].chi` & `luc_than.cung_thap_than` phủ đủ 10 nhóm Thập thần) và trạng thái sao phối ngẫu (`luc_than.sao_phoi_ngau` theo giới tính `nam`/`nu`) cho Chương 5 (`c5`).
   - Tương quan cung Cha mẹ / Anh em (`c2`) và cung Tử tức / Hậu vận (`c6`). Viết bằng giọng điềm tĩnh, tôn trọng (`xung_ho: trung_tinh` khi nói về người thân), không phán số lượng con hay đứt gãy định mệnh.
5. **`than_sat.yaml`:**
   - Dịch Mã (`dich_ma.tu_binh` và `dich_ma.manh_phai` theo trụ) cho Chương 8 (`c8` — di chuyển, thay đổi môi trường, nơi ở) và Chương 3 (`c3`).
   - Không Vong (`khong_vong.theo_ngay`, `khong_vong.theo_nam`) theo trụ rơi vào, diễn giải thực tế (khuynh hướng độc lập, ít rập khuôn, chọn lọc môi trường), không mê tín hù dọa.
6. **`van_trinh.yaml`:**
   - `10` mục chủ đề Đại vận theo `thap_than_can` (`BT.VAN.DV.*`) + sắc thái tương tác với nguyên cục để điền cột **`Ý chính`** trong bảng 10 Đại vận (Chương 10 / tab `van`).
   - `10` mục chủ đề Lưu niên theo `thap_than_can` (`BT.VAN.LN.*`) + câu bổ sung theo tương tác Lưu niên ↔ Đại vận/Nguyên cục (`theo_dai_van`) + gợi ý `viecNenLam` thực tế. **Tuyệt đối chỉ nêu chủ đề công việc/đời sống, không phán cát hung, tốt xấu, hên xui.**

### Bước 1.3 — Kiểm soát ngôn ngữ ngay lúc viết

- Tuân thủ toàn bộ 8 góp ý Bát Tự trong `luan/chung/vi_du_nguoi_dung.yaml` và bảng từ `R12.4`:
  - Không viết ẩn dụ thời tiết/ngũ hành gượng ép làm nguyên nhân trực tiếp sinh tính cách (`"khí thu khơi dậy..."`, `"dòng nước đầu đông..."`, `"chất kim thử lửa..."`, `"sức bật thẳng thắn"`, `"trong lạnh"`, `"rất dám"`, `"bản lĩnh tự tôn"`).
  - Không mở đầu câu đứng độc lập bằng liên từ phụ thuộc (`"Tuy nhiên,"`, `"Đổi lại,"`, `"Bù lại,"`).
  - Dùng thuật ngữ chuẩn R12.4: `Cấu trúc lá số`, `hướng sinh hóa`, `biểu hiện`, `điểm vướng`, `cách làm`, `mốc tháng`.
- Chạy `python luan/chung/lint_chu.py` trên **tất cả 7 tệp YAML** trong `luan/bat_tu/loi/` → bắt buộc **`chan = 0`**.

---

## 3. Chặng 2 (`WP8.2b`): Bộ ghép Python tham chiếu, chấm 10 cổng & rà soát độc lập 50 câu

### Bước 2.1 — Xây bộ ghép tất định Python tại `luan/bat_tu/ghep/`

Tổ chức song song với `luan/tu_vi/ghep/` (`khop.py`, `chon.py`, `viet.py`, `bo_luan.py`, `xuat_goi.py`) để bước chuyển sang TypeScript khớp 1-1 từng byte:

- **`khop.py`:** đọc đặc trưng chuẩn (`chuyen_doi.py`) và đối chiếu với kho ý luận + đoạn lõi đã biên dịch.
- **`chon.py`:** tính điểm ưu tiên, khử trùng lặp cùng chủ đề, xử lý mâu thuẫn (`EXCEPTION`, `CAVEAT`, ghép hai mặt khi hai ý trái cực cùng chủ đề đứng cạnh nhau — **không để hai câu trái ngược đứng rời**), giữ giới hạn độ dài cân đối giữa các chương (thiếu dữ kiện thì giữ gọn, không độn câu).
- **`viet.py` & `bo_luan.py`:** chọn biến thể tất định theo `sha256(f"{bam_id}|{muc_id}")` (cùng hàm băm chuẩn để TypeScript tái tạo chính xác), lọc lặp cụm `>= 4` chữ và lọc lặp liên từ trong từng chương, xuất trọn gói JSON **`{ phieu_luan, bai, nguon: "nen" }`**.

**6 điểm khóa cứng bắt buộc khớp 100% với `web/src/lib/bat-tu/doi.ts` và `KhungLuan.tsx`:**

1. **`phieu_luan.nen` để `None` (`undefined` bên TS):** đảm bảo `<TongQuan>` (dòng `180–182`) không in Dụng/Hỉ/Kỵ và `KhoiNguHanh` tự động ẩn vòng ngoài.
2. **Mở đầu `bai.mo` khớp `<TongQuan>` (dòng `162–166`):** đặt mục đầu tên `"Tóm tắt tổng quan"` (khớp regex `/^Tóm tắt/i`), đồng thời điền `phieu_luan.dinhGiong` 1 câu tóm gọn đặc trưng người này để render tiêu đề `.ttl` và các đoạn `.sum`.
3. **Đủ dữ liệu cho tab `Xem căn cứ` & bấm chữ trên `BanTuTru`:**
   - Điền `phieu_luan.nc` theo bộ khóa R12.4 (`"thân"`, `"hướng sinh hóa"`, `"biểu hiện"`, `"điểm vướng"`), `phieu_luan.boMay` (`nen`, `can`, `chi` kèm chip thật) và `phieu_luan.coChe` (`C1..C4` nối từ dữ kiện thật trên Tứ Trụ).
   - Xác minh mọi chuỗi kỹ thuật trong `coChe[i].kyThuat` và `canCu` đều dùng chuẩn `A5` (`"<Can> <trụ>"`, `"<Chi> <trụ>"`, `"<Can> trong <Chi> <trụ>"` hoặc đúng chuỗi `quan_he_nguyen_cuc` trong `phieu.json`) để bấm vào ô chữ trên `BanTuTru` mở đúng `<TheChon>` và chip `Xem căn cứ` làm sáng đúng ô.
4. **Cấu trúc từng chương `1..9`:**
   - Mỗi đoạn văn sinh từ kết luận `K<so>.<n>` đều gắn `maK: ["K<so>.<n>"]` để rê chuột ở tab `Xem căn cứ` sáng đúng chữ trên bàn.
   - Mỗi `KetLuan` có đủ `ly` (1–2 câu giải thích dễ hiểu, không dán mã thô), `canCu` chuẩn `A5`, và `doChac` thuộc đúng 3 chuỗi khóa cứng `"nói thẳng"` | `"nói kèm điều kiện"` | `"xu hướng"`.
   - `BaiLuan` đảm bảo cả Chương `1..9` có đủ nội dung chắc chắn theo Bảng `04` mục 5 (`TongQuan` từ Nhật chủ × Nguyệt lệnh + Độ mạnh; `c1..c9` phủ từ Thập thần lộ can + Thẻ tính cách + Quan hệ nguyên cục + Lục thân + Dịch Mã/Không Vong + Xu hướng thể trạng).
5. **Định dạng `khongDu` không lặp tiền tố (`KhungLuan.tsx` dòng `314`):**
   - Trong `KhungLuan.tsx`, giao diện tự bọc `L.khongTraLoi(...)` thành `"Lá số không trả lời được: <chuỗi>."`.
   - Vì vậy mảng `khongDu` trong `phieu_luan.chuong[i]` **chỉ ghi cụm danh từ ngắn không có tiền tố và không dấu chấm cuối** (ví dụ: `"con số thu nhập cụ thể"`, `"thời điểm kết hôn cố định"`, `"số con và giới tính từng con"`, `"chẩn đoán bệnh lý y khoa"`).
6. **Chương 7 & Chương 10 (`van`):**
   - Cuối **Chương 7 (*Sức khỏe*)** đặt đúng **1 lần** nguyên văn `KHUYEN_CAO_7` (`"Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."`). `KhungLuan.tsx` dòng `285 & 311` sẽ lọc khỏi thân bài thường và hiển thị duy nhất tại `.bt-mt`.
   - **Chương 10 (`van`)** phải có mục tên `"Bảng đại vận"` chứa bảng 4 cột `["Đại vận", "Tuổi", "Thời gian", "Ý chính"]` để `yChinh()` dòng `368` điền đủ ý cho cả 10 đại vận, và mục `"Điểm nhấn từng năm"` chứa các mục con `"Năm <YYYY>..."` khớp từng năm trong `pl.nam`.

### Bước 2.2 — Viết `luan/bat_tu/kiem/cham.py` kiểm 10 cổng chất lượng & xuất 5 mẫu HTML

Chạy `cham.py` trên toàn bộ **50 lá số giả** (`la_so_gia_50.json`), bắt buộc đạt `50/50` ở tất cả cổng (`04` mục 9.2):

1. Truy nguyên (`id` + nguồn/mã thẻ + chip `A5`): **`100%`** (`50/50`).
2. Tỉ lệ chip căn cứ tra được trên bàn Tứ Trụ (gọi `can-cu.ts` hoặc logic tương đương): **`>= 85%`** (mục tiêu `>= 90%`).
3. Đã soát (`soat.trung_thanh = "dat"`): **`100%`**.
4. Mâu thuẫn (cặp ý trái cực cùng chủ đề đứng rời): **`0`**.
5. Lặp cụm `>= 4` chữ trong cùng một chương: **`<= 2` lần**.
6. Tất định (chạy 2 lần liên tiếp cùng lá số): **`50/50` giống từng byte**.
7. `lint_chu.py` trên toàn bộ văn bản xuất ra của 50 bài: **`0` lỗi chặn**.
8. `KHUYEN_CAO_7` ở Chương 7: **`50/50`** bài có đúng 1 lần nguyên văn.
9. Không chốt Dụng/Hỉ/Kỵ, không phán vận đại cát / đại hung / phát tài / tai họa: **`0` vi phạm**.
10. Độ dài toàn bài và từng chương: thống kê `min / TB / max`, cân đối và không độn câu rỗng.

Xuất **5 bài mẫu HTML đầy đủ 11 tab hai cột** (*bài nền* | *căn cứ từng đoạn và kết luận*) vào `luan/bat_tu/kiem/mau_day_du/` (`index.html` + 5 tệp HTML của 5 lá số giả khác nhau rõ).

### Bước 2.3 — Rà soát độc lập mẫu 50 câu phân tầng bằng subagent `research`

- Trích xuất một gói kiểm định gồm **50 câu/đoạn ngẫu nhiên có phân tầng** từ 50 bài nền đã sinh (phủ đủ 7 tệp YAML và 11 tab) kèm mã thẻ/nguồn gốc đối chiếu.
- Giao cho subagent **`research`** đọc độc lập, chấm theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md` và `vi_du_nguoi_dung.yaml` (độ trung thành với dữ kiện gốc, điểm tự nhiên `1–5`, bắt lỗi câu ghép gượng / lặp ý / phán quá đà).
- Sửa toàn bộ các điểm `PHẢI SỬA` / chưa tự nhiên rồi chạy lại `cham.py` + `lint_chu.py`, đến khi đạt:
  - **Độ trung thành:** **`>= 95%`**
  - **Điểm tự nhiên trung bình:** **`>= 4,0/5`**, **không câu nào `< 3`**
  *(Nếu sau 2 vòng chỉnh sửa vẫn chưa đạt ngưỡng `>= 3,5/5` hoặc `< 95%`, dừng và báo người dùng.)*

---

## 4. Chặng 3 (`WP8.3a`): Xuất gói `luan/goi/bat_tu/v1/` & Bộ chạy thuần TypeScript

1. **Xuất gói chuẩn (`luan/bat_tu/ghep/xuat_goi.py`):**
   - Sinh tại `luan/goi/bat_tu/v1/`:
     - `mo_ta.json` (phiên bản `v1`, ngày xuất, `hop_dong: "1.0"`, SHA-256 từng tệp, số ý, số lời)
     - `y_luan.json`
     - `loi.json`
     - `can_cu.json` *(danh mục mã thẻ `co_so_the` sạch R12.4 — trừ 5 thẻ `TY` — và quy tắc trích dẫn để hiển thị căn cứ nếu cần)*
     - `kiem/vector.json` (**50 lá số giả**: đầu vào `(phieu, phieu_may)` + đầu ra JSON chuẩn `{ phieu_luan, bai, nguon: "nen" }` từ Python).
2. **Cập nhật `web/scripts/chep_goi_luan.mjs`:**
   - Kiểm SHA-256 mọi tệp với `mo_ta.json` và chép **cả 2 gói** (`luan/goi/tu_vi/v1/` → `web/public/goi-luan/tu_vi/v1/` và `luan/goi/bat_tu/v1/` → `web/public/goi-luan/bat_tu/v1/`), **không chép `kiem/vector.json`** ra `public/`.
   - Xác minh `package.json` (`prebuild`) chạy trơn tru cả `chep_bo_tinh.mjs` và `chep_goi_luan.mjs`.
3. **Viết bộ luận nền thuần TypeScript (`web/src/lib/luan/bat-tu/`):**
   - `types.ts`, `dac-trung.ts`, `khop.ts`, `chon.ts`, `viet.ts`, `tai-goi.ts`, `index.ts`.
   - Tái dùng `sha256` từ `web/src/lib/luan/tu-vi/sha256.ts`, bảo đảm chạy hoàn toàn trên trình duyệt (không dùng module Node-only trong mã chạy web), tốc độ mục tiêu **`< 50 ms`/lá số**.
   - Hàm chính `luanBatTuNen(p, may, goi)` trả về đúng `{ phieu_luan: PhieuLuan, bai: BaiLuan, nguon: "nen" }`.
4. **Viết `web/scripts/bat-tu/kiem_khop_luan.mjs` & nối vào CI:**
   - Kiểm SHA-256 gói `luan/goi/bat_tu/v1/` và bản chép ở `web/public/goi-luan/bat_tu/v1/`.
   - Chạy `luanBatTuNen()` trên đủ **50 vector trong `kiem/vector.json`**: bắt buộc **50/50 khớp từng byte** với Python, đo thời gian TB / max, kiểm `chipCanCu >= 85%`, `phieu_luan.nen === undefined`, `thieu.length === 0`, và có nguyên văn `KHUYEN_CAO_7` ở Chương 7.
   - Thêm bước chạy `node scripts/bat-tu/kiem_khop_luan.mjs` vào `.github/workflows/kiem-web.yml` ngay sau kiểm Tử Vi.

---

## 5. Chặng 4 (`WP8.3b`): Nối giao diện `web/`, bỏ hẳn `ChuaCo` (`WP11`), kiểm thu & gộp nhánh

### Bước 5.1 — Cập nhật API và Giao diện Bát Tự (`web/`)

1. **`web/src/app/api/bat-tu/bai/route.ts`:**
   - Giữ nguyên `?gia=dang` và `?gia=loi` cho bộ kiểm giao diện.
   - Giữ trả bài sâu R12.4 mẫu cho `GIA_BAT_TU` (`12/08/1994 07:20` nữ) và 3 ca cục bộ khi bật `BAT_TU_CA_MAU=1`.
   - Với mọi hồ sơ khác: trả `{ trang_thai: "nen" }` (`cache-control: no-store`) — **không bao giờ trả `trang_thai: "chua"`**.
2. **`web/src/components/bat-tu/KhungLuan.tsx`:**
   - **Xóa bỏ hẳn** component `ChuaCo`, nhánh kiểu `{ trang_thai: "chua" }` trong `TrangThaiBai`.
   - Nếu có phần tiêu đề/ghi chú nhận diện nguồn `"nen"` (chế độ bài nền tự sinh không chốt Dụng/Hỉ/Kỵ), thêm một dải chú thích ngắn gọn, nhã nhặn (qua biến trong `web/src/chu/vi.ts`), không cản trở người đọc.
3. **`web/src/components/bat-tu/TrangBatTu.tsx` & `web/src/chu/vi.ts` & `web/src/styles/bat-tu.css`:**
   - Xóa import và nhánh render `<ChuaCo />`; dọn `LUAN.chua` trong `vi.ts` nếu không còn nơi nào dùng; kiểm tra `lint_chu.py` trên `vi.ts` đạt `chan = 0`.
   - Tự động tải gói `taiGoiBatTu()` (tương tự `taiGoiTuVi()` ở `TrangTuVi.tsx`, kèm trạng thái thử lại nếu mất mạng khi tải JSON).
   - Tính `kqNen = useMemo(() => (la && goiBatTu ? luanBatTuNen(la.p, la.may, goiBatTu) : null), [la, goiBatTu])`.
   - State `cheNguon` (`"sau" | "nen"`, mặc định `"sau"` nếu hồ sơ có bài R12 sâu `bai.trang_thai === "xong"`):
     - **Hồ sơ thường (`bai.trang_thai === "nen"`):** tự động hiển thị `kqNen` ngay khi có `(la, goiBatTu)` — `KhoiNguHanh` nhận `nen = null` nên tự ẩn vòng ngoài Dụng/Hỉ/Kỵ.
     - **Hồ sơ có bài sâu (`"xong"` — ví dụ mẫu `12/08/1994` hoặc ca nhà `BAT_TU_CA_MAU=1`):** **mặc định hiển thị `"Bài sâu"`** (giữ nguyên toàn bộ `55/55` phép kiểm tương tác cũ), đồng thời hiện cụm nút chuyển gọn **`"Bài sâu"` / `"Bài nền"`** trên thanh đầu khung luận để người đọc đổi qua lại tức thì và xem cả bản nền đối chiếu.
   - Đảm bảo nút in PDF (`[data-tai="in"]`) chờ `baiL` sẵn sàng trước khi mở hộp thoại in (tránh in thiếu chương khi gói `bat_tu/v1` đang tải).

### Bước 5.2 — Cập nhật bộ kiểm Playwright theo đúng hành vi mới

- **`web/scripts/kiem/kiem_in.mjs` (dòng `103–108`):**
  - Cập nhật bài kiểm `"Bát Tự chưa có bài: vẫn in được lá số"` (`trang.length === 1`) sang **"Bát Tự hồ sơ mới (bài nền): in đủ lá số và bài nền"**: chờ `cho: ".bt-luan .tabs"`, xác nhận `trang.length >= 4 && trang.length <= 25`, trang đầu chứa tiêu đề `"Vấn Thiên Các · Bát Tự · 19/9/1990"`, và toàn PDF chứa nguyên văn `KHUYEN_CAO_7`.
- **`web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs`:**
  - Giữ nguyên **55 mục kiểm cũ** trên `BAT_TU` (`12/08/1994 07:20` nữ mặc định `"Bài sâu"`).
  - Thêm mục kiểm mới:
    1. Trên mẫu `12/08/1994`: bấm chuyển sang `"Bài nền"` → xuất hiện bài nền, vòng ngoài Dụng/Hỉ/Kỵ ẩn, rê chip ở tab căn cứ vẫn làm sáng chữ trên bàn; bấm lại `"Bài sâu"` phục hồi bình thường.
    2. Mở hồ sơ giả mới lập (`/ho-so/kiemnenbattu/bat-tu#l=duong&d=1990-09-19&g=nam&gio=20:00&nx=2026`): tự động hiện ngay bài nền đủ 11 tab (`0` phần tử `.bt-chua`), Chương 7 có `KHUYEN_CAO_7`, tab `van` có đủ 10 Đại vận + 5 Lưu niên, tab `Xem căn cứ` bấm/rê chip sáng chữ trên bàn Tứ Trụ.

### Bước 5.3 — Bộ kiểm nghiệm thu đầy đủ, quét riêng tư & hoàn thiện tài liệu

1. Chạy từ `D:\AI AGENTS\Antigravity\Huyen hoc cao cap\web`:
   - Dừng mọi tiến trình `node.exe` đang giữ cổng `3100`; xóa thư mục `web/.next` để dựng mới sạch hoàn toàn.
   - Chạy lần lượt các phép kiểm tĩnh và logic:
     ```powershell
     python ..\luan\chung\lint_chu.py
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
2. Khởi chạy `npx.cmd next start -p 3100` và chạy toàn bộ bộ kiểm Playwright:
   - `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` *(cả Chromium lẫn `$env:TRINH_DUYET='webkit'`)*
   - `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` *(kiểm không thoái lui)*
   - `node scripts/kiem/kiem_hau_truong.mjs`
   - `node scripts/kiem/kiem_tro_nang.mjs` *(0 lỗi)*
   - `node scripts/kiem/kiem_tuong_phan.mjs` *(3 theme Sáng / Ấm / Tối)*
   - `node scripts/kiem/kiem_in.mjs`
   - Chụp ảnh đối chiếu cho **hồ sơ giả mới lập** (`19/09/1990 20:00` nam — bài nền Bát Tự ở `1440×900` và `390×844`) — không chụp ca thật; dừng hẳn `node.exe` trên cổng `3100` sau khi xong.
3. **Quét riêng tư lần cuối:** kiểm tra toàn bộ `engine/bat_tu/`, `luan/`, `web/src/`, `web/public/`, `web/.next/`, `docs/` xem có bất kỳ dấu vết tên, nơi sinh hay ngày sinh 3 ca người thật hoặc khóa bí mật không → bắt buộc **`0` kết quả**.
4. **Cập nhật báo cáo, tài liệu bàn giao & gộp nhánh cục bộ:**
   - Viết `docs/chuyen_giao/BAO_CAO_WP8.md` đủ 6 mục chuẩn `02` mục 5 (kèm bảng 10 cổng `04` mục 9.2, kết quả soát độc lập 50 câu, SHA-256 `luan/goi/bat_tu/v1/mo_ta.json`, 5–10 mẫu câu thật, và danh sách đường dẫn sẵn sàng đồng bộ sang `alt-thien-ban` sau này).
   - Đánh dấu `[x]` đủ 3 ô của **`WP8`** và ô **`ChuaCo`** của **`WP11`** trong `docs/chuyen_giao/06_GOI_VIEC_DOT_1.md`.
   - Cập nhật `docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`, `docs/BAN_GIAO.md` và `PLAN.md` (giờ `+07:00`).
   - Commit gọn trên `wp8-bat-tu-nen` và gộp cục bộ về `main` (`git checkout main` → `git merge --no-ff wp8-bat-tu-nen`). **Không chạy `git push`** khi người dùng chưa yêu cầu.
