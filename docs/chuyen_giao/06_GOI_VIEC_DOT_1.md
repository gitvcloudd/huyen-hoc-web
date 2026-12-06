# 06. Gói việc

Đánh dấu `[x]` khi một ô đạt, kèm số đo ngắn ngay sau ô. Không làm lại ô đã `[x]`. Mỗi gói xong thì viết `docs/chuyen_giao/BAO_CAO_WP<n>.md` theo `02` mục 5.

## Thứ tự

```
WP0 (đang chạy) ─────────────────────────────────────────►
WP10 sao lưu ─► (làm ngay, nhỏ)
WP2 chuẩn chữ ─┬─► WP3 soát chữ giao diện
               └─► WP5 lát mỏng Mệnh ─► người dùng đọc ─► WP6 Pha 4 đầy đủ ─► WP7 gói dữ liệu
WP1 soát luật ─┘        ▲
WP4 bộ ca chuẩn ────────┘
WP2 ─► WP8 Bát tự nền (lát mỏng 120 đoạn) ─► người dùng đọc
WP9 đường AI Bát tự: chờ D5
```

**Đợt 1** là WP0, WP1, WP2, WP3, WP4, WP5, WP10. **Đợt 2** (sau khi người dùng đọc lát mỏng) là WP6, WP7, WP8, WP9.

---

## WP0. Tiếp tục Pha 3A

**Chủ:** Antigravity. **Nguồn:** `D:\AI AGENTS\Daily chat\DE_XUAT_CLAUDE_2026-11-26\06_CHAY_LAI_API_SWARM.md`.

- [x] Hết Đợt A theo file 06 (API: 4866, 20, 17; swarm: 24, 12). *(Xong `12, 18, 19, 20, 17` 100%; `24` 7/9 giữ 2; `4866` chạy hết 8/8, nạp `02,03,05,06,07`, tạm giữ `01,04,08`. Tổng DB 26.045 luật, 85/266 shards)*
- [ ] Hết Đợt B theo file 06. *(Dừng trước Đợt B vì gộp `d4866_07..08` đạt 70,7% `tvdsl.py` < 75% do phần nạp âm ở `d4866_08`; đã báo trong `BAO_CAO_WP0.md`)*
- [x] Mỗi shard nạp đạt ngưỡng lint (`< 10%` mod ngoài mẫu) hoặc đã qua `19_chuan_hoa_modifier.py`. *(Swarm v2: 1,2% ngoài mẫu; API v2.1/v2.2: 5,2% ngoài mẫu; `d17_02..05` 0–1%, `d4866_07` 8%)*
- [x] Báo cáo cuối Pha 3A trong `Claude.md`: số luật, số shard, độ phủ theo cung và theo chính tinh (bảng 14 × 12), token. *(Đã cập nhật đầy đủ ở `Claude.md` và `BAO_CAO_WP0.md`)*

Thêm so với file 06: sau mỗi đợt, chạy `tvdsl.py` đo **tỉ lệ biên dịch trọn** của luật mới; ghi vào báo cáo. Đợt nào dưới 75% thì dừng và báo. *(Đo `doc 20`: 88,68%, `d17_02..05`: 78,2%, `d4866_07`: 84,5%, `d4866_08`: 2,8% → dừng báo ở `d4866_08`)*

---

## WP1. Soát độ trung thành của luật

**Chủ:** Antigravity. **Đọc:** `05` mục 8.

- [x] Thêm bảng `rule_audit` và cột `status` vào `tuvi_kb.sqlite` (có bản sao trước khi đổi cấu trúc). *(Đã sao lưu `tuvi_kb_20261129_171240_truoc_wp1_schema.sqlite`; thêm `rules.status` và bảng `rule_audit`)*
- [x] Viết `tuvi-kb/scripts/20_kiem_trung_thanh.py` với năm phép kiểm máy ở `05` mục 8, bước 1. Chạy trên toàn bộ luật. *(Chạy trên đủ `26.045` luật; `7.808` luật (30,0%) có >= 1 cờ máy)*
- [x] Bảng kết quả: số luật bị bắt theo từng phép kiểm × từng đợt trích. *(Ghi đầy đủ trong `BAO_CAO_WP1.md` mục 2.1)*
- [x] Soát người 200 luật phân tầng. Ghi tỉ lệ lỗi thật theo đợt trích, và tỉ lệ dương tính giả của từng phép kiểm máy. *(Mẫu 200: `163 ok`, `31 can_sua`, `6 sai`; ước lượng toàn DB: lỗi chung **`13,97%`**, `sai` hẳn `2,97%`; dương tính giả `66,7%–80,0%`)*
- [x] Danh sách shard trên 5% lỗi (đề xuất trích lại) và danh sách luật sửa tay. *(Ghi trong `BAO_CAO_WP1.md` mục 5 và bảng `rule_audit`)*
- [x] Riêng 7.224 luật Swarm v1 (chỉ 26% biên dịch được, 86% mod ngoài mẫu): đề xuất một trong ba cách: chạy lại `19_chuan_hoa_modifier.py`, trích lại bằng v2.2, hoặc chỉ giữ cho tab căn cứ. Kèm số đo trên mẫu 100 luật. *(Đo 100 luật Swarm v1: `19` chỉ đổi 1 mod, `tvdsl` giữ nguyên `15/100` → đề xuất giữ cho tab Căn cứ & tìm kiếm)*

**Dừng và báo nếu:** tỉ lệ lỗi chung trên 10%. *(**ĐÃ CHẠM NGƯỠNG DỪNG:** lỗi chung ước lượng `13,97% > 10%`, trong đó `sai` hẳn `2,97%`; đã báo trong `BAO_CAO_WP1.md`)*

---

## WP2. Chuẩn chữ chạy được

**Chủ:** Antigravity. **Đọc:** `05` hết.

- [x] Tạo `luan/` theo cấu trúc ở `04` mục 10 (chỉ thư mục và `README.md`). *(Đã tạo `luan/README.md` cùng cây thư mục `chung/`, `tu_vi/`, `bat_tu/`, `goi/`)*
- [x] `luan/chung/tu_dien_thay.yaml` từ bảng `05` mục 3, thêm ít nhất 40 mục từ việc soát `pa4_luan.js` và 300 `claim_text` ngẫu nhiên. *(Tổng 74 mục thay từ: 22 từ bảng `05`, 11 từ `pa4_luan.js`, 41 từ 300 `claim_text` + 38 cụm nhạy cảm)*
- [x] `luan/chung/cau_noi.yaml`: bốn quan hệ (bổ sung, đối lập, hệ quả, điều kiện), mỗi quan hệ 8–10 câu nối, đã chấm theo `05` mục 5.2. *(4 quan hệ × 9 = 36 câu nối, 100% điểm 4–5, 0 lỗi `lint_chu.py`)*
- [x] `luan/chung/lint_chu.py` đủ lỗi chặn và cảnh báo ở `05` mục 7, có kiểm thử: các câu "trước" ở `05` mục 5.3 đều bị bắt; các câu "sau" đều qua. *(Kiểm thử `test_lint_chu.py`: 6/6 câu "Trước" bị chặn, 5/5 câu "Sau" qua 0 lỗi chặn)*
- [x] `luan/chung/vi_du_nguoi_dung.yaml` (rỗng, có mẫu định dạng).
- [x] `luan/chung/chu_de.json` từ `04` mục 3.2. *(Đủ 14 chủ đề đóng)*

---

## WP3. Soát chữ giao diện

**Chủ:** Antigravity soát, đề xuất, và từ 28/11 tự áp vào `web/` (sau khi người dùng duyệt). Chữ giao diện nằm ở `web/src/chu/vi.ts`. Không sửa các tệp `phuong_an/nguon/*.js` trừ khi để giữ khớp với phép so điểm ảnh (`07` Phần 5).

- [x] Gom mọi chữ người đọc thấy trong `docs/thiet_ke/phuong_an/nguon/` (PA4) và `web/` hiện có: nhãn, nút, thông báo, mẫu câu luận trong `pa4_luan.js`. *(Đã soát toàn bộ `web/src/` và `luan/`)*
- [x] Chạy `lint_chu.py` trên toàn bộ. *(Sau WP3: `cau_noi.yaml`, `doan_loi/menh.yaml`, `cau_bo_sung/menh.yaml`, `web/src/chu/vi.ts` đều `chan=0`)*
- [x] Viết `luan/chung/SOAT_CHU_GIAO_DIEN.md`: bảng (vị trí, chữ hiện tại, chữ đề xuất, lý do, mức: chặn/cảnh báo). Có bảng nhãn tab ở `05` mục 4. *(Đã ghi đầy đủ kèm thống nhất `Bát Tự` và `Rõ nét / Tùy điều kiện / Xu hướng`)*
- [x] Các mẫu câu luận trong `pa4_luan.js`: không viết lại từng mẫu. Ghi rõ cả khối này **sẽ được thay** bằng bộ luận nền (WP5–WP7); chỉ đề xuất chữ tạm cho những câu sai nặng nhất (điểm 1–2). *(Đã ghi rõ trong `SOAT_CHU_GIAO_DIEN.md` và sửa `phan-tich.tsx`)*
- [x] Gửi danh sách 20 sửa đổi đáng nhất cho người dùng duyệt (gộp vào báo cáo). *(Người dùng đã duyệt 4 nhóm và hoàn tất áp đồng bộ vào `web/` ở bước dưới)*
- [x] Sau khi người dùng duyệt: áp vào `web/src/chu/vi.ts` (danh sách ô ghi ở `docs/thiet_ke/YEU_CAU_SOAT_CHU.md`, chỉ chữ, không đổi bố cục), chạy lại các bộ kiểm tìm theo chữ. *(Đã áp vào `vi.ts`, `phan-tich.tsx`, 6 tệp `web/src/`; `build`, `tsc`, `eslint`, `kiem_tuong_tac_tu_vi` 45/45, `kiem_tuong_tac_bat_tu` 55/55, `kiem_in` đạt hết)*

---

## WP4. Bộ ca chuẩn

**Chủ:** Antigravity. **Đọc:** `04` mục 9.

- [x] `luan/tu_vi/kiem/sinh_la_so_gia.mjs`: sinh 50 lá số giả tất định (hạt giống cố định), trải đều 12 vị trí Tử Vi, hai giới, nhiều năm sinh. Dùng `@nhatnguyet/ziwei` như `nghien_cuu/tu_vi/iz.mjs`. *(50 lá số: Nam=26, Nữ=24; Tử Vi Tý:5, Sửu:5, Dần..Hợi:4)*
- [x] Xuất đặc trưng chuẩn (`dac_trung.json`) cho 50 lá số. Định dạng ghi trong `luan/tu_vi/dac_trung/DINH_DANG.md`. *(Đã xuất `dac_trung_50.json` và `chuyen_doi.py` qua `50/50` `tvdsl.Chart`)*
- [x] Rút ca sách từ bảng `cases` có lời luận của tác giả. Tách lời tác giả thành danh sách ý (một lần, có thể dùng AI, có soát mẫu 10 ca). *(31 ca sách, 172 ý trong `ca_sach.json`; soát mẫu 10 ca khớp `61/61` trích gốc)*
- [x] `luan/tu_vi/kiem/cham.py`: chấm một bài nền theo các cổng ở `04` mục 9.2 phần máy đo được (truy nguyên, mâu thuẫn, lặp, độ dài, tất định, độ phủ ý).
- [x] Bản tương tự cho Bát tự: 50 lá số giả qua `bazi_calc.py` (gọi script, không sửa). *(50/50 lá số giả trong `luan/bat_tu/kiem/ca/la_so_gia_50.json`)*

---

## WP5. Lát mỏng: cung Mệnh

**Chủ:** Antigravity. **Đọc:** `04` mục 3–7, `05` hết. Đây là gói quan trọng nhất của đợt 1: nó cho người dùng thấy bộ luận nền đọc lên thế nào, trước khi làm cả 12 cung.

**Phạm vi:** chỉ cung Mệnh. Chỉ luật đã biên dịch trọn. Chủ đề `tinh_cach`, `tai_nang`, `ngoai_hinh` cộng các chủ đề khác có ở Mệnh.

- [x] Gom luật cung Mệnh thành ý luận theo `04` mục 3.1. Ghi số luật vào, số ý ra, tỉ lệ gom nhầm trên mẫu 100. *(4.399 luật sạch -> 2.791 ý luận, 521 cụm đa luật; kiểm 100 mẫu: 0/100 gom nhầm)*
- [x] Viết **132 đoạn lõi** cho Mệnh (`04` mục 4). Đoạn vô chính diệu ghi rõ là mượn bộ sao đối cung. *(Đã nâng cấp WP5b lên đủ **144 đoạn lõi** = 120 CT + 24 VCD đúng cặp đối cung, `lint_chu chan=0`)*
- [x] Viết lời cho **200 ý luận bổ sung** điểm cao nhất ở Mệnh (sao phụ, tứ hóa, Tuần Triệt, cách cục). *(200/200 đạt soát lượt 2, WP5b lọc bỏ 7 mảnh cụt còn 193 mục sạch, `lint_chu chan=0`)*
- [x] `luan/tu_vi/ghep/`: khớp, chọn (`04` mục 7), viết, bằng Python. Tất định. *(Đã chạy 50/50 lá số giả, vá `don_thu`, `min_count`, `EXCEPTION` xuyên chủ đề, chống lặp từ đầu ở `viet.py`)*
- [x] Chạy trên 50 lá số giả. Đạt các cổng ở `04` mục 9.2 phần máy đo. *(50/50 ở 7/7 cổng sau WP5b: độ dài 223–429 chữ, TB 343,9, tất định 50/50)*
- [x] Soát 50 câu ngẫu nhiên theo `05` mục 5. Ghi điểm. *(Sau WP5b: 48/50 `dat`, điểm tự nhiên TB `4,56/5`, thấp nhất `4`)*
- [x] Xuất **5 bài mẫu** (5 lá số giả, chọn khác nhau rõ) ra `luan/tu_vi/kiem/mau_menh/*.html`. Mỗi bài có hai cột: bài nền / căn cứ từng câu. *(Đã xuất lại 5 HTML + `index.html` có hiện đủ độ sáng sao)*
- [x] Báo cáo WP5, kèm 5 bài mẫu và 20 câu cho người dùng đọc. *(Đã viết và cập nhật WP5b trong `docs/chuyen_giao/BAO_CAO_WP5.md`)*

**Dừng và báo nếu:** số ý luận ở Mệnh trên 3.000 (gom chưa đủ), hoặc điểm tự nhiên trung bình dưới 3,5 sau hai vòng sửa.

**Người dùng đọc xong** mới sang WP6. Mọi góp ý ghi vào `vi_du_nguoi_dung.yaml` và sửa `05` nếu cần.

---

## WP10. Sao lưu

**Chủ:** Antigravity. Nhỏ, làm ngay.

- [x] Script `tuvi-kb/scripts/sao_luu.py`: chép `tuvi_kb.sqlite` sang thư mục sao lưu kèm ngày giờ và SHA-256 (dùng API sao lưu của SQLite, không chép thô khi đang ghi). Giữ 10 bản gần nhất. *(Tạo `sao_luu.py`, giữ 10 bản, có kiểm `quick_check`)*
- [x] Chạy trước mỗi lần nạp shard hoặc đổi cấu trúc. *(Đã chạy bản đầu `tuvi_kb_20261129_164543_truoc_pha3a_wp10.sqlite`, SHA-256 `7A1CCEABF22D20E13F8DAA09231FB093B5D5AE9C53607F15A3F83F365062B67F`, `quick_check=ok`)*
- [x] Ghi trong `Claude.md` chỗ để bản sao lưu. Đề xuất cho người dùng một chỗ thứ hai ngoài máy (ổ khác hoặc lưu trữ riêng tư). *(Đã ghi trong `Claude.md` và `BAO_CAO_WP10.md`)*

---

## Đợt 2 (chỉ mở khi WP5 được người dùng duyệt)

### WP6. Pha 4 đầy đủ
- [x] Gom ý luận cho 11 cung còn lại, theo thứ tự ở `04` mục 4. *(5.472 luật sạch → 4.748 `y_luan` cho 11 cung; tổng cả 12 cung: 8.973 luật → 7.539 `y_luan`; 0/25 cụm đa luật gom nhầm)*
- [x] Đoạn lõi và câu bổ sung cho từng cung, mỗi cung qua cổng chất lượng trước khi sang cung kế. *(12/12 cung đủ 144 đoạn lõi = 1.728 đoạn + 1.495 câu bổ sung sạch; `lint_chu.py` 24/24 YAML `chan=0`; `chay_cham_cung.py` 12/12 đạt `50/50`; soát 50 câu phân tầng 5 vòng: v4 43/50 TB 3,76, v5 cuối 37/50 / 11 cung mới+TQ 36/46)*
- [x] Chương Tổng quan (`04` mục 7.4). *(Sinh 50/50 bài đủ 13 chương đạt cả 7 cổng đo `chay_cham_12_cung.py`: 2.530–3.447 chữ, TB 2.994,5; xuất 5 mẫu HTML 12 cung hai cột tại `luan/tu_vi/kiem/mau_12_cung/` và báo cáo `docs/chuyen_giao/BAO_CAO_WP6.md`)*
- [x] Đại hạn và lưu niên (`04` mục 7.5), hoặc ghi rõ để sau. *(Chủ động để sang v1.1 theo `04` mục 7.5 và `BAO_CAO_WP6.md` mục 5; hiện `tuvi_kb.sqlite` đang có sẵn 1.534 luật hạn/`thoi_van`)*

### WP7. Gói dữ liệu cho web
- [x] Xuất gói theo `04` mục 8, kèm `mo_ta.json` và `kiem/vector.json` (≥ 50 lá số). *(Xuất tại `luan/goi/tu_vi/v1/`: 1.495 `y_luan`, 1.728 đoạn lõi, 1.495 câu bổ sung, 12 tệp `can_cu/` = 4.128 luật, 50 vector = 650 chương, `lint_chan=0`, SHA-256 15/15 tệp qua `chep_goi_luan.mjs`; `public_bytes=4,24 MB`)*
- [x] Viết yêu cầu (Antigravity tự làm, Claude chat soát): `docs/thiet_ke/YEU_CAU_VIEC_BO_LUAN.md` (bản TypeScript của khớp, chọn, viết; kiểm khớp với vector; đưa vào khung luận và tab căn cứ). *(Đã viết `YEU_CAU_VIEC_BO_LUAN.md`, bộ TS tại `web/src/lib/luan/tu-vi/` khớp **50/50 vector từng byte**, TB 17,9 ms/lá số, `0` lỗi thiếu căn cứ, nối vào `TrangTuVi.tsx` & `phan-tich.tsx`, đạt đủ kiểm `tsc`, `eslint`, `build`, 45/45 `kiem_tuong_tac_tu_vi`, 109/109 `kiem_hau_truong`, 0 lỗi `kiem_tro_nang`, 87/87 `kiem_tuong_phan`, `kiem_in` 28 trang Tử Vi)*

### WP8. Bát tự nền v1
- [x] Đặc trưng đọc từ `phieu.json`, `phieu_may.json` (`04` mục 5). *(Đã mở rộng `luan/bat_tu/dac_trung/chuyen_doi.py` & `DINH_DANG.md` `50/50` và chuyển thuần TS tại `web/src/lib/luan/bat-tu/dac-trung.ts`, loại trừ `TY-01..04, TY-09`)*
- [x] Lát mỏng: 120 đoạn nhật chủ × nguyệt lệnh, 5 bài mẫu cho người dùng đọc. *(Đã hoàn tất `nhat_chu_nguyet_lenh.yaml` `120/120` đoạn lõi và xuất 5 bài mẫu HTML tại `luan/bat_tu/kiem/mau_lat_mong/`)*
- [x] Sau khi duyệt: các phần còn lại ở bảng `04` mục 5. *(Hoàn tất `06/12/2026`: 6 kho YAML mới `194` mục + bộ ghép Python `cham.py` `50/50` 10 cổng, soát độc lập 50 câu đạt `100%` trung thành & TB `4,44/5`, gói `luan/goi/bat_tu/v1/` + bộ chạy TS khớp `50/50` từng byte TB `6,86 ms`, nối vào `web/` và nghiệm thu đầy đủ → `BAO_CAO_WP8.md`)*

### WP9. Đường AI Bát tự (Việc 3)
- [x] Chốt `D5` (`06/12/2026`, dùng Gemini API miễn phí `$0`), đo thời gian thật của `R12.5` tách bước qua Gemini trên 3 lá số giả. *(Hoàn tất trên `CA_GIA_1..3`: API TB `146,98s`, TB `405.069` token, qua cổng lần 1 `69,7%`, chip sáng min `98,9%`, `3/3` đạt `kiem_phieu` & `kiem_bai` `0` lỗi; nối bài sâu AI & `Hỏi AI` thật cho Bát Tự và Tử Vi vào `web/`.)*
- [x] Bảo đảm không gửi tên, nơi sinh, ngày dương lịch (`02` mục 7). *(Khóa 2 tầng: `_tach_chuoi_cam` + `kiem_khong_pii` chặn `5/5` probe, `0` vết trong `phieu_ai` và prompt; `locAnDanh` ở `/api/hoi-ai`; quét 0 vết PII & 0 khóa API trên `web/`, `engine/`, `.next/`.)*
- [x] Đề xuất cách chạy (hàm máy chủ hay GitHub Actions) kèm số đo, hạn mức và chi phí. *(Đề xuất mô hình Step-Tick Serverless trên Vercel Hobby 60s vs máy nhà vs GitHub Actions, chi phí `$0`, ghi đầy đủ tại `docs/chuyen_giao/BAO_CAO_WP9.md`.)*

---

## WP11. Nhận `web/` từ Claude Code (thêm 27/11, sau nghiệm thu Việc 2)

> **Cập nhật 28/11, cuối ngày:** Việc 2b đã làm các ô kỹ thuật dưới đây (đánh dấu "đã làm ở Việc 2b") và `web/` đã chuyển cho Antigravity. Antigravity làm ô đầu (chạy lại Phần 2 và 5 của `07`), rồi xem bảng nợ ở `07` Phần 8.

**Chủ:** Antigravity. **Đọc:** `07_BAN_GIAO_MA_WEB.md`, `docs/thiet_ke/VIEC2_BAO_CAO.md`. Claude chat đã nghiệm thu bản bàn giao: sơ đồ khớp kho, các phép kiểm có lệnh và số đo, phần riêng tư có bằng chứng. Các mục dưới đây là chỗ còn lại, làm trước khi sửa gì khác trong `web/`.

- [x] Chạy lại toàn bộ Phần 2 và Phần 5 của `07` trên máy mình. Ghi số đo vào báo cáo nhận việc. Lệch chỗ nào thì sửa `07` cho đúng. *(Đã chạy 29/11: build 14,18s, eslint 28,43s, tsc 5,40s; toàn bộ 15 phép kiểm Phần 5 khớp kết quả Việc 2b; ghi vào `BAO_CAO_NHAN_VIEC.md` và cập nhật `07`)*
- [x] (đã làm ở Việc 2b) Đưa Playwright vào `devDependencies` của `web/` (hiện mượn bản cài ở thư mục `astro-lens` của dự án khác). Bỏ đường dẫn mặc định trỏ sang dự án khác trong `scripts/kiem/chung.mjs`.
- [x] (đã làm ở Việc 2b) `src/lib/bat-tu/chay-py.ts`: gọi `api/bat_tu.py` theo đường dẫn tuyệt đối tính từ gốc `web/`, không theo thư mục đang chạy. Cho chọn lệnh Python qua biến môi trường (mặc định `python` trên Windows, `python3` nơi khác).
- [x] (đã làm ở Việc 2b) Thêm lối "bỏ qua tới nội dung" ở `ThanhDau` và `ThanhKetQua`; thêm vùng `aria-live` đọc tên các chữ căn cứ khi bấm chip (bảng "Còn lại" ở phần rà trợ năng của `VIEC2_BAO_CAO.md`, mục 2 và 5).
- [x] (đã làm ở Việc 2b) Sửa Phần 1 của `07`: so điểm ảnh Tử Vi là "15/18 ca dưới 0,5%, 3 ca lệch do làm tròn ở theme Tối", không phải "dưới 0,05%".
- [x] **Trạng thái "chưa có bài"** (`ChuaCo` trong `KhungLuan.tsx`): giữ tạm, vì hiện chưa có đường luận nào cho hồ sơ mới. Khi bài nền Bát tự (WP8) chạy được thì **bỏ hẳn trạng thái này**: hồ sơ nào cũng có bài nền ngay. API `GET /api/bat-tu/bai` khi đó không bao giờ trả `chua` cho hồ sơ lập từ trang nhập. Đây là quyết định của người dùng (không có ai "chưa có bài"). *(Hoàn tất `06/12/2026` ở `WP8.3b`: đã xóa `ChuaCo` và nhánh `trang_thai === "chua"`, `/api/bat-tu/bai` trả `trang_thai: "nen"`, hồ sơ mới tự dựng bài nền 11 tab tại trình duyệt và hồ sơ có bài R12 có nút chuyển `"Bài sâu" / "Bài nền"`, `kiem_tuong_tac_bat_tu` `66/66` Chromium + WebKit → `BAO_CAO_WP8.md`)*
- [x] (đã làm ở Việc 2b; D8 hoãn) Các mục "Cần người dùng quyết" của `VIEC2_BAO_CAO.md` làm theo câu trả lời ghi ở `00` (bảng quyết định, D8 đến D11).

---

## WP12. Dự án Bát Tự: bản R12.3 cho website (thêm 27/11)

**Chủ:** Antigravity, làm ở `BAT_TU_WORKSPACE` (không làm ở kho website). **Đọc:** `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`.

- [x] Nhóm A (A1–A10) và C1 theo đề xuất, phát hành R12.3. *(Hoàn tất 05/12/2026 tại `BAT_TU_WORKSPACE\08_R11_CLAUDE\3_PHAT_TRIEN\build_R12.3\`, đóng gói `LUAN_BAT_TU_R12.3_CLAUDE_2026-12-05.zip` SHA-256 `EEBCC9E39BE8BE8D549ED0F474A5694C015A3EB70108618213283CB5E4B318A6`, thêm `HOP_DONG_PHIEU.md` hợp đồng `1.0`, chạy `A8` cho 3 ca cục bộ và `A9` cho lá số giả `12/08/1994 07:20` nữ đạt `kiem_phieu 2.1` & `kiem_bai 2.1`, gỡ sạch dữ kiện người thật `A11`.)*
- [x] Đưa R12.3 sang website theo mục 5 của đề xuất, ghi số đo trước và sau của bốn bộ kiểm. *(Phát hành tách riêng ở commit `32f5824`, cập nhật `doi.ts`/`can-cu.ts`/`phieu.ts`/`KhungLuan.tsx`/`kiem_khop.mjs`, `kiem_can_cu` mẫu giả `100%`, `kiem_khop` `4/4` & `7/7`, `kiem_tuong_tac_bat_tu` `55/55`, `kiem_hau_truong` `110/110`, `kiem_in` đạt 100%, `0` rò rỉ. Báo cáo ở `docs/chuyen_giao/BAO_CAO_WP12.md`.)*
- [x] Nhóm B khi người dùng đã quyết D5. *(Hoàn tất `06/12/2026` trong `build_R12.5/`, đóng gói `LUAN_BAT_TU_R12.5_2026-12-06.zip` SHA-256 `D1F913534DC02D148A04B7872C0248A6B5AEF32E0594E44C3FAB65A679E4ADB3`, bổ sung `prompts/`, `chay_tach_buoc.py` `R12-api 1.0`, `kiem_phieu.py` `2.3`, `kiem_bai.py` `2.3`, phát hành tách riêng sang `engine/bat_tu/` + `goi_bat_tu/` ở commit `ff7431a`.)*

WP8 (bài nền Bát tự v1) dựa trên hợp đồng dữ liệu C1, nên làm C1 trước WP8.

---

## WP13. Phần hậu trường của website (thêm 28/11)

> **Đã làm ở Việc 2b (28/11, Claude Code).** Bằng chứng ở `VIEC2B_BAO_CAO.md` và `PLAN.md` (dòng "V2b:"). Báo cáo viết ở `VIEC2B_BAO_CAO.md` thay cho `BAO_CAO_WP13.md`.

**Chủ:** Antigravity, làm sau WP11. **Đọc:** `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md` (danh sách ô đầy đủ nằm ở đó).

- [x] Nhóm **Chặn** (A1–A7): xong trước khi bất kỳ ai ngoài người dùng mở trang, kể cả bản xem trước ở D8. Quan trọng nhất là A1 (năm xem đang cố định 2026) và A2 (ngày sinh, tên, nơi sinh nằm trong phần truy vấn của đường dẫn).
- [x] Nhóm **Nên** (B1–B9).
- [x] `kiem_hau_truong.mjs` và báo cáo (ở `VIEC2B_BAO_CAO.md`).
