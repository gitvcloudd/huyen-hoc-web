# KẾ HOẠCH THI CÔNG CHI TIẾT — GÓI R15.1
## Vá Lỗi Chức Năng, Lý Thuyết Gốc (Bát Tự & Tử Vi Nam Phái) Và Hoàn Thiện Các Đoạn Bị Sót Ở R15

> **Trạng thái:** `R15.1 · ĐẠT` (`2026-12-11 05:40 +07:00`) — Antigravity đã nghiệm thu độc lập trọn 12/12 hạng mục, 7/7 nhóm kiểm R15.1, `cham.py` 50/50×10, Python ↔ TypeScript 50/50 từng byte, 5 bài HTML mẫu, 50 câu mới (~`4,65/5`) và đủ 28/28 ảnh `r15_1/`. Chưa commit/gộp nhánh; có ghi nhận 1 lặp chip nhỏ Chương 8 + 4 lỗi CSS có sẵn ở 390 px để cân nhắc đánh bóng trước khi gộp `main` (chi tiết tại [Mục 7](KE_HOACH_REDESIGN_LAM_NGOC.md)).
> **Vai trò thực thi:** **Codex / ChatGPT** thi công trọn vẹn gói `R15.1` trên nhánh `redesign-lam-ngoc` (nền `R15 CHỜ SỬA QUA R15.1`). **Chưa commit hoặc gộp vào `main`.**
> **Vai trò kiểm định độc lập:** **Antigravity** kiểm lại toàn bộ mã nguồn, bộ kiểm khớp từng byte Python ↔ TypeScript (`50/50`), bộ kiểm tự động 12 lỗi `R15.1`, đọc trực tiếp 5 bài mẫu HTML mới và kiểm tra bộ ảnh `r15_1/` trước khi chốt `R15 ĐẠT`.
>
> **Chỉ đạo trực tiếp của Vương Nguyễn (11/12/2026):**
> 1. Antigravity lập kế hoạch chi tiết `R15.1`, Codex thực thi.
> 2. Cho phép mềm hóa có điều kiện câu mẫu #2 (`BT.QH.CHI.HOP.THANG_GIO` — *"có của ăn của để"*) theo đúng lý pháp Tử Bình.
> 3. Sửa bảng `Thân chủ` của Tử Vi theo chuẩn Nam phái (*Tử Vi Đẩu Số Tân Biên*: tuổi Tý → Linh Tinh, tuổi Ngọ → Hỏa Tinh) và chỉnh hiển thị dòng `Thân chủ` trong Thiên Bàn Tử Vi.
>
> **Bất biến bắt buộc giữ (`docs/chuyen_giao/02_QUY_TAC_VAN_HANH.md` §6):**
> 1. **TUYỆT ĐỐI KHÔNG SỬA:** `engine/`, `goi_bat_tu/`, `luan/tu_vi/`, `web/src/styles/`, và các bộ ảnh cũ `docs/thiet_ke/anh_mau_lam_ngoc/{r13,r14,r14_1,r15}/`.
> 2. **PHẠM VI MỞ RỘNG CÓ CHỦ ĐÍCH TRONG R15.1:** Riêng bên Tử Vi chỉ được sửa đúng 2 điểm đã được Vương Nguyễn duyệt tại `web/src/lib/tuvi/core.ts` (bảng `THAN_CHU`) và `web/src/components/tuvi/LaSo.tsx` (hiển thị dòng `Thân chủ` trong `Center`). Không thay đổi bất kỳ tệp nào khác của Tử Vi.
> 3. **KHÔNG ĐỤNG 3 CA NGƯỜI THẬT:** Toàn bộ kiểm thử, bài mẫu và ảnh chỉ dùng 50 lá số giả (`luan/bat_tu/kiem/ca/la_so_gia_50.json`), lá số giả Bát Tự (`12/08/1994 07:20` nữ) và lá số giả Tử Vi (`19/09/1990 20:00` nam; kèm thêm 1 ca giả sinh năm Tý — ví dụ `15/05/1996 10:00` nam — để xác nhận hiển thị `Thân chủ: Linh Tinh`).
> 4. **KHÔNG PHÁ CÚ PHÁP YAML PHẲNG:** Giữ nguyên cú pháp đọc được bằng `parse_simple_yaml` trong `luan/chung/lint_chu.py`; không dùng khối nhiều dòng `|` hoặc `>`; chuỗi có dấu `:` bọc ngoặc kép `"..."`.
> 5. **ĐỒNG BỘ TỪNG BYTE PYTHON ↔ TYPESCRIPT:** Mọi thay đổi ở `luan/bat_tu/ghep/{khop,viet,ngon_ngu,xuat_goi}.py` phải phản ánh khớp từng byte sang `web/src/lib/luan/bat-tu/{types,khop,viet}.ts` (`50/50` vector).

---

## 1. Hạng Mục `15.1A` · Sửa 4 Lỗi Chức Năng & Hiển Thị Ở Tầng Ghép Và Giao Diện Bát Tự

### 15.1A-1 · Khôi phục nhãn ngắn cho `nc["thân"]` để sửa thanh đo 5 nấc `KhoiNguHanh` và thẻ đầu Tab 0
- **Lỗi hiện tại (nghiêm trọng):**
  - `luan/bat_tu/ghep/viet.py:528` và `web/src/lib/luan/bat-tu/viet.ts:413` đang gán cả câu văn dài 18–21 chữ từ `GIONG_DO_MANH` vào `phieu_luan.nc["thân"]`.
  - `TrangBatTu.tsx:672,956` truyền `pl?.nc?.["thân"]` vào `<KhoiNguHanh thanBai={...} />`, sau đó `KhoiNguHanh.tsx:34` gọi `nacThan()` (`web/src/lib/bat-tu/phieu.ts:126–133`). Vì 4/5 câu trong `GIONG_DO_MANH` không chứa từ khóa `nhược / yếu / cường / vượng / mạnh`, **các lá số Thân cực nhược, Thân nhược và Thân cường đều bị kéo sai về mức `trung hòa`**, còn cực cường bị hạ xuống `cường`.
  - Ngoài ra, ở `KhungLuan.tsx:230` (`<p className="bt-dau-c">`), câu dài 20 chữ bị nhét vào một thẻ nhỏ cạnh `Nhật chủ Canh Kim` và lặp y nguyên từng chữ ở đoạn `so_y[0]` ngay phía dưới.
- **Cách sửa bắt buộc:**
  1. Trong `luan/bat_tu/ghep/ngon_ngu.py`, bổ sung bảng nhãn ngắn 5 nấc dùng chung (xuất sang `hang_so` trong `loi.json` và khai báo trong `HangSoBatTu` tại `web/src/lib/luan/bat-tu/types.ts`):
     ```python
     NHAN_THAN_NGAN = {
         "0": "Thân cực nhược",
         "1": "Thân nhược",
         "2": "Thân trung hòa",
         "3": "Thân cường",
         "4": "Thân cực cường",
     }
     ```
  2. Tại `viet.py:528` và `viet.ts:413`: đổi `nc_phieu["thân"]` sang `NHAN_THAN_NGAN[str(nh.get("nac_than", 2))]` (không dùng `GIONG_DO_MANH` ở đây!).
  3. Giữ nguyên `GIONG_DO_MANH` trong `so_y[0]` (`khop.py:661`, `khop.ts:566`) để đoạn văn mở đầu Tab 0 vẫn đọc tự nhiên, không bị lặp lại với thẻ đầu trang và không còn cụm *"ở mức thân nhược"*.
  4. **Kiểm bắt buộc:** Với đủ 5 mức `0..4`, `nacThan(pl.nc["thân"])` phải trả về chính xác `0, 1, 2, 3, 4` khớp `phieu_may.cach_may.than` trên **50/50 lá số**.

### 15.1A-2 · Sửa lỗi dùng sai từ `"tiết"` thay cho `"mùa"` ngay câu mở đầu Tab 0
- **Lỗi hiện tại (`khop.py:669`, `khop.ts:573`):**
  `f"Nhật chủ {nc['can']}, sinh tháng {nl['chi']}, thuộc tiết {nl['mua']}."`
  `nl['mua']` là *đầu xuân / giữa hạ / cuối hạ / đầu thu / cuối đông…* (các chặng của **mùa**), **không phải tiết khí** (Tiểu Thử, Lập Thu, Tiểu Hàn…).
- **Cách sửa bắt buộc:**
  Đổi đồng bộ cả Python và TypeScript sang:
  `f"Nhật chủ {nc['can']}, sinh tháng {nl['chi']} ({nl['mua']}). {do_manh} {phan_yeu}"`
  (Ví dụ: *"Nhật chủ Canh, sinh tháng Thân (đầu thu)."* / *"Nhật chủ Ất, sinh tháng Mùi (cuối hạ)."*)

### 15.1A-3 · Hoàn thiện nhánh dự phòng (fallback) của thẻ Chân dung (`chanDung`) và `KhoiKet.tsx`
- **Lỗi hiện tại:**
  1. `KHONG_PHAI_DU_PHONG` (`ngon_ngu.py:40–46`) thiếu dấu chấm cuối câu và ghép sau nhãn **`Không phải:`** (`KhungLuan.tsx:258`) bị gãy ngữ pháp (*"Không phải: có nguyên tắc thì không thể mềm mỏng"*).
  2. Khi lá số không khớp thẻ `BT.TT.THE.*`, `khop.py:651–657` lấy câu đầu của `BT.LOI.*` làm `chanDung[0].net` — trùng nguyên văn với `dinhGiong` (`viet.py:534–542`), dẫn tới `KhungLuan.tsx:237` ẩn mất `<h2 className="ttl">` khiến khung đầu Tab 0 bị trống tiêu đề.
  3. Trong `web/src/components/bat-tu/KhoiKet.tsx:48–50`, mục `"Cần lưu ý tránh"` hiển thị thẳng `c.khongPhai` không có ngữ cảnh dẫn, khiến câu kiểu *"Người không biết giận hay không cần được chia sẻ."* đứng rời rạc dưới tiêu đề *"Cần lưu ý tránh"*.
- **Cách sửa bắt buộc:**
  1. Cập nhật 5 câu `KHONG_PHAI_DU_PHONG` (`ngon_ngu.py:40–46`, xuất lại sang `loi.json`) có dấu chấm cuối và đúng ngữ pháp đứng ngay sau `"Không phải:"`:
     - `"Mộc"`: `"người cố chấp, lúc nào cũng giữ khư khư lựa chọn cũ."`
     - `"Hỏa"`: `"người phô trương hay lúc nào cũng muốn được chú ý."`
     - `"Thổ"`: `"người phải tự ôm hết việc thay cho mọi người."`
     - `"Kim"`: `"người lạnh lùng, không biết mềm mỏng lúc cần."`
     - `"Thủy"`: `"người thiếu chính kiến hay dễ đổi lòng vì hoàn cảnh."`
  2. Ở nhánh dự phòng (`khop.py:651–657`, `khop.ts:555–563`): nếu `loi[0]` của đoạn lõi có từ 2 câu trở lên, lấy **câu thứ 2** (hoặc vế nhận định thứ 2) làm `chanDung[0].net` để không trùng nguyên văn với câu mở đầu `dinhGiong`; nếu đoạn lõi chỉ có 1 câu thì ghép thêm sắc thái hành Nhật chủ gọn gàng. Bảo đảm `chanDung[0].net !== dinhGiong` trên mọi lá số, nhờ đó `<h2 className="ttl">` luôn hiển thị mạch lạc ở Tab 0 mà không trùng lặp.
  3. Tại `web/src/components/bat-tu/KhoiKet.tsx:49`: đổi `canTranh.push(c.khongPhai)` thành `canTranh.push(\`Tránh hiểu nhầm thành ${c.khongPhai.charAt(0).toLowerCase()}${c.khongPhai.slice(1)}\`)` (xử lý gọn dấu chấm cuối, không tạo hai dấu chấm `..`).

### 15.1A-4 · Sửa `d3` (Tab 3 Đọc bài) và `coChe[].doiThuong` (Tab 0 Đọc bài)
- **Lỗi hiện tại (`khop.py:604,612,621,675–681`, `khop.ts:504,514,523,578–584`):**
  1. `d3["trục"]` ghép Thập Thần Thiên Can tháng vào Địa Chi tháng (`"Tháng Mùi (Thất Sát)"` dù Mùi bản khí Kỷ là Thiên Tài — **sai 48/50 lá số**).
  2. `d3["môi trường hợp"]` đếm cả dư khí tàng can nên **47/50 lá số** ra cùng một nhãn cứng nhắc.
  3. `d3["môi trường khó"]` chứa lỗi ghép từ tiếng Việt **`"phân công ranh giới"`**; `d3["cách làm"]` lặp cứng **`"từng khâu bàn giao"`** trên cả 50/50 lá số.
  4. Ba dòng `coChe[].doiThuong` (`C1`, `C2`, `C3`) hiện trực tiếp ở Tab 0 Đọc bài còn chữ kỹ thuật/rào đón: **`"Trục khí tháng..."`**, **`"hai trụ"`**, *"không dùng để đánh giá tình trạng cơ quan"*.
- **Cách sửa bắt buộc (đồng bộ Python & TypeScript):**
  1. **`d3["trục"]`:** Hiển thị rõ đúng chữ và đúng Thập Thần, không gắn nhầm Can tháng vào Chi tháng:
     - Nếu `cach_txt` có giá trị: `f"Tháng {tu_tru[1]['can']} {nl['chi']} (can tháng {tt_lo.get('thang')}; nguyệt lệnh hướng {cach_txt})"` (hoặc ngắn gọn `f"Trụ tháng {tu_tru[1]['can']} {nl['chi']} · can tháng {tt_lo.get('thang')}, nguyệt lệnh {nl['ban_khi']}"`).
     - Bảo đảm nhìn vào biết ngay Thập Thần nào thuộc Can tháng, bản khí nào thuộc Chi tháng.
  2. **`d3["môi trường hợp"]` & `d3["cách làm"]`:**
     - Chỉ ưu tiên môi trường quy củ/tổ chức khi Quan Sát hoặc Ấn **lộ can** (`lo["quan_sat"] >= 1` hoặc `lo["an"] >= 1`) hoặc đứng bản khí trụ Tháng, thay vì đếm dư khí mờ nhạt; phân hóa thêm theo Thực Thương / Tài / Tỷ Kiếp để 50 lá số có sự khác biệt thực chất.
     - Viết lại `d3["cách làm"]` theo nhóm Thập Thần lộ trụ Tháng (ví dụ thêm bảng ngắn `CACH_LAM_THAP_THAN` trong `ngon_ngu.py`), **tuyệt đối không còn `"khâu bàn giao"`**.
  3. **`d3["môi trường khó"]`:** Bỏ `"phân công ranh giới"`, thay bằng câu tiếng Việt tự nhiên (có thể phân hóa nhẹ 2–3 hướng theo Thập Thần trụ Tháng, ví dụ: *"Nơi phân công không rõ trách nhiệm hoặc thường xuyên thay đổi yêu cầu đánh giá"*).
  4. **`coChe[].doiThuong` (`C1`..`C4`):**
     - `C1`: `"Nền khí tháng sinh gợi ra cách làm việc và hướng tạo giá trị phù hợp nhất với bạn"` (bỏ *"Trục khí"*).
     - `C2`: `"Sự phân bố năm hành gợi những lưu ý về nếp ăn ngủ và cách giữ sức bền hằng ngày"` (bỏ câu thanh minh khô cứng *"không dùng để đánh giá tình trạng cơ quan"*).
     - `C3`: `"Sự tương tác trong lá số cho thấy những điểm chuyển rõ nét ở hoàn cảnh sống và quan hệ gần gũi"` (bỏ *"hai trụ"* ở phần Đọc bài; thông tin cặp trụ vẫn giữ đầy đủ ở `kyThuat` trong Tab Căn cứ).
     - `C4`: giữ gọn, tự nhiên (*"Công việc hoặc chỗ ở thường gắn với việc đi lại, công tác xa hoặc thay đổi môi trường"*).

---

## 2. Hạng Mục `15.1B` · Sửa 5 Lỗi Lý Thuyết Gốc & Khớp Luận Bát Tự

### 15.1B-1 · Sửa `tu-dien.ts` (`Thìn` = Thổ ẩm, `Mộ` bỏ chữ `"tuổi thọ"`)
- Tại `web/src/lib/bat-tu/tu-dien.ts:67`:
  - Đổi `Thìn: { mua: "Cuối xuân (Thổ ấm)", ... }` → **`Thìn: { mua: "Cuối xuân (Thổ ẩm chứa Mộc Thủy)", ... }`** (khớp đối xứng với `Sửu: "Cuối đông (Thổ ẩm chứa Kim Thủy)"` ở dòng 64 và chuẩn Tứ Khố: Sửu–Thìn thấp thổ, Mùi–Tuất táo thổ).
- Tại `web/src/lib/bat-tu/tu-dien.ts:113` (`Mộ`):
  - Đổi `"Không hiểu tên gọi theo nghĩa đen về sự sống hay tuổi thọ."` → **`"Không hiểu tên gọi theo nghĩa đen về chuyện sinh tử."`** (vừa tự nhiên vừa sạch luôn cảnh báo `lint_chu` trên `tu-dien.ts`).

### 15.1B-2 · Sửa logic khớp môi trường `BT.TS.MT.*` (không để mùa đông ra `"Sinh vào giai đoạn nắng nóng"`)
- **Lỗi hiện tại (`khop.py:558–564`, `khop.ts:455–462`, `than_sat.yaml:146,168`):**
  Lá số sinh tháng `Sửu` (cuối đông) có Hỏa ≥ 28% (`BT_GIA_04`, `BT_GIA_09`) bị xếp vào `BT.TS.MT.NONG` với căn cứ *"Sinh vào giai đoạn nắng nóng..."* — sai cả thực tế lẫn lý pháp Điều Hậu (đông gặp Hỏa là ấm áp điều hòa, không phải táo nhiệt!).
- **Cách sửa bắt buộc:**
  1. Cập nhật điều kiện khớp đồng bộ ở `khop.py:558–564` & `khop.ts:455–462`:
     - Mùa hạ (`Tỵ, Ngọ, Mùi`): nếu Thủy `>= 0.28` thì về `BT.TS.MT.CAN` (đã có Thủy điều hòa); ngược lại vào `BT.TS.MT.NONG`.
     - Mùa đông (`Hợi, Tý, Sửu`): nếu Hỏa `>= 0.28` thì về `BT.TS.MT.CAN` (đã có Hỏa sưởi ấm); ngược lại vào `BT.TS.MT.LANH`.
     - Mùa xuân / thu (`Dần, Mão, Thìn, Thân, Dậu, Tuất`): nếu Hỏa `>= 0.34` và Thủy `< 0.15` → `BT.TS.MT.NONG`; nếu Thủy `>= 0.34` và Hỏa `< 0.15` → `BT.TS.MT.LANH`; còn lại → `BT.TS.MT.CAN`.
     - Cập nhật `dieu_kien` và chip căn cứ phù hợp (nếu vào `BT.TS.MT.NONG`/`LANH` do tỷ trọng hành ở mùa xuân/thu thì dùng `cc_tu_tru` thay vì chỉ gắn `chi_thang`).
  2. Trong `luan/bat_tu/loi/than_sat.yaml:146–178`:
     - Sửa `ly` của `BT.TS.MT.NONG` thành `"Mùa sinh hoặc cục thế thiên ấm nóng, hợp không gian thông thoáng, dịu nắng và có cây xanh."` và `BT.TS.MT.LANH` thành `"Mùa sinh hoặc cục thế thiên mát lạnh, hợp căn nhà đón nắng sớm, khô ráo và ấm áp."`.
     - Làm mượt `loi` của `BT.TS.MT.NONG` và `BT.TS.MT.LANH`: bỏ giọng khuyến cáo hành chính khô cứng (*"không xem như yêu cầu phải thêm một hành nào"*, *"thay vì suy từ lá số thành yêu cầu cứng"*), viết gọn và ấm áp theo gợi ý sinh hoạt (không khuyên đeo đồ vật/màu sắc bù hành).

### 15.1B-3 · Sửa 3 lỗi khớp quan hệ & sức khỏe trong `khop.py` và `khop.ts`
1. **Phản Ngâm (`khop.py:445–458`, `khop.ts:330–343`):**
   - Đưa nhánh `elif "phản ngâm" in dl_low:` lên **TRƯỚC** nhánh `elif "lục xung" in dl_low or ("xung" in dl_low and "thiên can" not in dl_low):` (nhớ đặt `co_xung_phan_ngam_hinh = True` trong nhánh Phản Ngâm!).
   - Đồng thời, nếu muốn giữ ý xung cặp trụ song song hoặc ưu tiên Phản Ngâm: chỉ cần kiểm lại bằng `cham.py` để bảo đảm cả 9/50 ca có Phản Ngâm (`BT_GIA_01, 07, 13, 15, 16, 18, 27, 32, 49`) thực sự bật `BT.QH.PHAN_NGAM` mà không vỡ ngưỡng độ dài hay lặp 4-gram.
2. **Tam Hình (`khop.py:451–468`, `khop.ts:336–355`):**
   - Ở vòng lặp `quan_he_nguyen_cuc`: **bỏ** lệnh `if "tam hình" in dl_low: them("BT.QH.TAM_HINH", ...)` (vì chuỗi `thuộc tam hình` từ `bazi_calc.py` chỉ mới có 2/3 chi, chưa thành Tam Hình; 2 chi đó vẫn vào `BT.QH.CHI.HHP.<CAP>` như đúng lý pháp). Thay vào đó, chỉ bật `BT.QH.TAM_HINH` trong vòng lặp cặp trụ nếu `("tý" in dl_low and "mão" in dl_low and "hình" in dl_low)` (vô lễ hình Tý–Mão).
   - Ở vòng lặp `to_hop_ba_chu` (`khop.py:464–468`, `khop.ts:349–355`): bổ sung kiểm `if "tam hình" in th_str.lower(): them("BT.QH.TAM_HINH", f"{th_str}; {cc_co_ban}", th_str, diem=17.5)` kèm đặt `co_xung_phan_ngam_hinh = True` để bắt đúng khi thực sự **đủ 3 chi Tam Hình** (`Dần–Tỵ–Thân`, `Sửu–Tuất–Mùi`).
3. **Thổ lệch (`SK-06`, `khop.py:323`, `khop.ts:209`):**
   - Đổi `if float(luc.get("Thổ", 0)) >= 0.34 or float(luc.get("Thổ", 0)) <= 0.07:` thành **`if float(luc.get("Thổ", 0)) >= 0.34:`** (khớp đúng thẻ gốc `SK-06` *"Thấp thổ quá nặng hoặc táo thổ quá nặng"* và dòng `ly: "Thành phần Thổ dày..."`; trường hợp Thổ mỏng đã có `BT.SK.YEU.THO` đảm nhận).

### 15.1B-4 · Viết lại đồng bộ Chương 7 Sức khỏe (`BT.SK.*` trong `do_manh.yaml:318–603` & `TEN_HANH_THOI_QUEN["Thủy"]`)
- **Yêu cầu cốt lõi:**
  1. **Giữ đúng chiều sâu liên hệ Ngũ Hành truyền thống (*Trích Thiên Tủy* ch.25 & `co_so_the.json` `SK-01..06`):**
     - `Mộc` → gân cơ, cổ vai gáy, mắt, nhịp vận động giãn cơ.
     - `Hỏa` → giấc ngủ, nhịp hồi sức thần kinh, thư giãn buổi tối sau ngày căng thẳng.
     - `Thổ` → bữa ăn điều độ, tiêu hóa, tránh ngồi quá lâu một chỗ.
     - `Kim` → cổ họng, đường thở, làn da khi giao mùa hanh khô, phòng ốc thoáng sạch.
     - `Thủy` → giấc ngủ sâu, giữ ấm lưng chân, sức bền và nhịp hồi phục khi làm việc quá sức (**tuyệt đối bỏ cách hiểu cơ học "Thủy yếu = uống bù nước"** ở `do_manh.yaml:528–529` và `khop.py:106` / `khop.ts`!).
     - `BT.SK.CAN_BANG` (`SK-01`): trả lại đúng tinh thần nền thể trạng tương đối ổn định, dễ hồi sức khi giữ nếp sinh hoạt đều (không đảo ngược thành câu lạnh lùng *"không đồng nghĩa sức khỏe chắc chắn tốt"*).
     - `BT.SK.CHIEN` (`SK-02`): trả lại đúng ý thể trạng dễ mệt mỏi theo từng đợt căng thẳng, nên chừa khoảng nghỉ giữa các giai đoạn bận rộn.
     - `BT.SK.THO_LECH` (`SK-06`): trả lại đúng ý cơ thể nhạy khi thời tiết đổi đột ngột sang ẩm nồm hoặc hanh nóng, nhất là đường tiêu hóa.
  2. **Xóa sạch lối thanh minh meta lặp lại trong từng đoạn `loi`:** Không viết *"đáng được quan tâm hơn việc tự suy ra bệnh từ sự phân bố các hành"*, *"không dựa vào số lượng một hành"*, *"lá số không dùng để đánh giá tình trạng tim mạch"*, *"lá số không xác định chức năng thận"*, *"không tự giải thích bằng tiết khí"*. Chương 7 **đã có sẵn 1 câu `KHUYEN_CAO_7` ở cuối chương**; các đoạn thân bài chỉ cần dùng giọng xu hướng điềm đạm (*"thường nhạy hơn khi..."*, *"nên chú ý..."*, *"dễ mỏi nếu..."*) là đủ chuẩn mực, tôn trọng y khoa mà vẫn hữu ích cho người đọc.
  3. **Sửa lỗi lạc đề & mâu thuẫn `loi ↔ ly`:**
     - Sửa `BT.SK.YEU.THUY[1]` (`do_manh.yaml:537`) quay đúng về giấc ngủ sâu, giữ ấm lưng chân và nhịp hồi sức thay vì *"giữ tư thế thoải mái"*.
     - Rà đồng bộ `ly` và `viec_nen_lam` của cả 13 mục `BT.SK.*` để cột Căn cứ nhất quán với cột Đọc bài, không chẩn bệnh cứng và không tự phủ định nhau.

### 15.1B-5 · Mềm hóa có điều kiện câu mẫu #2 (`BT.QH.CHI.HOP.THANG_GIO`), dọn sót ở `ly` & chỉnh `do_chac`
1. **Tại `luan/bat_tu/loi/quan_he.yaml:527` (`BT.QH.CHI.HOP.THANG_GIO`, phương án 1):**
   - Sửa theo chỉ đạo đã được Vương Nguyễn duyệt (giữ trọn độ mượt và thành ngữ *"có của ăn của để"*, thêm vế điều kiện theo lý pháp Tử Bình):
     `"Nếu đi đúng sở trường và giữ chi tiêu chừng mực, bạn dễ nhận được thành quả xứng đáng với công sức bỏ ra. Bước sang tuổi trung niên, đà tích lũy tốt hơn nên dễ có của ăn của để."`
   - Cập nhật ghi chú tương ứng ở `luan/chung/vi_du_nguoi_dung.yaml` (`R15.MAU.02`) để giải thích rõ lý do mềm hóa có điều kiện theo lý pháp hợp chi.
2. **Dọn nốt 3 cụm công sở còn sót trong `ly`/`viec_nen_lam` và chú thích `tu_dien_thay.yaml`:**
   - `luan/bat_tu/loi/quan_he.yaml:561` (`ly`): đổi `"khâu nghiệm thu và thanh lý hợp đồng"` → `"bước kiểm tra và chốt kết quả cuối cùng"`.
   - `luan/bat_tu/loi/than_sat.yaml:274` (`ly`): đổi `"giữ ranh giới tài chính và sinh hoạt gọn gàng"` → `"tách bạch chuyện tiền bạc và giữ nếp sinh hoạt gọn gàng"`.
   - `luan/bat_tu/loi/than_sat.yaml:296` (`viec_nen_lam`): đổi `"kiểm tra chéo"` → `"rà soát kỹ"`.
   - `luan/chung/tu_dien_thay.yaml:815–816`: dời 2 dòng chú thích `# Danh sách từ nhạy cảm...` xuống ngay trên khóa `tu_nhay_cam:` (dòng 861) cho đúng vị trí.
3. **Đồng bộ `do_chac` theo quy ước `THE_R12.md:5`:**
   - Chuyển `do_chac` từ `"nói thẳng"` về `"nói kèm điều kiện"` cho 10 mục gắn thẻ `"theo sách, chưa kiểm ngoài mẫu"`: `BT.TT.HV.THUC_THUONG`, `BT.TT.NG.CHUYEN_MON`, `BT.TT.TI.THUC_SINH_TAI`, `BT.TT.TI.TY_KIEP_TRANH`, `BT.TT.NT.QUAN_AN_GIAY_TO`, `BT.TT.NT.THOA_THUAN_TIEN` (`thap_than.yaml`), `BT.LT.THE.HN-01`, `BT.LT.THE.HN-08` (`luc_than.yaml`), `BT.QH.CAN.XUNG.NAM_NGAY` (`quan_he.yaml`), `BT.TS.DM.THANG` (`than_sat.yaml`).

---

## 3. Hạng Mục `15.1C` · Đại Tu Nốt Phần Bị Sót Ở Chương 10 Vận Trình & Sửa Bảng `Thân Chủ` Tử Vi Nam Phái

### 15.1C-1 · Viết lại trọn bộ 18 câu `NHAC_QUAN_HE_NAM` (`viet.py:51–76`, `loi.json` → `viet.ts`)
- **Lỗi hiện tại:** Bị bỏ sót trong R15, còn dày đặc *`bàn giao`, `kiểm tra chéo`, `thời gian đệm`, `thủ tục hành chính`, `thỏa thuận bằng văn bản`, `triển khai chung một kế hoạch thực tế`, `di chuyển/dịch chuyển`, `liên kết/kết nối`* và nhóm `hop` thiên một chiều tích cực (*"diễn ra xuôi chèo"*).
- **Yêu cầu viết lại (mỗi nhóm `xung`, `hop`, `khac` 6 câu, `<= 24` chữ/câu, gọn, đời sống, dùng được cho mọi độ tuổi từ 20 đến 75+):**
  - Nhóm `xung` (6 câu): nhấn mạnh khả năng có thay đổi về lịch sinh hoạt, nơi ở, hướng làm việc hoặc khác biệt quan điểm trong năm; cần giữ sự bình tĩnh và tính sẵn phương án dự phòng.
  - Nhóm `hop` (6 câu): **giữ trung tính có điều kiện** — dễ mở ra sự gắn kết, gặp gỡ hoặc hợp tác trong năm, nhưng vẫn cần nhìn kỹ điều kiện chung và tránh nhận lời vội vì cả nể (không mặc nhiên *"xuôi chèo"* khi chưa biết Hỷ/Kỵ).
  - Nhóm `khac` (6 câu): nhấn mạnh khả năng phát sinh hiểu lầm nhỏ, vướng mắc giấy tờ hay chuyện cũ lặp lại; cần nói rõ ngay từ đầu và giữ giấy tờ cẩn thận (tuyệt đối không dùng *bàn giao, kiểm tra chéo, thời gian đệm, thủ tục hành chính, văn bản*).

### 15.1C-2 · Làm trung tính 10 dòng `viec_nen_lam` của `BT.VAN.LN.*` (`van_trinh.yaml:214–403`)
- Hiện thị trực tiếp ở **Tab 10 Đọc bài** (`KhungLuan.tsx:487`) và **Đúc kết cuối bài** (`KhoiKet.tsx:37,94`).
- Sửa 10 dòng này bỏ hoàn toàn *"cấp trên"*, *"người duyệt"*, *"dự án chung"*, *"tiến độ"* sang ngôn ngữ đời sống phù hợp cả người đi làm lẫn người đã nghỉ hưu (ví dụ `BT.VAN.LN.CHINH_QUAN`: *"Đọc kỹ giấy tờ, giữ đúng điều đã hẹn và thu xếp rõ phần trách nhiệm chung."* thay vì *"giữ đúng cam kết tiến độ với cấp trên"*; `BT.VAN.LN.THUONG_QUAN`: *"Trình bày điều muốn thay đổi kèm lý do rõ ràng và giữ giọng trao đổi chừng mực."* thay vì *"người duyệt"*).

### 15.1C-3 · Tinh chỉnh ngưỡng cắt tuổi Đại vận và câu nối quan hệ Đại vận cho lứa `< 18` tuổi
1. **Ngưỡng tuổi Đại vận (`_id_dai_van` tại `viet.py:115–121`, `viet.ts:110–116`):**
   - Đọc cả `tuoi_dau` và `tuoi_cuoi` từ chuỗi `dv["tuoi"]` (regex `^(\d+)\D+(\d+)`), tính `tuoi_giua = (tuoi_dau + tuoi_cuoi) / 2` (fallback về `tuoi_dau` nếu chỉ có 1 số):
     - `tuoi_giua < 18` → `.TRE` (ví dụ `4–14` tuổi giữa `9`, `10–20` tuổi giữa `15` → `.TRE`; còn `16–26` tuổi giữa `21`, `17–27` tuổi giữa `22` → trưởng thành!).
     - `tuoi_giua >= 60` → `.CAO` (ví dụ `56–66` tuổi giữa `61`, `64–74` tuổi giữa `69` → `.CAO`).
     - Còn lại → trưởng thành (`""`).
   - Áp dụng thống nhất cho cả **bảng 10 Đại vận** lẫn **đoạn mở đầu `mo_10_text`**.
2. **Câu nối quan hệ Đại vận cho lứa `< 18` tuổi (`ngon_ngu.py`, `xuat_goi.py`, `types.ts`, `viet.py`, `viet.ts`):**
   - Bổ sung `NHAC_QUAN_HE_DAI_VAN_TRE` (mỗi nhóm `xung`, `hop`, `khac` 4 câu viết đúng lứa tuổi học trò, gia đình, bạn học — ví dụ *"Chặng tuổi này có thể đi qua vài lần chuyển trường, đổi chỗ ở hoặc làm quen môi trường mới."*, *"Sự nâng đỡ của gia đình, thầy cô và bạn học tạo điểm tựa quan trọng trong những năm lớn lên."*, *"Những khác biệt về tính nết với người nhà hay bạn học nên được trò chuyện sớm thay vì giữ kín."*).
   - Khi hàng Đại vận thuộc nhóm `.TRE` (`tuoi_giua < 18`), `_mo_ta_quan_he_dai_van` chọn từ `NHAC_QUAN_HE_DAI_VAN_TRE`; các nhóm tuổi khác dùng `NHAC_QUAN_HE_DAI_VAN` (và rà 18 câu `NHAC_QUAN_HE_DAI_VAN` bảo đảm không có câu nào như *"cùng người khác xây dựng nếp sống chung"* hay *"nhu cầu tự lập trở nên rõ hơn trước"* nghe lệch lạc ở tuổi 70–90; nếu cần, tách nhẹ hoặc viết trung hòa sao cho mượt từ 18 đến 90 tuổi).

### 15.1C-4 · Sửa bảng `Thân chủ` và nhãn hiển thị Tử Vi theo chuẩn Nam Phái (*Tử Vi Đẩu Số Tân Biên*)
- **Vị trí 1 — `web/src/lib/tuvi/core.ts:145`:**
  - Sửa mảng `THAN_CHU` (index `0..11` ứng với Địa Chi năm sinh `Tý..Hợi`):
    ```ts
    const THAN_CHU = [
      "Linh Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ",
      "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ",
    ];
    ```
  - Kiểm chứng rõ: năm **Tý** (ví dụ `1996 Bính Tý`, `1984 Giáp Tý`) → **`Thân chủ: Linh Tinh`**; năm **Ngọ** (ví dụ lá số mẫu `1990 Canh Ngọ`) → **`Thân chủ: Hỏa Tinh`**; các năm khác giữ nguyên chuẩn Nam phái (*Sửu/Mùi → Thiên Tướng, Dần/Thân → Thiên Lương, Mão/Dậu → Thiên Đồng, Thìn/Tuất → Văn Xương, Tỵ/Hợi → Thiên Cơ*).
- **Vị trí 2 — `web/src/components/tuvi/LaSo.tsx:267–268`:**
  - Hiện tại dòng `268` đang in `<dd>{m.thanChu} ({m.palaces[m.body].chi})</dd>` (gắn chi cung Thân ngay sau tên sao Thân chủ — dễ gây hiểu nhầm vì Thân chủ tính theo chi năm sinh, không tính theo cung Thân!).
  - Đổi dòng `268` thành:
    ```tsx
    <dt>Thân chủ</dt><dd>{m.thanChu} (tuổi {m.namCC.split(" ")[1]})</dd>
    ```
    (Ví dụ với lá số mẫu `Canh Ngọ`: `Mệnh chủ: Cự Môn (Hợi)` · `Thân chủ: Hỏa Tinh (tuổi Ngọ)`; với lá số tuổi `Bính Tý`: `Thân chủ: Linh Tinh (tuổi Tý)` — vừa chính xác về học thuật vừa rõ ràng trên cả 1440 px lẫn 390 px!).
  - Kiểm tra không làm vỡ `kiem_la_so_tu_vi.mjs`, `kiem_tuong_tac_tu_vi.mjs` hay tràn chữ trên 390 px.

---

## 4. Hạng Mục `15.1D` · Kiểm Chứng Tự Động, Xuất Gói, Ảnh Chụp & Bàn Giao

1. **Xuất lại gói Bát Tự & đồng bộ sang `web/`:**
   - Chạy `python -X utf8 luan/bat_tu/ghep/xuat_goi.py`
   - Tại `web/`: `node scripts/chep_goi_luan.mjs`
2. **Viết và chạy script kiểm đặc thù R15.1 (`luan/bat_tu/kiem/r15/kiem_r15_1.py`):**
   - Xác minh đủ **7 nhóm điều kiện cứng** trên toàn bộ 50 lá số giả + `tu-dien.ts` + `core.ts`:
     1. **`nacThan(pl["nc"]["thân"]) == phieu_may_nac_than`** đạt **50/50 lá số** và kiểm đủ cả 5 nấc `0..4`.
     2. **0** lần xuất hiện trong toàn bộ 50 bài (`bai` + `d3` + `coChe.doiThuong` + `nam.viecNenLam` + `tu-dien.ts`) các chuỗi: `thuộc tiết`, `phân công ranh giới`, `bàn giao`, `kiểm tra chéo`, `thời gian đệm`, `thủ tục hành chính`, `thỏa thuận bằng văn bản`, `Trục khí`, `hai trụ` (ở `doiThuong`), `Thổ ấm`, `cấp trên`, `người duyệt`, `tuổi thọ` (trong `tu-dien.ts`).
     3. **`BT.QH.PHAN_NGAM`** khớp đúng trên đủ **9/9 ca có Phản Ngâm** (`BT_GIA_01, 07, 13, 15, 16, 18, 27, 32, 49`); **`BT.QH.TAM_HINH`** không bật khi chỉ có 2/3 chi; **`BT.SK.THO_LECH`** không bật khi `Thổ <= 7%`.
     4. **0** lá số sinh mùa đông (`Hợi, Tý, Sửu`) bị gắn `BT.TS.MT.NONG` hoặc `"Sinh vào giai đoạn nắng nóng"`.
     5. **0** câu rào đón meta lặp trong `BT.SK.*` (`không dựa vào số lượng một hành`, `tự suy ra bệnh từ sự phân bố`, `không tự giải thích bằng tiết khí`, `không dùng để đánh giá tình trạng tim mạch`, `không xác định chức năng thận`, `bù đủ lượng nước`).
     6. **0** hàng Đại vận nhóm `.TRE` chứa cụm người lớn (`xây dựng nếp sống chung`, `bạn đồng hành`, `Mối gắn bó lâu năm`, `Khác biệt về cách sống`) và kiểm đúng ranh giới `tuoi_giua` (`16–26` vào trưởng thành, `4–14` vào `.TRE`, `60–70` vào `.CAO`).
     7. **`chanDung[0].net !== dinhGiong`** trên 50/50 lá số; mọi `khongPhai` kết thúc bằng dấu chấm `.`; và `THAN_CHU` trong `web/src/lib/tuvi/core.ts` khớp `Tý → Linh Tinh`, `Ngọ → Hỏa Tinh`.
3. **Chạy lại trọn bộ kiểm chuẩn:**
   - `python -X utf8 luan/chung/test_lint_chu.py` → PASS
   - `python -X utf8 luan/chung/lint_chu.py` trên cả 33 tệp → **`chan = 0`** (và `tu-dien.ts` giảm về `canh_bao = 0`)
   - `python -X utf8 luan/bat_tu/kiem/cham.py` → **`50/50`** qua đủ 10 tiêu chí
   - Tại `web/`: `node scripts/bat-tu/kiem_khop_luan.mjs` (**`50/50` từng byte**), `node scripts/tu-vi/kiem_khop_luan.mjs` (**`50/50`**), `node scripts/bat-tu/kiem_khop.mjs` (**`4/4`**)
   - `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd run build` → `0` lỗi
   - Khởi chạy production cổng `3100` (dừng sạch trước khi bàn giao!) và chạy đủ bộ kiểm web Playwright (`chay_cong_r15.mjs`: Tử Vi Chromium/WebKit `46/46`, Bát Tự Chromium/WebKit `79/79`, lá số, đường nối, tương phản, trợ năng, R13, R14 `14/14` + bổ sung `4/4`, in PDF)
   - Xuất lại 5 bài mẫu HTML (`luan/bat_tu/kiem/mau_day_du/`), `mau_50_cau_soat.json`, `bao_cao_thong_ke_r15.json` và bản HTML ngoại tuyến `docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html` (kiểm Chromium & WebKit `4/4`, `0` yêu cầu mạng).
4. **Chụp bộ ảnh kiểm chứng mới tại `docs/thiet_ke/anh_mau_lam_ngoc/r15_1/` (giữ nguyên `r14/`, `r14_1/`, `r15/`):**
   - Bát Tự (1440 Sáng/Tối & 390 Sáng/Tối):
     - `tong-quan` (thấy rõ thẻ ngắn `Thân cường` thay cho câu 20 chữ, có tiêu đề `<h2 className="ttl">`, câu mở `"sinh tháng Thân (đầu thu)"`, 3 dòng *"Điểm cốt lõi"* sạch chữ kỹ thuật)
     - `ngu-hanh` (thấy rõ thanh 5 nấc **khớp đúng `cường`** thay vì bị kéo sai về `trung hòa`!)
     - `chuong-3-d3` (thấy rõ thẻ `d3` sạch `"phân công ranh giới"` / `"bàn giao"` và đúng `trục`)
     - `chuong-7-suc-khoe` (thấy rõ giọng xu hướng ngũ hành truyền thống, hết 4 câu rào đón liên tiếp)
     - `chuong-10-van-trinh` & `duc-ket` (thấy rõ Lưu niên sạch từ công sở và `KhoiDucKet` sạch ngữ pháp)
   - Tử Vi (1440 Sáng & 390 Sáng):
     - `tu-vi-canh-ngo` (lá số mẫu `19/09/1990`: thấy rõ `Thân chủ: Hỏa Tinh (tuổi Ngọ)`)
     - `tu-vi-binh-ty` (ca giả tuổi Tý `15/05/1996 10:00` nam: thấy rõ `Thân chủ: Linh Tinh (tuổi Tý)`)
   - Viết `docs/thiet_ke/anh_mau_lam_ngoc/r15_1/README.md` kèm nhật ký và kết quả kiểm.
5. **Dọn sạch trước khi bàn giao:**
   - Dừng hẳn máy chủ cổng `3100`, lưu xác nhận không còn tiến trình giữ cổng; kiểm `icacls web\.next` không khóa quyền.
   - Ghi biên bản bàn giao `R15.1` (kèm SHA-256 `mo_ta.json` và `alt_thien_ban_standalone.html`) vào `docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md`, `docs/BAN_GIAO.md` và `PLAN.md` ở trạng thái **`CHỜ RÀ SOÁT`**.
   - **Không commit hoặc gộp nhánh** — chuyển lại cho Antigravity kiểm định độc lập lần cuối trước khi đóng `R15 ĐẠT`.
