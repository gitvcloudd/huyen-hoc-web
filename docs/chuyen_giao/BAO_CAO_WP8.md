# Báo cáo hoàn thành WP8 — Bộ luận Bát Tự nền v1 & bỏ trạng thái "chưa có bài" (WP11)

**Ngày hoàn tất:** 06/12/2026 (giờ Việt Nam, `+07:00`)  
**Nhánh làm việc:** `wp8-bat-tu-nen` (gộp cục bộ về `main`)

---

## 1. Kết quả

Hoàn thành trọn vẹn toàn bộ gói **WP8** (*WP8.1 → WP8.2a → WP8.2b → WP8.3a → WP8.3b*) và ô cuối cùng của **WP11** (*bỏ hẳn trạng thái `ChuaCo`*). Từ bây giờ, **mọi hồ sơ Bát Tự lập trên trang** đều hiển thị đầy đủ **11 tab luận giải** tự động dựng ngay trên trình duyệt từ gói `luan/goi/bat_tu/v1/` (tốc độ trung bình `6,86 ms`/lá số, khớp từng byte `50/50` vector với bản Python), gắn **chip căn cứ sáng hai chiều** trên bàn Tứ Trụ, không chốt Dụng/Hỉ/Kỵ, không phán vận cát hung và giữ nguyên văn câu khuyến cáo cuối Chương 7. Riêng các hồ sơ có sẵn bài luận R12 chuyên sâu (như mẫu giả `12/08/1994` hoặc 3 ca cục bộ khi bật `BAT_TU_CA_MAU=1`) vẫn mặc định mở **"Bài sâu"** và có nút chuyển qua lại **"Bài sâu" / "Bài nền"**.

---

## 2. Số đo (trước và sau)

| Hạng mục kiểm | Trước (sau `R12.4` / `WP8.1`) | Sau (`WP8.2` + `WP8.3`) | Ngưỡng yêu cầu |
|---|---|---|---|
| Kho lời & `lint_chu.py` (7 tệp YAML) | `120` đoạn lõi (`chan = 0`) | `314` mục (`120` lõi + `194` bổ sung ở `6` tệp YAML mới), **`chan = 0`** (`7/7` YAML + `ly`/`viec_nen_lam`) | `chan = 0` |
| `lint_chu.py` giao diện `web/src/chu/vi.ts` | `chan = 0` | **`chan = 0`** (`canh_bao = 4`) | `chan = 0` |
| Chấm 10 cổng Python (`cham.py`, 50 lá số giả) | Chưa có bộ ghép đầy đủ | **`50/50` đạt cả 10/10 cổng** (truy nguyên `100%`, đã soát `100%`, mâu thuẫn `0`, lặp 4-gram `<= 2`, tất định `50/50`, `lint_chu` `0` chặn, `KHUYEN_CAO_7` `50/50`, `0` vi phạm phạm vi/thẻ loại) | `50/50` |
| Tỉ lệ chip căn cứ sáng ô trên bàn Tứ Trụ | Chưa đo bài nền 10 chương | Min **`96,61%`**, TB **`99,17%`**, max **`100%`** (`50` lá số) | `>= 85%` |
| Độ dài bài nền 11 tab (`bai`) | Chỉ có lát mỏng 1 đoạn/lá số | Min **`1.741`**, TB **`1.907,1`**, max **`2.104`** chữ/bài | Cân đối, không rỗng |
| Soát độc lập 50 câu phân tầng (`research`) | Vòng 1: `49/50` (`98%`), TB `4,06/5`, min `1` (`4` mục phải sửa, `6` nên sửa) | Vòng 2: **`50/50` (`100%`)**, TB **`4,44/5`**, min **`4/5`**, `0` mục phải sửa/nên sửa | `>= 95%`, TB `>= 4,0/5`, min `>= 3` |
| Bộ ghép thuần TS vs Python (`kiem_khop_luan.mjs`) | Chưa có gói `bat_tu/v1` | **`50/50` khớp từng byte**, tốc độ TB **`6,86 ms`** (max `23,85 ms`), chipMin `96,61%`, `SHA-256` khớp | `50/50` byte, `< 50 ms` |
| Kiểm tĩnh `web/` (`tsc`, `eslint`, `next build`, `kiem_doi`, `kiem_can_cu`, `kiem_khop_luan` Tử Vi) | Đạt trên nền cũ | **`0` lỗi `tsc`**, **`0` lỗi `eslint`**, `next build` sạch `18/18` route, `tu_vi/v1` `50/50` khớp từng byte | `0` lỗi |
| Kiểm khớp bộ tính (`kiem_khop.mjs` trên `:3100`) | `4/4` giả, `7/7` cờ nhà | **`4/4`** lá số giả + **`7/7`** khi bật `BAT_TU_CA_MAU=1` | Trùng từng byte |
| Tương tác Bát Tự (`kiem_tuong_tac_bat_tu.mjs`) | `55/55` (vẫn còn `ChuaCo`) | **`66/66`** trên Chromium & **`66/66`** trên WebKit (gồm chuyển `"Bài sâu"/"Bài nền"` & hồ sơ mới `0` `.bt-chua`) | Mọi mục đạt |
| Tương tác Tử Vi (`kiem_tuong_tac_tu_vi.mjs`) | `45/45` | **`45/45`** (không thoái lui) | `45/45` |
| Trợ năng (`kiem_tro_nang.mjs`) & Tương phản (`kiem_tuong_phan.mjs dong`) | `0` lỗi; `87/87` × 3 theme | **`0` lỗi** trên `16` màn `390px` + `200%`; **`87/87` × 3 theme** (`Sáng`, `Ấm`, `Tối`) | `0` lỗi |
| Xuất PDF (`kiem_in.mjs`) | Hồ sơ mới `1` trang (chưa có bài) | Hồ sơ mới `19/09/1990` in đủ **`17` trang** kèm `KHUYEN_CAO_7`; mẫu R12.4 `26` trang × 3 theme; Tử Vi `29` trang × 3 theme | Đạt mọi mục |
| Hậu trường (`kiem_hau_truong.mjs`) & Quét riêng tư | `110/110`; `0` rò rỉ | **`110/110`**; quét trên `engine/`, `luan/`, `web/`, `.next/`, `docs/chuyen_giao/`: **`0` rò rỉ 3 ca người thật** | `110/110`, `0` rò rỉ |

---

## 3. Đã đổi gì

### 3.1 Tầng đặc trưng, kho lời & bộ ghép Python (`WP8.2a` & `WP8.2b`)
- Mở rộng [chuyen_doi.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/dac_trung/chuyen_doi.py), [DINH_DANG.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/dac_trung/DINH_DANG.md) và [dac_trung_50.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/dac_trung/dac_trung_50.json) (`ds_dai_van`, `ds_luu_nien`, `luc_than.sao_vi_tri`/`goi_y_ma`, `cach_may_ung_vien`, `du_kien_khoa`; lọc bỏ 5 thẻ `TY-01..04, TY-09`).
- Biên soạn mới 6 kho YAML trong [luan/bat_tu/loi/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/loi/): `do_manh.yaml` (`28`), `thap_than.yaml` (`65`), `quan_he.yaml` (`36`), `luc_than.yaml` (`31`), `than_sat.yaml` (`14`), `van_trinh.yaml` (`20`); đồng thời dọn nốt `7` câu mở mang ẩn dụ thời tiết trong [nhat_chu_nguyet_lenh.yaml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/loi/nhat_chu_nguyet_lenh.yaml).
- Xây dựng bộ ghép tham chiếu Python tại [luan/bat_tu/ghep/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/ghep/) (`khop.py`, `chon.py`, `viet.py`, `bo_luan.py`, `xuat_mau_day_du.py`, `xuat_goi.py`) và bộ chấm 10 cổng [cham.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/kiem/cham.py) kèm 5 bài mẫu HTML 11 tab hai cột tại [mau_day_du](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/kiem/mau_day_du/index.html) và hồ sơ soát 50 câu ([ket_qua_soat_50_cau.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/kiem/ket_qua_soat_50_cau.json)).

### 3.2 Gói dữ liệu chuẩn `luan/goi/bat_tu/v1/` & bộ chạy TS (`WP8.3a`)
- **`mo_ta.json`** ([mo_ta.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/goi/bat_tu/v1/mo_ta.json)) — SHA-256: `bf9b741b1a70385e0db50f867d115c98f3927132c0e1ce5fb42242b654209a08`:
  - `y_luan.json` (`314` mục): `cd83cea0caa53ed652685e360faecdd87b1aa44cbdfca1427a0b352fca549be7`
  - `loi.json` (`120` lõi + `194` bổ sung + hằng câu nối): `2822e3e255795f5cdcb2ccebe2761fc69531faf46e45f743e02fb1a3ea5ffd40`
  - `can_cu.json` (`145` thẻ sạch, đã loại trừ `TY-01, TY-02, TY-03, TY-04, TY-09`): `28e0a4e07fc079d008b75dd8f5a351bc50f10d0faac0beffb35a632f93c2d168`
  - `kiem/vector.json` (`50` lá số giả): `2ce44118709de15f757479ff2a26a3a051bf59b627599182a9859eadf8c0d51e` *(không chép ra `web/public/`)*
- Cập nhật [chep_goi_luan.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/chep_goi_luan.mjs) chép có kiểm SHA-256 cả `tu_vi/v1` và `bat_tu/v1` sang `web/public/goi-luan/`; bổ sung trường tùy chọn ở [phieu.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/lib/bat-tu/phieu.ts) và hàm `sha256Hex16` ở [sha256.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/lib/luan/tu-vi/sha256.ts).
- Viết bộ ghép thuần trình duyệt tại `web/src/lib/luan/bat-tu/` (`types.ts`, `dac-trung.ts`, `khop.ts`, `chon.ts`, `viet.ts`, `tai-goi.ts`, `index.ts`), tạo [kiem_khop_luan.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/bat-tu/kiem_khop_luan.mjs) và gắn vào [.github/workflows/kiem-web.yml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/.github/workflows/kiem-web.yml).

### 3.3 Nối giao diện `web/`, bỏ `ChuaCo` & sửa lỗi thanh `.tabs` trên điện thoại (`WP8.3b`)
- [route.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/api/bat-tu/bai/route.ts): trả `{ trang_thai: "nen" }` thay cho `"chua"`; giữ nguyên `?gia=dang`, `?gia=loi`, `GIA_BAT_TU` và 3 ca cục bộ khi bật `BAT_TU_CA_MAU=1`.
- [KhungLuan.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/KhungLuan.tsx), [TrangBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangBatTu.tsx), [vi.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/chu/vi.ts), [bat-tu.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/bat-tu.css), [next.config.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/next.config.ts): xóa hẳn `ChuaCo` & `.bt-chua`, tự tải `taiGoiBatTu()` dựng bài nền khi thiếu bài sâu, thêm cụm nút chuyển **"Bài sâu" / "Bài nền"** và dải chú thích `.bt-nen-ghi`, bổ sung `flex:none` ở [site.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/site.css) dòng `217` để thanh `.tabs` ở `390px` cuộn ngang mượt không co chữ.
- Cập nhật [kiem_in.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/kiem/kiem_in.mjs) và [kiem_tuong_tac_bat_tu.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs); lưu 2 ảnh đối chiếu tại [bat_tu_nen_1440.png](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/wp8_anh/bat_tu_nen_1440.png) và [bat_tu_nen_390.png](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/wp8_anh/bat_tu_nen_390.png).

### 3.4 Danh sách đường dẫn sẵn sàng đồng bộ sang `alt-thien-ban` sau này
- Gói & bộ ghép trình duyệt (chỉ đọc, dùng chung mọi giao diện): `luan/goi/bat_tu/v1/`, `web/scripts/chep_goi_luan.mjs`, `web/scripts/bat-tu/kiem_khop_luan.mjs`, `web/src/lib/bat-tu/phieu.ts`, `web/src/lib/luan/tu-vi/sha256.ts`, `web/src/lib/luan/bat-tu/*`.
- API & chuỗi giao diện chuẩn: `web/src/app/api/bat-tu/bai/route.ts`, `web/src/chu/vi.ts`, `web/next.config.ts`, `web/src/styles/site.css` (luật `@media (max-width:760px) .tabs button { flex:none }`).

---

## 4. Ví dụ (mẫu câu thật trích từ `mau_50_cau_soat.json`)

1. **`BT.LOI.AT.MUI` (`nhat_chu_nguyet_lenh.yaml` — Chương 1, căn cứ `Ất ngày; Mùi tháng`):**  
   *"Bạn sống cẩn trọng, thích tích góp kinh nghiệm thực tế và luôn chăm chút giữ gìn những thành quả mình có. Với người thân, bạn rất chu đáo, âm thầm thu vén từng việc nhà gọn gàng để mọi người yên tâm. Dù vậy, lúc gặp thiếu thốn hay thay đổi bất ngờ, nỗi lo âm ỉ trong lòng dễ làm bạn chùng bước. Chia sẻ thẳng những vướng mắc với người đáng tin giúp lòng bạn nhẹ đi nhiều."*
2. **`BT.LOI.NHAM.SUU` (`nhat_chu_nguyet_lenh.yaml` — trước vs sau soát vòng 2):**  
   - *Trước (ẩn dụ thời tiết gây tính cách):* `"Mặt nước cuối đông phủ sương lạnh cho bạn vẻ ngoài điềm tĩnh, sâu sắc..."`  
   - *Sau (điểm 5/5):* `"Bạn có vẻ ngoài điềm tĩnh, sâu sắc và thói quen quan sát kỹ trước khi lên tiếng. Trong công việc, bạn có trách nhiệm, biết giữ bí mật và ít khi để sự nóng nảy lộ ra ngoài. Khi áp lực kéo dài, lòng bạn dễ chùng xuống và bạn hay thu mình lại với người xung quanh. Chủ động trò chuyện cởi mở với người thân quen sẽ giúp lòng bạn nhẹ nhõm hơn."`
3. **`BT.LOI.BINH.NGO` (`nhat_chu_nguyet_lenh.yaml` — trước vs sau soát vòng 2):**  
   - *Trước:* `"Giữa trưa hè nắng chói chang mang lại cho bạn khí chất mạnh mẽ..."`  
   - *Sau (điểm 5/5):* `"Bạn có khí chất mạnh mẽ, dám nghĩ lớn làm lớn và tinh thần dẫn dắt quyết đoán. Bạn không ngại va chạm trực diện, càng đứng trước thử thách rõ ràng càng bộc lộ bản lĩnh vững vàng. Tuy vậy, sự vội vã và cái tôi cao dễ khiến bạn bỏ sót chi tiết quan trọng hoặc nóng nảy, cáu gắt. Chia đều quãng nghỉ trong ngày giúp sự nhiệt tình của bạn bền lâu."`
4. **`BT.QH.CAN.HOP.NAM_NGAY` (`quan_he.yaml` — Chương 2, sửa khớp `"ngũ hợp"` trong `khop.py`):**  
   *"Bạn có sợi dây tình cảm gắn bó rõ với cha mẹ, người lớn tuổi hoặc những giá trị truyền thống từ thời thơ ấu. Trong nhiều lựa chọn quan trọng, bạn thường cân nhắc kỹ xem quyết định ấy có làm người thân yên lòng hay không."*
5. **`BT.LT.THE.TY-05` (`luc_than.yaml` — Chương 5, dùng thẻ an toàn ngoài 5 thẻ loại):**  
   *"Chuyện tình cảm của bạn đôi lúc dễ rơi vào trạng thái thân quen kéo dài nhưng lại chậm bước sang giai đoạn cam kết rõ ràng. Một khi cả hai cùng chủ động đặt mục tiêu chung thay vì chờ hoàn cảnh đẩy đi, nút thắt dùng dằng sẽ tự mở."*
6. **`BT.TS.MT.NONG` (`than_sat.yaml` — Chương 8, không dịch đen Điều Hầu):**  
   *"Về không gian sinh hoạt, bạn dễ giữ đầu óc tỉnh táo ở những căn phòng thoáng gió, có ánh sáng dịu và tầm nhìn hướng ra cây xanh hay mặt nước. Nếu ở nơi quá bí bách hoặc nóng nực về chiều, tâm trạng bạn rất nhanh căng và dễ cáu."*
7. **`BT.VAN.DV.KIEP_TAI` (`van_trinh.yaml` & `viet.py` — trước vs sau soát vòng 2):**  
   - *Trước (ghép gãy & lộ thuật ngữ):* `"Bài luận nền trình bày... (thiên can Kiếp Tài), Xây quan hệ cộng sự mới, chi tiêu xoay vòng mạnh, tránh chung vốn thiếu giấy tờ."`  
   - *Sau (điểm 4/5):* `"Phần này phác họa nhịp thay đổi qua từng giai đoạn lớn, chưa ấn định tốt hay xấu ở mức chi tiết. Trong chặng 64-74 tuổi hiện tại, bạn có xu hướng mở rộng quan hệ cộng sự mới và xoay vòng tiền bạc khá mạnh, nên tránh góp vốn làm ăn chung nếu thiếu giấy tờ rõ ràng."`

---

## 5. Chưa xong và rủi ro

- **Phạm vi cố ý của bài nền Bát Tự v1:** không chốt Dụng/Hỉ/Kỵ thần và không phán cát hung cụ thể theo năm; lớp luận chuyên sâu vẫn thuộc đường AI (**WP9 / Việc 3**).
- **Lớp mục thử nghiệm trên trình duyệt:** các trạng thái `?gia=dang`, `?gia=loi` và nút hỏi AI ở trang kết quả vẫn giữ nguyên giả lập cho tới khi nối **WP9**, cùng hai trang "Sắp có" (*Xem hợp*, *Thư viện*).
- **Kiểm tra thủ công trên thiết bị thật:** bản dựng đã kiểm tự động trên Chromium + WebKit ở `1440×900`, `720px` và `390×844`; vẫn nên lướt thử tay trên điện thoại thật (Safari iOS / Zalo) trước khi mở bản xem trước công khai.
- **Nhánh thay thế `alt-thien-ban`:** chưa đồng bộ gói `bat_tu/v1` và mã `web/src/lib/luan/bat-tu/` sang worktree `VanThienCac-alt` trong đợt này theo đúng yêu cầu tạm gác của người dùng.

---

## 6. Cần người dùng quyết

1. **`D5` (chuẩn bị mở `WP9` — Đường AI Bát Tự):** chốt dùng gói Gemini miễn phí hay trả phí kèm ngưỡng chi phí/hạn mức để bắt đầu đo thời gian thật R12.4 trên 3 lá số giả.
2. **`D8` (triển khai Vercel):** cho biết thời điểm muốn bật bản xem trước trực tuyến và đặt biến `MA_VAO_TRANG` cùng lệnh `git push` khi bạn đã duyệt kết quả cục bộ trên `main`.
