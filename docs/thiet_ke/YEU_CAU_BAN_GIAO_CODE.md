# Yêu cầu bàn giao mã web (cho Claude Code, cuối Việc 2)

Claude chat soạn ngày 27/11/2026. Tệp này là phần cuối của Việc 2, đã có ô ở Giai đoạn 7 của `YEU_CAU_VIEC2.md`.

## 1. Vì sao có việc này

Sau khi người dùng nghiệm thu Việc 2, thư mục `web/` chuyển cho **Antigravity** giữ và phát triển tiếp. Antigravity chưa từng thấy mã này, cũng không có ngữ cảnh các phiên của Claude Code. Bản bàn giao phải đủ để Antigravity:
- chạy, dựng, kiểm được ngay mà không phải hỏi;
- biết sửa ở đâu khi làm các việc kế tiếp (mục 3, phần 10);
- không vô tình phá những gì đã chốt hoặc những quy tắc riêng tư.

## 2. Viết ở đâu, khi nào

- Tệp chính: **`docs/chuyen_giao/07_BAN_GIAO_MA_WEB.md`**. Nó thành tệp thứ tám của bộ chuyển giao (`docs/chuyen_giao/00_DOC_TRUOC.md` giải thích bộ này).
- Thêm vào `web/AGENTS.md`: **giữ nguyên** ghi chú Next.js đang có, thêm một mục ngắn trỏ tới `07_BAN_GIAO_MA_WEB.md` và tóm năm lệnh hay dùng nhất.
- Cập nhật `web/README.md` cho khớp mục 2 của bản bàn giao (bỏ nội dung mẫu của create-next-app nếu còn).
- Viết sau khi các phép kiểm của Giai đoạn 7 đã chạy, trước khi báo người dùng.

## 3. Nội dung bắt buộc của `07_BAN_GIAO_MA_WEB.md`

Theo đúng thứ tự dưới đây. Mục nào chưa có gì thì vẫn giữ tiêu đề, ghi "chưa có" và lý do.

### Phần 1. Hiện trạng trong mười dòng
- Đã chạy được gì, ở mức nào (đủ, tạm, giả lập).
- Chưa làm gì.
- Độ tin của từng phần: đã kiểm tự động / đã xem bằng mắt / chưa kiểm.

### Phần 2. Cách chạy
- Môi trường: phiên bản Node, npm, Python mà mã cần; chạy trên Windows ra sao (đường dẫn có dấu cách, `py` hay `python`).
- Lệnh, mỗi lệnh một dòng, kèm **thời gian chạy đo được** và **kết quả mong đợi**: cài, chạy máy nhà, dựng (`next build`), lint, từng bộ kiểm.
- Biến môi trường: **tên và ý nghĩa, không ghi giá trị**. Ghi rõ biến nào bật ba ca người thật, và mặc định là tắt.
- Mọi lệnh trong phần này phải **đã chạy thật** trong phiên viết bản bàn giao.

### Phần 3. Sơ đồ mã
- Cây thư mục `web/` sâu ba tầng, mỗi dòng một chú thích ngắn. Bỏ `node_modules`, `.next`.
- Bảng định tuyến: đường dẫn → tệp → dữ liệu nó đọc.
- Bảng thành phần dùng chung: tên, làm gì, đầu vào chính, dùng ở đâu. Thành phần nào dùng lại được cho môn mới thì đánh dấu. Bảng này cũng ghi vào `docs/thiet_ke/THANH_PHAN.md` (`03_QUY_TAC_THIET_KE_WEB.md` mục 3 yêu cầu).
- Bộ biến theme: tệp nào, chia tầng thế nào, thêm một màu hay một theme thì sửa những đâu.
- Chữ giao diện nằm ở đâu. Nếu chưa gom về một tệp như `03` mục 4 yêu cầu thì ghi rõ chữ đang rải ở những tệp nào.

### Phần 4. Luồng dữ liệu
- **Hồ sơ:** cách sinh mã, cách mã hóa lên URL, khóa localStorage, xử lý khi localStorage hỏng hoặc bị chặn.
- **Tử Vi:** từ `@nhatnguyet/ziwei` tới mô hình lá số tới các thành phần vẽ. Phiên bản thư viện đang khóa.
- **Bát tự:**
  - hàm Python: tệp nào, gọi thế nào ở máy nhà và trên Vercel, đầu vào, đầu ra;
  - kết quả kiểm khớp từng byte với `bazi_calc.py` và `phieu_may.py`.
- **Bài R12:** các bộ đổi `phieu_luan.md` và `bai_luan.md` → JSON. Cho định dạng JSON với một ví dụ rút gọn, **lấy từ lá số giả**. Ghi danh sách trường còn thiếu.
- **Căn cứ → chữ:** cách gắn chip căn cứ vào ô can chi, tỉ lệ tra được.
- **Hợp đồng API của trạng thái "đang luận"**: chép đủ từ `VIEC2_BAO_CAO.md`, kèm ví dụ.
- **Chỗ để cắm gói dữ liệu luận** (`04_KIEN_TRUC_BO_LUAN.md` mục 8): nếu chưa có thì đề xuất tệp và thành phần nào sẽ đọc gói, khung luận nhận dữ liệu ra sao.

### Phần 5. Kiểm tra
- Danh sách mọi phép kiểm: tên, lệnh, kiểm gì, ngưỡng, **kết quả lần chạy cuối**.
- Ảnh chuẩn để so điểm ảnh nằm ở đâu. Khi đổi giao diện có chủ đích thì cập nhật ảnh chuẩn bằng lệnh nào.
- Phép kiểm nào chưa tự động (phải xem bằng mắt) thì ghi rõ cách xem.

### Phần 6. Next.js 16 và thư viện
- Những điểm khác của Next.js 16, React 19, Tailwind 4 mà mã này dựa vào. Dẫn tài liệu trong `node_modules/next/dist/docs/` đã đọc.
- **Bẫy đã gặp**: cách đã thử mà không chạy, và vì sao. Đây là phần quý nhất cho người nhận.
- Phiên bản các gói quan trọng, gói nào không được nâng tùy tiện.

### Phần 7. Quyết định kỹ thuật
Mỗi quyết định 2–3 dòng: chọn gì, bỏ gì, vì sao. Ít nhất gồm:
- cách chuyển PA4 sang React;
- cách vẽ đường nối dây ngoặc và cách tránh chồng chân, đè nhãn;
- container query;
- cách gọi Python;
- cách lưu hồ sơ;
- cách xử ba theme.

### Phần 8. Lệch yêu cầu, nợ kỹ thuật, lỗi đã biết
Một bảng: mục, mô tả, mức (chặn / nên sửa / để sau), cách sửa đề xuất, tệp liên quan. Gồm cả:
- mọi chỗ lệch so với `YEU_CAU_VIEC2.md`;
- mọi chỗ làm tạm (`TODO`, `FIXME`, dữ liệu giả lập, mã chép từ nguyên mẫu);
- cảnh báo khi dựng hay khi lint còn sót.

**Nói đúng hiện trạng.** Bản bàn giao do chính người làm viết thường nghe tốt hơn thực tế. Người nhận cần biết chỗ yếu hơn là chỗ mạnh.

### Phần 9. Riêng tư và an toàn trong mã
- Chỗ nào trong mã chạm tới dữ liệu hồ sơ.
- Ba ca người thật được nạp từ đâu, bật bằng gì, và bằng chứng là chúng không lọt vào bản dựng (ví dụ: lệnh tìm trong `.next` sau khi dựng).
- Trang có gọi dịch vụ ngoài nào lúc chạy không.
- `.gitignore` đã chặn những gì.

### Phần 10. Việc kế tiếp cho bên nhận
Với mỗi việc: điểm cắm vào mã (tệp, thành phần), việc cần làm, khối lượng ước chừng, rủi ro. Ít nhất:
1. Đọc gói dữ liệu luận và viết bản TypeScript của bộ khớp, chọn, ghép, chạy ra đúng y bản Python trên `kiem/vector.json` (`04` mục 8).
2. Áp chữ đã soát (WP3, `05` mục 4): đổi nhãn tab, gom chữ về một tệp.
3. Đổi tab căn cứ và khung luận từ dữ liệu R12 sang dữ liệu bài nền, giữ cả hai nguồn.
4. Lớp riêng tư (mã vào trang, đường dẫn khó đoán) và đưa lên Vercel.
5. Xuất PDF.
6. Nối Hỏi AI (sau v1).

### Phần 11. Còn mở
- "Cần dự án Bát Tự làm" và "Cần người dùng quyết": chép từ `VIEC2_BAO_CAO.md`, hoặc trỏ tới mục đó.

## 4. Cách viết

- Tiếng Việt, theo `docs/chuyen_giao/05_CHUAN_TIENG_VIET_VA_AUDIT.md`: câu ngắn, nói thẳng, không quảng cáo.
- Tên kỹ thuật (tên tệp, tên thành phần, lệnh, route, prop) giữ nguyên, để trong dấu `code`.
- Mỗi khẳng định về hành vi phải kiểm được: kèm lệnh, tệp hoặc số đo.
- Không chép dài mã vào tài liệu. Trỏ tới tệp và dòng.
- Không đưa tên, ngày sinh hay ảnh của ba ca người thật vào tài liệu.

## 5. Tiêu chí đạt (Claude chat nghiệm thu cùng lúc với Việc 2)

- [ ] Có đủ 11 phần ở mục 3, theo đúng thứ tự.
- [ ] Từ một bản clone mới của kho, làm đúng theo Phần 2 thì cài, dựng, chạy kiểm được mà không cần hỏi thêm.
- [ ] Mọi đường dẫn trong Phần 3 có thật trong kho.
- [ ] Mọi phép kiểm ở Phần 5 chạy lại ra đúng kết quả đã ghi.
- [ ] Phần 8 khớp với những gì tìm được khi tìm `TODO|FIXME|giả lập|mock` trong `web/src`.
- [ ] Phần 9 có lệnh và kết quả cho thấy ba ca người thật không có trong `.next`.
- [ ] `web/AGENTS.md` giữ ghi chú Next.js gốc và có mục trỏ tới bản bàn giao.

## 6. Sau khi nghiệm thu

- `web/` chuyển cho Antigravity (`02_QUY_TAC_VAN_HANH.md` mục 1, 2 và 11). Claude Code không sửa `web/` nữa, trừ khi người dùng giao lại.
- Claude chat thêm `07_BAN_GIAO_MA_WEB.md` vào bảng thứ tự đọc ở `00_DOC_TRUOC.md`.
