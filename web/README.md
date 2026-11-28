# Vấn Thiên Các: website lập lá số và luận Tử Vi, Bát tự

Next.js 16.4 (App Router), React 19.3. Bộ tính Bát tự là script Python ở `../engine/bat_tu`; lúc dựng được kiểm SHA-256 và chép vào `bo-tinh/bat_tu`, rồi gọi qua `api/bat_tu.py`. Tên trang ghi một chỗ: `TEN_TRANG` trong `src/chu/vi.ts`.

## Chạy

Cần Node ≥ 23.6 (đã dùng 26.8), npm, Python 3 (`python` trên Windows, `python3` nơi khác). Mọi lệnh chạy trong thư mục `web/`; đường dẫn kho có dấu cách nên đặt trong ngoặc kép.

```bash
npm ci                                   # cài (dừng next dev/next start trước)
npx playwright install chromium webkit   # trình duyệt cho script kiểm, một lần
npm run dev                              # chạy máy nhà ở http://localhost:3000
npm run build                            # chép bộ tính (kiểm SHA-256) rồi dựng; sau npm ci thì xóa .next trước
npx next start -p 3100                   # chạy bản dựng; các script kiểm dùng cổng này
npx eslint .                             # lint
npx tsc --noEmit -p .                    # kiểm kiểu
```

Biến môi trường (không bắt buộc): `MA_VAO_TRANG` (có giá trị thì phải nhập mã mới vào được trang; trống thì không chặn), `BAT_TU_CA_MAU` (bằng `1` thì đọc bài của ba ca người thật, chỉ ở máy nhà, mặc định tắt), `BAT_TU_ENGINE` (thư mục bộ tính), `BAT_TU_PYTHON` (lệnh Python), `BASE` và `TRINH_DUYET=webkit` (cho script kiểm).

## Kiểm

Danh sách phép kiểm, lệnh, ngưỡng và kết quả lần chạy cuối: `../docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`, Phần 5.

## Tài liệu

- `../docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`: bản bàn giao mã.
- `../docs/thiet_ke/YEU_CAU_VIEC2.md`, `../docs/thiet_ke/VIEC2_BAO_CAO.md`: yêu cầu và báo cáo Việc 2.
- `../docs/thiet_ke/YEU_CAU_VIEC2B.md`, `../docs/thiet_ke/VIEC2B_BAO_CAO.md`: yêu cầu và báo cáo Việc 2b.
- `../docs/thiet_ke/THANH_PHAN.md`: bảng thành phần.
- `../docs/thiet_ke/KIEM_TAY_TRINH_DUYET.md`: việc kiểm tay trên điện thoại thật.
