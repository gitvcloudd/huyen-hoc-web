# Báo cáo Kiểm toán Ngôn ngữ, Ngữ pháp và Khả năng Biểu đạt của Lý thuyết & Skill Bát Tự (`R12.3` và Nguồn gốc)

> **Ngày lập:** 05/12/2026  
> **Phạm vi kiểm toán:** Toàn bộ gói skill Bát Tự `R12.3` tại [engine/bat_tu/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/SKILL.md) (76 tệp), kho tri thức [goi_bat_tu/2_co_so_tri_thuc/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/goi_bat_tu/2_co_so_tri_thuc/11_BAN_DO_CO_SO_TRI_THUC.md) (13 tệp), bài mẫu web [web/src/du-lieu/bat-tu-mau/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/bai_luan.md), đối chiếu trực tiếp với `16` tài liệu gốc trong `BAT_TU_WORKSPACE\09_SOURCE_CORPUS\` (chỉ mục tại `05_SOURCES\SOURCES_INDEX.md`) và kho mẫu biên tập `08_R11_CLAUDE\3_PHAT_TRIEN\KHO_MAU_SUA_VAN_2026-11-23.md`.  
> **Quy ước ranh giới:** Báo cáo này **không** xét lại phép tính hay logic suy luận Bát Tự đã khóa của `R12.3`, chỉ giải phẫu **vì sao lý thuyết mệnh lý đúng nhưng khi chuyển sang tiếng Việt lại tối nghĩa, gãy tương quan nhân quả giữa hai vế hoặc sặc mùi máy dịch**. Không sử dụng hay trích dẫn bất kỳ dữ liệu nào của 3 ca người thật (`3_ca_mau_R12.0/`, `04_CASES/`).

---

## 1. Tóm tắt điều hành & Số đo định lượng theo 5 tầng

### 1.1 Kết luận cốt lõi

Hệ thống lý thuyết Bát Tự trong `R12.3` chặt chẽ về mặt mệnh lý, nhưng **hệ vỏ ngôn ngữ tiếng Việt** đang bị nhiễm chéo từ **hai nguồn độc lập** và cộng hưởng với nhau khi tạo văn bản:

1. **Nguồn từ dưới lên (dịch máy Hán–Việt thô từ tài liệu gốc):** Nhóm tài liệu Manh phái và Khí thế lưu thông trong `09_SOURCE_CORPUS\` là bản chuyển ngữ máy (QuickViet/VietPhrase) chưa qua biên tập. Các tệp `evidence/SOURCE_*.md` giữ nguyên bản văn dịch máy đó, rồi truyền sang `co_so_tri_thuc/`, `co_so_the.json` và `domains/` những cụm sai nghĩa tiếng Việt hiện đại như `"làm công"` (`做功`), `"hư thấu"`, `"chủ vị"`, `"mang tượng"`, hoặc dịch đen khí hậu cổ thư như `"sóng lớn đầu đông"`, `"lũ lụt giá buốt"`.
2. **Nguồn từ trên xuống (văn phong dịch ngược tiếng Anh + ẩn dụ đường ống + nén câu điện tín do Claude tạo ra ở `R10.4`–`R12.2`):** Khi dựng skill và `150` thẻ tri thức, người tạo trước đặt câu theo cấu trúc tiếng Anh (`"đặt lên bàn"`, `"cửa sổ tháng"`, `"chạm vào mảng..."`, `"gia đình gốc"`), ép khuôn mô tả lá số thành **hệ thống đường ống thủy lực** (`"dòng khí"`, `"xả khí"`, `"đầu ra"`, `"nút thắt"`, `"Bộ máy lá số"`), và nén **91,3%** số thẻ trong `co_so_the.json` thành các ghi chú cụt thiếu chủ–vị nhưng lại gắn nhãn là **`Lời đời thường`** trong `THE_R12.md`.

Hệ quả trực tiếp là: ngay cả khi người viết (hoặc AI) suy luận đúng theo sách, việc đọc lại các tệp tri thức, bảng điều hầu và khung phiếu luận của `R12.3` sẽ liên tục kéo câu văn về dạng **ghép hai mệnh đề không ăn nhập ("mắm tôm đặt cạnh bánh chưng")**, **cụt chủ ngữ/tân ngữ**, và **từ ghép tự chế**.

### 1.2 Bảng số đo định lượng theo 5 tầng

| Tầng dữ liệu | Tệp / Phạm vi đã kiểm | Số lượng kiểm tra | Số liệu lỗi ngôn ngữ đo được | Tác động trực tiếp lên câu chữ |
|---|---|---|---|---|
| **Tầng 0: Kho nguồn gốc** | `BAT_TU_WORKSPACE\09_SOURCE_CORPUS\` (`5` `.docx` + `11` `.pdf`) | 16 tài liệu | `4/5` `.docx` là bản QuickViet thô (`64` chữ `"đích"`, `206` `"hư thấu"`, `204` `"chủ vị"`, `85` `"mang tượng"`, `81` `"làm công"`); PDF cổ thư bản tốt hơn nhưng dính lỗi OCR (`"thìn ngăn trở"`, `"thành gìa"`) | Gieo thuật ngữ Hán–Việt thô và lỗi nhận diện chữ vào thẳng tầng chứng cứ |
| **Tầng 1a: Bảng Điều Hầu** | [BANG_TRA_120_DIEU_HAU.csv](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/rules/dung_than/BANG_TRA_120_DIEU_HAU.csv) | 120 dòng | **`115/120` (95,8%)** `SOURCE_PENDING` thiếu gốc *Cùng Thông Bảo Giám*; **`55/120` (45,8%)** dùng giọng kiếm hiệp/khẩu ngữ thô; **`50/120` (41,7%)** mô tả thảm họa khí hậu cực đoan | Nguồn gốc trực tiếp tạo ra lỗi dịch đen *"dòng nước lớn đầu đông"*, *"tuyết rơi chết cóng"*, *"lò bát quái"* |
| **Tầng 1b: Tài liệu tham chiếu & Chứng cứ** | [references/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/references/15_DUONG_GIAI_VA_PHAM_VI.md) (15 tệp) & [evidence/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/evidence/SOURCE_REAUDIT.md) (9 tệp) | 24 tệp | Nhóm `14, 15, 16, 19` và `8/9` tệp `SOURCE_*.md` pha tiếng Anh nháp (`chart` `52` lần, `unit` `76` lần, `analogue` `13` lần, `outcome` `21` lần, `coherent`, `rerank manifestation`); toàn bộ `9/9` tệp `evidence/` bê nguyên bản QuickViet chưa lọc; `1` lỗi lặp chữ (`"để khảo dị để khảo dị"`) | Làm người đọc kỹ thuật lẫn mô hình AI dịch ngược cú pháp từ tiếng Anh và quen với câu gãy |
| **Tầng 2: Thẻ tri thức & CSDL** | [co_so_the.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/co_so_the.json), [THE_R12.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/THE_R12.md), [XAU_CHUOI_VA_DO_CHAC.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/XAU_CHUOI_VA_DO_CHAC.md), `goi_bat_tu/2_co_so_tri_thuc/` (13 tệp) | 150 thẻ + 15 tệp | **`137/150` thẻ (91,3%)** chưa đạt câu tiếng Việt hoàn chỉnh (`94` thiếu chủ/vị ngữ, `78` nén bằng `;`, `38` cụm đơn tiết tối nghĩa, `33` calque/từ cổ, `16` rỗng/ghi chú meta, độ dài TB `11,5` chữ); `co_so_tri_thuc` còn `20` lần `"làm công"`, `20` `"chạm"`, `4` `"gia đình gốc"`, `2` chỗ sai tham chiếu `F01/F02/F04` | AI tưởng cột `"Lời đời thường"` là mẫu chuẩn nên sinh câu cụt, thiếu đối tượng, nén chữ |
| **Tầng 3: Quy tắc viết & Miền** | [engine/01..08](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/engine/02_LUAN_VA_PHIEU_LUAN.md) & [domains/01..09](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/domains/01_BAN_THE_HOC.md) | 17 tệp | **`100%` tự mâu thuẫn nội bộ:** [07_VIET_TIENG_VIET.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/engine/07_VIET_TIENG_VIET.md) cấm `"nhịp"`, `"sức"`, `"chạm"`, `"lộ ra"`, `"ngọn lửa"`, nhưng [02_LUAN_VA_PHIEU_LUAN.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/engine/02_LUAN_VA_PHIEU_LUAN.md) ép buộc `"dòng khí"`, `"xả khí"`, `"đầu ra"`, `"nút thắt"`, `"nhịp:"`, `"cửa sổ:"`; [kiem_phieu.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/kiem_phieu.py) cấm luôn cụm `"ý chí kiên định"` và `"khám định kỳ"` mà `07` khuyên dùng | Ép khung tư duy thủy lực ngay từ lúc lập dàn ý phiếu luận nên bài văn cuối không thể thoát xác máy móc |
| **Tầng 4: Mã xuất & Bài mẫu** | [phieu_may.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/phieu_may.py), `scripts/r12/*.py`, [phieu_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/phieu_luan.md), [bai_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/bai_luan.md) | 9 tệp | `phieu_may.py` xuất chuỗi ngược trật tự Việt (`"năm can Giáp"`), lỗi ghép `"ở trụ năm Bính Ngọ"`; `bai_luan.md` mẫu R12.3 còn rò `9` lần `"nhịp"`, `3` `"chạm"`, `2` `"Cửa sổ..."`, `2` `"lên bàn"`, `1` `"cố vấn"` (phạm `domains/05`), `1` `"sụp sức"`, `1` `"đội nón ra đi"` | Lọt thẳng ngôn ngữ nội bộ kỹ thuật và khẩu ngữ bông đùa ra trang web người dùng đọc |

---

## 2. Đối chiếu Tài liệu gốc (`09_SOURCE_CORPUS`): Nguồn dịch máy Hán–Việt đã truyền sang Skill ra sao?

Đối chiếu toàn bộ `16` tài liệu gốc nêu trong `BAT_TU_WORKSPACE\05_SOURCES\SOURCES_INDEX.md` cho thấy chất lượng tiếng Việt đầu vào phân thành **ba nhóm rõ rệt**:

| Nhóm nguồn | Tài liệu tiêu biểu | Hiện trạng ngôn ngữ tiếng Việt | Mức độ ảnh hưởng tới Skill `R12.3` |
|---|---|---|---|
| **Nhóm A: Sách dịch có biên tập (bản PDF chữ/OCR)** | *Trích Thiên Tủy* (Nhậm Thiết Tiều), *Tử Bình Chân Thuyên* (Từ Nhạc Ngô), *Thiên Lý Mệnh Cảo*, *Dự Đoán Theo Tứ Trụ* (Thiệu Vĩ Hoa), *DKN - Bát Tự Luận Mệnh Bí Kiếp* | Giữ văn phong Hán–Việt cổ điển, câu đủ chủ–vị và mạch lập luận rõ (`"Nếu như trong trụ có tài tinh tương chế, tất được hiền thê trợ giúp"`). Tuy nhiên bản PDF cũ có lỗi gõ/OCR (`"thìn ngăn trở"` thay cho `"thần ngăn trở"`, `"thành gìa"`, `"phá gìa"`, `"Ngyên chú"`). | Ảnh hưởng vừa phải: giữ nguyên ngữ pháp cổ trong `evidence/`, kéo theo nhiều thành ngữ/khẩu quyết chưa giải nghĩa thoát ở `co_so_tri_thuc/03, 08, 09`. |
| **Nhóm B: Tài liệu convert máy QuickViet / VietPhrase (`.docx`)** | `khi the luu thong.docx`, `Manh phái sơ , Trung, Cao cấp mệnh lý học.docx`, `Bát tự trân bảo giảng nghĩa.docx`, `Lục thân cao cấp diện thụ.docx`, `tu vung.docx` | **Chưa biên tập:** giữ nguyên trợ từ Trung Quốc (`"đích"`), đảo định ngữ tiếng Hán, và **dịch sai mặt chữ đồng hình** cả tên Can Chi lẫn thuật ngữ mệnh lý. | **Nặng nhất:** toàn bộ khối `evidence/SOURCE_*.md`, trục Manh phái trong `references/11` và `co_so_the.json` rút ý từ đây mà chưa lọc sạch từ vựng. |
| **Nhóm C: Tư liệu gốc chưa nạp kèm** | Phần `120` Điều Hầu trong *Cùng Thông Bảo Giám* (`rules/dung_than/BANG_TRA_120_DIEU_HAU.csv`) | `115/120` dòng ghi `SOURCE_PENDING` (`source_file="tư liệu gốc chưa nạp kèm"`); lời diễn giải là bản tóm tắt thứ cấp pha ngôn ngữ kiếm hiệp và miêu tả thời tiết cực đoan. | **Gây hỏng biểu đạt nặng:** tạo ra loạt hình ảnh lũ lụt, băng tuyết, lò nung sai với khí hậu Việt Nam và không có cầu nối tâm lý. |

### 2.1 Bằng chứng lỗi dịch máy trong 5 tệp `.docx` gốc (kiểm trực tiếp từ XML)

1. **Dịch sai tên Thiên Can, Địa Chi và thuật ngữ cốt lõi do đồng hình chữ Hán:**
   - Trong `khi the luu thong.docx`:
     - `己` (*Kỷ*) bị máy dịch thành **`mình`** (`己` = bản thân): `"Đinh mình giáp ất / Mão dậu thân tị"`, `"mão mộc -> đinh hỏa -> mình thổ -> dậu kim"` (`Bính mình giáp mình`).
     - `未` (*Mùi*) bị dịch thành **`chưa`** (`未` = vị/chưa): bảng tra 10 Can của Hồng Diễm Sát bị in thành `"ngọ ngọ dần chưa thần thần tuất dậu tử thân"` — **cả Mùi (`未` → `chưa`), Thìn (`辰` → `thần`), và Tý (`子` → `tử`) đều bị biến dạng thành từ khác!** Lỗi `"tọa chưa"` (`Đinh tọa chưa vào đến Thìn`) cũng xuất hiện trong `Manh phái sơ , Trung, Cao cấp mệnh lý học.docx`.
     - `紅艷煞` (*Hồng Diễm Sát*) bị dịch đen thành **`đỏ tươi sát` (`7` lần)**; `命理` (*mệnh lý*) bị dịch thành **`mệnh để ý` (`2` lần)** (`"[2] mệnh để ý một thế hệ người khổng lồ"`); `年干星系` (*tinh hệ theo thiên can năm*) bị dịch thành **`năm làm tinh hệ`** (`干` = can/làm).
   - Trong `Bát tự trân bảo giảng nghĩa.docx` & `Manh phái`: `土` bị nhận diện nhầm thành `士` (`"ngậm Mậu sĩ thê tinh"`, `"Nhìn như sĩ (chỉ Thìn và Tuất)"` — còn lưu nguyên ở [SOURCE_REAUDIT.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/evidence/SOURCE_REAUDIT.md#L763) và [SOURCE_E_CROSS_AUDIT.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/evidence/SOURCE_E_CROSS_AUDIT.md#L117)); `例` (*ví dụ / lệ*) bị máy convert thành **`Lễ`** (`"Lễ 1: 1, Kết hôn ứng kỳ"`, `"MP Lễ 2"`).

2. **Giữ nguyên trợ từ `"đích"` (`的`), đảo ngữ Hán và từ vựng dịch từng chữ:**
   - Trong `khi the luu thong.docx` (`5.608` ký tự nhưng có tới **`49` lần chữ `"đích"`**): `"có một chân chính rất nhanh chuẩn xác đích bí quyết chính là khí thế lưu thông"`, `"tuyệt đỉnh thông minh đích bát tự"`, `"có thể cho đối phương đích dọa nhảy dựng"`.
   - Trong `Manh phái` & `Lục thân cao cấp diện thụ.docx`: `"cung đem tinh bao tại bên trong"`, `"lộc trên đầu mang quan là đương không được quan"`, `"hài tử"`, `"tại cục trong"`, `"Địa Chi năng lượng đại"`.

3. **Truyền thẳng sang `evidence/` rồi thấm vào `co_so_tri_thuc/` và `co_so_the.json`:**
   - Toàn bộ `9/9` tệp `engine/bat_tu/evidence/SOURCE_*.md` giữ nguyên văn bản QuickViet đó làm nguồn trích: ví dụ [SOURCE_REAUDIT.md:811, 823](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/evidence/SOURCE_REAUDIT.md#L811-L823) viết `"Ở rất nhanh đoạn bí quyết trung giảng quá, tử ngọ mão dậu nhiều đích nhân hoa đào hương vị trọng. Sẽ có người theo ta complain nói..."`, `"Nơi này sở giảng đích đông đông..."`; [SOURCE_B_PHASE2.md:334](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/evidence/SOURCE_B_PHASE2.md#L334) viết `"khi phụ nhìn... thân khi cha ghẻ"` (`当` bị dịch nhầm thành `"khi"`).
   - Chính từ tệp Manh phái convert máy (`81` lần `"làm công"`), thuật ngữ **`做功` (*tố công* — phát huy tác dụng, tương tác tạo thành quả trong cục)** đã bị dịch cứng thành **`"làm công"`** rồi đi thẳng vào [references/11_MANH_PHAI_TO_CONG_KHACH_CHU.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/references/11_MANH_PHAI_TO_CONG_KHACH_CHU.md) (`8` lần), `co_so_tri_thuc/04` (`11` lần) và `10` (`7` lần), `co_so_the.json` (`11` thẻ `HV`/`NG`), dù ngay trong [domains/03_NGHE_TAI_QUY_MO.md:26](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/domains/03_NGHE_TAI_QUY_MO.md#L26) người ta có phân biệt `"tên cách làm công không phải tên nghề"`. Với bất kỳ mô hình AI hay người Việt nào đọc lướt, `"làm công"` gợi ngay nghĩa **đi làm thuê ăn lương**, dễ làm đảo ngược hoàn toàn bản chất lá số của người tự chủ hoặc làm quản lý!

---

## 3. Giải phẫu 7 Nhóm bệnh ngôn ngữ trong Skill & Tri thức Bát Tự

### Nhóm 1 — Đứt gãy tương quan ngữ nghĩa giữa hai mệnh đề ("lỗi mắm tôm đặt cạnh bánh chưng")

- **Bản chất:** Trong cổ thư, hình tượng tự nhiên (cây cối, ánh nắng, kim loại, đất ẩm) được dùng như **ngôn ngữ quy ước cho tính chất ngũ hành**, rồi từ tính chất đó mới suy sang tâm tính và hành vi xã hội. Khi tài liệu trong skill viết tắt bước trung gian, nó ghép thẳng **vật tượng/thời tiết** làm nguyên nhân sinh ra **nét tâm lý hoặc năng lực nghề nghiệp hiện đại**.
- **Vị trí điển hình:**
  - [THE_R12.md:72](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/THE_R12.md#L72) (`CC-09`): từ `"Mộc sinh mùa hạ dụng Tài, hỏa nóng thổ khô"` nhảy thẳng sang `"hợp nghề nặng tính hành động, kỷ luật"`.
  - [THE_R12.md:187](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/THE_R12.md#L187) (`MT-02`): gán trực tiếp hành với cảnh quan gây mệt (`"Kim là đô thị khô ráo, gọn gàng, nhiều máy móc"`).
  - [BANG_TRA_120_DIEU_HAU.csv:52, 75, 84, 100](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/rules/dung_than/BANG_TRA_120_DIEU_HAU.csv#L52): `"làm đất nghẽn tắc, u mê cố chấp"`, `"hợp trói Canh kim làm mất chí khí"`, `"băng tuyết dập tắt hy vọng"`, `"chôn vùi trí tuệ"`.
  - [co_so_the.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/co_so_the.json) (`TT-05`, `TI-02`, `HN-14`): giữ ẩn dụ dòng nước chảy `"một khi đã đi thì khó lùi"` kẹp giữa câu tính cách (`TT-05`); nhảy từ `"chuyện tiền và chuyện vợ dễ kéo nhau thành gánh nặng"` (`HN-14`) mà thiếu cơ chế tâm lý.
  - [08_SUC_KHOE_VA_BANG_KIEM_TT02.md:30–32](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/goi_bat_tu/2_co_so_tri_thuc/08_SUC_KHOE_VA_BANG_KIEM_TT02.md#L30-L32): trộn lẫn tên cơ quan (`gan mật, tim mạch`) với biểu hiện thói quen (`ăn uống thất thường`) trong cùng một cột diễn đạt.
- **Ví dụ `Trước → Sau`:**
  - *Trước (lối nhảy cóc từ bảng điều hầu/nháp):* `"Ánh nắng đầu hạ giúp chất kim thêm rèn giũa, tạo nên gu thẩm mỹ và sự nhạy bén tiền bạc."` *(Vế đầu nói nắng và kim loại, vế sau nhảy sang gu thẩm mỹ và tiền bạc — không có liên hệ nhân quả nào trong đời sống).*
  - *Sau (tách 2 tầng, có cầu nối tâm lý):* `"Sinh vào đầu hạ là giai đoạn nhịp sống sôi động và nhiều áp lực cạnh tranh. Nhờ tính cách kỷ luật và biết tiết chế, bạn giữ được sự tinh tế trong lựa chọn và tỉnh táo khi tính toán lợi ích."`

### Nhóm 2 — Dịch đen khí hậu Ngũ hành trái tự nhiên và trải nghiệm người Việt

- **Bản chất:** Bát Tự dùng 12 địa chi đại diện cho tiết khí nông lịch vùng Hoàng Hà. Tháng Hợi, Tý, Sửu là **lập đông – đại hàn**: nhiệt độ hạ xuống, hơi ẩm lắng lại, vạn vật thu tàng nên quy về **hành Thủy ở trạng thái lạnh và tĩnh**. Nhưng [BANG_TRA_120_DIEU_HAU.csv](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/rules/dung_than/BANG_TRA_120_DIEU_HAU.csv) có tới **`50/120` dòng** phóng đại thành cảnh băng hà hoặc lũ lụt:
  - Tháng Hợi: `"tạo thành biển băng trôi dạt"` (`DH-010`), `"ngăn đại hồng thủy"` (`DH-106`), `"sóng lớn dập lửa, bần hàn chết trôi"` (`DH-034`), `"nước lụt cuốn trôi ruộng đồng"` (`DH-070`), `"lũ lụt giá buốt"` (`DH-118`).
  - Tháng Tý: `"tuyết rơi chết cóng"` (`DH-023`), `"mặt đất đóng băng"` (`DH-059`).
  - Tháng Sửu trộn đặc trưng miền Bắc: `"mưa phùn nồm lạnh buốt"` (`DH-024`).
  - Tháng Thân (đầu thu): `"gây lũ lụt kinh hoàng"` (`DH-103`).
- **Hệ quả:** Khi người viết hoặc AI tra bảng này cho người sinh tháng Hợi/Tý, văn bản biến thành *"đầu đông dòng nước lớn đổ về"*, gây phản cảm về mặt thường thức khí hậu ngay lập tức.
- **Ví dụ `Trước → Sau`:**
  - *Trước:* `"Sinh vào tháng Hợi, dòng nước lớn đầu đông đổ về làm tắt bớt sự ấm áp."`
  - *Sau:* `"Bạn sinh vào tiết đầu đông, lúc không khí dịu lạnh và mọi thứ có xu hướng lắng lại để thu vén vào bên trong. Nếu giữ thói quen cởi mở và chủ động hơn với người xung quanh, bạn sẽ tránh được cảm giác khép kín."`

### Nhóm 3 — Tự mâu thuẫn & Ẩn dụ cơ học "đường ống dẫn khí" ép cứng trong Schema

- **Bản chất:** Tài liệu hướng dẫn viết văn [engine/07_VIET_TIENG_VIET.md:20](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/engine/07_VIET_TIENG_VIET.md#L20) và [domains/01_BAN_THE_HOC.md:44](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/domains/01_BAN_THE_HOC.md#L44) viết rất đúng quy tắc: cấm đặt chữ riêng kiểu `"sức"`, `"gốc"`, `"nhịp"`, `"nguồn nuôi dưỡng"`, `"lộ ra"`, `"chạm vào"`, cấm ẩn dụ `"ngọn đèn"`, `"ngọn lửa"`. Thế nhưng các tài liệu thiết kế dàn ý và script kiểm tra lại **ép ngược lại**:
  - [engine/02_LUAN_VA_PHIEU_LUAN.md:84, 89–92, 104, 119](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/engine/02_LUAN_VA_PHIEU_LUAN.md#L84-L119) và [kiem_phieu.py:131–164, 276, 319](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/kiem_phieu.py#L131-L164) bắt buộc xuất hiện nguyên văn các trường: `dòng khí`, `đầu ra`, `xả khí vượng`, `Bộ máy lá số`, `Nút thắt thiên can`, `Trục địa chi`, `nhịp:`, `cửa sổ:`.
  - [domains/01..09](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/domains/01_BAN_THE_HOC.md#L24-L31) lặp đi lặp lại hình ảnh thủy lực/máy móc: `"đường sinh"`, `"cục bị tắc"`, `"làm đứt đường học"`, `"mất đường lưu thông"`, `"vận dụng thần là hai lớp cùng chiều"`, `"mức vận hành"`.
  - **Mâu thuẫn đối đầu trực diện trong rule kiểm tra:** `07:65` đưa `"ý chí kiên định"` làm câu mẫu **đã sửa chuẩn**, `07:22` và `domains/06:31` đưa `"khám định kỳ"` vào **vốn từ chuẩn**, nhưng `kiem_phieu.py:29–32` lại liệt kê cả hai cụm này vào danh sách `DAI_TRA` bị **báo lỗi bắt sửa**! Tương tự `02:147` dùng ví dụ `"như ánh mặt trời... như ngọn đèn"` trong khi `07:12` và `kiem_bai.py:61–62` cấm `"ngọn đèn"`, `"ngọn lửa"`; `06:58` đặt tiêu đề Chương 9 có `"và trách nhiệm"` nhưng `kiem_bai.py:40` lại thiếu 3 chữ này.
- **Hệ quả:** Khung thủy lực từ Phiếu luận rò thẳng ra bài mẫu web [bai_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/bai_luan.md) với mật độ cao (`9` lần `"nhịp"`, `"đi qua đầu ra sản phẩm cụ thể"`, `"mở khóa đường làm việc"`, `"sụp sức"`).

### Nhóm 4 — Câu nén cụt, đơn tiết hóa, thiếu chủ ngữ/tân ngữ trong `150` thẻ `co_so_the.json`

- **Bản chất:** Kiểm kê toàn bộ `150` thẻ trong [co_so_the.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/co_so_the.json) (được xuất ra bảng `"Lời đời thường"` của [THE_R12.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/knowledge/THE_R12.md)) cho thấy **`137/150` thẻ (91,3%)** chưa đạt mức câu tiếng Việt hoàn chỉnh:
  - **`94` thẻ** thiếu chủ ngữ, thiếu tân ngữ hoặc dùng động từ/tính từ treo (`TT-03`: `"dễ bùng"`, `TT-11`: `"cởi mở, thẳng thắn, sáng ý"`, `CC-16`: `"tự làm ra rồi bán"`, `SK-05`: `"mệt vặt, đến rồi đi"`).
  - **`38` thẻ** dùng cụm từ đơn tiết hoặc nén chữ tối nghĩa kiểu tốc ký: `"tiền đến kín"` (`TI-06`), `"vị thế kín"` (`VT-05`), `"tiền và vị trí nâng nhau"` (`VT-04`), `"cọ xát quyền quyết"` (`HN-03`), `"quan hệ có điểm cọ rõ; mức nặng nhẹ theo mức phá"` (`HN-05`), `"chỗ làm mình thêm bị trói"` (`TI-16`), `"cứng và gấp khi bị cản"` (`TT-06`), `"ý rất chắc"` (`TT-05`), `"nền học, nền uy tín"` (`TI-15`).
  - **`78` thẻ** ghép các vế bằng dấu chấm phẩy `;` thay cho liên từ mạch lạc, kéo độ dài trung bình xuống còn **`11,5` chữ/thẻ**.
  - **`16` thẻ** để rỗng hoặc chứa ghi chú kỹ thuật (`TT-13..17`, `K1`, `T1..T6`, `SK-03..04`), dù `co_so_the.json` vẫn giữ dòng ghi chú *"không phải lời viết sẵn"*, nhưng nhãn cột `"Lời đời thường"` ở `THE_R12.md` khiến người đọc và AI ngầm coi đó là mẫu diễn đạt chuẩn.
- **Ví dụ `Trước → Sau`:**
  - *Trước (`VT-04`):* `"tiền và vị trí nâng nhau"`
  - *Sau:* `"Thu nhập và vị thế công việc của bạn thường hỗ trợ lẫn nhau: có nguồn lực thì vị trí càng vững, mà khi lên vị trí cao thì thu nhập cũng theo đó tăng theo."`
  - *Trước (`TT-06`):* `"cứng và gấp khi bị cản, dễ nói hoặc làm quá tay; về sau thường tự thấy mình đã đi quá."`
  - *Sau:* `"Khi gặp trở ngại, bạn hay phản ứng cứng rắn và vội vàng, nên dễ nói hoặc làm quá mức cần thiết. Lúc nguôi lại, chính bạn thường nhận ra mình đã đi hơi xa."`

### Nhóm 5 — Cú pháp dịch ngược tiếng Anh (Anglicisms / Calques) của Claude

Mặc dù `KHO_MAU_SUA_VAN_2026-11-23.md` đã ghi nhận `170` chỗ sửa của bạn từ ngày 23/11, các cấu trúc dịch ngược từ tiếng Anh vẫn tồn tại dày đặc trong tầng lý thuyết và phiếu mẫu của `R12.3`:

| Cụm / Cấu trúc calque | Nguồn gốc tiếng Anh / Hán | Vị trí còn sót trong `R12.3` | Cách thay thế chuẩn tiếng Việt |
|---|---|---|---|
| `"gia đình gốc"` | *family of origin* / `原生家庭` | `co_so_the.json` (`GD-01`), `domains/02:21`, `co_so_tri_thuc/02, 07`, `phieu_luan.md:20, 39` | `gia đình bên cha mẹ`, `nền tảng gia đình từ nhỏ` |
| `"cửa sổ tháng"`, `"cửa sổ ứng kỳ"` | *month window / time window* | `engine/02:119`, `engine/03:15`, `engine/06:74`, `bai_luan.md:156, 176` | `giai đoạn đáng chú ý trong tháng`, `khoảng thời gian từ... đến...` |
| `"đặt lên bàn"` | *put on the table* | `engine/06:72`, `XAU_CHUOI:68`, `co_so_tri_thuc/07`, `bai_luan.md:96, 183` | `được tính tới nghiêm túc`, `bước vào giai đoạn bàn tính chuyện gắn bó` |
| `"chạm chuyện..."`, `"chạm sao"`, `"các chương nó chạm"` | *touch upon / hit* | `co_so_the.json` (`TY-01, 02`), `engine/03:27, 38`, `bai_luan.md:96, 164` | `tác động tới`, `khơi lại`, `bắt đầu có chuyện...` |
| `"không tự là..."`, `"chưa tự là..."` | *does not automatically mean* | `domains/02:25`, `domains/09:16`, `references/16:17` | `không đồng nghĩa với`, `chưa chắc đã thành` |
| `"bỏ bớt sự an toàn"`, `"đi qua thủ tục"`, `"được thể hiện ra"` | *let go of safety*, *go through procedures*, *be manifested* | `co_so_the.json` (`TI-02`, `PL-03`, `CC-04`) | `dám bước ra khỏi vùng quen thuộc`, `làm việc bài bản theo quy trình`, `phát huy rõ` |
| Dấu phẩy trước liên từ (`", và"`, `", hoặc"`) | *Oxford comma* | `XAU_CHUOI:11`, `domains/01:24`, `co_so_tri_thuc/02, 13` | Bỏ dấu phẩy khi hai vế ngắn liền mạch ý |

### Nhóm 6 — Tiếng Việt pha tiếng Anh nháp (`references/14..19`) & Giọng kiếm hiệp (`BANG_TRA_120_DIEU_HAU.csv`)

1. **Tiếng Việt pha tiếng Anh nháp (pidgin):** [15_DUONG_GIAI_VA_PHAM_VI.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/references/15_DUONG_GIAI_VA_PHAM_VI.md#L3-L31) và [19_SUC_KHOE_THEO_BAT_TU.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/references/19_SUC_KHOE_THEO_BAT_TU.md#L1-L42) chêm dày đặc danh/động từ tiếng Anh vào giữa câu tiếng Việt: *"ráp cho chart mới"*, *"coherent unit thì dùng unit ấy"*, *"không đủ làm analogue"*, *"nếu có method/function và context phù hợp"*, *"dùng context để rerank manifestation"*, *"chưa cho phép đổi role để cứu lời cũ"*.
2. **Lỗi biên tập, viết tắt tối nghĩa và câu cụt:** [06_DIEU_HAU_120_THANG_CAN_CO_DIEU_KIEN.md:59](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/references/06_DIEU_HAU_120_THANG_CAN_CO_DIEU_KIEN.md#L59) lặp chữ **`"để khảo dị để khảo dị"`**; `15:11` viết tắt **`"nữ285"`**, **`"cửa tốt nghiệp"`** (*graduation gate*); `03:34, 111` cắt cụt tên trường phái thành **`"với Manh"`**; `16:7` lặp âm **`"ít cửa đưa đầu ra ra ngoài"`**; `16:39` gõ thiếu chữ **`"Phân [biệt] một nhận định..."`**; `05:23` vs `06:66` bất nhất `hỉ / hỷ`.
3. **Ngôn ngữ giật gân, kiếm hiệp, khẩu ngữ thô trong `BANG_TRA_120_DIEU_HAU.csv` (`55/120` dòng):** `"Bảo kê mạch nước"`, `"lò bát quái thiêu cháy rụi"` (`DH-005`), `"Cặp đôi cứu mệnh"` (`DH-020`), `"Tối cao Thần Cứu Mệnh"` (`DH-011`), `"làm dơ bẩn hoa"` (`DH-014`), `"biến Đinh thành kẻ hầu bàn"` (`DH-040`), `"củi đốt lò nung nghìn độ"` (`DH-079`), `"hỗ trợ quang hợp"` (`DH-110`), `"đồng đội trợ thân"` (`DH-100`), `"thiêu rụi càn khôn"` (`DH-053`).

### Nhóm 7 — Chuỗi tiếng Việt kỹ thuật từ `phieu_may.py` và vết rò trong `bai_luan.md`

- Trong [phieu_may.py:123, 128](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/phieu_may.py#L123-L128): ghép chuỗi ngược trật tự tiếng Việt kiểu `f"{v} {l} {x}"` → `"năm can Giáp"`, `"ngày tàng Ngọ/Đinh"`; và tại dòng 128 ghép `f"ở trụ {d['vi_tri']}"` khi `mien_khac.py:20` trả về `vi_tri = 'năm Bính Ngọ'`, sinh ra chuỗi lỗi ngữ pháp **`"ở trụ năm Bính Ngọ"`**. Trong [kiem_nen.py:60](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/r12/kiem_nen.py#L60) dùng cấu trúc lượng từ gượng `"trải từ bốn hành hoặc dụng thần ở từ năm ô"`.
- Trong [web/src/du-lieu/bat-tu-mau/bai_luan.md](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau/bai_luan.md) (bài mẫu R12.3 hiện đang hiển thị trên trang web) vẫn còn nhiều dấu vết từ các bệnh trên: `"nhịp"` (`9` chỗ: `"nhịp việc dồn dập"`, `"nhịp tích tụ nền tảng dày chắc"`), `"cố vấn chuyên môn"` (dòng 114 — phạm quy tắc cấm của `domains/05:36`), `"Cửa sổ đáng lưu ý đầu tiên"` (dòng 156, 176), `"đưa chuyện tình cảm lên bàn nghiêm túc"` (dòng 96, 183), `"sụp sức"` (dòng 119), `"đội nón ra đi"` (dòng 81 — bông đùa lệch giọng), `"thế đối xung ở đầu cuối đời sống quay trở lại mạnh mẽ nhất trong vòng năm năm"` (dòng 174), `"mạch tư duy lại thông suốt trở lại... nảy sinh thêm ý tưởng phát triển thêm"` (dòng 166).

---

## 4. Bộ 4 Quy tắc Kiểm soát Cầu nối (từ Lý thuyết Bát Tự sang Câu tiếng Việt dễ hiểu)

Để bảo đảm **mệnh lý đúng nhưng viết ra phải thuận tai, dễ hiểu và đúng lẽ thường** (áp dụng cho cả bộ luận nền `WP8.2` lẫn bản chỉnh lý skill `R12.4`), mọi câu văn viết cho người đọc đều phải đi qua **4 chốt chặn sau**:

1. **Quy tắc Tách tầng `Vật tượng → Tính chất tâm lý → Hành vi đời sống`:**
   - Vật tượng tự nhiên (*cây cối, ngọn lửa, mặt đất, kim loại, tiết khí*) chỉ được đứng ở câu mở đầu độc lập để tạo không khí, hoặc dùng như một thành ngữ đã quen tai.
   - Khi chuyển sang **tính cách, công việc, tiền bạc, tình cảm**, bắt buộc phải đi qua **tính chất tâm lý/năng lực trung gian** và đặt **chủ ngữ là con người (`"Bạn"`)**. Cấm nối nhân quả trực tiếp kiểu `Thời tiết / Ngũ hành → Năng lực xã hội` (như *"nắng hạ tạo gu thẩm mỹ"*, *"băng tuyết dập hy vọng"*).
2. **Quy tắc Khí hậu thực tế thay cho Ngũ hành cơ giới:**
   - Diễn giải mùa sinh theo trải nghiệm thời tiết bình thường và nhịp sống đi kèm (*đầu xuân ấm dần và giàu sức sống, giữa hạ sôi động và dễ nóng nảy, đầu thu mát mẻ và chững lại, đầu đông dịu lạnh và thu vào bên trong*), tuyệt đối không dịch đen Thủy mùa đông thành *"nước lớn, lũ lụt, ngập úng"* hay Kim mùa thu thành *"dao kiếm cắt gọt"*.
   - Điều Hầu cũng giải nghĩa sang **trạng thái điều tiết tâm tính** (cần sự điềm tĩnh để hạ hỏa, hoặc cần sự cởi mở ấm áp để bớt khép kín), không biến thành lời khuyên uống nước hay sưởi ấm vật lý.
3. **Quy tắc Đầy đủ Cấu trúc `Chủ – Vị – Bổ ngữ` và Giải mã Nén chữ:**
   - Không dùng các ghi chú cụt của `co_so_the.json` làm câu viết. Mọi động từ chỉ trạng thái hoặc biến đổi (*bùng phát, cản trở, nâng đỡ, va chạm, chia sẻ, quyết định*) bắt buộc phải gọi rõ **ai tác động lên ai**, hoặc **cái gì tăng/giảm đối với việc gì** (tránh tuyệt đối `"dễ bùng"`, `"tiền đến kín"`, `"vị thế kín"`, `"chia phần"`).
4. **Quy tắc Thuần hóa Thuật ngữ 3 tầng (Cấm rò thuật ngữ dịch máy & ống nước):**
   - Trong tài liệu hướng dẫn và văn bản cuối, thay toàn bộ nhóm từ dịch máy Hán–Việt (`"làm công"`, `"gia đình gốc"`, `"hư thấu"`, `"chủ vị"`, `"đặt lên bàn"`, `"cửa sổ"`, `"dòng khí"`, `"xả khí"`, `"đầu ra"`, `"nút thắt"`) bằng **Thuật ngữ kỹ thuật nội bộ chuẩn** (khi lập phiếu) và **Diễn đạt đời thường chuẩn** (khi viết bài cho người đọc) theo Bảng 5 dưới đây.

---

## 5. Bảng Từ điển Chuẩn hóa 3 tầng (45 mục cốt lõi)

| Nhóm | Từ gốc / Từ đang lỗi trong nguồn & skill | Thuật ngữ kỹ thuật nội bộ chuẩn (Phiếu / Luật) | Cách diễn đạt tiếng Việt tự nhiên cho người đọc |
|---|---|---|---|
| **Ngũ hành & Khí hậu** | `mình thổ` (`khi the luu thong.docx`) | Hành `Kỷ Thổ` | *(Không nêu tên can)*; người trầm ổn, chắc chắn, thiên về chăm chút thực tế |
| **Ngũ hành & Khí hậu** | `tọa chưa` (`Manh phái.docx`) | Tọa chi `Mùi` | *(Giữ trong phần lập trụ kỹ thuật; không đọc thành chữ "chưa")* |
| **Ngũ hành & Khí hậu** | `dòng nước lớn đầu đông`, `đại hồng thủy`, `tuyết rơi chết cóng` (`BANG_TRA_120_DIEU_HAU`) | Thủy khí mùa đông vượng, hàn lạnh | Tiết đầu đông hoặc giữa đông mát lạnh, mọi thứ có xu hướng lắng lại và thu về chiều sâu |
| **Ngũ hành & Khí hậu** | `lò bát quái thiêu cháy rụi`, `hoang mạc khô cằn` (`BANG_TRA_120_DIEU_HAU`) | Hỏa Thổ táo nhiệt, thiếu Thủy điều tiết | Giai đoạn nhiều nhiệt huyết nhưng dễ vội, dễ nóng nảy, cần thêm sự điềm tĩnh để giữ nhịp |
| **Ngũ hành & Khí hậu** | `khí sắc bén đầu thu`, `nâng đỡ nét sáng sủa` | Kim khí mùa thu thịnh, khí thanh tụ | Sang thu nhịp sống chững lại, bạn dễ có xu hướng gọn gàng, rạch ròi và giữ nguyên tắc |
| **Ngũ hành & Khí hậu** | `Điều hầu (Cần Thủy/Hỏa)` | Điều hòa hàn/táo theo mùa sinh | Điểm giúp tâm tính bạn cân bằng hơn: bớt nóng vội (nếu thiên táo nhiệt) hoặc bớt dè dặt, khép kín (nếu thiên hàn) |
| **Thân & Khí thế** | `dòng khí chảy về đâu`, `đầu ra`, `xả khí vượng` (`engine/02`, `domains/03`) | Chiều sinh tiết của hành vượng (nguyên lưu / thực thương) | Cách bạn chuyển hóa năng lượng và năng lực thành kết quả thực tế (làm việc, nói năng, sáng tạo) |
| **Thân & Khí thế** | `Bộ máy lá số`, `Nút thắt thiên can`, `Trục địa chi` (`engine/02`) | Cấu trúc tương tác chính; Điểm xung khắc Can; Điểm tựa Chi | Cơ chế vận hành chính của lá số; Chỗ dễ giằng co trong cách nghĩ; Nền tảng hoàn cảnh và quan hệ thực tế |
| **Thân & Khí thế** | `mức vận hành`, `cục bị tắc`, `mất đường lưu thông` (`domains/01, 06`) | Trạng thái sinh hóa bị cản trở | Dễ gặp lúc bị chững lại, bỏ dở hoặc bức bối vì không có chỗ dùng hết khả năng của mình |
| **Thân & Khí thế** | `cứng và gấp khi bị cản`, `dễ bùng` (`co_so_the` `TT-03, TT-06`) | Phản ứng mạnh khi bị chế/xung | Khi gặp ngăn trở hoặc áp lực bất ngờ, bạn dễ phản ứng nóng vội, nói hoặc làm hơi quá tay |
| **Thân & Khí thế** | `một khi đã đi thì khó lùi`, `ý rất chắc` (`TT-05`) | Thủy vượng có tiết, ngoại nhu nội cương | Bề ngoài mềm mỏng, dễ chịu, nhưng một khi đã chọn hướng nào thì rất quyết tâm, ít đổi ý giữa chừng |
| **Thân & Khí thế** | `lộ ra`, `chưa lộ ra`, `thấu can` (`engine/07`, `KHO_MAU`) | Thấu xuất thiên can / ẩn tàng địa chi | Tính cách hoặc năng lực thể hiện rõ ra ngoài cho người khác thấy / giữ kín bên trong, ít phô bày |
| **Thập thần** | `thứ nuôi dưỡng bạn`, `chỗ dựa nguồn nuôi` (`KHO_MAU`, `07`) | Ấn thụ (Chính Ấn, Thiên Ấn) | Nền tảng kiến thức, chỗ dựa tinh thần, sự che chở từ gia đình hoặc người đi trước |
| **Thập thần** | `người cùng cấp`, `chia phần`, `giữ phần` (`KHO_MAU`, `AE-02`) | Tỷ Kiên, Kiếp Tài (đồng nghiệp, cộng sự, đối thủ) | Người đồng trang lứa, bạn bè, cộng sự; chuyện dễ cạnh tranh quyền lợi hoặc phải chia sẻ thành quả |
| **Thập thần** | `vật làm ra bằng tay`, `tạo hình` (`domains/03`, `co_so_tri_thuc/02`) | Thực Thần, Thương Quan (sinh xuất) | Óc sáng tạo, khả năng diễn đạt, tay nghề chuyên môn và việc tạo ra sản phẩm, dịch vụ cụ thể |
| **Thập thần** | `chỗ quản được`, `gánh tài`, `tiền có gốc` (`KHO_MAU`, `CC-03`) | Tài tinh và năng lực đảm đương của Nhật chủ | Khả năng kiếm tiền, giữ tiền và xoay xở nguồn lực tương xứng với sức chịu đựng của bản thân |
| **Thập thần** | `rèn khuôn khổ`, `vướng bộ máy` (`CC-13`, `phieu_luan`) | Chính Quan, Thất Sát (quy tắc, tổ chức, áp lực) | Môi trường kỷ luật, vai trò quản lý, quy định công việc và áp lực trách nhiệm từ cấp trên |
| **Manh phái** | `làm công`, `cách làm công` (`Manh phái`, `co_so_the`, `domains/03`) | Cơ chế `tố công` (tương tác sinh/chế/hợp tạo thành quả) | Cách bạn bỏ công sức và vận dụng hoàn cảnh để tạo ra giá trị hoặc thành tựu thật sự |
| **Manh phái** | `chủ vị`, `tân vị`, `khách chủ` (`Manh phái`, `engine/02`) | Cung vị bản thân (Nhật–Thời) và hoàn cảnh ngoài (Niên–Nguyệt) | Phần việc thuộc quyền tự chủ của bạn so với nguồn lực, quy mô hoặc người bên ngoài |
| **Manh phái** | `hư thấu` (`Manh phái`, `THE_R12`) | Can lộ không gốc ở Địa chi | Năng lực hoặc danh tiếng thể hiện ở bề nổi, dễ có tiếng hoặc có ý tưởng nhưng thiếu nền thực tế giữ lâu |
| **Manh phái** | `mang tượng` (`Manh phái`, `evidence`) | `Đới tượng` (Can Chi cùng trụ hoặc liên kết mang chung một hình ảnh việc) | Một vị trí hoặc một người đồng thời gắn liền hai vai trò (ví dụ vừa là việc làm vừa là nguồn thu) |
| **Manh phái** | `nội thực thần` (`THE_R12` `NG-01`) | Thực Thần ở chi chủ vị tham gia tương tác | Kiểu làm việc âm thầm phía sau, điều phối hoặc quản trị nội bộ thay vì đứng mũi chịu sào ngoài mặt |
| **Manh phái** | `mở khố`, `bung kho` (`engine/03`, `TI-06`) | Xung mở Mộ/Khố | Thời điểm nguồn lực tích lũy lâu ngày có biến động lớn, vừa dễ thu khoản lớn vừa tốn chi sắp xếp |
| **Cách cục & Nghề** | `tối mỹ`, `thượng cách`, `nghề văn`, `chấp pháp` (`THE_R12`) | Cách cục thuần / Thiên hướng hành chính–chuyên môn / Pháp lý | Hướng nghề thuận lợi nhất; công việc văn phòng, chuyên môn, nghiên cứu hoặc làm theo quy trình, pháp luật |
| **Cách cục & Nghề** | `tạo giá trị thông qua đầu ra` (`domains/03`, `bai_luan`) | Sản phẩm/kết quả công việc | Tạo thu nhập trực tiếp từ sản phẩm, dịch vụ hoặc kết quả công việc đo được |
| **Cách cục & Nghề** | `hết hợp` (`domains/03:30`) | Cách làm cũ không còn phù hợp | Phương pháp làm việc trước đây không còn hiệu quả khi bối cảnh hoặc giai đoạn mới thay đổi |
| **Cách cục & Nghề** | `tiền đến kín`, `vị thế kín` (`TI-06`, `VT-05`) | Tài cục ẩn / Quan cục ám | Nguồn thu đến kín đáo, ít phô trương; có thực quyền và sức ảnh hưởng ngầm lớn hơn chức danh trên giấy |
| **Cách cục & Nghề** | `tiền và vị trí nâng nhau` (`VT-04`) | Tài Quan tương hỗ | Thu nhập tốt giúp vị thế công việc vững hơn, và vị trí cao lại kéo theo nguồn thu ổn định hơn |
| **Quan hệ Can Chi** | `điểm cọ rõ`, `cọ xát quyền quyết`, `tín hiệu cọ` (`HN-03, HN-05`) | Trạng thái xung, hình, hại giữa các trụ | Điểm dễ va chạm quan điểm hoặc giằng co xem ai là người quyết định chính |
| **Quan hệ Can Chi** | `nằm trong thế khép kín`, `bị hợp trói` (`TY-05`, `phieu_luan`) | Chi hoặc can bị hợp giữ cố định | Mối quan hệ hoặc công việc cứ kéo dài lưng chừng, khó dứt khoát tiến thêm hay dừng lại |
| **Quan hệ Can Chi** | `đẩy sức ép vào đầu cuối` (`bai_luan`, `phieu_luan`) | Xung trục Năm–Giờ (Niên–Thời) | Sự giằng co giữa nền nếp gia đình, điểm xuất phát với định hướng riêng và hậu vận về sau |
| **Gia đình & Lục thân** | `gia đình gốc`, `nơi gốc` (`GD-01`, `DC-03`) | Gia đình bên cha mẹ / Quê quán xuất phát | Gia đình từ nhỏ, cha mẹ và những người lớn nâng đỡ mình lúc mới bắt đầu |
| **Gia đình & Lục thân** | `quan hệ ngang` (`domains/02:25`) | Quan hệ đồng hàng (anh chị em, bạn bè, đồng nghiệp) | Anh chị em trong nhà, bạn bè cùng lứa và đồng nghiệp ngang cấp |
| **Gia đình & Lục thân** | `chuyện chồng chính danh`, `đương trước kết hôn người yêu xem` (`KHO_MAU`, `tri_thuc/07`) | Phu tinh chính vị / Người yêu trước hôn nhân | Chuyện tình cảm chính thức, người bạn đời; người yêu trước khi kết hôn |
| **Gia đình & Lục thân** | `đời sống chung yên`, `lấn át nếu không để ý` (`HN-15, HN-16`) | Cung phối ngẫu an tĩnh / Nhật chủ vượng lấn phu tinh | Đời sống vợ chồng hòa thuận, ổn định; bản tính quyết đoán dễ vô tình lấn át bạn đời nếu thiếu lắng nghe |
| **Tình cảm & Giao tiếp** | `đặt lên bàn`, `đưa lên bàn nghiêm túc` (`engine/06`, `bai_luan`) | Bước vào giai đoạn tính chuyện rõ ràng | Thời điểm chuyện tình cảm được cân nhắc nghiêm túc để tính đường gắn bó lâu dài |
| **Tình cảm & Giao tiếp** | `chạm chuyện tình cảm`, `chạm cả người và đời sống chung` (`TY-01, TY-02`) | Động sao phối ngẫu / Động cung phối ngẫu | Giai đoạn dễ gặp người hợp ý, hoặc thúc đẩy chuyện chung sống, gắn kết sâu hơn |
| **Tình cảm & Giao tiếp** | `mò trăng đáy nước` (`THE_R12` `TY-08`) | Chính vị tự hợp kèm thiên tinh lộ | Kín đáo trong tình cảm, đặt tiêu chuẩn cao nên dễ chọn độc thân lâu cho tới khi gặp đúng người |
| **Vận trình & Thời gian** | `cửa sổ tháng`, `đoạn từ ngày...` (`engine/02, 03`, `bai_luan`) | Các mốc Lưu Nguyệt đáng lưu ý trong năm | Khoảng thời gian từ ngày... đến ngày... (nêu thẳng ngày dương lịch, không gọi là "cửa sổ" hay "đoạn") |
| **Vận trình & Thời gian** | `vận gỡ`, `vận kích` (`XAU_CHUOI`, `TT-12`) | Đại vận giải xung/hợp hoặc xung kích điểm nghẽn | Giai đoạn hoàn cảnh mở ra cơ hội tháo gỡ vướng mắc cũ / giai đoạn biến động mạnh gây nhiều áp lực |
| **Vận trình & Thời gian** | `mở hay chặn chữ đó`, `làm động chữ đó` (`engine/02`, `XAU_CHUOI`) | Đại vận / Lưu niên trợ hoặc chế đúng hành/cung | Thời vận tạo điều kiện thuận lợi để việc đó tiến triển, hoặc khiến vấn đề tích tụ bấy lâu bộc lộ rõ |
| **Vận trình & Thời gian** | `có mã`, `có tín hiệu đi xa, ra ngoài` (`DC-02, DC-05`) | Xuất hiện Dịch Mã / Động trụ giờ, trụ năm | Xu hướng hay phải di chuyển, đổi chỗ ở, đi công tác hoặc làm việc với môi trường bên ngoài |
| **Sức khỏe & Pháp lý** | `nhịp sinh học nhẹ bị ép lực`, `sụp sức` (`phieu_luan`, `bai_luan`) | Hành nhược bị khắc nhiều khi vận tăng áp | Thể trạng dễ xuống sức nhanh mỗi khi bạn làm việc quá tải kéo dài |
| **Sức khỏe & Pháp lý** | `mệt vặt, đến rồi đi` (`SK-05`) | Khách thần lộ can không gốc | Đôi lúc hay mệt vặt thoáng qua rồi tự hồi phục, ít khi thành bệnh kéo dài |
| **Sức khỏe & Pháp lý** | `đi qua thủ tục`, `người dẫn hiểu cách dạy hợp` (`PL-03`, `HV-06`) | Nắm quy trình quy định / Học qua thực hành có dẫn dắt | Rành quy trình giấy tờ và làm việc bài bản theo nguyên tắc; học nhanh hơn khi có người hướng dẫn đúng cách |

---

## 6. Đề xuất Lộ trình Xử lý & Quyết định chờ bạn chốt

Hiện tại `R12.3` đã khóa chuẩn hợp đồng tính toán (`bazi_calc.py` + `phieu_may.py` + `150` mã thẻ `id`), và bạn đang tạm dừng ở **cổng duyệt cuối `WP8.1`** (120 đoạn lõi `Nhật chủ × Nguyệt lệnh` vừa viết lại sạch sẽ, `lint_chu chan = 0`). Có **2 phần việc** cần tách bạch để xử lý dứt điểm tận gốc:

### Phần A — Cho Bộ luận nền không AI trên Web (`WP8.2` – `WP8.3`, sắp làm ngay)
- **Không phụ thuộc vào câu chữ lỗi trong `co_so_the.json` hay `BANG_TRA_120_DIEU_HAU.csv`.** Khi viết `6` tệp lời YAML của `WP8.2` (`do_manh`, `thap_than`, `quan_he`, `luc_than`, `than_sat`, `van_trinh`), chỉ dùng mã thẻ và điều kiện logic từ `co_so_the.json` để đảm bảo đúng chuyên môn, nhưng **100% câu chữ đời thường phải viết mới hoàn toàn** theo **4 Quy tắc Kiểm soát Cầu nối (Mục 4) + Bảng Từ điển Chuẩn hóa 3 tầng (Mục 5) + `05_CHUAN_TIENG_VIET_VA_AUDIT.md`**.
- Giữ quy trình rà soát 2 lớp độc lập như bản viết lại `WP8.1` vừa qua trước khi ghép vào gói web.

### Phần B — Cho Gói Skill Bát Tự gốc (`build_R12.4` tại `BAT_TU_WORKSPACE`, phục vụ bài sâu AI `WP9` và dùng chung lâu dài)
Nếu làm đợt chỉnh ngôn ngữ `R12.4` (không đụng thuật toán `bazi_calc.py`, giữ nguyên hợp đồng dữ liệu `1.0`), danh sách **5 hạng mục** cần dọn gọn là:
1. **Viết lại trường `"loi"` (lời đời thường) của toàn bộ `150` thẻ trong `co_so_the.json`** cho đủ chủ ngữ–tân ngữ, xóa sạch chữ dịch máy (`làm công`, `gia đình gốc`, `chạm`, `tiền đến kín`, `cọ xát quyền quyết`), điền đầy đủ cho `16` thẻ đang bị bỏ trống/placeholder, rồi chạy `sinh_the_md.py` tái sinh `THE_R12.md`.
2. **Gỡ mâu thuẫn nội bộ giữa `engine/02, 03, 06`, `domains/01..09`, `kiem_phieu.py` và `engine/07_VIET_TIENG_VIET.md`:** thay khung thủy lực `"dòng khí / xả khí / đầu ra / nút thắt / Bộ máy lá số / cửa sổ / nhịp"` thành ngôn ngữ kỹ thuật sáng rõ; gỡ mâu thuẫn `"ý chí kiên định"` và `"khám định kỳ"` trong `kiem_phieu.py`; sửa bug ghép chuỗi `"ở trụ năm Bính Ngọ"` trong `phieu_may.py:128` và chuỗi ngược `"năm can Giáp"` tại dòng 123.
3. **Việt hóa hoàn toàn `references/14, 15, 16, 19` và sửa `co_so_tri_thuc/01..13`:** loại bỏ tiếng Anh chêm nháp (`chart`, `analogue`, `coherent unit`, `context`, `outcome`, `rerank`), sửa lỗi lặp `"để khảo dị để khảo dị"` (`references/06:59`), chuẩn hóa tham chiếu `F01/F02/F04` bị sai ở `co_so_tri_thuc/08:11, 13`, và thay thuật ngữ `"làm công"` thành `"tác công (tố công)"`.
4. **Biên tập lại cột diễn giải của `BANG_TRA_120_DIEU_HAU.csv`:** bỏ hoàn toàn giọng kiếm hiệp/cực đoan (`55` dòng) và cảnh bão tuyết/lũ lụt trái khí hậu (`50` dòng), thay bằng diễn giải điều tiết hàn–nhiệt – tính chất hành vi trung tính (giữ nguyên cột mã và trường `source_grade` để không làm mất dấu vết `SOURCE_PENDING`).
5. **Chuẩn hóa bản mẫu web (`web/src/du-lieu/bat-tu-mau/bai_luan.md` và `phieu_luan.md`):** biên tập lại những câu còn sót `"nhịp"`, `"Cửa sổ"`, `"lên bàn"`, `"cố vấn"`, `"sụp sức"`, `"đội nón ra đi"`.

### Cần bạn quyết định thứ tự thực hiện (2 lựa chọn)

- **Lựa chọn 1 (Đề xuất):** Dọn sạch ngôn ngữ gốc thành **`R12.4`** tại `BAT_TU_WORKSPACE` và phát hành sang `engine/bat_tu/` trước (chỉ sửa văn bản, sửa 2 bug chuỗi nhỏ ở `phieu_may.py`, không đổi logic tính toán hay schema JSON của `bazi_calc.py`), rồi mới viết tiếp `WP8.2`–`WP8.3`. Cách này giúp toàn bộ kho từ nguồn tri thức tới bài nền web và bài mẫu R12 dùng chung **một hệ ngôn ngữ chuẩn duy nhất**, không còn bị kéo lệch khi tham chiếu chéo.
- **Lựa chọn 2:** Mở `WP8.2`–`WP8.3` làm bài nền web ngay theo 4 quy tắc và Bảng Từ điển 3 tầng của báo cáo này (bỏ qua lời cũ của `co_so_the.json` và `BANG_TRA_120_DIEU_HAU.csv`), và gom đợt nâng skill lên `R12.4` làm sau khi xong bài nền, ngay trước khi mở `WP9` (lớp luận sâu AI).
