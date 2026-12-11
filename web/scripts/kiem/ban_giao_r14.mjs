// Ghi biên bản từ bằng chứng đã chạy, không tự đổi trạng thái cổng kiểm.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import net from 'node:net';
const root=path.resolve('..'),dir=path.join(root,'docs/thiet_ke/anh_mau_lam_ngoc/r14');
const read=p=>fs.readFileSync(p,'utf8');
const results=JSON.parse(read(path.join(dir,'kiem/ket_qua.json')));
assert.equal(results.length,17);assert(results.every(r=>r.exit===0));
const r14=JSON.parse(read(path.join(dir,'kiem_r14.json')));assert.equal(r14.length,10);assert(r14.every(r=>r.dat));
const them=JSON.parse(read(path.join(dir,'kiem_bo_sung.json')));assert.equal(them.length,4);assert(them.every(r=>r.dat));
for(const n of ['offline_chromium','offline_webkit'])assert.equal((read(path.join(dir,'kiem',n+'.log')).match(/0 yêu cầu mạng/g)||[]).length,4);
assert(read(path.join(dir,'kiem/r13.log')).includes('đạt toàn bộ'));
const portMo=await new Promise(resolve=>{const s=net.createConnection({host:'127.0.0.1',port:3100});s.on('connect',()=>{s.destroy();resolve(true)});s.on('error',()=>resolve(false));});assert.equal(portMo,false,'Chưa dừng cổng 3100');
const stamp=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok',dateStyle:'short',timeStyle:'short'}).format(new Date());
const html=path.join(root,'docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html'),bytes=fs.readFileSync(html),sha=crypto.createHash('sha256').update(bytes).digest('hex');
const pics=fs.readdirSync(dir).filter(n=>n.endsWith('.jpg')).sort();assert.equal(pics.length,28);
const manifest=pics.map(n=>({tep:n,byte:fs.statSync(path.join(dir,n)).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,n))).digest('hex')}));
fs.writeFileSync(path.join(dir,'danh_muc_anh.json'),JSON.stringify(manifest,null,2));
const table=`| Cổng | Kết quả |\n|---|---|\n| Chữ | 0 lỗi chặn |\n| TypeScript, ESLint, production | 0 lỗi/cảnh báo; 26/26 tuyến |\n| Khớp bộ luận/bộ tính | Tử Vi 50/50; Bát Tự 50/50; bộ tính 4/4 |\n| Tương phản | 178/178 cặp tĩnh, 64/64 ca động |\n| Tử Vi Chromium / WebKit | 46/46 mỗi trình duyệt |\n| Bát Tự Chromium / WebKit | 79/79 mỗi trình duyệt |\n| Công cụ Mức 3 | 22/22 |\n| Lá số / đường nối / trợ năng | 70 tổ hợp lá số + 10 ca Tuần/Triệt; đường nối 70/70; trợ năng 0 lỗi |\n| Hậu trường | 112/112 (thêm ca chạm đầu chưa xóa) |\n| PDF | Tử Vi 29; Bát Tự Luận sâu 26; Xem ngay 17 trang; Bát Tự dưới 32 trang |\n| R13 / R14 / kiểm bổ sung | Không hồi quy R13; R14 10/10; bổ sung 4/4 |\n| HTML ngoại tuyến | Chromium 4/4; WebKit 4/4; 0 yêu cầu mạng |`;
const note=`### [Bàn giao R14 · Codex] · \`CHỜ RÀ SOÁT\`

- **Thời gian:** ${stamp} +07:00; nhánh \`redesign-lam-ngoc\`. Đã thi công 14A–14E theo [đặc tả R14](KE_HOACH_R14_THI_CONG.md). Antigravity duyệt mỹ thuật và tinh chỉnh cuối; chưa commit hoặc gộp nhánh.
- **14A:** Gộp token thành một khối cho mỗi chế độ, áp dụng mặt sứ ấm và hộc giấy ngà cho bảy trang con. Tờ lịch desktop cao **136,59 px**, số ngày **44 px**, màu theo ba mức Cát/Hung; mobile chuyển ngang **28 px**. Lưới nét Nhật chủ rộng **94,11%** thẻ, ba nền Dụng/Hỷ/Kỵ khác nhau. Sửa giờ Hoàng đạo, lịch tháng, ba tab mobile, màu hành xông đất, cụm chọn giới tính/lịch, hành động hồ sơ và hai hàng công cụ Tử Vi mobile.
- **14B:** Ngày/giới tính/lịch mới tạo mã mới và giữ hồ sơ cũ; sửa tường minh trong Hồ sơ giữ mã. Có Lập người mới đặt trắng mà không tự điền lại. Dùng chung \`nhanNgayAm()\`. Hai môn dùng \`inAnToan()\`, giữ trang in tới khi đóng hộp thoại; lọc cả hai tên mẫu, khóa xuất kép và báo lỗi PNG trong trang.
- **14C:** Giữ đủ 60 phút và phút lẻ khi sửa; Ẩn ngày sinh che tên/ngày có chọn lọc trong lá số, phóng to và PNG; Tứ Hóa tra độ sáng và có giải thích dự phòng; SVG dùng \`useId()\`; sửa nhảy vận và đại vận trước khởi vận; đưa đúc kết/phụ lục vào cuối PDF; bỏ chip/định giọng lặp; số liệu Hero 4.127/145. Năm sinh từ 1920 tới năm hiện tại; lịch đổi ngày mặc định hôm nay, có liên kết hai môn và cuộn chi tiết mobile; xóa hết xác nhận hai chạm, hoàn tác 10 giây. Đầu trang /vao tối giản, menu mobile có trạng thái hiện tại và một lối Hồ sơ. Phương pháp/chân trang nêu đúng luồng dữ liệu. Hỏi AI có phiên theo khóa hồ sơ, hủy yêu cầu cũ, khóa gửi kép, đậm/danh sách React và xóa lịch sử. Khai Môn chỉ chạy ở /; giờ chưa rõ ghi đầy đủ.
- **14D:** Chuẩn hóa Hỷ, Xem ngay/Luận sâu, Đại vận & lưu niên, Thập thần, Tàng can và các nhãn trong bảng đặc tả; giữ tương thích khóa JSON cũ. Chú giải chạm/ngoài/Esc, vùng chạm tối thiểu 44 px; ScrollSpy theo cuộn thực của người đọc, giữ lựa chọn thủ công và chỗ đọc khi tải lại. Tách \`useDanhSach\` sang \`lib/use-ho-so.ts\`, xóa \`DaLap.tsx\`, giữ năm export đang dùng của \`tuvi/luan.ts\`, dùng một observer reveal ở layout. Xóa năm tệp CSS không còn import và **98 quy tắc / 182 dòng CSS chết**, có [danh sách đối chiếu](anh_mau_lam_ngoc/r14/css_da_don.json).
- **Ranh giới:** Trong lượt R14 không sửa \`ThienVienDiaPhuongSvg.tsx\`, \`alt-trang-chu.css\`, \`engine/\`, \`goi_bat_tu/\` hoặc kho lời \`luan/\`. Giữ màu cục bộ Thiên Bàn R13A khi đổi token chung; bộ kiểm R13 đạt. Mọi ca và ảnh dùng hồ sơ giả chuẩn dự án.

${table}

**Kiểm bổ sung:** Sửa hồ sơ vẫn giữ 07:17; mã hồ sơ giữ khi sửa tường minh. Trang in tồn tại sau 1,1 giây, dọn sau \`afterprint\` và trả lại chế độ Tối; PDF có đúc kết/phụ lục. Hỏi AI gửi kép chỉ tạo một yêu cầu và xóa được lịch sử; marker SVG không trùng khi có bản in.

**Bộ ảnh:** [28 ảnh chất lượng 90, đủ tên Mục 5.3](anh_mau_lam_ngoc/r14/README.md), kèm [ảnh hồi quy R13](anh_mau_lam_ngoc/r14/kiem_r13/), [số đo R14](anh_mau_lam_ngoc/r14/kiem_r14.json), [17 nhật ký cổng kiểm](anh_mau_lam_ngoc/r14/kiem/ket_qua.json). Đã rà ảnh Sáng/Tối và mobile; Antigravity giữ quyền duyệt thẩm mỹ cuối.

**HTML ngoại tuyến:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html), **${bytes.length.toLocaleString('vi-VN')} byte**, SHA-256 **\`${sha}\`**.

**Bàn giao:** Cổng **3100 đã dừng**, kiểm lại không có tiến trình lắng nghe. Không còn cổng kỹ thuật trượt. Chờ Antigravity duyệt ảnh và tinh chỉnh cuối; nội dung luận Bát Tự R15 giữ nguyên phạm vi riêng.
`;
fs.appendFileSync(path.join(root,'docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md'),'\n'+note);
fs.writeFileSync(path.join(dir,'README.md'),`# Bộ ảnh bàn giao R14\n\n${stamp} +07:00 · CHỜ RÀ SOÁT · 28 ảnh JPEG chất lượng 90. Các ảnh dùng hai hồ sơ giả chuẩn dự án.\n\n${table}\n\n## Ảnh theo Mục 5.3\n\n${pics.map(n=>`- [${n}](${n})`).join('\n')}\n\n## Bằng chứng\n\n- [10 tiêu chí R14](kiem_r14.json)\n- [4 kiểm bổ sung](kiem_bo_sung.json)\n- [17 phép kiểm trong 12 cổng](kiem/ket_qua.json)\n- [Mã băm ảnh](danh_muc_anh.json)\n- [98 quy tắc CSS đã dọn](css_da_don.json)\n- [Biên bản bàn giao](../../KE_HOACH_REDESIGN_LAM_NGOC.md)\n\nHTML ngoại tuyến: ${bytes.length} byte; SHA-256 \`${sha}\`.\n`);
fs.appendFileSync(path.join(root,'PLAN.md'),`\n- **${stamp} +07:00 · R14 CHỜ RÀ SOÁT:** Đã thi công 14A–14E trên redesign-lam-ngoc; 12/12 cổng, R14 10/10, bổ sung 4/4, không hồi quy R13; 28 ảnh, HTML ngoại tuyến Chromium/WebKit 4/4 mỗi trình duyệt. Cổng 3100 đã dừng, chưa commit/gộp. [Biên bản và mã băm](docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).\n`);
const ban=path.join(root,'docs/BAN_GIAO.md');fs.writeFileSync(ban,read(ban).replace('### Bản Lam Ngọc trên nhánh thiết kế (08/12/2026)','### Bản Lam Ngọc trên nhánh thiết kế (08/12/2026)\n\n**R14 · 10/12/2026 · CHỜ RÀ SOÁT:** Thi công đủ 14A–14E; 12/12 cổng, R14 10/10 và bổ sung 4/4; giữ nền R13. [28 ảnh R14](thiet_ke/anh_mau_lam_ngoc/r14/README.md), [biên bản và SHA-256 HTML ngoại tuyến](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Cổng 3100 đã dừng; chưa commit/gộp nhánh, chờ Antigravity duyệt mỹ thuật cuối.'));
fs.appendFileSync(path.join(root,'docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md'),`\n### Cập nhật R14 · 10/12/2026\n\n- CSS đang chạy: alt-theme, alt-base, alt, alt-trang-chu, alt-tu-vi, bat-tu, in và ngu-hanh; site.css cùng bốn tệp pa4 đã bỏ khỏi mã web. Nguồn PA4 lưu trữ vẫn giữ nguyên.\n- Hook danh sách: src/lib/use-ho-so.ts; bỏ DaLap.tsx. Reveal dùng HieuUngCuon tại layout; mục lục dùng use-scroll-spy.ts. In hai môn dùng inAnToan trong lib/in.ts.\n- Bộ kiểm bổ sung: kiem_r14.mjs (10 tiêu chí + 28 ảnh), kiem_r14_bo_sung.mjs (phút lẻ, in, Hỏi AI, SVG), chay_12_cong_r14.mjs (17 phép kiểm); ảnh và nhật ký tại docs/thiet_ke/anh_mau_lam_ngoc/r14/.\n- Nhãn giao diện hiện hành: Xem ngay / Luận sâu, Hỷ, Đại vận & lưu niên. Bản R14 chờ Antigravity duyệt mỹ thuật; [biên bản](../thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md).\n`);
console.log(JSON.stringify({trangThai:'CHỜ RÀ SOÁT',anh:pics.length,byte:bytes.length,sha256:sha,cong3100:'đã dừng'},null,2));
