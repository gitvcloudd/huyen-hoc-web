# Đề xuất từ website cho dự án "Bát Tự" (27/11/2026)

Claude chat soạn sau khi nghiệm thu Việc 2 của website. Người nhận: **Antigravity**, vì từ nay Antigravity giữ cả website (`D:\AI AGENTS\Antigravity\Huyen hoc cao cap`) lẫn dự án "Bát Tự" (`D:\AI AGENTS\Antigravity\Bat-tu\BAT_TU_WORKSPACE`).

Bản chính nằm ở `BAT_TU_WORKSPACE\03_HANDOFF\`. Bản chép nằm ở `docs/de_xuat/` của kho website.

## 0. Hai dự án, một người làm: giữ ranh giới

Antigravity làm cả hai bên, nhưng **hai kho vẫn tách nhau**:

- **Skill và cơ sở tri thức chỉ sửa ở `BAT_TU_WORKSPACE`.** Kho website không sửa `engine/` hay `goi_bat_tu/`, dù người làm là một.
- Muốn website dùng bản skill mới thì đi đúng quy trình phát hành ở mục 4: ra phiên bản, chép sang website, chạy kiểm trước và sau.
- Mục 3b của `docs/BAN_GIAO.md` (website) vẫn đúng: đó là giới hạn của skill R12, chỉ áp khi chạy skill. Phần luận riêng của website theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`.
- Ba ca mẫu trong `3_ca_mau_R12.0/` là người thật: chỉ chạy ở máy nhà, **không dùng để chỉnh luật**, không đưa vào ảnh hay bản dựng.

Hiện website dùng: skill R12.2, bộ tính `bazi_calc.py` và `phieu_may.py` bản R12-may 1.1 (`engine/bat_tu/NGUON.md` có SHA-256).

## 1. Website cần gì từ skill: ba nhóm việc

| Nhóm | Phục vụ | Khối lượng | Khi nào |
|---|---|---|---|
| **A. Đầu ra rõ hơn cho giao diện** (bản R12.3) | tab "Xem căn cứ", thước vận | nhỏ, vài ngày | làm trước |
| **B. Bản tách bước để chạy bằng Gemini API** | bài sâu bằng AI trên web (v1, F7) | vừa | sau A, chờ người dùng quyết D5 |
| **C. Hợp đồng dữ liệu cho bài nền, rồi R13** | bài nền không cần AI (v1, F5), sau đó bộ luận máy đầy đủ | C1 nhỏ; R13 lớn | C1 cùng lúc với A; R13 sau v1 |

Không nhóm nào đổi **nội dung luận** của R12.2. A và C1 chỉ thêm trường và làm rõ định dạng.

## 2. Nhóm A: đầu ra rõ hơn (R12.3)

Bảy mục đầu lấy từ mục "Cần dự án Bát Tự làm" của `docs/thiet_ke/VIEC2_BAO_CAO.md` (website), đã soát lại.

- [ ] **A1. Trường `ly:` cho từng kết luận K.** Một hai câu lý giải kiểu R10.3: vì sao lá số dẫn tới kết luận này. Viết bằng lời người đọc hiểu, không chỉ dán mã cơ chế. Hiện giao diện phải mượn lời kỹ thuật của cơ chế C hoặc trường "căn cứ".
- [ ] **A2. Nối đoạn bài với kết luận.** Sau mỗi đoạn của `bai_luan.md`, ghi các K mà đoạn đó viết từ, bằng thẻ ẩn: `<!-- K1.2 K1.4 -->`. Đoạn không viết từ K nào thì không ghi gì. Có mục này thì ô căn cứ đặt được cạnh từng đoạn, và rê chuột vào đoạn văn sẽ làm sáng chữ căn cứ.
- [ ] **A3. Khối "Bộ máy lá số" trong phiếu luận**: Nền, Nút thắt thiên can, Trục địa chi. Mỗi khối một hai câu, kèm danh sách chữ hoặc quan hệ liên quan, theo đúng cách ghi chip căn cứ.
- [ ] **A4. Trường câu định giọng riêng** (một câu, tóm người này). Hiện giao diện lấy câu đầu của "Tóm tắt tổng quan", không chắc đó là câu skill muốn.
- [ ] **A5. Căn cứ ghi kèm trụ hoặc chữ cụ thể.** 34% chip căn cứ chưa trỏ được tới chữ trên bàn, chủ yếu vì hai lý do:
  - lời chung, ví dụ "Kim vượng" thay vì "Canh ngày, Thân tháng";
  - căn cứ về vận, ví dụ "đại vận Mậu Thìn" thay vì "Mậu Thìn (đại vận 2024–2033)".

  Quy ước đề xuất: mỗi chip là `chữ + trụ` ("Nhâm tháng"), hoặc quan hệ đúng chuỗi trong `phieu.json`, hoặc `can chi + (đại vận|lưu niên) + năm`. Mục tiêu: ít nhất 85% chip tra được (website đo bằng `node scripts/bat-tu/kiem_can_cu.mjs`).
- [ ] **A6. `bazi_calc.py` có tham số số năm lưu niên** (ví dụ `--so-nam 10`). Hiện chỉ trả 5 năm, nên thước vận trên web chỉ có 5 thẻ. **Mặc định giữ nguyên 5**, để kết quả với tham số cũ vẫn trùng từng byte.
- [ ] **A7. Ghi cố định ba nhãn độ chắc trong định dạng phiếu.** Website đã quyết dùng đúng ba mức của R12 cho mọi môn (`03_QUY_TAC_THIET_KE_WEB.md` mục 5), nên skill **không phải đổi nhãn**. Chỉ cần ghi trong tài liệu định dạng phiếu đúng ba chuỗi được phép ("nói thẳng", "nói kèm điều kiện", "xu hướng"), để `kiem_phieu.py` chặn chuỗi lạ.
- [ ] **A8. Ca mẫu chạy lại bằng bộ tính hiện hành.** `phieu_may.json` của ba ca do R12-may 1.0 tạo, còn bộ tính hiện là 1.1. Tạo lại bằng 1.1, hoặc ghi phiên bản bộ tính vào đầu mỗi tệp.
- [ ] **A9. Một bài R12 thật cho lá số giả** 12/08/1994 07:20, nữ. Website đang dùng bài viết tay để dựng giao diện và chụp ảnh. Một bài chạy thật bằng skill (không phải người thật) cho phép kiểm giao diện với văn thật, và công khai được trong ảnh, trong bộ kiểm.
- [ ] **A10. Cổng kiểm theo kịp.** `kiem_phieu.py` kiểm A1, A3, A4, A5, A7; `kiem_bai.py` kiểm A2 (mọi mã K trong thẻ ẩn có thật trong phiếu, mỗi K "Riêng" xuất hiện ít nhất một lần).
- [ ] **A11. Ca tự kiểm và ví dụ không dùng ngày sinh người thật** (thêm 28/11, Việc 2b). Ca tự kiểm cuối `scripts/bazi_calc.py` và ví dụ trong `engine/01_TINH_VA_KHOA_DU_KIEN.md`, `engine/06_KHUNG_BAI_LUAN.md` (có cả nơi sinh), `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md`, `calendar/HUONG_DAN_TRA_2_BANG.md` đang là ngày giờ sinh, giới tính của ba ca người thật. Website chép nguyên bộ tính vào bản triển khai, nên thay bằng ca giả (giữ được tính chất cần kiểm: Dương Nam thuận, Âm Nữ, ca sát tiết). Mốc lịch "1998-05-30 Đinh Sửu" trong bảng tra thì đổi sang một ngày khác cùng chức năng.

**Đạt khi:**
- ba ca mẫu và lá số giả chạy R12.3 qua đủ cổng kiểm;
- với tham số cũ, `bazi_calc.py` cho kết quả trùng từng byte với bản cũ;
- bên website, `kiem_doi.mjs` đọc được các trường mới và `kiem_can_cu.mjs` đạt từ 85% trở lên.

## 3. Nhóm B: bản tách bước cho Gemini API

Website cần chạy R12 ngoài máy người dùng (bài sâu bằng AI). Hiện một ca mất khoảng 13–14 phút với Antigravity, chạy liền một mạch. Trên web cần chia nhỏ, để:
- mỗi lần gọi nằm trong giới hạn thời gian của hàm máy chủ;
- trang hiện được tiến độ theo chương. Hợp đồng API "đang luận" đã có ở `VIEC2_BAO_CAO.md`, mục Giai đoạn 5.

Dự án Bát Tự làm **phần prompt và cổng kiểm**. Website làm **phần chạy** (gọi API, lưu trạng thái, trả tiến độ).

- [ ] **B1. Tách skill thành các bước có đầu vào và đầu ra rõ ràng:**
  1. phiếu máy (đã là mã, không cần AI);
  2. phiếu luận (AI) qua `kiem_phieu`;
  3. từng chương bài (AI, 10 lần gọi, mỗi lần nhận phiếu luận cùng các chương trước nếu cần) qua `kiem_bai` từng chương;
  4. tổng kết.

  Mỗi bước là một tệp prompt riêng, kèm danh sách tệp tri thức bước đó cần, để không phải gửi cả gói mỗi lần.
- [ ] **B2. Cổng kiểm chạy riêng được từng bước.** Hỏng bước nào thì chạy lại bước đó, không chạy lại từ đầu.
- [ ] **B3. Đo trên lá số giả và hai ba lá số giả khác** (không dùng ca thật): thời gian mỗi bước, token vào ra, tỉ lệ qua cổng kiểm lần đầu. So chất lượng với bản chạy liền, dùng bảng kiểm của skill.
- [ ] **B4. Không gửi tên, nơi sinh, ngày dương lịch.** Phiếu gửi cho AI chỉ có can chi và các phép tính. Ghi rõ trong prompt và trong mã chạy.

**Chờ D5** (Gemini bản miễn phí hay trả phí): trong lúc chờ, chỉ chạy với lá số giả.

## 4. Nhóm C: bài nền không cần AI

### C1. Hợp đồng dữ liệu (làm cùng lúc với A)

Bài nền Bát tự v1 của website (`luan/bat_tu/`, gói WP8, thiết kế ở `04_KIEN_TRUC_BO_LUAN.md` mục 5) chỉ đọc `phieu.json` và `phieu_may.json`. Nó luận những gì máy đã tính chắc và không chốt dụng thần. Vì vậy website cần biết trường nào đứng yên.

- [ ] **C1.1** Viết `HOP_DONG_PHIEU.md` trong skill. Liệt kê các trường của `phieu.json` và `phieu_may.json` mà website dùng: tên, kiểu, ý nghĩa, ví dụ. Ít nhất gồm: tứ trụ, tàng can, thập thần, trường sinh, lực ngũ hành, vượng nhược, `quan_he_nguyen_cuc`, đại vận, lưu niên, lưu nguyệt, lục thân, Không vong, Dịch Mã, các thẻ tính cách máy bật (mã thẻ).
- [ ] **C1.2** **Mã thẻ trong `co_so_the.json` giữ ổn định.** Đổi tên hoặc bỏ một mã thì ghi trong CHANGELOG và tăng phiên bản hợp đồng. Bài nền của website gắn lời với mã thẻ.
- [ ] **C1.3** Thêm phiên bản hợp đồng vào trường `phien_ban` của đầu ra (website đã đọc trường này).

### C2. R13: bộ luận máy đầy đủ (sau website v1)

Đúng như mục 5c của `docs/BAN_GIAO.md` (website), có thêm ba điều để khớp với bộ luận nền của website:

- **Mỗi thẻ là một "ý luận"** theo định dạng ở `04_KIEN_TRUC_BO_LUAN.md` mục 3: mã, điều kiện máy kiểm được, chủ đề (danh sách chung ở `04` mục 3.2), cực, mức, độ chắc, nguồn. Bài nền Tử Vi và bài máy Bát tự dùng chung một bộ chọn và ghép.
- **Đoạn văn mẫu của thẻ** viết theo `05_CHUAN_TIENG_VIET_VA_AUDIT.md`, qua `lint_chu.py`, có người dùng đọc mẫu. Văn mẫu là lời cho người đọc, tách khỏi lời kỹ thuật của thẻ.
- **Luật chọn nền** trả về phương án và độ chắc, kiểm bằng ca trong sách (`du_lieu/`), giữ bảng độ chắc. Không chỉnh theo ca thật. Khi máy chưa chắc thì bài máy không nói Dụng, Hỉ, Kỵ, như bài nền v1.

Khi R13 xong, bài máy R13 thay bài nền v1 trên website. Khung chương, tab căn cứ và hợp đồng API giữ nguyên.

## 5. Quy trình phát hành bản skill mới sang website

Mỗi lần có bản mới (R12.3, R13…):

1. Ở `BAT_TU_WORKSPACE`: tăng phiên bản, ghi `02_CHANGELOG`, chạy đủ cổng kiểm và bộ kiểm của skill, đóng gói zip, ghi SHA-256.
2. Chép sang website: zip vào `goi_bat_tu/1_skill_*`, giải nén vào `engine/bat_tu/`, cập nhật `engine/bat_tu/NGUON.md` (phiên bản, SHA-256) và `goi_bat_tu/DANH_MUC.md`.
3. Ở website, chạy trước và sau, ghi số đo vào báo cáo:
   - `node scripts/bat-tu/kiem_khop.mjs`;
   - `node scripts/bat-tu/kiem_doi.mjs`;
   - `node scripts/bat-tu/kiem_can_cu.mjs`;
   - `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs`.
4. Kết quả của `kiem_khop` đổi thì phải giải thích được bằng CHANGELOG. Đổi mà không giải thích được thì dừng, không đưa vào `main`.
5. Một cam kết riêng cho việc nâng skill, tách khỏi mọi thay đổi mã web.

## 6. Thứ tự đề xuất

1. A1–A11 cùng C1 → phát hành **R12.3** theo mục 5.
2. B1–B4, khi người dùng đã quyết D5.
3. Song song ở website: WP8 (bài nền Bát tự v1) dựa trên C1.
4. Sau website v1: R13 (C2).

## 7. Báo cáo

Ghi vào `BAT_TU_WORKSPACE\03_HANDOFF\` theo lệ cũ của dự án (tệp `RESPONSE_*`), và một dòng tóm tắt trong `docs/chuyen_giao/BAO_CAO_*.md` của website. Theo `02_QUY_TAC_VAN_HANH.md` mục 5: kết quả, số đo trước và sau, tệp đã đổi, ví dụ, chưa xong, cần người dùng quyết.
