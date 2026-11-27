# 04. Kiến trúc bộ luận nền (không cần AI)

## 1. Mục tiêu và giới hạn

**Bộ luận nền** nhận lá số đã tính, trả về một bài luận có chương, đoạn, câu, mỗi câu gắn căn cứ. Yêu cầu:
- chạy tại chỗ (trình duyệt hoặc máy chủ) trong dưới 1 giây;
- không gọi AI lúc chạy;
- cùng lá số luôn ra cùng bài (tất định);
- câu văn tự nhiên theo `05`, nội dung bám sách.

AI **được dùng lúc dựng dữ liệu** (gom luật, nháp lời), vì kết quả là dữ liệu tĩnh có người soát. AI **không được dùng lúc chạy** của bài nền.

Bộ luận nền không cố bằng bài AI về độ sâu. Nó phải đạt: đúng, đủ ý chính, đọc thuận. Bài AI (nếu có) viết từ bài nền và căn cứ, không viết từ đầu.

## 2. Năm tầng

```
Lá số đã tính
  │  (1) Đặc trưng: lá số → tập dữ kiện chuẩn
  ▼
Dữ kiện: {cung Mệnh ở Tý, Tử Vi tọa thủ, miếu, Hóa Quyền, Kình Dương đồng cung, …}
  │  (2) Khớp: dữ kiện × ý luận đã biên dịch → các ý khớp
  ▼
Ý khớp: vài trăm ý, có điểm
  │  (3) Chọn: xử mâu thuẫn, bỏ trùng, giới hạn số ý mỗi phần
  ▼
Dàn ý: mỗi chương 3–6 ý, có thứ tự và quan hệ (bổ sung, đối lập, hệ quả)
  │  (4) Viết: lời đã soát + câu nối theo quan hệ
  ▼
Bài nền (kèm căn cứ từng câu)
  │  (5) Tùy chọn: AI viết lại cho mượt, không thêm ý
  ▼
Bài sâu
```

Tầng 1, 2, 3 là mã. Tầng 4 là mã cộng **thư viện lời**, phần tốn công nhất và quyết định chất lượng. Tầng 5 ngoài bài nền.

## 3. Đơn vị dữ liệu: ý luận

Hiện cơ sở dữ liệu có **luật** (một câu sách → một điều kiện + một lời). Luật quá vụn để luận thẳng:
- 9.758 luật v2 biên dịch được rải trên 8.358 tổ hợp điều kiện;
- nhiều sách nói cùng một ý bằng lời khác nhau;
- một lá số thật khớp hàng trăm luật.

Cần thêm một tầng: **ý luận**, là một nhận định có nghĩa riêng, được một hay nhiều luật ủng hộ.

```jsonc
{
  "id": "TV.MENH.TUVI-MIEU.TINH_CACH.01",
  "mon": "tu_vi",
  "cung": "Mệnh",
  "chu_de": "tinh_cach",          // bảng chủ đề ở mục 3.2
  "dieu_kien": { … },             // dạng biên dịch của tvdsl
  "cuc": "tot",                   // tot | xau | trung | hai_mat
  "muc": 2,                       // 1 nhẹ, 2 rõ, 3 rất rõ
  "loai": "BASE",                 // BASE | EXCEPTION | CAVEAT, theo luật gốc
  "tom_y": "tự trọng, có dáng người đứng đầu",   // nội bộ, không hiện
  "luat": [15502, 11870, 9033],   // rule_id ủng hộ
  "so_sach": 3,                   // số sách khác nhau trong `luat`
  "do_chac": "theo_sach"          // da_kiem | theo_sach | xu_huong
}
```

Lời cho người đọc **không nằm ở đây**, mà ở thư viện lời (mục 6), tra theo `id`.

### 3.1 Gom luật thành ý luận (Pha 4)

Gom theo khóa điều kiện không được (đo ngày 27/11: chỉ 248 tổ hợp có từ 3 luật). Phải gom theo nghĩa:

1. **Biên dịch điều kiện** mọi luật bằng `tvdsl` (đã có, 82% luật v2). Luật không biên dịch được: giữ cho tab căn cứ và tìm kiếm, không dùng để luận.
2. **Chia rổ thô** theo mỏ neo: `(cung, bộ chính tinh, nhóm trạng thái)` hoặc `(cung, sao phụ chính)` nếu không có chính tinh trong điều kiện.
3. **Trong mỗi rổ, gom lời theo nghĩa**: nhúng `claim_text` bằng một mô hình nhúng (chạy một lần), gom cụm, rồi cho AI đặt `tom_y`, `chu_de`, `cuc` cho từng cụm. Một luật chỉ vào một cụm.
4. **Hợp điều kiện**: ý luận lấy điều kiện chung nhất mà mọi luật trong cụm thỏa. Luật có thêm điều kiện riêng (cụ thể hơn) thành ý con loại EXCEPTION hoặc CAVEAT.
5. **Soát mẫu**: rút ngẫu nhiên 100 ý mỗi đợt. Đọc luật gốc, chấm "gom đúng / gom nhầm / nên tách". Gom nhầm trên 5% thì chỉnh ngưỡng và chạy lại.
6. **Ghi** vào bảng mới `y_luan` và `y_luan_luat` trong `tuvi_kb.sqlite`. Không sửa bảng `rules`; xem bất biến ở `02` mục 6.

Bảng `canonical_rules` (181, từ Pilot) là bản thử của bước này. Dùng làm mẫu đối chiếu, không coi là xong.

### 3.2 Chủ đề

Danh sách đóng, dùng chung cho hai môn:
`tinh_cach`, `ngoai_hinh`, `tai_nang`, `cong_viec`, `tien_bac`, `tinh_cam`, `gia_dinh`, `con_cai`, `ban_be`, `suc_khoe`, `nha_cua`, `di_xa`, `phuc_duc`, `thoi_van`.

Mỗi cung Tử Vi có chủ đề chính (ví dụ Quan Lộc → `cong_viec`). Ý luận ở một cung nhưng nói chủ đề khác (Mệnh có Vũ Khúc nói về tiền) thì vẫn ở cung đó, ghi `chu_de` thật.

## 4. Tử Vi: lõi 132 thế sao

Đây là phát hiện quan trọng để làm lời cho gọn.

Vị trí 14 chính tinh hoàn toàn do vị trí sao Tử Vi quyết định (12 khả năng). Vì vậy, **tại một cung bất kỳ, bộ chính tinh và địa chi chỉ có 132 tổ hợp khác nhau**. Đo ngày 27/11:
- 120 tổ hợp có chính tinh (38 bộ sao: 14 bộ một sao, 24 bộ hai sao, mỗi bộ đứng ở vài chi);
- 12 tổ hợp vô chính diệu (mỗi chi một).

Trạng thái miếu, vượng, đắc, hãm do sao và chi quyết định, nên **không làm tăng số tổ hợp**.

Hệ quả: lời luận chia hai lớp.

| Lớp | Là gì | Số lượng | Cách viết |
|---|---|---|---|
| **Đoạn lõi** | Đoạn 3–5 câu cho mỗi `(vai cung, thế sao)`. Vô chính diệu dùng bộ sao đối cung và ghi rõ. | tối đa 12 × 132 = 1.584; làm Mệnh trước (132) | Viết từ các ý luận khớp đúng thế sao đó, soát kỹ như văn in. |
| **Câu bổ sung** | Một câu cho mỗi ý luận về sao phụ, tứ hóa, Tuần Triệt, cách cục, thêm hoặc sửa nghĩa của đoạn lõi | vài nghìn | Viết theo ý luận; có câu nối theo quan hệ với đoạn lõi. |

Mỗi đoạn trong bài thì gồm đoạn lõi trước, rồi 1–4 câu bổ sung được chọn. Người đọc thấy một đoạn liền, không thấy hai lớp.

Thứ tự làm đoạn lõi: Mệnh → Quan Lộc → Tài Bạch → Phu Thê → Thiên Di → Phúc Đức → các cung còn lại. Mệnh với 132 đoạn là lát mỏng đầu tiên (WP5).

## 5. Bát tự: bài nền v1 từ phần máy tính chắc

Bộ luận Bát tự đầy đủ không cần AI (R13) thuộc dự án "Bát Tự", chưa làm, và đòi máy chốt nền (cách, dụng thần). Việc đó máy chưa làm tốt.

v1 dùng cách gọn hơn: **chỉ luận những gì máy tính chắc**, đọc từ `phieu.json` và `phieu_may.json` (đầu ra của `bazi_calc.py`, `phieu_may.py`). Không sửa skill, không sửa tri thức.

| Phần | Lõi | Số lượng lõi |
|---|---|---|
| Con người | **Nhật chủ × nguyệt lệnh**: can ngày sinh vào tháng nào | 10 × 12 = 120 đoạn |
| Độ mạnh | Vượng nhược 5 nấc, kèm hành nhiều nhất và thiếu nhất | 5 đoạn + câu theo hành |
| Nét nổi | Thập thần lộ can và vị trí (tháng, giờ), các thẻ tính cách `phieu_may` đã tính | khoảng 10 thập thần × 3 vị trí |
| Quan hệ | Hợp, xung, hình, hại trong nguyên cục, theo cung vị (năm, tháng, ngày, giờ) | câu theo loại × cặp trụ |
| Lục thân | Cung vị và sao lục thân như `phieu_may` đã tính | câu theo trạng thái |
| Vận hiện tại | Thập thần của can chi đại vận và lưu niên đối với nhật chủ, quan hệ với nguyên cục | câu theo thập thần × quan hệ |

Quy tắc riêng cho Bát tự nền:
- **Không chốt Dụng, Hỉ, Kỵ** trong bài nền. Khối Ngũ hành trên khay không vẽ vòng ngoài khi chỉ có bài nền.
- **Không nói tốt xấu theo vận.** Vận nói theo chủ đề ("năm có nhiều việc liên quan đến giấy tờ, cấp trên"), không phán hên xui.
- **Nghề và thời điểm ở mức xu hướng**, đúng như giới hạn đã đo ở `12_BANG_KIEM_NGOAI_MAU`.
- Lời viết mới, đặt trong `luan/bat_tu/loi/`. Được đọc tri thức Bát tự gốc để lấy ý, ghi mã thẻ làm căn cứ, nhưng không chép nguyên văn ra bài.
- Ghi vào "Cần dự án Bát Tự làm" những chỗ bài nền v1 cần skill cung cấp thêm.

Khi có bài R12.2 (AI) cho một hồ sơ, trang hiện bài R12.2. Bài nền vẫn có ở một nút "Xem bài nền".

## 6. Thư viện lời

Tách hẳn khỏi cơ sở dữ liệu luật. Mỗi mục:

```yaml
id: TV.MENH.TUVI-MIEU.TINH_CACH.01   # trùng id ý luận, hoặc id đoạn lõi
loai: cau_bo_sung                     # doan_loi | cau_bo_sung | cau_noi | cau_mo | cau_chot
loi:
  - "Bạn tự trọng và quen đứng ra lo liệu, nên dễ được người khác tin giao việc."
  - "Ở đâu bạn cũng dễ thành người cầm trịch, vì bạn tự trọng và không thích phụ thuộc."
chu_de: tinh_cach
cuc: tot
muc: 2
xung_ho: ban                          # ban | trung_tinh (đoạn viết về người thứ ba)
soat:
  trung_thanh: dat                    # dat | sua | loai
  tu_nhien: 4                         # 1–5 theo `05` mục 5
  nguoi_soat: antigravity
  ngay: 2026-12-01
```

- **Hai lời trở lên cho mỗi câu bổ sung hay dùng**, để bài không lặp khuôn khi có nhiều ý cùng kiểu. Bộ viết chọn tất định theo băm lá số.
- **Câu nối** viết theo quan hệ, không theo sao:
  - bổ sung: "Thêm vào đó", "Cũng vì vậy"…;
  - đối lập: "Có điều", "Mặt khác"…;
  - hệ quả: "Nhờ vậy", "Vì thế"…;
  - điều kiện: "Nếu…, thì…".
  Mỗi quan hệ 6–10 câu nối, dùng xoay vòng, không cụm nào lặp quá hai lần trong một chương.
- **Lời không được chứa** tên sao khi không cần, lời sách cổ, thuật ngữ chưa giải nghĩa. Tên sao để ở tab căn cứ.
- Tệp lời là YAML hoặc JSONL trong `luan/<mon>/loi/`, có trong git. Mỗi lần sửa là một cam kết, để xem lại được.

Nháp lời bằng AI được phép, với điều kiện:
- đưa cho AI ý luận và luật gốc;
- yêu cầu theo `05`;
- người soát (Antigravity theo bảng kiểm, người dùng đọc mẫu) chấm trước khi nhận.

Lời AI nháp chưa soát để `soat.trung_thanh: null` và **không được vào gói dữ liệu**.

## 7. Chọn và ghép

### 7.1 Điểm của một ý khớp

```
diem = do_cu_the × do_ung_ho × do_noi
do_cu_the = số nguyên tử điều kiện (nhiều điều kiện hơn thì cụ thể hơn)
do_ung_ho = 1 + log2(so_sach)
do_noi    = 1,5 nếu dính chính tinh của cung; 1,2 nếu tứ hóa, lục sát, lục cát; 1 nếu khác
```

Hệ số là điểm khởi đầu. Chỉnh bằng bộ ca chuẩn (mục 9), ghi giá trị cuối vào tệp cấu hình có phiên bản.

### 7.2 Xử mâu thuẫn

Trong cùng `(cung, chu_de)`:
1. **EXCEPTION thắng BASE** nếu điều kiện của nó chứa điều kiện của BASE. Bỏ BASE.
2. **CAVEAT không bỏ ai**, gắn sau ý nó sửa, nối bằng câu nối đối lập hoặc điều kiện.
3. Hai ý trái cực, không ý nào chứa ý kia: giữ cả hai, viết thành **hai mặt** ("vừa…, vừa…" hoặc "có lúc…, có lúc…"). Không để hai câu trái nhau đứng rời.
4. Cùng nghĩa (cùng `tom_y` hoặc gần): giữ ý điểm cao, gộp `luat` của ý kia vào căn cứ.

### 7.3 Giới hạn

- Mỗi cung: đoạn lõi + tối đa 4 câu bổ sung. Cung Mệnh tối đa 6.
- Mỗi chủ đề trong một cung: tối đa 2 câu.
- Toàn bài Tử Vi nền: khoảng 2.500–4.500 chữ.
- Thiếu ý (ít hơn 2 ý khớp): đoạn lõi một mình, không độn câu.

### 7.4 Dàn chương

Mỗi chương mở bằng **câu mở**: tóm 1–2 ý điểm cao nhất bằng lời thường. Rồi đến đoạn lõi, các câu bổ sung theo thứ tự tốt → hai mặt → lưu ý. Kết bằng câu chốt khi có ý loại "lời khuyên" (không bắt buộc).

Chương Tổng quan (Tử Vi) tóm 3–5 ý điểm cao nhất của cả lá số, mỗi ý một câu, kèm lối tới cung.

### 7.5 Thời vận

Đại hạn hiện tại và lưu niên dùng cùng bộ máy, với khung hạn của `tvdsl` (`op: khung`). Đây là phần **nên có** của v1. Nếu tới M2 chưa đạt cổng chất lượng thì hiện "sắp có", không hiện bài kém.

## 8. Gói dữ liệu cho web

Antigravity xuất, Claude Code đọc. Mỗi môn một thư mục `luan/goi/<mon>/<phien_ban>/`:

| Tệp | Nội dung | Tải khi |
|---|---|---|
| `mo_ta.json` | phiên bản, ngày, SHA-256 từng tệp, số ý, số lời | luôn |
| `y_luan.json` | ý luận đã biên dịch, không có lời | mở trang môn |
| `loi.json` | lời đã soát, tra theo id | mở trang môn |
| `can_cu/<cung>.json` | luật gốc: sách, trang, `exact_quote` | mở tab căn cứ |
| `kiem/vector.json` | đầu vào và đầu ra mẫu để kiểm khớp | chỉ khi chạy kiểm |

- Bộ khớp và bộ ghép **có bản Python tham chiếu** trong `luan/<mon>/ghep/`. Bên giữ `web/` viết bản TypeScript cho web (Claude Code cho tới hết Việc 2, sau đó Antigravity, xem `02` mục 11). Bản TypeScript phải ra **đúng y hệt** bản Python trên `kiem/vector.json` (tối thiểu 50 lá số giả).
- Đặc trưng lá số Tử Vi lấy từ `@nhatnguyet/ziwei` (thư viện web đang dùng). Bản tham chiếu Python dùng cùng thư viện qua `nghien_cuu/tu_vi/iz.mjs`, để hai bên chung một nguồn đặc trưng.
- Đổi định dạng gói thì tăng số phiên bản chính và báo bên web.

## 9. Bộ ca chuẩn và cổng chất lượng

### 9.1 Bộ ca

`luan/<mon>/kiem/ca/`:
- **Ca sách**: lá số in trong sách kèm lời luận của tác giả (bảng `cases`, 70 ca, và thêm từ Pha 3A). Dùng để đo độ phủ ý.
- **Lá số giả**: 50 lá số sinh ngẫu nhiên, trải đều vị trí Tử Vi, giới, năm sinh. Dùng để đo tất định, độ dài, lặp, mâu thuẫn.
- **Không ca người thật.**

### 9.2 Cổng chất lượng

Một bản gói dữ liệu chỉ được xuất khi đạt hết:

| Cổng | Đo | Ngưỡng |
|---|---|---|
| Truy nguyên | câu trong bài nền có `id` và luật | 100% |
| Đã soát | lời trong gói có `soat.trung_thanh = dat` | 100% |
| Trung thành | mẫu 50 câu, người soát đối chiếu luật gốc | ≥ 95% đạt |
| Tự nhiên | mẫu 50 câu, chấm theo `05` mục 5 | trung bình ≥ 4, không câu nào dưới 3 |
| Mâu thuẫn | cặp câu trái cực cùng chủ đề đứng rời | 0 |
| Lặp | cụm 4 chữ trở lên lặp trong một chương | ≤ 2 lần |
| Độ dài | chữ mỗi bài trên 50 lá số giả | trong khoảng ở 7.3 |
| Độ phủ ý | ý trong lời tác giả ở ca sách có trong bài nền | đo và ghi; mục tiêu ≥ 60% ở cung Mệnh |
| Tất định | chạy hai lần cùng lá số | giống từng byte |
| Lint chữ | `luan/chung/lint_chu.py` (mục 7 của `05`) | 0 lỗi chặn |

Mỗi lần xuất gói, ghi bảng này vào báo cáo kèm số trước và sau.

## 10. Thư mục `luan/`

```
luan/
  README.md                 cách chạy, cách xuất gói
  chung/
    chu_de.json             danh sách chủ đề (mục 3.2)
    cau_noi.yaml            câu nối theo quan hệ
    lint_chu.py             bảng kiểm tiếng Việt chạy được (`05` mục 7)
    tu_dien_thay.yaml       từ cần thay (`05` mục 3)
  tu_vi/
    dac_trung/              đặc trưng lá số, đọc từ ziwei
    y_luan/                 xuất từ Pha 4 (jsonl, có trong git)
    loi/                    doan_loi/*.yaml, cau_bo_sung/*.yaml
    ghep/                   khớp, chọn, viết (Python tham chiếu)
    kiem/                   ca, vector, chấm điểm
  bat_tu/
    dac_trung/              đọc phieu.json, phieu_may.json
    loi/
    ghep/
    kiem/
  goi/                      gói đã xuất (mục 8)
```

`tuvi_kb.sqlite` vẫn ở `Daily chat\tuvi-kb`. `luan/tu_vi/y_luan/` là bản xuất có trong git, để kho website tự đủ khi dựng.
