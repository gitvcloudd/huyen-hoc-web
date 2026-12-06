#!/usr/bin/env python3
"""Điểm vào bộ luận nền Bát Tự (WP8.2b): ghép từ đặc trưng chuẩn -> BaiLuan + PhieuLuan."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
import chon  # noqa: E402
import khop  # noqa: E402
import viet  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
DAC_TRUNG_50 = REPO_ROOT / "luan" / "bat_tu" / "dac_trung" / "dac_trung_50.json"


class BoLuanBatTu:
    def __init__(self) -> None:
        self.dl = khop.DuLieuBatTu()

    def luan_mot_la_so(self, dac_trung: dict[str, Any]) -> dict[str, Any]:
        k_res = khop.khop_la_so(dac_trung, self.dl)
        da_chon = chon.chon_theo_chuong(k_res["ung_vien"])
        kq = viet.viet_bai_va_phieu(dac_trung, k_res, da_chon, self.dl)
        return {
            "ma": dac_trung.get("ma", ""),
            "bam_id": dac_trung.get("bam_id", ""),
            "phien_ban": "v1",
            "nguon": "nen",
            "phieu_luan": kq["phieu_luan"],
            "bai": kq["bai"],
        }


def main() -> int:
    parser = argparse.ArgumentParser(description="Chạy bộ luận nền Bát Tự cho lá số mẫu.")
    parser.add_argument("--input", default=str(DAC_TRUNG_50), help="Tệp JSON danh sách đặc trưng")
    parser.add_argument("--index", type=int, default=0, help="Chỉ số lá số (nếu muốn in 1 ca)")
    parser.add_argument("--all", action="store_true", help="Chạy đủ toàn bộ danh sách")
    parser.add_argument("--out", default="", help="Tệp xuất JSON")
    args = parser.parse_args()

    raw = json.loads(Path(args.input).read_text(encoding="utf-8"))
    ds = raw.get("dac_trung") if isinstance(raw, dict) else raw
    bo = BoLuanBatTu()

    if args.all:
        ket_qua = [bo.luan_mot_la_so(x) for x in ds]
    else:
        ket_qua = bo.luan_mot_la_so(ds[args.index])

    text = json.dumps(ket_qua, ensure_ascii=False, indent=2)
    if args.out:
        out_p = Path(args.out)
        out_p.parent.mkdir(parents=True, exist_ok=True)
        out_p.write_text(text, encoding="utf-8")
        print(f"DA_XUAT: {out_p}")
    else:
        print(text[:1200] + "\n...")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
