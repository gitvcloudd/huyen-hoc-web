# Báo cáo triển khai nhánh giao diện `alt-thien-ban` (Mức 3)

> **Cập nhật Vòng 9 (Thiết kế lại lá số Tử Vi gọn tỷ lệ `831px` + bố cục 2 cột cạnh thẻ xem nhanh & tăng mật độ chi tiết chuẩn Nam phái):** 07/12/2026 21:09 (`+07:00`) · **Nhánh Git:** `main` · **Kho nguồn:** `d:\AI AGENTS\Antigravity\Huyen hoc cao cap`
> **Máy chủ cục bộ:** Đã tắt cổng `3100` (`port3100_listen=0`) · **Bản HTML độc lập:** `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` (`3.705,3 KB`)

---

# Phần XVI · Vòng 9 — Thiết Kế Lại Lá Số Tử Vi Gọn Tỷ Lệ `831px` & Tăng Mật Độ Chi Tiết Chuẩn Nam Phái (07/12/2026)

1. **Khóa kích thước lá số về `831px` & đặt sân khấu 2 cột cạnh thẻ xem nhanh ([TrangTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangTuVi.tsx), [alt-tu-vi.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt-tu-vi.css)):**
   - Khóa khung `#fr` về chuẩn `min(831px, 65%)` cạnh thẻ xem nhanh `#tv-xem` dán dọc bên phải (`.tv-stage`, từ `>= 1120px`), hạ kích thước lá số từ `~1436×1436px` xuống `831×893px` ở `1920×1080` và `757×842px` ở `1440×900` để toàn bộ 12 cung nằm gọn trong 1 màn hình máy tính.
2. **Bổ sung đầy đủ lớp dữ liệu tra cứu trên từng ô cung ([core.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/lib/tuvi/core.ts), [LaSo.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/LaSo.tsx)):**
   - Dải màu đầu cung `.c-rib` nổi bật **Đại hạn hiện tại** (đỏ son) và **Tiểu hạn năm xem** (vàng kim).
   - Tô đủ **5 màu Ngũ hành** cho hơn 108 phụ tinh, vòng Bác Sỹ và vòng Thái Tuế; tách vòng Bác Sỹ/Thái Tuế vào đúng cột Cát (trái) / Hung (phải), trả lại chân cung gọn 1 hàng (`Tràng Sinh` · `Tuần/Triệt` · `Tiểu hạn`), xóa triệt để lỗi đè chữ `Bạch Hổ` lên `Tiểu hạn`.
   - Hiển thị độ sáng Nam phái `(M) (V) (Đ) (B) (H)` cho Lục Sát (`Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp`), `Văn Xương`, `Văn Khúc`, `Thiên Hình`, `Thiên Riêu`, `Thiên Mã`.
   - Hiển thị mặc định **Nguyệt hạn (`Th. 1–12`)** và **sao Lưu Niên năm xem** trên dải gạch đứt mảnh `.tvls-luu`.
   - Gọt Thiên Bàn `2×2` thành bảng 2 cột `.cn-kv-2` rõ nhãn `Mệnh chủ ... · Thân cư ...`, và đưa thanh chú giải 5 hành + độ sáng `.tv-chart-leg` vào ngay chân `.frame` (chặn rớt dòng cho `.maj` và `.tv-chart-leg` để bản ảnh PNG `1662px` sắc nét tuyệt đối).
3. **Nghiệm thu & đóng gói (`alt_thien_ban_standalone.html` — `3.705,3 KB`):**
   - Đạt sạch `tsc`, `eslint` (`0` lỗi), `next build` (`26/26`), `kiem_la_so_tu_vi.mjs` (`7` lá số nặng × `5` khổ × `2` theme: `0` tràn ô, `0` cắt chữ, `0` chạm Tuần/Triệt), `kiem_tuong_tac_tu_vi.mjs` (`46/46`), `kiem_tuong_phan.mjs dong` (`87/87` × 2 + `60/60`), `kiem_tro_nang.mjs` (`0` lỗi), `kiem_in.mjs` (`29`/`26`/`17` trang), rà soát ảnh web + ảnh PNG `1662px` qua subagent xác nhận **ĐẠT**, và tắt sạch máy chủ tạm cổng `3100`.

---

# Phần XV · Vòng 8b — Hoàn Thiện Chiều Sâu 4 Lớp Màn 1 Cho `/bat-tu` & `/tu-vi` (07/12/2026)

1. **Tăng chiều cao & chi tiết thực cho hai thẻ mẫu Hero ([DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx), [alt.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt.css)):**
   - **Lá mẫu Bốn Trụ (`/bat-tu`):** Bổ sung đủ linh thú khắc gỗ (`<LinhThuCoDai />`), hàng chip Tàng Can dưới 4 trụ (`Mậu Tân Đinh`, `Canh Nhâm Mậu`, `Đinh Kỷ`, `Mậu Ất Quý`), dây ngoặc mẫu *Tuất Ngọ hợp Hỏa* nối tâm trụ Năm–Ngày (`vectorEffect="non-scaling-stroke"`), và dòng tỷ lệ 5 hành (`Mộc 16% · Hỏa 15% · Thổ 21% · Kim 31% · Thủy 17%`).
   - **Lá mẫu 12 Cung (`/tu-vi`):** Bổ sung dải **Tứ Hóa** (`Lộc Thái Dương`, `Quyền Vũ Khúc`, `Khoa Thái Âm`, `Kỵ Thiên Đồng`) bên dưới bàn 12 cung (tự xếp `2×2` trên khổ vừa/hẹp `<= 1080px` để không cắt chữ).
2. **Đồ hình chìm sân khấu (`HaloNenHero`), nhịp 5 tầng cột trái & dải neo đáy Màn 1 ([TrangMonTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangMonTuVi.tsx), [TrangMonBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangMonBatTu.tsx)):**
   - Dựng `HaloNenHero` căn đồng tâm sau `.alt-hb-card` (La kinh 24 Tiết khí cho Bát Tự, Tinh bàn đồng tâm 12 cung cho Tử Vi; tắt chuyển động khi `prefers-reduced-motion`).
   - Cột trái 5 tầng đồng nhịp với Trang chủ: thêm dòng câu đề nghiêng `.alt-hb-lead` dưới `<h1>` và thay dải bước nhỏ bằng hàng 3 số đại tự `.alt-hb-stats` (`24 | 11 | 150` và `12 | 13 | 4.128`).
   - Đặt dải neo đáy `.alt-hb-cue` (*«Cuộn xuống để lập tứ trụ ↓»* / *«Cuộn xuống để lập lá số ↓»*) ở chính giữa mép dưới màn `1920×1080` và `1440×900` (tự ẩn khi `max-height: 800px` như `1366×768` hoặc màn dọc để không chạm thẻ mẫu).
3. **Đóng gói HTML độc lập & nghiệm thu (`alt_thien_ban_standalone.html` — `3.708,2 KB`):**
   - Xuất mới [alt_thien_ban_standalone.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html), sau đó tắt hẳn máy chủ tạm cổng `3100`.
   - Kết quả kiểm: `tsc` & `eslint` (`0` lỗi), `next build` (`26/26` tuyến), `audit_v8_aspect_ratios.mjs` (`81/81` đạt trên `10` kích thước + standalone `1920×1080`), `kiem_tuong_phan.mjs dong` (`87/87` × 2 tĩnh + `60/60` trạng thái động), `kiem_tro_nang.mjs` (`Tất cả đạt`, `0` lỗi), `kiem_tuong_tac_tu_vi.mjs` (`46/46`), quét bất biến (`engine/` & `goi_bat_tu/` sạch `0` thay đổi, `0` rò rỉ dữ liệu người thật/khóa API) và rà soát pixel qua subagent `5/5` ảnh xác minh cuối đạt `100%`.

---

# Phần XIV · Vòng 8 — Tái Cấu Trúc Khung Màn Đầu Hướng 2, Tối Ưu Đa Tỉ Lệ Khung Hình & Kỷ Luật Một Điểm Nhấn Đỏ (07/12/2026)

1. **Co giãn bề ngang linh hoạt theo tỉ lệ màn hình ([alt.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt.css)):**
   - Mở rộng `.alt-in` từ ống cứng `1240px` sang `clamp(1240px, 86vw, 1520px)` (`padding: 0 clamp(14px, 2.6vw, 42px)`), giúp các màn hình `16:9` (`1920×1080`) và `16:10` (`1920×1200`, `1440×900`) trải rộng tự nhiên, giữ cụm in nghiêng tiêu đề (`âm dương`, `tốt lành`, `Tử Vi`, `Tứ Trụ`) liền một dòng và neo động nút nổi `.cc-le` sát lề tờ sách mà không đè chữ.
2. **Phân tách rõ 2 vai trò màn đầu theo đúng Hướng 2 ([DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx), [TrangMonTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangMonTuVi.tsx), [TrangMonBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangMonBatTu.tsx), [TrangLichVanNien.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangLichVanNien.tsx), [TrangChonNgayTot.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangChonNgayTot.tsx), [TrangXemTuoi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangXemTuoi.tsx), [TrangHoSo.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/TrangHoSo.tsx), [page.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/phuong-phap/page.tsx)):**
   - **Nhóm nghi thức trọn màn đầu (`/`, `/tu-vi`, `/bat-tu`):** Khóa `.alt-hero` và `.alt-hero-band.is-full` chiếm trọn `calc(100svh - 118px)` trên màn ngang (`16:9`, `16:10`, gồm cả `1366×768`), phóng cân xứng thẻ mẫu lên `592px` (`Lá mẫu 12 cung` `504px`, `Thiên Bàn` `640px`) trong trục `1360px` để Section 2 nằm hoàn toàn dưới nếp cuộn. Trên màn xoay dọc cao (`864×1536`, `1080×1920`), tự động khóa trần `780px` và hạ nút cuộn Hero sang viền ngà để nhường điểm nhấn đỏ duy nhất cho biểu mẫu bên dưới.
   - **Nhóm công cụ vào thẳng việc (`/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`):** Thay Hero giả bằng dải tiêu đề ngang tinh gọn `<TieuDeCongCu />` gắn trực tiếp công tắc chế độ / bảng tóm tắt ở góc phải, đưa toàn bộ tờ lịch + cung Mặt Trời + 12 canh giờ, bàn lọc 6 việc 1 hàng + 2 cột thẻ ngày tốt, 4 thẻ Xem tuổi, danh sách Hồ sơ và tờ sách Phương pháp hiển thị trọn vẹn ngay trên Màn 1.
3. **Kỷ luật 1 điểm nhấn đỏ & thu gọn thanh xem thử standalone ([xuat_standalone_alt.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/xuat_standalone_alt.mjs)):**
   - Đổi toàn bộ `.alt-subtabs` và `.alt-viec-pills` đang chọn sang chất liệu thẻ ngà viền vàng đồng + ấn tròn `26px` (bỏ hẳn khối nền đỏ đặc tranh chấp với CTA).
   - Thu gọn thanh `.vtc-demo-bar` của [alt_thien_ban_standalone.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html) xuống viên thuốc nhỏ trung tính `❖ Đổi màn xem thử` ở góc dưới trái, trả lại chiều cao chuẩn `y = 0` cho thanh đầu trang.
   - Đạt sạch `81/81` kịch bản hình học đa tỉ lệ (`10` khổ màn hình `1920×1080`, `1366×768`, `1920×1200`, `1440×900`, `950×980`, `1080×1920`, `864×1536`, `768×1024`, `390×844`, `320×640` + standalone `1920×1080`, `0` tràn ngang, `<= 1` nút đỏ trên mọi màn), `tsc` & `eslint` (`0` lỗi), `kiem_tuong_phan dong` (`87/87` × 2 tĩnh + `60/60` động), `kiem_tro_nang` (`0` lỗi), `kiem_cong_cu_muc3` (`22/22`), `kiem_tuong_tac_tu_vi` (`46/46`), `kiem_tuong_tac_bat_tu` (`79/79`), `kiem_duong_noi` (`70/70`), `kiem_hau_truong a5,a6,b1,b8,b9,tn` (`36/36`), và `17/17` ảnh rà soát pixel qua subagent đạt `100%`.

---

# Phần XIII · Vòng 7 — Tối Ưu Chống Méo Đa Khổ & Màn Xoay Dọc, Thiết Kế Lại Lá Mẫu Tử Vi & Hero Toàn Trang (07/12/2026)

1. **Thiết kế lại `LÁ MẪU · MƯỜI HAI CUNG` trên Hero `/tu-vi` ([DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx), [alt.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt.css)) & bàn `4×4` Trang chủ ([TrangChu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/trang-chu/TrangChu.tsx)):**
   - Thay hoàn toàn 12 ô xám bo tròn và nét nối dày đè chữ bằng Địa bàn `4×4` góc vuông viền vàng đồng, an đủ 12 cung chuẩn cách *Tử Phủ đồng cung tại Dần* tô đúng 5 màu Ngũ hành.
   - Đưa tia Tam hợp (`1,2px`) và Xung chiếu (`1,05px` nét đứt) dùng `vector-effect="non-scaling-stroke"` vào trong Thiên Bàn nằm phía sau bảng hiệu nền đặc `Tử Phủ triều viên`, giữ nét tơ mảnh ở mọi kích thước và tuyệt đối không cắt ngang chữ.
2. **Thiết kế mới Hero & thân trang `Chọn ngày tốt`, `Xem tuổi`, `Lịch vạn niên`, `Hồ sơ`, `Phương pháp` ([TrangChonNgayTot.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangChonNgayTot.tsx), [TrangXemTuoi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangXemTuoi.tsx), [TrangLichVanNien.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/lich/TrangLichVanNien.tsx), [page.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/phuong-phap/page.tsx), [SapCo.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/SapCo.tsx)):**
   - Bổ sung tiêu đề hai sắc thái, dải chip điểm nhấn, nút hành động và 5 thẻ minh họa cổ điển riêng (*Bàn Trạch Nhật 6 việc `開囍土宅行契` + 12 Trực*, *Niên giám Hoa giáp* gắn linh thú khắc gỗ `<LinhThuCoDai />` tự đổi theo tuổi đang chọn, *Tờ lịch đại tự hôm nay*, *Sổ mệnh lưu cục bộ*, *Tàng thư đối chiếu* `R12.5`).
   - Nâng bàn lọc lên khung sớ ke góc chữ `L` vàng đồng (`.alt-so-panel`), thẻ kết quả ngày tốt sang bố cục 2 phần có tờ lịch ngày bên trái, và 4 khối Xem tuổi có ấn linh thú mộc bản.
3. **Chống méo màn hình xoay dọc & bề ngang hẹp (`320px` → `1440px`) + Nghiệm thu 100%:**
   - Giữ Hero 2 cột cân xứng ở khổ màn dọc `880px–1080px` (`900px`, `950px`, `1024px`, `1080×1920`), căn trục giữa đồng bộ ở `540px–879px` xóa sạch khoảng trống lệch phải, khóa trần `.alt-hero` (`760px`), cố định tỉ lệ cung Mặt Trời `1000/150`, chia lưới Đại vận `2×5` ở `560px–959px`, căn giữa dọc Tàng Can ở `521px–879px`, khóa đường gióng ngang 4 trụ và tự ngắt dòng nút dài ở khổ siêu hẹp `320px`.
   - Đạt sạch `80/80` tổ hợp đa khổ (`8` kích thước từ `320×640` đến `1440×900` × `10` tuyến, `0` lỗi), `tsc` & `eslint` (`0` lỗi), `kiem_tuong_phan dong` (`100%`), `kiem_tro_nang` (`0` lỗi), `kiem_cong_cu_muc3` (`22/22`), `kiem_tuong_tac_tu_vi` (`46/46`), `kiem_tuong_tac_bat_tu` (`79/79`), `kiem_duong_noi` (`70/70`), `kiem_la_so_tu_vi` (`100%`), `kiem_hau_truong b1,b8,b9,tn` (`17/17`), audit mắt qua subagent `9/9` ảnh xác minh cuối đạt `100%`, và cập nhật [alt_thien_ban_standalone.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`3.671,0 KB`).

---

# Phần XII · Vòng 6 — Thiết Kế Lại Bốn Trụ Cổ Điển & Thẻ Mẫu Hero `/bat-tu` (07/12/2026)

1. **Gỡ bỏ khung bồn xám-vàng bao ngoài & dựng 4 thẻ sớ góc vuông cổ điển ([BanTuTru.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/BanTuTru.tsx), [TrangBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangBatTu.tsx), [bat-tu.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/bat-tu.css)):**
   - Bỏ hẳn hộp bo tròn `.bt-ban` bọc ngoài 4 trụ; chuyển `#lcol` sang nền phẳng `--bg` (`#F1EFEB`) để 4 trụ trải rộng đủ `1240px` và các ngoặc quan hệ trên/dưới nổi trực tiếp trên nền trang (đảo nhịp `#bt-chan-dung` và `#rc` sang `.kq-sec-alt` `#EBE3D4`).
   - Dựng 4 trụ dạng thẻ sớ góc vuông `0px`: `Trụ năm / Trụ tháng / Trụ giờ` mang thanh đỉnh vàng đồng `2.5px` (`#B08034`) kèm lớp tán giấy ngà ấm ở mũ thẻ; `Trụ ngày` mang thanh đỉnh chu sa `2.5px` (`#9A2A1E`) + thanh đáy vàng đồng `2px` + tán hồng ngà dịu.
   - Đồng bộ viên thuốc Thập Thần trên cả 4 trụ (viền mảnh cho 3 trụ thường, chu sa đặc duy nhất ở **`Nhật chủ`**; đổi nút tải PNG sang viền mảnh + dòng tóm ngày sinh `.bt-sinh-tom` để không tranh điểm nhấn đỏ), kèm ấn chữ Hán Thập Thần 2 chữ xếp dọc góc phải trên (`偏/財`, `食/神`, `日/主`, `比/肩` từ phông tự chứa `VTC Han` `108` chữ, `21.236 B` — [phong_han.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/scripts/phong_han.mjs), [fonts.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/fonts.css)).
2. **Chữ `Tinos` lớn theo màu Ngũ hành, không đóng hộp pastel & Tàng Can dàn ngang bằng chiều cao:**
   - Bỏ hẳn các nút hộp nền pastel quanh Thiên Can và Địa Chi; thay bằng khoang giấy thoáng chia vạch mảnh `1px`, chữ Quốc ngữ `Tinos` `42px` căn giữa mang đúng sắc độ Ngũ hành (Mộc `#1C5E40`, Hỏa `#9A2A1E`, Thổ `#734C00`, Kim `#4D535E`, Thủy `#234B82` đạt chuẩn tương phản cả 2 chế độ Sáng/Tối) đi đôi với chữ Hán chìm `50px` bên phải và linh thú khắc gỗ `36×36px` đặt chính tâm dưới Địa Chi.
   - Xếp 1–3 Tàng Can thành 1 hàng ngang ô vuông mảnh (`@container khay (min-width: 660px)`) giữ 4 trụ cao bằng nhau tuyệt đối, tự động gập 1 cột `>= 44×44px` trên điện thoại `390px`; bên dưới là *Nạp âm* in nghiêng và chú thích *Trường sinh / Không vong / Dịch Mã* gọn nhẹ. Đồng bộ thẻ mẫu `LÁ MẪU · BỐN TRỤ` trên Hero `/bat-tu` ([DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx), [alt.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt.css)).
3. **Nghiệm thu tự động (`http://localhost:3100`):**
   - Đạt sạch `100%`: `tsc` & `eslint` (`0` lỗi), `next build` (`26` route), `kiem_hau_truong b1,b8,b9,tn` (`17/17`), `kiem_tuong_phan dong` (`87/87` × 2 tĩnh + `60/60` động), `kiem_duong_noi` (`70/70` ca × 7 khổ × 2 theme), `kiem_tuong_tac_bat_tu` (`79/79` Chromium & WebKit — giữ trọn từ điển chạm `<TheChon />`, bấm đường nối và sáng căn cứ `.sang`), `kiem_tro_nang` (`0` vùng chạm `< 44px`, `0` tràn ngang), `kiem_in` (`29`/`26`/`17` trang, trang 1 đủ `甲戌壬申庚午辰`), và [alt_thien_ban_standalone.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`3.510,1 KB`).

---

# Phần XI · Vòng 5 — Tách Riêng `/tu-vi`, `/bat-tu`, `/ho-so` `1240px`, Thanh Công Cụ Lề Phải & Dải Màu Chuyển Vùng Sáng (07/12/2026)

1. **Xóa sổ trang gộp `/lap-la-so` & thanh phụ `.kq-subwrap` (`ThanhKetQua.tsx`):**
   - Nút hành động góc phải trên [ThanhDau.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/ThanhDau.tsx) đổi thành nút viền mảnh `.alt-cta-vien` dẫn về `/ho-so` (*«Hồ sơ của tôi»*), không tô nút đỏ đặc trên header.
   - Các đường dẫn chia sẻ cũ `/ho-so/[ma]/tu-vi#...` và `/ho-so/[ma]/bat-tu#...` ([KetQua.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/KetQua.tsx)) tự động chuyển thẳng sang phần kết quả trên `/tu-vi#ma=...` và `/bat-tu#ma=...` bằng `location.replace`, giữ nguyên toàn bộ quy tắc riêng tư phần `#`.
2. **Dựng riêng trọn vẹn `/tu-vi`, `/bat-tu`, `/ho-so` rộng đủ `1240px` + Thanh công cụ neo sát lề phải:**
   - Hero lớn 2 cột `1240px` ([DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx)) có thẻ mẫu riêng từng trang (*Lá mẫu 12 cung* vẽ tia Tam phương qua thiên bàn, *Lá mẫu Bốn trụ*, *Hồ sơ mẫu*).
   - Dải mỏng tự điền từ Hồ sơ ([DaiTuDienHoSo.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/nhap/DaiTuDienHoSo.tsx)) đi kèm biểu mẫu nhập riêng từng môn ([FormMonRieng.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/nhap/FormMonRieng.tsx): `PhieuNhapTuVi` bo mềm `24px` 3 khu `壹/貳/參` + 12 canh giờ; `PhieuNhapBatTu` ke góc chữ L lưới `3×2`; `PhieuTaoHoSo` trên `/ho-so`).
   - Kết quả hiển thị ngay bên dưới trên cùng trang ([TrangMonTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangMonTuVi.tsx), [TrangMonBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangMonBatTu.tsx)) theo từng section `1240px` khoảng cách thoáng `62px–88px`, tờ sách luận `.kq-luan-sheet` (`#FBFAF8` viền đỉnh vàng), hiệu ứng cuộn `IntersectionObserver` thật ([use-reveal.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/lib/use-reveal.ts)), và thanh công cụ mảnh neo sát lề phải ([ThanhCongCuNoi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/ThanhCongCuNoi.tsx)).
3. **Bảng màu Sáng chuyển vùng & số đo nghiệm thu (`http://localhost:3100`):**
   - Áp chuẩn dải nền đá ngà `#F1EFEB`, thẻ trắng sữa `#FBFAF8`, dải chuyển vùng cát ấm tan biên `#EBE3D4`, quầng vàng `.alt-dem-band` và chân trang lụa dệt `#F6ECD6 → #EADBBB` đính thoi `◇` ([alt-theme.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt-theme.css), [alt.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/alt.css)).
   - Đạt sạch `100%`: `tsc` & `eslint` (`0` lỗi, `0` cảnh báo), `next build` (`26` route), `kiem_tuong_phan` (`87/87` × 2 tĩnh + `60/60` động), `kiem_tuong_tac_tu_vi` (`46/46` Chromium & WebKit), `kiem_tuong_tac_bat_tu` (`79/79` Chromium & WebKit), `kiem_cong_cu_muc3` (`22/22`), `kiem_tro_nang` (`0` vùng chạm `< 44px`, `0` tràn ngang ở `390px` & `720px`), `kiem_duong_noi` (`70/70`), `kiem_la_so_tu_vi` (`100%`), `kiem_in` (`29`/`26`/`17` trang), `kiem_hau_truong` (`111/111`), và [alt_thien_ban_standalone.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html) (`3.502,4 KB`, hiệu ứng cuộn & công cụ nổi chạy ngoại tuyến `100%`).

---

# Phần X · Vòng 4 — Đại tu Hệ màu 2 Chế độ, Định danh Đầu trang & Cải tổ 4 Tầng Trang Bát Tự (07/12/2026)

Thực hiện đồng bộ qua 4 đợt liên tiếp trên `main` nhằm giải quyết triệt để các vấn đề nền vàng gắt/tách band khi cuộn, đầu trang Tử Vi – Bát Tự giống nhau, form nhập lệch cột trái, và thứ tự ưu tiên trên trang Bát Tự theo thiết kế chuẩn [GHI_CHU_CAI_TO_GIAO_DIEN_BAT_TU_2026-12-07.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/thiet_ke/bat_tu/GHI_CHU_CAI_TO_GIAO_DIEN_BAT_TU_2026-12-07.md):

## 1. Kết quả chính

1. **Chốt đúng 2 chế độ `Sáng` / `Tối` (bỏ hẳn theme `Ấm`) & làm dịu nền (`3600806`):**
   - Gỡ toàn bộ `[data-theme="am"]` ở `theme.ts`, `ThemeMenu.tsx`, `alt-base.css`, `alt-theme.css`, `ngu-hanh.css`, `bat-tu.css`, `site.css`, `alt.css` và các kịch bản `scripts/kiem/`; chuyển nút chọn theme thành nút **bật/tắt 1 chạm `.thm-b`**.
   - Tinh chỉnh chế độ Sáng: nền tổng thể giấy ngà nhẹ `--bg: #F3F0EA`, nền thẻ trắng sáng `--card: #FCFBF8` kèm ánh vàng mỏng `--card-sheen`, Header `--hdr-rgb: 252,251,248` & `--util-bg: #F8F6F1`, chuyển phân khu `.alt-sec-alt` dùng gradient tan vào nền (`linear-gradient`) bỏ viền cắt ngang.
2. **Định danh riêng từng trang (`/tu-vi`, `/bat-tu`, `<DauTrang />`) & cân đối form nhập (`c63947c`):**
   - Mở 2 tuyến riêng [tu-vi/page.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/tu-vi/page.tsx) và [bat-tu/page.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/bat-tu/page.tsx); cập nhật `ThanhDau.tsx`, `TrangChu.tsx`, `TrangXemTuoi.tsx` (giữ `/lap-la-so` tương thích ngược).
   - Tạo [DauTrang.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/DauTrang.tsx) (`.alt-hero-band` dùng grid CSS `64×64` không phụ thuộc URL ngoài, thẻ mẫu riêng cho 8 `loai`), gắn lên `LapLaSo.tsx`, `TrangLichVanNien.tsx`, `TrangChonNgayTot.tsx`, `TrangXemTuoi.tsx`, `TrangHoSo.tsx` và `phuong-phap/page.tsx`; cân lại `LapLaSo.tsx` theo trục `max-width: 980px` đưa danh sách hồ sơ xuống dưới dạng lưới 2 cột.
3. **Cải tổ 4 tầng + Từ điển chạm + Sách luận liền mạch + 2 khối kết trên `/ho-so/[ma]/bat-tu` (`35f5f82` & tinh chỉnh Vòng 4):**
   - Tạo từ điển bình dân [tu-dien.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/lib/bat-tu/tu-dien.ts) (Nhật chủ, Địa chi, Thập thần, 12 Trường sinh, Hợp/Xung/Hình/Hại, Cung vị; `lint_chu.py`: `chan=0, canh_bao=0`).
   - Đổi `BanTuTru.tsx` sang **4 thẻ sớ dọc liền mạch** (chữ Quốc ngữ `Tinos` làm chính + chữ Hán mờ bên phải giữ text node cho PDF + `<LinhThuCoDai />` + *Nạp âm* `@nhatnguyet/am-lich`), chỉnh `KhoiNguHanh.tsx` thẳng trục `84px` kèm hộp lưu ý chống hiểu nhầm bù màu/đồ hành, đặt `<TheChon />` gắn từ điển chạm ngay dưới `#ban`.
   - Sắp xếp đúng thứ tự 4 tầng trong `TrangBatTu.tsx` & `KhungLuan.tsx`: Tầng 1 Nhật chủ & Nét riêng lên đầu → Tầng 2 Bàn 4 Trụ + Ngũ hành → Tầng 3 Sách luận liền mạch 11 chương (Mục lục dính `.tabs-bt` bên trái + công tắc `[Đọc liền mạch | Từng chương]`, hạ ngưỡng `@container luan (min-width: 740px)` giữ cột căn cứ sticky ở 1440px) → Tầng 4 `<ThuocVan />` (`container: thuoc/inline-size`) gắn đầu Chương 10 + 2 khối kết [KhoiKet.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/KhoiKet.tsx) (`KhoiDucKet` 2 cột & `PhuLucLapTru` `1–2–3–4` từ `phieu.json`). Giữ trọn trang 1 PDF.
4. **Đồng bộ đọc liền mạch Tử Vi & sửa lỗi phát hiện từ đối chiếu:**
   - Cập nhật `TrangTuVi.tsx`, `phan-tich.tsx` (`<h2 className="ttl">`) và `alt-tu-vi.css` với mục lục dính + 13 chương liền mạch và công tắc `.tv-kieu`.
   - Vá focus `Escape` cho Popover 37 sao trên WebKit (`TrangTuVi.tsx#207`), `z-index` lưới mẫu Hero `/tu-vi`, và tinh chỉnh chữ Hán mờ góc phải trên + pill `Không vong (năm)` xuống dòng gọn trên mobile `390px`.

## 2. Số đo kiểm chứng (trên cổng `3101`, đã tắt sạch sau khi xong)

| Phép kiểm | Kết quả Vòng 4 |
|---|---|
| `npx.cmd tsc --noEmit -p .` & `npx.cmd eslint .` | **Đạt (`0` lỗi)** |
| `python ..\luan\chung\lint_chu.py src\lib\bat-tu\tu-dien.ts` | **Đạt (`chan=0, canh_bao=0`)** |
| `npm.cmd run build` (`Next.js 16.4.6`) | **Đạt (`26` route gồm `/tu-vi`, `/bat-tu`, `0` lỗi)** |
| `kiem_tuong_phan.mjs` (tĩnh & `dong`) | **Đạt (`Sáng: 87/87`, `Tối: 87/87` + mọi ca động đạt)** |
| `kiem_lich.mjs`, `tu-vi/kiem_khop_luan.mjs`, `bat-tu/kiem_khop.mjs` | **Đạt 100% (`0` lỗi; Tử Vi `50/50`)** |
| `kiem_tuong_tac_tu_vi.mjs` (Chromium & WebKit) | **Chromium `42/42` · WebKit `42/42`** |
| `kiem_tuong_tac_bat_tu.mjs` (Chromium & WebKit) | **Chromium `79/79` · WebKit `79/79`** *(bản sửa cuối Chromium xác nhận lại `79/79`)* |
| `kiem_cong_cu_muc3.mjs` & `kiem_tro_nang.mjs` | **`22/22` · `0` lỗi trợ năng & phóng `200%`** |
| `kiem_duong_noi.mjs` & `kiem_la_so_tu_vi.mjs` | **`70/70` ca (5 lá số × 7 khổ × 2 theme) · `100%` ô cung/Tuần Triệt** |
| `kiem_hau_truong.mjs` | **`111/111` đạt** (gồm lớp mã `3102`, `bo-tinh`, `23:30` giờ Tý) |
| `kiem_in.mjs` (PDF A4) | **Đạt 100%** (Tử Vi `29` tr., Bát Tự `28` tr. giữ trọn trang 1 + `甲戌壬申庚午辰` + `"Thân vượng hay nhược"`, Bài nền `17` tr.) |
| `chup_alt.mjs` & Audit subagent | **`64` ảnh (`0` tràn ngang, `0` lỗi console; đã xóa `*_am_*`)** |
| `xuat_standalone_alt.mjs` & kiểm ngoại tuyến `file:///` | **`3457.0 KB` (`0` lỗi console, `0` tràn ngang 1440/390, `0` rò rỉ `3_ca_mau`/khóa)** |

---

# Phần IX · Vòng 3.6 — Đồng bộ Đường AI `WP9` / `R12.5`, Step-Tick Serverless Vercel (`D8`) & Bản HTML Độc lập Thử nghiệm (06/12/2026)

Hoàn tất đồng bộ trọn bộ tính năng hậu trường AI & triển khai đám mây từ `main` sang `alt-thien-ban` trước khi đẩy GitHub, đồng thời xuất bản tệp HTML đơn tự chứa để người dùng mở trực tiếp bằng `file:///` thử nghiệm toàn bộ giao diện Á Đông cổ điển:

## 1. Kết quả

- **Đồng bộ `R12.5` (`d1f91353`, `87` tệp) & Đường AI `WP9`:** Nâng cấp `engine/bat_tu/` và `goi_bat_tu/` lên gói `R12.5` tách bước; nối thật route `/api/hoi-ai` (ngữ cảnh ẩn danh 2 tầng `B4`, kết hợp cùng nút `Chép cho AI` sẵn có trong `<HoiAI />`) cho cả Tử Vi lẫn Bát Tự, và nối luồng **«Luận chuyên sâu bằng AI»** (`/api/bat-tu/bai` `GET`/`POST`) trên trang Bát Tự mà vẫn bảo toàn 100% bố cục cuộn dọc `1240px`, Popover 37 sao và hoạt cảnh Khai Môn Vòng 3.5c.
- **Sẵn sàng Vercel Hobby `D8` (`$0`, không cần cơ sở dữ liệu ngoài):** Tích hợp `web/vercel.json` (`maxDuration: 60`, `includeFiles: "bo-tinh/bat_tu/**"`), cầu nối HTTP nội bộ trong `chay-py.ts` khi `VERCEL === "1"`, và route tách bước `POST /api/bat-tu/buoc` kèm lưu trữ theo khóa băm ẩn danh `localStorage["hh-ai-bt:<mã>"]` để mỗi bước luận AI nằm gọn dưới ngưỡng `60` giây của gói Hobby.
- **Bản HTML độc lập tự chứa (`docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html`, `~1,56 MB`):** Viết script `web/scripts/xuat_standalone_alt.mjs` tự nhúng toàn bộ CSS biên dịch, bộ phông tiếng Việt + `"VTC Han"` dạng `data:font/woff2;base64` và dữ liệu tương tác của **9 màn hình** (`Trang chủ` kèm Khai Môn & 12 cung Thiên Bàn, `Lập lá số`, `Tử Vi` đủ 13 chương + Căn cứ sách + 66 khóa sao Popover + Phóng to 2×, `Bát Tự` đủ 11 chương × 2 chế độ + tô sáng Tứ Trụ, `Lịch vạn niên` 3 chế độ, `Chọn ngày tốt` 6 nhóm việc, `Xem tuổi`, `Hồ sơ`, `Phương pháp`) cùng thanh đổi nhanh 3 theme `Sáng / Ấm / Tối` và nút `Mở lại Khai Môn`, chạy ngoại tuyến `100%` (`0` yêu cầu mạng ngoài).
- **Kiểm thử tự động trên cổng `3101` & ngoại tuyến:** Đạt sạch `chep_bo_tinh` (`87` tệp `R12.5`), `kiem_khop_luan` Tử Vi `50/50` & Bát Tự `50/50`, `kiem_lich` `5/5`, `tsc` (`0` lỗi), `eslint` (`0` lỗi), `next build`, `kiem_khop` (`4/4` ca giả từng byte), `kiem_hau_truong b6,chep` (`10/10` gồm `/api/hoi-ai` và `/api/bat-tu/buoc`), `kiem_tuong_tac_tu_vi` (`42/42`), `kiem_tuong_tac_bat_tu` (`75/75`), `kiem_cong_cu_muc3` (`22/22`), và kiểm ngoại tuyến `alt_thien_ban_standalone.html` trên cả khổ `1440px` & `390px` (`0` tràn ngang, `0` lỗi console, `0` kết nối mạng).

---

# Phần VIII · Vòng 3.5 — Hoạt cảnh "Khai Môn Vấn Thiên Các" Mở Đại Môn Lần Đầu Phiên (06/12/2026)

Triển khai hoạt cảnh mở màn **"Khai Môn"** đúng tinh thần kiến trúc đại môn / cửa bức bàn Á Đông hai cánh xoay 3D sang hai bên khi người dùng vào trang lần đầu trong mỗi phiên trình duyệt (không dùng cơ chế bình phong trượt ngang phẳng):

## 1. Kết quả

- **Script trước sơn trong `<head>` (`KHAI_MON_SCRIPT` trong `web/src/lib/theme.ts` & `web/src/app/layout.tsx`):** Đặt khóa `sessionStorage["hh-khai-mon"] = "1"` ngay trước lúc trình duyệt vẽ `<body>`, đặt `data-khai-mon="dong"` để tránh chớp nội dung nền (FOUC), tự bỏ qua khi đang ở `/vao`, khi bật `prefers-reduced-motion: reduce`, khi đã có khóa phiên hoặc khi trình duyệt chặn `Storage` (`try/catch` thoát sớm trước khi đặt `dataset.khaiMon`). Sau `2×rAF + 70ms` chuyển `data-khai-mon="mo"` và đến `1920ms` tự gỡ thuộc tính để `.khai-mon` chuyển về `display: none`.
- **Thành phần Server Component `<KhaiMon />` (`web/src/components/khung/KhaiMon.tsx`, chuỗi UI `KHAI_MON_UI` trong `web/src/chu/vi.ts`):** Dựng hai cánh đại môn đối xứng 50/50 (`.km-canh.is-trai`, `.km-canh.is-phai`), mỗi cánh gồm xà trên/dưới (`.km-xa`) gắn 5 đinh đồng (`.km-dinh`, tổng 20 đinh đồng), khung pano giật cấp 4 góc triện (`.km-goc`) kèm hoa văn SVG tĩnh, hai vòng cửa đồng bát giác (`.km-vong-cua`) tại `62%` chiều cao nối qua thanh then ngang (`.km-then`), khe sáng vàng giữa cửa (`.km-khe-sang`), và biển ấn thu gọn vừa khít đặt cao ở `38%` (`34%` trên di động) chỉ gồm dấu triện chữ Hán `<AnTrien size={76} />` (`問`) và 2 chữ **`VẤN THIÊN`** ngay bên dưới.
- **Một hệ cửa duy nhất & biển ngà tách màu cửa (`web/src/styles/alt-theme.css`, `web/src/styles/alt.css`):** Xóa bỏ hoàn toàn biến `--km-*` theo từng chủ đề trong `alt-theme.css`, cố định duy nhất bảng màu cửa gỗ lim trầm bản Sáng trực tiếp trên `.khai-mon`. Chuyển riêng biển `.km-khoa-an` sang chất liệu **giấy tuyên ngà sáng ấm** (`#F7F1E5 → #E9DFCA`) bọc viền đồng `#C89B3F`, đường chỉ lồng kép chu sa mép trong và bóng đổ tách khối khỏi mặt gỗ sẫm; đặt `.km-ten` (`VẤN THIÊN`) sang mực tàu `#23160F` (`font-weight: 700`, `letter-spacing: .22em; text-indent: .22em;`), khóa trọn bộ thuộc tính SVG của `.km-an-wrap` (`.an-nen { fill: #9A2A1E; stroke: none }`, `.an-vien { stroke: #F3E2C0 }`, `.an-chu { fill: #FBF8F2 }`) để đồng nhất tuyệt đối trên mọi theme `sang`, `am`, `toi`. Chuỗi chuyển động gồm: tháo then / xoay nhẹ khoen & lóe khe sáng (`0–380ms`) → mờ dần biển ấn (`340–760ms`) → hai cánh cửa mở xoay 3D `±102%` `rotateY(∓22deg)` trong không gian `perspective: 1800px` (`460–1740ms`), giữ `pointer-events: none` suốt quá trình mở và ẩn tuyệt đối khi in (`@media print`).
- **Kiểm thử Vòng 3.5c trên cổng `3101`:** Đạt sạch `kiem_tuong_phan.mjs` (`87/87` × 3), `npm run build` (`22` route, `0` lỗi), `kiem_tuong_tac_tu_vi.mjs` Chromium (`42/42` gồm đủ 3 bài kiểm `#khai-mon`); kiểm mắt qua tác tử 4 ảnh Khai Môn (`1440` sáng đóng, `1440` trang tối vẫn đồng nhất 100% cả cửa gỗ lẫn biển ngà & ấn thoi không viền thừa, `1440` hé mở và `390` di động đóng) đạt toàn bộ. *(Các bài kiểm `tsc`, `eslint`, `kiem_cong_cu_muc3` `22/22`, `kiem_tro_nang`, `kiem_hau_truong a4,a5,tn,ma` `30/30`, `kiem_tuong_phan dong` và `chup_alt` `52` ảnh đã qua sạch ở các lượt Vòng 3.5 trước tinh chỉnh CSS cuối này)*.

---

# Phần VII · Vòng 3.4 — Đồng bộ Bài luận nền Bát Tự (`WP8` / `R12.4`), Xuất dữ liệu lá số cho AI & Từ điển 37 Sao Tương tác (06/12/2026)

Thực hiện trọn vẹn cả 3 hạng mục nâng cấp mã web & dữ liệu trên nhánh `alt-thien-ban` (giữ riêng phần biên soạn luật Đại hạn/Lưu niên của Tử Vi `v1.1` và API AI tự động `WP9` sang luồng lý thuyết riêng):

1. Đồng bộ trọn gói bài luận nền **Bát Tự `WP8`** (`luan/goi/bat_tu/v1/`) cùng bộ tính **`R12.4` (`653292e1`)** từ `main`, loại bỏ hẳn trạng thái trống `"Chưa có bài luận"` và bổ sung công tắc chuyển nguồn `[Bài sâu | Bài nền]` trên các lá số đã có bài sâu.
2. Thêm chức năng **Chép dữ liệu lá số cho AI (`Chép cho AI`)** dưới dạng Markdown có cấu trúc rõ ràng cho cả **Tử Vi** và **Bát Tự**, tôn trọng tùy chọn ẩn tên/ngày sinh riêng tư.
3. Dựng **Từ điển giải nghĩa tương tác cho 37 sao cốt lõi** (`#tv-sao-pop`) trên trang Tử Vi, bấm xem được trực tiếp từ Hộp xem nhanh `#tv-xem`, 4 ô Tứ Hóa và từ chính chữ sao trên lá số 4×4 (máy tính).

## 1. Kết quả

- **Bát Tự nền `WP8` chạy hoàn toàn tại trình duyệt:** Mọi hồ sơ Bát Tự mới lập nay tự động hiển thị đủ **11 tab luận giải** có dẫn chứng 2 chiều (`Đọc bài` / `Xem căn cứ` bấm chip làm sáng ô Can Chi trên bàn Tứ Trụ) và không còn `.bt-chua`; riêng lá số có bài sâu (như mẫu `12/08/1994`) có cặp nút `[Bài sâu | Bài nền]` ngay cạnh `[Đọc bài | Xem căn cứ]`. Đã thêm quy tắc `luan/goi/** -text` vào `.gitattributes` để giữ nguyên byte LF chuẩn trên Windows cho `chep_goi_luan.mjs`.
- **Chép dữ liệu lá số cho AI (`xuat-ai.ts`):** Đặt nút nhanh `#chepAiB` ngay dưới lá số Tử Vi (`.tv-ls-act`, xếp lưới `2×2` cân đối trên màn hình `390px` thay vì 1 nút dài lẻ hàng) và cạnh nút tải PNG của Bát Tự (`.bt-head-act`, xếp `2` cột ở `390px`), kèm mục `Chép dữ liệu lá số cho AI` trong menu `#taiB` và nút `.ai-copy-btn` bên trong ngăn `Hỏi AI`. Xuất đúng đủ 12 cung Tử Vi / 4 trụ + 10 đại vận Bát Tự và tự động bỏ tên mẫu, nơi sinh (hoặc bỏ ngày số khi bật `Ẩn ngày sinh`).
- **Popover giải nghĩa 37 sao Tử Vi (`PopoverSao.tsx`):** Hỗ trợ bấm 14 chính tinh, 19 phụ/cát/sát tinh và 4 Tứ Hóa từ `#tv-xem`, `.tv-tuhoa-4` và trực tiếp trên `<LaSo />` (máy tính, không lồng `<button>` trong `<button.cell>`), giữ nguyên thói quen bấm lại cung hoặc nhấn `Escape` một lần để bỏ chọn cung.
- Dựng sạch `tsc`, `eslint`, `npm run build` (`22` route) và đạt toàn bộ kiểm thử tự động trên cổng `3101` (`kiem_khop_luan` Tử Vi `50/50` & Bát Tự `50/50`, `kiem_khop` `4/4`, `kiem_tuong_tac_tu_vi` `39/39`, `kiem_tuong_tac_bat_tu` `73/73`, `kiem_cong_cu_muc3` `22/22`, `kiem_tro_nang` `0` lỗi, `kiem_tuong_phan dong` `87/87` × 3 theme + toàn bộ ca động, `kiem_la_so_tu_vi` `0` lỗi, `kiem_duong_noi` `105/105`, `kiem_hau_truong` `109/109`, `kiem_in` `30`/`28`/`18` trang, `chup_alt` `52` ảnh + 2 ảnh trạng thái mới đã kiểm mắt đạt).

## 2. Số đo

| Hạng mục kiểm chứng | Trước Vòng 3.4 | Sau Vòng 3.4 (bản dựng cuối) |
|---|---|---|
| Bộ tính & Gói luận Bát Tự | `R12.2` (`d59ea815`), hồ sơ mới hiện `.bt-chua` | **`R12.4` (`653292e1`, 77 tệp) + `WP8` (`4/4` SHA-256, `314` ý), `0 .bt-chua`, đủ 11 tab** |
| Khớp bộ luận Python ↔ TS | Tử Vi `50/50` | **Tử Vi `50/50` + Bát Tự `50/50` (thêm vào `.github/workflows/kiem-web.yml`)** |
| Xuất Markdown cho AI (`#chepAiB`) | Chưa có | **Có trên Tử Vi (12 cung), Bát Tự (4 trụ + 10 vận), `#taiB`, `<HoiAI />`, tôn trọng ẩn tên/ngày** |
| Từ điển giải nghĩa sao Tử Vi | Chưa có tương tác bấm sao | **37 sao (`14` chính + `19` phụ + `4` Tứ Hóa) mở `#tv-sao-pop` qua portal, hỗ trợ `Esc`** |
| Kiểm kiểu `tsc`, `eslint`, `next build` | 0 lỗi, 22 route | **0 lỗi, 22 route (`prebuild` 15 + 4 tệp SHA-256 & 77 tệp R12.4)** |
| Tương tác Tử Vi / Bát Tự / Mức 3 (`3101`) | 36/36 · 50/50 · 22/22 | **39/39 đạt · 73/73 đạt · 22/22 đạt** |
| Hậu trường & In PDF (`3101`) | 109/109 · Bát Tự thiếu bài chỉ 1 trang | **109/109 · Tử Vi `30` tr., Bát Tự sâu `28` tr. × 3 theme, Bát Tự nền `18` tr. (đủ khuyến cáo Chương 7)** |
| Trợ năng, Tương phản, Hình học, Đường nối | 0 lỗi · 87/87×3 · 0 · 105/105 | **0 lỗi (`390px` & `720px`) · 87/87×3 + mọi ca động · 0 · 105/105** |
| Ảnh đối chiếu (`chup_alt` + 2 ảnh tính năng) | 52 ảnh | **52 ảnh (`0` tràn ngang, `0` lỗi console) + `tu_vi_popover_sao.png`, `tu_vi_390_actions.png`, `bat_tu_bai_nen.png`** |

## 3. Đã đổi gì

- **Đồng bộ `WP8` / `R12.4` từ `main` và sửa LF trên Windows:** [`.gitattributes`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/.gitattributes) thêm `luan/goi/** -text`; đồng bộ `engine/bat_tu/` (`R12.4`), `goi_bat_tu/`, `luan/bat_tu/`, `luan/goi/bat_tu/v1/`, `web/src/lib/luan/bat-tu/`, `web/src/lib/bat-tu/`, [`KhungLuan.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/KhungLuan.tsx), [`route.ts`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/app/api/bat-tu/bai/route.ts), [`bat-tu-mau.json`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/du-lieu/bat-tu-mau.json), [`KhoiNguHanh.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/KhoiNguHanh.tsx) và [`kiem-web.yml`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/.github/workflows/kiem-web.yml).
- **Tính năng mới:** tạo [`xuat-ai.ts`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/lib/xuat-ai.ts) và [`PopoverSao.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/tuvi/PopoverSao.tsx).
- **Nối giao diện & CSS:** [`vi.ts`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/chu/vi.ts), [`TrangBatTu.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/TrangBatTu.tsx), [`TrangTuVi.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/tuvi/TrangTuVi.tsx), [`LaSo.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/tuvi/LaSo.tsx), [`HoiAI.tsx`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/khung/HoiAI.tsx), [`alt-tu-vi.css`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-tu-vi.css), [`bat-tu.css`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/bat-tu.css) và [`alt-base.css`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-base.css).
- **Bộ kiểm thử tự động:** [`kiem_hau_truong.mjs`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/scripts/kiem/kiem_hau_truong.mjs), [`kiem_in.mjs`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/scripts/kiem/kiem_in.mjs), [`kiem_tuong_tac_bat_tu.mjs`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/scripts/kiem/kiem_tuong_tac_bat_tu.mjs) và [`kiem_tuong_tac_tu_vi.mjs`](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs).
- **Mã băm toàn vẹn dữ liệu lõi:**
  - `luan/goi/tu_vi/v1/mo_ta.json` SHA-256: `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D` (`15/15` tệp).
  - `luan/goi/bat_tu/v1/mo_ta.json` SHA-256: `BF9B741B1A70385E0DB50F867D115C98F3927132C0E1CE5FB42242B654209A08` (`4/4` tệp).
  - `engine/bat_tu/` (`R12.4`): `653292e1` (`77/77` tệp khớp zip gốc, `0` sai khác so với `main`).

## 4. Ví dụ

1. **Bát Tự bài nền cho hồ sơ mới:** Mở bất kỳ ngày sinh mới nào (ví dụ `19/09/1990 20:00, nam`) không còn báo `"Chưa có bài luận"` mà dựng sẵn đủ 11 chương luận giải + chip `Xem căn cứ` sáng chữ trên 4 trụ và xuất đủ `18` trang PDF.
2. **Chuyển `[Bài sâu | Bài nền]` trên mẫu `12/08/1994`:** Mặc định hiển thị `Bài sâu` (`R12.4`); bấm `Bài nền` sẽ hiện hộp giải thích `.bt-nen-ghi`, chuyển các chương sang nội dung tự tổng hợp tại chỗ và vẫn sáng đúng căn cứ trên bàn Tứ Trụ.
3. **Nút `Chép cho AI`:** Bấm `#chepAiB` xuất đoạn Markdown hoàn chỉnh có Tứ Trụ / 12 cung kèm Tứ Hóa, Tuần Triệt, Đại hạn và lời nhắc AI không tự an sao lại hay đổi tiết khí.
4. **Giải nghĩa nhanh sao Tử Vi:** Bấm `Thái Âm` ở `#tv-xem` mở `#tv-sao-pop` hiện nhãn `Thủy`, độ sáng tại cung, `Tính chất`, `Khi sáng`, `Khi hãm` cùng ghi chú `Hóa Kỵ` nếu sao đang mang Hóa.
5. **Lưới `2×2` trên điện thoại `390px`:** Bốn nút dưới lá số Tử Vi (`Phóng to 2×`, `Tải ảnh lá số`, `Chép cho AI`, `Ẩn ngày sinh`) chia đều 2 hàng 2 cột cân đối, không sót khoảng trống.

## 5. Chưa xong và rủi ro

- Đã tắt hẳn máy chủ cổng `3101` (`port3101_listen=0`), kiểm sạch `core_diff=0` (`engine/` và `goi_bat_tu/` trùng `main`), không rò rỉ dữ liệu người thật hay khóa API trong mã ứng dụng. Thay đổi chỉ mới commit cục bộ trên nhánh `alt-thien-ban`, chưa `push`.
- Hai hạng mục thuộc luồng lý thuyết và API bên ngoài (tổng hợp luật Đại hạn/Lưu niên Tử Vi từ `tuvi-kb` vào `luan/tu_vi/` `v1.1` và nối AI tự động `WP9` đang chờ quyết định `D5`) được giữ tách riêng đúng theo phạm vi người dùng đã chốt.

## 6. Cần người dùng quyết

1. Thử bấm chuyển `[Bài sâu | Bài nền]` trên Bát Tự, bấm thử sao trên Tử Vi và nút `Chép cho AI` dán sang một cuộc trò chuyện AI để kiểm nghiệm trải nghiệm thực tế; nếu đã đạt kỳ vọng, cho biết khi nào bạn muốn gộp nhánh `alt-thien-ban` hoặc `push` lên kho riêng tư.

---

> **Ghi chú (06/12/2026):** Phần VI dưới đây ghi lại Vòng 3.3 trước đó; toàn bộ nâng cấp Bát Tự nền `WP8`, nút `Chép cho AI` và Popover giải nghĩa 37 sao Tử Vi đã hoàn tất ở **Phần VII** bên trên.

# Phần VI · Vòng 3.3 — Chất liệu Nút Thẻ Bài Cổ Tịch, Tương tác Tam Hợp Thiên Bàn & Chuẩn hóa Căn hàng Toàn trang (06/12/2026)

Thực hiện theo phản hồi trực tiếp của người dùng sau Vòng 3.2: giữ nguyên **100% bảng màu hiện tại** và bố cục **Header 2 tầng**, bảo lưu khung `1240px` kèm siết chặt mọi điểm lệch nhẹ (`2px–56px`) so với trục lề chung, **bỏ hoàn toàn đốm sao lấm tấm nền Hero**, bổ sung **chất liệu nút thẻ bài cổ tịch** có khuy tròn và tua rua lụa, đồng thời nâng cấp **hiệu ứng tương tác Thiên Bàn xoay** và chuẩn hóa căn hàng trên toàn bộ các tuyến trang Máy tính (`1440px`) & Điện thoại (`390px`).

## 1. Kết quả

- **Đạt trọn vẹn cả 5 yêu cầu thẩm mỹ và toàn bộ bộ kiểm kỹ thuật trên bản dựng cuối:** bỏ hẳn `HAT_SAO` / `.alt-hero-sky` cho nền giấy Hero phẳng sạch; dựng nút CTA chính theo dáng thẻ bài cổ tịch (`border-radius: 999px 8px 8px 999px`, dải gradient `--c-btn-grad` đạt chuẩn tương phản WCAG AA, viền trong vàng đồng `--c-btn-ring`, khuy ngà bên trái và tua rua lụa đung đưa nhẹ khi rê chuột) cùng cặp viền đồng bộ cho `.alt-btn-sec`; bổ sung lớp tia `<g className="tb-tia">` xoay đồng tốc `240s` với 12 huy hiệu con giáp (kim chỉ son, tam giác Tam Hợp, đường xung chiếu gạch đứt, tô nổi 2 cung Tam Hợp `.is-tamhop` và ghim/gỡ ghim bằng phím `Esc`).
- **Xử lý dứt điểm mọi điểm lệch vi mô trên `1440px` và `390px`:** tách số thuần `12 | 13 | 6` nằm gọn **1 hàng ngang** trên màn lớn (`statTops: [654, 654, 654]`) với vạch ngăn đều; Thiên Bàn `600px` bám sát mép phải `1312px` khớp tuyệt đối với `.alt-nav-in`; thanh tiện ích `.alt-util` trên `390px` khóa **1 dòng** (`19px`, ẩn phần phụ thứ/năm/chữ `Ngày`); nút `Lật xem 2026 ↻` trên lưới `3×4` không chạm mép (`clipCount = 0`); căn giữa dấu `問`, mặt trăng khuyết tối và trục dọc toàn bộ biểu mẫu/thẻ công cụ.
- Dựng sạch `tsc`, `eslint`, `npm run build` (`22` route), đạt trọn bộ kiểm trên cổng `3101` (`kiem_tuong_tac_tu_vi` `36/36`, `kiem_tuong_tac_bat_tu` `50/50`, `kiem_cong_cu_muc3` `22/22`, `kiem_tro_nang` `0` lỗi, `kiem_tuong_phan dong` `87/87` × 3 theme + toàn bộ ca động, `kiem_la_so_tu_vi` `0` lỗi trên 7 lá số × 5 khổ × 3 theme, `kiem_hau_truong` `109/109`, `kiem_lich` `5/5`, `kiem_khop_luan` `50/50`) và chụp lại đủ `52` ảnh đối chiếu (`0` tràn ngang, `0` lỗi console).

## 2. Số đo

| Hạng mục kiểm chứng | Trước Vòng 3.3 | Sau Vòng 3.3 (bản dựng cuối) |
|---|---|---|
| Căn hàng chỉ số Hero `12 \| 13 \| 6` (`1440px`) | Nhãn đơn vị gãy dòng, cột `6` rớt hàng 2 | **1 hàng ngang duy nhất (`statTops: [654, 654, 654]`), vạch chia `18px` đều** |
| Khung Thiên Bàn (`1440px`) | `580px`, tia tương tác chỉ hiện ở tâm | **`600px` bám trục phải `1312px`, có `.tb-tia` Tam Hợp + Xung Chiếu xoay đồng bộ & `Esc` gỡ ghim** |
| Thanh tiện ích `.alt-util` (`390px`) | Xuống 2 dòng, rớt dấu `·` đơn độc | **1 dòng gọn (`cao 19px`), `[• Ngày ...]` sát mép phải** |
| Nút lật 12 thẻ con giáp `3×4` (`390px`) | `Lật xem năm 2026 ↻` chạm sát viền thẻ | **`Lật xem 2026 ↻`, `0/12` nút cắt chữ (`scrollWidth = clientWidth = 99px`)** |
| Kiểm kiểu `tsc --noEmit` & `eslint` | 0 lỗi | **0 lỗi** |
| Dựng `npm run build` (`next build`) | 22 route, 0 lỗi | **22 route, 0 lỗi** |
| Tương tác Tử Vi / Bát Tự / Mức 3 (`3101`) | 36/36 · 50/50 · 22/22 | **36/36 đạt · 50/50 đạt · 22/22 đạt** |
| Hình học lá số (`kiem_la_so_tu_vi.mjs`) | 0 lỗi | **0 lỗi (`7` lá số × `5` khổ × `3` theme + `6` cặp Tuần/Triệt & đồng vị)** |
| Tương phản động (`kiem_tuong_phan.mjs dong`) | 87/87 × 3 + ca động đạt | **87/87 × 3 theme + toàn bộ ca động đạt (gồm `--c-btn-grad`)** |
| Trợ năng (`kiem_tro_nang.mjs`) | 0 lỗi | **Tất cả đạt (`0` lỗi trên `390px` và `720px`)** |
| Hậu trường / Lịch / Khớp luận | 109/109 · 5/5 · 50/50 | **109/109 · 5/5 · 50/50 (TB `15,6 ms`, max `33,3 ms`)** |
| Đường nối Bát Tự & In PDF (lô trước 4 tinh chỉnh cuối) | 105/105 · 30/16 tr. | **`105/105` · `30` tr. Tử Vi & `16` tr. Bát Tự × 3 theme (không tác động vùng in ở 4 vá cuối)** |
| Bộ ảnh đối chiếu (`chup_alt.mjs`) | 52 ảnh | **52 ảnh, 0 tràn ngang, 0 lỗi console, đã kiểm mắt trực tiếp** |

## 3. Đã đổi gì

- [vi.ts](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/chu/vi.ts): tách `TRANG_CHU.chiSo` thành số thuần (`"12"`, `"13"`, `"6"`) và nhãn thường ngắn; rút `minhHoaTieuDe` còn `"Lá số Tử Vi 4×4"` để tránh rớt dòng chữ đơn lẻ.
- [TrangChu.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/TrangChu.tsx): xóa bỏ `HAT_SAO` và `.alt-hero-sky`; đẩy ấn chữ Điền Thể lên góc phải trên mỗi thẻ con giáp 3D để linh thú nằm chính tâm; rút gọn chữ hiển thị nút lật trên `390px` qua `<span className="cg-flip-nam">năm </span>`; bỏ lớp `.alt-cta-shimmer` trên `.alt-btn-pri` để nhường `::after` cho tua rua lụa.
- [ThienBanSvg.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/ThienBanSvg.tsx): bổ sung nhóm `<g className="tb-tia">` đồng bộ chu kỳ quay `240s` với `.tb-cc` để vẽ tam giác Tam Hợp, đường Xung Chiếu và kim chỉ son khi rê/chọn cung; gắn lớp `.is-tamhop`, `.is-xung` trên `.tb-nut` và `.is-pinned` khi ghim cung kèm phím `Escape` để bỏ ghim.
- [ThanhDau.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/khung/ThanhDau.tsx), [AnTrien.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/khung/AnTrien.tsx), [ThemeMenu.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/khung/ThemeMenu.tsx): tách `<NavChinh />` đọc `useSearchParams()` trong `<Suspense>` để tô đúng mục `Tử Vi` / `Bát Tự`; ẩn bớt thứ/năm/chữ `Ngày` trên `<= 767px` để `.alt-util-l` gọn 1 dòng; căn giữa `問` (`y="59.5"`) và icon trăng khuyết (`translate(0.75 -0.75)`).
- [BangLichNgay.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/lich/BangLichNgay.tsx), [TrangLichVanNien.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/lich/TrangLichVanNien.tsx), [TrangTuVi.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/tuvi/TrangTuVi.tsx), [TrangBatTu.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/TrangBatTu.tsx), [hinh.ts](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/lib/tuvi/hinh.ts), [page.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/app/phuong-phap/page.tsx): thay pill Hoàng Đạo răng cưa ở 12 canh giờ bằng chấm tròn góc gọn + tên thần sát; ẩn `<h2>` lặp trong `.alt-cal-title`; khởi tạo tab di động mặc định về `"laso"` (nếu chưa có `#c=`); giảm `inset` biên dọc của thẻ `[Tuần]`/`[Triệt]` `Ngọ–Mùi`, `Tý–Sửu` còn `Math.max(1, Math.round(1.5 * u))` để vắt gọn mép Thiên Bàn không đè `Tiểu hạn`; nâng cấp trang `/phuong-phap` thành bố cục thư tịch 2 cột (`280px` nhãn mục + tiêu đề bên trái, nội dung bên phải chạy kín tới sát lề phải trong khung `1240px` viền `.fc-goc` kèm dải pill thông số, xóa sạch khoảng trắng thừa 1/3).
- [alt-theme.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-theme.css), [alt-base.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-base.css), [alt.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt.css), [alt-tu-vi.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-tu-vi.css), [bat-tu.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/bat-tu.css), [DESIGN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/DESIGN.md): bổ sung biến `--c-btn-grad`, `--c-btn-ring`, `--c-tassel-*` cho cả 3 theme giữ nguyên bảng màu hiện hữu; tạo dáng nút thẻ bài cổ tịch và sửa lệch vi mô toàn trang (hàng nút công cụ `.kq-subbar`, lưới tab `6+7` / `6+5` full width, thẻ công cụ, cung Mặt Trời `Ngọ · 12:00`, `box-shadow` thay `border-left` trên khung bo góc, `.alt-doi-card`, `/xem-tuoi`, `/ho-so`, `/lap-la-so`, `.c-head .mcc` và lưới sao 1 cột ở `@container laso (max-width: 640px)`).
- **Mã băm toàn vẹn dữ liệu lõi (không đổi):** gói luận Tử Vi `v1/mo_ta.json` SHA-256 `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D` (`15/15` tệp); bộ tính Bát Tự `R12.2` SHA-256 prefix `d59ea815` (`76` tệp).

## 4. Ví dụ

1. **Nút thẻ bài cổ tịch (`Lập lá số →` và `Xem lịch hôm nay`):** Giữ nguyên dải màu son ấm / vàng đồng / ánh kim của từng theme (`Sáng`, `Ấm`, `Tối`), bo đầu tròn vát đuôi vuông `999px 8px 8px 999px`, viền chỉ vàng chạy trong, lỗ khuy ngà bên trái cùng dây tua lụa nghiêng nhẹ `-9deg` khi rê chuột trên máy tính.
2. **Tia Tam Hợp trên Thiên Bàn xoay:** Khi rê hoặc bấm chọn một con giáp (ví dụ `Ngọ`), kim chỉ son nối từ tâm về `Ngọ`, tam giác Tam Hợp nối đồng bộ tới `Tuất` và `Dần` (hai huy hiệu bạn nổi sáng viền son + hào quang vàng), đồng thời toàn bộ vòng xoay tự dừng lại để đọc khung tâm và nhả ra khi bấm lại hoặc nhấn `Esc`.
3. **Thẻ `[Triệt]` giữa `Ngọ–Mùi` trên `390px`:** Nhờ rút `inset` biên dọc sát đường giáp ranh Thiên Bàn trong `hinh.ts`, thẻ `[Triệt]` vắt ngang mép giữa 2 cung phía trên khung thông tin trung tâm mà không che chữ `Tiểu hạn Thân` và `Tiểu hạn Dậu`.

## 5. Chưa xong và rủi ro

- Đã đóng máy chủ cổng `3101` và kiểm sạch mọi bất biến (`port3101_listen=0`, không có chuỗi rò rỉ hay khóa bí mật trong mã nguồn/tài sản công khai, `core_diff_len=0`, `0` import từ `pa4/` hay `site.css`). Nhánh `alt-thien-ban` chỉ mới commit cục bộ, chưa `push`.
- Hai ảnh chụp toàn trang di động `alt_390_sang_trang_chu_full.png` và `alt_390_toi_trang_chu_full.png` (`3×` DPR) vẫn mang giới hạn cắt bộ đệm kết xuất đơn lẻ `16.384 px` của Chromium; trên trình duyệt thực và trong bộ kiểm DOM/trợ năng mọi khối đều hiển thị đầy đủ.

## 6. Cần người dùng quyết

1. Mở đối chiếu bản Vòng 3.3 ở [alt_1440_sang_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_sang_trang_chu.png), [alt_1440_toi_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_toi_trang_chu.png), [alt_390_sang_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_390_sang_trang_chu.png) và [alt_390_sang_tu_vi.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_390_sang_tu_vi.png) xem chất liệu nút thẻ bài, hiệu ứng tia Tam Hợp trên Thiên Bàn và độ thẳng hàng toàn trang đã đạt kỳ vọng chưa; nếu đã ưng ý, xác nhận để chuyển sang bước gộp nhánh hoặc `push`.

---

> **Ghi chú (06/12/2026):** Phần V dưới đây là bản Vòng 3.2; phần giữ nguyên màu sắc, bỏ sao nền, thêm chất liệu nút, hiệu ứng Thiên Bàn và sửa toàn bộ các điểm lệch nhẹ đã được hoàn thiện tiếp ở **Phần VI** bên trên.

# Phần V · Vòng 3.2 — Hoàn thiện 22 Ấn Chữ Điền Thể Đặc Khối `48×48` & Chuẩn hóa Dấu Thanh Quốc Ngữ (05/12/2026)

Thực hiện theo phản hồi trực tiếp của người dùng sau Vòng 3.1: nghiên cứu thêm các mẫu **Chữ Điền Thể / Ấn Triện Quốc Ngữ** thực tế để sửa lỗi dấu thanh (`Tuất` bị dốc xuống phải thành `Tuầt`, `Ất` thành `Ầt`), đồng thời dựng lại toàn bộ **22 con dấu chữ Điền Thể** (`12` Địa Chi `Tý`–`Hợi` + `10` Thiên Can `Giáp`–`Quý`) theo đúng mỹ học ấn triện vuông `1:1` đặc khối, có nhịp cao thấp và bù đắp không gian âm dương hài hòa.

## 1. Kết quả

- **Đạt trọn vẹn yêu cầu thẩm mỹ chữ Điền Thể Việt và toàn bộ bộ kiểm kỹ thuật trên bản dựng cuối**: sửa dứt điểm hướng dấu `sắc` (`/`) ở toàn bộ các chữ mang thanh sắc (`Tuất`, `Ất`, `Tý`, `Giáp`, `Bính`, `Mậu`, `Quý`), chuyển cả 22 ấn chữ từ lối nét mảnh `40×48` sang **khối đa giác đặc (`fillRule="nonzero"`) trên khuôn ấn vuông `48×48`** với mật độ mực `65–72%`, khe âm hẹp đều `~2,2` đơn vị và bố cục lồng chữ cổ điển.
- Dựng sạch `tsc`, `eslint`, `npm run build` (`22` route, `0` lỗi), vượt `100%` kiểm tự động trên cổng `3101` (`kiem_tuong_tac_tu_vi` `36/36` C+W, `kiem_tro_nang` `0` lỗi C+W, `kiem_tuong_phan dong` `87/87` × 3 theme + mọi ca động đạt) và chụp lại đủ `52` ảnh đối chiếu (`0` tràn ngang, `0` lỗi console).

## 2. Số đo

| Hạng mục kiểm chứng | Vòng 3.1 | Vòng 3.2 (bản dựng cuối) |
|---|---|---|
| Khuôn ấn & quy tắc tô chữ Điền Thể | Chữ nhật `40×48`, nét đơn mảnh | **Ấn vuông `48×48` (`1:1`), đa giác đặc `fillRule="nonzero"`** |
| Độ chuẩn dấu thanh Quốc ngữ (`22/22` ấn) | Lệch dấu `sắc` ở `Tuất`, `Ất` | **`22/22` chuẩn xác (`sắc` `/`, `huyền` `\`, `hỏi`, `ngã`, `nặng` gạch đáy)** |
| Mật độ mực & khe âm trong lòng ấn (`3..45`) | Thưa (`~35–42%`), cao thấp rời rạc | **`65–72%` mực đặc, khe âm đồng nhất `~2,2`, căng kín trần `y=3` → đáy `y=45`** |
| Kiểm kiểu `tsc --noEmit` & `eslint` | 0 lỗi | **0 lỗi** |
| Dựng `npm run build` (`next build`) | 22 route, 0 lỗi | **22 route, 0 lỗi** |
| Tương tác Tử Vi (`kiem_tuong_tac_tu_vi.mjs`) | 36/36 (C+W) | **36/36 đạt, 0 trượt** (Chromium & WebKit) |
| Trợ năng (`kiem_tro_nang.mjs`) | 0 lỗi (C+W) | **Tất cả đạt, 0 lỗi** (Chromium & WebKit) |
| Tương phản động (`kiem_tuong_phan.mjs dong`) | 87/87 × 3 + ca động đạt | **87/87 × 3 theme + mọi ca động đạt** |
| Bộ ảnh đối chiếu (`chup_alt.mjs`) | 52 ảnh | **52 ảnh, 0 tràn ngang, 0 lỗi console, đã kiểm mắt Sáng & Tối** |

## 3. Đã đổi gì

- [linh-thu-trien.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/linh-thu-trien.tsx): thiết kế lại trọn bộ `22` path chữ Điền Thể trong `TRIEN_VIET_CHI` (`Tý`–`Hợi`) và `TRIEN_VIET_CAN` (`Giáp`–`Quý`) trên hệ quy chiếu vuông `viewBox="0 0 48 48"`, chuyển `ChuTrienDiaChi` và `ChuTrienThienCan` sang `fillRule="nonzero"` (đa giác dương thuận chiều kim đồng hồ kết hợp lỗ âm ngược chiều kim đồng hồ để loại bỏ triệt để hiện tượng đục trắng giao nhau của `evenodd`). Áp dụng quy tắc tạo hình học từ các bản mẫu **Chữ Điền Thể Quốc ngữ**: trụ dọc dày (`~4,5–5,2`), xà ngang thanh (`~3,8–4,2`), mũ `^` vát đỉnh phẳng, dấu `sắc` hình thang vươn chéo lên góc phải trên, dấu `nặng` dạng thanh gạch ngang vững dưới chân chữ, và kỹ thuật **bù đắp âm dương** (mái che `T`, đuôi `Q` đỡ chân `u`, xếp tầng 2 lớp `[T/u]`, `[N/H]`, `[n/H]`).
- [ThienBanSvg.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/ThienBanSvg.tsx): đồng bộ khung đặt ấn chữ Điền Thể sang tỷ lệ vuông `1:1` — vòng Thiên Can `tb-q1` (`r = 138`) dùng `16×16` (`translate(-8 -8)`), vòng Địa Chi `tb-q2` (`r = 178.5`) dùng `25×25` (`translate(-12.5 -12.5)`), giữ thoáng hoàn toàn với các đường quỹ đạo đồng tâm.
- [alt.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt.css): cập nhật kích thước hiển thị ấn vuông `.cg-trien` trên 12 thẻ con giáp 3D thành `23×23px` (màn hình lớn) và `18×18px` (điện thoại `≤ 767px`), chữ Điền Thể chìm ở tâm Thiên Bàn `.tb-tam-chim svg` thành `56%×56%`.
- [DESIGN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/DESIGN.md): bổ sung đặc tả hình học ấn vuông Điền Thể `48×48` (`fill-rule="nonzero"`, tỷ lệ trụ dọc/ngang, quy tắc dấu thanh và bù đắp âm dương).
- **Mã băm toàn vẹn dữ liệu lõi (không đổi):** gói luận Tử Vi `v1/mo_ta.json` SHA-256 `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D` (`15/15` tệp); bộ tính Bát Tự `R12.2` SHA-256 prefix `d59ea815` (`76` tệp).

## 4. Ví dụ

1. **Ấn `Tuất` (sửa lỗi `Tuầt` & cân bằng 3 cột):** Trước đây nét thanh bị kéo từ `(22.5, 3.5)` xuống `(27, 6)` trong hệ tọa độ SVG nên thành dấu `huyền` (`Tuầt`), và 4 chữ cái dàn ngang chật hẹp; nay chia 3 cột cân xứng: cột trái xếp tầng `[T / u]` vuông vức, cột giữa `ấ` có mũ `^` vát đỉnh và **dấu `sắc` (`/`) vươn cao lên góc phải trên**, cột phải chữ `t` kéo suốt chiều cao `y = 3..45`.
2. **Ấn `Ất` (sửa dấu `sắc` trên mũ `Â`):** Trước dấu thanh nghiêng xuống phải dễ đọc nhầm sang `Ầt`; nay thân `Â` đứng vững bên trái kết hợp mũ `^` lệch trái nhường khoảng âm phải trên cho nêm dấu `sắc` (`/`) hướng rõ lên đỉnh phải, bên cạnh cột `t` có thanh ngang cân trục.
3. **Ấn `Thân` & `Tân` (mái chữ `T` che lồng âm dương):** Cánh ngang trên của chữ `T` vươn sang phải che trên đầu chữ `h`/`â` (ở `Thân`) và che thẳng trên mũ `â` (ở `Tân`), vừa triệt tiêu khoảng trống thừa phía trên chữ thấp vừa tạo thế gài khóa đặc trưng của chữ Điền Thể.
4. **Ấn `Quý` (đuôi chữ `Q` quét ngang đỡ đáy):** Vòng chữ `Q` khoét lòng vuông bên trái, phần đuôi đáy kéo dài ngang suốt dưới chân cụm `[u | ý]` ở cao độ `y = 40.8..45`, nâng đỡ toàn khối chữ thay vì để chân `u` và `ý` hẫng rời.
5. **Ấn `Bính`, `Đinh`, `Canh` & `Nhâm` (xếp tầng phụ âm kép):** Phụ âm cuối `-nh` được xếp chồng 2 tầng `[n / H]` ở nửa phải con dấu (song hành suốt chiều cao với `Bí-`, `Đi-`, `Ca-` ở nửa trái); tương tự `Nhâm` xếp chồng `[N / H]` bên trái đối trọng với `[â | m]` bên phải, giữ độ dày nét đồng đều không bị bẹt.
6. **Ấn `Tý` & `Tỵ` (thân `T` dạng phướn rủ mở góc trái dưới):** Thay vì đóng khung kín dễ lẫn với chữ `O`/`U`, chân chữ `T` uốn móc gập ở nửa trên–trái và chừa khe âm mở ở góc trái dưới, đối xứng chiều cao với `ý` (có dấu `sắc` `/`) và `ỵ` (có thanh `nặng` gạch ngang dưới chân).

## 5. Chưa xong và rủi ro

- Tương tự Vòng 3.1, hai ảnh chụp toàn trang di động `alt_390_sang_trang_chu_full.png` và `alt_390_toi_trang_chu_full.png` (`3×` DPR, cao `19.164 px`) vẫn chạm ngưỡng cắt bộ đệm GPU `16.384 px` của Chromium khi kết xuất PNG đơn lẻ (trên trình duyệt thực và trong bộ kiểm tự động hiển thị đầy đủ `100%`).
- Đã đóng máy chủ cổng `3101` và kiểm sạch mọi bất biến (`port3101_listen=0`, `ro_ri=0`, `ca_mau=0`, `core_diff_len=0`; các mẫu tham khảo chữ Điền Thể chỉ lưu ở thư mục nháp ngoài kho Git). Nhánh `alt-thien-ban` mới lưu commit cục bộ, chưa `push`.

## 6. Cần người dùng quyết

1. Xem lại bộ ấn chữ Điền Thể mới trên Trang chủ tại [alt_1440_sang_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_sang_trang_chu.png) và [alt_1440_toi_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_toi_trang_chu.png) để xác nhận độ cân đối và thần thái chữ Triện Việt đã ưng ý.
2. Cho phép đẩy nhánh `alt-thien-ban` lên kho riêng tư `origin` hoặc gộp vào `main` khi đã duyệt.

---

# Phần IV · Vòng 3.1 — Chữ Triện Việt Điền Thể, 12 Linh Thú Mộc Bản & Chuẩn hóa toàn diện giao diện điện thoại (05/12/2026)

> *(Đã thay phần tạo hình 22 chữ Điền Thể ở Phần V · Vòng 3.2 bên trên: chuyển từ nét mảnh `40×48` sang khối đa giác đặc `48×48` `fillRule="nonzero"`, sửa chuẩn dấu `sắc` ở `Tuất`/`Ất` và bù đắp cân bằng âm dương).*

Thực hiện theo phản hồi trực tiếp của người dùng sau Vòng 3 kèm 3 ảnh đối chiếu mẫu:
1. Thay toàn bộ chữ Hán Tiểu Triện trên Thiên Bàn và thẻ 3D sang đúng **chữ Triện Việt (Điền Thể Quốc ngữ)** — tạo hình chữ tiếng Việt (`Tý`–`Hợi`, `Giáp`–`Quý`) trong khuôn ấn chữ nhật đứng.
2. Vẽ mới hoàn toàn **12 linh thú mộc bản Á Đông cổ đại** (khắc âm dương `fill-rule="evenodd"`, vân mây xoắn cổ đại, chuẩn lịch Việt Nam `Mão = Mèo`, `Sửu = Trâu`) thay cho bộ nét mảnh cũ.
3. Sửa dứt điểm toàn bộ lỗi lệch trục, rớt nút mồ côi, lệch mũi tên `<select>` và lệch đường kẻ lưới chia ô trên giao diện điện thoại (`390px`).

## 1. Kết quả

- **Đạt trọn vẹn cả 3 yêu cầu thẩm mỹ và kỹ thuật trên đúng bản dựng cuối** (`0` lỗi `tsc`/`eslint`/`build`, `100%` bộ kiểm tương tác, trợ năng, tương phản động, lá số Tử Vi, đường nối Bát Tự và in PDF đạt trên cổng `3101`).
- Bộ 22 chữ Triện Việt Điền Thể (`12` Địa Chi + `10` Thiên Can) và 12 linh thú mộc bản hiển thị sắc nét, tách rãnh đồng tâm thoáng hoàn toàn trên Thiên Bàn (`r = 138` và `r = 178.5`), không va chạm với 12 huy hiệu tròn; toàn bộ màn hình điện thoại `390px` thẳng mép trái–phải `100%`, mũi tên `<select>` căn giữa đều và các đường kẻ lưới ô phẳng hàng đến từng pixel.

## 2. Số đo

| Hạng mục kiểm chứng | Vòng 3 | Vòng 3.1 (bản dựng cuối) |
|---|---|---|
| Kiểm kiểu `tsc --noEmit` & `eslint` | 0 lỗi | **0 lỗi** |
| Dựng `npm run build` (`next build`) | 22 route, 0 lỗi | **22 route, 0 lỗi** |
| Tương tác Tử Vi (`kiem_tuong_tac_tu_vi.mjs`) | 36/36 (C+W) | **36/36 đạt, 0 trượt** (Chromium & WebKit) |
| Tương tác Bát Tự (`kiem_tuong_tac_bat_tu.mjs`) | 50/50 (C+W) | **50/50 đạt, 0 trượt** (Chromium & WebKit) |
| Công cụ Mức 3 (`kiem_cong_cu_muc3.mjs`) | 22/22 (C+W) | **22/22 đạt, 0 trượt** (Chromium & WebKit) |
| Trợ năng (`kiem_tro_nang.mjs`) | 0 lỗi | **Tất cả đạt, 0 lỗi** (Chromium & WebKit, cả 390px & phóng 200%) |
| Tương phản động (`kiem_tuong_phan.mjs dong`) | 87/87 × 3 + 29 × 3 | **87/87 × 3 theme + mọi ca động đạt** |
| Lá số Tử Vi (`kiem_la_so_tu_vi.mjs`) | 126 lượt đo 0 lỗi | **Tất cả đạt** (3 theme × 5 khổ × 7 lá số, 0 cắt chữ / ô tràn / `<44px`) |
| Đường nối Bát Tự (`kiem_duong_noi.mjs`) | 105/105 | **105/105 ca đạt** |
| Xuất in PDF (`kiem_in.mjs`) | 30 / 16 trang | **Tất cả đạt** (Tử Vi 30 trang, Bát Tự 16 trang, nền trắng, ẩn tên) |
| Bộ ảnh đối chiếu (`chup_alt.mjs`) | 52 ảnh | **52 ảnh, 0 tràn ngang, 0 lỗi console, đã kiểm mắt từng màn hình** |

## 3. Đã đổi gì

- [linh-thu-trien.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/linh-thu-trien.tsx): thay thế bộ chữ Hán Tiểu Triện và linh thú nét mảnh bằng `TRIEN_VIET_CHI` (`12` chữ Triện Việt Điền Thể `Tý`–`Hợi`, khuôn ấn `40×48`), `TRIEN_VIET_CAN` (`10` chữ Triện Việt `Giáp`–`Quý`) và `LINH_THU_MOC_BAN` (`12` linh thú khắc mộc bản âm dương vector hóa Bezier mượt trên `viewBox="0 0 128 128"`, `fillRule="evenodd"`).
- [ThienBanSvg.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/ThienBanSvg.tsx): bố trí lại rãnh đồng tâm để không chạm mép trong của 12 huy hiệu tròn (`r ≈ 206.7`): vòng `tb-q1` đặt 10 ấn Thiên Can Triện Việt tại `r = 138` (`15×18`), quỹ đạo chấm vàng + sao chu du `.tb-q4` tại `r = 156`, vòng `tb-q2` đặt 12 ấn Địa Chi Triện Việt tại `r = 178.5` (`22×27`), đường biên ngoài `r = 201`; chữ chìm ở tâm dùng `khungAn={false}`.
- [alt-base.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-base.css): áp dụng quy tắc toàn cục `appearance: none` cho mọi thẻ `<select>` kèm biểu tượng mũi tên SVG căn giữa lề phải chuẩn xác theo theme (`#463D35` ở Sáng/Ấm, `#D8CCB6` ở Tối; `right 11px` trên desktop, `right 8px` trên mobile).
- [alt.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt.css), [TrangXemTuoi.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/lich/TrangXemTuoi.tsx):
  - Bỏ bo `999px` trên toàn bộ `<select>` và ô tìm kiếm hồ sơ, thống nhất bo hộp `10px`; neo nổi `.cg-badge-nam` (`Năm 2026`) lên mép trên thẻ để 12 thẻ con giáp 3D thẳng tắp đường cơ sở; nâng vùng chạm `Nam/Nữ` của `/xem-tuoi` lên Segmented Control `52px` (`button >= 44px`).
  - Chuẩn hóa toàn bộ bố cục điện thoại `≤ 767px`: `.kq-subbar` thẳng mép `100%` qua cả 5 hàng (`.mon-sw` 2 cột, `.tl` `2×2` đủ viền 4 ô, hàng hành động `1fr 44px 1fr`, `.mtabs` 3 cột); `/lich-van-nien` xếp `← Hôm trước | Hôm nay | Hôm sau →` gọn 1 hàng, Lịch tháng cân trục `2×2` + chấm Hoàng đạo `5.5px` không chạm số; `/chon-ngay-tot` lưới chẵn `2×3`; `/ho-so` lưới công cụ `2×2` + thao tác hồ sơ `1fr 1fr auto 44px` trên 1 hàng; lưới `6×2` canh giờ Trang chủ bỏ `translateY(-6px)` và cố định dòng phụ để 6 ô phẳng tắp.
- [BanTuTru.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/BanTuTru.tsx), [bat-tu.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/bat-tu.css): sửa số hàng `subgrid` từ `8/6` về đúng `7/5` phần tử con thực tế của `.bt-tru`, đồng nhất `border-top: 2.5px` và `min-height: 24px` cho `.bt-tt` để 4 ô Thiên Can, Địa Chi và vạch ngăn Tàng Can thẳng hàng tuyệt đối trên cả 4 trụ; nút `#taiM` trên Bát Tự mobile rộng `100%`.
- [alt-tu-vi.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-tu-vi.css): khóa `.c-head` trong `@container laso (max-width:640px)` thành lưới 2 dòng cố định để đường kẻ ngang đầu ô cung thẳng hàng qua cả 4 cột, và thêm `order: 2` cho `.tv-ls-act #taiM` để xóa 2 khoảng trống cạnh nút `Phóng to 2×` và `Ẩn ngày sinh`.
- [DESIGN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/DESIGN.md): cập nhật quy chuẩn chữ Triện Việt Điền Thể và quy tắc mũi tên `<select>` tùy biến.
- **Mã băm toàn vẹn dữ liệu lõi (không đổi):** gói luận Tử Vi `v1/mo_ta.json` SHA-256 `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D` (`15/15` tệp); bộ tính Bát Tự `R12.2` SHA-256 prefix `d59ea815` (`76` tệp).

## 4. Ví dụ

1. **Chữ Triện trên Thiên Bàn:** Trước viết chữ Hán Tiểu Triện (`子 丑 寅 卯...`) không đúng yêu cầu chữ Triện Việt và bị huy hiệu tròn đè khuất ở rãnh `r = 211`; nay viết chữ Quốc ngữ lối **Điền Thể** (`[Tý]`, `[Sửu]`, `[Dần]`, `[Mão]`... ở `r = 178.5` và `[Giáp]`–`[Quý]` ở `r = 138`), thoáng sạch 100%.
2. **12 icon con giáp:** Trước là nét mảnh đơn giản; nay là 12 linh thú khắc mộc bản âm dương (`Tý` chuột vân mây, `Sửu` trâu sừng trăng khuyết, `Dần` hổ Hàng Trống, `Mão` mèo đeo vòng cổ, `Thìn` rồng Lý–Trần, `Hợi` lợn Đông Hồ xoáy âm dương...).
3. **Đầu trang kết quả mobile (`.kq-subbar` trên `390px`):** Trước có 5 hàng thò thụt lệch mép, `.mon-sw` nằm lửng bên trái và `.tl` chỉ hiện viền ở 1 ô đang chọn; nay cả 5 hàng căng khít `100%` bề ngang, `.tl` hiện đủ viền 4 ô cân đối `50% / 50%`.
4. **Bàn Tứ Trụ Bát Tự mobile (`390px`):** Trước trụ `Ngày` lệch hàng ngang với 3 trụ còn lại do lệch `border-top` `3px` vs `2px` và khai dư `span 8` cho 7 phần tử; nay 4 ô `[甲] [壬] [庚] [庚]`, `[戌] [申] [午] [辰]` và đường kẻ Tàng Can thẳng tắp trên một đường ngang.
5. **Trang `/lich-van-nien` mobile (`390px`):** Trước nút `Hôm sau →` và `Đổi ngày âm–dương` rớt lẻ xuống dòng dưới, `<select>` bo `999px` làm mũi tên hệ điều hành dính sát viền cong; nay `← Hôm trước | Hôm nay | Hôm sau →` nằm gọn 1 hàng, 3 ô `<select>` bo `10px` căng `100%` với mũi tên SVG căn giữa thoáng.
6. **Cụm nút dưới lá số Tử Vi mobile (`.tv-ls-act`):** Trước `#taiM` chèn giữa làm `[+ Phóng to 2×]` và `[Ẩn ngày sinh]` tách thành 2 hàng hở trống nửa phải; nay hai nút phụ ghép đôi `50% / 50%` trên 1 hàng và `[↓ Tải ảnh lá số]` trải trọn `100%` hàng dưới.

## 5. Chưa xong và rủi ro

- Trong tệp ảnh chụp toàn trang di động `alt_390_sang_trang_chu_full.png` và `alt_390_toi_trang_chu_full.png` (`3×` DPR, cao `19.164 px`), phần đuôi ảnh từ mốc `16.384 px` trở xuống bị trắng do giới hạn bộ đệm texture GPU của Chromium khi xuất ảnh PNG đơn lẻ (trên trình duyệt thực tế hiển thị đầy đủ và `kiem_tuong_tac_tu_vi.mjs` + `kiem_tro_nang.mjs` kiểm tra trực tiếp bàn 4×4 cuối trang đạt `100%`).
- Không phát sinh rò rỉ chuỗi cấm hay thay đổi dữ liệu lõi (`port3101_listen=0`, `ro_ri=0`, `ca_mau=0`, `core_diff_len=0`). Nhánh `alt-thien-ban` mới lưu cục bộ, chưa `push`.

## 6. Cần người dùng quyết

1. Xem lại các ảnh mới chụp tại [alt_thien_ban_anh/](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh) (đặc biệt [alt_1440_sang_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_sang_trang_chu.png), [alt_390_sang_bat_tu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_390_sang_bat_tu.png), [alt_390_sang_lich_ngay.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_390_sang_lich_ngay.png), [alt_390_sang_tu_vi_full.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_390_sang_tu_vi_full.png)) để xác nhận kiểu chữ Triện Việt, bộ 12 con giáp và bố cục điện thoại đã vừa ý.
2. Cho phép đẩy lên `origin/alt-thien-ban` hoặc gộp vào `main` khi đã duyệt.

---

# Phần III · Vòng 3 — Chuẩn hóa `DESIGN.md`, Khung nhập cân nhịp & Thiên Bàn 12 Con Giáp Chữ Triện (05/12/2026)

> *(Đã thay ở Phần IV · Vòng 3.1 bên trên: chuyển chữ Hán Tiểu Triện sang chữ Triện Việt Điền Thể Quốc ngữ, thay 12 icon nét mảnh bằng bộ linh thú mộc bản âm dương và chuẩn hóa lại toàn bộ lưới/mũi tên trên điện thoại).*

Thực hiện theo phản hồi trực tiếp của người dùng trong phiên Vòng 3: tách rời 12 cung Tử Vi khỏi vòng xoay Thiên Bàn ở Trang chủ để thay bằng **12 con giáp vẽ theo nét cổ đại Á Đông** (chuẩn lịch Việt Nam: Mão = Mèo) cùng **chữ Triện (Tiểu Triện)** xoay ở các vòng đồng tâm bên trong; chuẩn hóa hệ thống thiết kế qua tệp [DESIGN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/DESIGN.md) theo chuẩn `google-labs-code/design.md`; chỉnh lại nhịp khoảng cách, chiều cao nút và cấu trúc Segmented Control trên trang `/lap-la-so` cùng các dải nút bấm trang kết quả.

## 1. Kết quả

- **Đạt đầy đủ cả 3 trục yêu cầu Vòng 3** mà không đụng tới lõi tính (`engine/`, `goi_bat_tu/`, `luan/`, `web/src/lib/lich/`, bộ luận nền Tử Vi WP7 và bộ tính Bát Tự `R12.2`).
- Thiên Bàn trang chủ hoàn chỉnh với 12 linh thú Á Đông đặt trong 12 huy hiệu đối xoay + 2 vòng chữ Tiểu Triện xoay ngược chiều, đồng bộ nét vẽ sang 12 thẻ lật 3D bên dưới; khung nhập `/lap-la-so` cân hàng nút `50px`, tách rạch ròi 3 lớp bo góc theo nguyên tắc Gestalt; vá dứt điểm lỗi phóng đại biểu tượng `<svg>` trong nút `#taiM` trên màn hình `390px` của trang Tử Vi được phát hiện qua bước kiểm tra ảnh thị giác.

## 2. Số đo

| Hạng mục kiểm chứng | Vòng 2 | Vòng 3 (trước vá `#taiM`) | Vòng 3 (sau bản dựng cuối) |
|---|---|---|---|
| Kiểm kiểu `tsc --noEmit` & `eslint` | 0 lỗi | 0 lỗi | **0 lỗi** |
| Dựng `npm run build` (`next build`) | 22 route, 0 lỗi | 22 route, 0 lỗi | **22 route, 0 lỗi** |
| Tương tác Tử Vi (`kiem_tuong_tac_tu_vi.mjs`) | 36/36 (C+W) | 36/36 (C+W) | **36/36 đạt, 0 trượt** (Chromium & WebKit) |
| Tương tác Bát Tự (`kiem_tuong_tac_bat_tu.mjs`) | 50/50 (C+W) | 50/50 (C+W) | **50/50 đạt, 0 trượt** (Chromium & WebKit) |
| Trợ năng (`kiem_tro_nang.mjs`) | 0 lỗi (C+W) | 0 lỗi (C+W) | **0 lỗi** (Chromium; WebKit đạt trước vá SVG) |
| Công cụ Mức 3 (`kiem_cong_cu_muc3.mjs`) | 22/22 (C+W) | **22/22** (Chromium & WebKit) | — *(chỉ sửa kích thước SVG sau đó)* |
| Tương phản động (`kiem_tuong_phan.mjs dong`) | 87/87 × 3 + 29 × 3 | **87/87 × 3 theme + mọi ca động đạt** | — *(không đổi bảng màu)* |
| Hậu trường (`kiem_hau_truong.mjs`) | 109/109 | **109/109 đạt** | — |
| Lịch, Khớp luận Tử Vi, Bát Tự | Đạt 100% | **Lịch 5/5 · Tử Vi 50/50 · Bát Tự 1/1 & 3/3 · 367/554 chip** | — |
| Lá số Tử Vi & Đường nối & In PDF | Đạt 100% | **126 lượt đo 0 lỗi · Đường nối 105/105 · PDF 30/16 tr.** | — |
| Bộ ảnh đối chiếu (`chup_alt.mjs`) | 52 ảnh | 52 ảnh (lộ `#taiM` 390px) | **52 ảnh, 0 tràn ngang, 0 lỗi console, đã kiểm mắt** |

## 3. Đã đổi gì

- [DESIGN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/DESIGN.md) *(mới)*: khai báo đầy đủ YAML frontmatter (bảng màu 3 theme `sang`, `am`, `toi`, typography `"Tinos"`, `"Be Vietnam Pro"`, `"IBM Plex Mono"`, `"VTC Han"`, nhịp `4px` và quy chuẩn khoảng cách) cùng các mục chuẩn `Overview`, `Colors`, `Typography`, `Spacing`, `Layout`, `Elevation & Depth`, `Shapes`, `Motion`, `Components`, `Do's and Don'ts`.
- [linh-thu-trien.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/linh-thu-trien.tsx) *(mới)*: định nghĩa `THAP_NHI_GIAP` (12 con giáp Việt Nam với `Mão = Mèo`), 12 vector `<ChuTrienDiaChi />` (`子–亥`, khung `28×36`), 10 vector `<ChuTrienThienCan />` (`甲–癸`, khung `24×30`) và 12 linh thú nét khắc cổ đại `<LinhThuCoDai />` (`48×48`).
- [ThienBanSvg.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/ThienBanSvg.tsx), [TrangChu.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/trang-chu/TrangChu.tsx), [vi.ts](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/chu/vi.ts): đưa `<ChuTrienThienCan />` vào `tb-q1`, `<ChuTrienDiaChi />` vào `tb-q2` và tâm `.tb-tam-chim`, `<LinhThuCoDai />` vào 12 nút `.tb-nut` + mặt trước `.cg-truoc` của 12 thẻ con giáp 3D; cập nhật mô tả và lời nhắc chọn con giáp trên Thiên Bàn.
- [LapLaSo.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/nhap/LapLaSo.tsx), [alt-base.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-base.css), [alt.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt.css), [alt-tu-vi.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-tu-vi.css): sắp xếp lại bước nhập 3 phần (`.alt-step` + `.alt-step-head::after`), đưa nút `Dùng hồ sơ đã có` lên đầu thẻ `.fc-head`, cân bằng cao `50px` giữa ô nhập hộp `10px` và Segmented Control `12px`/`9px`, đóng khung `.tbox` rõ trạng thái `is-kbg`, giữ `.kq-subbar` 1 hàng ở `>=1180px`, `.tl` xuống lưới `2×2` ở `<=767px`, và cân lại `.lay` 3 cột + `.tv-ls-act` trên mobile.
- [TrangTuVi.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/tuvi/TrangTuVi.tsx), [TrangBatTu.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/bat-tu/TrangBatTu.tsx), [ChiaSe.tsx](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/components/khung/ChiaSe.tsx), [alt-tu-vi.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-tu-vi.css), [alt-base.css](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/src/styles/alt-base.css): gắn kích thước cứng `width="15" height="15"` cùng quy tắc CSS `.tv-pill-btn svg,.tv-ve-laso svg{width:15px;height:15px;flex-shrink:0}` và `.cs-b svg,.tai-b svg{width:16px;height:16px;flex-shrink:0}` để khóa tỷ lệ biểu tượng khi nút `#taiM` giãn hết bề ngang lưới mobile.
- [kiem_tuong_tac_tu_vi.mjs](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/web/scripts/kiem/kiem_tuong_tac_tu_vi.mjs) và 52 ảnh đối chiếu mới tại [alt_thien_ban_anh/](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh): cập nhật kịch bản kiểm tra 12 con giáp + 12 chữ Triện trên Thiên Bàn.
- **Mã băm toàn vẹn dữ liệu lõi (không đổi):** gói luận Tử Vi `luan/goi/tu_vi/v1/mo_ta.json` giữ nguyên SHA-256 `D1C1EC716BBA7863B5F36FFE689927B5662458777A2B2E420091F7105962282D` (`15/15` tệp khớp, `1.494` ý / `1.728` lõi / `1.494` bổ sung); bộ tính Bát Tự `R12.2` khớp SHA-256 prefix `d59ea815` (`76` tệp).

## 4. Ví dụ

1. **Vòng xoay Thiên Bàn:** Trước đặt 12 cung Tử Vi (`Mệnh`, `Phụ Mẫu`, …) dễ tạo cảm giác trùng lặp với lá số 4×4; nay hiển thị 12 linh thú cổ đại (`Tý · Chuột` đến `Hợi · Lợn`, `Mão` là `Mèo`, nổi bật `Ngọ` ứng năm 2026) cùng vòng chữ Triện `子 丑 寅 … 亥` và `甲 乙 丙 … 癸` xoay đồng tâm.
2. **Thẻ 3D 12 Con Giáp:** Trước dùng chữ Hán đơn ở mặt trước; nay dùng chung bộ vector `<LinhThuCoDai />` và dấu triện `<ChuTrienDiaChi />`, giữ nguyên mặt sau tra `xemTuoiNhanh()`.
3. **Trang nhập `/lap-la-so`:** Trước nút `Dùng hồ sơ đã có` chen ngang giữa tiêu đề bước và trường chọn, một số control lệch chiều cao và khoảng hở; nay đưa nút hồ sơ lên `.fc-head`, tách rõ 3 bước `.alt-step` với `26px` giữa bước / `18px` giữa trường / `7px` từ nhãn xuống control, toàn bộ ô chính cao `50px`.
4. **Phân cấp bo góc theo `DESIGN.md`:** Tách dứt 3 bậc: ô nhập chữ và danh sách chọn (`10px`), Segmented Control `.alt-seg` / `.tl` (`12px` khung ngoài / `9px` nút chọn), nút CTA và badge (`999px`).
5. **Thanh điều khiển trang kết quả (`.kq-subbar`, `.tl`):** Trước bị rớt lẻ nút `Lưu nguyệt` khi co về độ rộng trung bình hoặc mobile; nay khóa 1 hàng ở `>=1180px`, chuyển lưới `2×2` cân xứng ở `<=767px`.
6. **Nút `Tải ảnh lá số` (`#taiM`) trên mobile `390px`:** Trong lần chụp ảnh đầu của Vòng 3 (`alt_390_sang_tu_vi_full.png`), `#taiM` khi giãn `grid-column: 1 / -1` đã khiến thẻ `<svg>` mũi tên không có `width`/`height` phình to hơn `200px`. Sau khi bổ sung kích thước cố định `15×15px` và `flex-shrink: 0`, nút thu gọn đúng chuẩn `44px` ở cả Tử Vi và Bát Tự (`390px` lẫn `1440px`).

## 5. Chưa xong và rủi ro

- Phần còn lại của bộ kiểm tra tĩnh/lõi (`kiem_cong_cu_muc3`, `kiem_tuong_phan dong`, `kiem_hau_truong`, `kiem_lich`, `kiem_khop_luan`, `kiem_khop`, `kiem_doi`, `kiem_can_cu`, `kiem_la_so_tu_vi`, `kiem_duong_noi`, `kiem_in` và `kiem_tro_nang` bản WebKit) được chạy trên bản dựng ngay trước lần vá 5 dòng kích thước `<svg>` của `#taiM` / `.cs-b`; sau lần vá này đã chạy lại `tsc`, `eslint`, `npm run build`, `kiem_tuong_tac_tu_vi` (Chromium + WebKit), `kiem_tuong_tac_bat_tu` (Chromium + WebKit), `kiem_tro_nang` (Chromium) và `chup_alt` (52 ảnh) kèm đối chiếu ảnh bằng mắt.
- Quét chuỗi `pa4/` trong `web/src/` vẫn còn `4` khớp nhưng 100% là chú thích tham khảo trong `theme.ts`, `alt-base.css`, `alt-theme.css` và `site.css` (không có import CSS thực tế). Không có rò rỉ chuỗi cấm hay ca mẫu người thật (`ro_ri=0`, `ca_mau=0`, `core_diff_len=0`).
- Thay đổi mới nằm cục bộ trên nhánh `alt-thien-ban` tại kho `D:\AI AGENTS\Antigravity\VanThienCac-alt`, chưa đẩy (`push`) lên remote.

## 6. Cần người dùng quyết

1. Duyệt kết quả thẩm mỹ Vòng 3 qua 2 màn hình trọng tâm ([alt_1440_sang_trang_chu.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_sang_trang_chu.png) và [alt_1440_sang_lap_la_so.png](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/alt_thien_ban_anh/alt_1440_sang_lap_la_so.png)) hoặc mở xem trực tiếp khi cần.
2. Cho phép đẩy (`git push origin alt-thien-ban`) hoặc gộp nhánh `alt-thien-ban` vào `main` nếu đã ưng ý (**đề xuất:** giữ riêng `alt-thien-ban` để nghiệm thu trực tiếp lần cuối rồi hãy gộp `main`).

---

> **Cập nhật Vòng 2:** 04/12/2026 22:28 (`+07:00`) · **Nhánh Git:** `alt-thien-ban` · **Kho nguồn:** `D:\AI AGENTS\Antigravity\VanThienCac-alt`
> **Môi trường kiểm thử:** máy nhà Windows 11, Next.js `16.4.6` (Turbopack), cổng kiểm riêng `3101` (không chạm cổng `3100` của thư mục chính).

---

# Phần II · Vòng 2 — Nâng cấp giao diện thư tịch & bố cục cuộn dọc `1240px` (04/12/2026)

Thực hiện theo bản bổ sung **Vòng 2** của [YEU_CAU_ALT_THIEN_BAN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/YEU_CAU_ALT_THIEN_BAN.md) và quy tắc [02_QUY_TAC_VAN_HANH.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md) mục 6: giữ nguyên 100% phần lõi Mức 3 (`web/src/lib/lich/`, các tuyến `/lich-van-nien`, `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap`, `@fontsource/tinos`, `"VTC Han"`, bộ luận nền Tử Vi WP7, bộ tính Bát Tự R12.2), làm lại trọn bộ lớp giao diện & hiệu ứng thoát hoàn toàn khỏi `pa4/*.css` (`base.css`, `theme.css`, `o.css`, `trang.css`) và `site.css`, chuyển trang kết quả Tử Vi và Bát Tự từ 2 cột Ouranic sang bố cục cuộn dọc `1240px`.

## 1. Kết quả Vòng 2

1. **Thoát hoàn toàn CSS PA4 & dựng nền thiết kế tự lập (`alt-theme.css`, `alt-base.css`, `alt-tu-vi.css`):**
   - `layout.tsx` và `global-error.tsx` nạp đúng `8` tệp stylesheet cùng thứ tự (`@fontsource/be-vietnam-pro`, `@fontsource/ibm-plex-mono`, `@fontsource/tinos`, `fonts.css`, `ngu-hanh.css`, `alt-theme.css`, `alt-base.css`, `alt.css`, `alt-tu-vi.css`, `bat-tu.css`, `in.css`); không còn bất kỳ lệnh nhập nào tới `pa4/*` hay `site.css` trong `web/src/` (`0` lệnh nạp; chỉ giữ 4 chú thích tham khảo).
   - Bổ sung vân giấy dó SVG `feTurbulence` lên `body::after` (tắt ở `@media print`), ấn triện hình thoi `問` xoay `45°` viền đôi (`AnTrien.tsx`), nút đổi theme icon Mặt Trời / Mặt Trăng `44×44px` gọn ở góc phải (`ThemeMenu.tsx`), và ánh lướt chéo `110°` trên các nút CTA chính.
   - Mở rộng tập con phông `"VTC Han"` lên **96 chữ** (`19.120 B < 30 KB`), thêm đầy đủ chữ Hán cho ấn triện, 12 con giáp, bộ số `壹 貳 參` và can chi phụ trợ.
   - Sửa trọn 2 lỗi kỹ thuật của bản demo: mọi chữ kim loại `.gold-text` khai báo đủ `background: var(--gold-grad); -webkit-background-clip: text; background-clip: text; color: transparent;` (`-webkit-text-fill-color: transparent`); toàn bộ `.vtc-reveal` dùng `IntersectionObserver` trong `use-reveal.ts` kèm fallback thời gian `2.200 ms` và chuẩn `prefers-reduced-motion` để không khối nào bị kẹt `opacity: 0`.
2. **Trang chủ 5 khối & Công cụ Mức 3:**
   - Hero Thiên Bàn 4 vòng xoay ngược chiều + 12 huy hiệu cung **đối xoay giữ chữ đứng**, bỏ hẳn 12 nút chữ nhật thừa bên dưới (`alt-tb-pills = 0`), tách riêng trạng thái rê (`hoverCung`) và khóa chọn (`chonCung`) để bấm không bị nuốt trạng thái.
   - Lịch hôm nay với **cung Mặt Trời Bézier** nối `use-hom-nay.ts` (`phutTrongNgay`) + 12 canh giờ (`6×2` trên mobile, badge Hoàng đạo thu thành chấm tròn vàng `10px` ở `≤ 900px`).
   - Thêm khối **12 thẻ con giáp 3D** nối trực tiếp kết quả `xemTuoiNhanh()` từ `xem-tuoi.ts` (Thái Tuế, Tam Tai, Nạp âm theo từng tuổi, kèm chuyển thẳng `/xem-tuoi?nam=...`); bỏ `:hover` tự xoay lưng khi rê trúng nút `.cg-flip-btn` để bấm ổn định trên cả Chromium và WebKit.
   - `/lich-van-nien`: thay `<input type="date">` bằng 3 ô `<select>` tiếng Việt chuẩn **Ngày → Tháng → Năm** không còn `MM/DD/YYYY`.
   - `/lap-la-so`: trang nhập 3 bước `壹 貳 參` có viền góc chữ L thư tịch, lưới 12 canh giờ xuống `3×4` trên di động.
3. **Lá số Tử Vi `1240px` & Cải tiến Tuần/Triệt Nam phái:**
   - Chuyển `/ho-so/[ma]/tu-vi` sang bố cục cuộn dọc 4 tầng (`1240px`): Tầng 1 lá số 4×4 (`<button.cell>`), Tầng 2 Hộp xem nhanh cung đang chọn (`#tv-xem`), Tầng 3 bảng Vận 12 Đại hạn + 4 ô Tứ Hóa + 10 Lưu niên (bỏ hẳn `<Radar>`), Tầng 4 bài luận 13 chương WP7 kèm nút `↑ Về lá số` gọn và ngăn Hỏi AI cuối trang.
   - **Tuần/Triệt chuẩn Nam phái (`hinh.ts`, `alt-tu-vi.css`):** chỉ đặt đúng **1 thẻ giấy nền đặc `.tt-anchor`** cắt đường kẻ lưới trên giáp ranh 2 cung (4 cặp cạnh ngang giữa 2 ô + 2 cặp cạnh dọc Ngọ–Mùi & Tý–Sửu sát mép Thiên Bàn; khi đồng vị ghép cặp `[Tuần][Triệt]` phân biệt vàng đồng / đỏ son), tăng khoảng thoáng `.tt-dt`/`.tt-db` để không đè chữ `"Mậu Tý"`/`"Phúc Đức"` ngay cả ở `768px` và `390px`.
   - Giữ đường tia Tam hợp / Xung chiếu nằm dưới lớp chữ Thiên Bàn với `text-shadow` bảo vệ độ rõ, tách dòng sao `Lưu` bằng gạch đứt mảnh trên chân ô cung và thêm chú giải **5 màu Ngũ hành sao** dưới lá số.
   - **Di động `≤ 767px`:** giữ nguyên lưới **HTML 4×4 `<button>`** (`≥ 44×44px`) thu phóng theo container query (`cqw`, `@container laso (max-width:640px)`), chạm cung cuộn mượt xuống `#tv-xem` (`scroll-margin-top: 96px`), nút `Phóng to 2×` mở đúng tỷ lệ `2×` nhờ giữ `.zm-s .fr-c { max-width: none }`.
4. **Trang Bát Tự `1240px` & Bản in PDF:**
   - Chuyển `/ho-so/[ma]/bat-tu` sang 5 tầng cuộn dọc `1240px`: Tầng 1 Tứ trụ dàn ngang + dây ngoặc, Tầng 2 Ấn tròn Nhật chủ (vòng nét đứt xoay 60s + quầng thở 5s), Tầng 3 Khối Ngũ hành + 5 thanh lực, Tầng 4 Trục Đại vận thoi `45°` + 10 Lưu niên + Lưu nguyệt, Tầng 5 Khung luận `6+5` với ô căn cứ sticky ở lề phải tại `1440px`.
   - Khắc phục bản in A4: truyền `mXuat` khử `m.ten` vào tâm lá số Tử Vi khi bật "Ẩn tên khi in và tải"; giữ khối Ngũ hành 2 cột trong `#in` (`182mm`) để khay Bát Tự nằm gọn ở Trang 1.

## 2. Số đo Vòng 2 (trước – sau & trên cổng `3101`)

Toàn bộ lệnh chạy tại `D:\AI AGENTS\Antigravity\VanThienCac-alt\web` với `BASE="http://localhost:3101"` (tắt hoàn toàn `3101` sau khi xong). Lưu ý minh bạch thời điểm chạy đối chứng với lần vá cuối ở `TrangTuVi.tsx` & `in.css` (chỉ sửa bản in `#in` & `mXuat` khử tên):

| Phép kiểm | Vòng 1 (PA4 lai) | Vòng 2 (kết quả mới nhất trên `3101`) | Trạng thái |
|---|---|---|---|
| `npx tsc --noEmit -p .` | 0 lỗi | **0 lỗi** (sau lần sửa cuối) | Đạt |
| `npx eslint .` | 0 lỗi | **0 lỗi, 0 cảnh báo** (sau lần sửa cuối) | Đạt |
| `npm run build` (`Next.js 16.4.6`) | `22` route | **`22` route**, `prebuild` kiểm SHA-256 `76` tệp Bát Tự & `15/15` tệp Tử Vi | Đạt |
| `node scripts/phong_han.mjs` | `83` chữ (`16.188 B`) | **`96` chữ, `19.120 B`** (`< 30 KB`) | Đạt |
| `node scripts/lich/kiem_lich.mjs` | `5/5` | **Đạt `5/5`** (Chromium bản trước vá `#in`, lõi lịch giữ nguyên) | Đạt |
| `node scripts/tu-vi/kiem_khop_luan.mjs` | `50/50`, TB `13,0 ms` | **Đạt `50/50`** (TB `17,5 ms`, max `33,9 ms`; `3.819` mục / `7.927` lượt dẫn, thiếu `0`, SHA-256 `15/15`) | Đạt |
| `node scripts/bat-tu/kiem_khop.mjs` | `1/1` | **Đạt `1/1`** từng byte (`55.943 B` / `5.821 B`, không bật `BAT_TU_CA_MAU`) | Đạt |
| `node scripts/bat-tu/kiem_doi.mjs` & `kiem_can_cu.mjs` | `3/3` · `367/554` | **Đạt `3/3`** · **`367/554` (`66%`)** | Đạt |
| `node scripts/kiem/kiem_hau_truong.mjs` | `109/109` | **Đạt `109/109`** (cả lớp mã `3102` & bản chép `bo-tinh`) | Đạt |
| `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | `44/44` | **Chromium `36/36` · WebKit `36/36`** (chạy lại **sau lần sửa cuối**) | Đạt |
| `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` | `55/55` | **Chromium `50/50` · WebKit `50/50`** (gồm ô căn cứ sticky `1440px` & `390px`; bản liền trước vá `#in`) | Đạt |
| `node scripts/kiem/kiem_cong_cu_muc3.mjs` | `22/22` | **Chromium `22/22` · WebKit `22/22`** (bản liền trước vá `#in`) | Đạt |
| `node scripts/kiem/kiem_tro_nang.mjs` | `0` lỗi | **Chromium `0` lỗi · WebKit `0` lỗi** (`23` trạng thái `390px` + `13` trang `200%` ở `720px`, chạy lại **sau lần sửa cuối**) | Đạt |
| `node scripts/kiem/kiem_tuong_phan.mjs dong` | `87/87` + `27×3` | **Đạt `100%`**: `87/87` cặp tĩnh × 3 theme + `29` trạng thái × 3 theme (`87` lượt DOM; bản liền trước vá `#in`) | Đạt |
| `node scripts/kiem/kiem_la_so_tu_vi.mjs` | `100%` | **Đạt `100%`**: `7` lá số × `5` khổ × `3` theme (`0` cắt, `0` tràn, `0` <44px, `0` `+n`/`…`) + `15` tổ hợp 6 cặp Tuần/Triệt & đồng vị + 12 cung đường nối | Đạt |
| `node scripts/kiem/kiem_duong_noi.mjs` | `105/105` | **Đạt `105/105`** (`5` lá số × `7` khổ × `3` theme) | Đạt |
| `node scripts/kiem/kiem_in.mjs` | `28` / `15` trang | **Đạt `100%`** (chạy lại **sau lần sửa cuối**): Tử Vi `30` trang (`7.235` chữ có dấu), Bát Tự `16` trang (`2.240` chữ có dấu, gọn Trang 1), nền `rgb(255, 255, 255)`, đủ ẩn tên cả 2 môn, Bát Tự chưa có bài `1` trang | Đạt |
| `node scripts/kiem/chup_alt.mjs` | `44` ảnh | **Đạt `52` ảnh** (`44` viewport + `8` `fullPage` cho `/` và `/tu-vi`, `0` tràn ngang, `0` lỗi console; chạy lại **sau lần sửa cuối**) | Đạt |
| Quét an toàn & sạch `pa4/` | `ro_ri=0` | `pa4_imports=0` (chỉ 4 dòng comment), `ro_ri=0`, `ca_mau=0` (chạy **sau lần sửa cuối**) | Đạt |

## 3. Đã đổi gì ở Vòng 2

- **Bất biến & SHA-256 kiểm chứng:** `engine/`, `goi_bat_tu/`, `luan/` không thay đổi byte nào:
  - `luan/goi/tu_vi/v1/mo_ta.json`: `EFF835C9221112AD6AE7A35D8B18739CD2F2B4598CA384CAB09D1672A211F42A`
  - `engine/bat_tu/NGUON.md`: `00E59939A8DFE3681AE2611B5E1287CE9C7F642C1E771C6203E22750292C86E3`
- **Tệp thêm mới:** `web/src/styles/alt-base.css`, `web/src/styles/alt-tu-vi.css`, `web/src/lib/use-reveal.ts`, cùng `8` ảnh `fullPage` `docs/thiet_ke/alt_thien_ban_anh/alt_{1440,390}_{sang,toi}_{trang_chu,tu_vi}_full.png`.
- **Tệp sửa đổi giao diện & logic phụ trợ:**
  - `web/scripts/phong_han.mjs`, `web/public/phong/noto-serif-sc-han-500.woff2`, `web/src/styles/fonts.css`.
  - `web/src/app/layout.tsx`, `web/src/app/global-error.tsx`, `web/src/styles/alt-theme.css`, `web/src/styles/alt.css`, `web/src/styles/bat-tu.css`, `web/src/styles/in.css`.
  - `web/src/lib/lich/use-hom-nay.ts`, `web/src/lib/tuvi/hinh.ts`.
  - `web/src/components/khung/{AnTrien,ThemeMenu,ThanhDau,ThanhKetQua}.tsx`.
  - `web/src/components/trang-chu/{ThienBanSvg,TrangChu}.tsx`, `web/src/components/lich/{BangLichNgay,TrangLichVanNien,TrangXemTuoi}.tsx`, `web/src/app/xem-tuoi/page.tsx`, `web/src/components/nhap/LapLaSo.tsx`.
  - `web/src/components/tuvi/{LaSo,TrangTuVi,phan-tich}.tsx`, `web/src/components/bat-tu/{BanTuTru,KhoiNguHanh,ThuocVan,TrangBatTu}.tsx`.
- **Bộ kiểm Vòng 2:** cập nhật `kiem_tuong_phan.mjs` (đọc `ngu-hanh.css` + `alt-theme.css`, hỗ trợ `background-clip: text`), `kiem_la_so_tu_vi.mjs` (6 cặp Tuần/Triệt & đồng vị Nam phái), `kiem_tuong_tac_tu_vi.mjs` (`36` mục Vòng 2 gồm Thiên Bàn, thẻ 3D, mobile HTML 4×4 & Phóng to 2×), `kiem_tuong_tac_bat_tu.mjs` (`50` mục `1240px`), và `chup_alt.mjs` (`52` ảnh).

## 4. Ví dụ & Kiểm định thị giác trực tiếp bộ ảnh

Đã mở xem trực tiếp bằng mắt các ảnh đối chiếu trọng tâm trong `docs/thiet_ke/alt_thien_ban_anh/` (`alt_1440_{sang,toi}_{trang_chu,tu_vi}_full.png`, `alt_390_{sang,toi}_{trang_chu,tu_vi}_full.png`, `alt_{1440,390}_sang_bat_tu.png`, `alt_1440_toi_bat_tu.png`, `alt_1440_sang_{lap_la_so,lich_ngay,xem_tuoi}.png`):
- **Trang chủ `1440` Sáng & Tối (`alt_1440_*_trang_chu_full.png`):** ấn triện `問` 45° sắc nét, Thiên Bàn 4 vòng đồng tâm cân đối với 12 huy hiệu chữ đứng (không còn hàng nút chữ nhật thừa), chữ kim loại `.gold-text` ánh đồng/vàng sáng rõ trên nền mực huyền `#0E0C0A`, cung Mặt Trời Bézier mượt, 12 thẻ con giáp 3D ngay ngắn `6×2` (nhãn `Năm 2026` nền `--c-life-bg` chữ `--c-life-fg` rõ trên cả 3 theme), toàn bộ khối `vtc-reveal` hiện đủ không kẹt mờ.
- **Trang Tử Vi `1440` & `390` (`alt_*_tu_vi_full.png`):** Tuần (vàng đồng) ở cạnh ngang giữa Huynh Đệ – Mệnh và Triệt (đỏ son) ở cạnh dọc Ngọ – Mùi chỉ hiện 1 thẻ duy nhất cắt đường kẻ lưới, chính tinh 5 màu Ngũ hành + dải chú giải gọn ở chân lá số, Tầng 2–4 xếp dọc rộng `1240px`, di động `390px` giữ nguyên 4×4 HTML `<button>` sát 2 mép không cắt chữ, nút `↑ Về lá số` gọn gàng không đè chữ.
- **Bát Tự `1440` & `390` (`alt_*_bat_tu.png`):** 4 Trụ lớn dàn ngang với dây ngoặc `Giáp xung hai Canh`, huy hiệu `Nhật chủ` nổi bật trên Trụ Ngày, di động `390px` vừa khung `0` tràn ngang.
- **Công cụ Mức 3 & Trang nhập (`alt_1440_sang_{lap_la_so,lich_ngay,xem_tuoi}.png`):** 3 `<select>` lịch Việt Nam sạch lỗi locale, form 3 bước `壹 貳 參` viền góc chữ L thanh thoát, Xem tuổi nhanh cân đối.

## 5. Chưa xong & giới hạn kỹ thuật Vòng 2

- **Giới hạn chụp `fullPage` ở `390px` DPR 3:** trong `alt_390_sang_trang_chu_full.png`, `alt_390_toi_trang_chu_full.png`, `alt_390_sang_tu_vi_full.png`, `alt_390_toi_tu_vi_full.png`, phần đáy cùng của trang rất dài bị cắt trắng/chặn bởi giới hạn bề mặt tối đa `16.384 px` của Chromium khi ghép `fullPage` với `deviceScaleFactor: 3` (trên trình duyệt thật cuộn bình thường vẫn hiển thị hết 100%, đã xác minh `scrollWidth <= clientWidth` và `0` lỗi).
- **Minh họa bàn 4×4 trang chủ (`MinhHoa4x4`):** ở ô nhỏ trên desktop (`1440px`), chữ tên cung và sao một số ô hơi sát nhau vì là minh họa tĩnh thu nhỏ; lá số thật `/ho-so/.../tu-vi` hoàn toàn sạch `0` đè chữ trên `7` lá số × `5` khổ × `3` theme.
- **Vận hành & thực tế:** chưa kiểm tra bằng tay trên phần cứng iPhone Safari thật, trình duyệt trong app Zalo/Messenger và trình đọc màn hình NVDA/VoiceOver; `Hỏi AI` và luận Đại hạn/Lưu niên Tử Vi vẫn giữ ở phạm vi sau Mức 3 (`v1.1`).

## 6. Cần người dùng quyết Vòng 2

1. **Nghiệm thu thị giác & hợp nhất nhánh:** xác nhận bộ ảnh `docs/thiet_ke/alt_thien_ban_anh/` đã đạt kỳ vọng thẩm mỹ của Vòng 2 để quyết định có hợp nhất `alt-thien-ban` vào `main` làm giao diện chính thức của **Vấn Thiên Các** hay chưa.
2. **Đẩy nhánh lên GitHub:** mọi thay đổi Vòng 2 đã hoàn tất kiểm thử và chuẩn bị commit cục bộ tại nhánh `alt-thien-ban` (chưa push); chờ lệnh đẩy lên `origin/alt-thien-ban`.

---

# Phần I · Vòng 1 — Khung Mức 3 ban đầu (lưu trữ đối chiếu)

> **Ngày hoàn tất:** 04/12/2026 (giờ Việt Nam `+07:00`) · **Nhánh Git:** `alt-thien-ban` · **Kho nguồn:** `D:\AI AGENTS\Antigravity\VanThienCac-alt`
> **Môi trường kiểm thử:** máy nhà Windows 11, Next.js `16.4.6` (Turbopack), cổng kiểm riêng `3101` (không chạm cổng `3100` của thư mục chính).

## 1. Kết quả

Đã triển khai hoàn chỉnh cả **5 giai đoạn** cho phương án giao diện thay thế **Vấn Thiên Các (`alt-thien-ban`)** theo phong cách **thư tịch Á Đông cổ điển** (giấy dó ấm `#F3EDE2` – mực than `#231E1A` – đỏ son `#9A2A1E` – vàng đồng `#9E7528` ở chế độ Sáng mặc định; giấy cổ `#EFE6D5` ở chế độ Ấm; mực huyền `#0E0C0A` – vàng kim `#D9B366` ở chế độ Tối) và bộ công cụ **Mức 3** đã chốt tại [YEU_CAU_ALT_THIEN_BAN.md](file:///D:/AI%20AGENTS/Antigravity/VanThienCac-alt/docs/thiet_ke/YEU_CAU_ALT_THIEN_BAN.md):

1. **Giai đoạn 1 — Nền thiết kế & thư viện lịch:** cài tự chứa `@fontsource/tinos` (`400`, `400 italic`, `700`, `700 italic`), mở rộng tập con phông Hán `"VTC Han"` lên **83 chữ** (`16.188 B < 30 KB`), tạo lại biểu tượng triện `問` + ảnh Open Graph nền giấy dó, dựng hệ biến 3 tầng (`sang`/`am`/`toi`) trong `alt-theme.css`, viết thư viện lịch Việt Nam UTC+7 (`lich.ts`, `chon-ngay.ts`, `xem-tuoi.ts`, `use-hom-nay.ts`) và bộ kiểm đơn vị Node.
2. **Giai đoạn 2 — Khung trang & Trang chủ Thiên Bàn:** hoàn thiện Header 2 tầng (`ThanhDau.tsx`: tầng tiện ích lịch âm–dương hôm nay + thanh chính ấn triện `問` và đúng 6 mục Mức 3, 0 liên kết rỗng), Footer gọn, Trang chủ `/` gồm đủ 4 khối (Hero 2 cột + vòng **Thiên Bàn SVG 12 cung** tương tác, lưới 6 thẻ công cụ Mức 3, Lịch hôm nay + 12 canh giờ + cung Mặt Trời SVG, và Minh họa lá số Tử Vi 4×4 tương tác).
3. **Giai đoạn 3 — Công cụ Mức 3 & Hồ sơ:** dựng trọn các tuyến `/lich-van-nien` (3 chế độ Lịch ngày · Lịch tháng · Đổi ngày âm–dương), `/chon-ngay-tot` (6 nhóm việc kèm lý do minh bạch và lọc theo tuổi gia chủ), `/xem-tuoi` (Nạp âm Lục thập hoa giáp, Cửu diệu, 8 niên hạn, Thái Tuế, Tam Tai, Kim Lâu, Hoang Ốc, Xông đất cùng hộp chú thích học thuật dân gian) và `/ho-so` (quản lý tối đa 500 hồ sơ trên `localStorage`, tìm kiếm, mở nhanh cả Tử Vi & Bát Tự, sửa, xóa/hoàn tác, xuất/nhập JSON).
4. **Giai đoạn 4 — Form 3 bước & đồng bộ trang kết quả:** thiết kế lại `/lap-la-so` theo 3 bước đánh số chữ Hán `壹 貳 參` với thứ tự **Ngày → Tháng → Năm** và lưới **6×2 chọn 12 canh giờ**; đồng bộ diện mạo thư tịch cho `/ho-so/[ma]/tu-vi`, `/ho-so/[ma]/bat-tu`, `/phuong-phap`; chuyển thanh tab chương sang dạng **2 hàng cân đối** (`6+7` cho Tử Vi, `6+5` cho Bát Tự) bỏ hộp xám; dọn chữ giao diện về `web/src/chu/vi.ts` theo chuẩn `05_CHUAN_TIENG_VIET_VA_AUDIT.md`; giữ nguyên trang in PDF nền trắng tinh ở `in.css`.
5. **Giai đoạn 5 — Kiểm thử toàn diện & chụp ảnh đối chiếu:** mọi bộ kiểm tĩnh, kiểm khớp số liệu, kiểm hậu trường, tương tác (Chromium & WebKit), trợ năng WCAG `390px`/`720px` (Chromium & WebKit), tương phản động 3 theme, ô cung/đường nối và in PDF đều đạt 100%; chụp xong `44` ảnh đối chiếu ở khổ `1440` và `390` (Sáng & Tối).

## 2. Số đo

Tất cả phép kiểm bên dưới đều chạy lại sau lần sửa mã cuối cùng ở `web/src/` trên bản dựng production tại `http://localhost:3101` (đã tắt máy chủ `3101` sau khi kiểm xong):

| Phép kiểm | Phạm vi | Kết quả | Thời gian |
|---|---|---|---|
| `npx tsc --noEmit -p .` | Toàn bộ mã TypeScript `web/src` & `scripts` | Đạt (0 lỗi) | ~2–4 s |
| `npx eslint .` | Toàn bộ `web/` | Đạt (0 lỗi, 0 cảnh báo) | ~3 s |
| `npm run build` | `prebuild` (`chep_bo_tinh` + `chep_goi_luan`) & Next.js `16.4.6` | Đạt (`22` route) | ~10 s |
| `node scripts/phong_han.mjs` | Tập con phông `"VTC Han"` | `83` chữ, `16.188 B` (`< 30 KB`) | < 1 s |
| `node scripts/lich/kiem_lich.mjs` | Ngày âm–dương, tháng nhuận, 12 Trực, chọn ngày, xem tuổi | Đạt `5/5` | `0,1 s` |
| `node scripts/tu-vi/kiem_khop_luan.mjs` | SHA-256 `15/15`, 50 vector (650 chương), `can_cu_ids` | Đạt `50/50`, TB `13,0 ms` (max `23,8 ms`), thiếu `0` | `1,0 s` |
| `node scripts/bat-tu/kiem_khop.mjs` | Lá số giả `12/08/1994 07:20` nữ (`BAT_TU_CA_MAU` tắt) | Đạt `1/1` trùng từng byte (`55.943 B` / `5.821 B`) | `1,2 s` |
| `node scripts/bat-tu/kiem_doi.mjs` | Đổi 3 phiếu/bài ca Bát Tự | Đạt `3/3` | `0,1 s` |
| `node scripts/bat-tu/kiem_can_cu.mjs` | Ánh xạ chip căn cứ → chữ trên bàn tứ trụ | Đạt `367/554` (`66%`) | `0,4 s` |
| `node scripts/kiem/kiem_hau_truong.mjs` | `A1–A7`, `B1–B4`, `B6–B9`, `tn`, `ma` (3102), `chep` | Đạt `109/109` | `106,4 s` |
| `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | Trang chủ Thiên Bàn, `/lap-la-so` 3 bước, `/tu-vi` (1536, 1440, 390) | Chromium `44/44` · WebKit `44/44` | `19,3 s` / `30,5 s` |
| `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` | Tứ trụ, đường nối, căn cứ, mốc tình cảm, đang luận, lỗi (1440, 390) | Chromium `55/55` · WebKit `55/55` | `23,9 s` / `33,9 s` |
| `node scripts/kiem/kiem_cong_cu_muc3.mjs` | `/lich-van-nien` (3 chế độ), `/chon-ngay-tot`, `/xem-tuoi`, `/ho-so`, `/phuong-phap` (1440 & 390) | Chromium `22/22` · WebKit `22/22` | `15,7 s` / `22,0 s` |
| `node scripts/kiem/kiem_tro_nang.mjs` | 23 trạng thái ở `390px` (vùng chạm `≥ 44px`, nhãn, alt) & 13 trang phóng `200%` (`720px`) | Chromium: `0` lỗi · WebKit: `0` lỗi | `58,2 s` / `141,6 s` |
| `node scripts/kiem/kiem_tuong_phan.mjs dong` | `87/87` cặp biến × 3 theme + `27` trang/trạng thái × 3 theme (`81` lượt DOM) | Đạt `100%` | `139,2 s` |
| `node scripts/kiem/kiem_la_so_tu_vi.mjs` | Ô cung (`7` lá số × `5` khổ × `3` theme) + `21/21` Tuần/Triệt/đường nối | Đạt `100%` | `229,7 s` |
| `node scripts/kiem/kiem_duong_noi.mjs` | `5` lá số Bát Tự × `7` khổ × `3` theme | Đạt `105/105` | `240,2 s` |
| `node scripts/kiem/kiem_in.mjs` | In PDF Tử Vi (`28` trang, `7.123` chữ có dấu) & Bát Tự (`15` trang, `2.256` chữ có dấu) × 3 theme, ẩn tên | Đạt `100%` (nhúng `Tinos-Bold`, `BeVietnamPro`, `IBMPlexMono`, `NotoSerifSC-Medium`) | `162,5 s` |
| `node scripts/kiem/chup_alt.mjs` | `11` màn hình × `2` khổ (`1440`, `390`) × `2` chế độ (`sang`, `toi`) | Đạt `44/44` ảnh, `0` tràn ngang, `0` lỗi console | `85,1 s` |

## 3. Đã đổi gì

- **Không sửa dữ liệu & bộ tính gốc (bất biến):**
  - `engine/`, `goi_bat_tu/`, `luan/` không chỉnh sửa bất kỳ byte nào.
  - Đối chứng SHA-256 trước và sau:
    - `luan/goi/tu_vi/v1/mo_ta.json`: `EFF835C9221112AD6AE7A35D8B18739CD2F2B4598CA384CAB09D1672A211F42A`
    - `engine/bat_tu/NGUON.md`: `00E59939A8DFE3681AE2611B5E1287CE9C7F642C1E771C6203E22750292C86E3`
- **Thư viện lịch & quy ước Mức 3 (`web/src/lib/lich/`):** thêm mới `lich.ts`, `chon-ngay.ts`, `xem-tuoi.ts`, `use-hom-nay.ts` và bài kiểm `web/scripts/lich/kiem_lich.mjs`.
- **Phông chữ, biểu tượng & hệ biến 3 tầng (`web/src/styles/`, `web/src/app/`):**
  - Cài `@fontsource/tinos` trong `web/package.json` & `package-lock.json`; cập nhật `web/src/styles/fonts.css`, `web/scripts/phong_han.mjs` (`public/phong/noto-serif-sc-han-500.woff2`), `web/scripts/bieu_tuong.mjs` (`icon.png`, `apple-icon.png`, `favicon.ico`, `public/og.png`, `bieu-tuong/*`), `manifest.ts`, `src/lib/theme.ts`.
  - Thêm mới `web/src/styles/alt-theme.css` và `web/src/styles/alt.css`; nạp vào cả `src/app/layout.tsx` và `src/app/global-error.tsx` theo cùng thứ tự; giữ nguyên `pa4/` và `in.css` (chỉ khóa thêm nền trắng in ấn ở `in.css` và chỉnh `--p-nh-am-tho-v` ở `ngu-hanh.css` đạt tương phản).
- **Thành phần giao diện & tuyến đường (`web/src/components/`, `web/src/app/`, `web/src/chu/vi.ts`):**
  - Thêm mới: `AnTrien.tsx`, `TrangHoSo.tsx`, `ThienBanSvg.tsx`, `BangLichNgay.tsx`, `TrangLichVanNien.tsx`, `TrangChonNgayTot.tsx`, `TrangXemTuoi.tsx` và các route `lich-van-nien/page.tsx`, `chon-ngay-tot/page.tsx`, `xem-tuoi/page.tsx`, `ho-so/page.tsx`.
  - Cập nhật hoàn toàn theo Mức 3: `ThanhDau.tsx`, `ThanhKetQua.tsx`, `TrangChu.tsx`, `LapLaSo.tsx` (3 bước `壹 貳 參`, bỏ ẩn ô nơi sinh/múi giờ), `TrangTuVi.tsx` & `LaSo.tsx` (bỏ 2 nút vô hiệu hóa `Lưu nhật`/`Lưu thời`, thêm dòng Nạp âm/Mệnh Cục `cs-sub`, tab `6+7` với phụ đề cung qua CSS `data-sub`), `TrangBatTu.tsx` (tab `6+5`), `phuong-phap/page.tsx` và `src/chu/vi.ts`.
- **Bộ kiểm & chụp ảnh (`web/scripts/kiem/`, `.github/workflows/`):**
  - Cập nhật `kiem_tuong_phan.mjs`, `kiem_hau_truong.mjs` (đổi `Ngày → Tháng → Năm` ở A6, `#0E0C0A` ở B7, tránh đụng cổng `3101` ở B6), `kiem_tuong_tac_tu_vi.mjs` (`44` mục cho Trang chủ Thiên Bàn + Form 3 bước + Tử Vi), `kiem_tro_nang.mjs` (`23` trạng thái `390px` + `13` trang `200%`).
  - Thêm mới `kiem_cong_cu_muc3.mjs`, `chup_alt.mjs`, bộ `44` ảnh tại `docs/thiet_ke/alt_thien_ban_anh/`, và cập nhật `.github/workflows/kiem-web.yml` (thêm `kiem_lich.mjs` và `kiem_cong_cu_muc3.mjs`).
- **Kiểm rò rỉ riêng tư & bản quyền:** quét `web/src/` tìm `wp-theme-tuvivansu|tuvivansu|demo2\.html|MA_VAO_TRANG=` cho `0` kết quả; không có dữ liệu ca thật trong bản dựng hoặc bộ ảnh.

## 4. Ví dụ (đầu ra thực tế đã trích từ hệ thống)

1. **Lịch vạn niên ngày `04/12/2026` (`thongTinNgay(4, 12, 2026)`):**
   - Âm lịch `26/10/2026` (không nhuận) · Ngày **Nhâm Tý** · Tháng **Kỷ Hợi** · Năm **Bính Ngọ** · Trực **Trừ** · Thần ngày **Bạch Hổ** (Hắc đạo) · Sao **Quỷ** · Nạp âm **Tang Đố Mộc** · Tuổi xung: **Bính Ngọ, Mậu Ngọ**.
   - 6 giờ Hoàng đạo trong ngày: `Tý (23:00-00:59)`, `Sửu (01:00-02:59)`, `Mão (05:00-06:59)`, `Ngọ (11:00-12:59)`, `Thân (15:00-16:59)`, `Dậu (17:00-18:59)`.
2. **Chọn ngày tốt (`Cưới hỏi`, tháng `12/2026`, gia chủ `1990 Canh Ngọ`):**
   - `01/12/2026` (`23/10` âm): *Nên tránh* — Trực Khai | Thuận: *"Trực Khai hợp việc cưới hỏi"* | Lưu ý: *"Ngày Hắc đạo (Chu Tước)"*, *"Ngày Nguyệt kỵ theo tục dân gian (mùng 23 âm)"*.
   - `02/12/2026` (`24/10` âm): *Nên tránh* — Trực Bế | Thuận: *"Ngày Hoàng đạo (Kim Quỹ)"*, *"Tam hợp với tuổi Canh Ngọ"* | Lưu ý: *"Trực Bế thường tránh cho việc cưới hỏi"*.
3. **Xem tuổi nhanh (`1990`, Nam, năm xem `2026`):**
   - Tuổi **Canh Ngọ** · Mệnh **Lộ Bàng Thổ** · Sao chiếu **La Hầu** · Hạn **Tam Kheo** · Thái Tuế: **Trực Thái Tuế** · Tam Tai: không phạm · Kim Lâu: **Kim Lâu Thân** · Hoang Ốc: **Tứ Tấn Tài** · Tuổi xông đất gợi ý hàng đầu: `1979 Kỷ Mùi`, `1955 Ất Mùi`.
   - Kèm hộp chú thích học thuật rõ ràng nêu đây là phép tra dân gian rút gọn theo năm sinh, không thay thế lá số đủ ngày giờ sinh.
4. **Thanh tab Tử Vi 2 hàng `6 + 7` (`TU_VI.tab`):**
   - Hàng 1: *Tổng quan* (`Mệnh`) · *Tính cách* (`Mệnh`) · *Sự nghiệp* (`Quan Lộc`) · *Tài lộc* (`Tài Bạch`) · *Tình duyên* (`Phu Thê`) · *Phúc đức* (`Phúc Đức`).
   - Hàng 2: *Đi xa* (`Thiên Di`) · *Nhà đất* (`Điền Trạch`) · *Sức khỏe* (`Tật Ách`) · *Con cái* (`Tử Tức`) · *Cha mẹ* (`Phụ Mẫu`) · *Anh chị em* (`Huynh Đệ`) · *Bạn bè, cộng sự* (`Nô Bộc`).
5. **Kết quả kiểm khớp luận Tử Vi (`kiem_khop_luan.mjs`):**
   - `50/50` vector (`650` chương) TypeScript trùng từng byte với bản xuất Python trong `luan/goi/tu_vi/v1/`, tốc độ trung bình `13,0 ms` / lá số, `3.819` mục căn cứ sách / `7.927` lượt dẫn không thiếu mã nào.
6. **Bản in PDF (`kiem_in.mjs`):**
   - Tử Vi mẫu `19/09/1990 20:00 nam`: `28` trang nền trắng tinh (`rgb(255, 255, 255)`), lá số gọn ở trang 1, đủ `7.123` chữ Việt có dấu; Bát Tự mẫu `12/08/1994 07:20 nữ`: `15` trang, đọc lại được chuỗi chữ Hán `甲戌壬申庚午辰` ở trang đầu.

## 5. Chưa xong và rủi ro

- **Các phần tính năng hoãn theo phạm vi Mức 3:**
  - Luận chi tiết theo Đại hạn / Lưu niên Tử Vi (thuộc `v1.1` sau khi hoàn tất phần hạn trong `tuvi-kb`) và kết nối AI thật cho tab *Hỏi AI*.
  - Thước *Lưu nhật* / *Lưu thời* ở trang Tử Vi đã bỏ 2 nút vô hiệu hóa khỏi thanh chọn tầng thời gian trên `alt-thien-ban` để tránh gây hiểu nhầm khi chưa nối.
- **Chi tiết thị giác tinh tế phát hiện khi rà 8 ảnh PNG (`docs/thiet_ke/alt_thien_ban_anh/`):**
  - Dải 12 nút chọn cung dưới vòng Thiên Bàn ở `1440px` đang ngắt dòng `6 + 5 + 1` (lẻ nút *Phụ Mẫu* ở hàng cuối).
  - Trên khổ di động `390px`, dòng *"Ngày Hắc đạo · Trực Trừ"* ở tâm vòng Thiên Bàn hơi sát mép dưới vòng tròn khi văn bản xuống 2 dòng.
  - Viền trạng thái đang chọn của nút nhóm Môn lập lá số / Giới tính vẫn dùng sắc xanh từ `base.css` thay vì đỏ son / vàng đồng của `alt-theme.css`; ô `<input type="date">` trong `/lich-van-nien` hiển thị định dạng `MM/DD/YYYY` theo locale hệ thống của trình duyệt Chromium.
- **Kiểm thử thủ công chưa thực hiện trên phần cứng thật:** kiểm trên Safari iPhone thật, trình duyệt nhúng Zalo/Messenger thật, và trình đọc màn hình NVDA / VoiceOver.

## 6. Cần người dùng quyết

1. **Hướng tích hợp `alt-thien-ban` và `main`:** giữ `alt-thien-ban` làm nhánh giao diện thư tịch song song hay hợp nhất vào `main` (hoặc đưa 3 công cụ lịch/chọn ngày/xem tuổi sang `main` trước).
2. **Tinh chỉnh thẩm mỹ vòng 2 (nếu thấy cần sau khi xem `docs/thiet_ke/alt_thien_ban_anh/`):** có muốn chỉnh dải 12 nút Thiên Bàn thành `6 × 2` cân đối trên desktop, nới nhẹ vòng tâm Thiên Bàn ở `390px`, và đồng bộ màu nút chọn ở form `/lap-la-so` sang đỏ son / vàng đồng hay không.
3. **Đẩy nhánh lên GitHub:** hiện mọi thay đổi đã lưu gọn tại nhánh cục bộ `alt-thien-ban`; xác nhận thời điểm đẩy lên `origin/alt-thien-ban`.
