# Hoàn thiện PA4: kế hoạch thực hiện

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Làm xong mục 1.1–1.10 của Việc 1 trong `docs/thiet_ke/GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md` trên bản HTML độc lập PA4, không làm đổi một điểm ảnh nào của PA1–PA3.

**Architecture:**
- Phần riêng của PA4 tách khỏi `pa4.html` thành ba file nguồn, chỉ PA4 và trang thử dùng, nạp qua chỗ giữ chỉ có trong khuôn của PA4:
  - `pa4_theme.css`: ba tầng biến, ba theme;
  - `pa4_o.js` cùng `pa4_o.css`: vẽ ô cung đủ sao;
  - `pa4_luan.js`: ghép đoạn văn luận.
- `core.js` chỉ thêm hai chỗ, mặc định giữ hành vi cũ:
  - `mountChart` nhận tùy chọn `o.cellHTML`;
  - thêm `TV.HOA_Y` để PA4 dùng được.
- `build.mjs` thêm các chỗ giữ tùy chọn, nhúng tranh base64, và xuất thẳng ra tên file cuối.

**Tech Stack:**
- HTML, CSS, JS thuần, mở bằng file://;
- `@nhatnguyet/ziwei@0.4.0`, `@nhatnguyet/am-lich@0.4.0`, esbuild, `@fontsource/*`;
- Playwright (mượn từ `D:\AI AGENTS\Daily chat\astro-lens\node_modules\playwright\index.mjs`) để chụp và đo.

**Spec:** `docs/thiet_ke/GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md` (Việc 1); đánh giá đầu vào `docs/thiet_ke/phuong_an/PA4_DANH_GIA.md`.

## Global Constraints

- **Bản HTML độc lập, mở bằng file://**, chưa chuyển sang Next.js.
- **PA1–PA3:**
  - ảnh chụp trước và sau ở khổ 1440 phải trùng từng điểm ảnh, kiểm bằng `nguon/so_sanh_pa123.mjs`;
  - thay đổi chỉ cho PA4 thì đặt trong file riêng của PA4, hoặc là tùy chọn có mặc định giữ nguyên.
- **Ouranic:** không lấy logo, tên, tranh hay câu chữ của họ.
- **Luật dự án:**
  - không ghi khóa API;
  - không sửa skill hay cơ sở tri thức Bát tự;
  - không dùng dữ liệu người thật để chỉnh luật.
- **Skill:**
  - được dùng: `ui-ux-pro-max`, `design-system`, `frontend-design`, `design:accessibility-review`, `design:ux-copy`, `dataviz`, `superpowers:verification-before-completion`;
  - không dùng: `design`, `brand`, `banner-design`, `slides`.
- **Chữ:**
  - mọi chữ cỡ dưới 14 px đạt tương phản ≥ 4,5:1 trên nền của nó, ở cả ba theme;
  - đường kẻ ô ≥ 2,5:1;
  - viền ngoài lá số ≥ 3:1.
- **Ô cung** ở khổ ≥ 1440: không "+n", không "…", không chữ bị che; cỡ chữ không dưới 10,5 px.
- **Chuyển động:**
  - trang chủ 400–500 ms, `cubic-bezier(.2,.7,.2,1)`;
  - hover tranh 200–250 ms, phóng 1.02–1.03;
  - trạng thái chọn cung 150–200 ms;
  - `prefers-reduced-motion` thì đổi tức thì.
- **Theme** lưu ở khóa riêng `tv-theme-pa4` (giá trị `sang|am|toi`). PA1–PA3 cùng gốc file:// dùng `tv-theme`, không được bị ảnh hưởng.
- **Vùng chạm** trên điện thoại ≥ 44 × 44 px.

## Review Focus

1. **Lá số 14 sao ở một cung, ở đúng khổ 1440:** chữ không tràn ra ô bên, không bị cắt. Trang thử `thu_o_cung.html` gồm 6 lá số khó, có script đo tràn.
2. **Tuần, Triệt** ở cả 12 cặp cung kề nhau và trường hợp chỉ một cung: nhãn nằm trong khung ở màn hẹp. Script đặt lần lượt 12 vị trí và đo hộp nhãn so với hộp lá số.
3. **Theme `am` đã lưu, rồi mở PA1:** PA1 vẫn sáng/tối như cũ. Khóa lưu riêng, kiểm bằng ảnh PA1 trước và sau.
4. **Bấm thẻ chủ đề sau khi đã chọn cung:** lá số giữ nguyên trạng thái. Kiểm bằng Playwright: `data-co` và đường nối không đổi.
5. **Trình duyệt chặn localStorage** (lịch sử Hỏi AI, theme): trang vẫn chạy. Mọi lần đọc và ghi bọc try/catch.

---

### Task 0: Khung dựng và lưới an toàn

**Files:**
- Modify: `nguon/build.mjs`
- Create: `nguon/so_sanh_pa123.mjs` (đã có)
- Workspace dựng: thư mục nháp `pa_build/` (node_modules, `src` là junction tới `nguon/`)

- [ ] Ảnh "trước" của PA1–PA3: 2 theme × {nhập, lá số, chọn Mệnh} × {1440, 390}. Chụp hai lần, phải trùng nhau (kiểm tính ổn định của phép chụp).
- [ ] Sửa `build.mjs`:
  - thay chỗ giữ `/*PA4THEME*/ /*PA4O_CSS*/ /*PA4O_JS*/ /*PA4LUAN*/ /*TRANH*/` chỉ khi khuôn có chúng;
  - `/*TRANH*/` thành `{"tuvi":"data:image/webp;base64,…"}` từ `phuong_an/assets/tranh/*.webp` nếu có;
  - thêm cờ `--den <thư mục>` ghi thẳng ra `pa1_ban_va_so.html` … `pa4_kieu_ouranic.html`, `thu_o_cung.html`.
- [ ] Dựng lại, băm so: PA1–PA3 trùng byte với bản cũ.

### Task 1: Ba tầng biến, ba theme, script kiểm tương phản (mục 1.3, 1.7, 1.8)

**Files:**
- Create: `nguon/pa4_theme.css`, `nguon/kiem_tuong_phan.mjs`
- Modify: `nguon/pa4.html` (bỏ hai khối `[data-theme]` cũ và mọi mã màu cứng; bộ chọn theme)

**Interfaces:**
- Produces:
  - tầng gốc `--p-*`;
  - tầng vai trò dùng lại tên mà `base.css` đọc (`--bg --soft --paper --ink --ink2 --ink3 --rule --line --son --sel --cat --sat --tap --maj --l-* --hoa-* --blue --green --tt-bg --tt-fg --flash`), thêm `--purple --accent --on-accent --shadow`;
  - tầng thành phần `--chart-edge --chart-shadow --cell-bg --cell-line --tag-bg --tag-fg --btn-dark --btn-dark-fg`.
- `PA4.theme.get(): "sang"|"am"|"toi"`, `PA4.theme.set(t)`.

- [ ] Tra `ui-ux-pro-max`:
  - `"dark mode contrast" --domain ux`;
  - các mục `color-dark-mode`, `color-accessible-pairs` trong `references/quick-reference.md`;
  - `design-system` để lấy quy ước ba tầng. Ghi lại đã lấy gì.
- [ ] Viết `kiem_tuong_phan.mjs`:
  - **phần tĩnh:** đọc `pa4_theme.css`, giải biến của từng theme, đo bảng cặp (chữ, nền, ngưỡng) khai trong script;
  - **phần động** (khi truyền đường dẫn Playwright): mở `pa4_kieu_ouranic.html` ở trang lá số, với mỗi theme duyệt mọi phần tử có chữ, lấy màu chữ và nền thật (đi ngược lên cha tới nền đặc), báo chữ dưới 14 px mà dưới 4,5:1;
  - thoát mã 1 nếu có cặp trượt.
- [ ] Chạy với bảng màu hiện tại: phải trượt `#CDD1D8` (1,53:1) và `#8A909B` (3,21:1).
- [ ] Viết `pa4_theme.css`:
  - Sáng giữ tinh thần hiện tại, nhưng `--line` ≥ 2,5:1 và `--ink3` ≥ 4,5:1;
  - Ấm theo bảng của spec (`--bg #FBF8F1`, `--soft #F3EDE1`, `--paper #FFFFFF`, `--ink #1E2420`, `--ink2 #46413A`, `--ink3 #6B645A`, `--son #A3302A`, `--green #1D6A4C`, `--blue #2B5A94`, `--purple #6E3A8E`, `--rule #E4DCCD`, đường ô đậm hơn `#BDB2A0`);
  - Tối: nền `#16181C`–`#1B1D21`, bề mặt sáng hơn một bậc, chữ `#E6E4DF`, màu nhấn giảm bão hòa.
- [ ] Bộ chọn theme: thay nút "Giao diện tối" bằng menu ba lựa chọn (nút mở, `role="menu"`, Esc đóng). Chạy script: qua cả phần tĩnh và động.

### Task 2: Ô cung đủ sao và trang thử (mục 1.2, 1.3 phần ô)

**Files:**
- Create: `nguon/pa4_o.js`, `nguon/pa4_o.css`, `nguon/thu_o_cung.html`, `nguon/tim_la_so_kho.mjs`, `nguon/do_o_cung.mjs`
- Modify: `nguon/core.js` (`mountChart`: `(o.cellHTML || TV.cellHTML)(m, p, van, o)`; thêm `TV.HOA_Y = HOA_Y`), `nguon/pa4.html`

**Interfaces:**
- `PA4.cellHTML(m, p, van, opt) → string`, giữ `class="cell" data-i tabindex="0" role="button" aria-label`, `data-sao` trên từng sao, và lớp `is-life`.
- Bố cục ô:
  - hàng chính tinh, rồi lưới sao `.o-sao` hai cột;
  - mỗi sao là một ô: tên, độ sáng viết tắt nhỏ, Hóa;
  - rồi `.o-chan`: ba vòng sao bên trái; đại hạn, can chi, tên cung bên phải.

- [ ] `tim_la_so_kho.mjs` quét 1.500 lá số ngẫu nhiên (hạt giống cố định), đếm sao mỗi cung, không tính ba vòng. In phân bố và 6 lá số có cung 12–14 sao.
- [ ] Đo phông: `ui-ux-pro-max --domain google-fonts` và `--domain typography`. So Noto Sans, IBM Plex Sans Condensed, Be Vietnam Pro ở 11–12 px, đo bề ngang các tên sao dài nhất trong trình duyệt.
- [ ] Làm `thu_o_cung.html`: 6 lá số khó và lá số mẫu 19/9/1990 20:00 nam, vẽ bằng `PA4.cellHTML` với cùng cột lá số như PA4.
- [ ] `do_o_cung.mjs` mở trang thử ở 1440, 1920, 2560:
  - đếm phần tử có `scrollWidth > clientWidth`, ô có `scrollHeight > clientHeight`, chữ có cỡ tính ra dưới 10,5 px;
  - chụp `anh/thu_o_cung_<w>.png`;
  - phải ra 0, 0, 0.
- [ ] Theo thứ tự ưu tiên của spec, đo sau mỗi bước:
  - lưới hai cột;
  - phông hẹp;
  - cột `clamp(600px, 44vw, 860px)`, chiều cao ô theo nội dung;
  - thu chữ trong ô đông nhất, không dưới 10,5 px.
  - Ghi số đo từng bước vào báo cáo.
- [ ] Gắn vào PA4: `mountChart(..., {cellHTML: PA4.cellHTML, ...})`. Bỏ đoạn `outerHTML` vá chân ô. Lá số được cao hơn màn hình, cột trái tự cuộn.
- [ ] Viền ngoài 1,5–2 px ≥ 3:1, bo 12 px, bóng nhẹ; đường kẻ 1 px ≥ 2,5:1; tên sao 500–600; can chi và tuổi đại hạn đơn cách, đậm hơn.
- [ ] Dựng lại; so PA1–PA3 với ảnh "trước": phải trùng.

### Task 3: Bấm cung, một chiều (mục 1.4)

**Files:** Modify `nguon/pa4.html`, `nguon/pa4_o.css`

- [ ] **Cung:**
  - cung xa, giáp, nhị hợp mờ còn 0,4;
  - cung chọn viền mực 2 px;
  - cung xung chiếu và tam hợp viền xám đậm 1,5 px;
  - chuyển trong 180 ms.
- [ ] **Đường nối:** chỉ vẽ tam phương tứ chính (xung, tam hợp, cạnh nối hai cung tam hợp), nét đứt mảnh màu xám, chấm nhỏ ở hai đầu, hiện dần trong 180 ms. Ẩn nét nhị hợp và giáp.
- [ ] **Một chiều:**
  - `paintR`: bấm `data-tab` chỉ đặt `S.tab` rồi `paintR()`, không chạm `S.sel` và không gọi `paintChart`;
  - Esc ở cấp `document` thì bỏ chọn.
- [ ] Playwright kiểm: chọn Mệnh, bấm thẻ "Sự nghiệp", thì `#ch[data-co="1"]` và cung chọn vẫn là Mệnh, số `line.ln` không đổi; Esc thì `data-co=""`.

### Task 4: Phần luận thành bài văn (mục 1.5)

**Files:** Create `nguon/pa4_luan.js`. Modify `nguon/pa4.html`.

**Interfaces:**
- `PA4.luan(m, tab, van) → { tieuDe: string, tomTat: string, doan: [{dam: string, than: string}], ba: {manh, quanHe, baiHoc} | null }`.

- [ ] Bộ ghép:
  - mỗi thẻ ra 2–3 đoạn;
  - mỗi đoạn mở bằng câu in đậm nêu ý chính, rồi nối các câu bằng từ chuyển ý;
  - gộp chính tinh, độ sáng, Tứ Hóa, cát tinh, sát tinh, Tuần, Triệt, tam phương, đại hạn hiện tại;
  - giữ dòng "Bản mẫu".
  - Ba thẻ: 2–3 câu đầy đủ, viết hoa đầu câu; "Cách quan hệ" lấy từ Nô Bộc và Phu Thê.
- [ ] **Chữ:**
  - phần thân 17 px, giãn dòng 1,75, màu `--ink`, tối đa khoảng 68ch (≤ 80 ký tự);
  - chọn Noto Sans 400 hoặc Be Vietnam Pro 400 sau khi chụp so trên cùng đoạn văn;
  - tiêu đề phần lớn hơn, có vạch mảnh dưới.
- [ ] Ba thẻ có biểu tượng SVG; các mục gập viết thành câu.
- [ ] Soát chữ trên nút, nhãn, trạng thái trống bằng `design:ux-copy`.

### Task 5: Hỏi AI (mục 1.6)

**Files:** Modify `nguon/pa4.html`

- [ ] Bố cục:
  - khung bo góc cao hết phần còn lại;
  - cột lịch sử 280 px: nút tối "+ Cuộc trò chuyện mới", nhãn "Lịch sử trò chuyện", trạng thái trống "Chưa có cuộc trò chuyện nào";
  - vùng trò chuyện: trạng thái trống có vòng tròn nét vẽ tay (SVG), tiêu đề "Hỏi thêm về lá số này", một câu mô tả, 3 câu hỏi gợi ý dạng nút; ô nhập dính đáy;
  - ẩn hàng thẻ chủ đề.
- [ ] **Gửi tin:**
  - thêm tin người dùng và câu trả lời giả "Phần trò chuyện chưa nối";
  - lưu vào `tv-pa4-chat` (try/catch), theo từng lá số;
  - lịch sử bấm được.
- [ ] Playwright: gửi một câu, tải lại trang, thì lịch sử còn một mục.

### Task 6: Trang chủ cuộn từng màn (mục 1.1)

**Files:**
- Modify: `nguon/pa4.html`
- Optional: `phuong_an/assets/tranh/` (chưa có file thì dùng SVG)

- [ ] **Bố cục và cuộn:**
  - khung cố định: thanh đầu, cột giữa cuộn, chân trang luôn ở đáy;
  - cột giữa `scroll-snap-type: y mandatory`;
  - mỗi mục một màn có `scroll-snap-align: center`, chiều cao mục bằng tranh cộng một khoảng nhỏ, để tranh kế tiếp ló ra dưới đáy.
- [ ] **Theo vị trí cuộn:**
  - tranh xa tâm thì mờ và nhỏ dần, chuyển 450 ms `cubic-bezier(.2,.7,.2,1)`;
  - menu trái sáng mục đang xem; nhãn phải và số 01–04 đổi theo;
  - bấm menu thì cuộn mượt 450 ms (tạm tắt snap trong lúc chạy);
  - giảm chuyển động thì nhảy thẳng.
- [ ] **Tranh:**
  - trên tranh có tên mục, phụ đề giãn chữ, câu mời;
  - hover và focus: phóng 1.025, bóng sâu, chữ rõ hơn, 220 ms;
  - mục "Sắp có" mờ, không bấm được, `aria-disabled`;
  - bỏ nút "Lập lá số".
- [ ] Bốn tranh SVG nhiều lớp, tông sơn mài và mực. Đọc `TRANH[k]` nếu `build.mjs` đã nhúng ảnh webp.
- [ ] Playwright: cuộn một nấc thì mục 2 sáng trên menu, nhãn phải ghi 02.

### Task 7: Điện thoại (mục 1.9, Tuần/Triệt của 1.2)

**Files:** Modify `nguon/pa4.html` (khối `@media (max-width:760px)`), `nguon/pa4_o.css`

- [ ] Bản đồ thu nhỏ vẫn chỉ hiện chính tinh, Hóa, tuổi, tên cung. `PA4.cellHTML` phải có lớp để khối điện thoại giấu lưới sao.
- [ ] **Tuần, Triệt** ở màn ≤ 760 px:
  - nhãn đè lên biên chung, nằm bên trong khung, nền đặc;
  - script thử cả 12 cặp kề nhau và trường hợp chỉ một cung, hộp nhãn phải nằm trong hộp `.grid`.
- [ ] Vùng chạm ≥ 44 px cho các nút tầng thời gian, chip, thẻ chủ đề, thẻ vận, menu theme, chế độ xem.
- [ ] Ba theme đều chạy trên điện thoại.

### Task 8: Kiểm tra và báo cáo (mục 1.10)

**Files:**
- Create: `nguon/chup_pa4.mjs`, `phuong_an/PA4_BAO_CAO.md`
- Modify: `PLAN.md`

- [ ] `chup_pa4.mjs` chụp `anh/pa4v2_<khổ>_<theme>_<trạng-thái>.png`:
  - khổ 390, 1440, 1920, 2560; theme sáng, ấm, tối;
  - trạng thái: trang chủ mục 1, trang chủ mục 2, nhập, lá số, chọn Mệnh, đại hạn, Tổng quan, Sự nghiệp, Hỏi AI;
  - mỗi lần chụp chờ `document.fonts.ready`.
- [ ] Chạy `design:accessibility-review` trên PA4 và `kiem_tuong_phan.mjs` (tĩnh và động).
- [ ] Kiểm bàn phím: Tab đi qua 12 ô, Enter chọn, Esc bỏ chọn.
- [ ] `so_sanh_pa123.mjs so`: phải trùng nhau.
- [ ] Viết `PA4_BAO_CAO.md`: đã sửa gì theo từng mục 1.1–1.9, đã lấy gì từ skill nào, còn gì chưa làm và vì sao, và mục "Cần người dùng quyết".
- [ ] Cập nhật `PLAN.md`; cập nhật hướng dẫn dựng trong `PHUONG_AN_GIAO_DIEN.md`.
- [ ] Commit khi người dùng đồng ý; chưa sang Việc 2.
