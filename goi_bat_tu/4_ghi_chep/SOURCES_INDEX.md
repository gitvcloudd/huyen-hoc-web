# CHỈ MỤC NGUỒN TÀI LIỆU (`05_SOURCES`)

Tài liệu này lập chỉ mục toàn bộ `16` tài liệu gốc trong kho nguồn dự án (`Bat-tu/Input/BAT_TU_V2_FULL_HANDOFF_2026-11-15/03_SOURCE_CORPUS/`) kèm mã SHA-256 kiểm chứng trực tiếp trên đĩa, ánh xạ sang các tệp `evidence/`, `references/` và `rules/` trong `01_SKILL_CURRENT/Bat_tu_skill_R10_4_Clean/`, đồng thời đánh dấu rõ mọi mục `SOURCE_PENDING` hoặc nghi vấn lệch trang chưa kiểm chứng.

Không sao chép lại các tệp PDF/DOCX sách gốc vào thư mục này (chủ dự án đã gửi kho tài liệu gốc cho Claude ngày `16/11/2026`; không chép bản OCR *Trần Khang Ninh* vì Claude tự OCR khi cần).

---

## 1. Bảng 16 tài liệu gốc (SHA-256 kiểm chứng trực tiếp ngày `2026-11-22`)

| STT | Tên tệp trong `03_SOURCE_CORPUS/` | Kích thước (bytes) | SHA-256 | Vai trò chính trong skill |
| --- | --- | ---: | --- | --- |
| 1 | `Bát tự trân bảo giảng nghĩa.docx` | 197,260 | `376f8545b61d268039652536c9eb4025400cddb54f858bc0b339b2fc511aeb6e` | Nguồn luận giải và mệnh lệ đối chiếu |
| 2 | `Chào toàn thể mọi người.pdf` | 3,671,194 | `41ed783dd4339905e1c4232a222f1b318ac7245ae74b7ef8ebbb68488e583a44` | Tài liệu chia sẻ/giảng giải bổ sung |
| 3 | `DKN - Bat Tu Luan Menh Bi Kiep.pdf` | 2,266,088 | `605024901f1d1b0595bf3d20b763dbd102a6bbb701bea023b989ff5a440da9c2` | Sách tham khảo thực chiến |
| 4 | `Dự Đoán Theo Tứ Trụ - Thiệu Vĩ Hoa.pdf` | 21,582,451 | `9a1d6fa81d2c67d8dbf6c82baf9199f1c308935fc6b3adf9b07368d71a45052c` | Lịch pháp, lập trụ, Thập Thần, Lục Thân, ứng dụng |
| 5 | `dự-báo-theo-tử-bình-trần-khang-ninh-pdf-dantocking.com.PDF` | 19,173,313 | `ab25e221611064812f11a526795e177a6c3026f66eabc4dc3637153f247becc7` | Bản scan PDF (Claude tự OCR khi cần đối chiếu) |
| 6 | `khi the luu thong.docx` | 23,586 | `4289964b0614502c961820a7f61c76da95bf6ea3112d4028178cf6701828df9b` | Chuyên khảo khí thế lưu thông / nguyên lưu |
| 7 | `Lục thân cao cấp diện thụ.docx` | 113,978 | `14eafcff09f73e019f68279530b5ada0948c023204fbe918ee0594c06d49e90f` | Chuyên khảo Lục Thân |
| 8 | `Manh phái sơ , Trung, Cao cấp mệnh lý học.docx` | 282,268 | `2a4e1ce13aa9898f83ca7da04b7fc4297d0bce727af045c3896dd3968e8109ed` | Trục Manh Phái: Khách/Chủ, làm công, Mộ/Khố, Không Vong (`references/11`, `evidence/SOURCE_B..D`) |
| 9 | `Mệnh Lý huyền cơ tham bí.pdf` | 1,113,835 | `8830944819964e0cc196e2fac892795fcfc4bf18f95a0450fd32aab95b53d3a3` | Tham khảo bổ sung |
| 10 | `Mệnh lý tinh hoa.pdf` | 1,309,836 | `bfabd844a74d49f3197f777db239108a3d45273c89f29da05fd9fe8f020eb15a` | Tham khảo bổ sung |
| 11 | `MỆNH LÝ TRÂN BẢO GIẢNG NGHĨA.pdf` | 1,727,542 | `7e80057c7f47f378ccb9d9ea25ad80901220deb2547487854ca314f92185dc95` | Bản PDF đối chiếu với bản DOCX #1 |
| 12 | `Thiên Lý Mệnh Cảo.pdf` | 1,799,554 | `3b4441326f7b37f44f807fafcff47efb7a77efe49b8ed44bfcf8bdbe8cee1505` | Trục lập trụ, khởi vận, thân vượng nhược, Thập Thần, mệnh lệ TL04/TL05/TL08 *(có mục cần rà lại trang 21)* |
| 13 | `toi hoc doan khoa tu binh.pdf` | 6,505,305 | `dd56eb7835b246a0836bf1aadce93d6b45d8727f746e4d1a325d10c2de64758f` | Tài liệu thực hành Tử Bình |
| 14 | `Trích Thiên tuỷ bình chú (Full)- Nhậm Thiết Tiều.pdf` | 3,142,771 | `b4238356eada5a8b0a130f6d3f62cab7ce78b6bd6fe52158ea936a2e25bb61d3` | Trục khí thế, thanh/trọc, nguyên lưu, chân/giả thần, phấn/ức, phản biện Trường Sinh can âm (`evidence/SOURCE_DIFFERENTIATION`, `SOURCE_REAUDIT`) |
| 15 | `tu vung.docx` | 14,994 | `5cd70743c174b724888fa440cd4cd8278f09cad75b055569f9a0739ec1defc8a` | Từ vựng thuật ngữ |
| 16 | `Tử Bình Chân Thuyên bình chú - Từ Nhạc Ngô.pdf` | 4,324,445 | `62804468833d27a8ff5404638e99b76d4c3ebcf82ace648bcfe22af9316bffe1` | Trục Nguyệt Lệnh, Cách cục thành/bại/cứu ứng, tương tác Can Chi, Xung Khố chương 17 |

---

## 2. Ánh xạ quy tắc / tệp `references/` sang số trang đang ghi trong skill & cờ kiểm chứng

Trong kiến trúc `R10.4 Clean`, các tệp `engine/` và `domains/` tham chiếu sang `references/01..19`, `rules/*.csv` và `evidence/SOURCE_*.md` (không ghi lặp số trang sách ở từng dòng `engine/`). Bảng dưới đây liệt kê toàn bộ số trang đang trích dẫn trong `references/` và đánh dấu rõ tình trạng kiểm chứng:

| Tệp trong `01_SKILL_CURRENT/Bat_tu_skill_R10_4_Clean/` | Trích dẫn trang sách đang có trong tệp | Trạng thái kiểm chứng |
| --- | --- | --- |
| `references/01_LICH_PHAP_LAP_TRU_THUC_HANH.md` | *Thiên Lý Mệnh Cảo* PDF `tr.2-10`; *Dự Đoán Theo Tứ Trụ* | Đã trích trang |
| `references/02_NGU_HANH_CAN_KHI_THUC_HANH.md` | *Thiên Lý Mệnh Cảo* PDF `tr.17`, `tr.21`, `tr.23`; *Trích Thiên Tủy* `tr.30-32` | **CHƯA KHỚP / CẦN KIỂM LẠI `tr.21` (`KI-01`)** |
| `references/03_TUONG_TAC_CAN_CHI_DIEU_KIEN.md` | *Thiên Lý Mệnh Cảo* PDF `tr.6-10`; *Trích Thiên Tủy* `tr.30-32` | Đã trích trang |
| `references/04_THAP_THAN_LUC_THAN_THUC_HANH.md` | *Thiên Lý Mệnh Cảo* PDF `tr.20-24`; *Tử Bình Chân Thuyên* `tr.69-78`, `tr.80-83` | Đã trích trang |
| `references/05_DUNG_THAN_HY_KY_PHAN_HE.md` | *Thiên Lý Mệnh Cảo* PDF `tr.17`, `tr.21`, `tr.23`, `tr.44-48`; *Tử Bình Chân Thuyên* `tr.65-83`, `tr.70-73` | **CHƯA KHỚP / CẦN KIỂM LẠI ví dụ `Tài Mộc -> Sát Hỏa -> Ấn Thổ` tại `tr.21` (`KI-01`)** |
| `references/06_DIEU_HAU_120_THANG_CAN_CO_DIEU_KIEN.md` | Tham chiếu `tr.100-110` (một phần) + **`2` cảnh báo `SOURCE_PENDING` tại dòng 35, 64** | **`SOURCE_PENDING` (`KI-02`)**: thiếu sách *Cùng Thông Bảo Giám* gốc |
| `references/07_CACH_CUC_THANH_BAI_CUU_UNG.md` | *Thiên Lý Mệnh Cảo* PDF `tr.17`, `tr.21` (`TL08`), `tr.23`, `tr.46`; *Tử Bình Chân Thuyên* `tr.65-93`, `tr.69-73` | **CHƯA KHỚP / CẦN KIỂM LẠI `TL08 tr.21` (`KI-01`)** |
| `references/08_THAN_SAT_LUC_THAN_HON_NHAN.md` | Không ghi số trang PDF; có **`1` điểm gắn `SOURCE_PENDING_REVIEW` / `RULE_VARIANT` tại dòng 44** | **`SOURCE_PENDING_REVIEW`** (với các bảng chưa xác minh từ đoạn Hán cổ) |
| `references/09_DAI_VAN_LUU_NIEN_UNG_KY.md` | Không ghi số trang PDF trực tiếp (liên kết sang `evidence/`) | Chưa gắn số trang trực tiếp trong `references/09` |
| `references/10_KHO_MENH_LE_DOI_CHIEU_THUAT_PHAP.md` | *Thiên Lý Mệnh Cảo* `tr.15-23` | Cần rà chéo cùng `KI-01` |
| `references/11_MANH_PHAI_TO_CONG_KHACH_CHU.md` | Tham chiếu *Manh phái sơ, Trung, Cao cấp mệnh lý học.docx* (không đánh số trang PDF) | Đã đối chiếu trong `evidence/SOURCE_B..D` |
| `references/12..19` (`12_TONG_LUAN` đến `19_SUC_KHOE_THEO_BAT_TU.md`) | Tổng hợp khung phương pháp, thẻ chứng cứ và ánh xạ miền (không ghi số trang PDF trực tiếp) | Dựa trên bộ 9 tệp `evidence/SOURCE_*.md` |
| `rules/dung_than/BANG_TRA_120_DIEU_HAU.csv` | **`116` dòng mang nhãn `SOURCE_PENDING` (`tư liệu gốc chưa nạp kèm`)** | **`SOURCE_PENDING` (`KI-02`)** |
| `rules/nen/TRUONG_SINH_10_CAN.csv` | Bảng 10 Can theo hệ dương thuận / âm nghịch | **BẤT ĐỒNG CỔ THƯ (`KI-03`)**: chính `evidence/SOURCE_REAUDIT.md` dòng 126, 139 trích đoạn phản biện can âm đi nghịch |
| `rules/nen/KHONG_VONG_60.csv`, `THAN_SAT_VERIFIED.csv`, `TANG_CAN_12_CHI.csv`, `THAP_THAN_100.csv`, `NGU_HO_DON_60.csv`, `NGU_THU_DON_60.csv`, `LUU_NIEN_1900_2050.csv` | Quy tắc lịch pháp / nạp âm / bảng chuẩn xác minh | Đã kiểm chứng kỹ thuật (deterministic CSV) |

---

## 3. Chín tệp kho thẻ chứng cứ (`01_SKILL_CURRENT/Bat_tu_skill_R10_4_Clean/evidence/`)

Đây là nơi chứa các đoạn trích gốc chi tiết kèm vị trí chương/trang cho tầng kiểm toán nguồn (giữ nguyên byte-for-byte từ A5):
1. `SOURCE_A3.md` (`12.047` B): Thẻ nguồn A3 (*Trích Thiên Tủy*...).
2. `SOURCE_B_PHASE2.md` (`27.578` B): Thẻ nguồn Phase 2 (*Trích Thiên Tủy*, *Manh phái*...).
3. `SOURCE_C_PHASE3.md` (`25.710` B): Thẻ nguồn Phase 3 (*Trích Thiên Tủy*, *Manh phái*...).
4. `SOURCE_C_PHASE4.md` (`18.079` B): Thẻ nguồn Phase 4.
5. `SOURCE_D_PHASE5.md` (`14.764` B): Thẻ nguồn Phase 5.
6. `SOURCE_D_PHASE6.md` (`16.085` B): Thẻ nguồn Phase 6 (*Trích Thiên Tủy*, *Manh phái*...).
7. `SOURCE_DIFFERENTIATION.md` (`78.189` B): Nguồn phân biệt chức năng, tính cách và trợ lực (*Trích Thiên Tủy*...).
8. `SOURCE_E_CROSS_AUDIT.md` (`35.170` B): Thẻ nguồn kiểm toán chéo (*Trích Thiên Tủy*, *Thiên Lý Mệnh Cảo*...).
9. `SOURCE_REAUDIT.md` (`81.074` B): Nguồn rà soát bổ sung (bao gồm các đoạn phản biện Trường Sinh can âm tại dòng 126 và 139).
