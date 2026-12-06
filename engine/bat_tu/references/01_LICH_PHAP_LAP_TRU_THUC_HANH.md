# TẬP 01 MỚI — LỊCH PHÁP VÀ LẬP TỨ TRỤ CHO NGƯỜI LUẬN BÁT TỰ

**Vai trò:** chuẩn hóa dữ kiện đầu vào trước mọi luận đoán. **Kế thừa:** tập 01 bản thảo gốc sau kiểm toán 3.1; *Thiên Lý Mệnh Cảo*; *Dự Đoán Theo Tứ Trụ*; hồ sơ kiểm toán tập 01. **Tình trạng:** chuyên khảo nghiệp vụ phiên 5, chưa phải thuật toán lịch thiên văn hoàn thiện.

## 1. Nguyên tắc đứng trước mọi lời luận

Tứ Trụ là bốn cặp Can Chi năm, tháng, ngày, giờ; **nhật can** làm điểm quy chiếu khi nhận diện Thập Thần. Trước khi bàn Cách Cục, Dụng Thần hoặc ứng kỳ, cần xác định lá số thuộc một trong ba trạng thái:

1. **Đã lập trụ và kiểm tra thời gian:** có nguồn thời gian sinh, nơi sinh/múi giờ, quy ước ngày-giờ, thời điểm giao tiết đã được xác nhận; các trụ khớp thuật toán sử dụng.
2. **Có bốn trụ do người xem cung cấp:** kiểm tra hình thức Can Chi, Ngũ Hổ Độn, Ngũ Thử Độn; **chưa coi đó là xác minh lịch sinh**. Khi sách gốc dùng dị bản ranh giới giờ Tý, ghi riêng thay vì sửa bản mệnh của tác giả.
3. **Thông tin chưa đủ hoặc có tranh chấp:** ghi rõ điểm bất định và, nếu cần, luận song song những phương án trụ có cơ sở; không khẳng định một năm sinh, giờ sinh hoặc ứng kỳ giả định là sự thật.

Đối với người Việt, việc hiểu ngày **dương lịch/âm lịch**, múi giờ lịch sử và địa phương sinh rất quan trọng. Người sinh ở nước ngoài không được mặc định dùng UTC+7. Cũng không được dùng múi giờ hiện hành áp ngược cho mọi năm lịch sử. **Quy ước phiên chạy của dự án:** ca sinh tại Việt Nam từ `1986-01-01` trở đi dùng giờ dân sự hợp pháp `UTC+07:00` làm chuẩn chính thức để lập chi giờ. Giờ mặt trời bình hoặc chân thực là phương án khảo sát riêng, không tự động thay giờ dân sự.

### Múi giờ lịch sử Việt Nam

Phiên chạy hiện tại có bảng `calendar/VN_HISTORICAL_TIMEZONE.csv` tóm tắt các mốc giờ dân sự đã kiểm từ cơ sở dữ liệu múi giờ IANA cho Việt Nam và Đông Dương. Không áp UTC+7 ngược cho mọi năm. Giai đoạn trước 1975 phải xét **địa điểm và vùng kiểm soát lịch sử**; đặc biệt miền Nam dùng UTC+8 từ cuối 1959 đến 13/06/1975, trong khi miền Bắc dùng UTC+7 ở giai đoạn hậu chia cắt. Các mốc 1947–1955 có khác biệt vùng và một số thời điểm chiến tranh thiếu dữ liệu hoàn hảo, vì vậy khi nơi sinh hay biên giờ làm đổi trụ thì giữ phương án đối chiếu hoặc yêu cầu xác nhận thay vì đoán. Các thay đổi này là thay đổi giờ chuẩn lịch sử, không mặc định gọi là giờ mùa hè (DST).

## 2. Ranh giới năm và tháng theo tiết khí

Theo cách lập Tử Bình theo tiết khí được kho tư liệu dự án sử dụng, **trụ năm chuyển ở thời điểm Lập Xuân**, không chuyển tự động lúc 00:00 Tết âm lịch. Trụ tháng dựa trên 12 **tiết khởi tháng** chứ không phải ngày mùng một âm lịch. Cần biết thời điểm giao tiết ở **năm và múi giờ đang xét**.

| Tiết khởi tháng | Địa chi tháng | Ghi chú khi lập trụ |
|---|---|---|
| Lập Xuân | Dần | Đồng thời là ranh giới năm theo quy ước đã chọn |
| Kinh Trập | Mão | Không tự đồng nhất với tháng 2 âm lịch |
| Thanh Minh | Thìn | Phải xét chính xác lúc giao tiết |
| Lập Hạ | Tỵ | Có bản chép Tị, chuẩn hóa về Tỵ |
| Mang Chủng | Ngọ | Không nhầm với Hạ Chí (trung khí) |
| Tiểu Thử | Mùi | Không nhầm Đại Thử |
| Lập Thu | Thân | Khởi tháng Thân |
| Bạch Lộ | Dậu | Khởi tháng Dậu |
| Hàn Lộ | Tuất | Khởi tháng Tuất |
| Lập Đông | Hợi | Khởi tháng Hợi |
| Đại Tuyết | Tý | Khởi tháng Tý |
| Tiểu Hàn | Sửu | Khởi tháng Sửu |

**Không được suy thời điểm giao tiết chỉ bằng lịch ngày trung bình, hoặc đọc bảng 24 tiết như thể giờ phút năm nào cũng giống nhau.** Bảng bản thảo gốc gắn nhãn JPL với mã tìm thời điểm Lập Xuân đã từng cho các kết quả lệch nhau đáng kể; không dùng mã cũ làm nguồn lịch pháp chuẩn. Khi cần tính tự động, bộ chuyển lịch cần có dữ liệu tiết khí độc lập, đầu ra có múi giờ/UTC rõ ràng và bộ đối chứng thực tế.

### Sổ đầu vào cần lưu

| Trường | Ý nghĩa | Nếu thiếu |
|---|---|---|
| `birth_datetime_local` | ngày giờ sinh địa phương; ghi rõ loại lịch | chưa tự lập trụ |
| `calendar_type` | dương lịch / âm lịch, có tháng nhuận không | hỏi lại trước quy đổi |
| `birth_place`, `longitude` | nơi sinh và kinh độ, khi cần dùng phép giờ mặt trời | không giả định tọa độ |
| `time_zone_for_date` | lệch UTC hợp lệ tại thời điểm sinh | không áp cứng UTC+7 |
| `solar_time_convention` | giờ đồng hồ / bình thái dương / chân thái dương | lưu quy ước đã chọn |
| `day_boundary_rule` | đổi ngày 00:00 hoặc phân Dạ Tý/Tý chính theo nguồn | lập phương án khi sát ranh giới |
| `jieqi_timestamp_source` | tên bảng lịch, năm, tiết khí, thời điểm UTC/local | tạm dừng quyết định ở sát tiết |
| `uncertainty_minutes` | độ không chắc của giờ sinh | không giả chính xác đến từng phút |

## 3. Lục Thập Hoa Giáp và tính nhất quán Can Chi

10 thiên can theo thứ tự **Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý**. 12 địa chi theo thứ tự **Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi**. Can dương đi với chi dương; can âm đi với chi âm, tạo thành 60 cặp hợp lệ.

Một cặp như `Giáp Sửu` là **không hợp lệ** vì Giáp dương, Sửu âm. Tuy nhiên, `Giáp Dần` có thể hợp lệ ở một vị trí trụ nhưng chưa chắc thuộc đúng năm, ngày hay tháng mà người xem khai. Phải phân biệt **hợp lệ hình thức** với **đúng thời gian sinh**.

## 4. Ngũ Hổ Độn: định thiên can của tháng từ thiên can năm

Trong phép khởi tháng thường dùng của tài liệu Tử Bình, khi đã biết **can năm và chi tháng theo tiết khí**, dùng nhóm năm để xác định can của tháng Dần, rồi tiến lần lượt theo chu kỳ 10 can.

| Can năm | Can tháng Dần | Ghi chú |
|---|---|---|
| Giáp / Kỷ | Bính | Bính Dần khởi |
| Ất / Canh | Mậu | Mậu Dần khởi |
| Bính / Tân | Canh | Canh Dần khởi |
| Đinh / Nhâm | Nhâm | Nhâm Dần khởi |
| Mậu / Quý | Giáp | Giáp Dần khởi |

**Ví dụ tính:** năm Nhâm Dần, tháng Tỵ là tháng thứ tư tính từ Dần (Dần → Mão → Thìn → Tỵ), can Nhâm → Quý → Giáp → Ất, vậy tháng **Ất Tỵ**. Phép toán này kiểm tra nhất quán **sau khi tháng Tỵ đã được xác định theo giao tiết**, chứ không quyết định người đó sinh tháng Tỵ từ ngày dương lịch bất kỳ.

Bảng tháng có thể tra qua `rules/nen/NGU_HO_DON_60.csv` trong bản Gemini Web; mã nguồn tái tạo nằm ở bản IDE. Bảng gốc 60 tháng trong bản thảo gốc được giữ trong thư mục tư liệu để kiểm tra khác biệt, không dùng nhãn “đúng tuyệt đối” thay cho phép đối chứng.

## 5. Ngũ Thử Độn: định thiên can giờ từ thiên can ngày

Khi đã xác nhận can ngày, dùng can **ngày** để khởi can giờ Tý, tiến theo 12 chi giờ:

| Can ngày | Can giờ Tý |
|---|---|
| Giáp / Kỷ | Giáp |
| Ất / Canh | Bính |
| Bính / Tân | Mậu |
| Đinh / Nhâm | Canh |
| Mậu / Quý | Nhâm |

**Ví dụ:** nhật can Ất, giờ Ngọ. Bắt đầu Bính Tý, lần lượt Đinh Sửu, Mậu Dần, Kỷ Mão, Canh Thìn, Tân Tỵ, **Nhâm Ngọ**. Khớp với mẫu mệnh lệ MB02 trong sách Manh Phái.

**Lưu ý giờ Tý:** Có khác biệt quy ước đổi ngày tại 23:00 hay 00:00 và cách xử lý Dạ Tý. Không thể chỉ nhìn can ngày do người xem cung cấp để khẳng định trụ giờ “sai lịch” khi ca nằm gần ranh giới ấy. Bộ kiểm tra có quyền báo mâu thuẫn theo **quy ước mặc định**, phải giữ nguyên trụ sách gốc và ghi cần khảo dị.

## 6. Trụ ngày, JD/JDN và điều kiện đổi ngày

Đây là phần dễ tạo cảm giác chính xác giả nhất. Việc quy đổi ngày dương lịch sang Can Chi ngày cần có **mốc ngày chuẩn**, số ngày giữa hai mốc và quy ước thời điểm chuyển ngày. Không được lấy công thức tính Julian Date có phần lẻ rồi gọi là Julian Day Number nguyên để giải thích ngắn gọn. Khi tính cho địa phương, tuyệt đối không quên ánh xạ múi giờ và quy ước Tý.

Phạm vi hiện hành (R11): mọi phép lập trụ do `scripts/bazi_calc.py` thực hiện bằng tính toán thiên văn (kinh độ Mặt Trời theo VSOP87D rút gọn, sai số dưới 1 phút so với lịch thiên văn DE421 trong 1900 đến 2050), có múi giờ Việt Nam lịch sử và đổi âm lịch Việt Nam. Hai bảng trong `calendar/` chỉ dùng khi không chạy được Python, theo `engine/01` mục 5. Khi tra tay, vẫn dùng checksum trụ ngày: `1900-01-01 = Giáp Tuất (index 10)` và `index ngày = (số ngày từ mốc + 10) mod 60`, với Giáp Tý = 0; nếu bảng và checksum không khớp thì dừng và báo lỗi dữ kiện.

## 7. Giờ dân sự và giờ mặt trời: không trộn quy ước

### 7.1. Mặc định vận hành cho Việt Nam hiện đại

Với ca sinh tại Việt Nam từ `1986-01-01` trở đi, dùng **giờ dân sự hợp pháp UTC+7** làm chuẩn chính thức để chia chi giờ. Ví dụ, `13:00` theo giấy tờ hay đồng hồ được đọc là `13:00` giờ dân sự và thuộc chi giờ tương ứng theo bảng giờ đang dùng. Không tự hiệu chỉnh vài phút vì kinh độ hoặc phương trình thời gian để đổi trụ.

Cơ chế **ngưỡng cảnh báo 30 phút** chỉ kích hoạt mở phương án đối chiếu giờ kề cận khi nguồn giờ có bất định (như `khoảng 13 giờ`, `tầm trưa`, không nhớ rõ phút sinh, giờ tròn nghi ngờ làm tròn) hoặc khi người dùng chủ động yêu cầu khảo sát ranh giờ. Khi giờ sinh đã được cung cấp chính xác tới từng phút, giữ vững một trụ chuẩn `UTC+7` (tối đa ghi chú khoảng cách tới mốc đổi canh trong bảng dữ kiện đầu bài), không dựng thêm biến thể giả định gây loãng bài luận.

### 7.2. Khi nào mới dùng giờ mặt trời

Có hai loại hiệu chỉnh thường được nói đến: độ lệch kinh độ so với kinh tuyến giữa múi giờ, và phương trình thời gian (chênh giờ mặt trời bình – thật). Chỉ dùng khi người xem chủ động chọn quy ước giờ mặt trời, hoặc một phương pháp hay tài liệu cụ thể đang được khảo sát yêu cầu nó. Khi đã chọn, hai thành phần phải được tính đúng, tách bạch và **mốc phân giờ cũng phải được hiểu trong cùng quy ước**; không được lấy giờ đã hiệu chỉnh rồi so với ranh của một quy ước khác.

Giờ mặt trời là phương án phụ để đối chiếu, không âm thầm thay chuẩn giờ dân sự chính thức. Nếu phương án phụ làm đổi trụ, ghi rõ kết luận nào phụ thuộc phương án đó.

Ví dụ về cách ghi hồ sơ: “Giờ sinh theo giấy khai sinh 23:20, địa điểm X, giờ dân sự UTC+7. Bản chính thức lập theo giờ dân sự. Nếu người xem yêu cầu khảo sát theo giờ mặt trời thực, mở phương án riêng và không trộn kết quả với bản chính thức.”

## 8. Đại Vận: khởi vận cần đầu vào đúng

Phép khởi vận trong *Thiên Lý Mệnh Cảo* và tập 01 mô tả quy ước **3 ngày = 1 năm; 1 ngày = 4 tháng; 1 canh giờ (2 giờ đồng hồ hiện đại) = 10 ngày tuổi** để quy đổi khoảng thời gian từ sinh đến tiết khí thích hợp. Đây là **quy ước tính trong thuật pháp**, không phải phép chia từ lịch thiên văn phổ thông. Phải ghi thêm phương pháp chọn tiết trước/sau và quy tắc thuận nghịch theo hệ đang dùng, bao gồm dữ kiện về giới tính theo phép cổ truyền nếu cần.

- Không dùng đơn vị “1 giờ đồng hồ = 10 ngày tuổi”.
- Không gán “mỗi đại vận can quản 5 năm, chi quản 5 năm” thành chân lý của mọi phái; một số nguồn luận Can Chi phối hợp cả vận.
- Không ấn định “hai năm trước và sau chuyển vận đều xấu” thành quy tắc chung.
- Muốn luận ứng kỳ theo tuổi và năm cụ thể, cần **lịch Đại Vận có cơ sở**, lưu niên, phương pháp tính tuổi/khởi vận và múi giờ đối với mốc sinh.

**Hai ví dụ quy đổi khởi vận để tự kiểm phép tính (lá số giả):**

1. `18/05/1992 09:30`, năm Nhâm Thân, **Dương Nam đi thuận**. Tiết kế tiếp Mang Chủng `05/06/1992 17:22`, chênh `18 ngày 7 giờ 52 phút = 18.3278 ngày`. Chia 3 được `6.1093 năm`, quy đổi `6 năm 1 tháng 9 ngày` nếu lấy 1 tháng quy đổi = 30 ngày. Không được viết thành khoảng 6 năm 1 tháng chỉ vì bỏ phần giờ.
2. Cùng thời điểm sinh nhưng **Dương Nữ đi nghịch**, đếm về Lập Hạ `05/05/1992 13:08`, chênh `12 ngày 20 giờ 22 phút = 12.8486 ngày`. Chia 3 được `4.2829 năm`, quy đổi `4 năm 3 tháng 12 ngày`.

Khi nguồn/hệ khác dùng quy tắc làm tròn khác, ghi rõ quy ước. Không âm thầm đổi 23–24 ngày thành một mốc đẹp hơn để khớp hồ sơ.

## 9. Mệnh Cung, Thai Nguyên, Nạp Âm: phần phụ trợ có điều kiện

Tập bản thảo gốc đưa các thuật pháp Mệnh Cung, Thai Nguyên, Nạp Âm cùng các phép lịch chính. Chúng có vai trò nghiên cứu và đôi khi tham gia luận theo trường phái, nhưng không thể áp đảo Nhật chủ, Nguyệt Lệnh và quan hệ toàn cục chỉ nhờ xuất hiện một tên Nạp Âm.

Bản kiểm toán 3.1 đã khảo lại trình tự an Mệnh Cung theo *Tam Mệnh Thông Hội* và phân biệt các phép truy Thai Nguyên. Phiên 5 giữ hồ sơ đó ở tư liệu kế thừa; **không tái khẳng định** công thức `14 - tháng - giờ` là đồng nhất mọi phương pháp. Mệnh Cung/Thai Nguyên/Nạp Âm được đưa vào bài luận nếu người dùng yêu cầu hoặc phương pháp đã chọn thật sự cần, có trích cách an và điều kiện sử dụng.

## 10. Quy tắc phát hành dữ kiện cho tầng luận

Đầu ra hợp lệ của tập 01 phải có `natal` và ít nhất các trường: `pillar_provenance` (người xem nhập hay hệ thống lập), `calendar_verification`, `timezone_for_date`, `month_boundary_rule`, `day_boundary_rule`, `hour_method`, `unresolved_inputs`, `luck_provenance`. Nếu thiếu, lớp luận được phép phân tích bốn trụ theo giả định, nhưng **không được nói đã tính chính xác từ khai sinh**.

| Việc | Tập 01 cho phép kết luận | Việc không được làm |
|---|---|---|
| Bốn trụ cho sẵn | trụ hợp lệ hình thức, can tháng/giờ khớp phép khởi | xác nhận ngày sinh lịch thực chỉ từ hợp lệ hình thức |
| Sinh sát Lập Xuân | yêu cầu timestamp giao tiết, nêu hai trường hợp | khẳng định năm mới bằng ngày âm lịch |
| Sinh gần 23h–00h | tách hai quy ước nếu áp dụng | sửa trụ gốc mà không nói |
| Sinh ở nước ngoài | sử dụng múi giờ hợp lệ theo địa điểm và năm | áp UTC+7 máy móc |
| Hỏi vận năm X | yêu cầu dữ kiện Đại Vận/Lưu Niên | bịa lịch vận nếu chưa lập |

### Dẫn nguồn và địa chỉ đối chiếu

- *Thiên Lý Mệnh Cảo.pdf*: phần Thiên Can, Địa Chi, phép khởi vận; đối chiếu trực tiếp trang PDF 2–10 và những ví dụ khởi vận trong tài liệu.
- *Tử Bình Chân Thuyên Bình Chú*, phần dẫn nhập, Nguyệt Lệnh và Dụng Thần: để hiểu vì sao lập tháng theo khí tiết ảnh hưởng định cách.
- *Dự Đoán Theo Tứ Trụ – Thiệu Vĩ Hoa*: nguồn Việt ngữ tham khảo rộng về lập trụ, bảng tra và vận.
- Refcheck: `REF-01-003`, `REF-01-004`, `REF-01-016`, `REF-01-018`, `REF-01-019` đã có các lưu ý kiểm toán; dùng trạng thái hiệu đính làm chuẩn, không trích các câu Hán ghép chưa xác nhận.
- kho kiểm toán dự án: bản gốc đầy đủ được lưu để đối chiếu, không bị xóa.

**Kết luận nghiệp vụ:** tập 01 giúp *lập đúng câu hỏi về dữ kiện*, kiểm tính hợp lệ hình thức và giữ ranh giới của thuật toán. Hai bảng calendar hiện có cho phép tra trong phạm vi đã ghi; điều đó chưa biến tập 01 hoặc bộ kiểm tra thành lịch thiên văn tự động đã nghiệm thu mọi mốc.
