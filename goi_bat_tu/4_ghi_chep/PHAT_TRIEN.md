# HỒ SƠ PHÁT TRIỂN (R11, R12)

Tài liệu cho người phát triển. Ghi thay đổi, quyết định thiết kế, điểm mù đã xử lý, giới hạn còn lại và quy trình kiểm thử.

## 1. Nhật ký phiên bản

- **R11 (23/11/2026, sáng):** kiến trúc bốn bước (Tính, Luận, Viết, Biên tập); `bazi_calc.py` 1.0; viết lại engine và domains bằng tiếng Việt sạch. Bài Claude ca Tiền Giang không đạt về độ sâu và câu chữ.
- **R11 v2 (23/11/2026, 04:30):** phiếu luận đi qua từng câu hỏi đời thường, mỗi kết luận có phần triển khai; độ dài kỳ vọng 9.000 đến 12.000 từ; engine/07 viết lại theo hai chiều lỗi (khô cứng và hoa mỹ).
- **R11.1 (23/11/2026, chiều):** định hướng chạy chính trên Gemini.
  - `bazi_calc.py` 1.1: thêm `--tim-ngay` tra ngược ngày sinh từ Tứ Trụ.
  - Thêm `kiem_bai.py` (kiểm máy: khung bài, khớp năm, tuổi, Can Chi với phiếu, thuật ngữ lọt vào thân bài, từ phóng đại, dấu câu, câu quá dài, cụm lặp, ẩn dụ, độ dài).
  - Thêm `xuat_docx.py` (xuất DOCX bằng Python thuần, định dạng thống nhất giữa các nền tảng).
  - Đoạn mã chuẩn bị trên Gemini Web chỉ nhận ZIP có SKILL.md ghi đúng `R11.1`, tránh dùng nhầm ZIP cũ của cuộc trò chuyện khác.
  - Định dạng Markdown chuẩn cho bài luận (`engine/06` mục 2); cấm gạch đầu dòng trong thân chương, cấm phần thêm như lời chào, lời kết, biểu tượng cảm xúc (thói quen thường gặp của Gemini).
  - Phiếu luận ghi vào tệp `phieu_luan.md` để không lộ ra bài và để hỏi đáp nhiều lượt đọc lại.
  - Gọn gói: bỏ `references/12, 13, 17, 18` (đã thay bằng engine); domains không còn trỏ vào `evidence/`, chỉ mở references khi cần kiểm điều kiện.
  - Tuyến ngoài phạm vi: hợp đôi, chọn ngày, đặt tên, phong thủy.

- **R11.2 (23/11/2026, tối):** sửa theo kết quả kiểm thử thật trên Gemini Web (Neon, Hydrogen) và Antigravity (`ket_qua_antigravity/BAO_CAO_01.md`).
  - Kết quả R11.1: cài skill qua phần cài đặt của Gemini Web chạy được script, ghi tệp, xuất DOCX; hỏi đáp 10 lượt và sang cuộc trò chuyện mới đều đúng hồ sơ; lá số, đại vận, tuổi, tiết khí đúng ở cả 5 bài. Chủ dự án duyệt văn phong của Gemini. Vấn đề còn lại: bài dài nhưng lặp ý và chung chung; bài Gemini tự luận (phương án A) kém đặc sắc hơn bài viết từ Phiếu luận của Claude (phương án B); phần từng năm chỉ khoảng 150 từ mỗi năm.
  - Bước Luận (`engine/02`): thêm chân dung riêng 5 đến 7 nét; gom rồi sàng kết luận theo ba mức Riêng, Nhóm, Đại trà (bỏ Đại trà, mỗi chương ít nhất một nửa là Riêng); mỗi kết luận có một cảnh đời sống không dùng lại; sổ ý để mỗi ý chỉ ở một chương; lời khuyên chỉ khi gắn đúng cơ chế; mỗi năm có chủ đề riêng và 2 đến 4 cửa sổ tháng.
  - `bazi_calc.py` 1.2: in bảng Lưu Nguyệt 12 tháng cho mỗi năm Lưu Niên (ngày giờ theo tiết, Can Chi tháng, quan hệ do chữ tháng tạo ra). Đối chiếu 60 tháng với lunar_python: khớp hết.
  - Bước Viết (`engine/06`): mở chương bằng nét chân dung riêng; đổi cách dựng đoạn, bỏ khuôn "tuy nhiên, mặt trái, hệ quả, lời khuyên"; phần năm 250 đến 450 từ mỗi năm với ngày cụ thể; bỏ mức độ dài tối thiểu (mức cũ 8.000 từ làm bài bị kéo dài bằng lặp ý); bảng đầu bài quy định đủ 14 dòng; khoảng thời gian trong bảng viết bằng chữ "đến".
  - Biên tập (`engine/08`): thêm lượt cắt lặp giữa các chương và đọc riêng năm đoạn Lưu Niên.
  - Ranh giới: Chương 7 có câu khuyến cáo nguyên văn ở cuối, không triệu chứng hẹp, không tên bệnh; bỏ mâu thuẫn chữ "Bát Tự" (giờ gọi là "lá số"); `engine/04` phân biệt cảnh với khẳng định sự kiện; hỏi đáp gắn nhãn giải thích sau sự việc và giữ ranh giới không xếp hạng.
  - `kiem_bai.py` 1.1: kiểm bảng đầu bài đủ dòng, gạch nối trong bảng, câu khuyến cáo và triệu chứng hẹp ở Chương 7, độ dài và cửa sổ tháng của từng năm, khung mở đầu trùng giữa các năm, từ dễ thành sáo, tỷ lệ đoạn kết bằng lời khuyên, liên từ mở câu lặp. Độ dài chỉ còn là cảnh báo.
  - Tuyến mới: người xem đưa sẵn Phiếu luận thì bỏ bước Luận nhưng vẫn đọc các ranh giới.

- **R11.3 (23/11/2026, khuya):** chuyển từ nguyên tắc sang quy trình có cổng kiểm. Lý do: chủ dự án nhận xét Gemini viết êm tai nhưng hay đi tắt, nói cho có, lao vào viết ngay mà không làm đủ các bước, nên với Gemini phải chỉ dẫn từng bước và có chốt chặn đo được, không thể dựa vào khả năng tự phán đoán việc cần làm.
  - SKILL.md mở đầu bằng quy trình bắt buộc sáu bước, mỗi bước một tệp đầu ra và một cổng kiểm; thêm danh sách lối tắt bị cấm (viết khi chưa có Phiếu luận đạt, báo đã chạy script mà chưa chạy, tự nghĩ quan hệ, bỏ module, rút gọn chương, sửa bài cho qua máy).
  - Thêm `kiem_phieu.py` 1.0: Phiếu luận phải đúng định dạng dòng (`engine/02` mục 7) và đạt trước khi được viết. Kiểm số cơ chế, số nét chân dung, số kết luận mỗi chương, tỷ lệ Riêng, đủ trường, cảnh không trùng, cụm đại trà, căn cứ trỏ tới cơ chế có thật, mọi quan hệ nêu trong căn cứ phải có trong Phiếu lá số, chủ đề năm không trùng, cửa sổ tháng đúng ngày bảng Lưu Nguyệt.
  - Tuyến Phiếu luận có sẵn cũng phải qua `kiem_phieu.py`.

- **R11.4 (24/11/2026):** sửa theo kết quả kiểm thử R11.3 (`2_DANG_KIEM_THU/ket_qua_R11.3/BAO_CAO_02.md`).
  - Kết quả R11.3: Antigravity chạy `kiem_phieu.py` hai vòng rồi mới viết. Cả bài Antigravity lẫn bài Gemini Web đều đạt máy kiểm. So với R11.1, các từ dán nhãn giảm mạnh ("thực tế" từ 30 xuống 2 đến 3 lần, "áp lực" từ 26 xuống 0 đến 2), phần từng năm từ khoảng 160 lên khoảng 300 từ mỗi năm, có cửa sổ tháng với ngày cụ thể. Bài Gemini Web cụ thể hơn hẳn bản R11.1. Lỗi còn lại: một mốc ngày lệch một ngày (06/06 thay vì 05/06), và một mâu thuẫn giữa chương 1 (ít khi cãi thẳng trong cuộc họp) với chương 2 (hay cắt ngang phản bác giữa cuộc họp).
  - `kiem_bai.py` 1.2: kiểm mốc ngày trong phần từng năm phải đúng ngày đầu và cuối tháng tiết của bảng Lưu Nguyệt; tách câu theo dòng (tiêu đề in đậm không còn bị gộp vào câu sau); không bắt nhầm "cái tôi" là người viết tự xưng.
  - `kiem_phieu.py` 1.1: chữ được nhắc trong các quan hệ script đã in (ví dụ "Hợi Mùi củng hợp thiếu Mão") được coi là căn cứ hợp lệ.
  - Luận và Biên tập: quy định nhất quán giữa các chương cho cùng một kiểu hành vi; lượt đọc chéo trước lượt cắt lặp.
  - Giao bài: thêm một dòng nhật ký ngoài bài ghi số vòng chạy `kiem_phieu` và `kiem_bai`, để người dùng biết mô hình có đi đủ cổng kiểm hay không.

- **R11.5 (24/11/2026):** tiếp nhận phản hồi bổ sung của Antigravity về R11.3. Ba lỗi script và kiểm ngày cửa sổ tháng đã có từ R11.4. Thêm phần Chương 7: bài Gemini Web để Hỏa vượng mà đẩy mắt sang hướng phụ và khen "nền tảng tuần hoàn khá tốt", ngược với thiên lệch toàn cục.
  - `domains/06`: bảng ngũ hành sang nhóm hệ cơ thể; hướng chính phải đi từ thiên lệch toàn cục; không khen ngược hệ của hướng chính.
  - Phiếu luận có dòng `H7` (hướng chính, danh sách hệ, thiên lệch). `kiem_phieu.py` 1.2 bắt thiếu `H7`, thiên lệch không nêu hành, hoặc danh sách hệ không khớp hành đó.
  - `kiem_bai.py` 1.3 có tham số `--phieu-luan`: bắt câu ở Chương 7 khen hệ thuộc hướng chính (bỏ qua câu khuyên như "giữ giờ ngủ ổn định").
  - Không coi việc Gemini Web chỉ ghi 8 đại vận là lỗi: máy kiểm chấp nhận từ 6 đại vận trở lên, đủ phủ tới tuổi già.

- **R11.6 (24/11/2026):** sửa theo ca Vũ Quang Trung 1998 chạy R11.5 trên Gemini Web (`2_DANG_KIEM_THU/ket qua r11.5/`): một bài chạy mù, một bài tái luận sau khi biết nghề xăm nghệ thuật.
  - Bài chạy mù dựng cảnh theo bối cảnh văn phòng (buổi họp, cơ quan, cấp trên, lãnh đạo: 9 lần) dù đương số làm nghề độc lập; tín hiệu tay nghề và làm riêng yếu hơn các bản R10.4 chạy mù (tay nghề 4 lần so với 9 đến 13 lần, làm riêng hoặc độc lập 2 lần so với 7 đến 12 lần). Nguyên nhân: quy định "mỗi kết luận một cảnh" buộc mô hình bịa bối cảnh, và khi không có dữ kiện thì nó mặc định công sở.
  - Bài tái luận tốt: tự nhận các cảnh công sở là sai, chuyển toàn bộ sang bối cảnh nghề xăm, đưa nguyên tắc tiền bạc cụ thể (cọc trước khi vẽ, tách tài khoản vận hành), năm nào cũng có cửa sổ tháng. Điểm trừ: nói dữ kiện mới "khớp" với bài trước trong khi bài trước chỉ nhắc tay nghề thoáng qua.
  - Phiếu luận có dòng `D3` cho Chương 3: trục Thập Thần tạo giá trị, sáu chiều công việc, hình thức làm việc. `kiem_phieu.py` 1.3 bắt thiếu `D3` hoặc thiếu chiều.
  - `engine/04`: bối cảnh của cảnh phải khớp hình thức trong `D3`; chưa có dữ kiện nghề thì dùng từ trung tính. `kiem_bai.py` 1.4 bắt bài có hơn hai từ kiểu văn phòng khi `D3` không ghi làm trong tổ chức (chạy thử trên bài mù này: bắt 9 lần).
  - `engine/05`: đối chiếu với bài cũ phải trung thực, chỉ nói "khớp" ở điều bài cũ thật sự đã nêu rõ.

- **R11.7 (24/11/2026):** chủ dự án xác nhận bản R10.3 giống đương số Vũ Quang Trung hơn bản R11.5 chạy mù. Vậy bước luận của Gemini lệch ngay từ nền tính cách, không chỉ lệch bối cảnh. R10.3 đọc từ dòng khí: Đinh hội tụ, Hỏa quá vượng, đầu ra duy nhất là Sửu tọa ngày (Thổ ẩm, khố, tĩnh), Sửu Ngọ hại; nên ra người kín, tập trung sâu trong không gian riêng. R11.5 đếm nhãn: nhiều Tỷ Kiếp thành "hiếu thắng, hay bật lại".
  - Phiếu luận có dòng `NC` (nhật chủ, thân, dòng khí, đầu ra tĩnh hay động, vướng, hỉ kỵ). `engine/02` mục 8 quy định thứ tự đọc tính cách: cách năng lượng của can ngày vận hành, đầu ra tĩnh hay động, đầu ra bị vướng ở đâu, rồi mới đến nhãn Thập Thần; nhiều Tỷ Kiếp tự nó không phải là hiếu thắng. Quy tắc này mới hiệu chỉnh trên một ca, cần kiểm trên các ca còn lại.
  - Mỗi nét chân dung có trường "không phải:" để buộc mô hình chọn một chiều; ít nhất hai nét đi từ `NC`.
  - Nghề nghiệp: theo nhận xét của chủ dự án, mô hình mặc định người xem làm văn phòng, trong khi ngay việc bàn giấy cũng khác nhau giữa nhà nước, công ty, xí nghiệp. `engine/02` mục 8 có danh sách mười kiểu môi trường làm việc; `D3` phải ghi ít nhất hai kiểu hợp và một hai kiểu khó có căn cứ; bài nói chúng như các hướng có điều kiện.
  - Sau bài, ngoài phần bài, có một dòng mời người xem cho biết nghề và hoàn cảnh để tái luận.
  - `kiem_phieu.py` 1.4 kiểm `NC`, trường "không phải:", số nét đi từ `NC`, và hai trường môi trường trong `D3`.

- **R12.0 (24/11/2026, chiều):** đưa cơ sở tri thức (`3_PHAT_TRIEN/co_so_tri_thuc/`) vào skill.
  - `scripts/phieu_may.py`: bước 1 máy đếm (lực ngũ hành, thẻ tính cách khớp, ứng viên cách theo thấu và theo bản khí, sao và cung phối ngẫu, dịch mã, đại vận theo bảng cách và theo phù ức, năm chạm sao hoặc cung phối ngẫu); bước 2 nhận NỀN mô hình chọn, tính lại bảng kiểm độ điều hòa, nền thuận khó, vùng sức khỏe, in dòng `KN`.
  - `knowledge/THE_R12.md` và `co_so_the.json`: thẻ theo chương kèm độ chắc; `knowledge/XAU_CHUOI_VA_DO_CHAC.md`: một dòng NỀN cho cả bài, một chữ nhiều miền, độ chắc.
  - Phiếu luận có `NEN`, `KN`, `T5` (khoảng năm tình cảm); `kiem_phieu.py` R12-phieu 2.0 (cần `--may`); `kiem_bai.py` R12-kiem 2.0 (Chương 5 không năm cưới, có lời mời mốc thật; lời cổ cấm).
  - Quyết định của chủ dự án: tình cảm trước hôn nhân ngang hàng hôn nhân; thời điểm tình cảm nói bằng một khoảng năm luận từ tổng thể.
  - Chạy thử: Antigravity tự giải nén gói và tự làm đủ quy trình cho ba ca (không điều khiển Gemini web). Cả ba ca qua cổng, không lỗi script. Kết quả và đánh giá ở `4_LUU_TRU/kiem_thu_R12.0/`.
- **R12.1 (24/11/2026):** sửa theo lần chạy thử: Windows (`python`, không dùng `>`, tham số `--ra`); dịch mã chính theo Tử Bình, Manh phái là nguồn thứ hai; không vong đủ hai trụ; `--nen` nhận chữ không dấu; T1 bớt nhạy; nền thuận khó luôn xếp được; hướng dẫn tách câu dài.
- **R12.2 (24/11/2026):** lớp môi trường sống (thẻ MT-01 đến MT-07, `3_PHAT_TRIEN/co_so_tri_thuc/13_MOI_TRUONG_SONG.md`): Chương 8 có đoạn môi trường sống hợp suy từ hỉ kỵ; tái luận xét nơi đang sống; nguyên tắc "cấu trúc cho xu hướng, hoàn cảnh cho hình thức", kết luận loại trừ phải kèm điều kiện; cảnh báo nơi sinh ở Nam bán cầu. Nguyên tắc chung theo chủ dự án: luận đúng lý thuyết của sách gốc, không gọt kết luận cho khớp một người cụ thể.

## 2. Quyết định thiết kế

1. **Lịch pháp là việc của máy.** Mọi trụ, tiết, khởi vận, quan hệ can chi do script tính; mô hình chỉ luận.
2. **Luận tách khỏi viết.** Phiếu luận là điểm kiểm soát chất lượng nội dung; bài viết chỉ diễn đạt phiếu.
3. **Không bó skill theo điểm yếu của một model.** Hướng dẫn văn phong mô tả chuẩn và hai chiều lỗi, không đặt quy định số học về câu chữ. Câu chữ của bản giao người xem được đánh giá trên Gemini.
4. **Kiểm máy cho lỗi đo được, người đọc cho lỗi không đo được.** `kiem_bai.py` không chấm văn hay dở.
5. **Rộng và sâu qua câu hỏi, không qua số chữ.** Độ dài là hệ quả của số câu hỏi được trả lời và phần triển khai.

## 3. Điểm mù đã xử lý (nhìn từ vị trí người phát triển và người dùng)

| Điểm mù | Xử lý |
| --- | --- |
| Người chỉ nhớ ngày âm lịch, lịch Việt khác lịch Trung Quốc | `--am-lich`, `--thang-nhuan`, âm lịch UTC+7 từ 1968 |
| Sinh 1947 đến 1975 ở hai miền, sinh ở nước ngoài, trước 1906 | `--mien`, `--tz`, báo lỗi khi thiếu |
| Giờ Tý, sát ranh giờ, sát tiết | cảnh báo kèm số phút và trụ thay thế |
| Không biết giờ sinh | chế độ ba trụ |
| Chỉ có Tứ Trụ | `--tim-ngay` |
| Gemini dùng nhầm ZIP cũ trong tài khoản | đoạn mã chỉ nhận đúng phiên bản |
| Sai năm, tuổi, Can Chi trong bài | `kiem_bai.py` đối chiếu phiếu JSON |
| Định dạng DOCX mỗi nền tảng một kiểu | `xuat_docx.py` |
| Kết luận trôi qua nhiều lượt hỏi đáp | hồ sơ ba tệp, nhật ký cập nhật |
| Mở chat mới mất mạch | xuất hồ sơ gọn để dán lại |
| Yêu cầu ngoài phạm vi | tuyến từ chối rõ ràng |
| Dữ liệu cá nhân | nhắc chỉ dùng trong cuộc trò chuyện |

## 4. Giới hạn còn lại

1. **Bảng 120 ô Điều Hậu** còn nhiều ô `SOURCE_PENDING`; DH-067, DH-068 chưa giải xong. Script in mức nguồn để mô hình coi là ứng viên.
2. **references/** vẫn lẫn tiếng Anh và văn phong cũ; chỉ dùng ở bước Luận khi cần.
3. **Bài có dùng hết các kết luận Riêng của Phiếu luận không** chưa có máy kiểm; hiện chỉ là quy định ở bước Viết.
4. **Độ đặc sắc của bước Luận khi Gemini tự chạy** chưa được kiểm lại sau R11.2. Máy kiểm chỉ đo được dấu hiệu lặp, không đo được một nhận định có thật sự riêng cho người này hay không; phần này vẫn cần chủ dự án và đương số đọc.
5. **Miền nghề và thời điểm** (năm, đại vận) chưa có cách nào, máy hay mô hình, chọn đúng hơn đoán bừa khi kiểm ngoài mẫu (`co_so_tri_thuc/12_BANG_KIEM_NGOAI_MAU.md`). Bài nói những phần này ở mức xu hướng có lý do.
6. **Lịch âm miền Nam 1968 đến 1975** in theo UTC+8; script mặc định UTC+7, có `--lich-am-tz 8`.
7. **Múi giờ nước ngoài** phải nhập tay; script không có cơ sở dữ liệu múi giờ thế giới.
8. **Ngoài 1900 đến 2100** chưa kiểm thử.

## 5. Quy trình kiểm thử cho mỗi phiên bản

1. `python3 scripts/bazi_calc.py --tu-kiem` phải TẤT CẢ ĐẠT.
2. Bộ đối chiếu trong `08_R11_CLAUDE/3_PHAT_TRIEN/tools/` (DE421, bảng cũ, lunar_python) chạy lại khi sửa phần thiên văn.
3. Cho Antigravity tự giải nén gói và tự làm đủ quy trình trên các ca (mẫu lời giao việc: `4_LUU_TRU/kiem_thu_R12.0/HUONG_DAN_CHAY_THU_R12.0.md`); mọi cổng phải đạt; Claude đọc nhật ký kiểm, đọc bài, rồi mới mở dữ kiện đời thật.
4. Dữ kiện đời thật của các ca chỉ dùng để xem kết quả, không dùng để chỉnh thẻ hay ngưỡng. Cần thêm ca mới có dữ kiện thật để kiểm độc lập.
5. Hỏi đáp: 3 lượt đại diện (hỏi sâu một chương, đưa dữ kiện đời thật, hỏi lại một kết luận cũ) thay cho chuỗi 10 lượt.
6. Mỗi lần chủ dự án sửa bài, thêm cặp trước và sau vào `KHO_MAU_SUA_VAN`.
