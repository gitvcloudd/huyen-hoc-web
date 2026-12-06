# Báo cáo hoàn thành WP12 Nhóm B (`R12.5`) & WP9 — Đường AI Bát Tự tách bước và Hỏi AI

**Ngày hoàn tất:** 06/12/2026 (giờ Việt Nam, `+07:00`)  
**Nhánh làm việc:** `wp9-duong-ai-bat-tu` (gộp cục bộ về `main`, chưa `git push` theo chỉ đạo chờ đồng bộ `alt-thien-ban`)

---

## 1. Kết quả

Hoàn tất trọn vẹn **quyết định `D5`**, **WP12 Nhóm B** (gói `R12.5` tách bước cho Gemini API) và **WP9** (đo hiệu năng trên `3` lá số giả + nối luồng luận chuyên sâu và **Hỏi AI** thật vào `web/`):

1. **Chốt quyết định `D5`:** Người dùng xác nhận dùng **Gemini API miễn phí (`$0`)** cho cả bước chạy thử lẫn vận hành cá nhân/bạn bè; vẫn giữ nghiêm lớp ẩn danh kỹ thuật **B4** ở đầu vào (tuyệt đối không gửi tên, nơi sinh, ngày giờ sinh dương lịch, ngày giờ sinh âm lịch hay giờ tiết khí lên Gemini).
2. **Phát hành gói `R12.5` (`WP12 Nhóm B`) riêng tại [engine/bat_tu/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/NGUON.md) (commit `ff7431a`):** Xây dựng trọn bộ tại `BAT_TU_WORKSPACE\08_R11_CLAUDE\3_PHAT_TRIEN\build_R12.5\`, bổ sung thư mục [prompts/](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/prompts/MANIFEST_BUOC.json) (`MANIFEST_BUOC.json` + `8` prompt chuyên biệt), điều phối thuần chuẩn Python [chay_tach_buoc.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/chay_tach_buoc.py) (`R12-api 1.0`, `store=False`, xoay vòng khóa & model, nối bước bằng `--tiep`), [kiem_phieu.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/kiem_phieu.py) (`2.3` hỗ trợ `--buoc nen`) và [kiem_bai.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/engine/bat_tu/scripts/kiem_bai.py) (`2.3` hỗ trợ `--chuong 1..10`, `tom-tat`). SHA-256 zip `LUAN_BAT_TU_R12.5_2026-12-06.zip`: `D1F913534DC02D148A04B7872C0248A6B5AEF32E0594E44C3FAB65A679E4ADB3` (đầu ngắn `d1f91353`).
3. **Đo thật trên `3` lá số giả (`WP9`):** Cả `3/3` ca (`CA_GIA_1`, `CA_GIA_2`, `CA_GIA_3`) hoàn tất trọn vẹn `phieu_luan.md` và `bai_luan.md` 10 chương qua Gemini `v1beta/interactions` (`gemini-3.5-flash-lite`), đạt `0` lỗi `kiem_phieu.py`, `0` lỗi `kiem_bai.py`, `0` vết PII qua `kiem_khong_pii()`, và tỷ lệ chip căn cứ sáng trên bàn Tứ Trụ từ **`98,9%` đến `100%`**.
4. **Nối vào website (`web/`):** Nối luồng kích hoạt & đọc tiến độ bài luận chuyên sâu tách bước qua [bat_tu.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/api/bat_tu.py) và [/api/bat-tu/bai](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/api/bat-tu/bai/route.ts), đồng thời nối chức năng **Hỏi AI** thật qua [/api/hoi-ai](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/api/hoi-ai/route.ts) cho cả **Bát Tự** ([TrangBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangBatTu.tsx)) lẫn **Tử Vi** ([TrangTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangTuVi.tsx)) chỉ dùng ngữ cảnh ẩn danh.

---

## 2. Số đo thật từ `bao_cao_so_do.json` và bộ kiểm website

Nguồn số đo: [bao_cao_so_do.json](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/kiem/do_ai_wp9/bao_cao_so_do.json) (sinh bởi [chay_do_wp9.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/luan/bat_tu/kiem/chay_do_wp9.py)). Model thực chạy ở cả 3 ca: `gemini-3.5-flash-lite` (do `gemini-3.8-flash` đang trả `503`/quá tải nên `KeyModelPool` tự hạ tầng sang `gemini-3.5-flash-lite` theo thiết kế).

### 2.1 Bảng đo từng ca giả

| Ca giả (loại cục) | API tổng (`s`) | Số lượt gọi / số bước | Qua cổng lần 1 | Token vào / ra / thought / **tổng** | Kết luận / `K` trong bài / Từ | Chip sáng (`chipCanCu`) | `kiem_phieu` & `kiem_bai` | `B4` PII |
|---|---:|---:|---:|---:|---:|---:|---|---|
| **`CA_GIA_1`** (`12/08/1994 07:20` nữ — Canh Ngọ đầu thu, Dương Nữ nghịch) | `97,16` | `18 / 14` | `11/14` (`78,6%`) | `277.758 / 20.833 / 7.445` / **`306.036`** | `51` / `41` / `7.075` | `51/51` (**`100%`**) | `0` lỗi (`ĐẠT`) | `0` vết |
| **`CA_GIA_2`** (`22/07/1959 09:25` nam, miền Bắc — Ất Tỵ cuối hạ, Âm Nam nghịch) | `181,32` | `21 / 15` | `11/15` (`73,3%`) | `368.354 / 32.850 / 15.208` / **`416.412`** | `45` / `42` / `6.268` | `45/45` (**`100%`**) | `0` lỗi (`ĐẠT`) | `0` vết |
| **`CA_GIA_3`** (`14/11/2008 19:10` nam — Mậu Ngọ đầu đông, Dương Nam thuận) | `162,46` | `25 / 14` | `8/14` (`57,1%`) | `438.367 / 40.532 / 13.861` / **`492.760`** | `44` / `43` / `7.382` | `87/88` (**`98,9%`**) | `0` lỗi (`ĐẠT`) | `0` vết |
| **Trung bình 3 ca** | **`146,98`** | `21,3 / 14,3` | **`69,7%`** | **`405.069` token/ca** | `46,7` / `42` / `6.908` | **Min `98,9%`** (`>= 85%`) | **`3/3 ĐẠT`** | **`True`** |

> [!NOTE]
> Trong bảng `doi_chieu_CA_GIA_1` đối chiếu cùng lá số giả `12/08/1994 07:20`: bản viết liền `R12.4` ([bat-tu-mau](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/du-lieu/bat-tu-mau.json)) có `4` cơ chế, `6` nét chân dung, `43` kết luận, `10` chương, `6.541` từ (chọn `LK-3`, `dụng Hỏa`, `hỉ Mộc, Thủy`); bản tách bước `R12.5` giữ đúng `LK-3` (`dụng Mộc`, `hỉ Hỏa, Thổ`), tạo `4` cơ chế, `5` nét chân dung, `51` kết luận, `10` chương, `7.075` từ, `0` lỗi máy và `51/51` (`100%`) chip sáng. Thời gian trung bình từ lúc lập phiếu tới xong toàn bài chỉ còn **`146,98 giây`** (~`2,4 phút`/bài, rút gọn hơn 5 lần so với chạy tay ~`13–14` phút trước đây).

### 2.2 Kết quả kiểm thử website & rà bảo mật sau nối `WP9`

| Phép kiểm | Kết quả |
|---|---|
| `python engine\bat_tu\scripts\chay_tach_buoc.py --tu-kiem-b4` | **ĐẠT**: `0` vết PII trong `phieu_ai` (`29.211` ký tự), chặn `5/5` probe, đầu bài đủ `14/14` hạng mục |
| `python luan\chung\lint_chu.py web\src\chu\vi.ts` | **`chan = 0`** (`canh_bao = 4` có sẵn) |
| `node web\scripts\chep_bo_tinh.mjs` & `chep_goi_luan.mjs` | **87 tệp `R12.5 (d1f91353)`**; `tu_vi/v1` `15/15` SHA-256; `bat_tu/v1` `4/4` SHA-256 |
| `npx.cmd tsc --noEmit -p .` & `npx.cmd eslint .` & `npm.cmd run build` | **`0` lỗi TS**, **`0` lỗi ESLint**, **`next build` sạch `0` cảnh báo**, đủ 19 route (`/api/hoi-ai`, `/api/bat-tu/bai`) |
| `node scripts/bat-tu/kiem_khop_luan.mjs` & `tu-vi/kiem_khop_luan.mjs` | **`50/50`** khớp từng byte cả Bát Tự lẫn Tử Vi |
| `node scripts/bat-tu/kiem_doi.mjs` & `kiem_can_cu.mjs` & test `api/bat_tu.py` | Đạt hết (`PY_DOC_BAI_OK`) |
| `node scripts/bat-tu/kiem_khop.mjs` (cổng `3100`) | **`4/4` lá số giả** & **`7/7` khi bật `BAT_TU_CA_MAU=1`** |
| `node scripts/kiem/kiem_hau_truong.mjs` (cổng `3100`) | **`112/112` đạt** (gồm `R12.5 d1f91353` & kiểm `/api/hoi-ai` 400/200) |
| `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | **`45/45` đạt** (`0` trượt) |
| `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` (Chromium & WebKit) | **`67/67` đạt** trên cả Chromium & WebKit (kèm kiểm nút `.bt-chay-ai >= 44px`) |
| `node scripts/kiem/kiem_tro_nang.mjs` & `kiem_tuong_phan.mjs dong` & `kiem_in.mjs` | **`Tất cả đạt`** (`0` lỗi chạm/tràn ở `390px` & `200%`, `87/87` × 3 theme, PDF 26 & 17 trang) |
| Quét PII `3_ca_mau_R12.0` & khóa `AIza...` / biến môi trường | **`0` vết** trong `engine/`, `goi_bat_tu/1_skill_R12.5`, `luan/bat_tu/kiem/do_ai_wp9/`, `web/src`, `web/api`, `web/public`, `web/.next`, `web/bo-tinh`; **`SECRET_HITS = 0`** |

---

## 3. Đã đổi gì

- **Gói skill Bát Tự (`R12.5`):** tách bài `13–14` phút thành chuỗi 14–15 bước độc lập (`b1a -> phieu_may b2 -> b1b -> b1c -> c01..c10 -> b3`), tự chuẩn hóa chip A5 (`_chuan_hoa_phieu_k`) và nhắc từng chương (`_goi_y_rieng_chuong`), tự vá khi kiểm cục bộ báo lỗi (`--buoc nen`, `--chuong`), khóa PII hai đầu (`_tach_chuoi_cam` + `kiem_khong_pii`).
- **Hậu trường Python & Next.js (`web/`):**
  - [web/.gitignore](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/.gitignore): thêm `/.luu-ai/` để kết quả chạy cục bộ không bao giờ bị đưa lên Git.
  - [web/api/bat_tu.py](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/api/bat_tu.py): giữ nguyên `lap_phieu` và nhánh `CA_MAU` (`BAT_TU_CA_MAU=1`), bổ sung `doc_bai` đọc `tien_do.json` trong `.luu-ai/<ma>/` (`xong` / `dang` ghép cả chương đã viết xong để đọc dần / `loi` / `chua` kèm `co_ai`) và `bat_dau_ai` sinh `phieu.json` rồi tách tiến trình nền chạy `chay_tach_buoc.py --tiep`.
  - [web/src/app/api/bat-tu/bai/route.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/api/bat-tu/bai/route.ts): giữ tương thích hợp đồng `GET` (`?gia=dang`, `?gia=loi`, `GIA_BAT_TU.ma`), bổ sung `POST` để trình duyệt chủ động bấm kích hoạt bài luận sâu AI.
  - [web/src/app/api/hoi-ai/route.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/app/api/hoi-ai/route.ts): endpoint `POST /api/hoi-ai` nhận câu hỏi + ngữ cảnh ẩn danh (`< 24 KB`), lọc sạch regex ngày giờ ở máy chủ (B4 lớp 2), gọi `v1beta/interactions` (`store: false`, `gemini-3.5-flash-lite -> gemini-3.1-flash-lite`); nếu chưa cấu hình khóa trả `200 { chua_bat: true }` để giao diện tự rơi về câu mẫu.
- **Giao diện (`web/src/`):** [HoiAI.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/khung/HoiAI.tsx), [KhungLuan.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/KhungLuan.tsx), [TrangBatTu.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/bat-tu/TrangBatTu.tsx), [TrangTuVi.tsx](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/components/tuvi/TrangTuVi.tsx), [vi.ts](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/chu/vi.ts), [bat-tu.css](file:///d:/AI%20AGENTS/Antigravity/Huyen%20hoc%20cao%20cap/web/src/styles/bat-tu.css).

---

## 4. Phương án kiến trúc khi triển khai trên Vercel Hobby

### 4.1 Điểm nghẽn thực tế & số liệu hạn mức
- **Thời gian chạy trọn một bài Bát Tự sâu:** trung bình **`147 giây`** (`97s–181s`) cho `14–15` bước lớn (`21` lượt gọi API gồm cả thử lại). Trong đó **một bước đơn lẻ** chỉ mất **`1,4s – 26,4s`** (rất nhẹ; `c01..c09` ~`1,7s–3,3s`, `b1b` ~`15s–26s`).
- **Hạn mức Gemini Free Tier & Vercel Hobby:**
  - Gemini `gemini-3.5-flash-lite` Free Tier có khoảng `15 RPM` / `1.000 RPD` trên mỗi project khóa; với nhóm khóa xoay vòng (`7` khóa đang có sẵn), việc chạy tuần tự từng bước hầu như không chạm `429`. Chi phí cố định **`$0`**.
  - Hàm Serverless trên **Vercel Hobby** bị giới hạn thời gian chạy tối đa **`60 giây`** (hoặc tới `300 giây` nếu bật Fluid Compute, nhưng không bảo đảm cho tiến trình nền tự sinh ra sau khi đã trả HTTP response vì container Vercel bị đóng băng ngay sau khi response kết thúc).

### 4.2 So sánh 3 phương án triển khai

| Phương án | Chi phí | Khớp Vercel Hobby? | Độ phức tạp & đánh đổi |
|---|---:|---|---|
| **A. Chạy tiến trình nền cục bộ trên máy nhà** *(hiện đang chạy ở `web/api/bat_tu.py`)* | `$0` | Không chạy dài trên Vercel | Chạy hoàn hảo ở `localhost` (`next start`), không tốn gì, không lo timeout. Không dùng được cho người bạn từ xa trừ khi mở tunnel hoặc deploy. |
| **B. GitHub Actions `workflow_dispatch` (hoặc Cloud Run Worker)** | `$0` (`2.000` phút/tháng trên repo private? *Lưu ý:* GitHub Free có `2.000` phút CI/tháng, vừa cho vài chục bài/tháng) | Chạy được song song từ Vercel | Độ trễ khởi động runner (`15–30s`), cần GitHub PAT & lưu kết quả lại vào Storage/Artifact; cồng kềnh hơn để kéo tiến độ từng chương. |
| **C. Step-Tick Serverless trên Vercel *(Khuyến nghị cho `D8` khi lên mạng)*** | **`$0`** (Vercel KV/Blob Hobby hoặc Supabase Free) | **Khớp 100% hạn mức `60s`** | Thay vì 1 request chạy suốt `147s`, trình duyệt đang polling `GET /api/bat-tu/bai` hoặc gọi `POST /api/bat-tu/buoc` **từng bước một** (`b1a` -> `b1b` -> `b1c` -> `c01..c10` -> `b3`). Mỗi request chỉ mất **`2s–26s`**, ghi `buoc/*.md` & `tien_do.json` vào kho lưu tạm (Vercel Blob / Upstash Redis), rồi trả JSON tiến độ mới nhất cho trình duyệt hiển thị `<DangLuan>` và tự gọi bước kế tiếp. Riêng **`/api/hoi-ai`** chỉ mất **`1–3s`** nên chạy thẳng Serverless trên Vercel ngay lập tức mà không cần sửa kiến trúc! |

---

## 5. Rủi ro còn lại

- **Kiểm thực tế nút `"Luận chuyên sâu bằng AI"` toàn chuỗi từ đầu đến cuối trên trình duyệt:** Đã kiểm nút kích hoạt đạt chuẩn vùng chạm `44px`, API `/api/hoi-ai` đã gọi thật thành công qua Gemini Free Tier, và toàn bộ pipeline `chay_tach_buoc.py` đã chạy thật `3/3` ca; việc chạy trọn 15 bước qua trình duyệt trực tiếp mất ~`2–3 phút` tùy mạng Free Tier (trong đó `gemini-3.8-flash` hiện thường báo `503`, bộ chọn tự động xoay sang `gemini-3.5-flash-lite` ổn định).
- **Đồng bộ sang `alt-thien-ban` & đẩy lên mạng (`D8`):** Worktree `VanThienCac-alt` chưa chạm theo đúng chỉ đạo chờ đồng bộ; chưa chạy `git push`.

---

## 6. Việc kế tiếp

1. **Khi đồng bộ với nhánh `alt-thien-ban`:** Đưa gói `R12.5` (`engine/bat_tu/`, `goi_bat_tu/1_skill_R12.5/`), route `/api/hoi-ai` và lớp API `/api/bat-tu/bai` sang nhánh giao diện cổ điển nếu dùng chung backend.
2. **Khi chốt ngày mở bản xem trước Vercel (`D8`):** Bổ sung kho lưu trạng thái bước (`Upstash Redis` / `Vercel Blob` miễn phí) cho mô hình **Step-Tick Serverless** ở mục 4.2, đặt biến môi trường `MA_VAO_TRANG` và `GEMINI_API_KEYS` trên Vercel, rồi đẩy lên `origin/main`.
