# 07. Bàn giao mã web (`web/`)

Claude Code viết cuối Việc 2 (27/11/2026), cập nhật cuối Việc 2b (28/11/2026), theo `docs/thiet_ke/YEU_CAU_BAN_GIAO_CODE.md`. Người nhận: Antigravity.
**Đã chuyển giao:** người dùng xác nhận chuyển `web/` cho Antigravity ngày 28/11/2026, sau Giai đoạn 8 của Việc 2b (`main` tại commit gộp `f4e2a99`, bộ kiểm GitHub đạt). Từ đây Claude Code không sửa `web/`, trừ khi người dùng giao lại (`02_QUY_TAC_VAN_HANH.md` mục 11).
Đọc cùng: `docs/thiet_ke/YEU_CAU_VIEC2.md`, `docs/thiet_ke/YEU_CAU_VIEC2B.md`, `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md` (yêu cầu); `docs/thiet_ke/VIEC2_BAO_CAO.md`, `docs/thiet_ke/VIEC2B_BAO_CAO.md` (báo cáo); `docs/thiet_ke/THANH_PHAN.md` (bảng thành phần).

Tên trang: **Vấn Thiên Các** (một chỗ duy nhất: `TEN_TRANG` trong `web/src/chu/vi.ts`).

## Phần 1. Hiện trạng trong mười dòng

1. Trang chủ, trang nhập, khung chung (thanh đầu, theme, "Lá số đã lập" có xóa, hoàn tác, xuất, nhập, Hỏi AI, Chia sẻ) chạy đủ. Kiểm tự động trên Chromium và WebKit, đã xem bằng mắt.
2. Trang Tử Vi chuyển nguyên PA4 (bố cục lá số giữ khung PA4), **đã nối bộ luận nền 12 cung thật (WP7, 03/12/2026)** chạy tại chỗ bằng TypeScript thay cho văn luận mẫu. Nhãn tab theo `05` mục 4.
3. Trang Bát tự đủ giao diện (bàn tứ trụ, đường nối, ngũ hành, thước vận, khung luận hai chế độ, tương tác hai chiều). Kiểm tự động, đã xem bằng mắt ở ba theme.
4. Bộ tính Bát tự là script Python thật; lúc dựng chép vào `web/bo-tinh/bat_tu` sau khi kiểm SHA-256 với bản gốc. Kết quả qua web trùng từng byte với chạy tay.
5. Năm xem theo ngày hiện tại (giờ Việt Nam), ranh năm do bộ tính quyết. Thông tin sinh nằm ở phần `#` của đường dẫn, không lên máy chủ.
6. **Tử Vi đã có bài luận nền thật (Nam phái, 13 chương)** kèm mục "Căn cứ sách" tải lười trích dẫn nguyên văn theo cung. Riêng Bát tự mới có bài cho lá số giả và ba ca người thật (chỉ ở máy nhà); hồ sơ mới vẫn hiện "Chưa có bài luận cho hồ sơ này" cho tới WP8.
7. "Đang luận" và "lỗi" chạy bằng dữ liệu giả lập (`?gia=dang`, `?gia=loi`). Đường ống luận thật là Việc 3.
8. Có lớp mã vào trang tối thiểu (`MA_VAO_TRANG`). Chưa có lớp riêng tư đầy đủ (F8).
9. Chưa triển khai Vercel (D8 hoãn); các bước dự kiến ở Phần 10. Hỏi AI chưa nối. Xem hợp, Thư viện, Phương pháp là trang "Sắp có".
10. Chữ giao diện gom ở `web/src/chu/vi.ts`, trừ bài luận mẫu Tử Vi và chữ trong bản vẽ lá số PA4.

## Phần 2. Cách chạy

**Môi trường đã dùng** (Windows 11, Git Bash và PowerShell):
- Node 26.8.2, npm 11.19.1. Node chạy thẳng `.ts` trong các script kiểm (type stripping), cần Node ≥ 23.6.
- Python 3.15.1, gọi bằng `python` trên Windows, `python3` nơi khác; đổi bằng biến `BAT_TU_PYTHON`. Script bộ tính chỉ dùng thư viện chuẩn.
- Đường dẫn kho có dấu cách: luôn đặt trong ngoặc kép. Mọi lệnh dưới đây chạy trong thư mục `web/`. Trên PowerShell Windows nếu bị chặn `ExecutionPolicy` đối với `npm.ps1`/`npx.ps1`, dùng `npm.cmd` và `npx.cmd`.
- Playwright 1.62.1 nằm trong `devDependencies`. Lần đầu cần tải trình duyệt: `npx playwright install chromium webkit`.

**Lệnh** (thời gian đo trên máy làm việc, phiên Việc 2b):

| Việc | Lệnh | Thời gian | Kết quả mong đợi |
|---|---|---|---|
| Cài | `npm ci` | 22 s | "found 0 vulnerabilities". Dừng mọi `next dev`/`next start` của thư mục này trước (Windows khóa tệp `.node`, lệnh hỏng giữa chừng) |
| Trình duyệt cho kiểm | `npx playwright install chromium webkit` | khoảng 1 phút lần đầu | tải Chromium, WebKit |
| Chạy máy nhà | `npm run dev` | khoảng 1 s | trang ở `http://localhost:3000` |
| Dựng | `npm run build` | 7–12 s | chạy `scripts/chep_bo_tinh.mjs` trước ("76 tệp, bộ tính R12.2 (d59ea815)…"), rồi `next build` không cảnh báo. Sau `npm ci` xóa `.next` trước |
| Chạy bản dựng | `npx next start -p 3100` | dưới 1 s | các script kiểm dùng cổng 3100 |
| Lint | `npx eslint .` | 9 s | 0 lỗi, 0 cảnh báo |
| Kiểu | `npx tsc --noEmit -p .` | 4 s | không in gì |
| Bộ kiểm | xem Phần 5 | | cần bản dựng ở cổng 3100 |

Cảnh báo `MODULE_TYPELESS_PACKAGE_JSON` khi Node chạy `.ts` là vô hại.

**Biến môi trường** (không ghi giá trị):
- `MA_VAO_TRANG`: mã vào trang. Có giá trị thì mọi trang và `/api/*` bị chặn tới khi nhập đúng mã. Trống (máy nhà) thì không chặn. **Không ghi mã vào kho hay tài liệu.**
- `BAT_TU_CA_MAU`: bằng `1` thì `GET /api/bat-tu/bai` đọc bài của ba ca người thật trong `goi_bat_tu/3_ca_mau_R12.0/`. **Mặc định tắt. Chỉ bật ở máy nhà.**
- `BAT_TU_ENGINE`: thư mục bộ tính; mặc định `web/bo-tinh/bat_tu` (bản chép lúc dựng), không có thì `<kho>/engine/bat_tu`.
- `BAT_TU_PYTHON`: lệnh Python. `BAT_TU_WEB_GOC`: thư mục gốc `web/` khi chạy ở chỗ khác chỗ dựng.
- Chỉ để kiểm: `BAT_TU_SCRIPT` (tệp Python thay cho `api/bat_tu.py`), `BAT_TU_HAN_CHO_MS` (hạn chờ, mặc định 30000).
- Script kiểm: `BASE` (địa chỉ trang, mặc định cổng 3100), `TRINH_DUYET=webkit` (chạy WebKit thay Chromium).

## Phần 3. Sơ đồ mã

```
web/
├── AGENTS.md               ghi chú Next.js 16 (giữ nguyên) và lối vào bản bàn giao này
├── README.md               cách chạy ngắn
├── api/bat_tu.py           hàm Python: hồ sơ → phieu.json, phieu_may.json, năm xem (Vercel handler và CLI stdin)
├── bo-tinh/                (không vào git) bản chép engine/bat_tu, tạo lúc dựng
├── next.config.ts          cacheComponents, đầu HTTP bảo vệ, dòng phiên bản, Tailwind qua Turbopack
├── public/
│   ├── phong/              tập con phông chữ Hán (Noto Serif SC, OFL) và giấy phép
│   ├── bieu-tuong/         hai phương án biểu tượng (a, b) và icon-192/512 đang dùng
│   ├── og.png              ảnh xem trước chung (không có dữ liệu người)
│   └── tranh/              tranh trang chủ (.webp)
├── scripts/
│   ├── chep_bo_tinh.mjs    kiểm SHA-256 và chép engine/bat_tu vào bo-tinh/ (prebuild)
│   ├── chep_goi_luan.mjs   kiểm SHA-256 và chép luan/goi/tu_vi/v1 vào public/goi-luan/ (prebuild)
│   ├── chep_css_pa4.mjs    chép CSS PA4 vào src/styles/pa4 (không sửa tay các tệp đó)
│   ├── phong_han.mjs       tạo lại tập con phông chữ Hán (83 chữ trên nhánh `alt-thien-ban`)
│   ├── bieu_tuong.mjs      dựng hai phương án biểu tượng (triện `問`), favicon, ảnh Open Graph
│   ├── lich/               kiểm thư viện lịch Việt Nam (`kiem_lich.mjs`, 5/5)
│   ├── tu-vi/              kiểm khớp 50 vector Python ↔ TS (`kiem_khop_luan.mjs`)
│   ├── bat-tu/             kiểm khớp bộ tính, bộ đổi, căn cứ; dựng bài mẫu
│   └── kiem/               kiểm giao diện (Playwright), chụp ảnh (`chup_alt.mjs`, `kiem_cong_cu_muc3.mjs`); chung.mjs dùng chung; gia/ tệp giả để kiểm
└── src/
    ├── proxy.ts            lớp mã vào trang (Next 16 gọi middleware là proxy)
    ├── app/
    │   ├── layout.tsx, page.tsx, not-found.tsx, error.tsx, global-error.tsx, robots.ts, manifest.ts, icon.png, apple-icon.png, favicon.ico
    │   ├── lap-la-so/, ho-so/, ho-so/[ma]/{tu-vi,bat-tu}/, lich-van-nien/, chon-ngay-tot/, xem-tuoi/, vao/, thu-vien/, xem-hop/, phuong-phap/
    │   └── api/            bat-tu/ (POST lá số), bat-tu/bai/ (GET bài luận), vao/ (POST mã vào trang)
    ├── chu/vi.ts           mọi chữ giao diện tiếng Việt và tên trang
    ├── components/
    │   ├── khung/          AnTrien, ThanhDau, ThanhKetQua, TrangHoSo, ChiaSe, DaLap (DanhSachDaLap), ThemeMenu, HoiAI, SapCo, KetQua, GhiChuUngDung
    │   ├── trang-chu/      TrangChu, ThienBanSvg (vòng Thiên Bàn 12 cung SVG)
    │   ├── lich/           BangLichNgay, TrangLichVanNien, TrangChonNgayTot, TrangXemTuoi
    │   ├── nhap/           trang nhập 3 bước `壹 貳 參`
    │   ├── vao/            ô nhập mã vào trang
    │   ├── tuvi/           LaSo, TrangTuVi, phan-tich
    │   └── bat-tu/         BanTuTru (XuongBan), KhoiNguHanh, ThuocVan, KhungLuan, TrangBatTu
    ├── du-lieu/            bài mẫu của lá số giả (md và json)
    ├── lib/
    │   ├── ho-so.ts        hồ sơ, mã, đường dẫn #, danh sách, xuất và nhập tệp
    │   ├── lich/           lich.ts, chon-ngay.ts, xem-tuoi.ts, use-hom-nay.ts
    │   ├── nam-xem.ts      năm xem theo hôm nay (giờ Việt Nam)
    │   ├── mui-gio.ts      múi giờ lịch sử Việt Nam, múi giờ nước ngoài
    │   ├── kiem-ngay.ts    kiểm ngày có thật (dương, âm lịch)
    │   ├── ma-vao.ts       băm mã vào trang, tên cookie
    │   ├── phien-ban.ts    dòng phiên bản
    │   ├── theme.ts        theme, script chạy trước lần vẽ đầu, theme-color
│   ├── in.ts           trang in: theme Sáng, đầu và chân trang, ẩn tên khi in và tải
    │   ├── tuvi/           core (lập số), hinh (đo vẽ), luan (tiện ích tab, Tứ Hóa, danh sách từ điển)
    │   ├── luan/tu-vi/     bộ luận nền TS (`tvdsl`, `khop`, `chon`, `viet`, `tai-goi`, `sha256`, `dac-trung`)
    │   └── bat-tu/         phieu, doi, can-cu, ve-duong, van, chay-py
    └── styles/             fonts (Tinos + VTC Han 96 chữ + Be Vietnam Pro + IBM Plex), ngu-hanh.css, alt-theme.css, alt-base.css, alt.css, alt-tu-vi.css, bat-tu.css, in.css (thoát hoàn toàn pa4/*.css trên alt-thien-ban Vòng 2)
```

**Định tuyến:**

| Đường dẫn | Tệp | Dữ liệu đọc |
|---|---|---|
| `/` | `src/app/page.tsx` → `TrangChu` | localStorage `hh-ho-so`, `@nhatnguyet/am-lich`, `@nhatnguyet/ziwei` |
| `/lap-la-so?mon=` (`#sua=<mã>&…` để sửa) | `src/app/lap-la-so/page.tsx` → `LapLaSo` | localStorage `hh-ho-so`, phần `#` |
| `/ho-so` | `src/app/ho-so/page.tsx` → `TrangHoSo` | localStorage `hh-ho-so` |
| `/ho-so/[ma]/tu-vi#…` | `src/app/ho-so/[ma]/tu-vi/page.tsx` → `KetQua` → `TrangTuVi` | phần `#` (hoặc `?` cũ), `hh-ho-so`; `@nhatnguyet/ziwei` |
| `/ho-so/[ma]/bat-tu#…` | `src/app/ho-so/[ma]/bat-tu/page.tsx` → `KetQua` → `TrangBatTu` | phần `#`; `POST /api/bat-tu`; `GET /api/bat-tu/bai`; sessionStorage |
| `/lich-van-nien` (`?che=ngay\|thang\|doi-ngay`) | `src/app/lich-van-nien/page.tsx` → `TrangLichVanNien` | `@nhatnguyet/am-lich`, `src/lib/lich/` |
| `/chon-ngay-tot` | `src/app/chon-ngay-tot/page.tsx` → `TrangChonNgayTot` | `src/lib/lich/chon-ngay.ts` |
| `/xem-tuoi` | `src/app/xem-tuoi/page.tsx` → `TrangXemTuoi` | `src/lib/lich/xem-tuoi.ts` |
| `/vao?tiep=` | `src/app/vao/page.tsx` → `NhapMa` | `POST /api/vao` |
| `/phuong-phap` | `src/app/phuong-phap/page.tsx` | Tĩnh + `phien-ban.ts` |
| `/thu-vien`, `/xem-hop` | `src/app/*/page.tsx` → `SapCo` | không (không gắn vào menu Mức 3) |
| `/robots.txt`, `/manifest.webmanifest` | `src/app/robots.ts`, `manifest.ts` | không |
| `POST /api/bat-tu` | `src/app/api/bat-tu/route.ts` | chạy `api/bat_tu.py` |
| `GET /api/bat-tu/bai` | `src/app/api/bat-tu/bai/route.ts` | `src/du-lieu/bat-tu-mau.json`; ba ca qua `api/bat_tu.py` khi bật biến |
| `POST /api/vao` | `src/app/api/vao/route.ts` | biến `MA_VAO_TRANG` |

**Thành phần dùng chung:** bảng đầy đủ ở `docs/thiet_ke/THANH_PHAN.md`.

**Bộ biến theme:** như Việc 2 (`src/styles/pa4/theme.css` chép từ PA4; `ngu-hanh.css`; `bat-tu.css` với `--bt-nen`, `--bt-nhan`, `[data-h]`). Màu thanh trình duyệt theo theme ở `MAU_THANH` (`src/lib/theme.ts`). Thêm một màu: biến gốc, vai trò theo `[data-theme]`, cặp đo ở `scripts/kiem/kiem_tuong_phan.mjs`. Thêm một theme: khối `[data-theme]` ở `theme.css` (qua nguồn PA4) và `ngu-hanh.css`, tên ở `THEMES` và `MAU_THANH` (`theme.ts`) và `scripts/kiem/chung.mjs`.

**Chữ giao diện:** `src/chu/vi.ts`, chia khối: `TEN_TRANG`, `MO_TA_TRANG`, `KHUNG`, `HOI_AI`, `TRANG_CHU`, `NHAP`, `DA_LAP`, `CHIA_SE`, `UNG_DUNG`, `LOI_TRANG`, `VAO`, `KET_QUA`, `TU_VI` (kèm nhãn tab), `BAT_TU`, `LUAN`, `CHUONG_BAT_TU`, `DOC_SANG`. Không gom: bài luận mẫu Tử Vi (`lib/tuvi/luan.ts`, `components/tuvi/phan-tich.tsx`) và chữ trong bản vẽ lá số (`components/tuvi/LaSo.tsx`, từ điển sao trong `lib/tuvi/core.ts`), vì bài mẫu sẽ thay bằng bộ luận nền và bản vẽ phải khớp nguồn PA4. Tên trường của phiếu luận ("thân", "dụng"…) là dữ liệu, giữ trong mã.

## Phần 4. Luồng dữ liệu

**Hồ sơ** (`src/lib/ho-so.ts`):
- mã 12 ký tự từ `crypto.getRandomValues`, bảng 32 ký tự `a–z` bỏ `l`, `o` và `2–9`; mã hợp lệ `^[a-z2-9]{8,24}$`;
- đường dẫn: `/ho-so/<mã>/<môn>#l=duong|am&d=YYYY-MM-DD&g=nam|nu&gio=HH:MM` (hoặc `chi=`), `nh=1` tháng nhuận, `mien=bac|nam`, `tz=<độ lệch>`, `mg=<múi giờ IANA>`, `nx=<năm xem>`; trạng thái đang đọc `c`, `t`, `tg`, `dv`, `ln`, `lt`, `cung` (B3). `ten`, `noi` chỉ có khi người dùng chọn "Kèm tên" lúc chia sẻ;
- đường dẫn cũ dạng `?…` vẫn đọc được, đổi sang `#` bằng `history.replaceState`;
- localStorage `hh-ho-so` (tối đa 500 hồ sơ), `hh-theme`, `hh-chat`, `hh-moc:<mã>`; sessionStorage `hh-bt:<băm>` (kết quả bộ tính). Mọi lần đọc ghi bọc try/catch; bị chặn thì giao diện báo và trang vẫn chạy theo đường dẫn. Xuất, nhập tệp: `xuatDanhSach`, `nhapDanhSach` (gộp, trùng mã giữ bản `sua` mới hơn).

**Năm xem:** Tử Vi `namXemTuVi()` (năm âm lịch của hôm nay); Bát tự gửi `hom_nay` cho Python, `chon_nam_xem` chạy bộ tính rồi lùi một năm nếu hôm nay trước lưu niên đầu (Lập Xuân). Trang ghi `nx` lên đường dẫn.

**Tử Vi:** `@nhatnguyet/ziwei` 0.4.0, `@nhatnguyet/am-lich` 0.4.0 → `lib/tuvi/core.ts` → `hinh.ts` → `LaSo.tsx`, `TrangTuVi.tsx`. Giờ đồng hồ dùng nguyên (không đổi múi giờ). **Bài luận nền WP7:** `tai-goi.ts` tải `/goi-luan/tu_vi/v1/{y_luan,loi}.json` (chép lúc dựng từ `luan/goi/tu_vi/v1` qua `chep_goi_luan.mjs`), `luanTuViNen()` (`src/lib/luan/tu-vi/`) sinh 13 chương ngay trên trình duyệt, còn `can_cu/<slug>.json` được tải lười khi mở mục "Căn cứ sách".

**Bát tự:**
- máy nhà: `POST /api/bat-tu` (thân tối đa 2 KB) → `chay-py.ts` chạy `python -X utf8 api/bat_tu.py` trong thư mục gốc `web/`, hạn chờ 30 giây → JSON;
- vào: `{lich, d, gio, gt, nhuan, mien?, tz?, nam_xem? | hom_nay?}`; ra: `{phieu, phieu_may, nam_xem, phien_ban: {goi, sha256, calc, may, nguon}}`; lỗi nhập: mã thoát 2, câu cho người đọc, HTTP 400; lỗi bộ tính: mã 1, HTTP 500, câu chung; quá hạn 504;
- `mien` gửi thành `--mien`, `tz` thành `--tz` của `bazi_calc.py` (múi giờ lịch sử Việt Nam do bộ tính tra);
- trang lưu kết quả trong sessionStorage theo băm (hồ sơ, năm xem, phiên bản bộ tính);
- kiểm khớp: `scripts/bat-tu/kiem_khop.mjs`, 4/4 ca trùng từng byte.

**Bài R12, căn cứ → chữ, hợp đồng API "đang luận":** như Việc 2 (xem `VIEC2_BAO_CAO.md`, Giai đoạn 4, 5). `GET /api/bat-tu/bai?ma=` trả `trang_thai` `xong` | `dang` (kèm `tien_do`, chương đã xong) | `chua` | `loi`.

**Trạng thái `chua`** ("Phần luận tự động chưa nối. Trang đang hiện lá số và các phép tính."): **phải bỏ khi có bài nền Bát tự** (WP8): hồ sơ nào cũng có bài nền ngay, API không còn trả `chua` cho hồ sơ lập từ trang nhập.

**Chỗ cắm gói dữ liệu luận** (`04` mục 8): chưa có. Đề xuất như Việc 2: gói ở `web/src/du-lieu/goi-luan/` hoặc `GET /api/luan/goi`; bộ ghép ở `web/src/lib/luan/`; đầu ra đổi sang `PhieuLuan`, `BaiLuan` của `doi.ts`, trả qua `GET /api/bat-tu/bai` với `nguon: "nen"`.

## Phần 5. Kiểm tra

Cần bản dựng chạy ở cổng 3100 (`npm run build`, rồi `npx next start -p 3100`). Mọi bộ kiểm giao diện chạy được bằng WebKit với `TRINH_DUYET=webkit`. Chạy lần lượt, không chạy song song với bộ ảnh: máy bận làm các phép so điểm ảnh và chờ dễ sai.

Lần chạy cuối: 28/11/2026, máy làm việc (Windows 11), bản dựng của nhánh `viec2b`. Cột "Việc 2" là số lần chạy cuối Việc 2 để so.

| Phép kiểm | Lệnh | Kiểm gì | Ngưỡng | Việc 2 | Việc 2b |
|---|---|---|---|---|---|
| Lint, kiểu | `npx eslint .`, `npx tsc --noEmit -p .` | | 0 lỗi, 0 cảnh báo | đạt | đạt, 21 s và 6 s |
| Hậu trường | `node scripts/kiem/kiem_hau_truong.mjs [nhóm]` | A1–A7, B1–B9 của `YEU_CAU_HAU_TRUONG.md`, trợ năng (lối bỏ qua, đọc tên chữ căn cứ), mã vào trang (máy chủ riêng ở cổng 3102, mã sinh ngẫu nhiên), bản chép bộ tính | mọi mục đạt | chưa có | 109/109, 100 s |
| Kiểm khớp bộ tính | `BAT_TU_CA_MAU=1 node scripts/bat-tu/kiem_khop.mjs` (máy chủ chạy không có biến này thì chỉ chạy lá số giả) | phieu.json, phieu_may.json qua web so với chạy thẳng script | trùng từng byte | 4/4, 5 s | 4/4, 6 s |
| Bộ đổi bài luận | `node scripts/bat-tu/kiem_doi.mjs` | đổi phiếu luận và bài của ba ca | khớp `BAO_CAO.md` của gói | 3/3 | 3/3, dưới 1 s |
| Kiểm khớp luận Tử Vi | `node scripts/tu-vi/kiem_khop_luan.mjs` | SHA-256 15/15 tệp, 50 vector (650 chương) TS vs Python, 100% `can_cu_ids` | khớp từng byte, `< 1.000 ms` | chưa có | **WP7 (03/12):** 50/50 khớp từng byte, TB 17,9 ms (max 35,4 ms), 0 thiếu căn cứ |
| Căn cứ → chữ | `node scripts/bat-tu/kiem_can_cu.mjs` | tỉ lệ chip tra được ô | ghi số | 367/554 (66%) | 367/554 (66%) |
| Tương phản | `node scripts/kiem/kiem_tuong_phan.mjs dong` | 87 cặp biến mỗi theme và chữ thật trên nền thật, 19 trang/trạng thái × 3 theme | chữ 4,5:1 (lớn 3:1), nét 3:1 | đạt hết | đạt hết, 102 s |
| Trợ năng | `node scripts/kiem/kiem_tro_nang.mjs` | vùng chạm 44 px, tên nút, nhãn ô nhập, alt ảnh ở khổ 390; **mới:** không tràn ngang ở khổ 390, thêm trang 404 và trang nhập mã; phóng 200% | 0 chỗ sai | đạt hết | đạt hết, 37 s |
| Trợ năng, WebKit | `TRINH_DUYET=webkit node scripts/kiem/kiem_tro_nang.mjs` | như trên | 0 chỗ sai | chưa có | đạt hết, 49 s |
| Tương tác Bát tự | `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` | hai chiều, Esc, ⤢, ⤓ PNG, bàn phím, mốc tình cảm, đang luận, lỗi, điện thoại | mọi mục đạt | 55/55 | 55/55, 24 s; WebKit 55/55, 35 s |
| Tương tác Tử Vi và khung chung | `node scripts/kiem/kiem_tuong_tac_tu_vi.mjs` | chọn cung, Esc, ⤢, tải, trang chủ, trang nhập (để trống, chọn đủ), theme | mọi mục đạt | 45/45 | 45/45, 22 s; WebKit 45/45, 32 s |
| Đường nối | `node scripts/kiem/kiem_duong_noi.mjs` | 5 lá số giả × 7 khổ × 3 theme | 0 ca sai | 105/105 | 105/105, 237 s |
| Ô cung và Tuần/Triệt Tử Vi | `node scripts/kiem/kiem_la_so_tu_vi.mjs` | chữ không tràn ô, nhãn Tuần/Triệt | 0 chỗ sai | đạt hết | đạt hết, 214 s |
| So điểm ảnh Tử Vi | `node scripts/kiem/so_tu_vi.mjs` | khung lá số so với PA4, 18 ca | chỉ khác do làm tròn | 15/18 trùng, 3 ca Tối đã giải thích | 13/18 trùng, 72 s. Ba ca Tối như Việc 2; hai ca 390 chọn Mệnh (Ấm, Tối) vượt ngưỡng 0,5% điểm ảnh vì những khối lệch 1–8/255, không phải lỗi trang (`VIEC2B_BAO_CAO.md`, Giai đoạn 6) |
| In và PDF | `node scripts/kiem/kiem_in.mjs [thư mục lưu PDF]` (Chromium) | hai môn × ba theme: số trang, không trang trắng, lá số gọn trang đầu, đầu và chân, số trang, chữ Việt đúng dấu, chữ Hán, phông nhúng; ô ẩn tên; Bát tự chưa có bài | mọi mục đạt | chưa có | 70 mục đạt, 160 s (Giai đoạn 8) |
| Bộ ảnh Việc 2b | `node scripts/kiem/chup_2b.mjs ../docs/thiet_ke/viec2b_anh` | 11 trạng thái × 1440, 390 × 3 theme, cộng ảnh hai phương án biểu tượng; báo tràn ngang, lỗi console | không tràn, không lỗi | chưa có | 66 ảnh và ảnh biểu tượng, không tràn, không lỗi (sau khi sửa thanh đầu ở 390), khoảng 3 phút |
| Bộ ảnh Việc 2 | `node scripts/kiem/chup.mjs <thư mục> [khổ] [theme] [trạng thái]` | bộ ảnh của Việc 2 | không tràn, không lỗi | 90 ảnh, không lỗi | không chạy lại (bộ Việc 2b thay) |

Bộ kiểm tìm theo chữ đã sửa theo nhãn tab mới của Tử Vi. Việc 2b không phép kiểm nào tụt. Ngày 29/11/2026 Antigravity đã chạy lại toàn bộ Phần 2 và Phần 5 khi nhận việc (chi tiết ở `docs/chuyen_giao/BAO_CAO_NHAN_VIEC.md`): dựng `14,18 s`, lint `28,43 s`, kiểu `5,40 s`; 15 phép kiểm Phần 5 đều khớp kết quả Việc 2b.

**Nhánh giao diện `alt-thien-ban` Vòng 2 (04/12/2026, chạy trên cổng `3101`):** thoát hoàn toàn `pa4/*.css` và `site.css` (`alt-theme.css`, `alt-base.css`, `alt.css`, `alt-tu-vi.css`, `bat-tu.css`, `in.css`, `use-reveal.ts`), chuyển Tử Vi & Bát Tự sang bố cục cuộn dọc `1240px`, thêm thẻ lật 3D 12 con giáp trên Trang chủ, Tuần/Triệt 1 thẻ trên đường giáp ranh Nam phái và giữ HTML 4×4 `cqw` trên di động. Kết quả kiểm thử đạt toàn bộ trên `3101`: `tsc`/`eslint`/`build` 0 lỗi (`22` route), `kiem_lich` (`5/5`), `kiem_khop_luan` (`50/50`, TB `17,5 ms`), `kiem_khop` (`1/1`), `kiem_doi` (`3/3`), `kiem_can_cu` (`367/554`), `kiem_hau_truong` (`109/109`), `kiem_cong_cu_muc3` (`22/22` Chromium & WebKit), `kiem_tuong_tac_tu_vi` (`36/36` Chromium & WebKit sau vá cuối), `kiem_tuong_tac_bat_tu` (`50/50` Chromium & WebKit), `kiem_tro_nang` (`0` lỗi Chromium & WebKit sau vá cuối), `kiem_tuong_phan dong` (`87/87` cặp × 3 theme + `29` trạng thái × 3 theme), `kiem_la_so_tu_vi` (`100%` gồm `6` cặp Tuần/Triệt & đồng vị), `kiem_duong_noi` (`105/105`), `kiem_in` (`30`/`16` trang × 3 theme, ẩn tên đủ 2 môn, Bát Tự gọn Trang 1 sau vá cuối) và chụp `52` ảnh đối chiếu `chup_alt.mjs` (`0` tràn ngang, `0` lỗi console). Chi tiết Vòng 1 & Vòng 2 xem tại `docs/thiet_ke/ALT_THIEN_BAN_BAO_CAO.md`.

**Kiểm tự động trên GitHub** (`.github/workflows/kiem-web.yml`, từ Việc 2b Giai đoạn 7, bổ sung `kiem_khop_luan.mjs` ở WP7): mỗi lần đẩy lên mọi nhánh và mỗi pull request, trên Ubuntu: lint, kiểu, dựng, kiểm khớp (lá số giả), kiểm khớp luận Tử Vi 50 vector, hậu trường, tương tác Tử Vi, tương tác Bát tự, trợ năng trên Chromium và WebKit; khoảng 7 phút. Bước đầu thất bại nếu `BAT_TU_CA_MAU` được đặt. Các bộ dài (đường nối, ô cung, so điểm ảnh, tương phản, bộ ảnh) vẫn chạy ở máy nhà. Bật bảo vệ nhánh `main`: hướng dẫn ở `VIEC2B_BAO_CAO.md`, Giai đoạn 7. Thêm một bộ kiểm vào máy kiểm: thêm một bước `run:` trong tệp workflow, giữ tổng thời gian dưới 8 phút.

**Ảnh chuẩn so điểm ảnh:** `so_tu_vi.mjs` dựng ảnh từ `docs/thiet_ke/phuong_an/pa4_kieu_ouranic.html` mỗi lần chạy, so với trang Next.js, ảnh lệch ghi vào `docs/thiet_ke/viec2_anh/so_tu_vi/`. Chỉ so khung lá số; hàng tab Tử Vi (đổi nhãn ở Việc 2b) nằm ngoài khung nên không làm lệch. Đổi giao diện Tử Vi có chủ đích thì sửa nguồn PA4 cho khớp.

**Bộ ảnh:** `scripts/kiem/chup.mjs` (bộ Việc 2) và `scripts/kiem/chup_2b.mjs` (bộ Việc 2b); kèm báo tràn ngang và lỗi console.

**Phải xem bằng mắt hoặc làm tay:** thẩm mỹ đường nối ở lá số dày; hộp thoại in; trình đọc màn hình (NVDA, VoiceOver) chưa thử; Zalo, Messenger, Safari trên điện thoại thật theo `docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`; ảnh ô can chi Windows so với Linux (B1) chưa so.

## Phần 6. Next.js 16 và thư viện

**Điểm khác mà mã dựa vào** (đọc trong `node_modules/next/dist/docs/`: app router, `cacheComponents`, dynamic APIs, `not-found`, `error`, `proxy`):
- một layout gốc `src/app/layout.tsx` (Việc 2 có hai nhóm `(site)`, `(thiet-ke)`; sau khi xóa `/thiet-ke/*` chỉ còn một, nên `not-found.tsx` ở gốc bắt được mọi đường không có);
- `cacheComponents: true`: chỗ đọc dữ liệu động nằm trong `<Suspense>`; trang chỉ dựng ở trình duyệt dùng `use(browser(...))` (`KetQua.tsx`); không được đọc đồng hồ (`Date.now()`) khi dựng sẵn, nên năm hiện tại đọc qua `useSyncExternalStore` (`useNamHienTai`);
- `error.tsx` nhận `retry` (ổn định từ 16.3), `global-error.tsx` tự có `<html>`, `<body>` và tự nạp CSS;
- middleware đổi tên thành **proxy** (`src/proxy.ts`, hàm `proxy`, `config.matcher` là hằng);
- ESLint 9 với luật React Compiler (không `setState` đồng bộ trong effect, không đọc ref hay gọi hàm không thuần khi vẽ);
- Tailwind 4 qua `@tailwindcss/turbopack`, trang website không dùng lớp Tailwind.

**Bẫy đã gặp:**
- `spawn` với tham số tính động làm Turbopack dò cả dự án ("Dynamic filesystem access"). Cách chạy: tham số là hằng hoặc tên tệp từ biến môi trường, đánh dấu `/* turbopackIgnore: true */` ở lệnh (`chay-py.ts`).
- `global-error.tsx` nạp thiếu một tệp CSS làm Next xếp lại thứ tự CSS chung: luật điện thoại trong `trang.css` bị luật gốc trong `o.css` đè (thấy ở WebKit). Nó phải nạp đúng các tệp và đúng thứ tự như `layout.tsx`.
- Next 16 theo dõi `history.replaceState` và vẽ lại; đối tượng hồ sơ phải ổn định theo khóa (thông tin sinh), nếu không mỗi lần ghi chỗ đang đọc vào `#` lại tính lại lá số hoặc gọi lại bộ tính (`KetQua.tsx`, `khoaSinh` trong `TrangBatTu.tsx`).
- `Date.now()` trong thành phần trang dựng sẵn làm dựng hỏng ("unstable value Date.now()").
- Kiểu `.next` cũ sau khi đổi cấu trúc thư mục, và bộ nhớ đệm Turbopack sau `npm ci`: xóa `.next` rồi dựng lại.
- `npm ci` khi máy chủ còn chạy: Windows khóa `lightningcss.win32-x64-msvc.node` (EPERM). Dừng máy chủ trước.
- Mã hồ sơ có chữ số `0`, `1` bị từ chối (bảng mã bỏ hai chữ số này); mã thử trong bộ kiểm cũng phải theo luật này.
- Dựng lại khi `next start` đang chạy làm máy chủ cũ thoát: dừng, dựng, chạy lại.
- Tệp trong kho có thể bị git đổi xuống dòng sang CRLF; script sửa tệp phải chịu được cả `\r\n`.
- `engine/bat_tu/**` có `-text` trong `.gitattributes`: git giữ nguyên từng byte để `chep_bo_tinh.mjs` so được với zip gốc trên mọi hệ điều hành. Đừng bỏ dòng này; thay bộ tính mới thì chép đúng byte từ zip.
- Máy chủ phụ trong bộ kiểm chạy qua shell: trên Linux phải dừng cả nhóm tiến trình (`dungMay` trong `kiem_hau_truong.mjs`).

**Phiên bản khóa:** `next` 16.4.6, `react`/`react-dom` 19.3.0, `eslint-config-next` 16.4.6, `tailwindcss` và `@tailwindcss/turbopack` 4.3.3, `@nhatnguyet/ziwei` 0.4.0, `@nhatnguyet/am-lich` 0.4.0, `playwright` 1.62.1. Không nâng `next`, `react`, hai gói `@nhatnguyet` mà không chạy lại toàn bộ Phần 5.

## Phần 7. Quyết định kỹ thuật

- **Chuyển PA4 sang React:** CSS chép nguyên bằng script, logic giữ tên hàm. So điểm ảnh được với PA4.
- **Đường nối dây ngoặc:** phần xếp thuần tính toán (`ve-duong.ts`) tách khỏi phần vẽ; mỗi quan hệ một làn; khe chân theo vai trò và độ xa làn; nét nền tạo khe ở chỗ cắt.
- **Container query:** khay là container `khay`, khung luận là container `luan`.
- **Gọi Python:** một nguồn bộ tính; chạy script như chạy tay. Bản triển khai mang theo bản chép đã kiểm SHA-256 (`chep_bo_tinh.mjs`), không viết lại.
- **Thông tin sinh ở phần `#`:** trang kết quả dựng hoàn toàn ở trình duyệt nên máy chủ không cần thông tin sinh; phần `#` không vào nhật ký máy chủ và máy làm ô xem trước. Chỉ `POST /api/bat-tu` mang ngày giờ trong thân yêu cầu.
- **Năm xem do bộ tính quyết:** trang không tự tính Lập Xuân hay Tết, để không lệch với bộ tính.
- **Lưu hồ sơ:** đường dẫn mang đủ thông tin sinh; localStorage là danh sách tiện tay, có xuất, nhập tệp.
- **Mã vào trang:** cookie chứa băm SHA-256 của mã (kèm chuỗi riêng), không chứa mã; so ở `proxy.ts` theo thời gian không đổi.
- **Ba theme:** `data-theme` đặt trước lần vẽ đầu, kèm `theme-color`.

## Phần 8. Lệch yêu cầu, nợ kỹ thuật, lỗi đã biết

| Mục | Mô tả | Mức | Cách sửa đề xuất | Tệp |
|---|---|---|---|---|
| Trạng thái "chưa có bài" | phải bỏ khi có bài nền Bát tự | nên sửa ở WP8 | API không trả `chua` cho hồ sơ lập từ trang nhập; bỏ `ChuaCo` | `KhungLuan.tsx`, `api/bat-tu/bai/route.ts` |
| Ô căn cứ theo đoạn | ở cuối chương, không theo đoạn | để sau | khi phiếu nối đoạn → K | `KhungLuan.tsx` |
| Nhãn độ chắc | nhãn R12, không phải ba nhãn của yêu cầu | để sau | chờ dự án Bát Tự | `KhungLuan.tsx` |
| Vùng chạm nhãn đường nối | 28–32 px (người dùng chốt giữ, D10) | đã chốt | giữ | `bat-tu.css` |
| Dữ liệu giả lập | `?gia=dang`, `?gia=loi`, `?gia=nem` (ném lỗi để kiểm trang lỗi); bài mẫu viết tay | nên sửa ở Việc 3 | thay bằng đường ống thật | `api/bat-tu/bai/route.ts`, `KetQua.tsx`, `du-lieu/bat-tu-mau/` |
| Hàm Python trên Vercel | chưa chạy thử | chặn khi triển khai | Phần 10 | `api/bat_tu.py` |
| Can trụ giờ 23:00–23:59 | Bát tự lấy can theo ngày hôm sau (Nhâm Tý), ô giữa lá số Tử Vi ghi Canh Tý; ngày giống nhau | chờ người dùng (D12) | thống nhất một cách nếu người dùng chọn | `lib/tuvi/core.ts`, bộ tính |
| Chữ chưa gom | chữ bản vẽ PA4 (`LaSo.tsx`); `phan-tich.tsx` đã bỏ chữ luận mẫu ở WP7 | đã chốt có lý do | giữ chữ PA4 theo `so_tu_vi.mjs` | Phần 3 |
| `KhayLaSo`, `TabChuong` chưa tách | viết thẳng trong trang môn | để sau | tách khi làm môn thứ ba | `TrangTuVi.tsx`, `TrangBatTu.tsx` |
| Trụ vận cạnh tứ trụ | chưa có | để sau | thêm cột vận | `BanTuTru.tsx` |
| In bài | đầu, chân và số trang dùng `@page` margin boxes, chỉ Chrome, Edge có; nơi khác không có số trang | chấp nhận | | `src/styles/in.css`, `src/lib/in.ts` |
| Chữ Hán trích sách trong bài mẫu Tử Vi | ngoài tập phông chữ Hán, dùng phông hệ thống | để sau | bỏ khi thay bài mẫu bằng bộ luận nền | `lib/tuvi/luan.ts` |
| Trình đọc màn hình, điện thoại thật | chưa thử | nên sửa | thử tay | |
| So điểm ảnh Tử Vi đếm cả lệch 1/255 | báo 13/18 "khác" dù mắt không thấy (khối lệch 1–8/255 do ghép lớp, xem `VIEC2B_BAO_CAO.md` Giai đoạn 6) | nên sửa | chỉ đếm điểm lệch trên 8/255 khi tính ngưỡng 0,5% | `scripts/kiem/so_tu_vi.mjs` |
| Ngày sinh ba ca ghi thẳng trong mã kiểm | `kiem_khop.mjs` ghi ngày giờ sinh ba ca người thật | nên sửa | đọc từ `goi_bat_tu/3_ca_mau_R12.0/BAO_CAO.md` lúc chạy | `scripts/bat-tu/kiem_khop.mjs` |
| `kiem_in.mjs` chưa chạy trên GitHub | thêm 160 s sẽ vượt mục tiêu 8 phút | để sau | tách thành workflow riêng hoặc chạy khi đổi tệp in | `.github/workflows/kiem-web.yml` |

Tìm `TODO|FIXME|giả lập|mock` trong `web/src`: "giả lập" ở route bài luận, chú thích đầu `TrangBatTu.tsx` và `KetQua.tsx` (đều đã ghi ở bảng). Không có `TODO`, `FIXME`, `mock`. Dựng và lint không còn cảnh báo.

## Phần 9. Riêng tư và an toàn trong mã

- **Chạm tới hồ sơ:** `lib/ho-so.ts`, `KetQua.tsx`, `LapLaSo.tsx`, `DaLap.tsx`, `ChiaSe.tsx`, `TrangBatTu.tsx` (gửi ngày giờ tới `POST /api/bat-tu`, lưu kết quả trong sessionStorage), `KhungLuan.tsx` (mốc tình cảm).
- **Thông tin sinh không lên máy chủ qua đường dẫn:** kiểm `kiem_hau_truong.mjs a2`. Nhật ký máy chủ không ghi thân yêu cầu; nhật ký của Python thay ngày giờ bằng `<…>`.
- **Ba ca người thật:** chỉ đọc trong `api/bat_tu.py` (`doc_bai`) từ `goi_bat_tu/3_ca_mau_R12.0/` khi `BAT_TU_CA_MAU=1`. `chep_bo_tinh.mjs` chỉ chép `engine/bat_tu`. Kiểm sau `npm run build` (28/11): tìm tên thư mục `3_ca_mau`, một đoạn bài luận của mỗi ca và ngày sinh của ba ca (hai cách viết) trong `web/.next` và `web/bo-tinh`.
  - `.next`: không thấy gì (0 tệp với mọi mẫu).
  - `bo-tinh` (bản chép bộ tính, chỉ chạy phía máy chủ, không phục vụ ra trình duyệt): không có bài, tên hay phiếu của ba ca, nhưng **có ngày giờ sinh, giới tính và một nơi sinh của ba ca** ở ca tự kiểm cuối `scripts/bazi_calc.py` và ví dụ trong `engine/01_TINH_VA_KHOA_DU_KIEN.md`, `engine/06_KHUNG_BAI_LUAN.md`, `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md`, `calendar/HUONG_DAN_TRA_2_BANG.md`. Đó là nội dung của bộ tính gốc (`engine/bat_tu`, không được sửa ở đây), nên đã ghi cho dự án Bát Tự thay bằng ca giả. Trước khi triển khai: hoặc dự án Bát Tự thay xong, hoặc người dùng chấp nhận.
  - Lệnh kiểm lại (chạy trong `web/`, chỉ in số tệp): `grep -rl "3_ca_mau" .next bo-tinh | wc -l`, và `grep -rlF "<ngày sinh>" .next bo-tinh | wc -l` với từng ngày sinh đọc từ tên tệp trong `goi_bat_tu/3_ca_mau_R12.0/`.
  - Mã kiểm `scripts/bat-tu/kiem_khop.mjs` cũng ghi ngày giờ sinh ba ca (chỉ dùng khi `BAT_TU_CA_MAU=1`, không vào bản dựng). Kho phải giữ riêng tư.
- **Mã vào trang:** chỉ trong biến môi trường; cookie chứa băm; bộ kiểm sinh mã ngẫu nhiên mỗi lần chạy.
- **Dịch vụ ngoài lúc chạy:** không. Phông tự chứa; `phong_han.mjs` gọi Google Fonts chỉ lúc làm, gửi danh sách chữ Hán.
- **Đầu HTTP:** `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy`; `robots.txt` chặn tất cả.
- **`.gitignore`:** `web/.gitignore` chặn `node_modules`, `.next`, `out`, `build`, `.env*`, `.vercel`, `*.pem`, `*.tsbuildinfo`, `/bo-tinh/`.

## Phần 10. Việc kế tiếp cho bên nhận

**Các bước triển khai dự kiến (D8 hoãn; chưa chạy `vercel`, chưa tạo dự án):**
1. Người dùng duyệt triển khai bản xem trước. Kho GitHub riêng tư nối với một dự án Vercel; thư mục gốc dự án là `web/`.
2. Lệnh dựng: `npm run build` (chạy `chep_bo_tinh.mjs` trước). Vercel dựng từ kho nên có `engine/` và zip gốc ở thư mục cha: cần đặt "Root Directory" là `web` và bật lấy tệp ngoài thư mục gốc, hoặc chạy bước chép trước khi đẩy lên. Kiểm dòng "76 tệp, bộ tính R12.2" trong nhật ký dựng.
3. **Hàm Python, cách chính:** theo cách Next.js đang dùng: `web/api/bat_tu.py` là một hàm Python của Vercel (lớp `handler`), route Next.js `POST /api/bat-tu` hiện gọi Python bằng tiến trình con nên **không chạy được trên Vercel**; trên Vercel cần cho `POST /api/bat-tu` trỏ tới hàm Python (rewrite trong `vercel.json`) hoặc gọi hàm Python qua HTTP từ route. Hàm Python đọc `bo-tinh/bat_tu` (đưa vào hàm bằng `includeFiles` của hàm Python, hoặc `outputFileTracingIncludes` nếu vẫn gọi từ Next).
4. **Cách dự phòng:** Vercel Services (đang beta): một service Next.js, một service Python, `rewrites` chuyển `/api/bat-tu` sang service Python.
5. Biến môi trường trên Vercel: `MA_VAO_TRANG` (người dùng đặt, gửi cho bạn bè qua kênh riêng). **Không đặt** `BAT_TU_CA_MAU`. Không cần khóa bí mật nào khác.
6. Phép kiểm chạy lại trên bản triển khai: `kiem_khop.mjs` (lá số giả) với `BASE` trỏ tới bản triển khai; ba ca không có trong bản dựng (lệnh ở Phần 9, chạy trên thư mục kết quả dựng); `kiem_hau_truong.mjs a2,a3,ma` (đầu HTTP, không lộ thông tin sinh, mã vào trang); đo thời gian chờ bộ tính lần đầu (B4).
7. Sau đó gắn tên miền (chưa làm, ngoài phạm vi).

**Việc khác:**
1. Bộ khớp, chọn, ghép bằng TypeScript khi có bản Python của Antigravity (`04` mục 8).
2. Tab căn cứ và khung luận đọc dữ liệu bài nền, giữ cả nguồn R12; bỏ trạng thái `chua`.
3. Lớp riêng tư đầy đủ (F8): thay mã vào trang chung bằng quyền theo hồ sơ.
4. Nối Hỏi AI (sau v1): `components/khung/HoiAI.tsx`; lưu ý riêng tư của ngày giờ sinh.
5. Phần mở rộng của Việc 2b: kiểm tự động trên GitHub (Giai đoạn 7) và in, PDF (Giai đoạn 8) đã làm; khung bài nền Tử Vi, trang Phương pháp, hiệu năng hoãn theo điều chỉnh 28/11 (xem `VIEC2B_BAO_CAO.md`).

## Phần 11. Còn mở

Xem "Cần người dùng quyết" ở cuối `docs/thiet_ke/VIEC2B_BAO_CAO.md` và `docs/thiet_ke/VIEC2_BAO_CAO.md`, cùng "Cần dự án Bát Tự làm" ở cả hai.
