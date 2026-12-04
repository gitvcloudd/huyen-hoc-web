#!/usr/bin/env python3
"""Kiểm tra các tệp core_web_out_1..8.json trả về từ Gemini Pro web."""
from __future__ import annotations

import argparse
import importlib.util
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
TU_DIEN_PATH = REPO_ROOT / "luan" / "chung" / "tu_dien_thay.yaml"
WEB_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_cho_gemini_web"
DAILY_KET_QUA_DIR = Path(r"D:\AI AGENTS\Daily chat\Gemini web\ket_qua")
DAILY_IN_DIR = Path(r"D:\AI AGENTS\Daily chat\Gemini web\goi_dau_vao")


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def strip_fence(raw: str) -> str:
    t = raw.strip()
    if t.startswith("```"):
        t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t).strip()
    return t


def resolve_out_path(idx: int, explicit_out_dir: Path | None) -> Path:
    fname = f"core_web_out_{idx}.json"
    if explicit_out_dir is not None:
        return explicit_out_dir / fname
    p_daily = DAILY_KET_QUA_DIR / fname
    if p_daily.exists():
        return p_daily
    p_web = WEB_DIR / fname
    if p_web.exists():
        return p_web
    return p_daily


def check_one(idx: int, explicit_out_dir: Path | None, lc, t_chan, t_cb, nhay_cam) -> dict:
    in_path = WEB_DIR / f"core_web_{idx}.json"
    if not in_path.exists() and (DAILY_IN_DIR / f"core_web_{idx}.json").exists():
        in_path = DAILY_IN_DIR / f"core_web_{idx}.json"
    out_path = resolve_out_path(idx, explicit_out_dir)
    in_items = json.loads(in_path.read_text(encoding="utf-8"))
    expected_ids = [x["id"] for x in in_items]
    info = {
        "idx": idx,
        "out_path": out_path,
        "expected": len(expected_ids),
        "exists": out_path.exists(),
        "valid_json": False,
        "id_match": False,
        "count": 0,
        "chan": [],
        "canh_bao": [],
        "cau_loi": [],
        "error": None,
    }
    if not out_path.exists():
        return info
    try:
        raw = strip_fence(out_path.read_text(encoding="utf-8-sig"))
        arr = json.loads(raw)
        if not isinstance(arr, list):
            raise ValueError("JSON gốc phải là mảng [...]")
        info["valid_json"] = True
    except Exception as e:
        info["error"] = f"Lỗi đọc JSON: {e}"
        return info

    info["count"] = len(arr)
    got_ids = [str(x.get("id", "")) for x in arr if isinstance(x, dict)]
    info["id_match"] = got_ids == expected_ids
    if not info["id_match"]:
        miss = [i for i in expected_ids if i not in set(got_ids)]
        extra = [i for i in got_ids if i not in set(expected_ids)]
        info["error"] = f"Lệch ID (thiếu={len(miss)}, thừa={len(extra)}, thứ tự={'khác' if set(got_ids)==set(expected_ids) else 'lệch'})"

    for item in arr:
        iid = str(item.get("id", "?"))
        lois = item.get("loi")
        if isinstance(lois, str):
            lois = [lois]
        if not isinstance(lois, list) or not lois or not str(lois[0]).strip():
            info["chan"].append({"vi_tri": iid, "loai": "thieu_loi", "chi_tiet": "Thiếu đoạn văn trong `loi`"})
            continue
        txt = str(lois[0]).strip()
        sents = lc.split_sentences(txt)
        if not (3 <= len(sents) <= 5):
            info["cau_loi"].append(f"{iid}: có {len(sents)} câu (yêu cầu 3–5 câu)")
        res = lc.lint_text(
            txt,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=iid,
        )
        info["chan"].extend(res["chan"])
        info["canh_bao"].extend(res["canh_bao"])

    return info


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--status", action="store_true", help="Chỉ in tiến độ x/8, luôn trả về mã thoát 0.")
    ap.add_argument("--out-dir", type=Path, default=None, help="Thư mục chứa core_web_out_1..8.json (mặc định ưu tiên Daily chat\\Gemini web\\ket_qua)")
    args = ap.parse_args()

    lc = load_lint()
    muc_thay, nhay_cam = lc.load_tu_dien(TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]

    done_files = 0
    total_chan = 0
    total_cb = 0
    all_ok = True

    print("=== KIỂM TRA GÓI GEMINI WEB (core_web_out_1..8.json) ===")
    print(f"Ưu tiên đọc kết quả tại: {args.out_dir or DAILY_KET_QUA_DIR} (dự phòng: {WEB_DIR})")
    for idx in range(1, 9):
        in_p = WEB_DIR / f"core_web_{idx}.json"
        if not in_p.exists() and (DAILY_IN_DIR / f"core_web_{idx}.json").exists():
            in_p = DAILY_IN_DIR / f"core_web_{idx}.json"
        if not in_p.exists():
            print(f"LỖI: thiếu tệp đầu vào {in_p.name}. Hãy chạy dong_goi_gemini_web.py trước.")
            return 1
        inf = check_one(idx, args.out_dir, lc, t_chan, t_cb, nhay_cam)
        if not inf["exists"]:
            print(f"[{idx}/8] CHƯA CÓ: {inf['out_path']} (cần {inf['expected']} mục)")
            all_ok = False
            continue
        done_files += 1
        n_chan = len(inf["chan"])
        n_cb = len(inf["canh_bao"])
        total_chan += n_chan
        total_cb += n_cb
        status = "ĐẠT" if (inf["valid_json"] and inf["id_match"] and n_chan == 0 and not inf["cau_loi"]) else "CẦN SỬA"
        if status != "ĐẠT":
            all_ok = False
        print(
            f"[{idx}/8] {status:7s} | {inf['count']}/{inf['expected']} mục | id_khop={inf['id_match']} "
            f"| chan={n_chan} | canh_bao={n_cb} | so_cau_lech={len(inf['cau_loi'])} | {inf['out_path']}"
        )
        if inf["error"]:
            print(f"       -> {inf['error']}")
        for e in inf["chan"][:5]:
            print(f"       [CHAN] {e['vi_tri']} ({e['loai']}): {e['chi_tiet']}")
        for sc in inf["cau_loi"][:5]:
            print(f"       [SO_CAU] {sc}")
        for w in inf["canh_bao"][:3]:
            print(f"       [CB] {w['vi_tri']} ({w['loai']}): {w['chi_tiet']}")

    print(f"TIẾN ĐỘ: {done_files}/8 tệp đã lưu | tổng lỗi chặn={total_chan} | tổng cảnh báo={total_cb}")
    if args.status:
        return 0
    return 0 if (done_files == 8 and all_ok) else 1


if __name__ == "__main__":
    raise SystemExit(main())
