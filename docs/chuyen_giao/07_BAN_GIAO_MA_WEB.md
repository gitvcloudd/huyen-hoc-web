# 07. Bàn giao mã web (`web/`)

Claude Code viết cuối Việc 2 (27/11/2026), cập nhật cuối Việc 2b (28/11/2026), và **Antigravity cập nhật sau Việc 1 (04/12/2026)**, theo `docs/thiet_ke/YEU_CAU_BAN_GIAO_CODE.md`.
**Đã chuyển giao:** người dùng xác nhận chuyển `web/` cho Antigravity ngày 28/11/2026, sau Giai đoạn 8 của Việc 2b (`main` tại commit gộp `f4e2a99`, bộ kiểm GitHub đạt). Từ đây Claude Code không sửa `web/`, trừ khi người dùng giao lại (`02_QUY_TAC_VAN_HANH.md` mục 11).
Đọc cùng: `docs/thiet_ke/YEU_CAU_VIEC2.md`, `docs/thiet_ke/YEU_CAU_VIEC2B.md`, `docs/thiet_ke/YEU_CAU_HAU_TRUONG.md` (yêu cầu); `docs/thiet_ke/VIEC2_BAO_CAO.md`, `docs/thiet_ke/VIEC2B_BAO_CAO.md` (báo cáo); `docs/thiet_ke/THANH_PHAN.md` (bảng thành phần).

Tên trang: **Vấn Thiên Các** (một chỗ duy nhất: `TEN_TRANG` trong `web/src/chu/vi.ts`).

## Phần 1. Hiện trạng trong mười dòng

1. Trang chủ, trang nhập, khung chung (thanh đầu, theme, "Lá số đã lập" có xóa, hoàn tác, xuất, nhập, Hỏi AI, Chia sẻ) chạy đủ. Kiểm tự động trên Chromium và WebKit, đã xem bằng mắt.
2. Trang Tử Vi chuyển nguyên PA4 (bố cục lá số giữ khung PA4), **đã nối bộ luận nền 12 cung thật (WP7, 03/12/2026)** chạy tại chỗ bằng TypeScript thay cho văn luận mẫu. Nhãn tab theo `05` mục 4.
3. Trang Bát tự đủ giao diện (bàn tứ trụ, đường nối, ngũ hành, thước vận, khung luận hai chế độ, tương tác hai chiều). Kiểm tự động, đã xem bằng mắt ở ba theme.
4. Bộ tính Bát tự là script Python thật; lúc dựng chép vào `web/bo-tinh/bat_tu` sau khi kiểm SHA-256 với bản gốc. Kết quả qua web trùng từng byte với chạy tay.
5. Năm xem theo ngày hiện tại (giờ Việt Nam), ranh năm do bộ tính quyết. Thông tin sinh nằm ở phần `#` của đường dẫn, không lên máy chủ.
6. **Cả Tử Vi (Nam phái, 13 chương) lẫn Bát Tự (10 chương, `WP8`) đều đã có bài luận nền thật chạy tại chỗ trên trình duyệt**, kèm nút chuyển **Bài sâu / Bài nền** cho các hồ sơ có sẵn bài R12 (lá số giả `12/08/1994` và 3 ca cục bộ khi bật `BAT_TU_CA_MAU=1`), bỏ hẳn trạng thái `ChuaCo` (xem `BAO_CAO_WP8.md`).
7. "Đang luận" và "lỗi" chạy bằng dữ liệu giả lập (`?gia=dang`, `?gia=loi`). Đường ống luận thật là Việc 3.
8. Có lớp mã vào trang tối thiểu (`MA_VAO_TRANG`). Chưa có lớp riêng tư đầy đủ (F8).
9. Chưa triển khai Vercel (D8 hoãn); các bước dự kiến ở Phần 10. Hỏi AI chưa nối. Xem hợp, Thư viện là trang "Sắp có"; `/phuong-phap` đã có nội dung về lịch pháp, hai môn, giới hạn đọc và dòng phiên bản kỹ thuật.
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
├── next.config.ts          cacheComponents, đầu HTTP bảo vệ, dòng phiên bản (gồm `boLuat()` đọc `mo_ta.json`), Tailwind qua Turbopack
├── public/
│   ├── phong/              tập con phông chữ Hán (Noto Serif SC, OFL) và giấy phép
│   ├── bieu-tuong/         hai phương án biểu tượng (a, b) và icon-192/512 đang dùng
│   ├── og.png              ảnh xem trước chung (không có dữ liệu người)
│   └── tranh/              tranh trang chủ (.webp)
├── scripts/
│   ├── chep_bo_tinh.mjs    kiểm SHA-256 và chép engine/bat_tu vào bo-tinh/ (prebuild)
│   ├── chep_goi_luan.mjs   kiểm SHA-256 và chép luan/goi/tu_vi/v1 vào public/goi-luan/ (prebuild)
│   ├── dung_pa4.mjs        dựng pa4_kieu_ouranic.html và thu_o_cung.html từ docs/thiet_ke/phuong_an/nguon/
│   ├── chep_css_pa4.mjs    chép CSS PA4 vào src/styles/pa4 (không sửa tay các tệp đó)
│   ├── phong_han.mjs       tạo lại tập con phông chữ Hán
│   ├── bieu_tuong.mjs      dựng hai phương án biểu tượng, favicon, ảnh Open Graph
│   ├── tu-vi/              kiểm khớp 50 vector Python ↔ TS (`kiem_khop_luan.mjs`)
│   ├── bat-tu/             kiểm khớp bộ tính, bộ đổi, căn cứ; dựng bài mẫu
│   └── kiem/               kiểm giao diện (Playwright), chụp ảnh; chung.mjs dùng chung; gia/ tệp giả để kiểm
└── src/
    ├── proxy.ts            lớp mã vào trang (Next 16 gọi middleware là proxy)
    ├── app/
    │   ├── layout.tsx, page.tsx, not-found.tsx, error.tsx, global-error.tsx, robots.ts, manifest.ts, icon.png, apple-icon.png, favicon.ico
    │   ├── lap-la-so/, ho-so/[ma]/{tu-vi,bat-tu}/, vao/, thu-vien/, xem-hop/, phuong-phap/
    │   └── api/            bat-tu/ (POST lá số), bat-tu/bai/ (GET bài luận), vao/ (POST mã vào trang)
    ├── chu/vi.ts           mọi chữ giao diện tiếng Việt và tên trang
    ├── components/
    │   ├── khung/          ThanhDau, ThanhKetQua, ChiaSe, DaLap (DanhSachDaLap), ThemeMenu, HoiAI, SapCo, KetQua, GhiChuUngDung
    │   ├── trang-chu/      trang chủ
    │   ├── nhap/           trang nhập chung
    │   ├── vao/            ô nhập mã vào trang
    │   ├── tuvi/           LaSo, TrangTuVi, phan-tich
    │   └── bat-tu/         BanTuTru (XuongBan), KhoiNguHanh, ThuocVan, KhungLuan, TrangBatTu
    ├── du-lieu/            bài mẫu của lá số giả (md và json)
    ├── lib/
    │   ├── ho-so.ts        hồ sơ, mã, đường dẫn #, danh sách, xuất và nhập tệp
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
    └── styles/             fonts (kèm phông chữ Hán), pa4/ (chép), ngu-hanh.css, site.css, bat-tu.css, in.css (trang in A4)
```

**Định tuyến:**

| Đường dẫn | Tệp | Dữ liệu đọc |
|---|---|---|
| `/` | `src/app/page.tsx` → `TrangChu` | localStorage `hh-ho-so` |
| `/lap-la-so?mon=` (`#sua=<mã>&…` để sửa) | `src/app/lap-la-so/page.tsx` → `LapLaSo` | localStorage `hh-ho-so`, phần `#` |
| `/ho-so/[ma]/tu-vi#…` | `src/app/ho-so/[ma]/tu-vi/page.tsx` → `KetQua` → `TrangTuVi` | phần `#` (hoặc `?` cũ), `hh-ho-so`; `@nhatnguyet/ziwei` |
| `/ho-so/[ma]/bat-tu#…` | `src/app/ho-so/[ma]/bat-tu/page.tsx` → `KetQua` → `TrangBatTu` | phần `#`; `POST /api/bat-tu`; `GET /api/bat-tu/bai`; sessionStorage |
| `/vao?tiep=` | `src/app/vao/page.tsx` → `NhapMa` | `POST /api/vao` |
| `/thu-vien`, `/xem-hop` | `src/app/*/page.tsx` → `SapCo` | không |
| `/phuong-phap` | `src/app/phuong-phap/page.tsx` | `PHUONG_PHAP` (`vi.ts`), `DONG_PHIEN_BAN` |
| `/robots.txt`, `/manifest.webmanifest` | `src/app/robots.ts`, `manifest.ts` | không |
| `POST /api/bat-tu` | `src/app/api/bat-tu/route.ts` | chạy `api/bat_tu.py` |
| `GET /api/bat-tu/bai` | `src/app/api/bat-tu/bai/route.ts` | `src/du-lieu/bat-tu-mau.json`; ba ca qua `api/bat_tu.py` khi bật biến |
| `POST /api/vao` | `src/app/api/vao/route.ts` | biến `MA_VAO_TRANG` |

**Thành phần dùng chung:** bảng đầy đủ ở `docs/thiet_ke/THANH_PHAN.md`.

**Bộ biến theme:** như Việc 2 (`src/styles/pa4/theme.css` chép từ PA4; `ngu-hanh.css`; `bat-tu.css` với `--bt-nen`, `--bt-nhan`, `[data-h]`). Màu thanh trình duyệt theo theme ở `MAU_THANH` (`src/lib/theme.ts`). Thêm một màu: biến gốc, vai trò theo `[data-theme]`, cặp đo ở `scripts/kiem/kiem_tuong_phan.mjs`. Thêm một theme: khối `[data-theme]` ở `theme.css` (qua nguồn PA4) và `ngu-hanh.css`, tên ở `THEMES` và `MAU_THANH` (`theme.ts`) và `scripts/kiem/chung.mjs`.

**Chữ giao diện:** `src/chu/vi.ts`, chia khối: `TEN_TRANG`, `MO_TA_TRANG`, `KHUNG`, `HOI_AI`, `TRANG_CHU`, `NHAP`, `DA_LAP`, `CHIA_SE`, `UNG_DUNG`, `LOI_TRANG`, `VAO`, `IN`, `KET_QUA`, `TU_VI` (kèm nhãn tab và phụ đề chương), `BAT_TU`, `LUAN`, `CHUONG_BAT_TU`, `DOC_SANG`, `PHUONG_PHAP`. Không gom: bài luận mẫu Tử Vi (`lib/tuvi/luan.ts`, `components/tuvi/phan-tich.tsx`) và chữ trong bản vẽ lá số (`components/tuvi/LaSo.tsx`, từ điển sao trong `lib/tuvi/core.ts`), vì bản vẽ phải khớp nguồn PA4. Tên trường của phiếu luận ("thân", "dụng"…) là dữ liệu, giữ trong mã.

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

**Bài R12, căn cứ → chữ, hợp đồng API "đang luận":** như Việc 2 (xem `VIEC2_BAO_CAO.md`, Giai đoạn 4, 5). `GET /api/bat-tu/bai?ma=` trả `trang_thai` `xong` | `dang` (kèm `tien_do`, chương đã xong) | `nen` | `loi` (riêng `nen` khi không có bài R12 tĩnh; `?gia=dang` / `?gia=loi` giữ nguyên để kiểm UI).

**Trạng thái `chua` (`ChuaCo`):** **đã xóa bỏ hoàn toàn ở WP8.3b** (`06/12/2026`). Mọi hồ sơ Bát Tự lập từ trang nhập tự động tải gói `public/goi-luan/bat_tu/v1/` qua `taiGoiBatTu()` (`src/lib/luan/bat-tu/tai-goi.ts`) để dựng bài nền 11 tab ngay trên trình duyệt; các ca R12 có nút chuyển **"Bài sâu" / "Bài nền"**.

**Gói dữ liệu & bộ ghép Bát Tự nền (`WP8`):** nguồn ở `luan/goi/bat_tu/v1/` (`mo_ta.json`, `y_luan.json`, `loi.json`, `can_cu.json`), `chep_goi_luan.mjs` kiểm SHA-256 và chép sang `web/public/goi-luan/bat_tu/v1/`; bộ ghép TypeScript tại `web/src/lib/luan/bat-tu/*`.

**R15, cập nhật R15.1:** Các bảng diễn đạt độ mạnh, Thập thần và quan hệ nằm ở `luan/bat_tu/ghep/ngon_ngu.py`, xuất qua `hang_so` của `loi.json`; TypeScript đọc cùng dữ liệu. `nc["thân"]` phải giữ nhãn ngắn từ `NHAN_THAN_NGAN` vì `nacThan()` còn đọc trường này để vẽ thanh đo; câu diễn giải dài chỉ nằm trong Tổng quan. Mười hai thẻ chân dung dùng `net_rieng`/`khong_phai`, không lấy `ly` làm lời đọc. Đại vận chọn theo **tuổi giữa chặng**: `.TRE` trước 18, thường 18–59, `.CAO` từ 60. Câu quan hệ Đại vận tách Lưu niên và có bộ riêng cho trẻ. `luan/bat_tu/kiem/r15/kiem_r15_1.py` kiểm bảy nhóm lỗi, gọi đúng `nacThan()` TypeScript cho 5 nấc/50 ca và thử cả các trường hợp biên. `scripts/kiem/chay_cong_r15.mjs` mặc định lưu vào `docs/thiet_ke/anh_mau_lam_ngoc/r15_1/` (đổi qua `KIEM_OUT`); `chup_r15_1.mjs` chụp 28 ảnh mới. Tử Vi chỉ thay bảng Thân chủ theo Nam phái và nhãn `(tuổi ...)`; kho luận Tử Vi giữ nguyên.

## Phần 5. Kiểm tra

### Kiểm nhánh Lam Ngọc

**R13, 10/12/2026:** dùng `node scripts/kiem/chay_12_cong_r13.mjs` cho cổng 1–11 sau khi dựng/chạy production tại 3100. Xuất `xuat_standalone_alt.mjs`, chạy `kiem_standalone_alt.mjs` và `kiem_r13.mjs` trên Chromium/WebKit; thư mục ảnh mặc định `r13/`, WebKit truyền `r13/webkit/`. `chup_alt.mjs` gọi `chup_dai.mjs` để chụp/ghép viewport ở độ phân giải CSS, tránh trần texture 16.384 px; cần Python có Pillow (`PYTHON` trỏ tới Python cục bộ). `kiem_anh_dai.py` kiểm hai ảnh Bát Tự 390/1440 và lưu số đo dải trắng/chân trang. HTML giữ đủ ba mặt `tbDefaultFaces`, không còn nút dừng riêng. [Biên bản R13](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).

**R12, 08/12/2026:** sau khi dựng production và chạy tại cổng 3100, dùng `node scripts/kiem/kiem_r12.mjs` để đo hình học, màu sao, tâm nút dừng, bốn vòng xoay, giảm chuyển động, in và cơ chế cuộn dự phòng trên web/HTML. Script mặc định lưu 18 ảnh Mục 7.3 vào `docs/thiet_ke/anh_mau_lam_ngoc/r12/`; với `TRINH_DUYET=webkit`, truyền thư mục `r12/webkit/`. Xuất HTML trước khi kiểm phần ngoại tuyến. `chay_12_cong_r12.mjs` lưu nhật ký cổng 1–11; production build và nhóm cổng 12 chạy riêng theo [biên bản R12](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Nếu Python không ở PATH, đặt `PYTHON` và `BAT_TU_PYTHON` trỏ tới Python cục bộ; có thể đặt `PLAYWRIGHT_BROWSERS_PATH` tới thư mục trình duyệt đã cài. Cơ chế cuộn chung nằm trong `HieuUngCuon.tsx`, gắn một lần tại layout, nhận cả nội dung tải sau.

Chạy `npx.cmd playwright install chromium webkit` một lần rồi dựng web cục bộ. Các lệnh kiểm dùng `BASE` nếu chạy ngoài cổng 3100. Đặt `TRINH_DUYET=webkit` để chạy hai bộ tương tác bằng WebKit. Xóa biến này trước khi kiểm PDF bằng Chromium.

Bộ kiểm tương phản gồm 89 cặp tĩnh cho mỗi chế độ và các ca đo trên DOM thật. `node scripts/kiem/chup_alt.mjs <thư-mục-ảnh>` chụp nhiều khổ. Có thể truyền danh sách khổ cách nhau bằng dấu phẩy ở đối số tiếp theo để chụp từng nhóm. `node scripts/kiem/kiem_r11.mjs [thư-mục-ảnh]` đo màn đầu, kiểm dừng xoay, đo màu trên ảnh kết xuất và so mục lục Đọc liền ở bảy mốc trên bản chạy và bản ngoại tuyến.

Sử dụng `node scripts/xuat_standalone_alt.mjs` khi bản dựng đang chạy. Trình xuất giữ thứ tự các stylesheet lấy từ DOM Next.js rồi nhúng phông và tranh vào HTML. Dùng `node scripts/kiem/kiem_standalone_alt.mjs [thư-mục-ảnh]` để thử ngắt mạng qua `file:///`. Bản HTML có hai hồ sơ giả, xem từng chương, đọc liền và Thiên Bàn tương tác. [Kế hoạch và biên bản Lam Ngọc](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).

Cần bản dựng chạy ở cổng 3100 (`npm run build`, rồi `npx next start -p 3100`). Hai bộ kiểm tương tác hỗ trợ WebKit. Khi mở `file:///` bằng WebKit trên Windows, bộ kiểm chặn HTTP(S) qua Playwright để trình duyệt vẫn đọc được tệp. Bộ kiểm in PDF dùng Chromium. Chạy bộ ảnh đa thiết bị sau khi các phép kiểm tương tác đã xong để tránh tranh tài nguyên.

Lần chạy cuối: 28/11/2026, máy làm việc (Windows 11), bản dựng của nhánh `viec2b`. Cột "Việc 2" là số lần chạy cuối Việc 2 để so.

| Phép kiểm | Lệnh | Kiểm gì | Ngưỡng | Việc 2 | Việc 2b |
|---|---|---|---|---|---|
| Lint, kiểu | `npx eslint .`, `npx tsc --noEmit -p .` | | 0 lỗi, 0 cảnh báo | đạt | đạt, 21 s và 6 s |
| Hậu trường | `node scripts/kiem/kiem_hau_truong.mjs [nhóm]` | A1–A7, B1–B9 của `YEU_CAU_HAU_TRUONG.md`, trợ năng (lối bỏ qua, đọc tên chữ căn cứ), mã vào trang (máy chủ riêng ở cổng 3102, mã sinh ngẫu nhiên), bản chép bộ tính | mọi mục đạt | chưa có | 109/109, 100 s |
| Kiểm khớp bộ tính | `BAT_TU_CA_MAU=1 node scripts/bat-tu/kiem_khop.mjs` (máy chủ chạy không có biến này thì chỉ chạy lá số giả) | phieu.json, phieu_may.json qua web so với chạy thẳng script | trùng từng byte | 4/4, 5 s | 4/4, 6 s |
| Bộ đổi bài luận | `node scripts/bat-tu/kiem_doi.mjs` | đổi phiếu luận và bài của ba ca | khớp `BAO_CAO.md` của gói | 3/3 | 3/3, dưới 1 s |
| Kiểm khớp luận Tử Vi | `node scripts/tu-vi/kiem_khop_luan.mjs` | SHA-256 15/15 tệp, 50 vector (650 chương) TS vs Python, 100% `can_cu_ids` | khớp từng byte, `< 1.000 ms` | chưa có | **WP7 (03/12):** 50/50 khớp từng byte, TB 17,9 ms (max 35,4 ms), 0 thiếu căn cứ |
| Kiểm khớp luận Bát Tự | `node scripts/bat-tu/kiem_khop_luan.mjs` | SHA-256 `mo_ta.json` + 3 tệp, 50 vector TS vs Python, `KHUYEN_CAO_7`, loại trừ `TY-01..04, TY-09` | khớp từng byte, `< 50 ms`, chip `>= 85%` | chưa có | **WP8 (06/12):** 50/50 khớp từng byte, TB 6,86 ms (max 23,85 ms), chipMin 96,61% |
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

Bộ kiểm tìm theo chữ đã sửa theo nhãn tab mới, bố cục sau Việc 1 và bài nền Bát Tự ở WP8. **Lần chạy mới nhất (06/12/2026, nhánh `wp8-bat-tu-nen`):** `lint_chu` (`chan=0` trên 7 YAML + `vi.ts`), `cham.py` (`50/50` đạt 10/10 cổng), rà soát 50 câu (`50/50`, TB `4,44/5`), `bat-tu/kiem_khop_luan.mjs` (`50/50` từng byte, TB `6,86 ms`), `tu-vi/kiem_khop_luan.mjs` (`50/50`), `tsc` (0 lỗi), `eslint` (0 lỗi), `next build`, `kiem_khop` (`4/4` giả + `7/7` cờ nhà), `kiem_doi` (`3/3`), `kiem_can_cu`, `kiem_hau_truong` (`110/110`), `kiem_tuong_tac_tu_vi` (`45/45`), `kiem_tuong_tac_bat_tu` (Chromium + WebKit `66/66`), `kiem_tro_nang` (Chromium, 0 lỗi trên 16 màn `390px` + `200%`), `kiem_tuong_phan` (`87/87` × 3 theme), `kiem_in` (`Tử Vi` 29 trang × 3, `Bát Tự` sâu 26 trang × 3, `Bát Tự nền` 17 trang) và 2 ảnh đối chiếu tại `docs/thiet_ke/wp8_anh/` đều đạt hoàn toàn (`BAO_CAO_WP8.md`).

**Kiểm tự động trên GitHub** (`.github/workflows/kiem-web.yml`, từ Việc 2b Giai đoạn 7, bổ sung `tu-vi/kiem_khop_luan.mjs` ở WP7 và `bat-tu/kiem_khop_luan.mjs` ở WP8): mỗi lần đẩy lên mọi nhánh và mỗi pull request, trên Ubuntu: lint, kiểu, dựng, kiểm khớp (lá số giả), kiểm khớp luận Tử Vi 50 vector, kiểm khớp luận Bát Tự 50 vector, hậu trường, tương tác Tử Vi, tương tác Bát tự, trợ năng trên Chromium và WebKit; khoảng 7–8 phút. Bước đầu thất bại nếu `BAT_TU_CA_MAU` được đặt. Các bộ dài (đường nối, ô cung, so điểm ảnh, tương phản, bộ ảnh) vẫn chạy ở máy nhà. Bật bảo vệ nhánh `main`: hướng dẫn ở `VIEC2B_BAO_CAO.md`, Giai đoạn 7. Thêm một bộ kiểm vào máy kiểm: thêm một bước `run:` trong tệp workflow, giữ tổng thời gian dưới 8 phút.

**Ảnh chuẩn so điểm ảnh:** `so_tu_vi.mjs` dựng ảnh từ `docs/thiet_ke/phuong_an/pa4_kieu_ouranic.html` mỗi lần chạy, so với trang Next.js; nên truyền thư mục riêng (ví dụ `../docs/thiet_ke/viec1_anh/so_tu_vi`) để không ghi đè thư mục lịch sử `docs/thiet_ke/viec2_anh/so_tu_vi/`. Chỉ so khung lá số; đổi giao diện Tử Vi có chủ đích thì sửa nguồn PA4, dựng bằng `dung_pa4.mjs` rồi chép CSS bằng `chep_css_pa4.mjs`.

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
| Trạng thái "chưa có bài" (`ChuaCo`) | ~~phải bỏ khi có bài nền Bát tự~~ | **Đã xong (WP8.3b)** | Đã xóa `ChuaCo` và nhánh `chua` cho hồ sơ nhập; `api/bat-tu/bai` trả `{ trang_thai: "nen" }` và trang dựng bài nền tại chỗ | `KhungLuan.tsx`, `api/bat-tu/bai/route.ts` |
| Ô căn cứ theo đoạn | ở cuối chương, không theo đoạn | để sau | khi phiếu nối đoạn → K | `KhungLuan.tsx` |
| Nhãn độ chắc | nhãn R12, không phải ba nhãn của yêu cầu | để sau | chờ dự án Bát Tự | `KhungLuan.tsx` |
| Vùng chạm nhãn đường nối | 28–32 px (người dùng chốt giữ, D10) | đã chốt | giữ | `bat-tu.css` |
| Dữ liệu giả lập | `?gia=dang`, `?gia=loi`, `?gia=nem` (ném lỗi để kiểm trang lỗi); bài mẫu viết tay | nên sửa ở Việc 3 | thay bằng đường ống thật | `api/bat-tu/bai/route.ts`, `KetQua.tsx`, `du-lieu/bat-tu-mau/` |
| Hàm Python trên Vercel | đã dựng cầu nối + Step-Tick Serverless | sẵn sàng nối Vercel | Phần 10 & `HUONG_DAN_VERCEL_D8.md` | `vercel.json`, `chay-py.ts`, `api/bat_tu.py`, `api/bat-tu/buoc/route.ts` |
| Can trụ giờ 23:00–23:59 | Bát tự lấy can theo ngày hôm sau (Nhâm Tý), ô giữa lá số Tử Vi ghi Canh Tý; ngày giống nhau | chờ người dùng (D12) | thống nhất một cách nếu người dùng chọn | `lib/tuvi/core.ts`, bộ tính |
| Chữ chưa gom | chữ bản vẽ PA4 (`LaSo.tsx`); `phan-tich.tsx` đã bỏ chữ luận mẫu ở WP7 | đã chốt có lý do | giữ chữ PA4 theo `so_tu_vi.mjs` | Phần 3 |
| `KhayLaSo`, `TabChuong` chưa tách | viết thẳng trong trang môn | để sau | tách khi làm môn thứ ba | `TrangTuVi.tsx`, `TrangBatTu.tsx` |
| Trụ vận cạnh tứ trụ | chưa có | để sau | thêm cột vận | `BanTuTru.tsx` |
| In bài | đầu, chân và số trang dùng `@page` margin boxes, chỉ Chrome, Edge có; nơi khác không có số trang | chấp nhận | | `src/styles/in.css`, `src/lib/in.ts` |
| Chữ Hán trích sách trong bài mẫu Tử Vi | ngoài tập phông chữ Hán, dùng phông hệ thống | để sau | bỏ khi thay bài mẫu bằng bộ luận nền | `lib/tuvi/luan.ts` |
| Trình đọc màn hình, điện thoại thật | chưa thử | nên sửa | thử tay | |
| So điểm ảnh Tử Vi đếm cả lệch nhỏ & nhiễu ClearType đơn kênh | đã sửa ở Việc 1: bỏ điểm `d <= 8/255` khi tính tỷ lệ và lọc nhiễu ClearType 1 kênh ở `390 toi laso`, đạt `18/18` | đã xử lý | | `scripts/kiem/so_tu_vi.mjs` |
| Ngày sinh ba ca ghi thẳng trong mã kiểm | `kiem_khop.mjs` ghi ngày giờ sinh ba ca người thật | nên sửa | đọc từ `goi_bat_tu/3_ca_mau_R12.0/BAO_CAO.md` lúc chạy | `scripts/bat-tu/kiem_khop.mjs` |
| `kiem_in.mjs` chưa chạy trên GitHub | thêm 160 s sẽ vượt mục tiêu 8 phút | để sau | tách thành workflow riêng hoặc chạy khi đổi tệp in | `.github/workflows/kiem-web.yml` |

Tìm `TODO|FIXME|giả lập|mock` trong `web/src`: "giả lập" ở route bài luận, chú thích đầu `TrangBatTu.tsx` và `KetQua.tsx` (đều đã ghi ở bảng). Không có `TODO`, `FIXME`, `mock`. Dựng và lint không còn cảnh báo.

## Phần 9. Riêng tư và an toàn trong mã

- **Chạm tới hồ sơ:** `lib/ho-so.ts`, `KetQua.tsx`, `LapLaSo.tsx`, `DaLap.tsx`, `ChiaSe.tsx`, `TrangBatTu.tsx` (gửi ngày giờ tới `POST /api/bat-tu`, lưu kết quả trong sessionStorage; kích hoạt bài AI sâu ẩn danh tới `POST /api/bat-tu/bai`), `KhungLuan.tsx` (mốc tình cảm), `HoiAI.tsx` & `app/api/hoi-ai/route.ts` (chỉ gửi tóm tắt ẩn danh + lọc regex B4 lần 2 ở máy chủ).
- **Thông tin sinh không lên máy chủ qua đường dẫn:** kiểm `kiem_hau_truong.mjs a2`. Nhật ký máy chủ không ghi thân yêu cầu; nhật ký của Python thay ngày giờ bằng `<…>`.
- **Ba ca người thật:** chỉ đọc trong `api/bat_tu.py` (`doc_bai`) từ `goi_bat_tu/3_ca_mau_R12.0/` khi `BAT_TU_CA_MAU=1`. `chep_bo_tinh.mjs` chỉ chép `engine/bat_tu`. Kiểm sau `npm run build` (28/11): tìm tên thư mục `3_ca_mau`, một đoạn bài luận của mỗi ca và ngày sinh của ba ca (hai cách viết) trong `web/.next` và `web/bo-tinh`.
  - `.next`: không thấy gì (0 tệp với mọi mẫu).
  - `bo-tinh` (bản chép bộ tính, chỉ chạy phía máy chủ, không phục vụ ra trình duyệt): không có bài, tên hay phiếu của ba ca, nhưng **có ngày giờ sinh, giới tính và một nơi sinh của ba ca** ở ca tự kiểm cuối `scripts/bazi_calc.py` và ví dụ trong `engine/01_TINH_VA_KHOA_DU_KIEN.md`, `engine/06_KHUNG_BAI_LUAN.md`, `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md`, `calendar/HUONG_DAN_TRA_2_BANG.md`. Đó là nội dung của bộ tính gốc (`engine/bat_tu`, không được sửa ở đây), nên đã ghi cho dự án Bát Tự thay bằng ca giả. Trước khi triển khai: hoặc dự án Bát Tự thay xong, hoặc người dùng chấp nhận.
  - Lệnh kiểm lại (chạy trong `web/`, chỉ in số tệp): `grep -rl "3_ca_mau" .next bo-tinh | wc -l`, và `grep -rlF "<ngày sinh>" .next bo-tinh | wc -l` với từng ngày sinh đọc từ tên tệp trong `goi_bat_tu/3_ca_mau_R12.0/`.
  - Mã kiểm `scripts/bat-tu/kiem_khop.mjs` cũng ghi ngày giờ sinh ba ca (chỉ dùng khi `BAT_TU_CA_MAU=1`, không vào bản dựng). Kho phải giữ riêng tư.
- **Mã vào trang:** chỉ trong biến môi trường; cookie chứa băm; bộ kiểm sinh mã ngẫu nhiên mỗi lần chạy.
- **Dịch vụ ngoài lúc chạy:** không. Phông tự chứa; `phong_han.mjs` gọi Google Fonts chỉ lúc làm, gửi danh sách chữ Hán.
- **Đầu HTTP:** `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy`; `robots.txt` chặn tất cả.
- **`.gitignore`:** `web/.gitignore` chặn `node_modules`, `.next`, `out`, `build`, `.env*`, `.vercel`, `*.pem`, `*.tsbuildinfo`, `/bo-tinh/`, `/.luu-ai/`.

## Phần 10. Việc kế tiếp cho bên nhận

**Các bước triển khai bản xem trước (D8 — mã nguồn đã dựng sẵn Step-Tick Serverless `$0` trên nhánh `main` duy nhất, đã xóa bỏ nhánh `alt-thien-ban` từ 16/12/2026; hướng dẫn từng bước tại `docs/chuyen_giao/HUONG_DAN_VERCEL_D8.md`):**
1. Kho GitHub riêng tư `gitvcloudd/huyen-hoc-web` nối với dự án Vercel; thư mục gốc dự án đặt là `web/` và bật **Include source files outside of the Root Directory**.
2. Lệnh dựng: `npm run build` (chạy `chep_bo_tinh.mjs` và `chep_goi_luan.mjs` trước). Kiểm dòng `87 tệp, bộ tính R12.6 (094f08a5)` trong nhật ký dựng.
3. **Hàm Python & đường AI tách bước trên Vercel Hobby (`$0`, không cần cơ sở dữ liệu ngoài):**
   - `web/vercel.json` khai báo hàm `api/bat_tu.py` (`maxDuration: 60`, `includeFiles: "bo-tinh/bat_tu/**"`).
   - `web/src/lib/bat-tu/chay-py.ts` tự động dùng cầu nối nội bộ tới `/api/bat_tu` khi `VERCEL === "1"` (kèm cookie mã vào trang và `x-vercel-protection-bypass`), còn ở máy nhà vẫn chạy `spawn` Python trực tiếp.
   - Route `/api/hoi-ai` gọi thẳng REST Gemini `1–3s`. Riêng bài luận Bát Tự chuyên sâu (`14` bước, mỗi bước `2–26s`), khi `VERCEL === "1"` trình duyệt tự điều phối từng bước qua `POST /api/bat-tu/buoc` và lưu kết quả theo khóa băm ẩn danh trong `localStorage` (`hh-ai-bt:<mã>`), mỗi lượt gọi nằm gọn dưới hạn mức `60s` của gói Hobby mà không tốn phí Redis/Blob.
4. **Cách dự phòng:** Vercel Services (một service Next.js, một service Python).
5. Biến môi trường trên Vercel: `MA_VAO_TRANG` (người dùng tự đặt) và `GEMINI_API_KEYS` (hoặc `GEMINI_API_KEY`, theo `D5` bản miễn phí). **Không đặt** `BAT_TU_CA_MAU`.
6. Phép kiểm chạy lại trên bản triển khai: `kiem_khop.mjs` (lá số giả) với `BASE` trỏ tới bản triển khai; `kiem_hau_truong.mjs a2,a3,ma` (đầu HTTP, không lộ thông tin sinh, mã vào trang).
7. Sau đó gắn tên miền riêng nếu cần (ngoài phạm vi v1).

**Việc khác:**
1. Bộ khớp, chọn, ghép bằng TypeScript cho cả Tử Vi (`WP7`) và Bát Tự (`WP8`) đã hoàn tất; nút chuyển `Bài sâu / Bài nền`, luồng bài AI sâu `R12.5` và `Hỏi AI` thật (`WP9`) đã nối hoàn chỉnh (`BAO_CAO_WP8.md`, `BAO_CAO_WP9.md`).
2. Lớp riêng tư đầy đủ (F8): thay mã vào trang chung bằng quyền theo hồ sơ (nếu mở cho nhóm rộng hơn).
3. Xem hợp và Thư viện để sau v1 (`D3`).

## Phần 11. Còn mở

Xem "Cần người dùng quyết" ở cuối `docs/thiet_ke/VIEC2B_BAO_CAO.md` và `docs/thiet_ke/VIEC2_BAO_CAO.md`, cùng "Cần dự án Bát Tự làm" ở cả hai.

### Cập nhật R14 · 10/12/2026

- CSS đang chạy: alt-theme, alt-base, alt, alt-trang-chu, alt-tu-vi, bat-tu, in và ngu-hanh; site.css cùng bốn tệp pa4 đã bỏ khỏi mã web. Nguồn PA4 lưu trữ vẫn giữ nguyên.
- Hook danh sách: src/lib/use-ho-so.ts; bỏ DaLap.tsx. Reveal dùng HieuUngCuon tại layout; mục lục dùng use-scroll-spy.ts. In hai môn dùng inAnToan trong lib/in.ts.
- Bộ kiểm bổ sung: kiem_r14.mjs (10 tiêu chí + 28 ảnh), kiem_r14_bo_sung.mjs (phút lẻ, in, Hỏi AI, SVG), chay_12_cong_r14.mjs (17 phép kiểm); ảnh và nhật ký tại docs/thiet_ke/anh_mau_lam_ngoc/r14/.
- Nhãn giao diện hiện hành: Xem ngay / Luận sâu, Hỷ, Đại vận & lưu niên. Bản R14 chờ Antigravity duyệt mỹ thuật; [biên bản](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).

### Cập nhật R14.1 · 11/12/2026

Token mặt đọc dùng Phương án A · Bạch Sứ & Ngân Thạch, giữ Màu chữ Cách 1 và cô lập Thiên Bàn R13A. kiem_r14.mjs có 14 tiêu chí, mặc định xuất vào r14_1/; kiem_r14_bo_sung.mjs nhận đường dẫn đầu ra. Điều phối 12 cổng bằng chay_12_cong_r14_1.mjs. R14 cũ giữ nguyên để đối chiếu. [Bộ ảnh và biên bản](../thiet_ke/anh_mau_lam_ngoc/r14_1/README.md).
