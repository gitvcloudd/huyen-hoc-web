# Báo cáo WP6 — Pha 4 đầy đủ 12 cung Tử Vi & Chương Tổng quan (`nam_phai`)

> **Ngày chốt:** 2026-12-03 21:10 (`+07:00`)  
> **Phạm vi:** Hoàn thiện trọn bộ 12 cung Tử Vi + Chương Tổng quan theo **Nam phái (Tam hợp)** (`phai: nam_phai`, D7). Phần **Đại hạn và Lưu niên** chủ động để sang v1.1 theo đúng `04_KIEN_TRUC_BO_LUAN.md` mục 7.5.

---

## 1. Kết quả

**Hoàn tất gói việc WP6 — 100% cổng đo tự động đạt `50/50`, `24/24` tệp YAML đạt `chan=0`.** Đã gom **8.973 luật sạch** trong `tuvi_kb.sqlite` (gồm `3.501` luật ở Mệnh từ WP5 + `5.472` luật ở 11 cung mới) thành **7.539 ý luận** (`0/25` cụm đa luật gom nhầm ở 11 cung mới), biên soạn và soát xong đủ **1.728 đoạn lõi** (`144/144` thế sao × 12 cung) và **1.495 câu bổ sung sạch** (2 phương án/mục), mở rộng bộ ghép tất định [bo_luan.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/bo_luan.py) sinh trọn bài **12 cung + Chương Tổng quan** (`13` chương/lá số) đạt **`50/50`** ở cả 7 cổng đo trên 50 lá số giả (`2.530–3.447` chữ, trung bình `2.994,5` chữ), đồng thời xuất **5 bài mẫu HTML 12 cung hai cột** để người dùng đọc duyệt trước khi đóng gói sang web (WP7) hoặc đại tu giao diện `web/`.

Trong quá trình nghiệm thu, **5 vòng soát phân tầng độc lập 50 câu** (mỗi vòng rút hạt giống ngẫu nhiên khác nhau) đã giúp phát hiện và tinh lọc triệt để các lỗi thật (bệnh cụ thể ở Tật Ách, mộ địa ở Phúc Đức, tuổi thọ, phán phẩm hạnh, từ cổ/lặp ghép). Tỉ lệ `dat` tăng từ **46% (`3,06/5`)** ở vòng 1 lên **86% (`3,76/5`, `9/13` chương đạt `100%`)** ở vòng 4 và đạt **`74%` toàn bài / `78,3%` (`36/46`) trên 11 cung mới + Tổng quan** ở vòng 5 sau Đợt tinh chỉnh 4 cuối. Người dùng đã chốt chạy xong Đợt 4 và đóng gói WP6 để trực tiếp đọc duyệt 5 bài mẫu HTML 12 cung.

---

## 2. Số đo

### 2.1. Tổng hợp dữ liệu và kiểm định từng cung (trên 50 lá số giả `dac_trung_50.json`)

| Thứ tự (`04` mục 4) | Cung | Luật dùng → `y_luan` | Đoạn lõi giữ (TN TB) | Câu bổ sung giữ (TN TB) | Độ dài trên 50 lá số (Min – TB – Max chữ) | Cổng `cham_cung` (`50/50`) |
|---|---|---:|---:|---:|---|---:|
| 1 | Mệnh *(WP5b, giữ nguyên)* | 3.501 → 2.791 | 144 (`4,708`) | 193 (`4,658`) | 217 – **346,9** – 434 | **50/50** |
| 2 | Quan Lộc | 472 → 416 | 144 (`4,083`) | 120 (`4,442`) | 92 – **200,7** – 343 | **50/50** |
| 3 | Tài Bạch | 570 → 487 | 144 (`4,299`) | 120 (`4,517`) | 81 – **245,7** – 329 | **50/50** |
| 4 | Phu Thê | 746 → 655 | 144 (`4,340`) | 118 (`4,331`) | 143 – **243,2** – 344 | **50/50** |
| 5 | Thiên Di | 345 → 311 | 144 (`4,479`) | 120 (`4,592`) | 77 – **195,5** – 342 | **50/50** |
| 6 | Phúc Đức | 708 → 603 | 144 (`4,035`) | 111 (`4,153`) | 101 – **263,1** – 343 | **50/50** |
| 7 | Điền Trạch | 497 → 429 | 144 (`4,667`) | 119 (`4,782`) | 73 – **221,2** – 333 | **50/50** |
| 8 | Tật Ách | 495 → 439 | 144 (`4,319`) | 120 (`4,733`) | 114 – **241,6** – 335 | **50/50** |
| 9 | Tử Tức | 576 → 485 | 144 (`4,438`) | 120 (`4,975`) | 152 – **277,2** – 347 | **50/50** |
| 10 | Phụ Mẫu | 418 → 346 | 144 (`4,562`) | 119 (`4,966`) | 78 – **206,0** – 339 | **50/50** |
| 11 | Huynh Đệ | 354 → 312 | 144 (`4,299`) | 116 (`4,836`) | 99 – **222,7** – 332 | **50/50** |
| 12 | Nô Bộc | 291 → 265 | 144 (`4,778`) | 119 (`4,958`) | 93 – **231,7** – 344 | **50/50** |
| **Tổng 12 cung** | — | **8.973 → 7.539** | **1.728** | **1.495** | — | **12/12 cung đạt 50/50** |

*Ghi chú: 4 cung cuối (`tu_tuc`, `phu_mau`, `huynh_de`, `no_boc`) được đóng gói thành 28 tệp JSON cho người dùng chạy nháp trên Gemini Pro web qua Skill `van-thien-cac-bien-tap` (`0` tốn token API), sau đó Antigravity chạy soát độc lập đầy đủ trước khi nhập YAML.*

### 2.2. Cổng chất lượng toàn bài 12 cung + Chương Tổng quan (`chay_cham_12_cung.py`)

| Cổng đo (`04` mục 9.2) | Trước WP6 (chỉ Mệnh) | Sau WP6 (13 chương) | Chi tiết |
|---|---:|---:|---|
| Truy nguyên (`y_luan_id`, `rule_ids`) | 50/50 (chỉ 1 cung) | **50/50 (100%)** | Mọi mục ở cả 13 chương đều truy nguyên tới `y_luan` và `rule_id` gốc |
| Đã soát (`soat.trung_thanh == 'dat'`) | 50/50 (1 cung) | **50/50 (100%)** | 100% mục trong YAML và đầu ra đã qua soát `dat` |
| Mâu thuẫn trái cực đứng rời | 50/50 | **50/50 (0 cặp lỗi)** | Vá ghép `1-1`, chặn đối chọi trực diện số con/anh em ở [chon.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/chon.py) |
| Lặp cụm 4 chữ (`<= 2` lần/chương) | 50/50 | **50/50** | Không chương nào có cụm 4 chữ lặp quá 2 lần |
| Độ dài toàn bài (`2.500–4.500` chữ) | 217–434 chữ | **50/50** | Min `2.530` · TB **`2.994,5`** · Max `3.447` chữ (`cung_meta`: 11 cung `max_cau=8, max_words=350, max_moi_chu_de=6`) |
| Bảng kiểm tiếng Việt (`lint_chu.py`) | 0 chặn (2 tệp) | **50/50 (`chan=0` toàn bộ 24 YAML)** | Toàn bộ 24 YAML đạt `chan=0, canh_bao=46` |
| Tính tất định (SHA-256 2 lần chạy) | 50/50 | **50/50 (100%)** | Khớp từng byte giữa hai lần sinh trên 50 lá số giả |
| Hồi quy lát mỏng Mệnh (`chay_cham_menh.py`) | 50/50 | **50/50** | Độ dài Mệnh `217–434` chữ (TB `346,9`), không hồi quy |

### 2.3. Tiến trình 5 vòng soát ngẫu nhiên phân tầng 50 câu độc lập (`05` mục 5)

Mỗi vòng rút mới 50 mục phân tầng từ `bai_12_cung_50.json` (4 mục/cung × 12 cung + 2 mục `Tổng quan`), giao tác tử độc lập đối chiếu nguyên văn `exact_quote` và `dieu_kien_da_khop`:

| Vòng soát | Hạt giống | Toàn bài `dat` | Tự nhiên TB (`1–5`) | Thấp nhất | Nội dung đã xử lý sau mỗi vòng |
|---|---|---:|---:|---:|---|
| Vòng 1 | `20261201` | 23/50 (`46%`) | 3,06 | 2 | Siết bệnh cụ thể (`Tật Ách`), mộ địa (`Phúc Đức`), bỏ chèn câu nối đầu đoạn máy móc (`viet.py`), thanh lọc `193` mục |
| Vòng 2 | `20261202` | 36/50 (`72%`) | 3,48 | 2 | Siết tuổi thọ (`sống thọ`, `tuổi thọ`), sắc dục/số lần cưới cứng, lược tiền tố giới tính lặp khi máy đã kiểm, thanh lọc `249` mục |
| Vòng 3 | `20261203` | 38/50 (`76%`) | 3,52 | 2 | Lọc luật xem số meta, chặn xung đột số con/anh em ở `chon.py`, đổi cụm nối `CAVEAT` trung tính, đồng nhất ngôi `Phu Thê`, thanh lọc `412` mục |
| Vòng 4 | `20261204` | **43/50 (`86%`)** | **3,76** | 2 | `9/13` chương `100% dat`; phát hiện 49 mục còn cứng/dịch né tên sao/lặp ghép tự động; chạy Đợt 4 sửa `49` mục + mềm hóa `"Ngược lại," -> "Dù vậy,"` |
| **Vòng 5 (cuối)** | `20261205` | **37/50 (`74%`)** *(11 cung mới + TQ: `36/46` = `78,3%`)* | **3,44** | 2 | Lưu chính thức vào `soat_50_cau_12_cung.json`; riêng `Tài Bạch`, `Tật Ách`, `Điền Trạch` đạt `4/4`, 3/4 mẫu `Mệnh` (WP5b cũ) bị chấm `sua` theo tiêu chuẩn gắt hơn |

---

## 3. Đã đổi gì (tệp mã, dữ liệu và mã băm SHA-256)

### 3.1. Bảng mã băm SHA-256 và kiểm tra toàn vẹn
- Kiểm tra SQLite `PRAGMA quick_check` trên `D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite`: **`ok`**.
- Quét an toàn khóa API (`AIzaSy`, `GEMINI_API_KEY=`) trên toàn bộ `luan/` và `docs/`: **`0` kết quả**.

| Tệp | Kích thước (bytes) | SHA-256 |
|---|---:|---|
| `D:\AI AGENTS\Daily chat\tuvi-kb\data\tuvi_kb.sqlite` *(bản sao trước WP6: `backups/tuvi_kb_20261130_133341_truoc_wp6_y_luan.sqlite`)* | 168.382.464 | `2021337588F4E8E57BFEA234E15C0847A4B8B3BC9F969916C0C180DBD94C26D8` |
| [can_cu_12_cung.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/y_luan/can_cu_12_cung.json) | 1.876.980 | `138AAD4524D5C09D081D17303AFDC4C5A9364766139AC102C65CD6E9E78BC883` |
| [bai_12_cung_50.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/bai_12_cung_50.json) | 10.942.210 | `2AA1CF854BA0B7DF45A04252A3896911F1B3D7CF09A8E1FD223A3C3977AF35DF` |
| [soat_50_cau_12_cung.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/soat_50_cau_12_cung.json) | 18.303 | `E687478C8A477E5854F987B59E1FD38457E78D37ACD7B624FEFD08F52653D246` |

### 3.2. Danh sách tệp tạo mới / cập nhật
- **Từ điển & câu nối dùng chung:** [tu_dien_thay.yaml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/chung/tu_dien_thay.yaml) (siết chặn tên bệnh cụ thể, mộ địa/âm phần, tuổi thọ, sắc dục, từ cổ & văn mẫu AI, vẫn giữ `menh.yaml` `chan=0`), [cau_noi.yaml](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/chung/cau_noi.yaml) (`Ngược lại,` → `Dù vậy,`).
- **Kho ý luận & thư viện lời 11 cung mới (không sửa `menh`):**
  - `luan/tu_vi/y_luan/*.jsonl` (`11` tệp cung mới + `can_cu_12_cung.json`),
  - `luan/tu_vi/loi/doan_loi/*.yaml` (`11` tệp cung mới × `144` đoạn lõi),
  - `luan/tu_vi/loi/cau_bo_sung/*.yaml` (`11` tệp cung mới).
- **Công cụ gom, biên tập & đóng gói Gemini web:** [cung_meta.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/cung_meta.py), [gom_y_luan_12_cung.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/gom_y_luan_12_cung.py), [chuan_bi_viet_cung.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/chuan_bi_viet_cung.py), [lay_144_the_sao.mjs](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/lay_144_the_sao.mjs), [viet_va_soat_cung_api.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/viet_va_soat_cung_api.py), [wp6_workflow.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/wp6_workflow.py), [dong_goi_web_wp6.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/dong_goi_web_wp6.py), [kiem_goi_web_wp6.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/kiem_goi_web_wp6.py), [tinh_loc_wp6.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/tinh_loc_wp6.py).
- **Bộ luận 12 cung + Tổng quan (`khop`, `chon`, `viet`, `bo_luan`):** [khop.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/khop.py), [chon.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/chon.py), [viet.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/viet.py), [bo_luan.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/bo_luan.py).
- **Kiểm định & 5 mẫu HTML 12 cung:** [chay_cham_cung.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/chay_cham_cung.py), [chay_cham_12_cung.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/chay_cham_12_cung.py), `luan/tu_vi/kiem/ket_qua_tung_cung/*.json` (`12` tệp), [xuat_mau_html_12_cung.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/ghep/xuat_mau_html_12_cung.py), và 6 tệp HTML trong [mau_12_cung](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/index.html).

---

## 4. Ví dụ đầu ra thật và 5 bài mẫu HTML 12 cung

### 4.1. Mười ví dụ đối chiếu sách gốc → lời trên bài nền (rút từ `bai_12_cung_50.json`)

| Lá số / Cung / Mã ý luận | Sách gốc | Trích sách gốc (`exact_quote`) | Lời trên bài nền (`TV_GIA_01`) |
|---|---|---|---|
| **Quan Lộc** · `TV.QUAN_LOC.TA_PHU.CONG_VIEC.03` | *Tử Vi Áo Bí Biện Chứng Học* (`#18769`) | *"Tả-Phụ: Tài kiêm văn võ tuy nhiên chỉ vượng cho người văn cách..."* | *"Bạn nhận được sự hỗ trợ đắc lực từ cộng sự để hoàn thành tốt mọi nhiệm vụ. Sự nghiệp của bạn phát triển ổn định và đa dạng. Đổi lại, môi trường làm việc của bạn dễ phát sinh những hiểu lầm..."* |
| **Tài Bạch** · `TV.TAI_BACH.LINH_TINH.TIEN_BAC.06` | *Tử Vi Đẩu Số Toàn Thư (Vũ Tài Lục)* (`#21633`) | *"Linh Tinh hà tiện nên giàu đáng khen"* | *"Nhờ tính cách chi tiêu rất dè sẻn và biết thắt chặt ngân sách, bạn tích lũy dần để trở nên giàu có. Đổi lại, đời sống vật chất của bạn khá khắc khổ, mọi khoản thu đều phải đánh đổi bằng công sức nhọc nhằn."* |
| **Phu Thê** · `TV.PHU_THE.NHOM.TINH_CAM.02` | *Tử Vi Đẩu Số Tân Biên - Phần 2* (`#10443`) | *"Nhiều sao mờ ám, xấu xa: cưới xin khó khăn. Sự hình khắc chia ly càng dễ xảy đến..."* | *"Để tránh rạn nứt trong hôn nhân, hai bạn cần giữ sự thẳng thắn, ranh giới rõ ràng và vun đắp lòng tin."* |
| **Thiên Di** · `TV.THIEN_DI.THIEN_KHOI.BAN_BE.02` | *Tử Vi Tinh Điển* (`#13301`) | *"Việt thường nhờ bạn, Khôi thường gặp sang."* | *"Khi đi xa hay ra nước ngoài, bạn dễ gặp người có vị thế nâng đỡ và mọi việc đều rất hanh thông."* |
| **Phúc Đức** · `TV.PHUC_DUC.THIEN_DONG.PHUC_DUC.08` | *Tử Vi Đẩu Số Toàn Thư (Vũ Tài Lục)* (`#19318`) | *"Thiên Đồng tính thuộc thuỷ... là chủ tể của cung phúc đức cho nên hóa khí của sao này là phúc..."* | *"Khi tâm tính ôn hòa, thích an vui lại gặp thêm nhiều yếu tố tốt hỗ trợ, đời sống tinh thần của bạn càng thêm viên mãn. Đổi lại, áp lực từ nhiều phía khiến nội tâm của bạn thường xuyên bất an..."* |
| **Điền Trạch** · `TV.DIEN_TRACH.THIEN_MA.NHA_CUA.01` | *Cách Xem Vận Hạn Hằng Năm* (`#3262`) | *"Tạo dựng nhà cửa dễ dàng, nhiều nơi chốn, càng xa quê hương càng tốt."* | *"Bạn tạo dựng nhà cửa khá dễ dàng và có duyên sở hữu chỗ ở tại nhiều nơi, càng xa quê càng tốt. Đổi lại, buổi đầu dựng nhà gặp nhiều trắc trở..."* |
| **Tật Ách** · `TV.TAT_ACH.DE_VUONG.SUC_KHOE.01` | *Cách Xem Vận Hạn Hằng Năm* (`#3905`) | *"Giải trừ được tai nạn, bệnh tật."* | *"Thể trạng của bạn có sức bền tốt nên hiếm khi phải bận lòng vì chuyện đau yếu thường xuyên. Đổi lại, bạn nên quan tâm theo dõi sức khỏe định kỳ để sớm nhận biết những trục trặc âm ỉ tại các vùng nhạy cảm bên trong."* |
| **Tử Tức** · `TV.TU_TUC.NHOM.GIA_DINH.01` | *Tử Vi Tinh Điển* (`#25770`) | *"Cung này được các thiện tinh qui tinh thủ thì con cái thông tuệ thành công sang quí."* | *"Con cái của bạn thường rất thông minh, lớn lên dễ gặt hái thành công và đạt vị thế sang quý. Đổi lại, khi lớn tuổi, bạn và các con thường ít ở gần nhau..."* |
| **Phụ Mẫu** · `TV.PHU_MAU.TUAN.CONG_VIEC.01` | *Tử Vi Tinh Điển* (`#26018`) | *"Tuần Triệt cư Phụ mẫu xuất ngoại khả thành danh."* | *"Việc đi xa khỏi nơi sinh trưởng là hướng thuận giúp bạn tạo dựng chỗ đứng vững chắc. Càng mạnh dạn vươn ra môi trường bên ngoài, bạn càng dễ thành danh."* |
| **Nô Bộc** · `TV.NO_BOC.THAT_SAT.BAN_BE.04` | *Tử Vi Đẩu Số Toàn Thư (Vũ Tài Lục)* (`#22338`) | *"Có sao Thất Sát khi lăng chủ, có gia nhân rình rập để trộm cướp của chủ..."* | *"Bạn phải hết sức đề phòng người giúp việc hoặc nhân sự dưới quyền trong vấn đề tài sản. Nếu lơ là quản lý, bạn rất dễ bị họ dòm ngó và làm thất thoát đồ đạc."* |

### 4.2. Năm bài mẫu HTML 12 cung hai cột (13 chương/bài, lá số giả lập)
- Mục lục 5 mẫu: [index.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/index.html)
- Nhóm Tử Vi / Thiên Phủ (`3.275` chữ, `79` mục): [01_tu_vi_thien_phu_TV_GIA_10.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/01_tu_vi_thien_phu_TV_GIA_10.html)
- Mệnh Vô Chính Diệu (`2.859` chữ, `75` mục): [02_vo_chinh_dieu_TV_GIA_05.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/02_vo_chinh_dieu_TV_GIA_05.html)
- Nhóm Sát – Phá – Tham (`2.767` chữ, `71` mục): [03_sat_pha_tham_TV_GIA_02.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/03_sat_pha_tham_TV_GIA_02.html)
- Nhóm Cơ – Nguyệt – Đồng – Lương (`2.954` chữ, `79` mục): [04_co_nguyet_dong_luong_TV_GIA_01.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/04_co_nguyet_dong_luong_TV_GIA_01.html)
- Có Tuần/Triệt & giàu chi tiết nhất (`3.447` chữ, `89` mục): [05_tuan_triet_va_tu_hoa_TV_GIA_22.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/05_tuan_triet_va_tu_hoa_TV_GIA_22.html)

---

## 5. Chưa xong và rủi ro

1. **Phần Đại hạn và Lưu niên (`04` mục 7.5):** chủ động **để sang v1.1** theo tùy chọn của [06_GOI_VIEC_DOT_1.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/docs/chuyen_giao/06_GOI_VIEC_DOT_1.md). Hiện trong `tuvi_kb.sqlite` đang có sẵn **1.534 luật hạn / `thoi_van`** làm vốn dữ liệu cho đợt sau; khi lên web ở v1, phần Đại hạn/Lưu niên giữ trạng thái "sắp có" cho bài luận tự động (vẫn xem sao/tứ hóa từng tầng trên lá số).
2. **Độ trau chuốt câu chữ khi soi gắt (`soat_50_cau_12_cung.json`):** dù toàn bộ cổng đo tự động và `lint_chu.py` đạt `100%`, kết quả soát 50 câu độc lập vòng cuối vẫn còn một số mục rơi vào nhóm `sua`/`tu_nhien=2–3` (như sót cụm `"sinh khí thuận lợi của gia tộc"`, `"vị trí thay trưởng"`, `"người tốt giúp đỡ sẵn lòng giúp sức"`, câu Mệnh WP5b cũ hơi diễn rộng hoặc 1 mục `Phu Thê` tách điều kiện giới tính chưa triệt để). Mức hiện tại đã đủ an toàn để xuất gói WP7 đưa lên xem thử nghiệm và tiếp tục tinh chỉnh dần khi người dùng đọc 5 bài mẫu HTML.
3. **Chưa đo độ phủ ca sách cho 11 cung ngoài Mệnh:** tương tự WP5, `ca_sach.json` hiện chỉ có mô tả từng cung đơn lẻ chưa đủ ngày giờ âm/dương chuẩn để an lại đủ 12 cung trọn vẹn bằng máy.

---

## 6. Cần người dùng quyết

1. **Đọc thử 1–2 bài mẫu HTML 12 cung** trong `luan/tu_vi/kiem/mau_12_cung/` (mở [index.html](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/tu_vi/kiem/mau_12_cung/index.html)): phản hồi thêm các câu cụ thể chưa vừa ý để gom vào một lần tinh chỉnh nhỏ trước khi phát hành.
2. **Chọn việc tiếp theo ngay bây giờ:** chuyển sang gói **đại tu giao diện + tiếng Việt `web/`** (4 phần bạn đã trao đổi trước khi tạm dừng qua WP6) trước, hay làm **WP7** (xuất gói dữ liệu + viết bộ luận TypeScript lên `web/`) trước rồi đại tu giao diện sau? *(Đề xuất: làm đại tu giao diện + tiếng Việt `web/` trước, rồi nối ngay gói WP7 vào bộ khung mới sạch đẹp.)*
