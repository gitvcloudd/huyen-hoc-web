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

- [ ] Hết Đợt A theo file 06 (API: 4866, 20, 17; swarm: 24, 12).
- [ ] Hết Đợt B theo file 06.
- [ ] Mỗi shard nạp đạt ngưỡng lint (`< 10%` mod ngoài mẫu) hoặc đã qua `19_chuan_hoa_modifier.py`.
- [ ] Báo cáo cuối Pha 3A trong `Claude.md`: số luật, số shard, độ phủ theo cung và theo chính tinh (bảng 14 × 12), token.

Thêm so với file 06: sau mỗi đợt, chạy `tvdsl.py` đo **tỉ lệ biên dịch trọn** của luật mới; ghi vào báo cáo. Đợt nào dưới 75% thì dừng và báo.

---

## WP1. Soát độ trung thành của luật

**Chủ:** Antigravity. **Đọc:** `05` mục 8.

- [ ] Thêm bảng `rule_audit` và cột `status` vào `tuvi_kb.sqlite` (có bản sao trước khi đổi cấu trúc).
- [ ] Viết `tuvi-kb/scripts/20_kiem_trung_thanh.py` với năm phép kiểm máy ở `05` mục 8, bước 1. Chạy trên toàn bộ luật.
- [ ] Bảng kết quả: số luật bị bắt theo từng phép kiểm × từng đợt trích.
- [ ] Soát người 200 luật phân tầng. Ghi tỉ lệ lỗi thật theo đợt trích, và tỉ lệ dương tính giả của từng phép kiểm máy.
- [ ] Danh sách shard trên 5% lỗi (đề xuất trích lại) và danh sách luật sửa tay.
- [ ] Riêng 7.224 luật Swarm v1 (chỉ 26% biên dịch được, 86% mod ngoài mẫu): đề xuất một trong ba cách: chạy lại `19_chuan_hoa_modifier.py`, trích lại bằng v2.2, hoặc chỉ giữ cho tab căn cứ. Kèm số đo trên mẫu 100 luật.

**Dừng và báo nếu:** tỉ lệ lỗi chung trên 10%.

---

## WP2. Chuẩn chữ chạy được

**Chủ:** Antigravity. **Đọc:** `05` hết.

- [ ] Tạo `luan/` theo cấu trúc ở `04` mục 10 (chỉ thư mục và `README.md`).
- [ ] `luan/chung/tu_dien_thay.yaml` từ bảng `05` mục 3, thêm ít nhất 40 mục từ việc soát `pa4_luan.js` và 300 `claim_text` ngẫu nhiên.
- [ ] `luan/chung/cau_noi.yaml`: bốn quan hệ (bổ sung, đối lập, hệ quả, điều kiện), mỗi quan hệ 8–10 câu nối, đã chấm theo `05` mục 5.2.
- [ ] `luan/chung/lint_chu.py` đủ lỗi chặn và cảnh báo ở `05` mục 7, có kiểm thử: các câu "trước" ở `05` mục 5.3 đều bị bắt; các câu "sau" đều qua.
- [ ] `luan/chung/vi_du_nguoi_dung.yaml` (rỗng, có mẫu định dạng).
- [ ] `luan/chung/chu_de.json` từ `04` mục 3.2.

---

## WP3. Soát chữ giao diện

**Chủ:** Antigravity soát, đề xuất, và từ 28/11 tự áp vào `web/` (sau khi người dùng duyệt). Chữ giao diện nằm ở `web/src/chu/vi.ts`. Không sửa các tệp `phuong_an/nguon/*.js` trừ khi để giữ khớp với phép so điểm ảnh (`07` Phần 5).

- [ ] Gom mọi chữ người đọc thấy trong `docs/thiet_ke/phuong_an/nguon/` (PA4) và `web/` hiện có: nhãn, nút, thông báo, mẫu câu luận trong `pa4_luan.js`.
- [ ] Chạy `lint_chu.py` trên toàn bộ.
- [ ] Viết `luan/chung/SOAT_CHU_GIAO_DIEN.md`: bảng (vị trí, chữ hiện tại, chữ đề xuất, lý do, mức: chặn/cảnh báo). Có bảng nhãn tab ở `05` mục 4.
- [ ] Các mẫu câu luận trong `pa4_luan.js`: không viết lại từng mẫu. Ghi rõ cả khối này **sẽ được thay** bằng bộ luận nền (WP5–WP7); chỉ đề xuất chữ tạm cho những câu sai nặng nhất (điểm 1–2).
- [ ] Gửi danh sách 20 sửa đổi đáng nhất cho người dùng duyệt (gộp vào báo cáo).
- [ ] Sau khi người dùng duyệt: áp vào `web/src/chu/vi.ts` (danh sách ô ghi ở `docs/thiet_ke/YEU_CAU_SOAT_CHU.md`, chỉ chữ, không đổi bố cục), chạy lại các bộ kiểm tìm theo chữ.

---

## WP4. Bộ ca chuẩn

**Chủ:** Antigravity. **Đọc:** `04` mục 9.

- [ ] `luan/tu_vi/kiem/sinh_la_so_gia.mjs`: sinh 50 lá số giả tất định (hạt giống cố định), trải đều 12 vị trí Tử Vi, hai giới, nhiều năm sinh. Dùng `@nhatnguyet/ziwei` như `nghien_cuu/tu_vi/iz.mjs`.
- [ ] Xuất đặc trưng chuẩn (`dac_trung.json`) cho 50 lá số. Định dạng ghi trong `luan/tu_vi/dac_trung/DINH_DANG.md`.
- [ ] Rút ca sách từ bảng `cases` có lời luận của tác giả. Tách lời tác giả thành danh sách ý (một lần, có thể dùng AI, có soát mẫu 10 ca).
- [ ] `luan/tu_vi/kiem/cham.py`: chấm một bài nền theo các cổng ở `04` mục 9.2 phần máy đo được (truy nguyên, mâu thuẫn, lặp, độ dài, tất định, độ phủ ý).
- [ ] Bản tương tự cho Bát tự: 50 lá số giả qua `bazi_calc.py` (gọi script, không sửa).

---

## WP5. Lát mỏng: cung Mệnh

**Chủ:** Antigravity. **Đọc:** `04` mục 3–7, `05` hết. Đây là gói quan trọng nhất của đợt 1: nó cho người dùng thấy bộ luận nền đọc lên thế nào, trước khi làm cả 12 cung.

**Phạm vi:** chỉ cung Mệnh. Chỉ luật đã biên dịch trọn. Chủ đề `tinh_cach`, `tai_nang`, `ngoai_hinh` cộng các chủ đề khác có ở Mệnh.

- [ ] Gom luật cung Mệnh thành ý luận theo `04` mục 3.1. Ghi số luật vào, số ý ra, tỉ lệ gom nhầm trên mẫu 100.
- [ ] Viết **132 đoạn lõi** cho Mệnh (`04` mục 4). Đoạn vô chính diệu ghi rõ là mượn bộ sao đối cung.
- [ ] Viết lời cho **200 ý luận bổ sung** điểm cao nhất ở Mệnh (sao phụ, tứ hóa, Tuần Triệt, cách cục).
- [ ] `luan/tu_vi/ghep/`: khớp, chọn (`04` mục 7), viết, bằng Python. Tất định.
- [ ] Chạy trên 50 lá số giả. Đạt các cổng ở `04` mục 9.2 phần máy đo.
- [ ] Soát 50 câu ngẫu nhiên theo `05` mục 5. Ghi điểm.
- [ ] Xuất **5 bài mẫu** (5 lá số giả, chọn khác nhau rõ) ra `luan/tu_vi/kiem/mau_menh/*.html`. Mỗi bài có hai cột: bài nền / căn cứ từng câu.
- [ ] Báo cáo WP5, kèm 5 bài mẫu và 20 câu cho người dùng đọc.

**Dừng và báo nếu:** số ý luận ở Mệnh trên 3.000 (gom chưa đủ), hoặc điểm tự nhiên trung bình dưới 3,5 sau hai vòng sửa.

**Người dùng đọc xong** mới sang WP6. Mọi góp ý ghi vào `vi_du_nguoi_dung.yaml` và sửa `05` nếu cần.

---

## WP10. Sao lưu

**Chủ:** Antigravity. Nhỏ, làm ngay.

- [ ] Script `tuvi-kb/scripts/sao_luu.py`: chép `tuvi_kb.sqlite` sang thư mục sao lưu kèm ngày giờ và SHA-256 (dùng API sao lưu của SQLite, không chép thô khi đang ghi). Giữ 10 bản gần nhất.
- [ ] Chạy trước mỗi lần nạp shard hoặc đổi cấu trúc.
- [ ] Ghi trong `Claude.md` chỗ để bản sao lưu. Đề xuất cho người dùng một chỗ thứ hai ngoài máy (ổ khác hoặc lưu trữ riêng tư).

---

## Đợt 2 (chỉ mở khi WP5 được người dùng duyệt)

### WP6. Pha 4 đầy đủ
- [ ] Gom ý luận cho 11 cung còn lại, theo thứ tự ở `04` mục 4.
- [ ] Đoạn lõi và câu bổ sung cho từng cung, mỗi cung qua cổng chất lượng trước khi sang cung kế.
- [ ] Chương Tổng quan (`04` mục 7.4).
- [ ] Đại hạn và lưu niên (`04` mục 7.5), hoặc ghi rõ để sau.

### WP7. Gói dữ liệu cho web
- [ ] Xuất gói theo `04` mục 8, kèm `mo_ta.json` và `kiem/vector.json` (≥ 50 lá số).
- [ ] Viết yêu cầu (Antigravity tự làm, Claude chat soát): `docs/thiet_ke/YEU_CAU_VIEC_BO_LUAN.md` (bản TypeScript của khớp, chọn, viết; kiểm khớp với vector; đưa vào khung luận và tab căn cứ).

### WP8. Bát tự nền v1
- [ ] Đặc trưng đọc từ `phieu.json`, `phieu_may.json` (`04` mục 5).
- [ ] Lát mỏng: 120 đoạn nhật chủ × nguyệt lệnh, 5 bài mẫu cho người dùng đọc.
- [ ] Sau khi duyệt: các phần còn lại ở bảng `04` mục 5.

### WP9. Đường AI Bát tự (Việc 3)
- [ ] Chờ D5. Đo thời gian thật của R12.2 tách bước qua Gemini trên 3 lá số giả.
- [ ] Bảo đảm không gửi tên, nơi sinh, ngày dương lịch (`02` mục 7).
- [ ] Đề xuất cách chạy (hàm máy chủ hay GitHub Actions) kèm số đo, hạn mức và chi phí.

---

## WP11. Nhận `web/` từ Claude Code (thêm 27/11, sau nghiệm thu Việc 2)

> **Cập nhật 28/11, cuối ngày:** Việc 2b đã làm các ô kỹ thuật dưới đây (đánh dấu "đã làm ở Việc 2b") và `web/` đã chuyển cho Antigravity. Antigravity làm ô đầu (chạy lại Phần 2 và 5 của `07`), rồi xem bảng nợ ở `07` Phần 8.

**Chủ:** Antigravity. **Đọc:** `07_BAN_GIAO_MA_WEB.md`, `docs/thiet_ke/VIEC2_BAO_CAO.md`. Claude chat đã nghiệm thu bản bàn giao: sơ đồ khớp kho, các phép kiểm có lệnh và số đo, phần riêng tư có bằng chứng. Các mục dưới đây là chỗ còn lại, làm trước khi sửa gì khác trong `web/`.

- [ ] Chạy lại toàn bộ Phần 2 và Phần 5 của `07` trên máy mình. Ghi số đo vào báo cáo nhận việc. Lệch chỗ nào thì sửa `07` cho đúng.
- [x] (đã làm ở Việc 2b) Đưa Playwright vào `devDependencies` của `web/` (hiện mượn bản cài ở thư mục `astro-lens` của dự án khác). Bỏ đường dẫn mặc định trỏ sang dự án khác trong `scripts/kiem/chung.mjs`.
- [x] (đã làm ở Việc 2b) `src/lib/bat-tu/chay-py.ts`: gọi `api/bat_tu.py` theo đường dẫn tuyệt đối tính từ gốc `web/`, không theo thư mục đang chạy. Cho chọn lệnh Python qua biến môi trường (mặc định `python` trên Windows, `python3` nơi khác).
- [x] (đã làm ở Việc 2b) Thêm lối "bỏ qua tới nội dung" ở `ThanhDau` và `ThanhKetQua`; thêm vùng `aria-live` đọc tên các chữ căn cứ khi bấm chip (bảng "Còn lại" ở phần rà trợ năng của `VIEC2_BAO_CAO.md`, mục 2 và 5).
- [x] (đã làm ở Việc 2b) Sửa Phần 1 của `07`: so điểm ảnh Tử Vi là "15/18 ca dưới 0,5%, 3 ca lệch do làm tròn ở theme Tối", không phải "dưới 0,05%".
- [ ] **Trạng thái "chưa có bài"** (`ChuaCo` trong `KhungLuan.tsx`): giữ tạm, vì hiện chưa có đường luận nào cho hồ sơ mới. Khi bài nền Bát tự (WP8) chạy được thì **bỏ hẳn trạng thái này**: hồ sơ nào cũng có bài nền ngay. API `GET /api/bat-tu/bai` khi đó không bao giờ trả `chua` cho hồ sơ lập từ trang nhập. Đây là quyết định của người dùng (không có ai "chưa có bài").
- [x] (đã làm ở Việc 2b; D8 hoãn) Các mục "Cần người dùng quyết" của `VIEC2_BAO_CAO.md` làm theo câu trả lời ghi ở `00` (bảng quyết định, D8 đến D11).

---

## WP12. Dự án Bát Tự: bản R12.3 cho website (thêm 27/11)

**Chủ:** Antigravity, làm ở `BAT_TU_WORKSPACE` (không làm ở kho website). **Đọc:** `docs/de_xuat/DE_XUAT_CHO_DU_AN_BAT_TU_2026-11-27.md`.

- [ ] Nhóm A (A1–A10) và C1 theo đề xuất, phát hành R12.3.
- [ ] Đưa R12.3 sang website theo mục 5 của đề xuất, ghi số đo trước và sau của bốn bộ kiểm.
- [ ] Nhóm B khi người dùng đã quyết D5.

WP8 (bài nền Bát tự v1) dựa trên hợp đồng dữ liệu C1, nên làm C1 trước WP8.

---

## WP13. Phần hậu trường của website (thêm 28/11)

> **Đã làm ở Việc 2b (28/11, Claude Code).** Bằng chứng ở `VIEC2B_BAO_CAO.md` và `PLAN.md` (dòng "V2b:"). Báo cáo viết ở `VIEC2B_BAO_CAO.md` thay cho `BAO_CAO_WP13.md`.

**Chủ:** Antigravity, làm sau WP11. **Đọc:** `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md` (danh sách ô đầy đủ nằm ở đó).

- [x] Nhóm **Chặn** (A1–A7): xong trước khi bất kỳ ai ngoài người dùng mở trang, kể cả bản xem trước ở D8. Quan trọng nhất là A1 (năm xem đang cố định 2026) và A2 (ngày sinh, tên, nơi sinh nằm trong phần truy vấn của đường dẫn).
- [x] Nhóm **Nên** (B1–B9).
- [x] `kiem_hau_truong.mjs` và báo cáo (ở `VIEC2B_BAO_CAO.md`).
