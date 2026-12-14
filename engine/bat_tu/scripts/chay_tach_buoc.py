#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""chay_tach_buoc.py: Điều phối luận Bát Tự R12.5 tách bước qua Gemini Interactions API.

Python 3 thuần (chỉ dùng thư viện chuẩn: urllib, json, os, re, subprocess...).
Tính năng chính (WP12 Nhóm B — B1, B2, B4):
  1. An toàn B4: tự động tạo phieu_ai.md & phieu_may_ai.md đã gỡ tên, nơi sinh, ngày giờ sinh
     dương/âm; quét kiem_khong_pii() trước mọi lời gọi HTTP tới Gemini.
  2. Tách 15 chặng nối tiếp: b1a (Nền/Cơ chế/Chân dung) -> phieu_may bước 2 (lấy KN) ->
     b1b (Ch.1-5) -> b1c (Ch.6-9, Sổ ý, Thời vận) -> kiem_phieu -> c01..c10 -> b3 (Tóm tắt) ->
     ghép dau_bai + tóm tắt + 10 chương -> kiem_bai toàn bài.
  3. Cổng kiểm riêng từng bước (--buoc nen, --chuong 1..10, tom-tat) và tự sửa lỗi cục bộ.
  4. Điểm dừng chạy tiếp (--tiep): lưu từng bước vào <out>/buoc/, cập nhật tien_do.json và
     nhat_ky_api.jsonl (0 khóa API, 0 thông tin hồ sơ) sau mỗi bước.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
    sys.stderr.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
except Exception:
    pass

VERSION = "R12-api 1.1"
ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
PROMPTS = ROOT / "prompts"
API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
API_REVISION = "2026-05-20"
HANH_CHUAN = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"]
CHUONG_TEN = [
    (1, "Bản thể, tính cách và con đường học tập", ["Tính cách, cách ra quyết định và phản ứng khi gặp áp lực", "Học tập, thi cử và cách sử dụng kiến thức"]),
    (2, "Gia đình, cha mẹ và các mối quan hệ xã hội", ["Gia đình, sự hỗ trợ từ cha mẹ và vai trò của bạn theo thời gian", "Bạn bè, đồng nghiệp, cộng sự và người nâng đỡ"]),
    (3, "Sự nghiệp, vị thế và cách tạo ra giá trị", ["Cách tạo ra giá trị và hướng công việc phù hợp", "Môi trường làm việc, quyền hạn thực tế và những điểm vướng", "Những bước chuyển trong sự nghiệp theo đại vận"]),
    (4, "Tài chính, thu nhập và tích lũy", ["Nguồn thu nhập và mức chênh lệch giữa tiền làm ra với tiền giữ lại", "Những khoản dễ hao hụt và nguyên tắc giữ tiền", "Khả năng tích lũy qua các giai đoạn"]),
    (5, "Tình cảm, bạn đời và gia đình riêng", ["Đời sống tình cảm, cách yêu và lựa chọn sống độc thân", "Đời sống chung lâu dài với bạn đời"]),
    (6, "Con cái, thế hệ sau và hậu vận", ["Con cái và mối quan hệ với thế hệ sau", "Hậu vận và hai mặt của tuổi trung niên, cao niên"]),
    (7, "Sức khỏe", []),
    (8, "Di chuyển, nơi ở và tài sản cư trú", []),
    (9, "Nguyên tắc làm việc, giấy tờ và trách nhiệm", []),
    (10, "Đại vận, lưu niên và tổng kết", ["Bảng tóm tắt các đại vận", "Diễn giải từng năm", "Tổng kết"]),
]


def _iso_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _atomic_write_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, path)


def _strip_fences(text: str) -> str:
    t = text.strip()
    m = re.match(r"^```(?:markdown|md|json|text)?\s*\n(.*?)\n```\s*$", t, re.S)
    if m:
        return m.group(1).strip()
    return t


def _doc_the_muc(muc_list: list[str]) -> str:
    txt = (ROOT / "knowledge" / "THE_R12.md").read_text(encoding="utf-8")
    sections = re.split(r"(?m)^(?=##\s+)", txt)
    out = []
    for s in sections:
        if any(s.lstrip().startswith(f"## {m}") for m in muc_list):
            out.append(s.strip())
    return "\n\n".join(out)


def tao_dau_bai(P: dict) -> str:
    """Dựng bảng 14 dòng đầu bài tất định tại máy từ phieu.json (không gửi AI)."""
    dv = P["dau_vao"]
    al = P["am_lich"]
    tiet = P["tiet"]
    rg = P["ranh_gio"]
    kv = P["khoi_van"]
    ln0 = P["luu_nien"][0]
    tt_str = " · ".join(t["can_chi"] for t in P["tu_tru"])
    gt_str = "Nữ" if dv["gioi_tinh"] == "nu" else "Nam"
    ngay_part, gio_part = (dv["gio_dia_phuong"].split(" ") + ["00:00"])[:2]
    hh, mm = gio_part.split(":")
    phut1 = int(tiet["phut_tu_tiet_truoc"])
    phut2 = int(tiet["phut_den_tiet_sau"])
    d1, h1, m1 = phut1 // 1440, (phut1 % 1440) // 60, phut1 % 60
    d2, h2, m2 = phut2 // 1440, (phut2 % 1440) // 60, phut2 % 60
    tang_str = "; ".join(
        f"{t['tru']} {t['chi']} ({', '.join(x['can'] for x in t['tang_can'])})"
        for t in P["tu_tru"]
    )
    kv_ngay = P["khong_vong"]["theo_tru_ngay"]
    kv_nam = P["khong_vong"]["theo_tru_nam"]
    kv_str = (
        f"Theo ngày: {', '.join(kv_ngay['chi'])} (vào {', '.join(kv_ngay['chi_nguyen_cuc_roi_vao']) or 'không'}); "
        f"theo năm: {', '.join(kv_nam['chi'])} (vào {', '.join(kv_nam['chi_nguyen_cuc_roi_vao']) or 'không'})"
    )
    dm = P["dich_ma"]
    dm_str = f"Theo năm {dm['theo_chi_nam']}, theo ngày {dm['theo_chi_ngay']} (có tại: {', '.join(dm['co_trong_nguyen_cuc']) or 'không'})"
    nam0 = ln0["nam"]
    dv_cur = next(
        (d for d in P["dai_van"] if int(d["tu"][-4:]) <= nam0 < int(d["den"][-4:])),
        P["dai_van"][0],
    )
    dv_tuoi = dv_cur["tuoi"].replace("-", " đến ")
    al_str = al["chuoi"] + (" (tháng nhuận)" if al.get("nhuan") else "")

    ghi_chu_mz = re.sub(r"(\d{2}/\d{4}|\d{4})-(\d{2}/\d{4}|\d{4})", r"\1 đến \2", dv["ghi_chu_mui_gio"])
    lines = [
        "# LUẬN BÁT TỰ TỔNG QUAN",
        f"{gt_str} mệnh sinh {hh} giờ {mm} ngày {ngay_part}",
        tt_str,
        "",
        "## Dữ kiện đã khóa",
        "| Hạng mục | Dữ kiện |",
        "| --- | --- |",
        f"| Giới tính | {gt_str} |",
        f"| Ngày giờ sinh dương lịch | {ngay_part} lúc {gio_part} |",
        f"| Ngày sinh âm lịch Việt Nam | {al_str} |",
        f"| Nơi sinh và múi giờ | Không ghi, {dv['mui_gio']} ({ghi_chu_mz}) |",
        f"| Quy ước đổi ngày | Đổi ngày lúc {dv['quy_uoc_doi_ngay']} |",
        f"| Năm xem và độ tuổi | Năm {nam0}, {ln0['tuoi_duong_lich']} tuổi dương lịch, {ln0['tuoi_mu']} tuổi mụ |",
        f"| Tiết khí | Sau tiết {tiet['tiet_truoc']} ({tiet['luc_tiet_truoc']}) {d1} ngày {h1} giờ {m1} phút, trước tiết {tiet['tiet_sau']} ({tiet['luc_tiet_sau']}) {d2} ngày {h2} giờ {m2} phút |",
        f"| Khoảng cách tới mốc đổi canh | {rg['canh']}, đã qua đầu canh {rg['phut_tu_dau_canh']} phút, còn {rg['phut_den_canh_sau']} phút đến canh sau |",
        f"| Tứ Trụ | {tt_str} |",
        f"| Tàng can bốn trụ | {tang_str} |",
        f"| Không Vong | {kv_str} |",
        f"| Dịch Mã | {dm_str} |",
        f"| Khởi vận | {kv['ly_do']} đi {kv['chieu']}, {kv['quy_doi']}, khởi vận ngày {kv['ngay_khoi_van']} |",
        f"| Đại vận hiện hành | {dv_cur['can_chi']} ({dv_tuoi} tuổi), từ {dv_cur['tu']} đến {dv_cur['den']} |",
        "",
    ]
    return "\n".join(lines)


def _tach_chuoi_cam(P: dict, ten_ds: list[str] | None = None, noi_ds: list[str] | None = None) -> list[str]:
    """Tập chuỗi nhạy cảm B4 không bao giờ được xuất hiện trong prompt gửi Gemini."""
    cam: set[str] = set()
    dv = P["dau_vao"]
    ngay_str = dv["gio_dia_phuong"].split(" ")[0]
    cam.add(ngay_str)
    parts = ngay_str.split("/")
    if len(parts) == 3:
        d, m, y = int(parts[0]), int(parts[1]), int(parts[2])
        cam.add(f"{y:04d}-{m:02d}-{d:02d}")
        cam.add(f"{d}/{m}/{y}")
        cam.add(f"{d:02d}/{m:02d}/{y}")
    gio_part = (dv["gio_dia_phuong"].split(" ") + [""])[1]
    if gio_part and ":" in gio_part:
        cam.add(gio_part)
    al = P["am_lich"]
    cam.add(f"{al['ngay']:02d}/{al['thang']:02d}/{al['nam']}")
    cam.add(f"{al['ngay']}/{al['thang']}/{al['nam']}")
    if P["khoi_van"].get("ngay_khoi_van"):
        cam.add(P["khoi_van"]["ngay_khoi_van"])
    for tk in ("luc_tiet_truoc", "luc_tiet_sau"):
        v = P["tiet"].get(tk, "")
        if v:
            cam.add(v.split(" ")[0])
    for item in (ten_ds or []) + (noi_ds or []):
        s = (item or "").strip()
        if len(s) >= 2:
            cam.add(s)
    return sorted(x for x in cam if x)


def kiem_khong_pii(text: str, cam_list: list[str]) -> None:
    """Chặn cứng trước khi gửi HTTP nếu payload chứa thông tin ngày giờ sinh, tên hay nơi sinh."""
    low = text.lower()
    hits = []
    for c in cam_list:
        if c.lower() in low:
            hits.append(c)
    if hits:
        raise RuntimeError(f"CHẶN B4 PII: phát hiện chuỗi nhạy cảm trong prompt gửi Gemini: {hits}")


def an_danh_phieu(P: dict) -> str:
    """Sinh Phiếu lá số (ẩn danh) gửi AI: bỏ hoàn toàn ngày giờ sinh, tên, nơi sinh, ngày khởi vận."""
    gt_str = "Nữ" if P["dau_vao"]["gioi_tinh"] == "nu" else "Nam"
    nl = P["nguyet_lenh"]
    nc = P["nhat_chu"]
    tiet = P["tiet"]
    d1, h1 = int(tiet["phut_tu_tiet_truoc"]) // 1440, (int(tiet["phut_tu_tiet_truoc"]) % 1440) // 60
    d2, h2 = int(tiet["phut_den_tiet_sau"]) // 1440, (int(tiet["phut_den_tiet_sau"]) % 1440) // 60
    ln0 = P["luu_nien"][0]
    kv_ngay = P["khong_vong"]["theo_tru_ngay"]
    kv_nam = P["khong_vong"]["theo_tru_nam"]
    dm = P["dich_ma"]
    kv = P["khoi_van"]

    L = [
        "# PHIẾU LÁ SỐ (ĐÃ ẨN DANH)",
        f"- Giới tính: {gt_str} | Nhật chủ: {nc['can']} ({nc['am_duong']} {nc['hanh']})",
        f"- Nguyệt lệnh: {nl['chi']} ({nl['mua']}, bản khí {nl['ban_khi']} {nl['hanh_ban_khi']})",
        f"- Tiết khí: sau tiết {tiet['tiet_truoc']} {d1} ngày {h1} giờ, trước tiết {tiet['tiet_sau']} {d2} ngày {h2} giờ",
        f"- Chiều khởi vận: {kv['ly_do']} đi {kv['chieu']} ({kv['quy_doi']})",
        f"- Năm xem gốc: {ln0['nam']} ({ln0['can_chi']}, {ln0['tuoi_duong_lich']} tuổi dương lịch, {ln0['tuoi_mu']} tuổi mụ)",
        "",
        "## Tứ trụ",
    ]
    for t in P["tu_tru"]:
        tc = ", ".join(f"{x['can']} ({x['thap_than']}, {x['vi_tri']})" for x in t["tang_can"])
        ts = t["truong_sinh_nhat_chu"]
        L.append(
            f"- Trụ {t['tru']}: {t['can_chi']} ({t['hanh_can']}/{t['hanh_chi']}), Thập Thần {t['thap_than_can']}; "
            f"tàng can: {tc}; Trường Sinh: {ts['he_duong_thuan_am_nghich']} (đồng hành: {ts['he_ngu_hanh_dong_hanh']})"
        )
    L.append("\n## Thông căn")
    for tc in P.get("thong_can", []):
        L.append(f"- {tc['can']}: {', '.join(tc['goc']) or 'không có gốc cùng hành'}")
    L.append("\n## Quan hệ nguyên cục")
    for q in P.get("quan_he_nguyen_cuc", []):
        if q.get("quan_he"):
            L.append(f"- {q['giua']}: {'; '.join(q['quan_he'])}")
    if P.get("to_hop_ba_chu"):
        L.append("- Tổ hợp ba chữ: " + "; ".join(P["to_hop_ba_chu"]))
    L.append("\n## Không Vong, Dịch Mã, Điều Hậu")
    L.append(f"- Không Vong ngày (tuần {kv_ngay['tuan']}): {', '.join(kv_ngay['chi'])} -> vào: {', '.join(kv_ngay['chi_nguyen_cuc_roi_vao']) or 'không'}")
    L.append(f"- Không Vong năm (tuần {kv_nam['tuan']}): {', '.join(kv_nam['chi'])} -> vào: {', '.join(kv_nam['chi_nguyen_cuc_roi_vao']) or 'không'}")
    L.append(f"- Dịch Mã: theo năm {dm['theo_chi_nam']}, theo ngày {dm['theo_chi_ngay']} -> có tại: {', '.join(dm['co_trong_nguyen_cuc']) or 'không'}")
    dh = P.get("dieu_hau")
    if dh:
        dh_parts = [
            f"chính: {dh.get('candidate_main', '')}",
            f"phụ: {dh.get('candidate_favorable', '')}",
            f"cần dè chừng: {dh.get('candidate_unfavorable', '')}",
            f"mức nguồn: {dh.get('source_grade', '')}",
        ]
        L.append(f"- Điều Hậu ({dh.get('id', '')}): " + " | ".join(p for p in dh_parts if p.split(": ", 1)[1]))

    L.append("\n## Đại vận (10 chặng)")
    for d in P["dai_van"]:
        tuoi = d["tuoi"].replace("-", " đến ")
        qh = "; ".join(d["quan_he_voi_nguyen_cuc"]) or "ít tương tác nổi bật"
        L.append(f"- {d['thu_tu']}. {d['can_chi']} ({d['thap_than_can']}), {d['tu']} đến {d['den']} (tuổi {tuoi}), tàng can {', '.join(d['tang_can_chi'])}: {qh}")

    L.append("\n## Lưu niên (5 năm) và Lưu nguyệt")
    for y in P["luu_nien"]:
        L.append(f"### Năm {y['nam']}, {y['can_chi']}, {y['tuoi_duong_lich']} tuổi, {y['tuoi_mu']} tuổi mụ")
        L.append(f"- Thập Thần can: {y['thap_than_can']}; tàng can: {', '.join(y['tang_can_chi'])}")
        for tdv in y.get("theo_dai_van", []):
            L.append(f"- Trong Đại vận {tdv['dai_van']}: {'; '.join(tdv['quan_he']) or 'bình hòa'}")
        L.append("| Tháng | Tiết | Can Chi | Từ đến | Thập Thần | Quan hệ |")
        L.append("| --- | --- | --- | --- | --- | --- |")
        for m in y.get("luu_nguyet", []):
            d1_s, m1_s = map(int, m["tu"][:5].split("/"))
            d2_s, m2_s = map(int, m["den"][:5].split("/"))
            tu_den = f"{m['tu'][:5]} đến {m['den'][:5]} (từ ngày {d1_s} tháng {m1_s} đến ngày {d2_s} tháng {m2_s})"
            qh = "; ".join(m["quan_he"]) or "-"
            L.append(f"| {m['thang']} | {m['tiet']} | {m['can_chi']} | {tu_den} | {m['thap_than_can']} | {qh} |")
    return "\n".join(L)


class KeyModelPool:
    def __init__(self, models: list[str]):
        raw = os.environ.get("GEMINI_API_KEYS") or os.environ.get("GEMINI_API_KEY") or ""
        self.keys = [x.strip() for x in raw.replace(";", ",").split(",") if x.strip()]
        if not self.keys:
            raise RuntimeError("Thiếu GEMINI_API_KEYS / GEMINI_API_KEY trong biến môi trường.")
        self.models = models
        self.key_idx = 0
        self.model_cooldown_until: dict[str, float] = {}
        self.model_fail_streak: dict[str, int] = {}

    def available_models(self) -> list[str]:
        now = time.time()
        avail = [m for m in self.models if self.model_cooldown_until.get(m, 0) <= now]
        return avail or list(self.models)

    def mark_ok(self, model: str) -> None:
        self.model_fail_streak[model] = 0

    def mark_temp_fail(self, model: str) -> None:
        n = self.model_fail_streak.get(model, 0) + 1
        self.model_fail_streak[model] = n
        if n >= 2:
            self.model_cooldown_until[model] = time.time() + 90.0


def goi_gemini(
    pool: KeyModelPool,
    system_instruction: str,
    user_input: str,
    cam_list: list[str],
    thinking_level: str = "low",
    max_output_tokens: int = 32768,
) -> tuple[str, dict]:
    """Gọi Interactions API với B4 PII check trước gửi và fallback model/key tự động."""
    kiem_khong_pii(system_instruction + "\n" + user_input, cam_list)
    errors = []
    for model in pool.available_models():
        gc: dict = {"max_output_tokens": max_output_tokens}
        if not model.startswith("gemma"):
            gc["thinking_level"] = thinking_level
        payload = json.dumps(
            {
                "model": model,
                "system_instruction": system_instruction,
                "input": user_input,
                "store": False,
                "generation_config": gc,
            },
            ensure_ascii=False,
        ).encode("utf-8")

        for _ in range(min(3, len(pool.keys))):
            kidx = pool.key_idx
            pool.key_idx = (pool.key_idx + 1) % len(pool.keys)
            req = urllib.request.Request(
                API_URL,
                data=payload,
                headers={
                    "x-goog-api-key": pool.keys[kidx],
                    "Content-Type": "application/json",
                    "Api-Revision": API_REVISION,
                },
                method="POST",
            )
            t0 = time.time()
            timeout_s = 35 if model == "gemini-3.8-flash" else 75
            try:
                with urllib.request.urlopen(req, timeout=timeout_s) as resp:
                    d = json.loads(resp.read().decode("utf-8"))
                ms = round((time.time() - t0) * 1000)
                txts = [
                    c.get("text", "")
                    for s in d.get("steps", [])
                    if s.get("type") == "model_output"
                    for c in s.get("content", [])
                    if c.get("type") == "text"
                ]
                out_txt = _strip_fences("".join(txts))
                if not out_txt.strip():
                    errors.append(f"{model}#k{kidx}: empty output_text (status={d.get('status')})")
                    continue
                pool.mark_ok(model)
                u = d.get("usage") or {}
                meta = {
                    "model": model,
                    "key_idx": kidx,
                    "ms": ms,
                    "input_tokens": int(u.get("total_input_tokens") or 0),
                    "output_tokens": int(u.get("total_output_tokens") or 0),
                    "thought_tokens": int(u.get("total_thought_tokens") or 0),
                    "total_tokens": int(u.get("total_tokens") or 0),
                }
                return out_txt, meta
            except urllib.error.HTTPError as e:
                body = e.read().decode("utf-8", "ignore")[:180]
                errors.append(f"{model}#k{kidx}: HTTP {e.code} {body}")
                if e.code == 429:
                    time.sleep(0.5)
                    continue
                if e.code in (500, 502, 503, 504):
                    pool.mark_temp_fail(model)
                    break
                if e.code == 400 or e.code == 404:
                    pool.model_cooldown_until[model] = time.time() + 3600.0
                    break
            except Exception as e:
                errors.append(f"{model}#k{kidx}: {type(e).__name__}: {str(e)[:120]}")
                pool.mark_temp_fail(model)
                break
    raise RuntimeError("Không gọi được Gemini API: " + " | ".join(errors[:6]))


def _run_py(cmd: list[str]) -> tuple[int, str]:
    r = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.returncode, (r.stdout + "\n" + r.stderr).strip()


def _extract_nen_arg(b1a_txt: str) -> str:
    m = re.search(r"^NEN\s*\|(.*)$", b1a_txt, re.M)
    if not m:
        raise RuntimeError("b1a thiếu dòng NEN")
    fields_map: dict[str, str] = {}
    for p in m.group(1).split("|"):
        mm = re.match(r"^\s*([^:]{1,20}):\s*(.*)$", p)
        if mm:
            fields_map[mm.group(1).strip().lower()] = mm.group(2).strip()
    cach = (re.findall(r"[A-Z]{2}-\d+", fields_map.get("cách", "")) or [""])[0]
    tach = lambda v: [h for h in HANH_CHUAN if h in v]
    dung = tach(fields_map.get("dụng", ""))[:1]
    hi = tach(fields_map.get("hỉ", ""))
    ky = tach(fields_map.get("kỵ", ""))
    return f"cach={cach};dung={','.join(dung)};hi={','.join(hi)};ky={','.join(ky)}"


def _chen_kn(b1a_txt: str, kn_line: str) -> str:
    lines = b1a_txt.splitlines()
    out = []
    inserted = False
    for l in lines:
        out.append(l)
        if l.startswith("NEN ") or l.startswith("NEN|"):
            out.append(kn_line)
            inserted = True
    if not inserted:
        out.append(kn_line)
    return "\n".join(out) + "\n"


def _chuan_hoa_phieu_k(txt: str, pl_dau_txt: str) -> str:
    """Chuẩn hóa nhẹ chip căn cứ A5 và dòng D3 trên đầu ra K1..K9 mà không đổi ý nghĩa."""
    p_map: dict[str, str] = {}
    for line in pl_dau_txt.splitlines():
        mp = re.match(r"^(P\d+)\s*\|", line.strip())
        if mp:
            mt = re.search(r"từ:\s*([^|]+)$", line)
            if mt:
                anchors = [x.strip() for x in mt.group(1).split(",") if re.fullmatch(r"(?:NC|C\d+|NEN)", x.strip())]
                c_anchors = [a for a in anchors if a.startswith("C")] + [a for a in anchors if not a.startswith("C")]
                if c_anchors:
                    p_map[mp.group(1)] = c_anchors[0]

    code_only_re = re.compile(r"^(CC2-\d{2}|[A-Z]{1,3}-\d{1,2}|T[1-6]|K1)$")
    p_chip_re = re.compile(r"^(P\d+)(\s*\((?:CC2-\d{2}|[A-Z]{1,3}-\d{1,2}|T[1-6]|K1)\))?$")

    out_lines = []
    for line in txt.splitlines():
        s = line.strip()
        if re.match(r"^D3\s*\|", s):
            parts = [p.strip() for p in line.split("|")]
            fixed_parts = [parts[0]]
            for p in parts[1:]:
                if ":" in p or not fixed_parts:
                    fixed_parts.append(p)
                elif p:
                    fixed_parts[-1] = fixed_parts[-1] + ", " + p
            line = " | ".join(fixed_parts)
        elif re.match(r"^(?:K\d+\.\d+|T5|H7)\s*\|", s):
            parts = line.split("|")
            new_parts = []
            for p in parts:
                mp_cc = re.match(r"^(\s*căn cứ:\s*)(.+?)(\s*)$", p)
                if mp_cc:
                    prefix, cc_val, suffix = mp_cc.groups()
                    raw_chips = [c.strip() for c in cc_val.split(";") if c.strip()]
                    anchors: list[str] = []
                    orphan_codes: list[str] = []
                    for ch in raw_chips:
                        m_p = p_chip_re.match(ch)
                        if m_p:
                            rep = p_map.get(m_p.group(1), "NC")
                            ch = rep + (m_p.group(2) or "")
                        if code_only_re.match(ch):
                            orphan_codes.append(ch)
                        elif ch not in anchors:
                            anchors.append(ch)
                    if orphan_codes:
                        if not anchors:
                            anchors = ["NEN"]
                        for idx_o, code in enumerate(orphan_codes):
                            target_idx = next(
                                (i for i, a in enumerate(anchors) if "(" not in a),
                                idx_o % len(anchors),
                            )
                            if f"({code})" not in anchors[target_idx]:
                                anchors[target_idx] = f"{anchors[target_idx]} ({code})"
                    p = f"{prefix}{'; '.join(anchors)}{suffix}"
                new_parts.append(p)
            line = "|".join(new_parts)
        out_lines.append(line)
    return "\n".join(out_lines)


def _chuan_hoa_bai_chuong(txt: str) -> str:
    """Chuẩn hóa nhẹ gạch nối trong bảng Markdown và dấu gạch dài trong văn xuôi để tránh viết lại cả chương vì lỗi nhỏ."""
    out = []
    for line in txt.splitlines():
        s = line.strip()
        if s.startswith("|") and not re.fullmatch(r"\|\s*[-:|\s]+\|", s):
            line = re.sub(r"(\d{1,2}/\d{4}|\d{4}|\d{1,3})\s*[-–—]\s*(\d{1,2}/\d{4}|\d{4}|\d{1,3})", r"\1 đến \2", line)
            line = line.replace("—", ",").replace("–", " đến ")
        elif not s.startswith("#"):
            line = re.sub(r"\s*[—–]\s*", ", ", line)
        out.append(line)
    return "\n".join(out)


def _tom_tat_chuong_truoc(buoc_dir: Path, s: int) -> str:
    """Rút 1 câu mở đầu gọn của các chương đã viết trước (1..s-1) để giữ mạch liền và tránh lặp ý/cảnh."""
    lines = []
    for i in range(1, s):
        p = buoc_dir / f"c{i:02d}.md"
        if not p.exists():
            continue
        raw = p.read_text(encoding="utf-8")
        paras = [
            re.sub(r"\s*<!--.*?-->", "", ln).strip()
            for ln in raw.splitlines()
            if ln.strip() and not ln.startswith("#") and not ln.strip().startswith("|")
        ]
        if paras:
            first_sent = re.split(r"(?<=[.!?])\s+", paras[0])[0][:180]
            lines.append(f"- Ch.{i}: {first_sent}")
    if not lines:
        return ""
    return "## MẠCH CÁC CHƯƠNG ĐÃ VIẾT TRƯỚC (GIỮ LIỀN MẠCH, KHÔNG LẶP CẢNH VÀ KHUNG CÂU)\n" + "\n".join(lines)


def _goi_y_rieng_chuong(pl_c: str, s: int, P: dict) -> str:
    """Tạo nhắc việc cụ thể cho từng chương c01..c10 từ phiếu luận và phiếu lá số."""
    if 1 <= s <= 9:
        rieng_lines = []
        for l in pl_c.splitlines():
            if re.match(rf"^K{s}\.\d+\s*\|\s*Riêng\s*\|", l.strip(), re.I):
                ml = re.search(r"lời:\s*([^|]+)", l)
                if ml:
                    rieng_lines.append(f"- {l.split('|')[0].strip()}: {ml.group(1).strip()}")
        extra = []
        if rieng_lines:
            extra.append("## KẾT LUẬN RIÊNG BẮT BUỘC PHẢI ĐƯA ĐỦ Ý VÀO BÀI\n" + "\n".join(rieng_lines))
        if s == 5:
            t5 = next((l.strip() for l in pl_c.splitlines() if l.strip().startswith("T5 |")), "")
            if t5:
                extra.append(
                    f"## LƯU Ý CHƯƠNG 5\n{t5}\n"
                    "- Giữ đúng khoảng năm trong T5; CẤM dùng cụm 'năm cưới', 'năm kết hôn', 'năm chia tay', 'năm ly hôn'.\n"
                    "- Câu cuối cùng của chương BẮT BUỘC đặt từ 'kể' hoặc 'chia sẻ' ĐỨNG TRƯỚC 'mốc'/'năm', ví dụ: 'Để lần sau đối chiếu chắc hơn, bạn hãy chia sẻ lại một mốc thật như năm gặp người yêu, năm chia tay hay năm về sống chung.'"
                )
        if s == 7:
            h7 = next((l.strip() for l in pl_c.splitlines() if l.strip().startswith("H7 |")), "")
            extra.append(
                f"## LƯU Ý CHƯƠNG 7\n{h7}\n"
                "Không khen tốt/ổn định/khỏe mạnh mà thiếu lời khuyên cho các hệ ghi ở H7.\n"
                "Bắt buộc kết chương bằng đúng nguyên văn câu:\n"
                "Phần này nói về xu hướng thể trạng theo lá số, không thay cho việc khám và tư vấn của bác sĩ."
            )
        return "\n\n".join(extra)
    nam_headers = "\n".join(
        f"- `### Năm {y['nam']}, {y['can_chi']}, {y['tuoi_duong_lich']} tuổi, {y['tuoi_mu']} tuổi mụ`"
        for y in P.get("luu_nien", [])
    )
    dv_rows = "\n".join(
        f"- `{d['tu']} đến {d['den']} | {d['tuoi'].replace('-', ' đến ')} | {d['can_chi']}`"
        for d in P.get("dai_van", [])
    )
    return (
        "## RÀNG BUỘC CỨNG CHƯƠNG 10\n"
        f"- `## Bảng tóm tắt các đại vận` dùng bảng Markdown chép ĐÚNG từng chữ 3 cột đầu sau (tuyệt đối không viết gạch nối `-` hay `–` trong bất kỳ ô bảng nào):\n{dv_rows}\n"
        "- `## Diễn giải từng năm` phải dùng đúng 5 tiêu đề nguyên văn sau:\n"
        f"{nam_headers}\n"
        "- Mỗi năm viết sắc gọn khoảng 100–170 từ (tối thiểu >= 100 từ), tập trung vào tương tác Can–Chi năm với trụ thật trong nguyên cục; chỉ nêu mốc Lưu Nguyệt khi thật sự nổi bật (nếu nêu ngày tháng thì chép đúng bảng Lưu Nguyệt).\n"
        "- `## Tổng kết` bắt buộc đánh số từ `1.` đến `5.` đủ 5 nguyên tắc hành động."
    )


def _kiem_tam_b1b(b1b_txt: str, pl_dau_txt: str, P: dict) -> str | None:
    """Kiểm đầy đủ Chương 1-5 của b1b tại chỗ theo đúng chuẩn kiem_phieu.py."""
    sys.path.insert(0, str(SCRIPTS))
    from kiem_phieu import la_chip_a5, words, giong, fields, tim_dai_tra, CAN, CHI, QH, DO_CHAC_HOP_LE, SO_K

    DB = json.loads((ROOT / "knowledge" / "co_so_the.json").read_text(encoding="utf-8"))
    do_chac = {c["ma"]: c["do_chac"] for c in DB["the"]}
    ma_van = {v["ma"] for v in DB["van"]}
    ma_c = set(re.findall(r"^(C\d+)\s*\|", pl_dau_txt, re.M))

    chu = set()
    for t in P["tu_tru"]:
        chu.update([t["can"], t["chi"]] + [h["can"] for h in t["tang_can"]])
    for d in P["dai_van"]:
        chu.update(d["can_chi"].split())
        chu.update(x.split(" (")[0] for x in d["tang_can_chi"])
    for y in P["luu_nien"]:
        chu.update(y["can_chi"].split())
        chu.update(x.split(" (")[0] for x in y["tang_can_chi"])
    kho_qh = json.dumps(P, ensure_ascii=False)
    ban = {k: v for k, v in P.items() if k != "luu_nien"}
    ban["luu_nien"] = [{k: v for k, v in y.items() if k != "luu_nguyet"} for y in P["luu_nien"]]
    t_qh = json.dumps([ban.get("quan_he_nguyen_cuc"), ban.get("to_hop_ba_chu"), ban.get("dai_van"), ban["luu_nien"]], ensure_ascii=False)
    chu.update(c for c in CAN + CHI if re.search(r"(?<![A-Za-zÀ-ỹ])" + c + r"(?![A-Za-zÀ-ỹ])", t_qh))

    sec = {}
    cur = None
    for l in b1b_txt.split("\n"):
        m = re.match(r"^##\s+(.*)$", l)
        if m:
            cur = m.group(1).strip()
            sec[cur] = []
        elif cur is not None and l.strip():
            sec[cur].append(l.strip())

    errs = []
    tat_ca = []
    tong_chip, chip_chuan, chip_la = 0, 0, []
    the_re = re.compile(r"\b(CC2-\d{2}|[A-Z]{1,2}-\d{1,2})\b")
    bang_kiem_c1 = []

    for k in range(1, 6):
        dong = [l for key, v in sec.items() if re.match(rf"^Chương {k}(\D|$)", key) for l in v]
        if not dong:
            errs.append(f"Thiếu '## Chương {k}'.")
            continue
        k_lines = [l for l in dong if re.match(rf"^K{k}\.\d+\s*\|", l)]
        if len(k_lines) < SO_K.get(k, 4):
            errs.append(f"Chương {k} mới có {len(k_lines)} kết luận, cần tối thiểu {SO_K.get(k, 4)}.")
        rieng = 0
        the_chuong = []
        for idx, l in enumerate(k_lines):
            parts = [p.strip() for p in l.split("|")]
            ma = parts[0]
            muc_raw = parts[1] if len(parts) > 1 else ""
            muc = muc_raw.lower()
            if muc not in ("riêng", "nhóm"):
                errs.append(f"{ma}: cột thứ hai đang ghi '{muc_raw}', phải đổi thành 'Riêng' hoặc 'Nhóm' (cấm viết 'Chung').")
            if muc == "riêng":
                rieng += 1
            if idx == 0 and muc != "riêng":
                errs.append(f"{ma}: kết luận đầu chương phải là Riêng.")
            f = fields(parts[2:])
            for req_f in ("lời", "căn cứ", "cảnh", "điều kiện", "độ chắc"):
                if not f.get(req_f):
                    errs.append(f"{ma}: thiếu trường '{req_f}:'.")
            ly_ = f.get("lý") or f.get("ly") or ""
            if len(words(ly_)) < 8 or re.fullmatch(r"[\s,;C\d]+", ly_):
                errs.append(f"{ma}: 'lý:' quá ngắn ({len(words(ly_))} từ, cần >= 8 từ).")
            dc_ = (f.get("độ chắc") or "").strip()
            if dc_ and dc_ not in DO_CHAC_HOP_LE:
                errs.append(f"{ma}: độ chắc '{dc_}' không hợp lệ (chỉ dùng: nói thẳng, nói kèm điều kiện, xu hướng).")
            loi_ = f.get("lời", "")
            if loi_ and len(words(loi_)) < 10:
                errs.append(f"{ma}: lời kết luận quá ngắn ({len(words(loi_))} từ).")
            for g in tim_dai_tra(loi_):
                errs.append(f"{ma}: lời có cụm đại trà '{g}' — hãy diễn đạt cụ thể theo hành vi của lá số.")
            canh = f.get("cảnh", "")
            if canh and len(words(canh)) < 12:
                errs.append(f"{ma}: cảnh quá ngắn ({len(words(canh))} từ, cần >= 12 từ).")
            cc = f.get("căn cứ", "")
            if cc:
                for c_ref in set(re.findall(r"C\d+", cc)) - ma_c:
                    errs.append(f"{ma}: trỏ {c_ref} nhưng không có cơ chế này.")
                for c in CAN + CHI:
                    if re.search(r"(?<![A-Za-zÀ-ỹ])" + c + r"(?![A-Za-zÀ-ỹ])", cc) and c not in chu:
                        errs.append(f"{ma}: căn cứ nhắc {c} không có trong lá số.")
                for m_qh in re.finditer(r"(%s)\s+(%s)\s+(%s)" % ("|".join(CHI), "|".join(QH), "|".join(CHI)), cc):
                    x, q, y = m_qh.groups()
                    if f"{x} {q} {y}" not in kho_qh and f"{y} {q} {x}" not in kho_qh:
                        errs.append(f"{ma}: quan hệ '{x} {q} {y}' không có nguyên văn trong Phiếu lá số (chép đúng tên quan hệ trong phiếu).")
                for c_the in the_re.findall(cc):
                    if c_the not in do_chac and c_the not in ma_van:
                        errs.append(f"{ma}: mã thẻ {c_the} không có trong THE_R12.md.")
                    else:
                        the_chuong.append(c_the)
                        if "không ủng hộ" in do_chac.get(c_the, "") and "nói thẳng" in dc_.lower():
                            errs.append(f"{ma}: thẻ {c_the} có độ chắc kiểm không ủng hộ nên cấm ghi 'nói thẳng'.")
                if k == 1:
                    bang_kiem_c1.extend(re.findall(r"\b(TT-02|T[1-6]|K1)\b", cc))
                for chip in [x.strip() for x in cc.split(";") if x.strip()]:
                    tong_chip += 1
                    if la_chip_a5(chip, kho_qh):
                        chip_chuan += 1
                    else:
                        chip_la.append(f"{ma}: '{chip}'")
            tat_ca.append((ma, loi_, canh))
        if k_lines and rieng * 2 < len(k_lines):
            errs.append(f"Chương {k}: {rieng}/{len(k_lines)} ở mức Riêng, cần >= một nửa.")
        if not the_chuong:
            errs.append(f"Chương {k}: chưa trỏ tới mã thẻ nào trong THE_R12.md.")

    if "TT-02 có hiệu lực" in pl_dau_txt and not bang_kiem_c1:
        errs.append("KN cho biết TT-02 có hiệu lực: Chương 1 bắt buộc có ít nhất 1 chip trỏ TT-02 hoặc T1..T6 / K1.")
    if tong_chip and (chip_chuan / tong_chip) < 0.85:
        errs.append(f"Chip chuẩn A5 chỉ đạt {chip_chuan}/{tong_chip} (< 85%). Không viết mã thẻ đứng rời hay '<Chi> (cung)'; hãy gắn mỏ neo như 'Canh ngày (TT-02)'. Các chip sai: {'; '.join(chip_la[:8])}")

    for i in range(len(tat_ca)):
        for j in range(i + 1, len(tat_ca)):
            if tat_ca[i][2] and tat_ca[j][2] and giong(tat_ca[i][2], tat_ca[j][2]) > 0.5:
                errs.append(f"Cảnh của {tat_ca[i][0]} và {tat_ca[j][0]} gần trùng nhau.")

    c3_dong = [l for key, v in sec.items() if re.match(r"^Chương 3(\D|$)", key) for l in v]
    d3 = next((l for l in c3_dong if re.match(r"^D3\s*\|", l)), None)
    if not d3:
        errs.append("Chương 3 thiếu dòng D3.")
    else:
        f3 = fields([p.strip() for p in d3.split("|")[1:]])
        for req3 in ("trục", "môi trường hợp", "môi trường khó", "sản phẩm", "không gian", "quan hệ", "tự chủ", "hình thức"):
            if not f3.get(req3):
                errs.append(f"D3 thiếu '{req3}:'.")
        if not (f3.get("cách làm") or f3.get("nhịp")):
            errs.append("D3 thiếu 'cách làm:'.")

    c5_dong = [l for key, v in sec.items() if re.match(r"^Chương 5(\D|$)", key) for l in v]
    t5 = next((l for l in c5_dong if re.match(r"^T5\s*\|", l)), None)
    if not t5:
        errs.append("Chương 5 thiếu dòng T5.")
    else:
        f5 = fields([p.strip() for p in t5.split("|")[1:]])
        for req5 in ("khoảng năm", "chữ người yêu", "vận", "căn cứ"):
            if not f5.get(req5):
                errs.append(f"T5 thiếu '{req5}:'.")
        ys = [int(x) for x in re.findall(r"(\d{4})", f5.get("khoảng năm", ""))]
        nams = [y["nam"] for y in P["luu_nien"]]
        if ys and (min(ys) < min(nams) or max(ys) > max(nams) or max(ys) - min(ys) > 2):
            errs.append(f"T5 khoảng năm {f5.get('khoảng năm')} ngoài khung {min(nams)}-{max(nams)} hoặc dài quá 3 năm.")
    if any(re.search(r"năm (\d{4} )?(cưới|kết hôn|chia tay|ly hôn)", l.lower()) for l in b1b_txt.splitlines()):
        errs.append("Cấm dùng 'năm cưới/kết hôn/chia tay/ly hôn' trong Chương 5.")

    return "\n".join(f"- {e}" for e in errs) if errs else None


def _loc_phieu_cho_chuong(pl_txt: str, k: int) -> str:
    sections = re.split(r"(?m)^(?=##\s+)", pl_txt)
    giu = ("## Nền", "## Cấu trúc lá số", "## Cơ chế", "## Chân dung riêng", "## Sổ ý")
    muc_rieng = "## Thời vận" if k == 10 else f"## Chương {k}"
    out = []
    for s in sections:
        h = s.lstrip().splitlines()[0] if s.strip() else ""
        if any(h.startswith(g) for g in giu) or h.startswith(muc_rieng):
            out.append(s.strip())
    return "\n\n".join(out)


def _loc_nam_luu_nien_phieu_ai(phieu_ai: str) -> str:
    """Lấy phần Tóm tắt + Đại vận + Lưu niên/Lưu nguyệt gọn cho Chương 10."""
    return phieu_ai


def chay_ho_so(
    P: dict,
    out_dir: Path,
    models: list[str],
    tiep: bool = True,
    buoc_chi_dinh: str = "all",
    ten_ds: list[str] | None = None,
    noi_ds: list[str] | None = None,
) -> dict:
    out_dir.mkdir(parents=True, exist_ok=True)
    buoc_dir = out_dir / "buoc"
    buoc_dir.mkdir(parents=True, exist_ok=True)

    phieu_json_path = out_dir / "phieu.json"
    phieu_json_path.write_text(json.dumps(P, ensure_ascii=False, indent=1), encoding="utf-8")
    dau_bai_path = out_dir / "dau_bai.md"
    dau_bai_path.write_text(tao_dau_bai(P), encoding="utf-8")

    phieu_ai = an_danh_phieu(P)
    (buoc_dir / "phieu_ai.md").write_text(phieu_ai, encoding="utf-8")
    cam_list = _tach_chuoi_cam(P, ten_ds, noi_ds)

    manifest = json.loads((PROMPTS / "MANIFEST_BUOC.json").read_text(encoding="utf-8"))
    sys_chung = (PROMPTS / "he_thong_chung.md").read_text(encoding="utf-8")
    pool = KeyModelPool(models)
    log_path = out_dir / "nhat_ky_api.jsonl"
    td_path = out_dir / "tien_do.json"

    chuong_status = [{"so": s, "ten": ten, "trang_thai": "cho"} for s, ten, _ in CHUONG_TEN]
    for s in range(1, 11):
        if tiep and (buoc_dir / f"c{s:02d}.ok").exists() and (buoc_dir / f"c{s:02d}.md").exists():
            chuong_status[s - 1]["trang_thai"] = "xong"

    def ghi_tien_do(trang_thai: str, buoc_cur: str, loi_msg: str | None = None):
        xong_n = sum(1 for x in chuong_status if x["trang_thai"] == "xong")
        payload = {
            "trang_thai": trang_thai,
            "tien_do": {
                "xong": xong_n,
                "tong": 10,
                "buoc": buoc_cur,
                "cap_nhat": _iso_now(),
                "chuong": chuong_status,
            },
        }
        if loi_msg:
            payload["loi"] = loi_msg
        _atomic_write_json(td_path, payload)

    def ghi_log(rec: dict):
        with open(log_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")

    def doc_tri_thuc(buoc_id: str) -> str:
        cfg = manifest["buoc"][buoc_id]
        parts = []
        for rel in cfg.get("tri_thuc", []):
            t = (ROOT / rel).read_text(encoding="utf-8")
            t = t.replace(
                "Nữ mệnh sinh 07 giờ 20 ngày 12/08/1994, nơi sinh Đà Nẵng",
                "<Giới tính> sinh <hh> giờ <mm> ngày <dd/mm/yyyy>, nơi sinh <địa danh>",
            )
            parts.append(t)
        if cfg.get("the_muc"):
            parts.append(_doc_the_muc(cfg["the_muc"]))
        return "\n\n---\n\n".join(parts)

    def muon_chay(id_buoc: str) -> bool:
        return buoc_chi_dinh == "all" or buoc_chi_dinh == id_buoc

    t_start = time.time()
    try:
        # Chạy Phiếu máy bước 1
        may_b1_json = buoc_dir / "phieu_may_b1.json"
        may_b1_md = buoc_dir / "phieu_may_b1_ai.md"
        if not (tiep and may_b1_json.exists() and may_b1_md.exists()):
            rc, out = _run_py([sys.executable, str(SCRIPTS / "phieu_may.py"), "--phieu", str(phieu_json_path), "--luu", str(may_b1_json), "--ra", str(may_b1_md)])
            if rc != 0:
                raise RuntimeError(f"phieu_may bước 1 lỗi: {out}")
        may_b1_txt = may_b1_md.read_text(encoding="utf-8")

        # Bước b1a
        b1a_path = buoc_dir / "b1a.md"
        b1a_ok = buoc_dir / "b1a.ok"
        if muon_chay("b1a") and not (tiep and b1a_ok.exists() and b1a_path.exists()):
            ghi_tien_do("dang", "b1a")
            cfg = manifest["buoc"]["b1a"]
            sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + "\n\n## TRI THỨC BƯỚC 1A\n" + doc_tri_thuc("b1a")
            fb = ""
            for att in range(1, 5):
                uin = f"## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}\n\n## PHIẾU MÁY BƯỚC 1\n{may_b1_txt}"
                if fb:
                    prev_b1a = b1a_path.read_text(encoding="utf-8") if b1a_path.exists() else ""
                    uin += f"\n\n## BẢN NHÁP TRƯỚC\n{prev_b1a}\n\n## LỖI LẦN TRƯỚC CẦN SỬA NGAY\n{fb}\nTrả về trọn vẹn lại # PHIẾU LUẬN từ ## Nền đến hết ## Chân dung riêng đã sửa."
                txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                b1a_path.write_text(txt + "\n", encoding="utf-8")
                rc, kout = _run_py([sys.executable, str(SCRIPTS / "kiem_phieu.py"), str(b1a_path), "--phieu", str(phieu_json_path), "--may", str(may_b1_json), "--buoc", "nen"])
                ghi_log({"buoc": "b1a", "attempt": att, "pass_cong": rc == 0, "kiem_b4": True, **meta})
                if rc == 0:
                    b1a_ok.write_text("ok", encoding="utf-8")
                    break
                fb = kout
            else:
                raise RuntimeError(f"b1a không qua kiểm sau 4 lượt:\n{fb}")

        # Chạy Phiếu máy bước 2 với NEN đã khóa + tạo phieu_luan_dau.md
        may_b2_json = out_dir / "phieu_may.json"
        may_b2_md = buoc_dir / "phieu_may_b2_ai.md"
        pl_dau_path = buoc_dir / "phieu_luan_dau.md"
        if not (tiep and may_b2_json.exists() and pl_dau_path.exists()):
            nen_arg = _extract_nen_arg(b1a_path.read_text(encoding="utf-8"))
            rc, out = _run_py([sys.executable, str(SCRIPTS / "phieu_may.py"), "--phieu", str(phieu_json_path), "--nen", nen_arg, "--luu", str(may_b2_json), "--ra", str(may_b2_md)])
            if rc != 0:
                raise RuntimeError(f"phieu_may bước 2 lỗi: {out}")
            sys.path.insert(0, str(SCRIPTS))
            from phieu_may import dong_kn
            kn_line = dong_kn(json.loads(may_b2_json.read_text(encoding="utf-8")))
            pl_dau_path.write_text(_chen_kn(b1a_path.read_text(encoding="utf-8"), kn_line), encoding="utf-8")
        may_b2_txt = may_b2_md.read_text(encoding="utf-8")
        pl_dau_txt = pl_dau_path.read_text(encoding="utf-8")

        # Bước b1b (Chương 1..5)
        b1b_path = buoc_dir / "b1b.md"
        b1b_ok = buoc_dir / "b1b.ok"
        if muon_chay("b1b") and not (tiep and b1b_ok.exists() and b1b_path.exists()):
            ghi_tien_do("dang", "b1b")
            cfg = manifest["buoc"]["b1b"]
            sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + "\n\n## TRI THỨC BƯỚC 1B\n" + doc_tri_thuc("b1b")
            fb = ""
            for att in range(1, 5):
                uin = f"## PHẦN ĐẦU PHIẾU LUẬN ĐÃ KHÓA\n{pl_dau_txt}\n\n## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}\n\n## PHIẾU MÁY BƯỚC 2\n{may_b2_txt}"
                if fb:
                    prev_b1b = b1b_path.read_text(encoding="utf-8") if b1b_path.exists() else ""
                    uin += f"\n\n## BẢN NHÁP TRƯỚC\n{prev_b1b}\n\n## LỖI LẦN TRƯỚC CẦN SỬA NGAY\n{fb}\nTrả về trọn vẹn lại từ ## Chương 1 đến hết ## Chương 5."
                txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                txt = _chuan_hoa_phieu_k(txt, pl_dau_txt)
                err_b1b = _kiem_tam_b1b(txt, pl_dau_txt, P)
                ghi_log({"buoc": "b1b", "attempt": att, "pass_cong": err_b1b is None, "kiem_b4": True, **meta})
                b1b_path.write_text(txt + "\n", encoding="utf-8")
                if err_b1b is None:
                    b1b_ok.write_text("ok", encoding="utf-8")
                    break
                fb = err_b1b
            else:
                raise RuntimeError(f"b1b không qua kiểm sơ bộ sau 4 lượt:\n{fb}")

        # Bước b1c (Chương 6..9, Sổ ý, Thời vận) + kiểm trọn phieu_luan.md bằng kiem_phieu.py
        b1c_path = buoc_dir / "b1c.md"
        pl_path = out_dir / "phieu_luan.md"
        pl_ok = buoc_dir / "phieu_luan.ok"
        if muon_chay("b1c") and not (tiep and pl_ok.exists() and pl_path.exists()):
            ghi_tien_do("dang", "b1c")
            cfg = manifest["buoc"]["b1c"]
            sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + "\n\n## TRI THỨC BƯỚC 1C\n" + doc_tri_thuc("b1c")
            b1b_txt = b1b_path.read_text(encoding="utf-8")
            fb = ""
            for att in range(1, 5):
                uin = f"## PHẦN ĐẦU VÀ CHƯƠNG 1-5 ĐÃ KHÓA\n{pl_dau_txt}\n\n{b1b_txt}\n\n## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}\n\n## PHIẾU MÁY BƯỚC 2\n{may_b2_txt}"
                if fb:
                    prev_b1c = b1c_path.read_text(encoding="utf-8") if b1c_path.exists() else ""
                    uin += f"\n\n## BẢN NHÁP CHƯƠNG 6-VẬN TRƯỚC\n{prev_b1c}\n\n## LỖI KIỂM PHIẾU CẦN SỬA\n{fb}\nLưu ý: nếu lỗi nhắc thiếu thẻ mã ở Chương 1..5 hoặc thiếu tổng 8 mã thẻ, bổ sung mã thẻ đúng vào Chương 6..9 hoặc sửa lại các phần Chương 6..9, Sổ ý, Thời vận rồi xuất lại từ ## Chương 6 đến hết ## Thời vận."
                txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                txt = _chuan_hoa_phieu_k(txt, pl_dau_txt)
                b1c_path.write_text(txt + "\n", encoding="utf-8")
                pl_path.write_text(pl_dau_txt.strip() + "\n\n" + b1b_txt.strip() + "\n\n" + txt.strip() + "\n", encoding="utf-8")
                rc, kout = _run_py([sys.executable, str(SCRIPTS / "kiem_phieu.py"), str(pl_path), "--phieu", str(phieu_json_path), "--may", str(may_b2_json)])
                ghi_log({"buoc": "b1c", "attempt": att, "pass_cong": rc == 0, "kiem_b4": True, **meta})
                if rc == 0:
                    pl_ok.write_text("ok", encoding="utf-8")
                    break
                # Nếu có lỗi rõ ràng thuộc Chương 1-5 (K1..K5, D3, T5, TT-02), sửa nhanh b1b trước khi vòng sau
                lines_err = [l for l in kout.splitlines() if l.startswith("- ")]
                err_c15 = [l for l in lines_err if re.search(r"\b(K[1-5]\.|Chương [1-5]\b|D3:|T5:|TT-02\b)", l)]
                if err_c15:
                    cfg_b = manifest["buoc"]["b1b"]
                    sys_b = sys_chung + "\n\n" + (PROMPTS / cfg_b["prompt"]).read_text(encoding="utf-8") + "\n\n## TRI THỨC BƯỚC 1B\n" + doc_tri_thuc("b1b")
                    uin_b = f"## PHẦN ĐẦU PHIẾU LUẬN ĐÃ KHÓA\n{pl_dau_txt}\n\n## BẢN NHÁP CHƯƠNG 1-5 HIỆN TẠI\n{b1b_txt}\n\n## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}\n\n## PHIẾU MÁY BƯỚC 2\n{may_b2_txt}\n\n## CẦN SỬA CÁC LỖI SAU Ở CHƯƠNG 1-5\n" + "\n".join(err_c15)
                    b1b_txt, meta_b = goi_gemini(pool, sys_b, uin_b, cam_list, cfg_b["thinking_level"], cfg_b["max_output_tokens"])
                    b1b_txt = _chuan_hoa_phieu_k(b1b_txt, pl_dau_txt)
                    b1b_path.write_text(b1b_txt + "\n", encoding="utf-8")
                    ghi_log({"buoc": "b1b_fix", "attempt": att, "pass_cong": True, "kiem_b4": True, **meta_b})
                    pl_path.write_text(pl_dau_txt.strip() + "\n\n" + b1b_txt.strip() + "\n\n" + txt.strip() + "\n", encoding="utf-8")
                    rc2, kout2 = _run_py([sys.executable, str(SCRIPTS / "kiem_phieu.py"), str(pl_path), "--phieu", str(phieu_json_path), "--may", str(may_b2_json)])
                    if rc2 == 0:
                        pl_ok.write_text("ok", encoding="utf-8")
                        break
                    fb = kout2
                else:
                    fb = kout
            else:
                raise RuntimeError(f"kiem_phieu chưa ĐẠT sau 4 lượt:\n{fb}")

        pl_txt = pl_path.read_text(encoding="utf-8")

        # Viết từng chương c01..c10
        for s, ten, tieu_muc in CHUONG_TEN:
            bid = f"c{s:02d}"
            c_path = buoc_dir / f"{bid}.md"
            c_ok = buoc_dir / f"{bid}.ok"
            if not muon_chay(bid):
                continue
            if tiep and c_ok.exists() and c_path.exists():
                chuong_status[s - 1]["trang_thai"] = "xong"
                continue
            chuong_status[s - 1]["trang_thai"] = "dang"
            ghi_tien_do("dang", bid)
            cfg = manifest["buoc"][bid]
            sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + f"\n\n## TRI THỨC {bid.upper()}\n" + doc_tri_thuc(bid)
            pl_c = _loc_phieu_cho_chuong(pl_txt, s)
            tm_str = "\n".join(f"- `## {t}`" for t in tieu_muc) if tieu_muc else "(Không có tiểu mục ##, viết văn xuôi liền mạch)"
            goi_y_c = _goi_y_rieng_chuong(pl_c, s, P)
            mach_truoc = _tom_tat_chuong_truoc(buoc_dir, s)
            fb = ""
            for att in range(1, 4):
                if s <= 9:
                    uin = (
                        f"## NHIỆM VỤ\nViết trọn vẹn **# Chương {s}. {ten}**.\n"
                        f"Các tiểu mục bắt buộc:\n{tm_str}\n\n"
                        f"{goi_y_c}\n\n"
                        + (f"{mach_truoc}\n\n" if mach_truoc else "")
                        + f"## PHIẾU LUẬN LIÊN QUAN\n{pl_c}"
                    )
                else:
                    uin = (
                        f"## NHIỆM VỤ\nViết trọn vẹn **# Chương 10. {ten}**.\n\n"
                        f"{goi_y_c}\n\n"
                        + (f"{mach_truoc}\n\n" if mach_truoc else "")
                        + f"## PHIẾU LUẬN (MỤC NỀN & THỜI VẬN)\n{pl_c}\n\n"
                        f"## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}"
                    )
                if fb:
                    uin += f"\n\n## BẢN NHÁP TRƯỚC\n{c_path.read_text(encoding='utf-8') if c_path.exists() else ''}\n\n## LỖI CẦN SỬA NGAY THEO SCRIPT\n{fb}\nTrả về trọn vẹn lại toàn bộ # Chương {s}. {ten} đã sửa sạch lỗi."
                txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                txt = _chuan_hoa_bai_chuong(txt)
                c_path.write_text(txt.strip() + "\n", encoding="utf-8")
                rc, kout = _run_py([sys.executable, str(SCRIPTS / "kiem_bai.py"), str(c_path), "--phieu", str(phieu_json_path), "--phieu-luan", str(pl_path), "--chuong", str(s)])
                ghi_log({"buoc": bid, "attempt": att, "pass_cong": rc == 0, "kiem_b4": True, **meta})
                if rc == 0:
                    c_ok.write_text("ok", encoding="utf-8")
                    chuong_status[s - 1]["trang_thai"] = "xong"
                    ghi_tien_do("dang", bid)
                    break
                fb = kout
            else:
                raise RuntimeError(f"{bid} không qua kiem_bai --chuong {s} sau 3 lượt:\n{fb}")

        # Bước b3: Tóm tắt tổng quan
        b3_path = buoc_dir / "b3_tom_tat.md"
        b3_ok = buoc_dir / "b3.ok"
        if muon_chay("b3") and not (tiep and b3_ok.exists() and b3_path.exists()):
            ghi_tien_do("dang", "b3")
            cfg = manifest["buoc"]["b3"]
            sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + "\n\n## TRI THỨC BƯỚC 3\n" + doc_tri_thuc("b3")
            pl_tong = _loc_phieu_cho_chuong(pl_txt, 10)
            mach_10 = _tom_tat_chuong_truoc(buoc_dir, 11)
            fb = ""
            for att in range(1, 4):
                uin = f"## PHIẾU LUẬN (NỀN, CƠ CHẾ, CHÂN DUNG, THỜI VẬN)\n{pl_tong}" + (f"\n\n{mach_10}" if mach_10 else "")
                if fb:
                    prev_b3 = b3_path.read_text(encoding="utf-8") if b3_path.exists() else ""
                    uin += f"\n\n## BẢN NHÁP TRƯỚC\n{prev_b3}\n\n## LỖI CẦN SỬA NGAY\n{fb}\nTrả về trọn vẹn lại ## Tóm tắt tổng quan đã sửa."
                txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                txt = _chuan_hoa_bai_chuong(txt)
                b3_path.write_text(txt.strip() + "\n", encoding="utf-8")
                rc, kout = _run_py([sys.executable, str(SCRIPTS / "kiem_bai.py"), str(b3_path), "--chuong", "tom-tat"])
                ghi_log({"buoc": "b3", "attempt": att, "pass_cong": rc == 0, "kiem_b4": True, **meta})
                if rc == 0:
                    b3_ok.write_text("ok", encoding="utf-8")
                    break
                fb = kout
            else:
                raise RuntimeError(f"b3 không qua kiem_bai --chuong tom-tat sau 3 lượt:\n{fb}")

        # Ghép thành bài hoàn chỉnh khi đủ cả 10 chương + Tóm tắt (tự sửa tối đa 2 vòng nếu kiểm toàn bài phát hiện lỗi chéo)
        if buoc_chi_dinh == "all":
            bai_path = out_dir / "bai_luan.md"
            for fix_round in range(3):
                blocks = [dau_bai_path.read_text(encoding="utf-8").strip(), b3_path.read_text(encoding="utf-8").strip()]
                spans = []
                cur_line = 1
                for idx_b, b_txt in enumerate(blocks):
                    n_l = len(b_txt.splitlines())
                    spans.append(("b3" if idx_b == 1 else "dau", cur_line, cur_line + n_l - 1))
                    cur_line += n_l + 1
                for s, _, _ in CHUONG_TEN:
                    c_txt = (buoc_dir / f"c{s:02d}.md").read_text(encoding="utf-8").strip()
                    blocks.append(c_txt)
                    n_l = len(c_txt.splitlines())
                    spans.append((s, cur_line, cur_line + n_l - 1))
                    cur_line += n_l + 1
                bai_path.write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
                rc, kout = _run_py([sys.executable, str(SCRIPTS / "kiem_bai.py"), str(bai_path), "--phieu", str(phieu_json_path), "--phieu-luan", str(pl_path)])
                if rc == 0:
                    break
                if fix_round >= 2:
                    raise RuntimeError(f"Kiểm toàn bài kiem_bai.py chưa ĐẠT sau 2 vòng sửa:\n{kout}")
                # Tìm chương bị lỗi theo số dòng hoặc chữ "Chương X"
                err_lines = [l for l in kout.splitlines() if l.startswith("- ")]
                target_chapters: set[int] = set()
                for el in err_lines:
                    for mc in re.findall(r"Chương (\d+)", el):
                        target_chapters.add(int(mc))
                    for ml in re.findall(r"[Dd]òng(?:\s+bảng)?\s+(\d+)", el):
                        ln = int(ml)
                        for tag, a_ln, b_ln in spans:
                            if isinstance(tag, int) and a_ln <= ln <= b_ln:
                                target_chapters.add(tag)
                if not target_chapters:
                    target_chapters = {1}
                for s in sorted(target_chapters):
                    bid = f"c{s:02d}"
                    c_path = buoc_dir / f"{bid}.md"
                    cfg = manifest["buoc"][bid]
                    sys_p = sys_chung + "\n\n" + (PROMPTS / cfg["prompt"]).read_text(encoding="utf-8") + f"\n\n## TRI THỨC {bid.upper()}\n" + doc_tri_thuc(bid)
                    pl_c = _loc_phieu_cho_chuong(pl_txt, s)
                    tieu_muc = CHUONG_TEN[s - 1][2]
                    ten = CHUONG_TEN[s - 1][1]
                    tm_str = "\n".join(f"- `## {t}`" for t in tieu_muc) if tieu_muc else "(Không có tiểu mục ##)"
                    uin = (
                        (f"## NHIỆM VỤ\nSửa # Chương {s}. {ten}.\nCác tiểu mục bắt buộc:\n{tm_str}\n\n## PHIẾU LUẬN LIÊN QUAN\n{pl_c}")
                        if s <= 9
                        else (f"## NHIỆM VỤ\nSửa # Chương 10. {ten}.\n\n## PHIẾU LUẬN\n{pl_c}\n\n## PHIẾU LÁ SỐ (ẨN DANH)\n{phieu_ai}")
                    ) + f"\n\n## BẢN HIỆN TẠI\n{c_path.read_text(encoding='utf-8')}\n\n## LỖI CẦN SỬA\n{kout}\nTrả về trọn vẹn lại # Chương {s}. {ten} đã sửa sạch lỗi."
                    txt, meta = goi_gemini(pool, sys_p, uin, cam_list, cfg["thinking_level"], cfg["max_output_tokens"])
                    txt = _chuan_hoa_bai_chuong(txt)
                    c_path.write_text(txt.strip() + "\n", encoding="utf-8")
                    ghi_log({"buoc": f"{bid}_globalfix", "attempt": fix_round + 1, "pass_cong": True, "kiem_b4": True, **meta})
            ghi_tien_do("xong", "xong")
            return {
                "trang_thai": "xong",
                "nguon": "ai",
                "thoi_gian_s": round(time.time() - t_start, 2),
                "out_dir": str(out_dir),
            }
        return {"trang_thai": "dang", "buoc": buoc_chi_dinh}
    except Exception as e:
        ghi_tien_do("loi", "loi", str(e)[:400])
        raise


def tu_kiem_b4() -> int:
    """Tự kiểm B4: an_danh_phieu sạch PII, kiem_khong_pii chặn rò rỉ, tao_dau_bai qua kiểm."""
    with tempfile.TemporaryDirectory() as td:
        td_p = Path(td)
        p_json = td_p / "phieu.json"
        rc, out = _run_py([
            sys.executable, str(SCRIPTS / "bazi_calc.py"),
            "--ngay", "1994-08-12", "--gio", "07:20", "--gioi", "nu",
            "--nam-xem", "2026", "--json", "--luu", str(p_json),
        ])
        assert rc == 0, f"bazi_calc lỗi: {out}"
        P = json.loads(p_json.read_text(encoding="utf-8"))
        ten_gia, noi_gia = "Nguyễn Thử Nghiệm", "Thành phố Giả Định"
        cam = _tach_chuoi_cam(P, [ten_gia], [noi_gia])
        phieu_ai = an_danh_phieu(P)
        kiem_khong_pii(phieu_ai, cam)
        blocked = False
        for probe in ("1994-08-12", "12/08/1994", "07:20", ten_gia, noi_gia):
            try:
                kiem_khong_pii(phieu_ai + "\n" + probe, cam)
                raise AssertionError(f"Không chặn được {probe}")
            except RuntimeError:
                blocked = True
        assert blocked
        dau_bai = tao_dau_bai(P)
        sys.path.insert(0, str(SCRIPTS))
        from kiem_bai import DONG_DAU_BAI
        low = dau_bai.lower()
        missing = [d for d in DONG_DAU_BAI if d.lower() not in low]
        assert not missing, f"tao_dau_bai thiếu dòng: {missing}"
        print(f"TỰ KIỂM B4 ĐẠT: 0 vết PII trong phieu_ai ({len(phieu_ai)} ký tự), chặn 5/5 probe, đầu bài đủ {len(DONG_DAU_BAI)}/14 hạng mục.")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=f"Điều phối luận Bát Tự tách bước ({VERSION})")
    ap.add_argument("--tu-kiem-b4", action="store_true", help="Chạy tự kiểm ẩn danh B4 không gọi API")
    ap.add_argument("--phieu", help="Đường dẫn phieu.json có sẵn")
    ap.add_argument("--ngay", help="YYYY-MM-DD (nếu chưa có --phieu)")
    ap.add_argument("--gio", default="00:30")
    ap.add_argument("--gioi", choices=["nam", "nu"], default="nam")
    ap.add_argument("--nam-xem", type=int, default=2026)
    ap.add_argument("--am-lich", action="store_true")
    ap.add_argument("--thang-nhuan", action="store_true")
    ap.add_argument("--mien", choices=["bac", "nam"])
    ap.add_argument("--tz", type=float)
    ap.add_argument("--out", help="Thư mục lưu đầu ra và tiến độ")
    ap.add_argument("--models", default="gemini-3.8-flash,gemini-3.5-flash-lite,gemini-3.1-flash-lite")
    ap.add_argument("--buoc", default="all", help="all | b1a | b1b | b1c | c01..c10 | b3")
    ap.add_argument("--tiep", action="store_true", help="Chạy tiếp từ bước chưa hoàn thành")
    ap.add_argument("--ten-kiem", action="append", default=[], help="Tên nhạy cảm để kiểm chặn B4 (không gửi AI)")
    ap.add_argument("--noi-kiem", action="append", default=[], help="Nơi sinh nhạy cảm để kiểm chặn B4 (không gửi AI)")
    a = ap.parse_args(argv)

    if a.tu_kiem_b4:
        return tu_kiem_b4()
    if not a.out:
        ap.error("Cần --out khi không chạy --tu-kiem-b4")
    out_dir = Path(a.out).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    if a.phieu:
        P = json.loads(Path(a.phieu).resolve().read_text(encoding="utf-8"))
    else:
        if not a.ngay:
            ap.error("Cần --phieu hoặc --ngay")
        p_tmp = out_dir / "phieu.json"
        cmd = [sys.executable, str(SCRIPTS / "bazi_calc.py"), "--ngay", a.ngay, "--gio", a.gio, "--gioi", a.gioi, "--nam-xem", str(a.nam_xem), "--json", "--luu", str(p_tmp)]
        if a.am_lich:
            cmd.append("--am-lich")
        if a.thang_nhuan:
            cmd.append("--thang-nhuan")
        if a.mien:
            cmd += ["--mien", a.mien]
        if a.tz is not None:
            cmd += ["--tz", str(a.tz)]
        rc, out = _run_py(cmd)
        if rc != 0:
            raise RuntimeError(f"bazi_calc lỗi: {out}")
        P = json.loads(p_tmp.read_text(encoding="utf-8"))

    models = [x.strip() for x in a.models.split(",") if x.strip()]
    kq = chay_ho_so(P, out_dir, models, tiep=a.tiep, buoc_chi_dinh=a.buoc, ten_ds=a.ten_kiem, noi_ds=a.noi_kiem)
    print(json.dumps(kq, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
