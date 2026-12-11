// Ghi biên bản R14.1 từ bằng chứng đã chạy; kiểm nguyên trạng R14 trước khi ghi.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import net from 'node:net';
const root=path.resolve('..'),dir=path.join(root,'docs/thiet_ke/anh_mau_lam_ngoc/r14_1');
const read=p=>fs.readFileSync(p,'utf8');
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const nen=JSON.parse(read(path.join(dir,'nen_truoc_r14_1.json')));
for(const f of nen.tep)assert.equal(hash(path.join(root,f.p)),f.sha256,f.p+' bị thay đổi');
assert.deepEqual(read(path.join(root,'web/src/styles/alt.css')).split(/\r?\n/).filter(l=>l.includes(' .tb-ban{')),nen.baoVe);
const jobs=JSON.parse(read(path.join(dir,'kiem/ket_qua.json')));assert.equal(jobs.length,17);assert(jobs.every(x=>x.exit===0));
const r14=JSON.parse(read(path.join(dir,'kiem_r14.json')));assert.equal(r14.length,14);assert(r14.every(x=>x.dat));
const them=JSON.parse(read(path.join(dir,'kiem_bo_sung.json')));assert.equal(them.length,4);assert(them.every(x=>x.dat));
assert(read(path.join(dir,'kiem/r13.log')).includes('đạt toàn bộ'));
for(const n of ['offline_chromium','offline_webkit'])assert.equal((read(path.join(dir,'kiem',n+'.log')).match(/0 yêu cầu mạng/g)||[]).length,4);
const dangMo=await new Promise(resolve=>{const s=net.createConnection({host:'127.0.0.1',port:3100});s.on('connect',()=>{s.destroy();resolve(true)});s.on('error',()=>resolve(false));});assert.equal(dangMo,false,'Cổng 3100 chưa dừng');
const anh=fs.readdirSync(dir).filter(n=>n.endsWith('.jpg')).sort();assert.equal(anh.length,28);
const anhCu=fs.readdirSync(path.join(root,'docs/thiet_ke/anh_mau_lam_ngoc/r14')).filter(n=>n.endsWith('.jpg')).sort();assert.deepEqual(anh,anhCu);
const stamp=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok',dateStyle:'short',timeStyle:'short'}).format(new Date());
const html=path.join(root,'docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html'),byte=fs.statSync(html).size,sha=hash(html);
const manifest=anh.map(n=>({tep:n,byte:fs.statSync(path.join(dir,n)).size,sha256:hash(path.join(dir,n))}));
fs.writeFileSync(path.join(dir,'danh_muc_anh.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(dir,'bao_toan_nen.json'),JSON.stringify({dat:true,tepNguyenTrang:nen.tep.length,haiDongTbBan:true,r14CuNguyenTrang:true,kiemLuc:stamp+' +07:00'},null,2));
const bang=`| Cổng | Kết quả |\n|---|---|\n| Chữ / TypeScript / ESLint / production | 0 lỗi chặn; 0 lỗi kiểu; 0 lỗi/cảnh báo; 26/26 tuyến |\n| Khớp bộ luận và bộ tính | Tử Vi 50/50; Bát Tự 50/50; bộ tính 4/4 |\n| Tương phản | 178/178 cặp tĩnh; 64/64 ca động |\n| Tử Vi Chromium / WebKit | 46/46 mỗi trình duyệt |\n| Bát Tự Chromium / WebKit | 79/79 mỗi trình duyệt |\n| Công cụ Mức 3 | 22/22 |\n| Lá số / đường nối / trợ năng | 70 tổ hợp lá số + 10 ca Tuần/Triệt; đường nối 70/70; trợ năng 0 lỗi |\n| Hậu trường | 112/112 |\n| PDF | Tử Vi 29; Bát Tự Luận sâu 26; Xem ngay 17 trang |\n| R13 / R14.1 / kiểm bổ sung | Không hồi quy; 14/14; 4/4 |\n| HTML ngoại tuyến | Chromium 4/4; WebKit 4/4; 0 yêu cầu mạng |`;
const do12=r14.find(x=>x.cong===12).detail,do13=r14.find(x=>x.cong===13).detail;
const note=`### [Bàn giao R14.1 · Codex] · \`CHỜ RÀ SOÁT\`

- **Thời gian:** ${stamp} +07:00, nhánh \`redesign-lam-ngoc\`. Thi công đủ 14.1A–14.1C theo [đặc tả](KE_HOACH_R14_1_THI_CONG.md). Chưa commit/gộp nhánh; Antigravity duyệt mắt và tinh chỉnh cuối.
- **14.1A:** Áp Phương án A · Bạch Sứ & Ngân Thạch, giữ Màu chữ Cách 1. Mặt thẻ Sáng \`#FFFFFF\`, hộc \`#F5F7F9\`; Tối \`#121B25\` / \`#192430\` / \`#1C2B3B\`. Dùng viền vàng mảnh cho lựa chọn và giờ Hoàng đạo; chip Hỷ xám sứ có viền kim. Bàn Bốn Trụ và Hero dùng chung biến gradient, đã xóa hai dòng hardcode lặp. Quét CSS: **0 mã màu cũ** trong danh sách cấm.
- **14.1B:** Đã sửa đủ tám nhóm lỗi: năm chữ Chỉ/chỉ; tiêu đề Tử Vi che tên/ngày sinh theo cờ Ẩn ngày sinh; chấm Hoàng đạo vào luồng flex cạnh số âm; một dòng chú thích có đủ Hôm nay/Đang chọn; tách hai liên kết lịch; giữ pill mobile và badge Thẻ 03 cùng hàng; nhãn chọn năm ngắn gọn, cột rộng hơn và bỏ CSS rỗng; mô tả Bát Tự thống nhất 10 chương với Đại vận & lưu niên.
- **14.1C:** \`kiem_r14.mjs\` giữ 10 kiểm cũ, mở rộng kiểm riêng tư ở tiêu đề và thêm 4 kiểm mới. Kiểm thêm tên giả riêng, badge Thẻ 03 và đo độ rộng chữ trong select. \`kiem_r14_bo_sung.mjs\` nhận thư mục đầu ra để giữ nguyên toàn bộ bằng chứng R14 cũ. Bộ điều phối riêng: \`chay_12_cong_r14_1.mjs\`.

${bang}

| Điểm duyệt mắt | R14 trước sửa | R14.1 sau sửa |\n|---|---|---|\n| Thẻ ngày / hộc lịch Sáng | Ngà vàng | Trắng đặc / rgb(245,247,249) |\n| Tiêu đề khi Ẩn ngày sinh | Còn ngày sinh | Năm Canh Ngọ · Dương Nam; không tên/ngày sinh |\n| Chấm Hoàng đạo / ngày âm | Có thể đè nhau | Không giao nhau: ${do12.map(x=>x.soO+' ô ở '+x.w+'px').join('; ')} |\n| Chú thích lịch tháng | 2 dòng | 1 dòng |\n| Hai liên kết cuối lịch | Sát nhau | Cách ${do13.gap}px |\n| Pill mobile và badge tuổi làm nhà | Có thể rớt hàng | Giữ góc phải cùng hàng tiêu đề |\n| Năm xem | Tự động theo hôm nay (khuyên dùng) | Tự động (năm hiện tại), đo đủ bề ngang |\n| Chính tả / số chương mô tả | Chỷ/chỷ; 11 chương | Chỉ/chỉ; 10 chương |\n
**Ảnh:** [28 ảnh mới chất lượng 90](anh_mau_lam_ngoc/r14_1/README.md), đúng tên bộ R14, giữ nguyên [r14/](anh_mau_lam_ngoc/r14/). Có [14 tiêu chí và số đo](anh_mau_lam_ngoc/r14_1/kiem_r14.json), [4 kiểm bổ sung](anh_mau_lam_ngoc/r14_1/kiem_bo_sung.json), [nhật ký 17 phép kiểm](anh_mau_lam_ngoc/r14_1/kiem/ket_qua.json) và [kiểm bảo toàn nền](anh_mau_lam_ngoc/r14_1/bao_toan_nen.json). Đã rà trực quan bộ ảnh mới; Antigravity giữ quyền duyệt mỹ thuật cuối.

**HTML ngoại tuyến:** [alt_thien_ban_standalone.html](phuong_an/alt_thien_ban_standalone.html), **${byte.toLocaleString('vi-VN')} byte**, SHA-256 **\`${sha}\`**.

**Ranh giới và bàn giao:** ${nen.tep.length} tệp đối chứng giữ nguyên mã băm, gồm toàn bộ \`r14/\`, SVG Thiên Bàn, \`alt-trang-chu.css\` và \`ngu-hanh.css\`; hai dòng cô lập \`.tb-ban\` nguyên văn. Không sửa \`engine/\`, \`goi_bat_tu/\` hoặc \`luan/\`. Cổng **3100 đã dừng**, không có tiến trình lắng nghe. Không còn cổng kiểm trượt; **CHỜ RÀ SOÁT** trước khi Antigravity chốt ĐẠT và chuyển R15.
`;
const log=path.join(root,'docs/thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md');assert(!read(log).includes('### [Bàn giao R14.1 · Codex]'),'Biên bản đã tồn tại');fs.appendFileSync(log,'\n'+note);
fs.writeFileSync(path.join(dir,'README.md'),`# Bộ ảnh R14.1 · CHỜ RÀ SOÁT\n\n${stamp} +07:00 · Phương án A · Bạch Sứ & Ngân Thạch · Màu chữ Cách 1. 28 ảnh JPEG chất lượng 90, chỉ dùng hai hồ sơ giả chuẩn dự án.\n\n${bang}\n\n## Ảnh nghiệm thu\n\n${anh.map(n=>`- [${n}](${n})`).join('\n')}\n\n## Bằng chứng\n\n- [14 tiêu chí R14.1](kiem_r14.json)\n- [4 kiểm bổ sung](kiem_bo_sung.json)\n- [17 phép kiểm trong 12 cổng](kiem/ket_qua.json)\n- [Mã băm ảnh](danh_muc_anh.json)\n- [Bảo toàn R14 cũ và Thiên Bàn](bao_toan_nen.json)\n- [Biên bản đầy đủ](../../KE_HOACH_REDESIGN_LAM_NGOC.md)\n\nHTML: ${byte} byte; SHA-256 \`${sha}\`. Cổng 3100 đã dừng; chưa commit/gộp nhánh.\n`);
fs.appendFileSync(path.join(root,'PLAN.md'),`\n- **${stamp} +07:00 · R14.1 CHỜ RÀ SOÁT:** Đã thi công 14.1A–14.1C (Bạch Sứ & Ngân Thạch, Màu chữ Cách 1, tám nhóm lỗi); 12/12 cổng, R14 14/14, bổ sung 4/4, không hồi quy R13. [28 ảnh mới](docs/thiet_ke/anh_mau_lam_ngoc/r14_1/README.md), giữ nguyên r14/; xuất lại HTML ngoại tuyến, dừng 3100, chưa commit/gộp.\n`);
const ban=path.join(root,'docs/BAN_GIAO.md');fs.writeFileSync(ban,read(ban).replace('### Bản Lam Ngọc trên nhánh thiết kế (08/12/2026)','### Bản Lam Ngọc trên nhánh thiết kế (08/12/2026)\n\n**R14.1 · 11/12/2026 · CHỜ RÀ SOÁT:** Đã thi công đủ 14.1A–14.1C; 12/12 cổng, R14 14/14, bổ sung 4/4 và không hồi quy R13. [28 ảnh R14.1](thiet_ke/anh_mau_lam_ngoc/r14_1/README.md), [biên bản và mã băm HTML](thiet_ke/KE_HOACH_REDESIGN_LAM_NGOC.md). Giữ nguyên r14/; cổng 3100 đã dừng; chưa commit/gộp, chờ Antigravity duyệt mắt cuối.'));
fs.appendFileSync(path.join(root,'docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md'),`\n### Cập nhật R14.1 · 11/12/2026\n\nToken mặt đọc dùng Phương án A · Bạch Sứ & Ngân Thạch, giữ Màu chữ Cách 1 và cô lập Thiên Bàn R13A. kiem_r14.mjs có 14 tiêu chí, mặc định xuất vào r14_1/; kiem_r14_bo_sung.mjs nhận đường dẫn đầu ra. Điều phối 12 cổng bằng chay_12_cong_r14_1.mjs. R14 cũ giữ nguyên để đối chiếu. [Bộ ảnh và biên bản](../thiet_ke/anh_mau_lam_ngoc/r14_1/README.md).\n`);
console.log(JSON.stringify({trangThai:'R14.1 · CHỜ RÀ SOÁT',anh:anh.length,byte,sha256:sha,tepBaoToan:nen.tep.length,cong3100:'đã dừng'},null,2));
