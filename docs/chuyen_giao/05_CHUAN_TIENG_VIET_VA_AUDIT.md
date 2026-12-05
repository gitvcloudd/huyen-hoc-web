# 05. Chuẩn tiếng Việt và quy trình soát chữ

Đọc tệp này **trước khi viết bất kỳ chữ nào người đọc sẽ thấy**: lời luận, nhãn giao diện, thông báo, báo cáo cho người dùng.

## 1. Vì sao chữ hiện tại chưa đạt

Người dùng nhận xét: chữ do AI viết (Claude và Gemini) khô, dịch từng chữ khi diễn giải từ phiếu luận hay lá số. Ví dụ dễ thấy nhất là tab "Ra ngoài" cho cung Thiên Di. Soát `pa4_luan.js` và cơ sở dữ liệu ngày 27/11 thấy **bảy kiểu lỗi** lặp lại:

| # | Kiểu lỗi | Ví dụ thật | Vì sao dở |
|---|---|---|---|
| 1 | **Dịch nghĩa đen thuật ngữ** | "Ra ngoài" (Thiên Di); "đóng ở miếu địa, chỗ sáng nhất" | Đúng từng chữ, nhưng không ai nói vậy. |
| 2 | **Một khuôn câu cho mọi cung** | "Về ${lĩnh vực}, ${sao} tọa thủ cho thấy ${nét tốt}." | Đọc ba cung là thấy máy ghép. |
| 3 | **Ẩn dụ tự chế** | "nền đỡ khá dày", "đỡ lưng ở tam phương", "giữ nhịp" | Người viết hiểu, người đọc phải đoán. |
| 4 | **Thuật ngữ trong câu cho người đọc** | "Tứ Hóa của đại hạn rơi vào đây: Liêm Trinh hóa Kỵ…" | Người đọc cần biết điều đó nghĩa là gì, không cần tên sao. |
| 5 | **Chuỗi lý do lồng nhau** | "Có hóa Kỵ trong cung nên những quyết định lớn ở mảng này nên hỏi thêm…" | Hai chữ "nên" khác nghĩa trong một câu; câu dài, chủ ngữ mờ. |
| 6 | **Lời sách cổ để nguyên** | "Chủ hình khắc", "chủ về yểu tử", "thân không thanh sạch" | Lỗi thời, phán xét, có câu xúc phạm. |
| 7 | **Đối xứng giả** | "trở lực nhiều hơn trợ lực"; "tốt xấu cân nhau" | Nghe như công thức, không nói được gì cụ thể. |

Gốc của cả bảy kiểu là cùng một thói: **viết từ dữ kiện ra câu**, thay vì **viết từ điều muốn người đọc hiểu ra câu**. Cách sửa ở mục 2.

## 2. Cách viết

### 2.1 Quy trình cho từng câu

1. Hỏi: người đọc cần **hiểu điều gì** về đời mình từ dữ kiện này? Viết điều đó bằng một câu như nói với bạn thân.
2. Bỏ hết tên sao, tên cung, thuật ngữ khỏi câu đó. Còn hiểu được không? Nếu cần, thêm một ví dụ đời thường.
3. Đọc to. Chỗ nào vấp, chỗ nào phải thở giữa chừng thì cắt thành hai câu.
4. So lại với luật gốc: có làm ý mạnh lên hoặc yếu đi không? (mục 5.1)

### 2.2 Quy tắc

- **Xưng "bạn"**, nói thẳng với người đọc. Không "đương số", "người này", "mệnh chủ".
- **Một câu một ý**, thường 10–25 chữ. Quá 35 chữ thì cắt.
- **Chủ ngữ là người**, không phải sao hay cung: "Bạn dễ…", "Người thân thường…", không "Cung này cho thấy…".
- **Động từ cụ thể**: "giữ tiền tốt", "hay đổi việc", "ngại va chạm". Tránh "có xu hướng thể hiện sự…".
- **Mức độ bằng từ thường**: thường, hay, dễ, ít khi, đôi lúc, rất. Không phần trăm, không "khả năng cao".
- **Tốt và xấu viết cùng một giọng.** Ý xấu nói rõ, không vòng vo, nhưng luôn kèm hướng xử nếu sách có hoặc lẽ thường cho phép.
- **Không dùng ẩn dụ tự đặt.** Ẩn dụ phải là cách nói người Việt quen ("có lộc ăn", "tay hòm chìa khóa", "đứng mũi chịu sào").
- **Ví dụ đời thường** đáng giá hơn tính từ: "bạn là người được nhờ giữ quỹ" hay hơn "bạn đáng tin cậy về tài chính".
- **Không lặp khuôn mở đầu**: hai câu liền nhau không bắt đầu bằng cùng một cụm; một chương không quá hai câu mở bằng "Bạn".
- **Câu nối đúng mạch** *(bổ sung 29/11 theo WP3)*: chỉ dùng câu nối đầu đoạn khi nối hai ý **cùng một chủ đề**; khi chuyển sang chủ đề mới thì mở đoạn trực tiếp bằng câu tự nhiên của chủ đề đó.
- **Không lộ thuật ngữ kỹ thuật nội bộ** *(bổ sung 29/11 theo WP3)*: tên hai môn viết thống nhất là **`Tử Vi`** và **`Bát Tự`**. Không đưa ký hiệu hay từ dịch máy nội bộ ra giao diện hoặc bài đọc (`đoạn lõi`, `câu bổ sung`, `phiếu luận`, `cơ chế C`, `dòng Nền`, `cửa sổ`, `làm sáng`, `nói thẳng`).
- **Hán Việt vừa phải**: dùng khi nó là lời thường ("sự nghiệp", "tính cách"), tránh khi có lời thuần Việt gọn hơn ("trở lực" → "cản trở", "phát huy" → "dùng được").
- **Dấu câu**: dấu phẩy để ngắt ý, không để nối ba bốn mệnh đề; dấu hai chấm khi giải thích; không dùng dấu gạch dài.
- **Tương quan nhân quả giữa hai mệnh đề** *(bổ sung 05/12 từ góp ý WP8.1)*: Khi dùng từ nối nhân quả/tác động (*giúp, khiến, tạo cho, rèn cho, nên, vì*), vế trước và vế sau phải ăn nhập theo lẽ thường đời sống; không lấy thời tiết hay vật chất (*gió thu, nắng hạ, chất kim, mặt đất...*) làm nguyên nhân sinh ra nét tính cách xã hội (*gu thẩm mỹ, đầu óc thương mại, nhạy bén tiền bạc, lòng tự tôn...*). Các nét tính cách suy từ Thập Thần phải viết thẳng từ chủ ngữ `"Bạn"`.
- **Không dịch đen Ngũ Hành trái khí hậu thực tế** *(bổ sung 05/12)*: Không dịch tháng Hợi/Tý (hành Thủy) thành *"dòng nước lớn đầu đông / dòng nước đổ về"*; không dịch Điều Hầu thành lời khuyên uống nước hay thiếu độ ẩm.
- **Câu trích mẫu đứng lẻ** *(bổ sung 05/12)*: Không trích riêng câu bắt đầu bằng liên từ chuyển ý (*Tuy nhiên, Dù vậy, Thế nhưng, Mặt khác, Có điều*) khi không kèm câu phía trước.

## 3. Bảng thay từ (khởi đầu)

Đưa vào `luan/chung/tu_dien_thay.yaml`. `lint_chu.py` báo các từ ở cột trái khi chúng nằm trong lời cho người đọc.

| Tránh (trong lời cho người đọc) | Dùng | Ghi chú |
|---|---|---|
| chủ về, chủ | (bỏ, nói thẳng ý) | "Chủ về giàu có" → "Bạn dễ tích lũy được của cải" |
| tọa thủ, đóng ở, thủ Mệnh | (bỏ) | Chỉ để ở tab căn cứ |
| cho thấy, thể hiện, phản ánh | (bỏ, nói thẳng) | |
| miếu địa, vượng địa, hãm địa | rõ, mạnh / yếu, dễ lệch | Hoặc không nói, chỉ đổi mức độ của ý |
| trợ lực / trở lực | người giúp, thuận lợi / cản trở | |
| hung, cát (đứng một mình) | khó, thuận | |
| hình khắc | va chạm, bất hòa | Tùy ngữ cảnh |
| tài lộc dồi dào | dễ có tiền, rủng rỉnh | |
| đương số, mệnh chủ | bạn | |
| phát huy | dùng được, có đất | |
| giữ nhịp | làm từng bước, không vội | |
| tức là, nghĩa là (giữa câu) | (cắt thành câu mới) | |
| Ngoài ra, Thêm vào đó (đầu mỗi câu) | xoay vòng theo `cau_noi.yaml` | |

## 4. Nhãn giao diện Tử Vi

Nhãn tab là thứ người đọc thấy đầu tiên, nên sửa trước (WP3). Nhãn chính là lời thường, tên cung Hán Việt in nhỏ phía dưới hoặc hiện khi rê chuột.

| Cung | Nhãn hiện tại | Đề xuất | Lý do |
|---|---|---|---|
| Mệnh | Tổng quan / Tính cách | giữ | |
| Tài Bạch | Tài lộc | giữ | Lời quen |
| Quan Lộc | Sự nghiệp | giữ | |
| Phu Thê | Tình cảm | **Tình duyên** | "Tình cảm" rộng quá, lẫn với anh em, bạn bè |
| Tật Ách | Sức khỏe | giữ | |
| Huynh Đệ | Anh em | **Anh chị em** | Không ngầm chỉ nam |
| Tử Tức | Con cái | giữ | |
| Thiên Di | Ra ngoài | **Đi xa** | "Ra ngoài" là dịch đen. Cung này nói về đi xa, ra ngoài xã hội, người ngoài nhìn mình ra sao. "Đi xa" là lời quen và gọn nhất. |
| Nô Bộc | Bạn bè | **Bạn bè, cộng sự** | Cung này cả người giúp việc, đồng nghiệp |
| Điền Trạch | Nhà cửa | **Nhà đất** | Gồm cả của cải cố định |
| Phúc Đức | Phúc đức | giữ | Lời quen |
| Phụ Mẫu | Cha mẹ | giữ | |

`LINH_VUC` trong `pa4_luan.js` cũng sửa theo: "Thiên Di": "những lúc đi xa và cách người ngoài nhìn bạn" (bỏ "ra ngoài").

Người dùng có thể đổi lại bảng này. Khi có ý người dùng thì ghi lại vào `05` và làm theo.

## 5. Bảng chấm

### 5.1 Trung thành (so với luật gốc)

| Mức | Nghĩa |
|---|---|
| **Đạt** | Giữ đủ điều kiện và ý, mức độ tương đương. Được bỏ phần không đưa cho người đọc theo mục 6. |
| **Sửa** | Mất hoặc thêm một điều kiện, mạnh lên hoặc yếu đi rõ rệt, đổi chủ thể. |
| **Loại** | Sai ý, hoặc ý thuộc nhóm không đưa vào bài nền (mục 6). |

Các lỗi trung thành hay gặp khi AI viết lại: bỏ vế "hoặc", bỏ địa chi, đổi "dễ" thành "chắc chắn" hay ngược lại, gộp hai sao thành một.

### 5.2 Tự nhiên (thang 1–5)

| Điểm | Mô tả | Ví dụ |
|---|---|---|
| 5 | Như một người hiểu chuyện nói với bạn. Không đoán được là máy viết. | "Bạn nói chuyện có duyên và nhanh ý, nhưng hay bị chê là nói nhiều hơn làm." |
| 4 | Thuận, rõ, còn hơi chuẩn mực. | "Bạn có tài ăn nói, nhanh nhạy, nhưng cần rèn tính theo việc đến cùng." |
| 3 | Hiểu được, nhưng thấy khuôn hoặc có một chữ lạ. | "Bạn lanh lợi bề ngoài nhưng khó hoàn thành công việc." |
| 2 | Dịch đen, thuật ngữ, ẩn dụ tự chế; phải đọc hai lần. | "Về con người bạn, Văn Khúc gặp sát tinh cho thấy sự khéo nói." |
| 1 | Lời sách để nguyên hoặc sai ngữ pháp. | "Chủ về kẻ khéo nói, không làm được việc gì." |

### 5.3 Ví dụ sửa

Từ giao diện PA4:

| Trước | Sau |
|---|---|
| Về con người bạn, Tử Vi tọa thủ cho thấy một nét riêng khó lẫn. | Bạn có dáng của người đứng đầu: tự trọng, quen tự quyết, không thích bị sai bảo. |
| Sao đóng ở miếu địa, chỗ sáng nhất, vì vậy mặt tốt dễ phát huy và ít bị kéo xuống. | (Bỏ câu. Thay bằng cách tăng mức độ ở câu trước: "rất tự trọng", "rõ dáng".) |
| nền đỡ khá dày, việc thuộc cung này thường có người giúp và dễ thành | Ở mảng này bạn hay gặp người giúp, việc thường xuôi. |
| trở lực nhiều hơn trợ lực, nên đi chậm và chắc | Mảng này hay gặp cản trở hơn là thuận lợi, nên làm từng bước, đừng vội. |
| Có hóa Kỵ trong cung nên những quyết định lớn ở mảng này nên hỏi thêm người tin cậy trước khi làm. | Đây là mảng dễ vướng nhất của bạn. Việc lớn ở đây nên bàn với người mình tin trước khi quyết. |
| Khi vận thuận, mạnh dạn nhận thêm việc, vì đỡ lưng ở tam phương khá vững. | Lúc mọi thứ thuận, cứ nhận thêm việc: bạn có đủ người và điều kiện đứng sau. |

Từ cơ sở dữ liệu (`claim_text` → lời người đọc):

| Luật | `claim_text` | Lời người đọc | Trung thành |
|---|---|---|---|
| 7980 | Chủ về rất giàu có. (Thiên Phủ ở Mệnh) | Bạn có khiếu giữ của và gây dựng tài sản; tiền vào tay bạn thường ở lại. | Đạt (mức 3 giữ bằng "thường ở lại"; không hứa "rất giàu") |
| 13214 | Văn Khúc tọa thủ tại Mệnh gặp hung sát tinh chủ về kẻ khéo nói, lanh lợi bề ngoài nhưng không làm được việc gì. | Bạn nói chuyện có duyên và nhanh ý, nhưng dễ bị xem là nói nhiều hơn làm. Điều nên rèn là theo việc đến cùng. | Đạt (bỏ "không làm được gì" vì là phán xét tuyệt đối; giữ ý chính) |
| 16273 | Chủ về tính khoa trương, phóng đại. | Bạn thích làm mọi thứ to hơn thực tế một chút, từ câu chuyện đến kế hoạch. | Đạt |
| 13699 | Cơ Lương thủ Mệnh tại Ngọ hội Tả Hữu Xương Khúc chủ làm văn quan thì thanh liêm hiển hách, võ quan thì tướng trung lương. | Bạn hợp với việc cần sự tử tế và đầu óc: quản lý, tư vấn, giáo dục. Ở vị trí có quyền, bạn được tiếng là người thẳng và sạch. | Đạt (đổi "văn quan, võ quan" sang nghề nay, ghi rõ trong căn cứ) |
| 16080 | Chủ hình khắc, thân không thanh sạch, chỉ ưa thích nghề ca múa. | (không đưa vào bài) | **Loại**: phán xét nhân phẩm. Giữ ở căn cứ. |
| 8458 | Chủ về yểu tử, không thể sống lâu. | (không đưa vào bài) | **Loại**: tuổi thọ. Giữ ở căn cứ. |
| 13679 | Nữ mệnh… chủ về hình khắc tang sự, dễ góa chồng hoặc cô quả. | Đường tình duyên của bạn dễ có những quãng cô đơn hoặc xa cách, nên càng cần vun đắp và nói chuyện thẳng với nhau. | Sửa (bỏ "góa", giữ hướng; cần người dùng duyệt theo D1) |

## 6. Giọng và nội dung nhạy cảm (quyết định D1)

Đề xuất của Claude, áp dụng cho tới khi người dùng trả lời D1:

**Không đưa vào bài nền**, chỉ giữ ở tab căn cứ (người muốn xem vẫn xem được lời sách):
- tuổi thọ, chết sớm, tai nạn chết người;
- tên bệnh cụ thể, chẩn đoán (sức khỏe chỉ nói vùng cần để ý, kèm câu miễn trừ như skill Bát tự);
- góa, ly hôn, khắc chồng khắc vợ như điều chắc chắn;
- tù tội, kiện tụng như định mệnh;
- phán xét nhân phẩm: dâm, gian, bất lương, "không thanh sạch";
- định kiến giới ("nữ mệnh không nên…", "đàn bà…");
- coi thường nghề ("chỉ làm nghề hạ tiện").

**Chuyển thành xu hướng kèm hướng xử**:
- khó khăn tiền bạc, công việc → "dễ gặp…, nên…";
- bất hòa gia đình → "dễ va chạm với…, cần…";
- tính xấu → nói cụ thể hành vi, không gán nhãn.

**Giữ nguyên ý, đổi lời**:
- nghề và địa vị cổ ("văn quan", "võ tướng") → nghề nay, ghi trong căn cứ là đã đổi.

Tỉ lệ: một chương có ý xấu thì cũng phải có ý tốt nếu lá số có. Không chương nào chỉ toàn ý xấu mà không có hướng xử.

## 7. `lint_chu.py`: bảng kiểm chạy được

Antigravity viết trong WP2, đặt ở `luan/chung/`. Chạy trên: tệp lời YAML, tệp chữ giao diện, bài nền xuất ra.

**Lỗi chặn** (không cho xuất gói):
- từ trong cột trái mục 3 nằm trong lời người đọc;
- tên sao, tên cung Hán Việt trong lời người đọc (trừ danh sách cho phép, ví dụ nhãn phụ);
- từ thuộc nhóm "không đưa vào bài nền" ở mục 6 (yểu, chết, góa, tù, dâm…);
- câu quá 40 chữ;
- hai chữ "nên" hoặc hai chữ "vì" trong một câu;
- lời có `soat.trung_thanh` khác `dat`.

**Cảnh báo** (ghi vào báo cáo):
- câu 30–40 chữ;
- hai câu liền nhau cùng cụm mở đầu;
- cụm 4 chữ lặp trên hai lần trong một chương;
- tỉ lệ chữ Hán Việt cao bất thường (so với trung vị của thư viện lời);
- dấu cách trước dấu câu, dấu gạch dài, ngoặc kép kiểu Anh lẫn kiểu Việt.

`lint_chu.py` không thay được người đọc. Nó chỉ bắt lỗi máy bắt được.

## 8. Soát dữ liệu luật (độ trung thành của `claim_text`)

Đây là việc khác với soát lời. `claim_text` là căn cứ nội bộ, **không viết lại cho hay**, nhưng phải **đúng với `exact_quote`**. Mẫu soát ngày 27/11 đã thấy:
- luật 15506 bỏ vế "hoặc Quan Lộc / hay Thiên Phủ";
- luật 11387 bỏ chi Hợi;
- lỗi OCR "Kình-thương" (Kình Dương);
- luật 12672 đọc nhầm hàng từ một bảng.

Cách soát (WP1):
1. **Kiểm máy**, chạy trên toàn bộ 19.099 luật:
   - sao có trong `exact_quote` mà không có trong `stars_json` hay điều kiện;
   - chi có trong `exact_quote` mà không có trong `branch` hay điều kiện;
   - `exact_quote` có "hoặc", "hay", "hoặc là" mà điều kiện chỉ có một vế;
   - tên sao viết sai (so khớp mờ với danh sách sao chuẩn);
   - luật từ đoạn dạng bảng (nhiều dòng ngắn, nhiều dấu hai chấm).
2. **Soát người** trên mẫu phân tầng: 200 luật, chia theo đợt trích (Swarm v1, Canary v2.0, API v2.1/v2.2, swarm v2.2) và theo sách.
3. **Ghi** vào bảng mới `rule_audit (rule_id, loai_loi, mo_ta, nguoi_soat, ngay)` và cột `status` của luật (`ok`, `can_sua`, `sai`). **Không xóa luật.**
4. **Ngưỡng**: shard nào tỉ lệ lỗi trên 5% thì ghi vào danh sách trích lại; dưới 5% thì sửa tay từng luật (bản sửa là một dòng mới trỏ về luật gốc).

## 9. Ai soát, soát thế nào

- **Antigravity** chấm theo bảng 5.1, 5.2 và chạy `lint_chu.py`. Antigravity cũng là AI, nên cũng dễ viết khô như mục 1. Vì vậy:
  - không tin điểm tự chấm cho lời mình vừa viết. Tách hai lượt: viết, rồi sau đó soát như người khác viết;
  - mỗi đợt, chọn 10 câu điểm thấp nhất và 10 câu ngẫu nhiên, chép nguyên vào báo cáo.
- **Người dùng** đọc 20 câu mỗi đợt (gửi kèm báo cáo). **Ý người dùng thắng.** Mỗi chỗ người dùng sửa được ghi vào `luan/chung/vi_du_nguoi_dung.yaml` (trước, sau, lý do), dùng làm mẫu cho các đợt sau và cho AI khi nháp lời.
- Khi người dùng sửa cùng một kiểu từ ba lần trở lên: thêm quy tắc vào `05` mục 2 hoặc mục 3, và thêm luật vào `lint_chu.py` nếu bắt được bằng máy.
