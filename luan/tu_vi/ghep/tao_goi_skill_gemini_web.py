#!/usr/bin/env python3
r"""Đóng gói bộ Agent Skill chuẩn (SKILL.md + references + .zip) và 8 gói đầu vào tại D:\AI AGENTS\Daily chat\Gemini web."""
from __future__ import annotations

import importlib.util
import json
import shutil
import sys
import zipfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
TU_DIEN_PATH = REPO_ROOT / "luan" / "chung" / "tu_dien_thay.yaml"
SRC_WEB_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_cho_gemini_web"
THE_SAO_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "132_the_sao.json"

TARGET_ROOT = Path(r"D:\AI AGENTS\Daily chat\Gemini web")
SKILL_NAME = "van-thien-cac-bien-tap"


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def build_skill_md() -> str:
    return """---
name: van-thien-cac-bien-tap
description: Biên tập lời luận Tử Vi (hệ Nam phái) sang tiếng Việt tự nhiên theo chuẩn Vấn Thiên Các từ tệp JSON ý luận kèm trích dẫn sách gốc, trả về đúng khuôn JSON để đưa vào bộ kiểm lint_chu.py.
---

# Biên tập lời luận Tử Vi — Vấn Thiên Các

Khi người dùng đính kèm một tệp JSON đầu vào (ví dụ `core_web_1.json`..`core_web_8.json`), hãy đọc đủ các tài liệu tham chiếu đi kèm trước khi viết:
- `references/chuan_tieng_viet.md`: quy trình 4 bước, 11 quy tắc câu chữ và quy định xử lý nội dung nhạy cảm (D1).
- `references/tu_dien_cam.md`: bảng 74 cụm từ cần tránh/cần thay, 38 cụm nhạy cảm bị chặn và quy tắc ẩn tên sao/tên cung.
- `references/vi_du_mau.md`: ví dụ Trước/Sau và 2 mẫu JSON chuẩn (có chính tinh và trường hợp mượn nét bên ngoài).

## Quy trình thực hiện
1. Đọc lần lượt **toàn bộ** các mục trong tệp JSON đính kèm. Không bỏ sót mục nào, giữ đúng `id` và đúng thứ tự đầu vào.
2. Với mỗi mục, đọc `y_luan_khop` và `quotes` để nắm đúng ý gốc sách và sắc thái (`tot`, `xau`, `trung`, `hai_mat`).
3. Tổng hợp thành **1 đoạn văn xuôi dài 3–5 câu** tiếng Việt tự nhiên trong mảng `loi` (chỉ gồm đúng 1 chuỗi liền mạch).

## Quy tắc bắt buộc
- **Trung thành với sách gốc (cấm thêm mắm dặm muối):** chỉ diễn giải ý có trong `y_luan_khop` và `quotes` của đúng mục đó, tuyệt đối không tự bịa thêm nguyên nhân cho câu sách quá ngắn/mơ hồ, và không tự thêm câu kết "lời khuyên đạo lý chung chung" ở cuối đoạn nếu sách gốc không nêu.
- **Giọng văn (quyết định D1):** xưng `"bạn"`, giọng hiện đại, điềm đạm, nói ở mức khuynh hướng, không phán định mệnh. Nếu vừa có mặt thuận vừa có mặt cần giữ, dung hòa tự nhiên; tuyệt đối không viết câu nước đôi `"nếu mạnh thì... nếu yếu thì..."`.
- **Trường hợp `vo_chinh_dieu: true`:** nói rõ bằng lời thường rằng nét nổi bật của bạn mượn từ môi trường bên ngoài và những người tiếp xúc hằng ngày. Tuyệt đối **không** dùng các từ `"Vô Chính Diệu"`, `"Thiên Di"`, `"cung đối"`.
- **Ẩn hoàn toàn thuật ngữ:** tuyệt đối không nhắc tên sao, tên cung, địa chi hay thuật ngữ Tử Vi (như Tử Vi, Thiên Cơ, Mệnh, Thân, miếu địa, hãm địa, tọa thủ, xung chiếu, Tuần Triệt, sát tinh...).
- **Ngắt câu chuẩn `lint_chu.py`:**
  - Mỗi đoạn có **3–5 câu**.
  - Mỗi câu dài **10–28 chữ** (tuyệt đối không quá 35 chữ).
  - Không lặp 2 chữ `"nên"` hoặc 2 chữ `"vì"` trong cùng một câu.
  - Hai câu liền nhau không dùng cùng cụm mở đầu; tránh lặp khuôn `"Bạn là người..."`.
  - Không dùng dấu gạch dài `—` hoặc `–` trong văn xuôi.
- **Không dùng từ cấm và từ nhạy cảm** liệt kê trong `references/tu_dien_cam.md`.

## Khuôn JSON đầu ra bắt buộc
Chỉ trả về **DUY NHẤT một khối JSON mảng hợp lệ** (không thêm lời mở đầu, giải thích hay chú thích bên ngoài):

```json
[
  {
    "id": "giữ nguyên id đầu vào",
    "phai": "nam_phai",
    "chu_de": "tinh_cach",
    "cuc": "tot",
    "muc": 2,
    "loai": "doan_loi",
    "loi": [
      "Đoạn văn xuôi 3–5 câu viết liền trong 1 chuỗi duy nhất."
    ]
  }
]
```

Lưu ý giá trị hợp lệ của `cuc` chỉ gồm `"tot"`, `"xau"`, `"trung"`, `"hai_mat"`; giá trị `muc` là số nguyên `1`, `2` hoặc `3`.
"""


def build_chuan_tieng_viet_md() -> str:
    return """# Chuẩn tiếng Việt Vấn Thiên Các (tóm lược `05_CHUAN_TIENG_VIET_VA_AUDIT.md`)

## 1. Bảy kiểu lỗi cần tránh
1. **Dịch nghĩa đen thuật ngữ:** "đóng ở miếu địa, chỗ sáng nhất", "Ra ngoài" -> bỏ hẳn, diễn đạt thẳng ý đời thường.
2. **Một khuôn câu lặp lại:** "Về con người bạn, ... cho thấy ..." -> thay bằng chủ ngữ trực tiếp là `"bạn"`.
3. **Ẩn dụ tự chế:** "nền đỡ khá dày", "đỡ lưng ở tam phương", "giữ nhịp" -> dùng lời thuần Việt dễ hiểu ngay.
4. **Lọt thuật ngữ vào lời người đọc:** tên sao, tên cung, Tứ Hóa, sát tinh -> chỉ để ở tab Căn cứ.
5. **Chuỗi lý do lồng nhau:** hai chữ `"nên"` hoặc hai chữ `"vì"` trong một câu -> tách câu.
6. **Chép nguyên lời sách cổ:** "chủ về yểu tử", "hình khắc", "thân không thanh sạch" -> bỏ khỏi bài nền hoặc chuyển sang lời xu hướng nhẹ nhàng.
7. **Đối xứng giả:** "tốt xấu cân nhau", "trở lực nhiều hơn trợ lực" -> nói rõ thuận ở đâu và cần giữ gì.

## 2. Quy trình 4 bước cho từng câu
1. Hỏi người đọc cần **hiểu điều gì** về đời mình từ tư liệu? Viết như nói với bạn thân.
2. Xóa sạch tên sao, tên cung, thuật ngữ khỏi câu. Thêm một chi tiết đời thường nếu cần.
3. Đọc nhẩm theo nhịp thở: câu nào dài quá 28–32 chữ thì cắt đôi.
4. So lại với `tom_y` và `quotes`: không làm ý mạnh quá mức (ví dụ đừng biến "dễ khá" thành "chắc chắn đại phú") và không làm sai điều kiện gốc.

## 3. Quy tắc câu chữ bắt buộc
- Xưng **"bạn"**, chủ ngữ là người ("Bạn dễ...", "Khi làm việc chung, bạn...").
- Mỗi câu một ý (10–28 chữ; vượt 40 chữ sẽ bị `lint_chu.py` chặn).
- Dùng động từ và tình huống cụ thể: "giữ tiền chặt", "hay đổi chỗ làm", "dễ nóng khi bị góp ý".
- Mức độ dùng từ thường: `thường`, `hay`, `dễ`, `ít khi`, `đôi lúc`, `rất`. Không viết phần trăm.
- Tốt và xấu viết cùng một giọng điềm đạm; khi nêu điểm khó luôn kèm một hướng xử thực tế nếu hợp lẽ thường.
- Dùng Hán-Việt vừa phải: giữ từ quen ("tính cách", "sự nghiệp"), đổi từ sách ("trở lực" -> "cản trở", "phát huy" -> "dùng được", "hình khắc" -> "va chạm, bất hòa").
- Dấu câu sạch sẽ: không khoảng trắng trước dấu chấm/phẩy, không dùng gạch dài `—`/`–`, không lẫn ngoặc kép cong và thẳng.

## 4. Xử lý nội dung nhạy cảm (quyết định D1)
**Tuyệt đối không đưa vào bài nền** (giữ lại ở tab Căn cứ cho người muốn tự tra):
- Tuổi thọ, chết sớm, tai nạn chết người.
- Tên bệnh cụ thể hoặc chẩn đoán y khoa (chỉ nhắc vùng sức khỏe cần giữ gìn).
- Kết luận chắc chắn góa bụa, ly hôn, khắc chồng/vợ/cha mẹ/con.
- Tù tội, kiện cáo như định mệnh.
- Phán xét nhân phẩm ("dâm", "bất lương", "không thanh sạch", "hạ tiện") hoặc định kiến giới ("nữ mệnh không nên...").

**Cách chuyển đúng:**
- Khó khăn tài chính/công việc -> "dễ gặp trắc trở lúc đầu, nên đi từng bước chắc chắn..."
- Bất hòa tình cảm/gia đình -> "dễ va chạm vì khác nhịp sống, cần nói chuyện thẳng thắn và kiên nhẫn hơn..."
- Nghề cổ ("văn quan", "võ tướng") -> việc tương đương ngày nay ("quản lý, chuyên môn, lực lượng điều hành").

## 5. Thang chấm tự nhiên (mục tiêu >= 4)
- **5:** Như người hiểu chuyện trò chuyện tự nhiên, không nhận ra máy viết.
- **4:** Thuận, rõ, tự nhiên, không vướng thuật ngữ.
- **3:** Hiểu được nhưng hơi khuôn hoặc còn chữ hơi sách.
- **2:** Dịch đen, lọt thuật ngữ, phải đọc lại mới hiểu.
- **1:** Nguyên văn sách cổ hoặc lủng củng.
"""


def build_tu_dien_cam_md(lc) -> str:
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    chan_list = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    cb_list = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    lines = [
        "# Từ điển cấm và từ cần thay (`tu_dien_thay.yaml` + `lint_chu.py`)",
        "",
        "Mọi từ ở danh sách **Chặn** và **Tên sao / Tên cung / Nhạy cảm** đều làm bộ kiểm `lint_chu.py` báo lỗi chặn nếu xuất hiện trong `loi`.",
        "",
        f"## 1. Bảng thay từ mức Chặn ({len(chan_list)} cụm)",
        "| Cụm cần tránh | Cách diễn đạt gợi ý |",
        "|---|---|",
    ]
    for m in chan_list:
        tranh = str(m.get("tranh", "")).strip()
        dung = str(m.get("dung", "")).strip()
        lines.append(f"| `{tranh}` | {dung} |")

    lines.extend([
        "",
        f"## 2. Bảng từ mức Cảnh báo ({len(cb_list)} cụm)",
        "| Cụm cân nhắc | Cách diễn đạt gợi ý |",
        "|---|---|",
    ])
    for m in cb_list:
        lines.append(f"| `{m.get('tranh', '')}` | {m.get('dung', '')} |")

    lines.extend([
        "",
        f"## 3. Danh sách cụm nhạy cảm cấm tuyệt đối ({len(nhay_cam)} cụm)",
        ", ".join(f"`{x}`" for x in nhay_cam),
        "",
        "## 4. Tên cung & Tên sao Hán-Việt cấm nhắc trong bài nền",
        f"- **12 cung:** {', '.join(lc.TEN_CUNG_HV)} (tránh luôn cụm `cung <Tên>` và các chữ `Thân`, `Mệnh` viết hoa; thay bằng `con người bạn`, `bản thân`, `môi trường bên ngoài`, `công việc`, `tiền bạc`, `chuyện tình cảm`...).",
        f"- **Tên sao ({len(lc.TEN_SAO_HV)} sao):** không nhắc bất kỳ tên chính tinh hay phụ tinh nào ({', '.join(lc.TEN_SAO_HV[:24])}, ...).",
        "- **Địa chi & Can Chi:** không ghi `Tý`, `Sửu`, `Dần`, `Mão`... hay `năm Giáp`, `tuổi Ngọ` trong đoạn lõi (nếu ý gốc nói theo nhóm địa chi thì lược về đặc điểm tính cách/hành vi chung).",
    ])
    return "\n".join(lines) + "\n"


def validate_samples(lc) -> tuple[str, str]:
    s_chinh = (
        "Bạn thường tự trọng cao và quen đứng ra lo liệu việc chung khi cần người cầm trịch. "
        "Suy nghĩ của bạn khá chín chắn, có tầm nhìn xa nên dễ được người xung quanh nể trọng. "
        "Tuy vậy, sự cứng cỏi đôi lúc khiến bạn khó tiếp thu góp ý từ người khác. "
        "Tập lắng nghe nhiều hơn sẽ giúp vị thế của bạn vững và bền lâu."
    )
    s_vcd = (
        "Nét tính cách nổi bật của bạn thường mượn từ môi trường bên ngoài và những người bạn tiếp xúc hằng ngày. "
        "Vì nhạy với hoàn cảnh, bạn thích ứng khá nhanh khi chuyển sang tập thể hoặc công việc mới. "
        "Đổi lại, tâm trạng và hướng đi của bạn đôi lúc dễ dao động theo lời khuyên xung quanh. "
        "Giữ một vài nguyên tắc riêng rõ ràng sẽ giúp bạn vững vàng hơn trước mọi thay đổi."
    )
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    for label, txt in [("mau_chinh_tinh", s_chinh), ("mau_vcd", s_vcd)]:
        sents = lc.split_sentences(txt)
        if not (3 <= len(sents) <= 5):
            raise RuntimeError(f"Mẫu {label} có {len(sents)} câu (yêu cầu 3–5)")
        res = lc.lint_text(
            txt,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=label,
        )
        if res["chan"]:
            raise RuntimeError(f"Mẫu {label} bị lint_chu chặn: {res['chan']}")
    return s_chinh, s_vcd


def build_vi_du_mau_md(s_chinh: str, s_vcd: str) -> str:
    sample_json = json.dumps(
        [
            {
                "id": "TV.MENH.LOI.TU_VI.TY",
                "phai": "nam_phai",
                "chu_de": "tinh_cach",
                "cuc": "hai_mat",
                "muc": 2,
                "loai": "doan_loi",
                "loi": [s_chinh],
            },
            {
                "id": "TV.MENH.LOI.VO_CHINH_DIEU.TY",
                "phai": "nam_phai",
                "chu_de": "tinh_cach",
                "cuc": "hai_mat",
                "muc": 2,
                "loai": "doan_loi",
                "loi": [s_vcd],
            },
        ],
        ensure_ascii=False,
        indent=2,
    )
    return f"""# Ví dụ mẫu đạt chuẩn (`05` mục 5.3 + mẫu JSON đầu ra)

## 1. Chuyển giọng từ câu sách/thuật ngữ sang lời người đọc

| Trước (không đạt) | Sau (đạt chuẩn) |
|---|---|
| Về con người bạn, Tử Vi tọa thủ cho thấy một nét riêng khó lẫn. | Bạn có dáng của người đứng đầu: tự trọng, quen tự quyết, không thích bị sai bảo. |
| Sao đóng ở miếu địa, chỗ sáng nhất, vì vậy mặt tốt dễ phát huy. | *(Bỏ câu thuật ngữ; tăng mức độ ngay trong câu chính: "rất tự trọng", "rõ dáng").* |
| Trở lực nhiều hơn trợ lực, nên đi chậm và chắc. | Mảng này hay gặp cản trở hơn là thuận lợi, bạn nên làm từng bước, đừng vội. |
| Văn Khúc tọa thủ gặp sát tinh chủ về kẻ khéo nói, lanh lợi nhưng không làm được việc gì. | Bạn nói chuyện có duyên và nhanh ý, nhưng dễ bị xem là nói nhiều hơn làm. Điều nên rèn là theo việc đến cùng. |
| Cơ Lương thủ Mệnh tại Ngọ làm văn quan thanh liêm hiển hách, võ quan tướng trung lương. | Bạn hợp với việc cần sự tử tế và đầu óc: quản lý, tư vấn, giáo dục. Ở vị trí có quyền, bạn được tiếng là người thẳng và sạch. |
| Nữ mệnh hình khắc, dễ góa chồng hoặc cô quả. | Đường tình duyên của bạn dễ có những quãng cô đơn hoặc xa cách, nên càng cần vun đắp và nói chuyện thẳng với nhau. |

## 2. Hai mẫu JSON đầu ra chuẩn (đã qua kiểm `lint_chu.py`)

- Mẫu thứ nhất minh họa thế có chính tinh.
- Mẫu thứ hai minh họa mục `vo_chinh_dieu: true` (nói rõ mượn nét từ môi trường bên ngoài mà không nhắc chữ "Vô Chính Diệu" hay "Thiên Di").

```json
{sample_json}
```
"""


def build_doc_truoc_md() -> str:
    return """# Hướng dẫn chạy 132 đoạn lõi trên Gemini Pro web

Thư mục này đã đóng gói sẵn bộ **Agent Skill** (`van-thien-cac-bien-tap`) và **8 tệp dữ liệu** (tổng 132 thế sao cung Mệnh).

## Bước 1. Cài Skill vào Gemini web (chỉ làm 1 lần, dùng cho cả 12 cung sau này)
1. Mở [Gemini web](https://gemini.google.com) bằng tài khoản **Google AI Pro** của bạn.
2. Vào mục **Skills** → chọn **Thêm / Nhập gói Skill** và tải tệp [`van-thien-cac-bien-tap.zip`](./van-thien-cac-bien-tap.zip) lên (hoặc chọn cả thư mục `van-thien-cac-bien-tap/`).

## Bước 2. Chạy lần lượt 8 tệp đầu vào
Mở một cuộc trò chuyện mới (nên tạo chat mới mỗi 1–2 tệp để ngữ cảnh sạch), chọn mô hình **Pro**, gõ **`/van-thien-cac-bien-tap`**, đính kèm từng tệp trong `goi_dau_vao/` và nhắn ngắn:

> `Viết đoạn lõi cho toàn bộ mục trong tệp đính kèm.`

Danh sách 8 tệp (tổng **132 mục**):
- `goi_dau_vao\\core_web_1.json` (17 mục) → lưu thành `ket_qua\\core_web_out_1.json`
- `goi_dau_vao\\core_web_2.json` (17 mục) → lưu thành `ket_qua\\core_web_out_2.json`
- `goi_dau_vao\\core_web_3.json` (17 mục) → lưu thành `ket_qua\\core_web_out_3.json`
- `goi_dau_vao\\core_web_4.json` (17 mục) → lưu thành `ket_qua\\core_web_out_4.json`
- `goi_dau_vao\\core_web_5.json` (16 mục) → lưu thành `ket_qua\\core_web_out_5.json`
- `goi_dau_vao\\core_web_6.json` (16 mục) → lưu thành `ket_qua\\core_web_out_6.json`
- `goi_dau_vao\\core_web_7.json` (16 mục) → lưu thành `ket_qua\\core_web_out_7.json`
- `goi_dau_vao\\core_web_8.json` (16 mục) → lưu thành `ket_qua\\core_web_out_8.json`

## Bước 3. Lưu nhanh từ Clipboard và kiểm tra tự động
Mỗi lần bấm nút **Copy** trên khối JSON mà Gemini trả về, chạy 1 dòng trong PowerShell (đổi số `1` thành `2..8`):

```powershell
Get-Clipboard -Raw | Set-Content -Encoding UTF8 "D:\\AI AGENTS\\Daily chat\\Gemini web\\ket_qua\\core_web_out_1.json"
```

Kiểm tiến độ hoặc kiểm lỗi JSON và `lint_chu.py` bất cứ lúc nào:

```powershell
python "D:\\AI AGENTS\\Antigravity\\Huyen hoc cao cap\\luan\\tu_vi\\ghep\\kiem_goi_web.py" --status
```

Khi đủ 8 tệp đạt chuẩn, chỉ cần nhắn lại cho Antigravity để ghép `doan_loi/menh.yaml`, chạy soát lượt 2 qua API miễn phí, ghép 50 bài, chấm `cham.py`, xuất 5 mẫu HTML và viết báo cáo WP5.
"""


def main() -> int:
    lc = load_lint()
    s_chinh, s_vcd = validate_samples(lc)

    # Kiểm tra đủ 8 tệp nguồn trong SRC_WEB_DIR
    core_files = [SRC_WEB_DIR / f"core_web_{i}.json" for i in range(1, 9)]
    for p in core_files:
        if not p.exists():
            raise FileNotFoundError(f"Thiếu tệp nguồn {p}. Hãy chạy dong_goi_gemini_web.py trước.")

    TARGET_ROOT.mkdir(parents=True, exist_ok=True)
    skill_dir = TARGET_ROOT / SKILL_NAME
    refs_dir = skill_dir / "references"
    in_dir = TARGET_ROOT / "goi_dau_vao"
    out_dir = TARGET_ROOT / "ket_qua"

    if skill_dir.exists():
        shutil.rmtree(skill_dir)
    refs_dir.mkdir(parents=True, exist_ok=True)
    in_dir.mkdir(parents=True, exist_ok=True)
    out_dir.mkdir(parents=True, exist_ok=True)

    (skill_dir / "SKILL.md").write_text(build_skill_md(), encoding="utf-8")
    (refs_dir / "chuan_tieng_viet.md").write_text(build_chuan_tieng_viet_md(), encoding="utf-8")
    (refs_dir / "tu_dien_cam.md").write_text(build_tu_dien_cam_md(lc), encoding="utf-8")
    (refs_dir / "vi_du_mau.md").write_text(build_vi_du_mau_md(s_chinh, s_vcd), encoding="utf-8")

    # Đóng gói zip với đường dẫn POSIX chuẩn
    zip_path = TARGET_ROOT / f"{SKILL_NAME}.zip"
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for file_path in sorted(skill_dir.rglob("*")):
            if file_path.is_file():
                rel = file_path.relative_to(TARGET_ROOT).as_posix()
                zf.write(file_path, arcname=rel)

    # Chép 8 tệp đầu vào
    total_items = 0
    for src in core_files:
        dst = in_dir / src.name
        shutil.copy2(src, dst)
        arr = json.loads(dst.read_text(encoding="utf-8"))
        total_items += len(arr)

    (TARGET_ROOT / "DOC_TRUOC.md").write_text(build_doc_truoc_md(), encoding="utf-8")

    print(f"TAO_SKILL_OK: {SKILL_NAME}.zip ({zip_path.stat().st_size:,} bytes), {total_items}/132 mục -> {TARGET_ROOT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
