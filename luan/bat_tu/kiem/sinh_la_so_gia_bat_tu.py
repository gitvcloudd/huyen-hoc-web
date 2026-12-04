#!/usr/bin/env python3
"""Sinh 50 lá số giả Bát tự tất định qua bazi_calc.py và phieu_may.py (chỉ gọi script, không sửa engine/)."""
from __future__ import annotations

import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
BAZI_CALC = REPO_ROOT / "engine" / "bat_tu" / "scripts" / "bazi_calc.py"
PHIEU_MAY = REPO_ROOT / "engine" / "bat_tu" / "scripts" / "phieu_may.py"
OUT_PATH = Path(__file__).resolve().parent / "ca" / "la_so_gia_50.json"

NGAY_CAM = {"1996-05-16", "1996-03-01", "1998-05-30", "1994-08-12", "1990-09-19"}


def main() -> int:
    rng = random.Random(20261129)
    profiles = []
    seen = set()
    while len(profiles) < 50:
        y = rng.randint(1958, 2009)
        m = rng.randint(1, 12)
        max_d = 28 if m == 2 else (30 if m in (4, 6, 9, 11) else 31)
        d = rng.randint(1, max_d)
        d_str = f"{y:04d}-{m:02d}-{d:02d}"
        if d_str in NGAY_CAM:
            continue
        hh = rng.randint(0, 23)
        mm = rng.choice([10, 25, 40, 55])
        gio = f"{hh:02d}:{mm:02d}"
        gt = "nu" if len(profiles) % 2 else "nam"
        key = (d_str, gio, gt)
        if key in seen:
            continue
        seen.add(key)
        profiles.append({"ma": f"BT_GIA_{len(profiles)+1:02d}", "d": d_str, "gio": gio, "gt": gt, "nam_xem": 2026})

    results = []
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        for p in profiles:
            f_phieu = tmp / f"{p['ma']}_phieu.json"
            f_may = tmp / f"{p['ma']}_may.json"
            cmd_calc = [sys.executable, str(BAZI_CALC), "--ngay", p["d"], "--gio", p["gio"], "--gioi", p["gt"], "--nam-xem", str(p["nam_xem"]), "--json", "--luu", str(f_phieu)]
            if 1947 <= int(p["d"][:4]) <= 1975:
                cmd_calc.extend(["--mien", "nam"])
            subprocess.run(
                cmd_calc,
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
            )
            subprocess.run(
                [sys.executable, str(PHIEU_MAY), "--phieu", str(f_phieu), "--luu", str(f_may)],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
            )
            phieu = json.loads(f_phieu.read_text(encoding="utf-8"))
            may = json.loads(f_may.read_text(encoding="utf-8"))
            results.append({
                "ma": p["ma"],
                "dau_vao": p,
                "tom_tat": {
                    "tu_tru": phieu.get("tu_tru") or phieu.get("tru"),
                    "nhat_chu": phieu.get("nhat_chu"),
                    "vuong_nhuoc": (phieu.get("vuong_nhuoc") or {}).get("muc") if isinstance(phieu.get("vuong_nhuoc"), dict) else phieu.get("vuong_nhuoc"),
                    "so_the_may": len(may.get("the_bat") or may.get("cards") or []) if isinstance(may, dict) else 0,
                },
                "phieu": phieu,
                "phieu_may": may,
            })

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps({"seed": 20261129, "count": len(results), "ca": results}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"BAT_TU_50_OK: {len(results)}/50 lá số -> {OUT_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
