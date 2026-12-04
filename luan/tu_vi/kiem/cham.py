#!/usr/bin/env python3
"""Chấm bài nền Tử Vi theo các cổng chất lượng máy đo được ở 04_KIEN_TRUC_BO_LUAN.md mục 9.2.

Cổng đo:
  1. Truy nguyên: 100% câu trong bài nền có y_luan_id và rule_ids (hoặc nguon_ids)
  2. Đã soát: 100% mục lời dùng có soat.trung_thanh == "dat"
  3. Mâu thuẫn: 0 cặp câu trái cực cùng chủ đề đứng rời nhau (không nối/gộp hai mặt)
  4. Lặp: cụm 4 chữ lặp trong một chương <= 2 lần
  5. Độ dài: số chữ nằm trong ngưỡng (toàn bài 2500–4500 hoặc lát mỏng Mệnh 120–450 chữ)
  6. Tất định: chạy lại bộ luận 2 lần trên cùng đầu vào cho kết quả giống từng byte
  7. Độ phủ ý: đo trên ca sách có lời tác giả (mục tiêu >= 60% ở cung Mệnh)
  8. Lint chữ: chạy luan/chung/lint_chu.py -> 0 lỗi chặn
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import re
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"


def load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def dem_chu(text: str) -> int:
    return len(re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", text or "", flags=re.UNICODE))


def kiem_truy_nguyen(bai: dict) -> tuple[bool, dict]:
    tong_cau = 0
    thieu = 0
    for ch in bai.get("chuong", []):
        for muc in ch.get("cac_muc", []):
            tong_cau += 1
            if not muc.get("y_luan_id") and not muc.get("y_luan_ids"):
                thieu += 1
            elif not muc.get("rule_ids"):
                thieu += 1
    ti_le = 100.0 * (tong_cau - thieu) / max(1, tong_cau)
    return (tong_cau > 0 and thieu == 0), {"tong_cau": tong_cau, "thieu": thieu, "ti_le": round(ti_le, 2)}


def kiem_da_soat(bai: dict) -> tuple[bool, dict]:
    tong = 0
    chua_dat = 0
    for ch in bai.get("chuong", []):
        for muc in ch.get("cac_muc", []):
            tong += 1
            if muc.get("soat_trung_thanh") != "dat":
                chua_dat += 1
    ti_le = 100.0 * (tong - chua_dat) / max(1, tong)
    return (tong > 0 and chua_dat == 0), {"tong": tong, "chua_dat": chua_dat, "ti_le": round(ti_le, 2)}


def kiem_mau_thuan(bai: dict) -> tuple[bool, dict]:
    """Phát hiện cặp câu trái cực (tot vs xau) cùng chủ đề đứng rời nhau trong một chương."""
    loi = []
    for ch in bai.get("chuong", []):
        theo_cd: dict[str, list[dict]] = {}
        for muc in ch.get("cac_muc", []):
            if muc.get("loai_muc") == "doan_loi" or muc.get("da_xu_ly_mau_thuan"):
                continue
            cd = muc.get("chu_de") or ""
            if cd:
                theo_cd.setdefault(cd, []).append(muc)
        for cd, ds in theo_cd.items():
            cucs = {m.get("cuc") for m in ds}
            if "tot" in cucs and "xau" in cucs:
                # Kiểm tra nếu có ít nhất một mục xau chưa được đánh dấu là đã nối đối lập/CAVEAT
                chua_noi = [
                    m for m in ds
                    if m.get("cuc") == "xau"
                    and m.get("loai") not in ("CAVEAT", "EXCEPTION")
                    and not m.get("quan_he_noi")
                ]
                if chua_noi:
                    loi.append({"chuong": ch.get("cung"), "chu_de": cd})
    return len(loi) == 0, {"so_cap_roi": len(loi), "chi_tiet": loi}


def kiem_lap_cum_4(bai: dict) -> tuple[bool, dict]:
    max_lap = 0
    vuot = []
    for ch in bai.get("chuong", []):
        txt = ch.get("van_ban") or " ".join(m.get("text", "") for m in ch.get("cac_muc", []))
        words = [w.lower() for w in re.findall(r"[^\W\d_]+", txt, flags=re.UNICODE)]
        if len(words) < 4:
            continue
        grams = Counter(" ".join(words[i : i + 4]) for i in range(len(words) - 3))
        for g, c in grams.items():
            if c > max_lap:
                max_lap = c
            if c > 2:
                vuot.append({"chuong": ch.get("cung"), "cum": g, "so_lan": c})
    return len(vuot) == 0, {"max_lap": max_lap, "vuot_nguong": vuot}


def kiem_lint(bai: dict, lint_mod) -> tuple[bool, dict]:
    muc_thay, nhay_cam = lint_mod.load_tu_dien()
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    chan_all = []
    cb_all = []
    for ch in bai.get("chuong", []):
        txt = ch.get("van_ban") or " ".join(m.get("text", "") for m in ch.get("cac_muc", []))
        res = lint_mod.lint_text(
            txt,
            tu_dien_chan=t_chan,
            tu_dien_canh_bao=t_cb,
            tu_nhay_cam=nhay_cam,
            cho_phep_sao_cung=False,
            check_soat=False,
            context_label=str(ch.get("cung", "chuong")),
        )
        chan_all.extend(res["chan"])
        cb_all.extend(res["canh_bao"])
    return len(chan_all) == 0, {"chan": len(chan_all), "canh_bao": len(cb_all), "chi_tiet_chan": chan_all[:5]}


def cham_bo_bai(
    ds_bai: list[dict],
    *,
    min_words: int = 80,
    max_words: int = 450,
    ham_sinh_lai=None,
) -> dict:
    lint_mod = load_lint()
    bao_cao = {
        "so_bai": len(ds_bai),
        "truy_nguyen_dat": 0,
        "da_soat_dat": 0,
        "mau_thuan_dat": 0,
        "lap_dat": 0,
        "do_dai_dat": 0,
        "lint_dat": 0,
        "tat_dinh_dat": 0,
        "do_dai_list": [],
        "loi_chi_tiet": [],
    }
    for idx, bai in enumerate(ds_bai):
        ma = bai.get("ma", f"bai_{idx}")
        ok_tn, inf_tn = kiem_truy_nguyen(bai)
        ok_ds, inf_ds = kiem_da_soat(bai)
        ok_mt, inf_mt = kiem_mau_thuan(bai)
        ok_lap, inf_lap = kiem_lap_cum_4(bai)
        ok_lint, inf_lint = kiem_lint(bai, lint_mod)
        txt_all = "\n".join(
            ch.get("van_ban") or " ".join(m.get("text", "") for m in ch.get("cac_muc", []))
            for ch in bai.get("chuong", [])
        )
        wc = dem_chu(txt_all)
        ok_len = min_words <= wc <= max_words
        bao_cao["do_dai_list"].append(wc)

        if ok_tn:
            bao_cao["truy_nguyen_dat"] += 1
        if ok_ds:
            bao_cao["da_soat_dat"] += 1
        if ok_mt:
            bao_cao["mau_thuan_dat"] += 1
        if ok_lap:
            bao_cao["lap_dat"] += 1
        if ok_len:
            bao_cao["do_dai_dat"] += 1
        if ok_lint:
            bao_cao["lint_dat"] += 1

        if ham_sinh_lai is not None:
            b1 = json.dumps(bai, ensure_ascii=False, sort_keys=True).encode("utf-8")
            b2 = json.dumps(ham_sinh_lai(bai["dac_trung"]), ensure_ascii=False, sort_keys=True).encode("utf-8")
            if hashlib.sha256(b1).hexdigest() == hashlib.sha256(b2).hexdigest():
                bao_cao["tat_dinh_dat"] += 1

        if not (ok_tn and ok_ds and ok_mt and ok_lap and ok_len and ok_lint):
            bao_cao["loi_chi_tiet"].append(
                {
                    "ma": ma,
                    "tn": inf_tn if not ok_tn else "ok",
                    "ds": inf_ds if not ok_ds else "ok",
                    "mt": inf_mt if not ok_mt else "ok",
                    "lap": inf_lap if not ok_lap else "ok",
                    "len": wc if not ok_len else "ok",
                    "lint": inf_lint if not ok_lint else "ok",
                }
            )
    if bao_cao["do_dai_list"]:
        dl = bao_cao["do_dai_list"]
        bao_cao["do_dai_min"] = min(dl)
        bao_cao["do_dai_tb"] = round(sum(dl) / len(dl), 1)
        bao_cao["do_dai_max"] = max(dl)
    return bao_cao


def tinh_do_phu_y(bai: dict, ds_y_tac_gia: list[dict]) -> dict:
    """Đo độ phủ ý giữa bài nền và danh sách ý của tác giả trong một ca sách."""
    van_ban = " ".join(
        ch.get("van_ban") or " ".join(m.get("text", "") for m in ch.get("cac_muc", []))
        for ch in bai.get("chuong", [])
    ).lower()
    chu_de_bai = {
        m.get("chu_de")
        for ch in bai.get("chuong", [])
        for m in ch.get("cac_muc", [])
        if m.get("chu_de")
    }
    tong = len(ds_y_tac_gia)
    khop = 0
    for y in ds_y_tac_gia:
        cd = y.get("chu_de")
        kws = [k.lower() for k in (y.get("tu_khoa") or []) if k]
        # Khớp khi trùng chủ đề hoặc xuất hiện ít nhất 1 từ khóa đời thường tương ứng
        if (cd and cd in chu_de_bai) or any(k in van_ban for k in kws):
            khop += 1
    return {"tong_y": tong, "khop": khop, "ti_le": round(100.0 * khop / max(1, tong), 1)}


def main() -> int:
    ap = argparse.ArgumentParser(description="Chấm các cổng chất lượng cho tệp bài nền JSON")
    ap.add_argument("--input", type=Path, help="Tệp JSON danh sách bài nền cần chấm")
    ap.add_argument("--min-words", type=int, default=80)
    ap.add_argument("--max-words", type=int, default=450)
    args = ap.parse_args()

    if not args.input:
        print("CHAM_PY_READY: import cham_bo_bai / tinh_do_phu_y hoặc truyền --input <file.json>")
        return 0
    ds = json.loads(args.input.read_text(encoding="utf-8"))
    if isinstance(ds, dict) and "bai" in ds:
        ds = ds["bai"]
    res = cham_bo_bai(ds, min_words=args.min_words, max_words=args.max_words)
    print(json.dumps(res, ensure_ascii=False, indent=2))
    return 0 if not res["loi_chi_tiet"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
