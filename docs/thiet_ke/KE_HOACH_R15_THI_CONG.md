# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R15
## Đại Tu Ngôn Ngữ Tiếng Việt Cho Phần "Xem Ngay" Bát Tự (`luan/bat_tu/`, Tầng Ghép Python ↔ TypeScript, `KhungLuan.tsx` & Từ Điển Chạm)

> **R15 · ĐẠT (qua gói vá R15.1 · `2026-12-11 05:40 +07:00`):** Hoàn tất trọn vẹn 15A–15D và 12/12 hạng mục vá của [R15.1](KE_HOACH_R15_1_THI_CONG.md). Antigravity đã kiểm định độc lập 7/7 nhóm kiểm R15.1, `cham.py` 50/50×10, Python ↔ TypeScript 50/50 từng byte, đọc trực tiếp 5 bài HTML mẫu + 50 câu mới (tăng từ `4,08/5` lên `~4,65/5`) và kiểm đủ [28 ảnh r15_1/](anh_mau_lam_ngoc/r15_1/README.md). Chưa commit/gộp nhánh, chờ Vương Nguyễn chốt bước tiếp theo.

> **Vai trò thực thi:** **Codex / ChatGPT** thi công trọn vẹn gói `R15` trực tiếp trên nền `R14.1 ĐẠT` tại nhánh `redesign-lam-ngoc`. **Chưa commit hoặc gộp vào `main`.**
> **Vai trò kiểm định độc lập:** **Antigravity** kiểm tra lại toàn bộ mã nguồn, bộ kiểm khớp từng byte Python ↔ TypeScript (`50/50`), chấm độc lập mẫu 50 câu và đọc trực tiếp 5 bài mẫu HTML mới trước khi gửi Vương Nguyễn đọc thử và chốt.
> **Chỉ đạo trực tiếp của Vương Nguyễn (11/12/2026):**
> - Làm gói **`R15`** trước (ưu tiên nâng chất lượng đọc tiếng Việt của Bát Tự Xem ngay).
> - **Mở không gian cho Codex / ChatGPT tự tra cứu và làm giàu thêm các lớp nghĩa tiếng Việt** (chiều sâu tâm lý, cách hành xử, hoàn cảnh gia đình – công việc – tuổi tác thực tế), miễn giữ đúng lý pháp gốc, đúng giọng tiếng Việt chuẩn mực đã hiệu chuẩn và giữ chặt toàn bộ hợp đồng kỹ thuật.
>
> **Bất biến bắt buộc giữ (`docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` §6):**
> 1. **KHÔNG SỬA** bất kỳ tệp nào trong `engine/bat_tu/`, `goi_bat_tu/`, `luan/tu_vi/` hay `web/src/styles/` (trừ trường hợp kiểm tra không hồi quy; giao diện `R14.1` đã chốt đạt).
> 2. **KHÔNG ĐỤNG** 3 ca người thật tại `goi_bat_tu/3_ca_mau_R12.0/` — toàn bộ kiểm thử và bài mẫu chỉ dùng 50 lá số giả tại `luan/bat_tu/kiem/ca/la_so_gia_50.json` và lá số giả chuẩn `12/08/1994 07:20` nữ.
> 3. **KHÔNG VƯỢT PHẠM VI BÀI XEM NGAY (`docs/chuyen_giao/04_KIEN_TRUC_BO_LUAN.md` §5):** tuyệt đối không tự chốt `Dụng thần`, `Hỷ thần` / `Hỉ thần`, `Kỵ thần`; không phán cát/hung, hên/xui tuyệt đối theo vận; không chẩn tên bệnh cụ thể, không phán tuổi thọ, góa bụa, tù tội hay định kiến giới; tuyệt đối loại trừ 5 thẻ `TY-01`, `TY-02`, `TY-03`, `TY-04`, `TY-09`.
> 4. **KHÔNG PHÁ CÚ PHÁP YAML PHẲNG:** `luan/chung/lint_chu.py` dùng trình đọc tối giản `parse_simple_yaml` (thuần thư viện chuẩn Python). Mọi tệp YAML trong `luan/bat_tu/loi/` phải giữ đúng cấu trúc khóa/danh sách hiện có, chuỗi có dấu hai chấm (`:`) hoặc ký tự đặc biệt phải bọc trong ngoặc kép `"..."`, **không dùng cú pháp khối nhiều dòng `|` hoặc `>`**.
> 5. **ĐỒNG BỘ TỪNG BYTE PYTHON ↔ TYPESCRIPT:** `web/scripts/bat-tu/kiem_khop_luan.mjs` phải khớp chính xác **50/50 vector** và đạt `cham.py` **50/50 trên cả 10 tiêu chí**.

---

## 1. Không Gian Mở Để Tự Tra Cứu & Làm Giàu Lớp Nghĩa Tiếng Việt

Thay vì chỉ thay chữ máy móc trên bề mặt, gói `R15` cho phép và khuyến khích **Codex / ChatGPT chủ động tra cứu, đối chiếu lý pháp và làm sâu thêm tầng nghĩa tiếng Việt**:

### 1.1 Nguồn tri thức được phép đọc và tra cứu (chỉ đọc, không sửa)
- **Tài liệu nội bộ chuẩn hóa sẵn trong kho:**
  - `engine/bat_tu/knowledge/co_so_the.json` (150 thẻ lý pháp đã làm sạch ở R12.4 — trừ 5 thẻ `TY-01..04, TY-09`).
  - `goi_bat_tu/2_co_so_tri_thuc/` và `goi_bat_tu/1_skill_R12.5/` (đối chiếu gốc *Tử Bình Chân Thuyên*, *Uyên Hải Tử Bình*, *Tam Mệnh Thông Hội*, *Trích Thiên Tủy*, *Cùng Thông Bảo Giám* để nắm đúng tinh thần từng cặp Nhật Chủ × Nguyệt Lệnh, Thập Thần, cung vị và hình–xung–hợp–hại–phá).
  - `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md` (quy tắc diễn đạt, bảng thay từ, nội dung nhạy cảm, thang chấm `1–5`).
  - `luan/chung/vi_du_nguoi_dung.yaml` (các mẫu câu người dùng đã góp ý từ trước).
- **Mở rộng lớp nghĩa tiếng Việt:**
  - Được phép đối chiếu thêm cách diễn đạt đời sống, thành ngữ quen tai và từ vựng tâm lý – xã hội tiếng Việt hiện đại để làm rõ từng sắc thái: cách một người suy nghĩ trước khi quyết định, phản ứng khi gặp áp lực, lối ứng xử trong gia đình, cách tạo uy tín nghề nghiệp, thói quen quản lý tiền bạc, và những điểm dễ lệch cần tự cân bằng.
  - Được phép **tăng thêm số phương án diễn đạt (`loi` từ 1–2 lên 2–3 phương án khác góc nhìn và nhịp câu)** cho các mục dùng nhiều, và **bổ sung thêm mục biến thể độ tuổi cho bảng Đại vận** (`10 × 3 = 30` mục Đại vận) để bài đọc vừa sâu sắc vừa không lặp khuôn.

### 1.2 Sáu nguyên tắc giọng văn đã hiệu chuẩn trực tiếp theo Vương Nguyễn (bắt buộc tuân thủ)
1. **Chuẩn mực, nhã nhặn, rõ ý — không đẩy sang khẩu ngữ suồng sã:** tránh cả hai thái cực: không viết giọng nhân sự / dịch máy (*bấm nút chốt việc, nghiệm thu, tính thanh khoản, tích sản, bản mô tả công việc, có độ giữ lại khá tốt*), nhưng cũng **không dùng khẩu ngữ quá suồng sã** (*lì đòn, chùn tay, anh em một tiếng, rơi vãi, mải việc riêng*).
2. **Giữ trọn từ ghép song tiết bổ nghĩa cho nhau trong tiếng Việt:** không cắt cụt *yên ổn* thành *yên*, *hụt hẫng* thành *hẫng*, *chùn bước* thành *chùn*.
3. **Không cấm máy móc các cụm danh từ tiếng Việt hiện đại chuẩn xác:** các cụm như *tính liền mạch*, *chuyển giao giữa các giai đoạn*, *tính tự chủ công việc*, *sự cạnh tranh ngang hàng*, *nhu cầu kết nối lại* hoàn toàn tốt khi cả câu mạch lạc, đúng ngữ cảnh.
4. **Không lấy thời tiết hoặc vật chất làm nguyên nhân trực tiếp sinh ra tính cách xã hội:** tuyệt đối không viết kiểu *lò lửa đầu hè tôi rèn chất thép giúp bạn chín chắn*, *đất ẩm cuối xuân có mạch nước ngầm*, *nước đầu xuân tưới rừng cây*, *gió thu tạo gu thẩm mỹ*.
5. **Phá vỡ khuôn đúc lặp đều 100%:**
   - Trước R15: `100%` đoạn lõi (`120/120`) đúc đúng 4 câu (`92,5%` mở đầu bằng `"Bạn"`, `84,2%` kết câu bằng `"giúp ..."`), `100%` mục ở 5 kho bổ sung đúc đúng 2 câu theo khuôn `Nhận định → Lời khuyên`.
   - Mục tiêu R15: xoay nhịp đoạn linh hoạt (`2–4 câu` cho đoạn lõi; `1–3 câu` cho mục bổ sung), mở đầu đa dạng chủ ngữ tự nhiên (kéo tỷ lệ mở đầu `"Bạn"` ở `nhat_chu_nguyet_lenh.yaml` xuống **`<= 55%`** và tỷ lệ kết `"giúp ..."` xuống **`<= 35%`**), không biến mọi đoạn thành cẩm nang tự lực.
6. **Gắn ngữ nghĩa với đúng ngữ cảnh con người và độ tuổi:** tránh việc mọi lá số dù sinh năm 1959 hay 2005 đều đọc như nhân viên văn phòng; riêng Chương 10 phải tách nội dung theo đúng độ tuổi thực tế của từng Đại vận (`< 18`, `18–59`, `>= 60`).

### 1.3 Bảy mẫu chuẩn Trước → Sau do Vương Nguyễn trực tiếp hiệu chỉnh (10/12/2026)

> Dùng 7 mẫu dưới đây làm chuẩn giọng trực tiếp cho toàn bộ `R15` (đồng thời bổ sung đủ 7 mẫu này vào cuối tệp `luan/chung/vi_du_nguoi_dung.yaml` theo đúng quy định `05` mục 9).

| # | Vị trí | Nguyên văn trước R15 | Bản chuẩn theo Vương Nguyễn | Ghi chú rút ra |
|---|---|---|---|---|
| 1 | `nhat_chu_nguyet_lenh.yaml:1570` | *"Lò lửa đầu hè tôi rèn chất thép giúp bạn chín chắn sớm, có khát vọng vươn lên rõ ràng và khả năng chịu áp lực cực tốt."* | **"Bạn chín chắn sớm, có chí vươn lên và càng làm việc nặng càng bền bỉ, không dễ chùn bước."** | Bỏ ẩn dụ vật chất làm nguyên nhân; giữ *chùn bước*; không dùng *lì đòn*. |
| 2 | `quan_he.yaml:555` | *"Công sức bỏ ra cho nghề nghiệp có độ giữ lại khá tốt thành tài sản tích lũy và thành quả lâu bền ở tuổi trung niên."* | **"Bạn nhận được thành quả xứng đáng với công sức bỏ ra cho công việc, bước sang tuổi trung niên tích lũy tốt nên có của ăn của để."** | Bỏ cụm dịch máy *"có độ giữ lại khá tốt"*; dùng thành ngữ Việt quen tai *"có của ăn của để"*. |
| 3 | `do_manh.yaml:92` | *"Để hợp tác lâu dài êm thuận hơn, bạn chỉ cần mở thêm một bước hỏi ý kiến cộng sự trước khi bấm nút chốt việc."* | **"Để các hợp tác lâu dài thuận lợi, ít tranh chấp thì nên hỏi thêm ý kiến cộng sự trước khi chốt công việc."** | Bỏ tiếng lóng công sở *"bấm nút chốt việc"*; giữ giọng lịch sự, không suồng sã. |
| 4 | `luc_than.yaml:314` | *"Bạn có xu hướng dồn nhiều tâm sức cho công việc và đời sống cá nhân nên tín hiệu tình cảm ít khi tự tìm đến ồ ạt."* | **"Bạn hay tập trung vào cuộc sống cá nhân nên chuyện tình duyên ít khi tự dưng gõ cửa; gặp người hợp ý, bạn cần chủ động bật đèn xanh rõ hơn."** | Bỏ *"có xu hướng"*, *"tín hiệu tình cảm"*; dùng *"tập trung vào cuộc sống cá nhân"* (không dùng *"mải việc riêng"*). |
| 5 | `than_sat.yaml:321` | *"Mối liên kết giữa công việc, gia đình và kết quả thực tế của bạn giữ được tính liền mạch tương đối rõ, ít bị cảm giác hẫng hụt khi chuyển giai đoạn."* | **"Mối liên kết giữa công việc, gia đình và kết quả thực tế của bạn có tính liền mạch nên ít bị hụt hẫng khi chuyển giao giữa các giai đoạn."** | Giữ cụm chuẩn *"tính liền mạch"*, *"hụt hẫng"*, *"chuyển giao giữa các giai đoạn"*; bỏ từ đệm thừa *"tương đối rõ"*. |
| 6 | `van_trinh.yaml:215` | *"Chủ đề nổi bật trong năm xoay quanh tính tự chủ công việc, sự cạnh tranh ngang hàng và nhu cầu kết nối lại với bạn bè hoặc đồng nghiệp cùng trang lứa."* | *(Giữ nguyên bản gốc)* | Mạch lạc, đúng giọng chuẩn mực — không sửa những câu vốn đã tự nhiên. |
| 7 | `web/src/lib/bat-tu/tu-dien.ts:124` | *"Làm gián đoạn hoặc xô lệch phần nào sự trọn vẹn của một mối quan hệ hay kế hoạch đang yên ổn."* | **"Làm sứt mẻ hoặc trục trặc một việc hay mối quan hệ vốn đang yên ổn."** | Gọn, tự nhiên, giữ nguyên cụm *"yên ổn"*. |

---

## 2. Hạng Mục `15A` · Chữa Tận Gốc 5 Lỗi Ở Tầng Ghép Bài, `KhungLuan.tsx` & Từ Điển Chạm

> **Nguyên tắc đồng bộ:** Mọi thay đổi ở `luan/bat_tu/ghep/{khop,viet,xuat_goi}.py` phải được phản ánh tương ứng 100% sang `web/src/lib/luan/bat-tu/{types,khop,viet}.ts` để kết quả trên 50 vector giống hệt nhau từng byte.

### 15A-1 · Tách thẻ "Nét riêng" (`chanDung`) khỏi ghi chú kỹ thuật `ly` và bỏ mảng `khongPhaiMau` gắn bừa
- **Lỗi hiện tại:** `khop.py:638–654` & `khop.ts:542–560` lấy thẳng trường kỹ thuật `item["ly"]` làm câu hiển thị ở thẻ Chân dung trên giao diện, rồi gắn xoay vòng 3 câu `khong_phai_mau` theo phép chia dư `idx_cd % 3` không liên quan tới nội dung thẻ.
- **Cách sửa bắt buộc:**
  1. Trong `luan/bat_tu/loi/thap_than.yaml`, bổ sung trực tiếp hai trường ngắn gọn, đời thường cho đủ **12 mục thẻ tính cách `BT.TT.THE.TT-01` .. `BT.TT.THE.TT-11`** (gồm cả `TT-04Q`):
     - `net_rieng`: 1 câu ngắn gọn (~14–24 chữ) nêu sắc nét bản chất tính cách của thẻ (không lộ thuật ngữ, không viết giọng ghi chú kỹ thuật).
     - `khong_phai`: 1 cụm đối chứng thật sự khớp đúng thẻ đó (chỉ rõ điều dễ bị hiểu nhầm về người mang nét tính cách ấy).
  2. Trong `luan/bat_tu/ghep/xuat_goi.py` (`L59–78`), xuất thêm `net_rieng` và `khong_phai` vào `y_luan.json` nếu có; cập nhật `MucYBatTu` trong `web/src/lib/luan/bat-tu/types.ts` thêm `net_rieng?: string; khong_phai?: string;`.
  3. Trong `khop.py` & `khop.ts`: bỏ hẳn mảng `khong_phai_mau` 3 câu cố định; đọc `net = item.net_rieng` (fallback sang câu đầu `loi[0]` nếu thiếu — không dùng `ly` kỹ thuật!) và `khongPhai = item.khong_phai` (nếu là ca fallback không khớp thẻ nào thì dùng 1 cặp dự phòng tự nhiên dựa trên hành Nhật Chủ và mùa sinh).

### 15A-2 · Viết lại `so_y` (Tab 0 Tổng quan), `nc_phieu` & `d3`/`h7` bằng tiếng Việt tự nhiên và xóa mâu thuẫn kiến thức
- **Lỗi hiện tại (`khop.py:663–693` & `khop.ts:570–594`, `viet.py:495–503`):**
  1. Ghép cứng `"sức mạnh bản mệnh ở mức ${nh.nhan_than_may}"` → tạo câu gãy ngữ pháp `"ở mức thân nhược"`, `"ở mức thân vượng"`.
  2. Thả nhãn máy thô `"lá số nghiêng về hướng Tài kết hợp cùng điểm nhấn Thất Sát ở trụ Tháng"`, `"hướng Lộc Kiếp"`.
  3. Câu `"còn Thủy khá mỏng nên cần chú ý bồi đắp thêm qua sinh hoạt hằng ngày"` mâu thuẫn trực diện với ghi chú ở `KhoiNguHanh.tsx` (*"Không tự suy thiếu hành nào là phải đi bù"*).
- **Cách sửa bắt buộc:**
  1. Tạo bảng ánh xạ tiếng Việt tự nhiên cho 5 nấc độ mạnh (`nhan_than_may` / `nac_than`) và cho nhóm xu hướng nghề nghiệp (`cach_uv` / `tt_lo.thang`) — dùng chung qua `hang_so` trong `loi.json` (xuất từ `xuat_goi.py`) để Python & TypeScript luôn đồng nhất 100%.
  2. Viết lại 2 đoạn `so_y` (mỗi câu `<= 28` chữ, mượt như mở bài sách luận):
     - Đoạn 1: Giới thiệu Nhật chủ, mùa sinh, mức độ vững/mỏng của nội lực bản mệnh theo lời văn xuôi tự nhiên (tuyệt đối không còn `"ở mức thân nhược"`), nêu hành nổi trội và hành mỏng trong bốn trụ theo hướng **mô tả nhịp sinh hoạt và cách dùng sức**, **tuyệt đối không khuyên "bồi đắp/bù hành thiếu"**.
     - Đoạn 2: Nêu xu hướng làm việc và tạo giá trị từ trục trụ Tháng / thế lá số bằng tiếng Việt rõ nghĩa (không thả nhãn máy cộc kiểu `"hướng Tài"`, `"hướng Lộc Kiếp"`), kết hợp sắc thái tương tác cặp trụ nổi bật.
  3. Chỉnh `d3["sản phẩm"]` và `nc_phieu["biểu hiện"]` (trong `khop.py`/`khop.ts` & `viet.py`/`viet.ts`) sang diễn đạt dễ hiểu hơn thay vì chỉ thả nguyên nhãn ngắn máy tính.

### 15A-3 · Cải tổ triệt để Chương 10 Vận trình (`viet.py`, `viet.ts`, `xuat_goi.py`, `cham.py`)
- **3 lỗi nặng hiện tại (`viet.py:49–92, 310–450`):**
  1. Bảng Đại vận 10 năm đang gọi nhầm `_mo_ta_quan_he_nam()` (`viet.py:349`) → xuất ra câu *"...dịch chuyển rõ rệt hơn năm trước"* cho một chặng 10 năm và không truyền `dem_4gram_10`.
  2. Bảng Đại vận và đoạn mở `mo_10_text` vô cảm với độ tuổi (trẻ 4–14 tuổi bị khuyên chuẩn hóa giấy tờ cơ quan; cụ 84–94 tuổi bị khuyên học nâng bằng cấp và chịu áp lực tiến độ!).
  3. Mở đầu (`mo_10_text`) và tổng kết (`tk_text`) viết giọng báo cáo hành chính cứng nhắc, lặp y hệt ở mọi lá số.
- **Cách sửa bắt buộc:**
  1. **Tách riêng `NHAC_QUAN_HE_DAI_VAN` khỏi `NHAC_QUAN_HE_NAM`** (mỗi nhóm `xung`, `hop`, `khac` có 6 câu viết đúng tầm nhìn một chặng 10 năm — không bao giờ dùng *"Trong năm..."* hay *"hơn năm trước"*). Xuất `NHAC_QUAN_HE_DAI_VAN` vào `hang_so` trong `loi.json` và khai báo trong `HangSoBatTu` (`types.ts`).
  2. **Truyền `dem_4gram_10` vào cả bảng Đại vận lẫn danh sách Lưu niên** để loại sạch lặp cụm 4 chữ trên toàn bộ Chương 10.
  3. **Phân tầng 3 khung lứa tuổi cho Đại vận** (tính `tuoi_dau` từ chuỗi `dv["tuoi"]`, ví dụ `"4-14"` → `4`, đồng bộ regex `^(\d+)` ở cả Python và TS):
     - `tuoi_dau < 18` → tra mục `BT.VAN.DV.<TT>.TRE` (viết về học hành, gia đình, bạn bè, định hình nếp sống và tự lập thuở nhỏ).
     - `18 <= tuoi_dau < 60` → tra mục `BT.VAN.DV.<TT>` (viết về công việc, sự nghiệp, tài chính, hợp tác và gia đạo).
     - `tuoi_dau >= 60` → tra mục `BT.VAN.DV.<TT>.CAO` (viết về sức khỏe, nhịp sống điềm đạm, gia đình, con cháu và truyền kinh nghiệm).
     - Áp dụng đúng logic chọn theo lứa tuổi này cho cả **bảng 10 Đại vận** lẫn **đoạn mở đầu `mo_10_text`** (theo độ tuổi của `dv_hien`)!
  4. **Viết lại `mo_10_text`, `tk_text` và `CONG_NOI_DOI_LAP`:**
     - `mo_10_text` và `tk_text`: viết tự nhiên, gọn gàng, nêu rõ bản xem ngay phác thảo mạch chuyển biến theo từng chặng và từng năm (chưa phân định cát hung chi tiết), tránh giọng hành chính (*phác họa nhịp thay đổi*, *kế hoạch thực tế của cá nhân*, *phân bổ sức lực hợp lý hơn*).
     - Nâng cấp `CONG_NOI_DOI_LAP` sang các câu nối tự nhiên hơn (ví dụ: `"Có điều, "`, `"Mặt khác, "`, `"Ở chiều ngược lại, "`, `"Tuy vậy, "`).
     - **Bắt buộc cập nhật `luan/bat_tu/kiem/cham.py`:**
       - Dòng `360`: thay kiểm tra 3 chuỗi cứng bằng kiểm động theo `viet.CONG_NOI_DOI_LAP` (`not any(c.strip() in k["loi"] for c in viet.CONG_NOI_DOI_LAP)`) để Gate 4 nhận diện đúng câu nối mới.
       - Dòng `33`: bổ sung `hỷ thần` vào `FORBIDDEN_PHAM_VI_RE` bên cạnh `hỉ thần` (khóa chặt chuẩn chính tả `Hỷ` của R14).

### 15A-4 · Sửa lỗi dán dính 2 mục độc lập trong `web/src/components/bat-tu/KhungLuan.tsx`
- Tại `KhungLuan.tsx:56–73` (`gopKhoiDoan`):
  - **Vấn đề:** Hiện bất kỳ đoạn nào `< 280` ký tự đều bị dán dính thẳng vào đoạn kế tiếp thuộc một mục `maK` khác nhau, tạo ra đoạn văn chắp vá kiểu `[Ý A + Lời khuyên A] [Ý B + Lời khuyên B]`.
  - **Cách sửa:** Không tự động dán dính hai khối đoạn có `maK` độc lập (tức chỉ bỏ qua việc nối khi `prev.maK?.length` và `k.maK?.length` tồn tại như hai mục kết luận riêng; vẫn giữ `bocDamCauDau` cho đoạn đầu tiên của mỗi `<h3>` và giữ nguyên tương tác rê/chạm sáng ô căn cứ của từng đoạn!).
  - Kiểm tra lại giao diện thực tế sau khi sửa để mỗi mục luận là một đoạn văn trọn vẹn, dễ thở, cân đối mắt đọc trên cả Desktop lẫn Mobile.

### 15A-5 · Tinh chỉnh Từ điển chạm `web/src/lib/bat-tu/tu-dien.ts` & Cập nhật `vi_du_nguoi_dung.yaml`
- Áp đúng mẫu #7 của Vương Nguyễn cho `MO_TA_QUAN_HE.pha` (`L124`):
  `"Làm sứt mẻ hoặc trục trặc một việc hay mối quan hệ vốn đang yên ổn."`
- Rà và làm mượt thêm các mục còn hơi cứng hoặc thiếu độ sâu trong `tu-dien.ts` (10 Nhật Chủ, 12 Địa Chi, 10 Thập Thần, 4 Cung Vị, 12 Trường Sinh, 5 Quan hệ) — giữ ngắn gọn (1–2 câu/mục), rõ nghĩa, không lộ từ cấm trong `tu_dien_thay.yaml` và đạt `lint_chu.py chan=0`.
- Bổ sung đủ 7 mẫu hiệu chỉnh ngày `2026-12-10` của Vương Nguyễn vào cuối tệp `luan/chung/vi_du_nguoi_dung.yaml`.

---

## 3. Hạng Mục `15B` · Biên Tập Lại, Phá Khuôn & Làm Giàu Ngữ Nghĩa Cho 7 Kho YAML (`luan/bat_tu/loi/`)

Thực hiện lần lượt qua **4 đợt rõ ràng**, mỗi đợt rà bằng `lint_chu.py` ngay sau khi sửa:

| Đợt | Tệp YAML | Số mục | Trọng tâm biên tập & mở rộng lớp nghĩa |
|---|---|---:|---|
| **Đợt 1** | `nhat_chu_nguyet_lenh.yaml` | 120 | ① Xóa triệt để 4 câu ẩn dụ thời tiết/vật chất (`:807, :1309, :1570, :1992` — áp mẫu #1) và rà toàn tệp không còn câu nào gán khí hậu/vật liệu làm nguyên nhân tính cách.<br>② Phá khuôn cứng `100%` 4 câu: xoay tự nhiên `2–4 câu`, hạ mở đầu `"Bạn"` từ `92,5%` xuống **`<= 55%`**, hạ kết bằng `"giúp ..."` từ `84,2%` xuống **`<= 35%`**.<br>③ Tra cứu lại sắc thái của từng cặp 10 Can × 12 Tháng để mỗi cặp bật rõ bản sắc riêng (cách nghĩ, sức bền, điểm mạnh, mặt dễ lệch), tránh viết na ná nhau. |
| **Đợt 2** | `do_manh.yaml` + `thap_than.yaml` | 28 + 65 | ① Sửa lỗi gõ `"chỉ chỉ"` (`do_manh.yaml:195`); áp mẫu #3 (`do_manh.yaml:92`).<br>② Tẩy sạch giọng HR / công sở (*bấm nút chốt việc, nghiệm thu, tính thanh khoản, tích sản, bản mô tả công việc, giữ ranh giới...* lặp dày).<br>③ Chương 7 Sức khỏe trong `do_manh.yaml`: gắn rõ đặc trưng từng hành Ngũ Hành với nhịp sinh hoạt, nghỉ ngơi, ăn uống thực tế (không chẩn bệnh).<br>④ Thêm cặp `net_rieng` + `khong_phai` sắc nét, sát đời sống cho đủ 12 mục `BT.TT.THE.*` trong `thap_than.yaml`; làm đa dạng 2–3 phương án `loi` có nhịp câu khác nhau. |
| **Đợt 3** | `quan_he.yaml` + `luc_than.yaml` + `than_sat.yaml` | 36 + 31 + 14 | ① Áp mẫu #2 (`quan_he.yaml:555`), mẫu #4 (`luc_than.yaml:314`), mẫu #5 (`than_sat.yaml:321`).<br>② Phá khuôn `100%` 2 câu nhận định–lời khuyên (xoay linh hoạt 1–3 câu, bớt giọng dạy bảo).<br>③ Trả lại chiều sâu tâm lý và sự ấm áp đời sống cho Chương 2 (Gia đình), Chương 5 (Tình cảm – Hôn nhân, bỏ lối nói hợp đồng khô khan) và Chương 6 (Con cái & tuổi về sau).<br>④ Cắt gọn toàn bộ câu quá dài (`> 35` từ), giữ nhịp câu gọn và sáng. |
| **Đợt 4** | `van_trinh.yaml` | 20 → **40** | ① Giữ mẫu #6 (`van_trinh.yaml:215`) làm chuẩn mực cho nhóm Lưu niên.<br>② Mở rộng 10 mục Đại vận thành **30 mục theo 3 tầng độ tuổi**: `BT.VAN.DV.<TT>.TRE` (`< 18`), `BT.VAN.DV.<TT>` (`18–59`), `BT.VAN.DV.<TT>.CAO` (`>= 60`) — mỗi mục có `ly` ngắn gọn đúng lứa tuổi và `loi` tự nhiên (1–2 phương án).<br>③ Rà lại 10 mục Lưu niên `BT.VAN.LN.*` (2–3 phương án đa dạng mở đầu, bỏ 3 mở đầu lặp cứng) để 10 năm liên tiếp đọc giàu thông tin, không nhàm chán. |

**Yêu cầu siêu dữ liệu `soat` trong YAML:**
- Giữ `trung_thanh: "dat"` cho mọi mục đã rà kỹ so với nguồn căn cứ.
- Chấm `tu_nhien` trung thực (`4` hoặc `5` theo đúng bảng `05` mục 5.2, không để `5` đồng loạt theo thói quen), cập nhật `nguoi_soat: "codex-r15"` và `ngay: "2026-12-11"`.

---

## 4. Hạng Mục `15C` · Nâng Cấp `lint_chu.py` & `tu_dien_thay.yaml` (Không Ảnh Hưởng Tử Vi)

1. **Bổ sung `luan/chung/tu_dien_thay.yaml`:**
   - Thêm vào nhóm `muc: chan` các lỗi đã xác định rõ: `"bấm nút chốt việc"`, `"có độ giữ lại"`, `"ở mức thân nhược"`, `"ở mức thân vượng"`, `"cách máy ứng viên"`, `"chỉ chỉ"`, `"lò lửa đầu hè"`, `"đất ẩm cuối xuân"`, `"nước đầu xuân tưới"`.
   - Thêm vào nhóm `muc: canh_bao` các từ vựng công sở/hành chính lạc tông nếu dùng lặp dày (`"nghiệm thu"`, `"tính thanh khoản"`, `"tích sản"`, `"bản mô tả công việc"`, `"tín hiệu tình cảm"`).
   - **LƯU Ý QUAN TRỌNG:** KHÔNG thêm các cụm tiếng Việt chuẩn mà Vương Nguyễn đã đồng ý giữ (*tính liền mạch, chuyển giao giữa các giai đoạn, tính tự chủ công việc, sự cạnh tranh ngang hàng, nhu cầu kết nối lại*) vào danh sách chặn hay cảnh báo!
2. **Nâng cấp nhẹ `luan/chung/lint_chu.py`:**
   - Thêm báo cáo cảnh báo cấp tệp/chương (chỉ cảnh báo, không gây vỡ test cũ) khi phát hiện lặp khuôn máy móc quá cao (ví dụ: tệp YAML `>= 10` mục có tỷ lệ mở đầu bằng `"Bạn"` `> 70%`, hoặc tỷ lệ kết bằng `"giúp "` `> 55%`).
3. **Kiểm tra an toàn chéo (không làm vỡ phần cũ):**
   - `python -X utf8 luan/chung/test_lint_chu.py` → PASS `100%`.
   - `python -X utf8 luan/chung/lint_chu.py` trên **toàn bộ 7 tệp `luan/bat_tu/loi/*.yaml`**, **`web/src/lib/bat-tu/tu-dien.ts`**, **`web/src/chu/vi.ts`**, và **toàn bộ 24 tệp `luan/tu_vi/loi/{doan_loi,cau_bo_sung}/*.yaml`** → tất cả đều phải đạt **`chan = 0`**!

---

## 5. Hạng Mục `15D` · Đóng Gói, Kiểm Khớp `50/50`, Kiểm Web & Xuất Tài Liệu Cho Antigravity Kiểm Định

1. **Chấm đủ 10 tiêu chí chất lượng trên 50 lá số giả:**
   - `python -X utf8 luan/bat_tu/kiem/cham.py`
   - Bắt buộc: **`DAT_10_CONG: 50/50`**, chip sáng `>= 85%`, `lint chan = 0`, `0` mâu thuẫn, lặp 4-gram `<= 2`, `0` lỗi phạm vi (`Dụng/Hỷ/Hỉ/Kỵ`, `TY-01..04/09`), độ dài trong `[1.200, 5.000]` chữ.
2. **Xuất lại gói Bát Tự và kiểm khớp từng byte Python ↔ TypeScript:**
   - Cập nhật `ngay_xuat: "2026-12-11"` trong `luan/bat_tu/ghep/xuat_goi.py` rồi chạy:
     - `python -X utf8 luan/bat_tu/ghep/xuat_goi.py`
     - Tại `web/`: `node scripts/chep_goi_luan.mjs` và `node scripts/bat-tu/kiem_khop_luan.mjs` → bắt buộc **khớp từng byte `50/50` vector**, tốc độ `< 50 ms/ca`, chip sáng `>= 85%`.
     - Chạy luôn `node scripts/tu-vi/kiem_khop_luan.mjs` (`50/50`) và `node scripts/bat-tu/kiem_khop.mjs` (`4/4`) để chắc chắn không hồi quy.
3. **Xuất lại 5 bài mẫu HTML đầy đủ & Báo cáo số đo Trước/Sau cho Antigravity audit:**
   - Chạy `python -X utf8 luan/bat_tu/ghep/xuat_mau_day_du.py` → tạo mới 5 tệp HTML tại `luan/bat_tu/kiem/mau_day_du/` (`01_BT_GIA_01.html`..`05_BT_GIA_08.html`) và gói 50 câu phân tầng `luan/bat_tu/kiem/mau_50_cau_soat.json`.
   - Xuất tệp thống kê so sánh **`luan/bat_tu/kiem/bao_cao_thong_ke_r15.json`** (và tóm tắt vào biên bản) gồm:
     - So sánh số đo Trước R15 vs Sau R15 trên toàn bộ 7 tệp YAML: số mục/phương án, phân bố số câu (không còn 100% 4 câu hay 2 câu), tỷ lệ mở đầu `"Bạn"`, tỷ lệ kết `"giúp ..."`, số câu `> 30` từ, số lần xuất hiện từ công sở, số lần xuất hiện ẩn dụ thời tiết, kiểm chứng 0 câu đi làm ở Đại vận `< 18` và `>= 60` tuổi trên toàn bộ 50 lá số giả.
     - **20 cặp câu đối chiếu Trước → Sau tiêu biểu** (trải đều 7 tệp YAML + Tab 0 `so_y` + thẻ `chanDung` + bảng Đại vận 3 lứa tuổi + `tu-dien.ts`) để Antigravity và Vương Nguyễn đọc kiểm trực tiếp.
4. **Kiểm tra toàn bộ ứng dụng Web (trên production `http://localhost:3100`):**
   - `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd run build` (`26/26` tuyến).
   - Chạy đầy đủ: `kiem_tuong_tac_bat_tu.mjs` (Chromium + WebKit `79/79`), `kiem_tuong_tac_tu_vi.mjs` (Chromium + WebKit `46/46`), `kiem_tuong_phan.mjs dong`, `kiem_in.mjs` (kiểm số trang Bát Tự Xem ngay vẫn gọn `<= 32` trang sau khi sửa `gopKhoiDoan`!), `kiem_hau_truong.mjs` (`112/112`), `kiem_r14.mjs --khong-anh` (`14/14`), `kiem_r14_bo_sung.mjs` (`4/4`), `kiem_r13.mjs` (không hồi quy).
   - Xuất lại `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` bằng `node scripts/xuat_standalone_alt.mjs` và kiểm bằng `kiem_standalone_alt.mjs` (Chromium `4/4` + WebKit `4/4`, `0` yêu cầu mạng).
   - Dừng hẳn cổng `3100` sau khi chạy xong.
5. **Ghi biên bản bàn giao `R15 · CHỜ RÀ SOÁT`:**
   - Ghi vào cuối Mục 7 của `docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md` (kèm bảng số đo Trước/Sau, SHA-256 mới của `luan/goi/bat_tu/v1/mo_ta.json` và `alt_thien_ban_standalone.html`, link tới `bao_cao_thong_ke_r15.json` và 5 bài HTML mẫu) + cập nhật 1 dòng trạng thái trong `docs/BAN_GIAO.md` và `PLAN.md`.
   - **Chưa commit hoặc gộp nhánh** — bàn giao Antigravity kiểm định độc lập toàn bộ lớp nghĩa tiếng Việt trước khi gửi Vương Nguyễn đọc duyệt.
