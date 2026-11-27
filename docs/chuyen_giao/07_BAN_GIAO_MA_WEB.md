# 07. Bàn giao mã web (`web/`)

Claude Code viết cuối Việc 2, ngày 27/11/2026, theo `docs/thiet_ke/YEU_CAU_BAN_GIAO_CODE.md`. Người nhận: Antigravity.
Đọc cùng: `docs/thiet_ke/YEU_CAU_VIEC2.md` (yêu cầu), `docs/thiet_ke/VIEC2_BAO_CAO.md` (báo cáo từng giai đoạn), `docs/thiet_ke/THANH_PHAN.md` (bảng thành phần).

## Phần 1. Hiện trạng trong mười dòng

1. Trang chủ, trang nhập, khung chung (thanh đầu, theme, "Lá số đã lập", Hỏi AI) chạy đủ. Đã kiểm tự động và xem bằng mắt.
2. Trang Tử Vi chuyển nguyên PA4, so điểm ảnh với bản PA4 khác dưới 0,05%. Đã kiểm tự động.
3. Trang Bát tự đủ giao diện: bàn tứ trụ, đường nối, ngũ hành, thước vận, khung luận hai chế độ, tương tác hai chiều. Đã kiểm tự động và xem bằng mắt ở ba theme.
4. Bộ tính Bát tự là script Python thật (`engine/bat_tu`), gọi qua `web/api/bat_tu.py`; kết quả qua web trùng từng byte với chạy tay. Đã kiểm tự động.
5. Bài luận chỉ có cho lá số giả (bài mẫu viết tay) và ba ca người thật (chỉ ở máy nhà). Hồ sơ khác hiện "chưa có bài luận".
6. Trạng thái "đang luận" và "lỗi" chạy bằng dữ liệu giả lập (`&gia=dang`, `&gia=loi`). Đường ống luận thật là Việc 3, chưa làm.
7. Hỏi AI là khung, chưa nối AI. Xem hợp, Thư viện, Phương pháp là trang "Sắp có".
8. Chưa triển khai Vercel. Hàm Python trên Vercel chưa chạy thử (xem Phần 4, Phần 8).
9. Chưa có lớp riêng tư (mã vào trang). Chưa xuất PDF thật (chỉ in qua trình duyệt).
10. Chữ giao diện còn rải trong thành phần, chưa gom về một tệp.

## Phần 2. Cách chạy

**Môi trường đã dùng** (Windows 11, Git Bash và PowerShell):
- Node 26.8.2, npm 11.19.1. Node chạy thẳng `.ts` trong các script kiểm (type stripping), nên cần Node ≥ 23.6.
- Python 3.15.1, gọi bằng `python` trên Windows, `python3` trên máy khác (`web/src/lib/bat-tu/chay-py.ts`). Script bộ tính chỉ dùng thư viện chuẩn.
- Đường dẫn kho có dấu cách (`D:\AI AGENTS\...`): luôn đặt trong ngoặc kép. Mọi lệnh dưới đây chạy trong thư mục `web/`.
- Playwright cho các script kiểm: mặc định mượn bản cài ở `D:/AI AGENTS/Daily chat/astro-lens/node_modules/playwright/index.mjs`. Máy khác đặt biến `PW` trỏ tới `playwright/index.mjs` của mình (cần trình duyệt Chromium của Playwright).

**Lệnh** (thời gian đo trên máy làm việc, phiên viết bản này):

| Việc | Lệnh | Thời gian | Kết quả mong đợi |
|---|---|---|---|
| Cài | `npm ci` | 22 s | "found 0 vulnerabilities". Phải dừng mọi `next dev`/`next start` của thư mục này trước, nếu không Windows khóa tệp `.node` và lệnh hỏng giữa chừng (EPERM) |
| Chạy máy nhà (phát triển) | `npm run dev` | khoảng 1 s tới khi sẵn | trang ở `http://localhost:3000` |
| Dựng | `npx next build` | 11 s (sau khi xóa `.next`) | "Compiled successfully", không cảnh báo. Sau `npm ci` phải xóa `.next` trước, nếu không Turbopack báo "Cannot find module '@tailwindcss/turbopack'" |
| Chạy bản dựng | `npx next start -p 3100` | dưới 1 s | các script kiểm dùng cổng 3100 |
| Lint | `npx eslint .` | 9 s | 0 lỗi, 0 cảnh báo |
| Kiểu | `npx tsc --noEmit -p .` | 4 s | không in gì |
| Kiểm khớp bộ tính | `node scripts/bat-tu/kiem_khop.mjs` | 5 s | "4/4 ca khớp từng byte" khi bật ba ca; không bật thì chỉ lá số giả |
| Bộ đổi bài luận | `node scripts/bat-tu/kiem_doi.mjs` | 1 s | "3/3 ca đổi đúng" (cần thư mục `goi_bat_tu/`) |
| Căn cứ → chữ | `node scripts/bat-tu/kiem_can_cu.mjs` | dưới 1 s | "367/554 chip tra được (66%)" |
| Dựng lại bài mẫu | `node scripts/bat-tu/dung_mau.mjs` | dưới 1 s | ghi `src/du-lieu/bat-tu-mau.json` |
| Các bộ kiểm giao diện | xem Phần 5 | | cần bản dựng chạy ở cổng 3100 |

Cảnh báo `MODULE_TYPELESS_PACKAGE_JSON` khi Node chạy `.ts` là vô hại (gói `web` không khai `"type": "module"`).

**Biến môi trường** (không ghi giá trị):
- `BAT_TU_CA_MAU`: bằng `1` thì `GET /api/bat-tu/bai` đọc bài của ba ca người thật trong `goi_bat_tu/3_ca_mau_R12.0/` (mã hồ sơ cố định trong `web/api/bat_tu.py`). **Mặc định tắt.** Chỉ bật ở máy nhà.
- `BAT_TU_ENGINE`: thư mục bộ tính; mặc định `<kho>/engine/bat_tu`.
- `PW`, `BASE`: đường dẫn Playwright và địa chỉ trang cho script kiểm (mặc định cổng 3100).

## Phần 3. Sơ đồ mã

```
web/
├── AGENTS.md               ghi chú Next.js 16 (giữ nguyên) và lối vào bản bàn giao này
├── README.md               cách chạy ngắn
├── api/bat_tu.py           hàm Python: hồ sơ → phieu.json, phieu_may.json (Vercel handler và CLI stdin)
├── next.config.ts          cacheComponents, partialPrefetching, Tailwind qua Turbopack
├── public/tranh/           tranh trang chủ (.webp)
├── scripts/
│   ├── chep_css_pa4.mjs    chép CSS PA4 vào src/styles/pa4 (không sửa tay các tệp đó)
│   ├── bat-tu/             kiểm khớp bộ tính, bộ đổi, căn cứ; dựng bài mẫu
│   └── kiem/               kiểm giao diện (Playwright) và chụp ảnh; chung.mjs là phần dùng chung
└── src/
    ├── app/
    │   ├── (site)/         website thật: layout gốc, trang chủ, lap-la-so, ho-so/[ma]/{tu-vi,bat-tu}, thu-vien, xem-hop, phuong-phap
    │   ├── (thiet-ke)/     các bản thiết kế cũ /thiet-ke/* (giữ, không có lối từ menu)
    │   └── api/bat-tu/     route POST lá số và GET bài luận
    ├── components/
    │   ├── khung/          thanh đầu, thanh kết quả, theme, Lá số đã lập, Hỏi AI, Sắp có, KetQua
    │   ├── trang-chu/      trang chủ
    │   ├── nhap/           trang nhập chung
    │   ├── tuvi/           lá số và trang Tử Vi (LaSo, TrangTuVi, phan-tich); vài tệp cũ của thiet-ke
    │   └── bat-tu/         BanTuTru, KhoiNguHanh, ThuocVan, KhungLuan, TrangBatTu
    ├── du-lieu/            bài mẫu của lá số giả (md và json)
    ├── lib/
    │   ├── ho-so.ts        hồ sơ, mã, URL, localStorage
    │   ├── theme.ts        theme và script chạy trước lần vẽ đầu
    │   ├── tuvi/           core (lập số), hinh (đo vẽ), luan (bài luận mẫu)
    │   └── bat-tu/         phieu, doi, can-cu, ve-duong, van, chay-py
    └── styles/             fonts, pa4/ (chép), ngu-hanh.css, site.css, bat-tu.css
```
`src/lib/tuvi.ts`, `src/lib/mau.ts`, `src/components/tuvi/{BirthForm,ChatBox,useChart}` chỉ phục vụ `/thiet-ke/*`.

**Định tuyến:**

| Đường dẫn | Tệp | Dữ liệu đọc |
|---|---|---|
| `/` | `src/app/(site)/page.tsx` → `components/trang-chu/TrangChu.tsx` | không |
| `/lap-la-so?mon=` | `src/app/(site)/lap-la-so/page.tsx` → `components/nhap/LapLaSo.tsx` | localStorage `hh-ho-so` |
| `/ho-so/[ma]/tu-vi` | `src/app/(site)/ho-so/[ma]/tu-vi/page.tsx` → `KetQua` → `TrangTuVi` | tham số URL hoặc `hh-ho-so`; `@nhatnguyet/ziwei` |
| `/ho-so/[ma]/bat-tu` | `src/app/(site)/ho-so/[ma]/bat-tu/page.tsx` → `KetQua` → `TrangBatTu` | tham số URL; `POST /api/bat-tu`; `GET /api/bat-tu/bai` |
| `/thu-vien`, `/xem-hop`, `/phuong-phap` | `src/app/(site)/*/page.tsx` → `SapCo` | không |
| `POST /api/bat-tu` | `src/app/api/bat-tu/route.ts` | chạy `api/bat_tu.py` |
| `GET /api/bat-tu/bai` | `src/app/api/bat-tu/bai/route.ts` | `src/du-lieu/bat-tu-mau.json`; ba ca qua `api/bat_tu.py` khi bật biến |
| `/thiet-ke/*` | `src/app/(thiet-ke)/` | bản thiết kế cũ |

**Thành phần dùng chung:** bảng đầy đủ ở `docs/thiet_ke/THANH_PHAN.md`. Dùng lại được cho môn mới: `ThanhDau`, `ThanhKetQua` (truyền nút tầng của môn qua `tang`), `DaLap`, `ThemeMenu`, `HoiAI`, `SapCo`, `KetQua` (thêm nhánh môn), `LapLaSo`, chip căn cứ và ba trạng thái trong `KhungLuan.tsx`.

**Bộ biến theme:**
- `src/styles/pa4/theme.css` (chép từ PA4, không sửa tay): tầng 1 màu gốc `--p-*`, tầng 2 vai trò theo `[data-theme]` (`--bg`, `--paper`, `--ink`…), tầng 3 thành phần `--c-*`.
- `src/styles/ngu-hanh.css`: bảng ngũ hành, tầng gốc `--p-nh-<theme>-<hành>-<bậc>`, tầng vai trò `--nh-<hành>-{d,v,n}` theo theme.
- `src/styles/bat-tu.css`: vai trò riêng Bát tự `--bt-nen`, `--bt-nhan`; `[data-h="<hành>"]` gán `--hd/--hv/--hn` cho mọi phần tử.
- Thêm một màu: thêm biến gốc ở tầng 1, gán vai trò ở từng khối `[data-theme]`, rồi thêm cặp đo vào `scripts/kiem/kiem_tuong_phan.mjs`. Màu PA4 thì sửa ở `docs/thiet_ke/phuong_an/nguon/pa4_theme.css` rồi chạy `node scripts/chep_css_pa4.mjs`.
- Thêm một theme: thêm khối `[data-theme="mới"]` ở `theme.css` (qua nguồn PA4) và `ngu-hanh.css`, thêm tên vào `THEMES` ở `src/lib/theme.ts` và `scripts/kiem/chung.mjs`.

**Chữ giao diện:** chưa gom về một tệp (`03` mục 4). Chữ đang rải ở: `components/khung/*.tsx`, `components/trang-chu/TrangChu.tsx`, `components/nhap/LapLaSo.tsx`, `components/tuvi/TrangTuVi.tsx`, `lib/tuvi/luan.ts` (tab và bài mẫu Tử Vi), `components/bat-tu/*.tsx`, `lib/bat-tu/doi.ts` (`CHUONG_TAB`), `lib/bat-tu/phieu.ts` (`CUNG_VI`, `NAC`).

## Phần 4. Luồng dữ liệu

**Hồ sơ** (`src/lib/ho-so.ts`):
- mã 12 ký tự từ `crypto.getRandomValues`, bảng 32 ký tự `a–z` bỏ `l`, `o` và `2–9` (`taoMa`); mã hợp lệ `^[a-z2-9]{8,24}$`;
- URL: `/ho-so/<mã>/<môn>?l=duong|am&d=YYYY-MM-DD&g=nam|nu&gio=HH:MM` (hoặc `chi=` khi chỉ biết giờ chi), `nh=1` tháng nhuận, `ten=`, `noi=`;
- localStorage `hh-ho-so` (danh sách), `hh-theme`, `hh-chat` (Hỏi AI), `hh-moc:<mã>` (mốc tình cảm). Mọi lần đọc ghi bọc try/catch; hỏng hoặc bị chặn thì coi như trống, trang vẫn chạy theo URL.

**Tử Vi:** `@nhatnguyet/ziwei` 0.4.0 và `@nhatnguyet/am-lich` 0.4.0 → `src/lib/tuvi/core.ts` (`lap`, `van`…) → `hinh.ts` (đo và vẽ đường, Tuần Triệt) → `components/tuvi/LaSo.tsx`, `TrangTuVi.tsx`. Bài luận Tử Vi là bản mẫu ghép từ tính chất sao (`luan.ts`).

**Bát tự:**
- hàm Python `web/api/bat_tu.py`: máy nhà, route `POST /api/bat-tu` chạy `python -X utf8 api/bat_tu.py` (đường dẫn tương đối, nên máy chủ phải chạy trong `web/`), gửi hồ sơ qua stdin, nhận JSON ở stdout. Trên Vercel, lớp `handler` nhận POST cùng thân JSON (chưa chạy thử);
- vào: `{lich, d, gio, gt, nhuan, nam_xem?, nen?}`; ra: `{phieu, phieu_may, phien_ban}` dạng chuỗi nguyên văn;
- kiểm khớp: `scripts/bat-tu/kiem_khop.mjs` so qua web với chạy thẳng `bazi_calc.py` và `phieu_may.py`: 4/4 ca trùng từng byte (lá số giả và ba ca).

**Bài R12:** `src/lib/bat-tu/doi.ts`, `doiPhieuLuan` và `doiBaiLuan`. Ví dụ rút gọn từ lá số giả:
```json
{"nen": {"cách": "LK-3", "lấy theo": "thấu", "dụng": "Hỏa", "hỉ": "Mộc, Thủy", "kỵ": "Kim, Thổ"},
 "chanDung": [{"ma": "P2", "net": "Làm việc tốt nhất khi có người đặt chuẩn cao và có hạn chót", "khongPhai": "người cần được để yên mới làm được", "tu": "C3, NC"}],
 "chuong": [{"so": 1, "khongDu": [], "k": [{"ma": "K1.1", "muc": "Riêng", "loi": "Bạn quyết nhanh…", "canCu": "C3; Canh ngày gặp Đinh trong Ngọ", "doChac": "nói thẳng"}]}],
 "nam": [{"nam": 2026, "chuDe": "năm Hỏa mạnh…", "cuaSo": [{"tu": "05/05", "den": "05/06", "y": "Tỵ tháng thêm Hỏa…"}], "viecNenLam": "…"}],
 "thieu": ["Kết luận chưa có trường lý giải \"ly:\"…"]}
```
Trường còn thiếu: `ly:` của kết luận; mối nối đoạn bài → kết luận; khối "Bộ máy lá số".

**Căn cứ → chữ:** `src/lib/bat-tu/can-cu.ts` tách trường "căn cứ" theo dấu `;`, tra cơ chế C# qua lời kỹ thuật, NC → nhật chủ, quan hệ → đường nối, tên chữ (kèm trụ nếu có) → ô `nam-can`, `ngay-chi`, `gio-tang-1`… Tra được 367/554 chip (66%).

**Hợp đồng API "đang luận":** chép ở mục "Hợp đồng API" của `docs/thiet_ke/VIEC2_BAO_CAO.md` (Giai đoạn 5), có ví dụ. Tóm tắt: `GET /api/bat-tu/bai?ma=` trả `trang_thai` là `xong` | `dang` (kèm `tien_do` và các chương đã xong) | `chua` | `loi` (kèm `loi`).

**Chỗ cắm gói dữ liệu luận** (`04` mục 8): chưa có. Đề xuất:
- đặt gói ở `web/src/du-lieu/goi-luan/` (hoặc nạp qua route `GET /api/luan/goi`), bộ khớp, chọn, ghép viết ở `web/src/lib/luan/` (thuần TypeScript, chạy được cả trình duyệt và script kiểm như `doi.ts`);
- đầu ra của bộ ghép đổi sang đúng hai kiểu `PhieuLuan` và `BaiLuan` của `doi.ts`, rồi trả qua `GET /api/bat-tu/bai` với `nguon: "nen"`. `KhungLuan` không phải sửa;
- ô căn cứ đọc thêm trường mới (ví dụ mã ý luận, nguồn sách) nếu gói có: thêm vào `KetLuan.truong` và hiện trong `OCanCu`.

## Phần 5. Kiểm tra

Cần bản dựng chạy ở cổng 3100 (`npx next build`, rồi `npx next start -p 3100`).

| Phép kiểm | Lệnh | Kiểm gì | Ngưỡng | Lần chạy cuối |
|---|---|---|---|---|
| Kiểm khớp bộ tính | `BAT_TU_CA_MAU=1 node scripts/bat-tu/kiem_khop.mjs` | phieu.json, phieu_may.json qua web so với chạy thẳng script | trùng từng byte | 4/4 ca, 5 s |
| Bộ đổi bài luận | `node scripts/bat-tu/kiem_doi.mjs` | đổi phiếu luận và bài của ba ca | số cơ chế, chân dung, kết luận khớp `BAO_CAO.md` của gói | 3/3 ca, 1 s |
| Căn cứ → chữ | `node scripts/bat-tu/kiem_can_cu.mjs` | tỉ lệ chip tra được ô | ghi số, không có ngưỡng | 367/554 (66%), dưới 1 s |
| Tương phản | `node scripts/kiem/kiem_tuong_phan.mjs dong` | 87 cặp biến mỗi theme (có bảng ngũ hành) và chữ thật trên nền thật ở 19 trang/trạng thái × 3 theme | chữ 4,5:1 (lớn 3:1), nét 3:1 | đạt hết, 100 s |
| Trợ năng | `node scripts/kiem/kiem_tro_nang.mjs` | vùng chạm 44 px (390), tên nút, nhãn ô nhập, alt ảnh, phóng 200% | 0 chỗ sai | đạt hết, 32 s |
| Tương tác Bát tự | `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` | hai chiều, Esc, ⤢, ⤓ PNG, bàn phím, mốc tình cảm, đang luận, lỗi, điện thoại | mọi mục đạt | 55/55, 25 s |
| Tương tác Tử Vi và khung chung | `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | chọn cung, Esc, ⤢, tải, trang chủ, trang nhập, theme | mọi mục đạt | 45/45, 20 s |
| Đường nối | `node scripts/kiem/kiem_duong_noi.mjs` | 5 lá số giả × 7 khổ × 3 theme: nhãn không đè, chân không chồng, nhãn trong bàn, nét 3:1 | 0 ca sai | 105/105, 229 s |
| Ô cung và Tuần/Triệt Tử Vi | `node scripts/kiem/kiem_la_so_tu_vi.mjs` | chữ không tràn ô (7 lá số × 5 khổ × 3 theme), nhãn Tuần/Triệt | 0 chỗ sai | đạt hết, 209 s |
| So điểm ảnh Tử Vi | `node scripts/kiem/so_tu_vi.mjs` | khung lá số so với PA4, 18 ca | chỉ khác do làm tròn | 15/18 trùng; 3 ca lệch ở Tối (nét chữ "l" lẻ điểm ảnh con, nét đứt ở 390), đã giải thích ở báo cáo giai đoạn 3, 70 s |
| Bộ ảnh | `node scripts/kiem/chup.mjs ../docs/thiet_ke/viec2_anh/bo 2048,1440,390 sang,am,toi <trạng thái>` | chụp và báo tràn ngang, lỗi console | không tràn, không lỗi | 90 ảnh, không lỗi, khoảng 4 phút |

**Ảnh chuẩn so điểm ảnh:** `so_tu_vi.mjs` dựng ảnh từ `docs/thiet_ke/phuong_an/pa4_kieu_ouranic.html` mỗi lần chạy và so với trang Next.js; ảnh lệch ghi vào `docs/thiet_ke/viec2_anh/so_tu_vi/`. Không có ảnh chuẩn cố định để cập nhật: đổi giao diện Tử Vi có chủ đích thì phép so này sẽ lệch, khi đó ghi lý do vào báo cáo hoặc sửa nguồn PA4 cho khớp.

**Bộ ảnh báo cáo:** `node scripts/kiem/chup.mjs <thư mục> [khổ,...] [theme,...] [trạng thái,...]`; kèm báo tràn ngang và lỗi console.

**Phải xem bằng mắt:** thẩm mỹ của đường nối ở lá số dày (chạy `kiem_duong_noi.mjs` chỉ bảo đảm không chồng); trang in (⤓ "Bài luận"), mở hộp thoại in của trình duyệt; đọc bằng trình đọc màn hình (NVDA, VoiceOver) chưa thử.

## Phần 6. Next.js 16 và thư viện

**Điểm khác mà mã dựa vào** (đã đọc trong `node_modules/next/dist/docs/`: app router, route groups, `cacheComponents`, dynamic APIs; chi tiết ở mục "Giai đoạn 1" của báo cáo):
- nhiều layout gốc qua route group `(site)` và `(thiet-ke)`, mỗi nhóm có `<html>` riêng;
- `cacheComponents: true`: mọi chỗ đọc dữ liệu động (searchParams, params) phải nằm trong `<Suspense>`; trang chỉ dựng ở trình duyệt dùng `use(browser(...))` của React 19.3 trong Suspense (`KetQua.tsx`);
- `searchParams` là Promise, đọc trong thành phần server bọc Suspense (`lap-la-so/page.tsx`);
- ESLint 9 với luật React Compiler: không tạo thành phần trong lúc vẽ, không `setState` đồng bộ trong effect, không gọi `Date.now()` hay đọc ref khi vẽ;
- Tailwind 4 nạp qua `@tailwindcss/turbopack`, nhưng trang website không dùng lớp Tailwind; kiểu nằm trong `src/styles/`.

**Bẫy đã gặp:**
- `spawn` với tham số tính động làm Turbopack dò cả dự án (cảnh báo "Dynamic filesystem access"). Cách chạy: lệnh và tham số là hằng (`chay-py.ts`).
- Đọc `location` trong effect của trang nhập vướng luật `setState` trong effect; chuyển sang đọc `searchParams` ở server rồi truyền prop.
- Đặt test hook trước khi khai báo hàm nó dùng làm dựng hỏng ("used before declaration").
- Hàm tiện ích dùng ref (`rc.current`) truyền qua nhiều tầng callback bị React Compiler báo "Cannot access refs during render"; đổi sang `document.getElementById`.
- Kiểu `.next` cũ sau khi đổi cấu trúc thư mục làm `tsc` báo lỗi giả; sau `npm ci`, bộ nhớ đệm Turbopack trong `.next` làm dựng hỏng ("Cannot find module '@tailwindcss/turbopack'"). Cách chữa cho cả hai: xóa `.next` rồi dựng lại.
- `npm ci` khi `next dev` của thư mục này còn chạy thì hỏng giữa chừng vì Windows khóa `lightningcss.win32-x64-msvc.node` (EPERM), để lại `node_modules` dở dang. Dừng máy chủ rồi chạy lại.
- PowerShell: `[ma]` trong đường dẫn là ký tự đại diện, dùng `-LiteralPath`.
- Mã hồ sơ có chữ số `0` hoặc `1` bị từ chối (bảng mã bỏ hai chữ số này); lá số giả Bát tự từng mang mã sai.
- Dựng lại (`next build`) khi `next start` đang chạy làm máy chủ cũ thoát: dừng máy chủ, dựng, rồi chạy lại.

**Phiên bản khóa:** `next` 16.4.6, `react`/`react-dom` 19.3.0, `eslint-config-next` 16.4.6, `tailwindcss` và `@tailwindcss/turbopack` 4.3.3, `@nhatnguyet/ziwei` 0.4.0, `@nhatnguyet/am-lich` 0.4.0. Không nâng `next`, `react` và hai gói `@nhatnguyet` mà không chạy lại toàn bộ Phần 5: Tử Vi so điểm ảnh với PA4, lá số đổi theo thư viện.

## Phần 7. Quyết định kỹ thuật

- **Chuyển PA4 sang React:** CSS PA4 chép nguyên bằng script (`chep_css_pa4.mjs`), không viết lại; logic `core.js`, `pa4_o.js`, `pa4_luan.js` chuyển thành `lib/tuvi/*.ts` giữ tên hàm. Nhờ vậy so điểm ảnh được với PA4. Bỏ cách viết lại bằng Tailwind vì sẽ lệch PA4.
- **Đường nối dây ngoặc:** tách phần xếp (`ve-duong.ts`, thuần tính toán) khỏi phần vẽ. Mỗi quan hệ một làn riêng nên nhãn ở hai làn khác nhau không thể chồng; khe chân theo vai trò (đường đi trái, giữa, phải) và độ xa của làn; nét nền 7 px tạo khe ở chỗ cắt. Bỏ đường cong và làn có chấm (người dùng đã loại).
- **Container query:** khay là container `khay`, khung luận là container `luan`; cỡ ô, chữ, cách xếp tàng can, số cột thước vận theo bề ngang khay, lề căn cứ theo bề ngang khung luận. Bỏ media query theo màn vì khay đổi bề ngang khi ⤢ hay khi xếp chồng.
- **Gọi Python:** giữ một nguồn bộ tính, chạy script đúng như chạy tay rồi trả nguyên văn tệp. Bỏ viết lại bằng TypeScript (yêu cầu cấm) và bỏ chạy Python trong trình duyệt (Pyodide nặng, không kiểm khớp từng byte được).
- **Lưu hồ sơ:** URL mang đủ ngày giờ sinh để gửi được đường dẫn; localStorage chỉ là danh sách tiện tay. Chưa có cơ sở dữ liệu.
- **Ba theme:** `data-theme` trên `<html>`, đặt bằng script chèn đầu `<head>` trước lần vẽ đầu (không nháy). Mọi màu qua biến; bảng ngũ hành có ba bậc mỗi theme, đo bằng `kiem_tuong_phan.mjs`.

## Phần 8. Lệch yêu cầu, nợ kỹ thuật, lỗi đã biết

| Mục | Mô tả | Mức | Cách sửa đề xuất | Tệp |
|---|---|---|---|---|
| Ô căn cứ theo đoạn | Ô căn cứ ở cuối chương, không theo đoạn; rê đoạn văn chưa làm sáng chữ | để sau | khi phiếu có mối nối đoạn → K, đặt `OCanCu` cạnh đoạn | `KhungLuan.tsx` (`Chuong`) |
| Nhãn độ chắc | hiện nhãn R12, không phải ba nhãn của yêu cầu | để sau | chờ dự án Bát Tự chốt nhãn | `KhungLuan.tsx` (`OCanCu`) |
| Vùng chạm nhãn đường nối | 28–32 px, dưới 44 px | để sau | có lối khác qua thẻ chữ; nếu cần, giãn làn trên thiết bị cảm ứng | `bat-tu.css`, `BanTuTru.tsx` |
| Dữ liệu giả lập | `&gia=dang`, `&gia=loi` trong route bài luận; bài mẫu viết tay | nên sửa ở Việc 3 | thay bằng đường ống thật, giữ đúng hợp đồng API | `src/app/api/bat-tu/bai/route.ts`, `src/du-lieu/bat-tu-mau/` |
| Hàm Python trên Vercel | chưa chạy thử; `engine/` nằm ngoài `web/` | chặn khi triển khai | xem "Cần người dùng quyết" của báo cáo | `api/bat_tu.py` |
| Đường dẫn tương đối của Python | `chay-py.ts` gọi `api/bat_tu.py` theo thư mục làm việc | nên sửa | dùng `process.cwd()` cố định hoặc biến môi trường | `src/lib/bat-tu/chay-py.ts` |
| Chữ giao diện rải rác | chưa gom về một tệp | nên sửa (WP3) | gom vào `src/chu/vi.ts` | Phần 3 |
| `KhayLaSo`, `TabChuong` chưa tách | khay và tab viết thẳng trong trang môn | để sau | tách khi làm môn thứ ba | `TrangTuVi.tsx`, `TrangBatTu.tsx` |
| Tầng thời gian Bát tự | chưa vẽ trụ vận cạnh tứ trụ | để sau | thêm cột vận vào `BanTuTru` | `BanTuTru.tsx` |
| In bài | dựa vào hộp thoại in của trình duyệt, chưa có PDF thật | để sau | việc 5 ở Phần 10 | `TrangBatTu.tsx` (`Xuat`) |
| Trang `/thiet-ke/*` | mã cũ, còn chữ tiếng Anh trong chú thích | để sau | hỏi người dùng xóa hay giữ | `src/app/(thiet-ke)/` |
| Trình đọc màn hình | chưa thử bằng NVDA, VoiceOver | nên sửa | thử tay trước khi công khai | |

Tìm `TODO|FIXME|giả lập|mock` trong `web/src`: hai chỗ "giả lập" (route bài luận và chú thích đầu `TrangBatTu.tsx`, đều là dữ liệu giả lập đã ghi ở bảng trên); ba chỗ "mockup" trong chú thích của `/thiet-ke/d` (mã cũ). Không có `TODO`, `FIXME`. Dựng và lint không còn cảnh báo.

## Phần 9. Riêng tư và an toàn trong mã

- **Chạm tới hồ sơ:** `lib/ho-so.ts` (URL, localStorage), `KetQua.tsx`, `LapLaSo.tsx`, `DaLap.tsx`, `TrangBatTu.tsx` (gửi ngày giờ sinh tới `POST /api/bat-tu` của chính trang), `KhungLuan.tsx` (mốc tình cảm trong localStorage).
- **Ba ca người thật:** chỉ đọc trong `api/bat_tu.py` (`doc_bai`), từ `goi_bat_tu/3_ca_mau_R12.0/` ngoài thư mục `web/`, khi `BAT_TU_CA_MAU=1`. Mặc định tắt. Bằng chứng không lọt vào bản dựng: sau `npx next build`, tìm trong `web/.next` câu đầu phần tóm tắt bài luận của từng ca, chuỗi `3_ca_mau` và mã hồ sơ cố định của ba ca: **0 tệp** cho mỗi chuỗi; đối chứng, câu của bài mẫu lá số giả có ở 2 tệp. Lệnh (chạy ở gốc kho, không in nội dung ca):
  ```bash
  for c in ca1 ca2 ca3; do f=$(awk '/^## Tóm tắt/{x=1;next} x&&NF{print;exit}' goi_bat_tu/3_ca_mau_R12.0/$c/bai_luan.md | cut -c1-40); echo "$c: $(grep -rlF "$f" web/.next | wc -l)"; done
  grep -rl 3_ca_mau web/.next | wc -l
  ```
- **Dịch vụ ngoài lúc chạy:** không. Phông tự chứa (`@fontsource`), không gọi Google Fonts, không đo lượt xem.
- **`.gitignore`:** `web/.gitignore` chặn `node_modules`, `.next`, `out`, `build`, `.env*`, `.vercel`, `*.pem`, `*.tsbuildinfo`; `.gitignore` gốc chặn thêm `next-env.d.ts`. Kho GitHub để riêng tư.

## Phần 10. Việc kế tiếp cho bên nhận

1. **Bộ khớp, chọn, ghép bằng TypeScript** (`04` mục 8): điểm cắm `web/src/lib/luan/` mới; đọc gói dữ liệu, chạy ra đúng y bản Python trên `kiem/vector.json` (viết script kiểm như `kiem_doi.mjs`). Khối lượng lớn (vài ngày). Rủi ro: lệch số thực và thứ tự sắp xếp giữa Python và JS.
2. **Áp chữ đã soát** (WP3, `05` mục 4): gom chữ về `src/chu/vi.ts`, đổi nhãn tab. Khoảng nửa ngày. Rủi ro: các script kiểm tìm theo chữ (`hasText`) phải sửa theo.
3. **Tab căn cứ và khung luận đọc dữ liệu bài nền**, giữ cả nguồn R12: thêm `nguon` vào `GET /api/bat-tu/bai`, đổi đầu ra bài nền sang `PhieuLuan`/`BaiLuan`. Một ngày. Rủi ro: thiếu trường mà `KhungLuan` cần (câu định giọng, D3, T5, H7).
4. **Lớp riêng tư và Vercel:** mã vào trang hoặc đường dẫn khó đoán cho trang bài luận; giải quyết hàm Python (Services beta hoặc chuyển `engine` vào `web/`). Hỏi người dùng trước khi đưa lên. Một hai ngày. Rủi ro: giới hạn kích thước hàm, đường dẫn tới `engine/`.
5. **Xuất PDF:** thay trang in bằng PDF dựng sẵn (ví dụ in bằng trình duyệt không giao diện ở máy chủ). Một ngày. Rủi ro: phông tiếng Việt và chữ Hán trong PDF.
6. **Nối Hỏi AI** (sau v1): điểm cắm `components/khung/HoiAI.tsx`. Rủi ro: riêng tư của ngày giờ sinh khi gửi cho dịch vụ AI.

## Phần 11. Còn mở

Xem mục "Cần dự án Bát Tự làm" và "Cần người dùng quyết" ở cuối `docs/thiet_ke/VIEC2_BAO_CAO.md`.
