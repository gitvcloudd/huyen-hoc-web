# BÀN GIAO: WEBSITE CÁ NHÂN LUẬN TỬ VI VÀ BÁT TỰ

Ngày 24/11/2026 (cập nhật: kèm gói Bát tự, quy tắc nội dung, hướng bộ luận không phụ thuộc AI; đính chính mục 3b ngày 25/11/2026). Viết cho phiên làm việc mới (chat mới, dự án mới hoặc Claude Code). Đọc hết trước khi làm.

## 1. Người dùng và cách làm việc

- Vương Nguyễn, nói tiếng Việt, xưng "mình", gọi Claude là "bạn". Thích câu trả lời bằng văn xuôi, gọn; không thích phải làm tay nhiều bước, không thích bị hỏi đáp từng câu một.
- Người dùng không tự xem được Tử Vi hay Bát tự. Claude được toàn quyền quyết định phần chuyên môn và kỹ thuật; chỉ hỏi những điều thật sự thuộc về người dùng (mục đích, phong cách, phái).
- Nguyên tắc luận của skill Bát tự R12 (đính chính ngày 25/11/2026: đây là nguyên tắc của skill, không phải chủ đích của người dùng, không mặc định áp cho website): luận đúng lý thuyết của sách gốc, không chỉnh kết luận cho khớp một người cụ thể ("không gọt chân cho vừa giày"). Lá số cho xu hướng, hoàn cảnh sống quyết định hình thức. Mỗi kết luận phải nói rõ thẻ tri thức đứng sau nó ở mức nào (đã kiểm ngoài mẫu, kiểm không ủng hộ, hay chỉ theo sách); phần chưa kiểm thì nói ở mức xu hướng.

## 2. Mục tiêu

Một website cá nhân để lập lá số và luận **Tử Vi** và **Bát tự**, xem cho mình và bạn bè. Không thương mại, không thu tiền. Chỉ hai môn này, không lan sang chỉ tay, khuôn mặt, Kỳ Môn, Mai Hoa.

Quyết định đã có:
- Hoàn toàn miễn phí (hosting, API).
- Dùng mọi nguồn public (thư viện, repo, sách); người dùng không muốn lăn tăn về giấy phép vì đây là dùng cá nhân.
- Giao diện phải thật chỉn chu; phong cách chưa chốt.

## 3. Tài sản đã có

**Gói mang sang:** `goi_bat_tu\`, nằm cạnh tài liệu này trong thư mục website (đọc `DANH_MUC.md` trong đó trước). Gồm:

- `1_skill_R12.2/`: skill luận Bát tự bản hiện hành, gói Claude và gói Gemini web, kèm hướng dẫn chạy. Quy trình: Tính (`bazi_calc.py`) → Phiếu máy hai bước (`phieu_may.py`) → Phiếu luận (cổng `kiem_phieu.py`) → Viết bài 10 chương (cổng `kiem_bai.py`) → xuất DOCX (`xuat_docx.py`). Chạy tốt trên Gemini (Antigravity tự chạy một ca khoảng 13–14 phút). Python thuần, không cần thư viện ngoài; bảng tra lịch, tiết khí, múi giờ Việt Nam nằm trong `calendar/`.
- `2_co_so_tri_thuc/`: toàn bộ cơ sở tri thức Bát tự. `co_so_the.json` có 150 thẻ (17 mảng) và 48 loại cách vận; các tài liệu `01`–`13` giải thích từng thẻ lấy từ đâu; `du_lieu/` có ca trong sách đã số hóa và bộ kiểm mù; `nguyen_mau/` có mô-đun nghiên cứu và bài kiểm.
- `3_ca_mau_R12.0/`: ba bài luận chạy thật (lá số, phiếu máy, phiếu luận, bài luận). Dữ liệu mẫu cho giao diện và ca kiểm bộ máy. Ngày sinh người thật, chỉ để trong kho riêng tư.
- `4_ghi_chep/`: nhật ký phiên bản, kế hoạch tri thức, danh mục sách gốc, từ vựng thuật ngữ.

**Ở lại `BAT_TU_WORKSPACE` (không mang sang):** sách gốc `09_SOURCE_CORPUS\` (Trích Thiên Tủy, Tử Bình Chân Thuyên, Manh phái, Lục thân cao cấp...; **chưa có sách Tử Vi**); dữ kiện đời thật của các ca (`00_DU_KIEN_DOI_THAT...`, `04_CASES\`), chỉ dùng chấm lần cuối, không dùng để chỉnh luật; các bản skill cũ. Project "Bát Tự" trên claude.ai có `claude/TRANG_THAI_R11.md` (trạng thái skill).

Điểm mạnh riêng: bài luận tiếng Việt dài, có căn cứ sách, có cổng kiểm chất lượng, có bảng độ chắc từng thẻ. Các site mẫu đa số mạnh ở lập lá số và giao diện, phần luận ngắn hoặc giao hết cho AI chat.

Điểm thiếu: Tử Vi chưa có bộ tính, chưa có sách trong kho, chưa có thẻ tri thức. Bát tự chưa tự luận được nếu không có AI (xem mục 5c).

## 3b. Quy tắc nội dung của skill Bát tự R12 (chỉ là giới hạn của skill)

Đính chính ngày 25/11/2026: các quy tắc dưới đây được viết vào skill luận Bát tự R12. Chúng là giới hạn của skill đó, không phải chủ đích của người dùng. Chúng chỉ áp khi chạy skill R12. Chúng không áp cho Tử Vi, và không mặc định áp cho phần luận riêng của website (kể cả bài máy tự sinh ở mục 5c). Nội dung website luận thế nào thì người dùng sẽ tự quyết sau.

- Tình cảm, yêu đương trước hôn nhân ngang hàng với hôn nhân: người xem đa số trẻ, có người chưa muốn cưới, yêu lâu, hoặc độc thân.
- Thời điểm tình cảm nói thành **khoảng năm** (không quá 3 năm, trong cửa sổ Lưu Niên 5 năm), không nói "năm cưới"; mời người xem cho mốc thật để tái luận.
- Lá số cho xu hướng; hoàn cảnh và môi trường sống quyết định hình thức (tài liệu `13_MOI_TRUONG_SONG.md`). Không chỉnh luật cho khớp một người cụ thể.
- Thẻ "kiểm không ủng hộ" chỉ nói ở mức xu hướng; thẻ "theo sách, chưa kiểm" nói rõ là theo sách.
- Đổi nhãn đạo đức cổ thành lời trung tính; không gợi nghề phi pháp; không chẩn đoán bệnh cụ thể; không nói tuổi thọ.

## 4. Site và repo tham khảo

| Nguồn | Lấy cảm hứng gì |
| --- | --- |
| iztro.com, ziwei.pub (thư viện `iztro`, JS, có tiếng Việt, có cấu hình theo phái) | bộ lập lá số Tử Vi, cách vẽ lá số |
| ouranic.cn | trang kết quả: một câu tiêu đề tóm người, biểu đồ lục giác các mặt đời sống, ba thẻ (điểm mạnh, cách quan hệ, bài học), tab theo từng mặt; lá số có chế độ Phi tinh, Tam hợp, Tứ hóa với mũi tên |
| app.ziwei.pro (StarAsk), zwknows.vercel.app | luận bằng AI, khung chat cạnh lá số |
| tuvi-mcp.vercel.app (TuViMCP, Python, lối Tử Vi Việt: Tuần, Triệt, tên sao Hán Việt) | lá số kiểu Việt, chat AI (ảnh chụp từng báo lỗi API 503: chat trực tiếp dễ chập chờn) |
| github.com/Nhat-Nguyet/nhatnguyet-lunar-ziwei-bazi-numerology (JS và Python, mặc định lịch Việt, có Tử Vi và Bát tự, có lớp tương thích iztro) | bộ tính thứ hai để đối chiếu, nhất là lịch Việt |
| mingai.fun/bazi (太卜) | trang Bát tự |

## 5. Kiến trúc đề xuất (chưa làm)

- **Công cụ:** viết mã bằng Claude Code trên một kho GitHub riêng tư (thư mục riêng, xem mục 5b); nghiên cứu, thiết kế và viết tri thức ở ứng dụng Claude.
- **Giao diện:** Next.js và Tailwind, phông tiếng Việt đẹp (Be Vietnam Pro, Noto Serif). Đưa lên Vercel bản miễn phí (Hobby).
- **Lá số Tử Vi:** tính ngay trên trình duyệt bằng `iztro` hoặc thư viện Nhật Nguyệt, chỉnh hiển thị theo lối Việt.
- **Lá số Bát tự:** dùng lại nguyên `bazi_calc.py` và `phieu_may.py` qua hàm Python miễn phí của Vercel, để trang web và skill cho cùng một kết quả.
- **Bài luận, hai chế độ:**
  - *Bài đầy đủ:* chạy skill R12 ngoài trang (Antigravity hoặc Gemini web, miễn phí), rồi đưa bài lên. Trang trình bày kiểu tạp chí: tóm tắt, mục lục, chương, bảng đại vận.
  - *Hỏi nhanh:* chat gọi Gemini bằng khóa API miễn phí của người dùng, kèm lá số và phiếu máy làm ngữ cảnh, có giới hạn lượt.
- **Dữ liệu:** chưa cần cơ sở dữ liệu; lưu thành tệp trong kho riêng tư.
- **Riêng tư:** ngày giờ sinh của bạn bè là thông tin riêng. Kho để riêng tư; trang bài luận của từng người có mã truy cập hoặc đường dẫn khó đoán.

## 5b. Thư mục trên máy

- **Thư mục website:** `D:\AI AGENTS\Antigravity\Huyen hoc cao cap\` (đã tạo ngày 25/11/2026). Hiện có tài liệu này, `CLAUDE.md` và `goi_bat_tu\`. Chưa có mã, chưa thành kho git.
- **`BAT_TU_WORKSPACE` giữ vai kho nghiên cứu**, không chứa mã website. Skill và cơ sở tri thức vẫn sửa ở đó (dự án "Bát Tự"). Mỗi khi skill có bản mới, chép lại sang `goi_bat_tu\` và cập nhật `DANH_MUC.md`.
- **Khi bắt đầu viết mã,** Claude tự sắp lại: tài liệu này vào `docs/BAN_GIAO.md`, giải nén gói skill Claude vào `engine/bat_tu/` kèm `NGUON.md` ghi phiên bản, tạo kho git và đẩy lên GitHub riêng tư. Người dùng không phải làm tay.
- **Bài luận của bạn bè** (chạy bằng skill ngoài trang) lưu trong thư mục website, chỗ riêng tư.
- `BAT_TU_WORKSPACE\10_WEBSITE\` là bản tạm cũ, giống hệt nội dung đã chép sang; người dùng xóa được.

## 5c. Hướng tới bộ luận không phụ thuộc AI

Người dùng muốn về sau website tự luận được bằng luật có sẵn, AI chỉ là lớp phụ. Hiện trạng:

- **Máy đã làm được:** lập tứ trụ, đại vận, lưu niên; đếm ngũ hành, thập thần, cường nhược, hàn nhiệt; tổ công Manh phái; hợp xung hình hại; lục thân (sao và cung phối ngẫu, khoảng năm tình cảm); dịch mã, không vong; đề xuất cách cục và phù ức; tra bảng vận theo cách (48 loại); khi đã có nền (cách, dụng, hỉ, kỵ) thì `kiem_nen` tự bật các thẻ bảng kiểm, khí thế, sức khỏe.
- **Còn do AI làm:** (1) chốt nền ở bước 2: đề xuất của máy kiểm ngoài mẫu chưa hơn cách đoán luôn "vận tốt" (bảng vận theo cách đúng 16/31, so với 74%; phù ức đúng 19/25, so với 72%); (2) khớp khoảng 130 thẻ, vì điều kiện `mau` của thẻ đang viết bằng lời, chỉ 2 thẻ có đặc trưng máy; (3) xâu chuỗi các thẻ thành bài văn.
- **Muốn bỏ AI ở lõi thì cần ba việc, làm ở dự án "Bát Tự" (đợt R13):** viết lại điều kiện từng thẻ thành luật máy kiểm được, dựa trên đặc trưng `phieu_may` đã có; luật chọn nền theo đúng thứ tự trong sách (cách cục trước, rồi phù ức, điều hậu), trả về cả phương án và độ chắc, không chỉnh theo ca thật; mỗi thẻ thêm một đoạn văn mẫu có chỗ điền, cộng luật ưu tiên khi hai thẻ trái nhau (theo `XAU_CHUOI_VA_DO_CHAC.md`). Kiểm bằng ca trong sách (`du_lieu/`), giữ nguyên bảng độ chắc.
- **Kết quả cho website:** bài máy tự sinh từ thẻ, ổn định, cùng lá số cho cùng bài; AI (nếu có) chỉ chuốt câu và trả lời hỏi đáp. Thiết kế dữ liệu website nên để chỗ cho lớp này ngay từ đầu: lá số → đặc trưng → danh sách thẻ bật (mã, độ chắc, nguồn) → văn bản.

## 6. Câu hỏi còn mở và cập nhật ngày 25/11/2026

1. **Phong cách:** chưa chốt. Người dùng còn ít định hướng hình ảnh và chưa rõ các site làm thế nào; muốn Claude hỗ trợ khảo sát repo GitHub và site mẫu trước, rồi mới chọn bố cục. Claude nghiêng về lai: giao diện hiện đại cho phần tóm tắt và lá số, dẫn vào bài luận kiểu tạp chí.
2. **Phái Tử Vi:** khả năng cao theo lối Việt, bỏ lối Trung Quốc của Nghê Hải Hạ (chưa chốt hẳn).
3. **Chế độ luận:** đã chốt có cả hai: luận trực tiếp (máy tự luận từ cơ sở tri thức Tử Vi đã hệ thống hóa theo cung, sao, chuỗi liên kết và biến thể, đủ chất lượng mà không cần AI, chạy mượt) và chat AI để luận thêm từ lá số.
4. **Tri thức Tử Vi:** người dùng đã có sách Tử Vi thật, đang để Antigravity chắt lọc và số hóa (33 sách PDF, cơ sở `tuvi_kb.sqlite`, luật phân loại BASE_RULE / EXCEPTION_RULE / CAVEAT, có gắn phái). Phần này phục vụ luận, không phải lập lá số.
5. **Cách làm việc:** dự kiến Claude ở ứng dụng Claude lên kế hoạch và thảo luận; Claude Code thực thi mã; `CLAUDE.md` và `PLAN.md` trong kho làm trí nhớ chung. GitHub đã kết nối, chưa tạo kho.
6. **Bộ lập lá số Tử Vi (chốt 26/11/2026):** dùng Nhật Nguyệt (`@nhatnguyet/ziwei` trên trình duyệt, `nhatnguyet` Python), không dùng iztro. Đã kiểm trên 3.014 lá số với bộ tham chiếu viết theo Tân Biên: khớp 111/112 mục, lịch Việt 0 lệch. Bộ từ vựng điều kiện bản nháp v0 cũng đã có. Chi tiết trong `docs/BAO_CAO_BO_LAP_LA_SO_VA_TU_VUNG_DIEU_KIEN.md`, mã trong `nghien_cuu/tu_vi/`.

## 7. Lộ trình

1. **Định hình:** làm hai, ba bản thiết kế trang chủ và trang bài luận theo ba hướng phong cách để người dùng chọn bằng mắt. Làm khi người dùng nói bắt đầu.
2. **Bản đầu chỉ có Bát tự:** nhập ngày giờ sinh, ra lá số và phần tóm tắt, hiển thị bài luận R12 đã chạy sẵn, tải PDF hoặc Word.
3. **Tử Vi:** lập lá số bằng thư viện có sẵn; một đợt tri thức Tử Vi giống R12 (cần gom sách Tử Vi vào `09_SOURCE_CORPUS` trước).
4. **Song song, ở dự án "Bát Tự":** đợt R13 chuyển thẻ thành luật máy (mục 5c); xong thì website hiện bài máy tự sinh ngay khi nhập ngày giờ sinh.
5. **Sau đó:** hỏi đáp và tái luận theo mốc thật, lưu lá số.

## 8. Lời nhắn cho phiên mới

Người dùng chưa muốn làm bản thiết kế ngay; chờ người dùng nói bắt đầu. Khi bắt đầu thì theo lộ trình mục 7, bước 1 trước. Đừng hỏi lại những điều đã chốt ở mục 2. Mục 3b chỉ là giới hạn của skill Bát tự R12, không phải quy tắc chung cho website. Cần chi tiết về skill Bát tự thì đọc `goi_bat_tu/DANH_MUC.md` và các tài liệu trong gói, không đoán.
