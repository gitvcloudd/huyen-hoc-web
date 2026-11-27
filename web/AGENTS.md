<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Bàn giao (Việc 2)

Đọc `../docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md` trước khi sửa mã: cách chạy, sơ đồ mã, luồng dữ liệu, phép kiểm, bẫy đã gặp, việc kế tiếp. Bảng thành phần ở `../docs/thiet_ke/THANH_PHAN.md`.

Năm lệnh hay dùng (chạy trong `web/`, dừng mọi `next dev`/`next start` trước khi cài):
1. `npm ci`: cài.
2. `npx next build`: dựng (sau `npm ci` thì xóa `.next` trước).
3. `npx next start -p 3100`: chạy bản dựng cho các script kiểm.
4. `npx eslint .`: lint, phải 0 lỗi 0 cảnh báo.
5. `node scripts/kiem/kiem_tuong_tac_bat_tu.mjs` (và các script khác trong `scripts/kiem/`, `scripts/bat-tu/`): kiểm.

Không đưa ba ca người thật vào bản dựng hay ảnh; chỉ bật `BAT_TU_CA_MAU=1` ở máy nhà.
