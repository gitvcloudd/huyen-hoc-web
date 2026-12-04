#!/usr/bin/env python3
"""Đóng gói 132 thế sao cung Mệnh thành 8 tệp nhỏ + prompt chuẩn để chạy trên Gemini Pro web."""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
TU_DIEN_PATH = REPO_ROOT / "luan" / "chung" / "tu_dien_thay.yaml"
GOI_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet"
OUT_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_cho_gemini_web"
THE_SAO_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "132_the_sao.json"


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def build_prompt_md(lc) -> str:
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    tu_chan = [str(m.get("tranh", "")).strip() for m in muc_thay if m.get("muc", "chan") == "chan" and m.get("tranh")]
    return f"""# Prompt viết 132 đoạn lõi cung Mệnh (Gemini Pro web)

Sao chép toàn bộ khối trong phần **PROMPT ĐỂ DÁN** bên dưới, dán vào Gemini Pro web và đính kèm **1 tệp `core_web_k.json`** mỗi lượt (chạy lần lượt `core_web_1.json` đến `core_web_8.json`).

---

## PROMPT ĐỂ DÁN

```text
Bạn là biên tập viên tiếng Việt của bộ luận Tử Vi hiện đại (Vấn Thiên Các, hệ Nam phái).
Đầu vào là tệp JSON đính kèm chứa danh sách các thế sao cung Mệnh (mỗi mục có `id`, `chi`, `vo_chinh_dieu`, `chinh_tinh`, `doi_cung_chi`, `doi_cung_chinh_tinh`, và `y_luan_khop` kèm trích dẫn sách gốc `quotes`).

Nhiệm vụ của bạn:
Với MỖI MỤC trong tệp đính kèm, hãy viết 1 ĐOẠN LÕI dài 3–5 câu tiếng Việt tự nhiên, tổng hợp nội dung từ `y_luan_khop` và `quotes` của đúng mục đó.

QUY TẮC BẮT BUỘC:
1. Bám sát `y_luan_khop` và `quotes`: KHÔNG bịa thêm ý ngoài tư liệu của mục đó; KHÔNG chép nguyên văn giọng sách cổ.
2. Không bỏ sót mục nào, giữ nguyên đúng `id` và đúng thứ tự như tệp đầu vào.
3. Xưng "bạn", giọng văn hiện đại, điềm đạm, nói ở mức khuynh hướng (quyết định D1), KHÔNG phán định mệnh hay hù dọa. Nếu tư liệu có ý trái chiều (vừa có điểm thuận vừa có điểm cần giữ), khéo léo dung hòa bằng ngữ điệu hai mặt chứ KHÔNG viết câu nước đôi "nếu mạnh thì... nếu yếu thì...".
4. Với mục có `vo_chinh_dieu: true`: phải nói rõ bằng lời thường rằng nét nổi bật của bạn đến từ ảnh hưởng bên ngoài / hoàn cảnh đối chiếu mượn về (ví dụ: "Nét tính cách nổi bật của bạn thường mượn từ môi trường bên ngoài và những người bạn tiếp xúc hằng ngày..."). KHÔNG dùng từ "Vô Chính Diệu", "Thiên Di" hay "cung đối".
5. TUYỆT ĐỐI KHÔNG nhắc tên sao, tên cung, địa chi hay thuật ngữ Tử Vi trong lời viết (như Tử Vi, Thiên Cơ, Cự Môn, Mệnh, Thân, Thiên Di, Quan Lộc, miếu địa, hãm địa, đắc địa, tọa thủ, xung chiếu, đồng cung, tam hợp, Tuần Triệt, sát tinh, Tý Ngọ...). Tên sao và trích dẫn sẽ hiện ở tab Căn cứ riêng.
6. Độ dài & nhịp câu (để vượt qua bộ kiểm `lint_chu.py`):
   - Mỗi đoạn gồm 3–5 câu hoàn chỉnh.
   - MỖI CÂU TỐI ĐA 32 CHỮ (tuyệt đối không quá 40 chữ).
   - Không dùng 2 chữ "nên" hoặc 2 chữ "vì" trong cùng một câu.
   - Đa dạng cách mở đầu giữa các câu trong đoạn và giữa các mục; tránh mở đầu rập khuôn "Bạn là người..." ở mọi mục.
   - Không dùng dấu gạch dài `—` hay `–` trong văn xuôi.
7. TUYỆT ĐỐI KHÔNG DÙNG các cụm từ bị chặn và từ nhạy cảm sau:
   - Cụm từ cấm: {', '.join(tu_chan)}
   - Từ nhạy cảm cấm (chuyển sang lời xu hướng sức khỏe/quan hệ/tài chính nhẹ nhàng): {', '.join(nhay_cam)}
8. ĐỊNH DẠNG ĐẦU RA:
   Chỉ trả về DUY NHẤT một khối JSON mảng hợp lệ (không thêm lời bình hay giải thích bên ngoài), cấu trúc từng phần tử như sau:
   {{
     "id": "giữ nguyên id đầu vào",
     "phai": "nam_phai",
     "chu_de": "tinh_cach",
     "cuc": "tot | xau | trung | hai_mat",
     "muc": 1 | 2 | 3,
     "loai": "doan_loi",
     "loi": [
       "Đoạn văn xuôi 3–5 câu viết liền trong 1 chuỗi duy nhất."
     ]
   }}
```
"""


def build_huong_dan_md() -> str:
    return """# Hướng dẫn nhanh chạy 8 gói đoạn lõi trên Gemini Pro web

Thư mục hiện tại: `luan/tu_vi/loi/_cho_gemini_web/`

1. Mở Gemini Pro web (tài khoản Google AI Pro), bắt đầu **cuộc trò chuyện mới cho mỗi lượt** (hoặc mỗi 2 lượt) để ngữ cảnh sạch, tránh trôi quy tắc.
2. Dán phần **PROMPT ĐỂ DÁN** từ tệp `PROMPT_VIET_DOAN_LOI.md` và đính kèm lần lượt từng tệp:
   - Lượt 1: `core_web_1.json` (17 mục) → lưu kết quả JSON thành `core_web_out_1.json`
   - Lượt 2: `core_web_2.json` (17 mục) → lưu thành `core_web_out_2.json`
   - Lượt 3: `core_web_3.json` (17 mục) → lưu thành `core_web_out_3.json`
   - Lượt 4: `core_web_4.json` (17 mục) → lưu thành `core_web_out_4.json`
   - Lượt 5: `core_web_5.json` (16 mục) → lưu thành `core_web_out_5.json`
   - Lượt 6: `core_web_6.json` (16 mục) → lưu thành `core_web_out_6.json`
   - Lượt 7: `core_web_7.json` (16 mục) → lưu thành `core_web_out_7.json`
   - Lượt 8: `core_web_8.json` (16 mục) → lưu thành `core_web_out_8.json`
3. Đặt cả 8 tệp `core_web_out_1.json` .. `core_web_out_8.json` vào **chính thư mục `luan/tu_vi/loi/_cho_gemini_web/`**, rồi kiểm nhanh bằng lệnh:
   ```powershell
   python luan/tu_vi/ghep/kiem_goi_web.py
   ```
   Nếu cần xem tiến độ khi mới làm xong một phần:
   ```powershell
   python luan/tu_vi/ghep/kiem_goi_web.py --status
   ```
"""


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    lc = load_lint()

    all_core: list[dict] = []
    for k in range(1, 5):
        p = GOI_DIR / f"core_batch_{k}.json"
        if not p.exists():
            raise FileNotFoundError(f"Thiếu {p}")
        all_core.extend(json.loads(p.read_text(encoding="utf-8")))

    the_sao = json.loads(THE_SAO_PATH.read_text(encoding="utf-8"))["the_sao"]
    if len(all_core) != 132 or [x["id"] for x in all_core] != [x["id"] for x in the_sao]:
        raise RuntimeError(f"Danh sách thế sao không khớp 132 mục ({len(all_core)}/{len(the_sao)})")

    # Chia 132 thành 8 tệp: 4 tệp 17 mục + 4 tệp 16 mục
    sizes = [17, 17, 17, 17, 16, 16, 16, 16]
    pos = 0
    for idx, sz in enumerate(sizes, start=1):
        chunk = all_core[pos : pos + sz]
        pos += sz
        out_p = OUT_DIR / f"core_web_{idx}.json"
        out_p.write_text(json.dumps(chunk, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Wrote {out_p.name}: {len(chunk)} mục ({out_p.stat().st_size:,} bytes)")

    (OUT_DIR / "PROMPT_VIET_DOAN_LOI.md").write_text(build_prompt_md(lc), encoding="utf-8")
    (OUT_DIR / "HUONG_DAN_NHANH.md").write_text(build_huong_dan_md(), encoding="utf-8")
    print(f"DONG_GOI_WEB_OK: {pos}/132 mục -> {OUT_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
