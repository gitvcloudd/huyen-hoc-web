# Báo cáo WP7: Gói dữ liệu Tử Vi cho web và bộ luận nền TypeScript

Ngày hoàn thành: 03/12/2026 (21:56 +07:00). Chủ trì: Antigravity.

---

## 1. Kết quả

**Đạt trọn gói WP7.** Gói dữ liệu Tử Vi Nam phái (`luan/goi/tu_vi/v1/`) đã được xuất đầy đủ từ mốc WP6, kiểm tra `lint_chu.py` (`0` lỗi chặn) và đối chiếu `SHA-256` trên cả 15 tệp; bộ khớp, chọn và viết thuần TypeScript (`web/src/lib/luan/tu-vi/`) chạy tại chỗ trên trình duyệt đạt **50/50 lá số giả (650 chương) khớp từng byte** với bản Python tham chiếu (tốc độ trung bình **17,9 ms/lá số**, tối đa **35,4 ms**), đã nối trực tiếp vào trang Tử Vi thay cho văn mẫu và nạp lười trích dẫn nguyên văn sách cổ theo từng cung.

---

## 2. Số đo

### 2.1. Gói dữ liệu `luan/goi/tu_vi/v1/` và bộ luận TypeScript

| Hạng mục | Trước WP7 | Sau WP7 | Ngưỡng yêu cầu |
|---|---|---|---|
| Gói dữ liệu `luan/goi/tu_vi/v1/` | Chưa có | **1.495** ý luận, **1.728** đoạn lõi, **1.495** câu bổ sung, **36** câu nối, **12** tệp `can_cu/` (**4.128** luật duy nhất) | Theo `04` mục 8 |
| Kích thước gói tải lên web | Chỉ văn mẫu tĩnh trong mã | `y_luan.json` **731 KB** + `loi.json` **2.195 KB** (khởi tạo **2,93 MB** chưa nén); `can_cu/<cung>.json` **79–309 KB/cung** (tải lười khi mở "Căn cứ sách"); tổng `public_bytes` **4,24 MB** (`4.447.606` B) | Nhẹ, tải lười căn cứ |
| Lint tiếng Việt trước xuất gói | `chan = 0` (`46` cảnh báo ở WP6) | **`chan = 0`**, `canh_bao = 46` trên 24 YAML + `cau_noi.yaml` | `0` lỗi chặn |
| Khớp Python ↔ TypeScript (`kiem_khop_luan.mjs`) | Chưa có | **50/50** lá số giả (**650/650** chương) **khớp từng byte** | 100% trên `>= 50` vector |
| Trích đặc trưng `@nhatnguyet/ziwei` → `DacTrungTuVi` | Chưa kiểm TS | **10/10** mẫu đầu trong `vector.json` khớp 100% | Khớp 100% |
| Truy nguyên `can_cu_ids` trên 50 lá số | 3.819 mục, 7.927 lượt dẫn (Python) | **3.819** mục, **7.927** lượt dẫn, **0** thiếu | 100% tra được trích gốc |
| Thời gian chạy TS mỗi lá số (50 lá giả) | Chưa có (`Python` trước đây) | Trung bình **17,9 ms**, tối đa **35,4 ms** | `< 1.000 ms` |

### 2.2. Kiểm tra trên `web/` (cổng 3100, bản dựng sau sửa cuối)

| Phép kiểm | Kết quả trước WP7 (nhận việc 29/11) | Kết quả sau WP7 (03/12/2026) |
|---|---|---|
| `node scripts/chep_goi_luan.mjs` | Chưa có | **15/15** tệp khớp SHA-256 |
| `node scripts/tu-vi/kiem_khop_luan.mjs` | Chưa có | **Đạt hết** (`50/50` vector, `10/10` đặc trưng, `0` thiếu căn cứ) |
| `npx.cmd tsc --noEmit -p .` | 0 lỗi (5,40 s) | **0 lỗi** |
| `npx.cmd eslint .` | 0 lỗi, 0 cảnh báo (28,43 s) | **0 lỗi, 0 cảnh báo** |
| `npm.cmd run build` (`chep_bo_tinh` + `chep_goi_luan` + `next build`) | Đạt (14,18 s) | **Đạt sạch** |
| Quét riêng tư (`3_ca_mau`, ngày sinh 3 ca thật, khóa `AIzaSy`) | Sạch | **0** vết trong `luan/goi/`, `web/public/goi-luan/`, `web/.next/` |
| `kiem_tuong_tac_tu_vi.mjs` | 45/45 đạt | **45/45 đạt**, 0 trượt (Chromium) |
| `kiem_tro_nang.mjs` | 0 lỗi (19 màn hình) | **0 lỗi** (19 màn hình khổ 390, 0 tràn ngang) |
| `kiem_hau_truong.mjs` | 109/109 đạt | **109/109 đạt** |
| `kiem_tuong_phan.mjs dong` | 87/87 cặp & 19 trang × 3 theme đạt | **87/87 cặp & 19 trang × 3 theme đạt** |
| `kiem_in.mjs` (Chromium A4 PDF, 3 theme × 2 môn) | Đạt hết | **Đạt hết**: Tử Vi **28 trang** (tất cả 3 theme, `"Tứ Hóa"` trang 1, `6.870` chữ có dấu), Bát Tự **15 trang**, ẩn tên & chưa có bài đạt hết |
| Kiểm trình duyệt live (`http://localhost:3100`) | — | Xem trực quan `Tổng quan`, `Tài lộc`, mở `Căn cứ sách (10)` tải `tai_bach.json` HTTP 200 hiện nguyên văn sách; xác nhận nút chuyển cung `.tv-tq-go` chuyển đúng tab (`Mệnh` → `#...&c=tc`, `Tài Bạch` → `#...&c=tai`); **0** lỗi console, **0** lỗi HTTP 4xx/5xx |

*Ghi chú xử lý trong bước kiểm in:* Lần chạy `kiem_in.mjs` đầu tiên cho ra **52 trang** PDF cho Tử Vi (vượt ngưỡng `40` trang) vì thẻ `<details open>` tự kích hoạt sự kiện `onToggle` khi gắn DOM lúc in, làm nạp và lặp toàn bộ trích dẫn trong 13 chương. Sau khi tắt tự nạp `onToggle` lúc in (`!moHet`), rút gọn dòng tóm tắt căn cứ trong bản in và chỉ in 2 mục chung (`Đường đi của Tứ Hóa`, `Lưu ý`) ở chương `Tổng quan` khi `moHet = true`, PDF Tử Vi xuống còn **28 trang** và đạt toàn bộ phép kiểm.

---

## 3. Đã đổi gì

### 3.1. Công cụ xuất gói & dữ liệu tĩnh

- `luan/tu_vi/ghep/xuat_goi.py` *(mới)*: Kiểm `lint_chu`, kiểm `soat.trung_thanh = dat`, kiểm đủ `rule_id` và cấm ngày sinh thật; xuất `luan/goi/tu_vi/v1/` và kiểm tất định 2 lượt.
- `luan/goi/tu_vi/v1/` *(mới)*: Gói dữ liệu chuẩn cho web. Mã băm **SHA-256** các tệp chính:
  - `y_luan.json` (`731.339` B): `3bb0ca21a560aa1a64ae0da5badaa1a28b6769efdb2fa51b080d97555049ecf9`
  - `loi.json` (`2.194.666` B): `3152eaa40c656e1b71913f55ecdc76bf4b90712dbb379c1188d74e0749f89a05`
  - `kiem/vector.json` (`3.927.976` B): `caf87bc2bc8ca91d4290528572ae7f1350d2ae2d88d65f91ac47af24de1c2f2b`
  - Đầy đủ 12 mã SHA-256 của `can_cu/*.json` được ghi trong [mo_ta.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/goi/tu_vi/v1/mo_ta.json).

### 3.2. Bộ luận nền TypeScript, kiểm khớp & nối vào `web/`

- `web/src/lib/luan/tu-vi/` *(mới)*: `types.ts`, `sha256.ts` (FIPS 180-4 thuần TS), `tvdsl.ts` (port bộ khớp `Chart`/`match`), `khop.ts`, `chon.ts`, `viet.ts`, `index.ts` (`luanTuViNen`), `dac-trung.ts` (`tuZiWeiSangDacTrung`, `tuLaSoSangDacTrung`), `tai-goi.ts` (nạp + nhớ đệm gói và tải lười `can_cu/<slug>.json`). Tương thích cả Next.js lẫn Node 26 native type-stripping.
- `web/scripts/chep_goi_luan.mjs` *(mới)*: Kiểm SHA-256 đủ 15 tệp với `mo_ta.json` và chép gói vào `web/public/goi-luan/tu_vi/v1/` trong bước `prebuild` (bỏ qua `kiem/vector.json`).
- `web/scripts/tu-vi/kiem_khop_luan.mjs` *(mới)*: Kiểm SHA-256, khớp từng byte 50 vector (650 chương), kiểm 100% `can_cu_ids`, kiểm khớp trích đặc trưng `@nhatnguyet/ziwei` và đo tốc độ chạy.
- [web/package.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/package.json), [web/.gitignore](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/.gitignore), [.github/workflows/kiem-web.yml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/.github/workflows/kiem-web.yml): Gắn `chep_goi_luan.mjs` vào `prebuild`, bỏ qua `/public/goi-luan/` trong git của `web/`, thêm bước `node scripts/tu-vi/kiem_khop_luan.mjs` vào CI GitHub.
- [web/src/chu/vi.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/chu/vi.ts), [web/src/components/tuvi/TrangTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangTuVi.tsx), [web/src/components/tuvi/phan-tich.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/phan-tich.tsx), [web/src/styles/site.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/site.css): Thay văn luận mẫu và "Luận điểm chính" giả định bằng bài nền thật 13 chương, nối nhảy từ Tổng quan tới cung đích, thêm "Căn cứ sách (n)" tải lười nguyên văn sách cổ, đợi gói luận trước khi in PDF.
- [docs/thiet_ke/YEU_CAU_VIEC_BO_LUAN.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/YEU_CAU_VIEC_BO_LUAN.md) *(mới)*: Đặc tả gói dữ liệu, bộ luận TypeScript và tiêu chí nghiệm thu WP7.

---

## 4. Ví dụ đầu ra thật (từ `vector.json` & `can_cu/*.json`)

1. **`TV_GIA_01` — Cung Mệnh (`Rõ nét`, `TV.MENH.THAI_AM.PHUC_DUC.02`):**
   - *Bài nền TS:* "Cuộc sống của bạn thường có sự nâng đỡ tự nhiên, gặp khó lại có lối mở bất ngờ. Sống nhẹ nhàng và biết nghĩ cho người khác giúp phúc khí của bạn ngày càng dày dặn."
   - *Căn cứ sách (`rule_id=11575`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 74-77* — `"Thái-âm nguyên thị thủy chi tinh / Thân Mạnh phùng chi phúc tự sinh"`

2. **`TV_GIA_05` — Cung Quan Lộc (`Xu hướng`, `TV.QUAN_LOC.KHONG.CONG_VIEC.01`):**
   - *Bài nền TS:* "Cơ nghiệp của bạn khó lòng mở rộng hay đạt tới tầm vóc lớn lao. Việc tự mình gây dựng chỗ đứng trong nghề nghiệp thường thiếu đi sức bật cần thiết."
   - *Căn cứ sách (`rule_id=15116`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 400-402* — `"nếu không có Hồng Đào thì khó mà làm nên cơ nghiệp, dù có làm nên cũng không thể lớn lao được."`

3. **`TV_GIA_10` — Cung Tài Bạch (`Xu hướng`, `TV.TAI_BACH.VAN_XUONG.TIEN_BAC.04`):**
   - *Bài nền TS:* "Vận tài chính của bạn khởi sắc mạnh mẽ và ngày càng khởi sắc. Dù vậy, đời sống vật chất của bạn khá khắc khổ, mọi khoản thu đều phải đánh đổi bằng công sức nhọc nhằn."
   - *Căn cứ sách (`rule_id=18343`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 251-254* — `"Văn-Xương Miếu vượng thì Phú túc, Gia cát tinh, tài khí vượng."`

4. **`TV_GIA_15` — Cung Phu Thê (`Xu hướng`, `TV.PHU_THE.THAI_DUONG.TINH_CAM.05`):**
   - *Bài nền TS:* "Với bạn nam, đường hôn nhân thuận lợi giúp bạn sánh đôi bên nửa kia có địa vị đáng quý. Tuy vậy, chuyện cưới xin dễ gặp trở ngại, bạn nên kết hôn muộn và chọn người chín chắn để giữ bền vững."
   - *Căn cứ sách (`rule_id=18168`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 242-245* — `"Thái-Dương Tọa thủ miếu cung, lập hôn sự sớm thì vợ chồng sẽ bất hòa. Muộn, vợ chồng mới hòa hợp và làm ăn mới được thịnh vượng. Nam Mạng lấy được vợ quý."`

5. **`TV_GIA_22` — Cung Thiên Di (`Xu hướng`, `TV.THIEN_DI.KINH_DUONG.TIEN_BAC.02`):**
   - *Bài nền TS:* "Môi trường thành thị sầm uất cùng sự hỗ trợ từ xung quanh là nơi giúp bạn làm ăn khấm khá."
   - *Căn cứ sách (`rule_id=18575`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 263-266* — `"Kình-Dương Nhập miếu xuất ngoại được lợi lộc xứng ý. Gia cát tinh, có ở nơi đô hội mới phát tài."`

6. **`TV_GIA_33` — Cung Phúc Đức (`Tùy điều kiện`, `TV.PHUC_DUC.GAP_HOA.PHUC_DUC.06`):**
   - *Bài nền TS:* "Khi có yếu tố tốt nâng đỡ, bạn dễ giảm bớt tác động xấu từ những áp lực bên ngoài lên đời sống tinh thần. Bù lại, khi nền tảng tinh thần bị tác động xấu, phúc phần gia đình dễ hao tổn và tài chính suy giảm. Con cháu trong nhà cũng khó giữ gìn nếp cũ."
   - *Căn cứ sách (`rule_id=15873`):* *Tử Vi Áo Bí Biện Chứng Học, Trang 300-302* — `"Là những vị phúc tinh có khả năng hóa giải được những ảnh hưởng tai hại do các Hung sát tinh tác động cho cung Phúc-đức."`

---

## 5. Chưa xong và rủi ro

1. **Vận hạn Tử Vi (Đại hạn & Lưu niên):** Giữ nguyên quyết định hoãn sang v1.1 như `BAO_CAO_WP6.md`; giao diện lá số vẫn xem được Đại hạn, Lưu niên, Lưu nguyệt, còn bài luận nền hiện luận phần Tĩnh của 12 cung.
2. **Phần chữ Bát Tự nền (WP8) & R12.3 (WP12):** Trang Bát Tự trên web vẫn còn trạng thái "chưa có bài" cho hồ sơ mới; sẽ gỡ bỏ hẳn khi làm WP12 (`BAT_TU_WORKSPACE`) + WP8.
3. **Tinh chỉnh diễn đạt câu chữ trong kho lời Tử Vi:** 4 mẫu bạn góp ý trước WP7 (cùng một số cách dùng từ như *"rất dám"*, *"bản lĩnh tự tôn"*, *"tính cách chi tiêu"*, hoặc chú thích nhẹ cho từ *"thu vén"*) đang giữ nguyên theo mốc WP6 đúng chỉ đạo; nên gom rà sửa đồng loạt sau khi xong phần giao diện web.
4. **Hằng `TAB_TO_CUNG` và đường dẫn kiểm thử tự động chưa đụng:** Bộ kiểm `kiem_in.mjs` giữ ngưỡng 40 trang, `phan-tich.tsx` đã thu gọn phần Căn cứ khi in về 28 trang nên nếu mở rộng thêm nội dung in ở v1.1 cần cân nhắc lại ngưỡng trang.

---

## 6. Cần người dùng quyết

WP7 đã hoàn tất trọn vẹn. Xin người dùng chọn hướng đi kế tiếp:
- **Hướng 1 (Khuyến nghị):** Quay lại thực hiện gói **nâng cấp giao diện 4 phần + chuẩn hóa tiếng Việt trên `web/`** (thanh tab 2 hàng Hướng 2 không viền xám, cân lại lá số Tử Vi ~38/62 kiểu Ouranic, tinh gọn Bát Tự & form `/lap-la-so` bỏ phần thô và "Xem trước"/"01 /", rà chữ `vi.ts`), vì lúc này trên web đã có đủ bài luận Tử Vi thật để vừa sửa giao diện vừa kiểm đọc thực tế.
- **Hướng 2:** Chuyển sang mảng Bát Tự (**WP12** làm C1 ở `BAT_TU_WORKSPACE` trước rồi sang **WP8** viết 120 đoạn nền Bát Tự).
