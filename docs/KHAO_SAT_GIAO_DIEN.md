# Khảo sát giao diện các site và repo Tử Vi mẫu

Claude Code, ngày 26/11/2026. Mỗi nơi được thử bằng cùng một lá số mẫu công khai (19/9/1990, 20:00, Nam; lá số ví dụ trong tài liệu Nhật Nguyệt). Ảnh chụp bằng Playwright, khổ máy tính 1440×900 và khổ điện thoại 390×844, nằm ở `docs/khao_sat/`; muốn chụp lại thì chạy `docs/khao_sat/chup.mjs` (đầu script có ghi cách chạy).

## Từng nơi

### iztro.com và ziwei.pub (thư viện iztro)
Ảnh: `iztro_trang_chu.png`, `ziweipub_la_so.png`, `ziweipub_dien_thoai.png`.

- **iztro.com** là trang tài liệu, không có trang lá số riêng. Phần lập lá số nằm ở ziwei.pub, cùng tác giả, có bản tiếng Việt.
- **Lá số:** lưới 4×4, ô giữa ghi thông tin người xem.
  - Chính tinh chữ đậm màu tím; độ sáng (miếu, hãm) viết chữ nhỏ màu xám ngay sau tên sao.
  - Tứ Hóa là nhãn nền đặc ngay sau tên sao: Lộc đỏ, Quyền xanh lam, Khoa xanh lá, Kỵ đen.
  - Phụ tinh chia hai cột: cát tinh bên trái, tạp diệu màu nhạt bên phải.
  - Đáy ô có ba vòng Tràng Sinh, Bác Sĩ, Thái Tuế, cùng khoảng tuổi đại hạn, tên cung và can chi.
  - Sao lưu (đại vận, lưu niên) gắn nhãn tím "Lưu Niên…".
  - Nhiều lớp chữ nhưng màu phân tầng khá rõ. Lá số theo lối Trung Quốc: không có Tuần, Triệt.
- **Bấm cung:** cung đó tô xám, đường hồng nối tới tam phương tứ chính. Không mở khung chi tiết.
- **Bố cục:** lá số bên trái chiếm khoảng 2/3. Khung chat AI cố định bên phải, có lịch sử theo "chủ đề". Phía trên có thanh chọn thời điểm (−10 năm … +1 giờ, "Hôm nay") để soi vận.
- **Điện thoại:** hai tab "Lá số / Hỏi đáp". Lá số vẫn là lưới 4×4 nhưng tràn ngang khỏi màn hình, mỗi ô chỉ đọc được vài sao. Đây là chỗ yếu.
- **Nhập liệu:** ngày dương hoặc âm qua bộ chọn lịch, giờ chọn theo chi trong danh sách, có liên kết "Không biết giờ sinh?". Lá số mã hóa trên URL, nên chia sẻ được bằng đường dẫn.

### ouranic.cn
Ảnh: `ouranic_trang_chu.png`, `ouranic_dien_thoai.png`.

- Trang lập lá số (`/chart`) bắt đăng nhập bằng số điện thoại hoặc email nên không xem được kết quả. Repo `Renhuai123/ziwei-doushu` chỉ là bản demo, README không mô tả giao diện bản chạy thật.
- Phần dưới đây ghép từ trang chủ và mô tả trong bàn giao (mục 4):
  - **Trang chủ:** đen trắng tối giản, chữ không chân, nhiều khoảng trắng, một ảnh minh họa ở giữa, danh mục nhỏ bên trái.
  - **Trang kết quả:** một câu tiêu đề tóm người, biểu đồ lục giác các mặt đời sống, ba thẻ (điểm mạnh, cách quan hệ, bài học), tab theo từng mặt.
  - **Lá số:** có chế độ Phi tinh, Tam hợp, Tứ hóa, vẽ bằng mũi tên.
- **Điện thoại:** trang chủ co về một cột. Phần lá số không kiểm được.

### app.ziwei.pro (StarAsk)
Ảnh: `starask_trang_chu.png`, `starask_dien_thoai.png`.

- Không đưa lá số ra trước. Người dùng vào chế độ khách, thêm ngày giờ sinh trong phần cài đặt rồi nhận "báo cáo" (tính cách, tình duyên), xếp hạng bạn bè, mục "Ask a question".
- **Phong cách:** nền đen với ảnh tinh vân, chữ có chân, câu ngắn kiểu tạp chí ("A fortune that's yours."). Mạnh về cảm xúc, yếu về chiều sâu chuyên môn.
- Không có lá số 12 cung nhìn thấy được, nên câu hỏi về tầng sao và bấm cung không áp dụng.
- **Điện thoại:** một cột, thanh điều hướng thu gọn. Đây là site có trải nghiệm điện thoại liền mạch nhất.

### tuvi-mcp.vercel.app (TuViMCP)
Ảnh: `tuvimcp_trang_chu.png`, `tuvimcp_nhap_gio.jpg`, `tuvimcp_la_so.jpg` (hai ảnh sau chụp bằng trình duyệt trong app, khổ 800 px, vì trang cần bấm qua hộp thoại).

- **Lá số:** ảnh PNG tĩnh vẽ phía máy chủ theo lối Việt (có Tuần, Triệt). Sao tô màu theo ngũ hành, có chú giải Mộc, Hỏa, Thổ, Kim, Thủy dưới ảnh, đường tam hợp vẽ sẵn lên ảnh. Chữ rất nhỏ, phải phóng to mới đọc được.
- **Bấm cung:** không có tương tác.
- **Bố cục:** trang "Terminal" chia đôi: lá số và các thẻ Bản mệnh, Cục, Mệnh chủ, Thân chủ bên trái; khung chat "Oracle" bên phải.
  - Trên cùng có nút "Lập lá số mới", "Copy dữ liệu lá số (cho AI)", "Ẩn lá số".
  - Hộp "Cấu hình LLM" cho người dùng tự nhập khóa API (BYOK).
- **Nhập liệu:** đây là điểm hay nhất. Ô giờ nhận cả "14:30" lẫn "Ngọ", và hiện ngay "Tuất (Chó) · 19:00–21:00" dưới ô sau khi gõ. Có nút chuyển dương lịch / âm lịch, có ô năm xem hạn.
- **Điện thoại:** không thử sâu; ảnh tĩnh sẽ rất khó đọc.

### nhatnguyet.org
Ảnh: `nhatnguyet_tom_tat.png`, `nhatnguyet_la_so.png`, `nhatnguyet_dien_thoai.png`.

- **Lá số:** lưới 4×4 dựng bằng HTML, không phải ảnh.
  - Chính tinh chữ đậm màu xanh, độ sáng viết mũ nhỏ (M, V, Đ, H). Dấu `*` đánh Tứ Hóa, màu đỏ cam cho sao xấu.
  - Phụ tinh chữ thường màu xám, cùng cỡ chữ nên tầng không thật rõ.
  - Tuần và Triệt viết nghiêng ngay đầu ô. Cung Thân ghi bằng "· Thân" sau tên cung.
- **Bấm cung:** cung được chọn tô viền xanh. Đường liền nối hai cung tam hợp, đường nét đứt nối cung xung chiếu, ngay dưới lá số có chú giải hai kiểu đường. Bên dưới mở khung chi tiết cung:
  - từng chính tinh kèm độ sáng, Hóa và lời tả;
  - danh sách cát tinh, tạp diệu;
  - bảng "Hội sao (tam phương tứ chính)" theo từng hướng tọa thủ, xung chiếu, tam hợp.
- **Bố cục:** từ trên xuống. Đầu tiên là dòng tóm tắt "Mệnh Lộ Bàng Thổ, Thổ Ngũ Cục…", rồi khối "Sách nói gì về lá số này" gồm năm ý viết bằng lời thường (tính cách, công việc, tiền bạc, tình cảm, năm nay); bấm một ý thì lá số nhảy tới cung đó. Sau đó mới tới lá số và khung chi tiết.
  - Có công tắc "Thuật ngữ gốc" và hộp cảnh báo "Thuật số truyền thống: quy tắc của một phái, chưa được kiểm chứng".
  - Chat AI là một nút nổi góc dưới phải.
- **Điện thoại:** giữ lưới 4×4 nhưng chỉ hiện chính tinh, bỏ phụ tinh. Phần tóm tắt dạng văn xuôi đặt lên trước nên vẫn dễ đọc.

### astro-lens (repo trên máy, đã chạy thử)
Ảnh: `astrolens_la_so.png`, `astrolens_bai_luan.png`, `astrolens_dai_van.png`, `astrolens_dien_thoai.png`. Chạy bằng `npx next dev -p 3100` với lá số mẫu `?fixture=tuvi-ty`, không cần khóa API.

- **Lá số:** nền tối "Thiên Văn Đài".
  - Chính tinh chữ to màu hổ phách, độ sáng chữ nhỏ ngay sau tên sao.
  - Tứ Hóa là nhãn có khung (Lộc, Quyền, Khoa, Kỵ).
  - Cát tinh và sát tinh màu xanh ngọc; tạp diệu nhỏ màu xám ở đáy phần sao.
  - Mỗi ô tách riêng một dải đáy: vòng Tràng Sinh, Bác Sĩ bên trái; tên cung và khoảng tuổi ở giữa; can chi bên phải.
  - Cung vô chính diệu có nhãn nét đứt "mượn Tý", rất rõ.
  - Ô giữa là vòng tròn đại vận có kim chỉ tuổi hiện tại. Không có Tuần, Triệt (iztro).
- **Bấm cung:** rê chuột thì xung chiếu sáng màu hổ phách, tam hợp màu lam.
- **Bố cục:** tiêu đề tên người và dòng thông tin, rồi các tab Tổng quan, 12 Cung, Đại Vận, Luận giải, Vận hạn.
  - Bài luận đặt trên một tờ "giấy" riêng: chữ có chân, tiêu đề chương đánh số La Mã, mỗi đoạn có khối "Căn cứ: Cung · Sao" trích dẫn.
  - Chat là nút nổi ✦ góc dưới phải; nút Xuất PDF và Tải ảnh ở đầu bài.
- **Điện thoại:** lưới 4×4 bị thu thành hai cột và tràn ngang, ô giữa bị cắt. Cũng là chỗ yếu.

## Nên học

1. **Tầng sao bằng cỡ và độ đậm, không chỉ bằng màu** (ziwei.pub, astro-lens): chính tinh to và đậm, phụ tinh nhỏ, ba vòng Tràng Sinh, Bác Sĩ, Thái Tuế dồn xuống dải đáy chữ rất nhỏ.
2. **Tứ Hóa là nhãn màu ngay cạnh tên sao**, bốn màu cố định trên toàn site.
3. **Bấm cung thì vẽ quan hệ và có chú giải** (nhatnguyet.org): tam hợp nét liền, xung chiếu nét đứt, chú giải hai kiểu đường ngay dưới lá số. Khung chi tiết có bảng hội sao theo từng hướng.
4. **Cung vô chính diệu ghi rõ "mượn sao cung đối diện"** (astro-lens, nhatnguyet.org).
5. **Tóm tắt bằng lời thường đặt trước lá số** (nhatnguyet.org, ouranic): người không rành đọc được ngay. Bấm một ý thì nhảy tới cung tương ứng.
6. **Ô giờ nhận cả "20:00" lẫn chi, và hiện ngay giờ chi tương ứng** (tuvi-mcp). Có công tắc dương / âm lịch.
7. **Lá số mã hóa trên URL** (ziwei.pub): chia sẻ và mở lại không cần cơ sở dữ liệu. Hợp với website riêng tư.
8. **Bài luận trên "tờ giấy" chữ có chân, mỗi đoạn có dòng căn cứ** (astro-lens): khớp với yêu cầu "mỗi kết luận nói rõ thẻ tri thức đứng sau nó".
9. **Nút "Copy dữ liệu lá số cho AI" và BYOK** (tuvi-mcp): chat AI không tốn tiền của chủ site.
10. **Hộp ghi rõ "quy tắc của một phái, chưa được kiểm chứng"** (nhatnguyet.org): trung thực, hợp tinh thần bảng độ chắc.

## Nên tránh

1. **Giữ lưới 4×4 nguyên trên điện thoại rồi để tràn ngang** (ziwei.pub, astro-lens). Trên điện thoại nên chuyển sang danh sách cung, hoặc lưới chỉ hiện chính tinh và Tứ Hóa (như nhatnguyet.org), bấm vào thì mở chi tiết.
2. **Lá số là ảnh tĩnh** (tuvi-mcp): không bấm được, chữ quá nhỏ, không chép được.
3. **Phụ tinh cùng cỡ chữ với chính tinh** (nhatnguyet.org): mắt không biết đọc từ đâu.
4. **Nhồi mọi sao lưu và cả ba vòng lên cùng một lúc** (ziwei.pub): nên để vòng và sao lưu mờ hoặc gập lại, có công tắc.
5. **Bắt đăng nhập trước khi cho xem lá số** (ouranic, StarAsk).
6. **Trộn chữ Hán vào giao diện tiếng Việt** (ziwei.pub còn sót "五行局", "农历").
7. **Giấu hẳn lá số sau báo cáo cảm xúc** (StarAsk): đẹp nhưng người muốn kiểm không có gì để kiểm.
8. **Chat AI trả lời chậm, không stream** (astro-lens chờ khoảng 3 phút; tuvi-mcp từng báo lỗi 503). Chat nên là lớp phụ, phần luận chính phải hiện ngay không cần AI.
