#!/usr/bin/env python3
"""WP6: Đóng gói 4 cung cuối (Tử Tức, Phụ Mẫu, Huynh Đệ, Nô Bộc) cho Gemini Pro web + cập nhật SKILL.md."""
from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cung_meta  # noqa: E402

TARGET_SLUGS = ["tu_tuc", "phu_mau", "huynh_de", "no_boc"]
GOI_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet_wp6"

GEMINI_WEB_ROOT = Path(r"D:\AI AGENTS\Daily chat\Gemini web")
SKILL_DIR = GEMINI_WEB_ROOT / "van-thien-cac-bien-tap"
SKILL_MD = SKILL_DIR / "SKILL.md"
SKILL_ZIP = GEMINI_WEB_ROOT / "van-thien-cac-bien-tap.zip"

WP6_DIR = GEMINI_WEB_ROOT / "wp6_4_cung"
IN_DIR = WP6_DIR / "goi_dau_vao"
OUT_DIR = WP6_DIR / "ket_qua"
DOC_OUT = WP6_DIR / "DOC_TRUOC_WP6.md"

SKILL_MD_CONTENT = """---
name: van-thien-cac-bien-tap
description: Biên tập lời luận Tử Vi (hệ Nam phái) sang tiếng Việt tự nhiên theo chuẩn Vấn Thiên Các cho cả 12 cung (đoạn lõi và câu bổ sung) từ tệp JSON ý luận kèm trích dẫn sách gốc.
---

# Biên tập lời luận Tử Vi — Vấn Thiên Các (Đủ 12 cung)

Khi người dùng đính kèm một tệp JSON đầu vào, hãy đọc kỹ các tài liệu tham chiếu đi kèm trước khi viết:
- `references/chuan_tieng_viet.md`: quy trình 4 bước, 11 quy tắc câu chữ và quy định xử lý nội dung nhạy cảm (D1).
- `references/tu_dien_cam.md`: bảng 74 cụm từ cần tránh/cần thay, 38 cụm nhạy cảm bị chặn và quy tắc ẩn tên sao/tên cung.
- `references/vi_du_mau.md`: ví dụ Trước/Sau và mẫu JSON chuẩn.

## Hai loại mục đầu vào (`loai`)
Đọc đúng trường `loai`, `cung_ten`, `vai_tro`, `xung_ho`, `chu_de_chinh` (nếu có) và `mo_ta_vcd` (nếu `vo_chinh_dieu: true`):

1. **`loai: "doan_loi"` (Đoạn lõi từng thế sao):**
   - Với mỗi mục, đọc `y_luan_khop` và `quotes` để nắm đúng ý gốc sách và sắc thái (`tot`, `xau`, `trung`, `hai_mat`).
   - Tổng hợp thành **ĐÚNG 1 đoạn văn xuôi liền mạch dài 3–4 câu (~65–105 chữ)** đặt trong mảng `loi` (chỉ 1 phần tử chuỗi duy nhất).
   - Đặt `chu_de` theo `chu_de_chinh` của mục đầu vào.
   - Nếu `vo_chinh_dieu: true`: câu đầu phải diễn đạt tự nhiên ý từ `mo_ta_vcd` (nét của mảng này chịu ảnh hưởng từ hoàn cảnh hoặc mảng đối ứng) mà KHÔNG dùng các từ `"Vô Chính Diệu"`, `"Thiên Di"`, `"cung đối"`, rồi mới nói ý của bộ sao mượn trong `y_luan_khop`.

2. **`loai: "cau_bo_sung"` (Câu bổ sung theo điều kiện riêng):**
   - Với mỗi mục, đọc `dieu_kien`, `tom_y` và `quotes`.
   - Viết **ĐÚNG 2 phương án diễn đạt KHÁC CẤU TRÚC NHAU** trong mảng `loi` (2 phần tử chuỗi). Mỗi phương án dài **1–2 câu ngắn gọn (<= 28 chữ/câu)**.
   - Giữ nguyên `id`, `chu_de`, `cuc`, `muc` của đầu vào.

## Quy tắc bắt buộc cho cả 12 cung
- **Trung thành tuyệt đối với sách gốc (cấm thêm mắm dặm muối):** chỉ diễn giải ý có trong `y_luan_khop`/`tom_y` và `quotes` của đúng mục đó; không tự bịa thêm nguyên nhân hay câu kết "lời khuyên đạo lý chung chung" nếu sách gốc không nói.
- **Giọng văn (D1):** luôn lấy `"bạn"` làm trục người đọc (ví dụ: `"chuyện con cái của bạn..."`, `"quan hệ với cha mẹ..."`, `"tình cảm anh chị em..."`, `"bạn bè, cộng sự của bạn..."`), giọng điềm đạm, nói xu hướng, không phán định mệnh, không dùng `"nữ mệnh"`, `"nam mệnh"`, `"mệnh chủ"`, `"đương số"`, `"phối ngẫu"`, `"quý tử"`, `"phụ mẫu"`, `"huynh đệ"`, `"nô bộc"`. Tuyệt đối không viết câu nước đôi `"nếu mạnh thì... nếu yếu thì..."`.
- **Ẩn hoàn toàn tên sao, tên 12 cung và địa chi:**
  - Tuyệt đối không nhắc tên bất kỳ sao nào (Tử Vi, Thiên Cơ, Đào Hoa, Hồng Loan, Cô Thần, Quả Tú, Tả Phù, Hữu Bật...).
  - Tuyệt đối không nhắc tên 12 cung **kể cả viết thường** (`mệnh`, `quan lộc`, `tài bạch`, `phu thê`, `thiên di`, `điền trạch`, `tật ách`, `tử tức`, `phụ mẫu`, `huynh đệ`, `nô bộc`, `cung Thân`, `Phúc Đức`). Thay hoàn toàn bằng chữ đời thường (`con cái`, `cha mẹ`, `anh chị em`, `bạn bè`, `công việc`, `tiền bạc`, `vợ chồng`, `nhà cửa`, `sức khỏe`, `đời sống tinh thần` viết thường).
  - Tuyệt đối không nhắc địa chi (`Tý`, `Sửu`, `Dần`...). Nếu ý có điều kiện giới tính hoặc thời điểm muộn, dùng lời thường (`"nếu bạn là nữ"`, `"ở giai đoạn đầu chậm hơn rồi ổn định dần"`).
- **Ngắt câu chuẩn `lint_chu.py`:**
  - Mỗi câu dài **10–28 chữ** (tuyệt đối không quá 35 chữ).
  - Không lặp 2 chữ `"nên"` hoặc 2 chữ `"vì"` trong cùng một câu.
  - Hai câu liền nhau không dùng cùng cụm mở đầu; không dùng dấu gạch dài `—` hoặc `–`.
- **Không dùng từ cấm và từ nhạy cảm** trong `references/tu_dien_cam.md`.

## Khuôn JSON đầu ra bắt buộc
Chỉ trả về **DUY NHẤT một khối JSON mảng hợp lệ** (không viết lời mở đầu hay giải thích bên ngoài):

```json
[
  {
    "id": "giữ nguyên id đầu vào",
    "phai": "nam_phai",
    "chu_de": "giữ đúng chu_de / chu_de_chinh",
    "cuc": "tot",
    "muc": 2,
    "loai": "doan_loi hoặc cau_bo_sung",
    "loi": [
      "Nội dung 1 (và Nội dung 2 nếu là cau_bo_sung)"
    ]
  }
]
```

Giá trị `cuc` hợp lệ: `"tot"`, `"xau"`, `"trung"`, `"hai_mat"`; `muc`: số nguyên `1`, `2` hoặc `3`.
"""


def build_zip_and_update_skill() -> None:
    SKILL_MD.write_text(SKILL_MD_CONTENT, encoding="utf-8")
    with zipfile.ZipFile(SKILL_ZIP, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for p in sorted(SKILL_DIR.rglob("*")):
            if p.is_file():
                arc = Path("van-thien-cac-bien-tap") / p.relative_to(SKILL_DIR)
                zf.write(p, arcname=arc.as_posix())
    with zipfile.ZipFile(SKILL_ZIP, "r") as zf:
        bad = zf.testzip()
        if bad is not None:
            raise RuntimeError(f"Zip lỗi ở {bad}")


def pack_palaces() -> list[dict]:
    IN_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest_rows = []
    for slug in TARGET_SLUGS:
        meta = cung_meta.CUNG_BY_SLUG[slug]
        pack_dir = GOI_BASE / slug
        core_src = json.loads((pack_dir / "core_packets.json").read_text(encoding="utf-8"))
        sup_src = json.loads((pack_dir / "sup_packets.json").read_text(encoding="utf-8"))

        # 4 tệp core x 36 = 144
        for bi in range(4):
            chunk = core_src[bi * 36 : (bi + 1) * 36]
            compact = [
                {
                    "id": p["id"],
                    "loai": "doan_loi",
                    "cung_ten": meta["ten"],
                    "chu_de_chinh": meta["chu_de_chinh"],
                    "xung_ho": meta["xung_ho"],
                    "vai_tro": meta["vai_tro_ngan"],
                    "vo_chinh_dieu": p["vo_chinh_dieu"],
                    **({"mo_ta_vcd": meta["mo_ta_vcd"]} if p["vo_chinh_dieu"] else {}),
                    "chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["chinh_tinh"]],
                    "doi_cung_chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["doi_cung_chinh_tinh"]],
                    "y_luan_khop": [
                        {
                            "chu_de": y["chu_de"],
                            "cuc": y["cuc"],
                            "tom_y": y["tom_y"][:180],
                            "quotes": [q[:180] for q in (y.get("quotes") or [])[:1]],
                        }
                        for y in (p.get("y_luan_khop") or [])[:5]
                    ],
                }
                for p in chunk
            ]
            fname = f"{slug}_core_{bi+1}.json"
            (IN_DIR / fname).write_text(json.dumps(compact, ensure_ascii=False, indent=2), encoding="utf-8")
            manifest_rows.append({
                "slug": slug,
                "ten": meta["ten"],
                "kind": "core",
                "idx": bi + 1,
                "in_file": fname,
                "out_file": f"{slug}_core_out_{bi+1}.json",
                "count": len(compact),
            })

        # 3 tệp sup x 40 = 120
        for bi in range(3):
            chunk = sup_src[bi * 40 : (bi + 1) * 40]
            compact = [
                {
                    "id": p["id"],
                    "loai": "cau_bo_sung",
                    "cung_ten": meta["ten"],
                    "xung_ho": meta["xung_ho"],
                    "vai_tro": meta["vai_tro_ngan"],
                    "chu_de": p["chu_de"],
                    "cuc": p["cuc"],
                    "muc": p["muc"],
                    "loai_luat": p["loai"],
                    "dieu_kien": p["dieu_kien"]["all"],
                    "tom_y": p["tom_y"][:180],
                    "quotes": [q[:180] for q in (p.get("quotes") or [])[:2]],
                }
                for p in chunk
            ]
            fname = f"{slug}_sup_{bi+1}.json"
            (IN_DIR / fname).write_text(json.dumps(compact, ensure_ascii=False, indent=2), encoding="utf-8")
            manifest_rows.append({
                "slug": slug,
                "ten": meta["ten"],
                "kind": "sup",
                "idx": bi + 1,
                "in_file": fname,
                "out_file": f"{slug}_sup_out_{bi+1}.json",
                "count": len(compact),
            })
    return manifest_rows


def write_doc(rows: list[dict]) -> None:
    lines = [
        "# Hướng dẫn chạy 4 cung cuối WP6 trên Gemini Pro web",
        "",
        "Thư mục này chứa **28 tệp JSON** cho 4 cung cuối (**Tử Tức, Phụ Mẫu, Huynh Đệ, Nô Bộc** — tổng `576` đoạn lõi + `480` câu bổ sung) để bạn chạy trên tài khoản **Google AI Pro**, sau đó Antigravity tự động kiểm định và soát độc lập.",
        "",
        "## Bước 1. Cập nhật gói Skill trong Gemini web",
        r"- Vì lần này có thêm câu bổ sung (`cau_bo_sung`) và quy tắc cho 4 cung mới, bạn cập nhật lại Skill từ tệp [`..\van-thien-cac-bien-tap.zip`](../van-thien-cac-bien-tap.zip) (chỉ mất 10 giây, thay bản cũ).",
        "",
        "## Bước 2. Đính kèm từng tệp và gửi lệnh ngắn",
        "- Mở chat mới (mỗi 2–3 tệp mở 1 chat mới cho thoáng), chọn mô hình **Pro**, gọi **`/van-thien-cac-bien-tap`**, đính kèm 1 tệp từ `goi_dau_vao\\`:",
        "  - Với tệp `*_core_*.json`, nhắn: `Viết đoạn lõi cho toàn bộ mục trong tệp đính kèm.`",
        "  - Với tệp `*_sup_*.json`, nhắn: `Viết 2 phương án câu bổ sung cho toàn bộ mục trong tệp đính kèm.`",
        "",
        "## Bước 3. Lưu nhanh kết quả từ Clipboard vào `ket_qua\\`",
        "Sau mỗi lượt nhấn **Copy** khối JSON trả về, dán 1 dòng PowerShell (đổi tên tệp tương ứng bảng dưới):",
        "",
        "```powershell",
        r'Get-Clipboard -Raw | Set-Content -Encoding UTF8 "D:\AI AGENTS\Daily chat\Gemini web\wp6_4_cung\ket_qua\tu_tuc_core_out_1.json"',
        "```",
        "",
        "## Danh sách 28 tệp theo 4 cung",
        "",
        "| Cung | Loại | Tệp đầu vào (`goi_dau_vao\\`) | Tệp kết quả (`ket_qua\\`) | Số mục |",
        "|---|---|---|---|---:|",
    ]
    for r in rows:
        loai_str = "Đoạn lõi" if r["kind"] == "core" else "Câu bổ sung"
        lines.append(f"| {r['ten']} | {loai_str} | `{r['in_file']}` | `{r['out_file']}` | {r['count']} |")

    lines.extend([
        "",
        "## Bước 4. Kiểm tra tự động bất cứ lúc nào",
        "```powershell",
        r'python "D:\AI AGENTS\Antigravity\Huyen hoc cao cap\luan\tu_vi\ghep\kiem_goi_web_wp6.py" --status',
        "```",
        "",
        "Khi thấy báo đủ tệp hoặc xong từng cung, bạn nhắn lại cho mình để mình nạp vào checkpoint, chạy soát độc lập, kiểm `lint_chu.py` và chấm cổng `50/50`.",
    ])
    DOC_OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    build_zip_and_update_skill()
    rows = pack_palaces()
    write_doc(rows)
    core_tot = sum(r["count"] for r in rows if r["kind"] == "core")
    sup_tot = sum(r["count"] for r in rows if r["kind"] == "sup")
    print(f"DONG_GOI_WEB_WP6_OK: files={len(rows)} (core={core_tot}, sup={sup_tot}) -> {WP6_DIR}")
    print(f"SKILL_ZIP_OK: {SKILL_ZIP} ({SKILL_ZIP.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
