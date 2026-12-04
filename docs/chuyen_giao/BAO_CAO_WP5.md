# Báo cáo WP5 — Lát mỏng cung Mệnh (`nam_phai`)

> **Ngày hoàn thành:** 2026-11-29 (`+07:00`)
> **Phạm vi:** Cung Mệnh theo **Nam phái (Tam hợp)** — chốt theo quyết định D7 (`00_DOC_TRUOC.md`). Chưa đưa lên `web/`, chưa mở Đợt 2 (WP6–WP9).

---

## 1. Kết quả

**Đạt toàn bộ tiêu chí máy đo và tiêu chí soát chữ của WP5.** Đã hoàn thiện trọn quy trình 5 tầng (đặc trưng → khớp → chọn → viết → căn cứ từng câu) cho lát mỏng cung Mệnh: gom **4.399 luật sạch** thành **2.791 ý luận** (`0/100` gom nhầm), biên soạn đủ **132 đoạn lõi thế sao** (trên Gemini Pro web) và **200 câu bổ sung** (qua Gemini API miễn phí), qua soát lượt 2 độc lập đạt **332/332 đạt**, điểm tự nhiên trung bình **`4,71/5`**, chạy bộ ghép trên **50 lá số giả** đạt **`50/50`** ở cả 7 cổng đo tự động của `cham.py`, và xuất **5 bài mẫu HTML hai cột** để người dùng đọc duyệt.

---

## 2. Số đo

### 2.1. Tổng hợp dữ liệu & thư viện lời cung Mệnh

| Hạng mục | Trước WP5 | Sau WP5 | Nguồn / Ngưỡng |
|---|---:|---:|---|
| Luật cung Mệnh dùng vào gom (`palace IN ('Mệnh', 'Mệnh, Thân')`, loại Pilot, Canary v2.0, `status='sai'`, `thoi_van`, hạn) | 4.399 luật | **2.791 `y_luan`** (`521` cụm đa luật) | `gom_y_luan_menh.py` (ngưỡng `<= 3.000`) |
| Kiểm mẫu gom cụm ngẫu nhiên 100 `y_luan` | v1: `51/100` gom nhầm | **0/100 (`0,0%`) gom nhầm**, 57 gom đúng, 43 cần tách nhãn đã vá prefix | `audit_100_y_luan.json` (ngưỡng `< 5%`) |
| Đoạn lõi cung Mệnh (`120` có chính tinh + `12` Vô Chính Diệu) | 0 | **132/132** (`dat=132`, `tu_nhien` TB **`4,773/5`**) | `doan_loi/menh.yaml` (`lint_chu chan=0, cb=0`) |
| Câu bổ sung điểm cao nhất (`200` × 2 phương án) | 0 | **200/200** (`dat=200`, `tu_nhien` TB **`4,670/5`**) | `cau_bo_sung/menh.yaml` (`lint_chu chan=0, cb=4`) |
| Tổng thư viện lời sau soát lượt 2 (`05` mục 9) | 0 | **332/332 đạt**, `0` loại, `tu_nhien` TB **`4,708/5`** | `_audit_lib_ckpt.json` (ngưỡng TB `>= 3,5`) |

### 2.2. Cổng chất lượng `cham.py` trên 50 lá số giả (`dac_trung_50.json`)

| Cổng đo (`04` mục 9.2) | Kết quả | Chi tiết |
|---|---|---|
| Truy nguyên (`y_luan_id`, `rule_ids`) | **50/50 (100%)** | Mọi đoạn/câu đều gắn đủ ID ý luận và `rule_id` gốc |
| Đã soát (`soat.trung_thanh == 'dat'`) | **50/50 (100%)** | 100% mục dùng để ghép đều đạt `dat` |
| Mâu thuẫn trái cực đứng rời | **50/50 (0 cặp lỗi)** | Tự động chặn câu chung hoặc gộp cặp hai mặt + CAVEAT |
| Lặp cụm 4 chữ (`<= 2` lần/chương) | **50/50** | Không cụm 4 chữ nào lặp `> 2` lần |
| Độ dài chương Mệnh (`90–450` chữ) | **50/50** | Tối thiểu `223` · Trung bình **`355,5`** · Tối đa `431` chữ |
| Bảng kiểm tiếng Việt (`lint_chu.py`) | **50/50 (`chan=0`)** | 0 lỗi chặn từ cấm, tên sao/cung, từ nhạy cảm, lặp `nên`/`vì` |
| Tính tất định (chạy 2 lần, SHA-256) | **50/50 (100%)** | Khớp từng byte giữa hai lần chạy trên cùng 50 lá số giả |
| Soát ngẫu nhiên 50 mục đầu ra (`05` mục 5) | **49/50 `dat`** | `tu_nhien` TB **`4,60/5`** (`min=3`, mục tiêu `>= 4,0`) |

### 2.3. Tiêu thụ token API miễn phí (`GEMINI_API_KEYS`, model `gemini-3-flash-preview`)

| Đợt chạy (`luan/tu_vi/loi/_goi_viet/_api_usage.jsonl`) | Số lượt gọi | Prompt token | Output token | Thought token | Tổng token |
|---|---:|---:|---:|---:|---:|
| Viết 50 câu bổ sung `sup_batch_3` | 7 | 17.583 | 7.115 | 0 | 24.698 |
| Soát lượt 2 vòng 1 (332 mục) | 28 | 216.567 | 30.917 | 0 | 247.484 |
| Soát lượt 2 vòng 2 (32 mục sửa) | 3 | 18.149 | 5.761 | 0 | 23.910 |
| Chấm 50 câu ngẫu nhiên đầu ra (`sample50`) | 5 | 20.879 | 4.585 | 0 | 25.464 |
| **Tổng cộng qua API key** | **43** | **273.178** | **48.378** | **0** | **321.556** |

*(132 đoạn lõi được soạn trên Gemini Pro web qua Skill `van-thien-cac-bien-tap` — 0 token API key, 0 subagent Antigravity.)*

---

## 3. Đã đổi gì (tệp và mã băm SHA-256)

### 3.1. Mã băm SHA-256 dữ liệu và cơ sở tri thức

| Tệp | Kích thước (bytes) | SHA-256 |
|---|---:|---|
| `D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite` (thêm `y_luan`, `y_luan_luat`) | 165.720.064 | `5368D1E9FBCDE85D830D75BBA485DB39800DF0E00364365E3ED6B001A6A52F37` |
| `luan/tu_vi/y_luan/menh.jsonl` | 1.483.983 | `1E96858EABC5F6977156111FD57E2BEC9B89051A70F882CA82CD114DB260FD7B` |
| `luan/tu_vi/loi/doan_loi/menh.yaml` | 189.963 | `01A6697286CBC1C45138B4A128E5BB22A5126A5D677ADF540F9F0EB7604D56C4` |
| `luan/tu_vi/loi/cau_bo_sung/menh.yaml` | 151.127 | `A6E3949171FD58D3007DF492EF97EACD0C35F19C0126D8485D56EAF8A80573F2` |
| `luan/tu_vi/y_luan/can_cu_menh.json` | 376.657 | `D2099C96D143A3EDF031828EBD793709F689AA8F51E6F2D9198F817C071AF486` |
| `luan/tu_vi/kiem/bai_menh_50.json` | 2.304.878 | `0C2DD087E3107DF04774AD6B96C7522075E79E2C4A1095A4E93837A7CF02D2CA` |

### 3.2. Các tệp mã và công cụ đã tạo/cập nhật
- Gom ý & dữ liệu: `luan/tu_vi/ghep/gom_y_luan_menh.py`, `luan/tu_vi/ghep/lay_132_the_sao.mjs`, `luan/tu_vi/loi/132_the_sao.json`, `luan/tu_vi/ghep/chuan_bi_viet_loi.py`.
- Đóng gói & chạy API / Gemini web: `luan/tu_vi/ghep/chay_api_viet_loi.py`, `luan/tu_vi/ghep/dong_goi_gemini_web.py`, `luan/tu_vi/ghep/tao_goi_skill_gemini_web.py`, `luan/tu_vi/ghep/kiem_goi_web.py`, `luan/tu_vi/ghep/soat_luot_2_api.py`, `luan/tu_vi/ghep/dong_goi_yaml_menh.py`.
- Bộ ghép tất định (gắn `phai: nam_phai`): `luan/tu_vi/ghep/khop.py`, `luan/tu_vi/ghep/chon.py`, `luan/tu_vi/ghep/viet.py` (thêm tránh lặp cụm 4 chữ và giữ trần 440 chữ), `luan/tu_vi/ghep/bo_luan.py`.
- Kiểm thử & mẫu HTML: `luan/tu_vi/kiem/chay_cham_menh.py`, `luan/tu_vi/kiem/ket_qua_cham_menh_50.json`, `luan/tu_vi/kiem/soat_50_cau_menh.json`, `luan/tu_vi/ghep/xuat_mau_html_menh.py`, 5 tệp HTML + `index.html` trong `luan/tu_vi/kiem/mau_menh/`.

---

## 4. Ví dụ, 5 bài mẫu HTML và 20 câu cho người dùng duyệt

### 4.1. Năm ví dụ đối chiếu sách gốc → câu bài nền

| Lá số / Mã ý luận | Sách gốc | Trích sách gốc (`exact_quote`) | Lời trên bài nền |
|---|---|---|---|
| `TV_GIA_01` · `TV.MENH.THAI_AM.PHUC_DUC.02` | *Tử Vi Áo Bí Biện Chứng Học* | `"Thái-âm nguyên thị thủy chi tinh Thân Mạnh phùng chi phúc tự sinh"` | *"Cuộc sống của bạn thường có sự nâng đỡ tự nhiên, gặp khó lại có lối mở bất ngờ. Sống nhẹ nhàng và biết nghĩ cho người khác giúp phúc khí của bạn ngày càng dày dặn."* |
| `TV_GIA_05` · `TV.MENH.CHI.TINH_CAM.04` *(Vô Chính Diệu)* | *Tử Vi Nghiệm Lý Toàn Thư* | `"Còn Mệnh ở Tỵ Dậu Sửu hay Thân Tí Thìn thì Mệnh không bao giờ để Phối áp đảo."` | *"Nét tính cách nổi bật của bạn chủ yếu mượn từ môi trường bên ngoài và những người tiếp xúc hằng ngày... Trong chuyện tình cảm, bạn vẫn giữ được sự chủ động và không dễ để người khác lấn át mình..."* |
| `TV_GIA_02` · `TV.MENH.LOC_TON_THIEN_MA.TAI_NANG.02` | *Tử Vi Đẩu Số Toàn Thư (Vũ Tài Lục)* | `"Thiên Lộc Thiên Mã kinh nhân giáp đệ. (An mệnh tại Dần Thân Tị Hợi có Lộc Tồn, Thiên Mã tọa thủ là số dễ đỗ đạt...)"` | *"Bạn có tư duy sắc bén và khả năng học vấn vượt trội. Con đường thi cử và học thuật của bạn thường gặp nhiều thuận lợi."* |
| `TV_GIA_10` · `TV.MENH.PHA_QUAN.TAI_NANG.03` | *Tử Vi Đẩu Số Tân Biên - Phần 2* | `"Phá Miếu địa, Vượng địa hay Đắc địa là người thông minh, cương quả, hiếu thắng, tự đắc, có thủ đoạn, có tài thao lược..."` | *"Bạn thông minh, bản lĩnh, có tài lãnh đạo, tổ chức và rất dám xông pha trong những hoàn cảnh nhiều biến động. Tính cách bạn mạnh mẽ, quyết đoán nhưng đôi lúc dễ trở nên bướng bỉnh, hiếu thắng..."* |
| `TV_GIA_06` · `TV.MENH.THIEN_CO.CONG_VIEC.16` | *Tử Vi Đẩu Số Tân Biên - Phần 2* | `"Cơ Đắc địa Tý Ngọ, gặp nhiều Văn tinh hội hợp, dĩ nhiên là quý hiển."` | *"Nhờ đầu óc lanh lợi và có nền tảng chữ nghĩa tốt, bạn rất dễ thăng tiến trong công việc. Con đường sự nghiệp của bạn sáng sủa, dễ đạt được vị trí cao và đáng nể. Dù thế, công việc của bạn lúc khởi sự thường không suôn sẻ ngay từ đầu..."* |

### 4.2. Năm bài mẫu HTML hai cột (lá số giả lập)
- Mục lục tổng hợp: `luan/tu_vi/kiem/mau_menh/index.html`
- Nhóm Tử Vi / Thiên Phủ: `luan/tu_vi/kiem/mau_menh/01_tu_vi_thien_phu_TV_GIA_10.html`
- Mệnh Vô Chính Diệu (mượn đối cung): `luan/tu_vi/kiem/mau_menh/02_vo_chinh_dieu_TV_GIA_05.html`
- Nhóm Sát – Phá – Tham: `luan/tu_vi/kiem/mau_menh/03_sat_pha_tham_TV_GIA_02.html`
- Nhóm Cơ – Nguyệt – Đồng – Lương: `luan/tu_vi/kiem/mau_menh/04_co_nguyet_dong_luong_TV_GIA_01.html`
- Có Tuần/Triệt & nhiều câu bổ sung: `luan/tu_vi/kiem/mau_menh/05_tuan_triet_va_tu_hoa_TV_GIA_06.html`

### 4.3. 20 câu chọn để người dùng đọc duyệt (10 điểm thấp nhất + 10 ngẫu nhiên)

| # | Nhóm | Mã lá số & Ý luận | Điểm | Nội dung đầu ra |
|---|---|---|---:|---|
| 1 | Thấp nhất | `TV_GIA_48` · `TV.MENH.LIEM_TRINH.TINH_CACH.57` | **3** (`sua`) | Bạn sống ngay thẳng, giữ gìn phẩm hạnh trong sạch và luôn coi trọng tự trọng cá nhân. Nét đoan trang, đứng đắn đó khiến mọi người xung quanh rất tin tưởng và quý mến bạn. **Dù thế, dù có** năng lực và lòng tự trọng, bạn dễ trải qua quãng đời nhiều nhọc nhằn vì thiếu dịp thuận. Hãy chọn bước đi chắc chắn để chờ đúng lúc. Chỉ cần chú ý điểm này sớm, bạn sở hữu sự kết hợp giữa hiểu biết sâu rộng, khả năng dẫn dắt và may mắn trong công việc. Nhờ đó, những nét tính cách quyết liệt của bạn luôn được điều chỉnh để mang lại kết quả tốt. *(Lặp chữ "Dù thế, dù..." khi nối câu.)* |
| 2 | Thấp nhất | `TV_GIA_01` · `TV.MENH.THAI_AM.TINH_CACH.26` *(lõi)* | 4 | Bạn có tâm hồn thích văn chương, du ngoạn, không quá màng chuyện danh lợi và luôn giữ thế chủ động trong tình cảm. Tuy nền thể lực khá tốt, bạn lại dễ thiếu kiên nhẫn với việc nặng nhọc và có phần thích hưởng thụ, hơi đề cao bản thân. Tính khí đôi lúc bướng bỉnh khiến cuộc sống dễ vất vả, tinh thần hay thấy chưa thật sự trọn vẹn. Dù không đến mức rơi vào cảnh túng thiếu, bạn vẫn nên quan tâm nhiều hơn đến sức khỏe và người thân trong nhà. Rèn thêm sự bền bỉ trong công việc hằng ngày sẽ giúp mọi thứ nhẹ nhàng và ổn định hơn. |
| 3 | Thấp nhất | `TV_GIA_01` · `TV.MENH.THAI_AM.TINH_CACH.21` | 4 | Sự kìm tỏa từ môi trường giúp bạn rèn luyện tính cách trở nên điềm đạm. Nhờ đó, vẻ đẹp tâm hồn và trí tuệ của bạn càng thêm rõ nét. Nói đi cũng phải nói lại, khi điểm tựa tinh thần chưa thật vững mà còn gặp thêm nhiều cản trở, mọi việc của bạn càng dễ chệch hướng. Tránh nóng vội và bớt tiếp xúc với chuyện phức tạp sẽ giúp bạn nhẹ đầu hơn. |
| 4 | Thấp nhất | `TV_GIA_01` · `TV.MENH.THAI_AM.SUC_KHOE.03` | 4 | Đi xa khỏi gia đình chính là bước ngoặt giúp bạn có sức khỏe tốt và tài chính vững vàng. Sự thay đổi môi trường sống ấy mang lại cho bạn sự sung túc và bình an lâu dài. Ngược lại, dù bề ngoài trông khá ổn, sức đề kháng của bạn lại không thật sự bền bỉ khi làm quá sức. Hãy chú ý lắng nghe cơ thể và chăm sóc bản thân sớm trước khi kiệt sức. |
| 5 | Thấp nhất | `TV_GIA_05` · `TV.MENH.CHI.TINH_CAM.04` *(lõi VCD)* | 4 | Nét tính cách nổi bật của bạn chủ yếu mượn từ môi trường bên ngoài và những người tiếp xúc hằng ngày. Nhờ đón nhận ảnh hưởng tích cực từ xung quanh, bạn thông minh, nhân hậu, yêu văn chương và sớm có cơ hội đạt vị trí tốt. Trong chuyện tình cảm, bạn vẫn giữ được sự chủ động và không dễ để người khác lấn át mình. Tuy nhiên, bạn lại hay hăng hái lúc mới bắt đầu nhưng dễ chán nản, bỏ dở khi công việc kéo dài. Giữ định hướng riêng rõ ràng và rèn sự bền bỉ sẽ giúp bạn biến cơ hội thành cuộc sống khá giả, vững vàng. |
| 6 | Thấp nhất | `TV_GIA_05` · `TV.MENH.CHIEU.TINH_CACH.04` | 4 | Bạn sống có trách nhiệm, thích vun vén và giữ gìn những giá trị bền vững. Trước khi làm bạn suy tính kỹ, còn đã bắt tay vào thì theo đến cùng. Mặt khác, tâm lý của bạn đôi khi thiếu sự nhất quán và khiến người khác cảm thấy khó hiểu. |
| 7 | Thấp nhất | `TV_GIA_12` · `TV.MENH.THAM_LANG.CONG_VIEC.26` | 4 | Dù trải qua nhiều thử thách, bạn vẫn gầy dựng được một sự nghiệp rất vững vàng. Càng gặp việc khó, bản lĩnh làm ăn của bạn lại càng thêm chắc chắn. Tuy vậy, công việc của bạn lúc khởi sự thường không suôn sẻ ngay từ đầu. Bạn phải nỗ lực gấp nhiều lần người khác mới có thể vận hành ổn định. |
| 8 | Thấp nhất | `TV_GIA_23` · `TV.MENH.CHI.TINH_CACH.11` | 4 | Bạn có tiềm năng sở hữu khối tài sản lớn và cuộc sống sung túc. Nếu không đi theo con đường quyền lực thì bạn vẫn rất giàu có. Khi có người tin cậy đi cùng, sự nhạy bén cùng uy tín cá nhân giúp bạn làm chủ bản thân rất tốt trong mọi tình huống. Ngay cả khi có cá tính mạnh, bạn vẫn biết cách biến điều đó thành lợi thế để đạt được thành công. |
| 9 | Thấp nhất | `TV_GIA_27` · `TV.MENH.VAN_XUONG.TIEN_BAC.03` | 4 | Bạn có lộc về cơm áo và đời sống vật chất đầy đủ, thoải mái. Nhờ có người tốt hỗ trợ, chuyện tiền bạc của bạn thường giữ được sự ổn định lâu dài. Nói đi cũng phải nói lại, kinh tế của cha mẹ bạn thường không mấy suôn sẻ, đôi lúc dễ bị thất thoát tiền của. Vì vậy, bạn cũng khó trông cậy nhiều vào nguồn tiền hỗ trợ từ gia đình. |
| 10 | Thấp nhất | `TV_GIA_34` · `TV.MENH.NHOM.TINH_CACH.03` | 4 | Xung quanh bạn có thể xuất hiện không ít trở ngại, nhưng sức ảnh hưởng xấu khó làm hại được bạn. Nhờ biết giữ ranh giới kịp lúc, bạn tránh được nhiều phen sóng gió. Chỉ có điều, bạn là người tự trọng nhưng cuộc sống hay gặp cảnh vất vả vì chưa đúng thời. Mọi việc thường phải tự tay gánh vác nên bạn cần giữ lòng kiên trì. |
| 11 | Ngẫu nhiên | `TV_GIA_33` · `TV.MENH.CHIEU.CONG_VIEC.01` | 5 | Trong công việc, bạn có nét chững chạc và luôn muốn làm điều đúng đắn, có ý nghĩa. Lối làm việc có mục tiêu rõ ràng giúp bạn tạo được uy tín riêng. |
| 12 | Ngẫu nhiên | `TV_GIA_44` · `TV.MENH.THIEN_VIET.TINH_CAM.02` | 4 | Chuyện tình cảm của bạn rất thuận, dễ nên duyên cùng người có năng lực và chỗ đứng vững vàng. Cuộc sống gia đình nhờ vậy luôn đủ đầy, êm đẹp và nhận được sự nể vì từ xung quanh. Có điều, bạn dễ bị cảm xúc chi phối mạnh trong chuyện yêu đương, đôi lúc gây ra va chạm với người thân. Học cách chậm lại và chia sẻ thẳng thắn sẽ giúp tình cảm êm dịu hơn. |
| 13 | Ngẫu nhiên | `TV_GIA_48` · `TV.MENH.LIEM_TRINH.TINH_CAM.03` *(lõi)* | 4 | Bạn có đầu óc thực tế, đôi tay khéo léo, hợp với nghề kỹ thuật hoặc các công việc thiên về bảo vệ, kiểm soát kỷ luật. Bạn thường phải sớm tự lập, rời xa gia đình tìm hướng đi riêng và dễ trải qua nhiều lần đổi nghề trước khi ổn định. Tính khí nóng nảy, bướng bỉnh cùng xu hướng ham vui đôi lúc khiến bạn khó giữ các mối quan hệ bền lâu. Vì hay thay đổi mục tiêu và làm nhiều việc cùng lúc mà chưa thật sâu, chuyện tiền bạc thời gian đầu thường khá chật vật. Học cách kìm nóng giận, sống chân thành và rèn vững một tay nghề sẽ giúp cuộc sống dần khởi sắc. |
| 14 | Ngẫu nhiên | `TV_GIA_07` · `TV.MENH.CHI.SUC_KHOE.01` *(lõi VCD)* | 5 | Nét nổi bật của bạn thường mượn từ môi trường bên ngoài và những người tiếp xúc hằng ngày, trên nền thể lực dồi dào. Bạn có cơ hội tạo dựng cuộc sống khá giả nhưng cũng dễ vướng hiểu lầm, lời qua tiếng lại nếu nói năng thiếu khéo léo. Do chịu ảnh hưởng từ hoàn cảnh, bạn dễ hăng hái lúc đầu rồi chóng nản, đôi lúc lại hơi đề cao bản thân. Chọn tập thể tích cực, giao tiếp mềm mỏng và theo việc đến cùng sẽ giúp bạn ổn định, vững vàng hơn. |
| 15 | Ngẫu nhiên | `TV_GIA_13` · `TV.MENH.THIEN_PHU.NGOAI_HINH.01` *(lõi)* | 5 | Bạn mang cốt cách đôn hậu, ngay thẳng, sống trọng nghĩa khí và có phong thái chững chạc, rất đáng tin cậy. Bạn sở hữu khả năng lãnh đạo, tổ chức tốt cùng tư duy sâu sắc để giải quyết những việc khó một cách êm thấm. Nhờ tính tình hiền hòa và sức khỏe ổn định, bạn thường gặp được người thân, bạn bè hay cộng sự chân thành giúp đỡ. Bạn hợp với môi trường ổn định, quản lý hơn là chạy theo kiểu buôn bán mạo hiểm, xô bồ. Giữ sự khiêm tốn, tránh tự mãn sẽ giúp bạn duy trì cuộc sống sung túc và bình an lâu dài. |
| 16 | Ngẫu nhiên | `TV_GIA_38` · `TV.MENH.VAN_XUONG.TIEN_BAC.03` | 5 | Cuộc sống vật chất của bạn khá sung túc, chuyện ăn mặc và chi tiêu hằng ngày ít khi phải lo nghĩ. Nhờ gặp nhiều điều thuận, bạn dễ duy trì mức sống dư dả. |
| 17 | Ngẫu nhiên | `TV_GIA_44` · `TV.MENH.THAM_LANG.NGOAI_HINH.05` *(lõi)* | 5 | Bạn nhanh nhẹn, tháo vát, có đầu óc tổ chức kinh doanh tốt, thể lực dồi dào và luôn chủ động trong tình cảm. Thời trẻ bạn thường hơi lãng đãng, ham vui, dễ hăng hái lúc đầu rồi chóng chán hoặc hay nói quá thực tế. Nhờ bản chất trung hậu và biết xoay xở, bạn thường đi vào guồng ổn định hơn khi bắt đầu đứng tuổi. Khi đó, sự kiên trì tăng lên giúp bạn có nhiều cơ hội đạt được cuộc sống khá giả và vững vàng. Bớt phô trương và rèn thói quen làm việc đến nơi đến chốn từ sớm sẽ giúp bạn rút ngắn thời gian thử thách. |
| 18 | Ngẫu nhiên | `TV_GIA_45` · `TV.MENH.HONG_LOAN.TIEN_BAC.01` | 4 | Ở chiều ngược lại, bạn có thể gặp nhiều khó khăn về tài chính trong cuộc sống. |
| 19 | Ngẫu nhiên | `TV_GIA_19` · `TV.MENH.CHIEU.CONG_VIEC.02` | 5 | Con đường sự nghiệp của bạn khá sáng sủa, dễ từng bước tiến lên những vị trí có quyền hành. Khi nắm trọng trách trong tay, bạn thường làm việc trôi chảy và được nhiều người nể trọng. |
| 20 | Ngẫu nhiên | `TV_GIA_48` · `TV.MENH.LIEM_TRINH.CONG_VIEC.12` | 5 | Bạn nên ưu tiên lựa chọn các ngành nghề liên quan đến kỹ thuật hoặc công nghệ. Những lĩnh vực đòi hỏi sự khéo léo sẽ giúp bạn ổn định hơn. |

---

## 5. Chưa xong và rủi ro

1. **Va chạm từ nối ở câu ghép (`TV_GIA_48|1`):** Khi `viet.py` gắn câu nối `"Dù thế,"` vào trước một câu bổ sung bắt đầu sẵn bằng `"Dù..."` (`"dù có năng lực..."`), tạo ra `"Dù thế, dù..."` (chiếm ca duy nhất bị đánh `sua` trong 50 câu ngẫu nhiên). Cần thêm luật nhỏ tránh ghép `Dù thế,` khi câu sau bắt đầu bằng `dù`, hoặc chỉnh nhẹ trong `viet.py` ở lượt tinh chỉnh sau khi người dùng duyệt.
2. **Đo độ phủ trên `ca_sach.json`:** `31` ca sách rút từ `cases` (gồm `26` ca có ý ở Mệnh) hiện không lưu đủ ngày/tháng/năm/giờ sinh chuẩn hóa để dựng lại trọn lá số `@nhatnguyet/ziwei`, nên cổng 7 (`tinh_do_phu_y`) chưa đo tự động được trên `ca_sach.json` khi chỉ có lát mỏng Mệnh.
3. **4 cảnh báo nhẹ trong `cau_bo_sung/menh.yaml`:** 2 câu dài 31–32 chữ, 1 cụm `"khá dày"`, 1 câu có 7/24 từ trong danh sách Hán-Việt mẫu (đều không thuộc lỗi chặn).
4. **Một vài điểm giọng văn còn hơi "sách" ở câu tự động ngắn (`TV_GIA_02` "khả năng học vấn vượt trội", `TV_GIA_23` "sở hữu khối tài sản lớn"):** nên nghe người dùng góp ý trực tiếp qua 20 câu trên để ghi vào `luan/chung/vi_du_nguoi_dung.yaml` trước khi nhân ra 11 cung ở WP6.
5. **Chưa đụng `web/`:** theo kế hoạch, việc đưa dữ liệu lên web thuộc WP7 sau khi hoàn tất 12 cung (WP6).

---

## 6. Cần người dùng quyết

1. **Đọc duyệt 5 bài mẫu HTML** (`luan/tu_vi/kiem/mau_menh/index.html`) và **20 câu ở mục 4.3**:
   - Đánh giá giọng văn, mức độ tự nhiên, cách ẩn tên sao/cung, và cách diễn giải trường hợp Vô Chính Diệu (`TV_GIA_05`).
   - Nếu có câu nào chưa ưng, gửi góp ý để mình ghi vào `luan/chung/vi_du_nguoi_dung.yaml` và chỉnh lại quy tắc trước khi mở **WP6 (11 cung còn lại)**.
2. **Xác nhận mở Đợt 2 (WP6) sau khi duyệt:** Đề xuất ngay sau khi bạn duyệt WP5 sẽ rút kinh nghiệm vào Skill `van-thien-cac-bien-tap`, rồi triển khai WP6 theo đúng thứ tự cung ưu tiên (`Quan Lộc → Tài Bạch → Phu Thê → Thiên Di → Phúc Đức → các cung còn lại`).

---

## 7. Bổ sung WP5b — Vá chuẩn lý thuyết Nam phái & chống suy diễn (29/11, 23:25+07:00)

Sau khi đối chiếu pháp y 5 lá số mẫu (`TV_GIA_10`, `05`, `02`, `01`, `06`) trực tiếp với sao thực tế và `exact_quote`, đã phát hiện và vá dứt điểm **4 nhóm sai sót**:

1. **Nâng `132 → 144` thế sao cung Mệnh ([144_the_sao.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/loi/144_the_sao.json)):**
   - Sửa lỗi gộp 24 thế Vô Chính Diệu thành 12 thế (`TV_GIA_05` Mệnh Sửu đối cung Đồng–Cự trước đây bị lấy nhầm văn của Nhật–Nguyệt). Tách đủ **24 thế VCD** theo đúng cặp đối cung (`TV.MENH.LOI.VO_CHINH_DIEU.<CHI>.MUON_<DOI_CUNG>`), ánh xạ 12 đoạn VCD cũ sang đúng ID và sinh/soát thêm **12 đoạn VCD mới** qua API miễn phí → [doan_loi/menh.yaml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/loi/doan_loi/menh.yaml) nay có đủ **144/144 đoạn lõi** (`chan=0`).
2. **Siết chuẩn Nam phái trong [tvdsl.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/nghien_cuu/tu_vi/tvdsl.py) & [chon.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/chon.py):**
   - Sửa `don_thu` cho phụ tinh (Lộc Tồn/Kình Dương đơn thủ chỉ đúng khi Mệnh không có chính tinh, riêng Lộc Tồn không đồng cung Thiên Mã hay Hóa Lộc) → hết lỗi khớp nhầm Lộc Tồn đơn thủ trên `TV_GIA_01`, `TV_GIA_02`.
   - Thêm nhóm `văn tinh` và hỗ trợ `min_count` cho toán tử `nhom` (áp `min_count: 2` cho các luật ghi `"nhiều sát/cát/văn tinh"`, `"tứ sát"`, `"lục sát"`).
   - Cho phép `EXCEPTION` chặn `BASE` **toàn cục xuyên `chu_de`** nếu cùng tập điều kiện con hoặc dùng chung `rule_id` gốc.
3. **Vá điều kiện rơi & lọc 7 mảnh cụt thiếu căn cứ (`va_dieu_kien_wp5b.py`):**
   - Vá **33 điều kiện** trong `menh.jsonl` (như bổ sung `Miếu/Vượng` cho `THAI_AM.SUC_KHOE.01` để không khớp vào Thái Âm Hãm ở `TV_GIA_01`, đổi `THIEN_CO.CONG_VIEC.16` sang nhóm `văn tinh min_count=2`, vá `THIEN_LUONG.TINH_CAM.01` và các nhóm "nhiều sao").
   - Loại **7 mảnh câu cụt/định kiến cổ thiếu vế chính** (`TV.MENH.GIOI.TINH_CAM.01`, `TU_VI.CONG_VIEC.04..07`, `THIEN_TUONG.TINH_CAM.05`, `VAN_XUONG.TINH_CAM.02`) khỏi `cau_bo_sung/menh.yaml` (còn **193 mục sạch**, `chan=0`), giữ nguyên trong kho căn cứ.
4. **Sửa nối câu & hiển thị + siết Skill:**
   - Vá `viet.py` chặn lặp từ đầu khi ghép câu nối (dứt điểm lỗi `"Dù thế, dù..."` trên toàn bộ 50 bài).
   - Sửa `xuat_mau_html_menh.py` hiển thị đúng `trang_thai` (`Miếu/Vượng/Đắc/Hãm`) trên 5 HTML mẫu.
   - Siết Skill `van-thien-cac-bien-tap` (`8.962` bytes) cấm tự bịa nguyên nhân cho câu cụt và cấm thêm câu khuyên đạo lý khuôn mẫu.

### Số đo sau WP5b

| Tệp / Phép đo | Kết quả sau WP5b | SHA-256 |
|---|---|---|
| `luan/tu_vi/y_luan/menh.jsonl` | 2.791 ý (33 điều kiện đã vá) | `A2BBF71AD72265837E904578A9480331242B8086C35C690FCF91AA3F0D01FEBB` |
| `luan/tu_vi/loi/144_the_sao.json` | **144** thế (`120` CT + `24` VCD) | `CC2831FA9C56BC99B01B26D2C61D6259B1A5E20792BACAA33DEEEB38B59943A7` |
| `luan/tu_vi/loi/doan_loi/menh.yaml` | **144** đoạn (`chan=0, cb=0`) | `A54958B4237762E7F2AD9DD886E25EF6195B0564281CC2B33FD079B5079CB8D4` |
| `luan/tu_vi/loi/cau_bo_sung/menh.yaml` | **193** mục (`chan=0, cb=4`) | `5BBC24C863277126D0FBED1BD75A8D2848AEFA2C396A00AFC8D7F657848CF808` |
| `luan/tu_vi/y_luan/can_cu_menh.json` | 375.686 bytes | `1F94258A7C276F73ED0B7FE82A7675AE4FC948BE5A2D6BB6BF6F119A0E2BF0E8` |
| `luan/tu_vi/kiem/bai_menh_50.json` | 50 bài (`217–429` chữ, TB `342,2`, đã cập nhật WP3) | `B09F37109B6CEBB6357F733975D03702E00627390DE0B6396FE1AD8857B07963` |
| `chay_cham_menh.py` (7 cổng máy) | **50/50** toàn bộ 7 cổng | `ket_qua_cham_menh_50.json` |
| Soát 50 câu ngẫu nhiên (`sample50` mới) | **48/50 `dat`**, TB **`4,56/5`**, `min=4` | `soat_50_cau_menh.json` *(2 câu bị đánh `sua` là do `can_cu` chỉ đính kèm 4 trích đầu tiên)* |
| Kiểm pháp y 5 mẫu + quét `"Dù thế, dù"` | **100% đạt** (`0` lỗi tái diễn) | `TV_GIA_05` ghép đúng Đồng–Cự |
| Tổng token API tích lũy WP5 + WP5b | `51` lượt, `407.076` token (`349.119` + `57.957`) | `_api_usage.jsonl` |

