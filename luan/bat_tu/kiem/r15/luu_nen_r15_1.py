"""Chụp trạng thái đầu R15.1, không đọc ba ca người thật."""
from pathlib import Path
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[4]
OUT = ROOT / "luan/bat_tu/kiem/r15_1"
sys.path.insert(0, str(ROOT / "luan/chung"))
from lint_chu import parse_simple_yaml

OUT.mkdir(exist_ok=True)
target = OUT / "tep_bao_ve.json"
if target.exists():
    raise SystemExit("Đã có bản nền R15.1, không ghi đè.")
paths = []
for directory in ["engine", "luan/tu_vi", "web/src/styles", "web/src/lib/tuvi", "web/src/components/tuvi"]:
    paths.extend(p for p in (ROOT / directory).rglob("*") if p.is_file() and "__pycache__" not in p.parts)
for name in ["r13", "r14", "r14_1", "r15"]:
    paths.extend(p for p in (ROOT / "docs/thiet_ke/anh_mau_lam_ngoc" / name).rglob("*") if p.is_file())
protected = {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in paths}
target.write_text(json.dumps(protected, indent=2), encoding="utf-8")
old = {p.name: parse_simple_yaml(p.read_text(encoding="utf-8")) for p in (ROOT / "luan/bat_tu/loi").glob("*.yaml")}
(OUT / "nguon_truoc.json").write_text(json.dumps(old, ensure_ascii=False, indent=2), encoding="utf-8")
for relative in ["web/src/lib/tuvi/core.ts", "web/src/components/tuvi/LaSo.tsx"]:
    (OUT / Path(relative).name).write_bytes((ROOT / relative).read_bytes())
(OUT / "thong_ke_truoc.json").write_bytes((ROOT / "luan/bat_tu/kiem/bao_cao_thong_ke_r15.json").read_bytes())
print("Đã lưu nền R15.1:", len(protected), "tệp bảo vệ; 7 kho lời; hai tệp Tử Vi có ngoại lệ.")
