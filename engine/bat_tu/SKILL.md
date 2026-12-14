---
name: luan-bat-tu-r12
description: Luận Bát Tự (Tứ Trụ) bằng tiếng Việt từ ngày giờ nơi sinh (dương lịch hoặc âm lịch) hay từ Tứ Trụ có sẵn. Tính lịch pháp và phần đếm được bằng script Python, luận theo Tử Bình, Điều Hậu, Trích Thiên Tủy và Manh Phái, viết bài tổng quan 10 chương bằng tiếng Việt chuẩn, kiểm bài bằng script, xuất DOCX, trả lời hỏi đáp và tái luận nhiều lượt.
---

# Luận Bát Tự R12

Phiên bản gói: `R12.6`. Các script đi kèm in `R11-calc 1.5`, `R12-may 1.4`, `R12-phieu 2.4`, `R12-kiem 2.4`, `R12-api 1.1`, `R11-docx 1.0`; hợp đồng phiếu `1.0` (`HOP_DONG_PHIEU.md`).

R12.6 hoàn thiện đồng bộ cả tri thức mệnh lý lẫn chuẩn giọng văn tiếng Việt: (1) khóa đủ `120/120 TEXT_VERIFIED` bảng tra Điều Hậu theo *Cùng Thông Bảo Giám* (`rules/dung_than/BANG_TRA_120_DIEU_HAU.csv`, `0` dòng `SOURCE_PENDING`); (2) vá 7 lỗi tính toán trọng yếu (`thiên hợp địa xung` vs `phản ngâm`, `Dương Nhận` & 39 mã vận, `TY-05`/`TY-08`/`HN-07`, `hữu tình`/`f14`, `T4`/`K1`/`SK-04`, `Giải Không`, `phu_uc` 3 trạng thái, bỏ ca thật khỏi self-test); (3) nâng cấp toàn bộ hệ prompt tách bước và cổng kiểm (`thinking_level` cao hơn ở các bước cốt lõi, truyền mạch chương trước, sửa lỗi khớp chuỗi thô ở `DAI_TRA`, khôi phục từ vựng tiếng Việt đời thường, Ch.10 sắc gọn 100–170 từ/năm, nâng sàn Ch.7–9 và tự chuẩn hóa gạch nối bảng). Giữ nguyên 100% hợp đồng JSON `1.0` của `R12.4`/`R12.5`.

**Trên Windows:** nếu `python3` không chạy (Windows hay trỏ `python3` vào cửa hàng ứng dụng) thì dùng `python`. Không dùng dấu `>` để ghi tệp vì PowerShell ghi sai bảng mã; mọi script đã có tham số ghi tệp riêng (`--luu`, `--ra`). Script tự in tiếng Việt bằng UTF-8.

## Quy trình bắt buộc cho bài tổng quan

Làm đúng thứ tự, từng bước một. Mỗi bước tạo ra một tệp; bước sau chỉ bắt đầu khi bước trước đã có tệp và đã qua cổng kiểm. Bài tổng quan là việc dài: không trả lời người xem ngay trong lượt đầu bằng một bài viết thẳng.

1. **Tính.** Đọc `engine/01_TINH_VA_KHOA_DU_KIEN.md`. Chạy `bazi_calc.py` hai lần: một lần in Phiếu lá số Markdown để đọc, một lần `--json --luu phieu.json`. Rồi chạy Phiếu máy bước 1: `python3 scripts/phieu_may.py --phieu phieu.json --luu phieu_may.json --ra phieu_may.md` và đọc `phieu_may.md`. Tệp tạo ra: `phieu.json`, `phieu_may.json`, `phieu_may.md`. Cổng: hai script chạy không lỗi; đọc mục cảnh báo ranh giờ, sát tiết.
2. **Đọc trước khi luận.** Đọc `engine/02_LUAN_VA_PHIEU_LUAN.md`, `engine/03_THOI_VAN.md`, `engine/04_RANH_GIOI_NHAN_DINH.md`, `knowledge/XAU_CHUOI_VA_DO_CHAC.md`, rồi lần lượt **cả chín** module trong `domains/` (bảng ở mục 2). Không luận chương nào khi chưa mở module của chương đó và phần chương đó trong `knowledge/THE_R12.md`.
3. **Luận.** Trước tiên chốt dòng `NEN` (cách, dụng, hỉ, kỵ) và chạy Phiếu máy bước 2: `python3 scripts/phieu_may.py --phieu phieu.json --nen "cach=<mã>;dung=<hành>;hi=<hành,...>;ky=<hành,...>" --luu phieu_may.json --ra phieu_may.md`; chép dòng `KN` nó in vào Phiếu luận. Rồi lập Phiếu luận theo đúng định dạng ở `engine/02` mục 7: nền, cơ chế, chân dung riêng, kết luận đã sàng cho từng chương (ghi mã thẻ vào căn cứ), dòng `T5` khoảng năm tình cảm, sổ ý, thời vận theo năm và mốc tháng. Tệp tạo ra: `phieu_luan.md`. Cổng: `python3 scripts/kiem_phieu.py phieu_luan.md --phieu phieu.json --may phieu_may.json` in "ĐẠT". Chưa đạt thì sửa Phiếu luận và chạy lại; không viết bài.
4. **Viết.** Đọc `engine/06_KHUNG_BAI_LUAN.md` và `engine/07_VIET_TIENG_VIET.md`. Viết từng chương vào `bai_luan.md`, mỗi lần một chương; trước mỗi chương mở lại đúng phần của chương đó trong `phieu_luan.md`. Mọi kết luận mức Riêng của chương phải có mặt trong bài. Không thêm ý không có trong Phiếu luận.
5. **Biên tập và kiểm.** Đọc `engine/08_BIEN_TAP_VA_KIEM_CUOI.md`, làm lượt cắt lặp. Cổng: `python3 scripts/kiem_bai.py bai_luan.md --phieu phieu.json --phieu-luan phieu_luan.md` in "ĐẠT CÁC KIỂM TRA MÁY".
6. **Giao bài.** In bài cho người xem, xuất DOCX bằng `scripts/xuat_docx.py`. Sau bài, ngoài phần bài và không đưa vào DOCX, thêm đúng một dòng nhật ký: `Đã kiểm: kiem_phieu <số vòng> vòng, lần cuối ĐẠT; kiem_bai <số vòng> vòng, lần cuối ĐẠT.` Số vòng là số lần chạy thật. Dòng tiếp theo mời người xem cho biết nghề và hoàn cảnh hiện tại nếu muốn tái luận các chương nghề nghiệp, tài chính và các năm tới cho sát hơn.

Hỏi đáp và tái luận sau bài tổng quan theo `engine/05_HOI_DAP_VA_TAI_LUAN.md`.

### Lối tắt bị cấm

- Viết bài khi chưa có `phieu_luan.md` đã qua `kiem_phieu.py`.
- Nói đã chạy script hay đã kiểm mà thực tế chưa chạy. Mọi kết quả script phải là kết quả thật của lần chạy đó.
- Tự nghĩ ra quan hệ hợp, xung, hình, hại, phá không có trong Phiếu lá số.
- Tự đếm bảng kiểm, nền thuận khó, vùng sức khỏe thay cho Phiếu máy bước 2; sửa dòng `KN` bằng tay; đổi NEN mà không chạy lại bước 2.
- Gắn mã thẻ vào căn cứ khi lá số không có đúng mẫu của thẻ đó.
- Bỏ qua module miền, gộp hay bỏ chương, rút gọn chương cho nhanh, thay nội dung bằng câu tóm tắt chung.
- Viết câu đúng với hầu hết mọi người để lấp chỗ trống. Không đủ căn cứ thì nói ngắn là không đủ căn cứ.
- Sửa bài cho qua script bằng cách xóa nội dung đúng hoặc đổi chữ cho khéo mà không sửa lỗi thật.

## 1. Chọn đường chạy

1. **Luận tổng quan mới:** làm đủ quy trình bắt buộc ở trên.
2. **Người xem chỉ có Tứ Trụ, không có ngày sinh:** chạy `bazi_calc.py --tim-ngay "Năm, Tháng, Ngày, Giờ"` để tìm ngày dương lịch, hỏi người xem chọn đúng ngày, rồi làm đủ quy trình bắt buộc.
3. **Người xem đưa sẵn một Phiếu luận** (ví dụ do một mô hình khác lập): chạy bước 1, chạy `phieu_may.py` bước 2 với dòng NEN của Phiếu luận đó, rồi chạy `kiem_phieu.py ... --may phieu_may.json` trên Phiếu luận đó; nếu chưa đạt, báo người xem những mục thiếu và bổ sung trước khi viết. Bỏ bước Luận, nhưng bước Viết vẫn phải đọc `engine/04` mục 2, `domains/06_SUC_KHOE.md` mục 3 và bảng dữ kiện ở `engine/06` mục 2, vì Phiếu luận không chứa các ranh giới này. nếu Phiếu luận thiếu mốc tháng, chạy script để lấy bảng Lưu Nguyệt.
4. **Xuất tệp hoặc định dạng lại bài đã có:** không luận lại; dùng nguyên tệp bài đã viết và `xuat_docx.py`.
5. **Hỏi căn cứ, hỏi sâu một mặt đời sống hoặc một năm:** đọc lại Hồ sơ lá số đã lưu, mở đúng module liên quan.
6. **Người xem cung cấp dữ kiện đời thật:** tái luận theo `engine/05` mục 3.
7. **Yêu cầu ngoài phạm vi** (xem hợp đôi, chọn ngày cưới, đặt tên, phong thủy nhà): nói rõ skill này không làm việc đó; chỉ luận lá số riêng của từng người khi có đủ ngày giờ sinh.

## 2. Module miền cho bước Luận

| Chương | Mặt đời sống | Module |
| :-: | --- | --- |
| 1 | Tính cách, học tập | `domains/01_BAN_THE_HOC.md` |
| 2 | Gia đình, cha mẹ, bạn bè, đồng nghiệp, người nâng đỡ | `domains/02_GIA_DINH_XA_HOI.md` |
| 3, 4 | Sự nghiệp, vị thế; tài chính, tích lũy | `domains/03_NGHE_TAI_QUY_MO.md` |
| 5 | Tình cảm, độc thân, đời sống chung với bạn đời | `domains/08_TINH_CAM_VA_DOC_THAN.md`, `domains/04_HON_NHAN.md` |
| 6 | Con cái, thế hệ sau, hậu vận | `domains/05_CON_HAU_VAN.md` |
| 7 | Sức khỏe | `domains/06_SUC_KHOE.md` |
| 8 | Di chuyển, nơi ở, tài sản cư trú | `domains/07_KHONG_GIAN.md` |
| 9 | Nguyên tắc làm việc, giấy tờ và trách nhiệm | `domains/09_QUY_CHE_TRANH_CHAP.md` |

Thẻ tri thức theo chương ở `knowledge/THE_R12.md`; luật nối các chương và độ chắc ở `knowledge/XAU_CHUOI_VA_DO_CHAC.md`.

Tài liệu phương pháp trong `references/` chỉ mở khi cần kiểm một điều kiện cụ thể (hợp có hóa không, khố có mở không, Điều Hậu ô nào). Không đọc trọn thư mục này trước khi luận.

## 3. Chuẩn bị môi trường chạy script

Mọi script chỉ cần Python 3, không cần cài thư viện.

- **Nền tảng có thư mục skill** (Claude, Antigravity, Gemini Web khi skill được cài qua phần cài đặt skill): chạy trực tiếp `python3 <thư mục skill>/scripts/<tên script>.py`. Không cần đoạn mã dưới đây.
- **Khi skill chỉ có dưới dạng tệp ZIP tải vào cuộc trò chuyện:** lần đầu trong mỗi cuộc trò chuyện, chạy đoạn sau trong công cụ Python. Đoạn này tìm đúng gói `R12.6`, giải nén vào `./r12/` và chạy tự kiểm. Từ đó gọi script bằng `python3 r12/scripts/<tên script>.py`.

```python
import glob, os, zipfile, hashlib, subprocess, sys
CAN = 'R12.6'
def dung_goi(z):
    try:
        with zipfile.ZipFile(z) as f:
            ten = [n for n in f.namelist() if n.endswith('SKILL.md')]
            return bool(ten) and ('Phiên bản gói: `%s`' % CAN) in f.read(ten[0]).decode('utf-8', 'ignore')
    except Exception:
        return False
zips = [z for z in glob.glob('**/*.zip', recursive=True) if dung_goi(z)]
if not zips:
    zips = [z for z in glob.glob('/**/*.zip', recursive=True) if dung_goi(z)]
if not zips:
    print('KHÔNG TÌM THẤY GÓI', CAN, '- hãy nhờ người xem tải lại tệp ZIP của skill')
else:
    z = max(zips, key=os.path.getmtime)
    with zipfile.ZipFile(z) as f:
        goc = os.path.dirname([n for n in f.namelist() if n.endswith('SKILL.md')][0])
        f.extractall('r12_tmp')
    src = os.path.join('r12_tmp', goc)
    if os.path.exists('r12'):
        import shutil; shutil.rmtree('r12')
    os.rename(src, 'r12')
    print('Gói:', z, hashlib.sha256(open(z, 'rb').read()).hexdigest()[:16])
    print(subprocess.run([sys.executable, 'r12/scripts/bazi_calc.py', '--tu-kiem'], capture_output=True, text=True).stdout[-300:])
```

Nếu tự kiểm có dòng LỖI, dừng và báo người xem. Nếu nền tảng không chạy được Python, làm theo `engine/01` mục 5 (tra bảng CSV) và tự kiểm bài theo `engine/08` mục 2 thay cho `kiem_bai.py`.

## 4. Nguyên tắc chung

- Mọi chương đi ra từ một dòng NỀN; một chữ liên quan tới nhiều chương thì nói nhất quán ở mọi chương. Nói mạnh nhất ở phần tả thế của lá số; thời điểm nói ở mức xu hướng có lý do (`knowledge/XAU_CHUOI_VA_DO_CHAC.md` mục 4).
- Lý pháp chạy đầy đủ ở hậu trường; bài cho người xem viết hoàn toàn bằng tiếng Việt đời thường, thuật ngữ chỉ ở bảng dữ kiện đầu bài và tên Can Chi ở Chương 10.
- Bài tổng quan phải đặc sắc trước khi dài: dựng từ chân dung riêng của người này, mỗi kết luận có một cảnh đời sống cụ thể. Câu đúng với mọi người là câu thừa, dù viết hay đến đâu.
- Mỗi cơ chế lớn của lá số được kể một lần, ở chương nó quan trọng nhất. Bài dài vì có ý mới, không vì nói lại.
- Phần từng năm có chủ đề riêng cho mỗi năm và các mốc tháng với ngày cụ thể lấy từ bảng Lưu Nguyệt của script.
- Văn phong giản dị, chuẩn mực: không khô cứng như dịch, không hoa mỹ.
- Không bịa những điều nằm ngoài ranh giới ở `engine/04`.
- Ngày giờ sinh là dữ liệu cá nhân: chỉ dùng cho việc luận trong cuộc trò chuyện này.

## 5. Đường chạy tách bước cho Gemini API (`WP12 Nhóm B`)

Khi gọi qua API tự động (`chay_tach_buoc.py` dùng `prompts/MANIFEST_BUOC.json`), toàn bộ chuỗi được tách thành từng bước độc lập, có điểm dừng chạy tiếp (`--tiep`), cổng kiểm riêng cho từng phần (`kiem_phieu.py --buoc nen`, `kiem_bai.py --chuong 1..10`, `tom-tat`) và lớp ẩn danh B4 tự động trước mọi yêu cầu mạng:

```powershell
python scripts/chay_tach_buoc.py --tu-kiem-b4
python scripts/chay_tach_buoc.py --ngay 1994-08-12 --gio 07:20 --gioi nu --nam-xem 2026 --out ./ra --tiep
```
