#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""chay_do_wp9.py: Chạy thật đường luận tách bước R12.5 qua Gemini API miễn phí trên 3 lá số giả.

Đáp ứng WP12 Nhóm B (B3) và WP9 (ô 1, ô 2):
  - Tuyệt đối không đụng 3 ca người thật (goi_bat_tu/3_ca_mau_R12.0/).
  - Truyền kèm chuỗi dò B4 (--ten-kiem, --noi-kiem) để xác nhận 0 vết PII gửi lên Gemini.
  - Đo thời gian, token, tỉ lệ qua cổng lần đầu, kiểm TS parser (doi.ts + can-cu.ts),
    đối chiếu CA_GIA_1 với bài R12.4 chạy liền (web/src/du-lieu/bat-tu-mau/), ghi bao_cao_so_do.json.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
except Exception:
    pass

KHO = Path(__file__).resolve().parents[3]
ENGINE_SCRIPTS = KHO / "engine" / "bat_tu" / "scripts"
OUT_ROOT = KHO / "luan" / "bat_tu" / "kiem" / "do_ai_wp9"
WEB_DIR = KHO / "web"

CA_GIA = [
    {"ma": "CA_GIA_1", "ho_so_ma": "maubattugia94", "d": "1994-08-12", "gio": "07:20", "gt": "nu", "nam_xem": 2026, "mo_ta": "Canh Ngọ đầu thu, Dương Nữ nghịch"},
    {"ma": "CA_GIA_2", "ho_so_ma": "BT_GIA_01", "d": "1959-07-22", "gio": "09:25", "gt": "nam", "mien": "bac", "nam_xem": 2026, "mo_ta": "Ất Tỵ cuối hạ, Âm Nam nghịch"},
    {"ma": "CA_GIA_3", "ho_so_ma": "BT_GIA_05", "d": "2008-11-14", "gio": "19:10", "gt": "nam", "nam_xem": 2026, "mo_ta": "Mậu Ngọ đầu đông, Dương Nam thuận"},
]


def chay_mot_ca(ca: dict, models: str) -> dict:
    ca_dir = OUT_ROOT / ca["ma"]
    cmd = [
        sys.executable, str(ENGINE_SCRIPTS / "chay_tach_buoc.py"),
        "--ngay", ca["d"], "--gio", ca["gio"], "--gioi", ca["gt"], "--nam-xem", str(ca["nam_xem"]),
        *(["--mien", ca["mien"]] if ca.get("mien") else []),
        "--out", str(ca_dir), "--models", models, "--tiep",
        "--ten-kiem", "Trần Thử Nghiệm", "--noi-kiem", "Thành phố Giả Lập",
    ]
    print(f"\n=== Chạy {ca['ma']} ({ca['mo_ta']}) ===", flush=True)
    t0 = time.time()
    r = subprocess.run(cmd, cwd=str(KHO), capture_output=True, text=True, encoding="utf-8", errors="replace")
    dt = round(time.time() - t0, 2)
    if r.returncode != 0:
        print(f"LỖI {ca['ma']}:\n{r.stdout}\n{r.stderr}", flush=True)
        raise SystemExit(r.returncode)
    print(f"Xong {ca['ma']} trong {dt}s: {r.stdout.strip().splitlines()[-1]}", flush=True)
    return tong_hop_ca(ca, ca_dir, dt)


def kiem_ts_ca(ca_dir: Path) -> dict:
    js = r"""
    import fs from 'node:fs';
    import path from 'node:path';
    import { doiPhieuLuan, doiBaiLuan } from './src/lib/bat-tu/doi.ts';
    import { chipCanCu } from './src/lib/bat-tu/can-cu.ts';
    import { quanHeNguyenCuc } from './src/lib/bat-tu/phieu.ts';
    const d = process.argv[1];
    const p = JSON.parse(fs.readFileSync(path.join(d, 'phieu.json'), 'utf8'));
    const plTxt = fs.readFileSync(path.join(d, 'phieu_luan.md'), 'utf8');
    const blTxt = fs.readFileSync(path.join(d, 'bai_luan.md'), 'utf8');
    const bai = doiBaiLuan(blTxt);
    const pl = doiPhieuLuan(plTxt, bai);
    const qh = quanHeNguyenCuc(p);
    let tongChip = 0, sangChip = 0, kTrongBai = 0;
    for (const ch of pl.chuong) {
      for (const k of ch.k) {
        for (const vt of chipCanCu(k.canCu, p, qh, pl.coChe)) {
          tongChip++;
          if (vt.o.length || vt.qh) sangChip++;
        }
      }
    }
    const demMaK = (khois) => {
      for (const k of khois || []) {
        if (k.kieu === 'doan' && k.maK?.length) kTrongBai += k.maK.length;
      }
    };
    const demMuc = (ms) => {
      for (const m of ms || []) { demMaK(m.khoi); demMuc(m.con); }
    };
    for (const ch of bai.chuong) {
      demMaK(ch.khoi);
      demMuc(ch.muc);
    }
    const tuBai = blTxt.trim().split(/\s+/).length;
    console.log(JSON.stringify({
      soCoChe: pl.coChe.length,
      soChanDung: pl.chanDung.length,
      soKetLuan: pl.chuong.reduce((a, c) => a + c.k.length, 0),
      soChuong: bai.chuong.length,
      coD3: pl.chuong.some((c) => !!c.d3), coT5: pl.chuong.some((c) => !!c.t5), coH7: pl.chuong.some((c) => !!c.h7),
      coBoMay: !!pl.boMay, coDinhGiong: !!pl.dinhGiong,
      thieu: pl.thieu,
      tongChip, sangChip,
      tiLeChip: tongChip ? Number((100 * sangChip / tongChip).toFixed(1)) : 0,
      kTrongBai, tuBai
    }));
    """
    r = subprocess.run(
        ["node", "--no-warnings", "--input-type=module", "-e", js, str(ca_dir)],
        cwd=str(WEB_DIR), capture_output=True, text=True, encoding="utf-8", errors="replace"
    )
    if r.returncode != 0:
        raise RuntimeError(f"TS check lỗi cho {ca_dir}: {r.stdout}\n{r.stderr}")
    return json.loads(r.stdout.strip().splitlines()[-1])


def tong_hop_ca(ca: dict, ca_dir: Path, wall_s: float | None = None) -> dict:
    logs = [json.loads(l) for l in (ca_dir / "nhat_ky_api.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    steps_first = {}
    for x in logs:
        b = x["buoc"]
        if b not in steps_first:
            steps_first[b] = x
    tong_ms = sum(x["ms"] for x in logs)
    tong_in = sum(x["input_tokens"] for x in logs)
    tong_out = sum(x["output_tokens"] for x in logs)
    tong_th = sum(x["thought_tokens"] for x in logs)
    tong_tok = sum(x["total_tokens"] for x in logs)
    buoc_chinh = [k for k in steps_first if k != "b1b_fix"]
    pass_1 = sum(1 for k in buoc_chinh if steps_first[k]["pass_cong"])
    ts = kiem_ts_ca(ca_dir)
    if ts["tiLeChip"] < 85.0:
        raise RuntimeError(f"{ca['ma']} chip {ts['tiLeChip']}% < 85%")
    return {
        "ma": ca["ma"],
        "mo_ta": ca["mo_ta"],
        "wall_s": wall_s if wall_s is not None else round(tong_ms / 1000, 2),
        "api_tong_s": round(tong_ms / 1000, 2),
        "so_luot_goi": len(logs),
        "so_buoc": len(buoc_chinh),
        "pass_lan_dau": pass_1,
        "ti_le_pass_lan_dau": round(100 * pass_1 / max(1, len(buoc_chinh)), 1),
        "models_da_dung": sorted(set(x["model"] for x in logs)),
        "tokens": {
            "input": tong_in,
            "output": tong_out,
            "thought": tong_th,
            "total": tong_tok,
        },
        "kiem_b4_tat_ca_dat": all(x.get("kiem_b4") for x in logs),
        "chi_tiet_buoc": [
            {"buoc": x["buoc"], "attempt": x["attempt"], "model": x["model"], "ms": x["ms"], "pass": x["pass_cong"], "total_tokens": x["total_tokens"]}
            for x in logs
        ],
        "ts_doi_va_can_cu": ts,
    }


def doi_chieu_ca_1() -> dict:
    mau_dir = WEB_DIR / "src" / "du-lieu" / "bat-tu-mau"
    ai_dir = OUT_ROOT / "CA_GIA_1"
    r_ai = kiem_ts_ca(ai_dir)
    # So với bản R12.4 viết liền ở web/src/du-lieu/bat-tu-mau
    js = r"""
    import fs from 'node:fs';
    import path from 'node:path';
    import { doiPhieuLuan, doiBaiLuan } from './src/lib/bat-tu/doi.ts';
    const d = process.argv[1];
    const plTxt = fs.readFileSync(path.join(d, 'phieu_luan.md'), 'utf8');
    const blTxt = fs.readFileSync(path.join(d, 'bai_luan.md'), 'utf8');
    const bai = doiBaiLuan(blTxt);
    const pl = doiPhieuLuan(plTxt, bai);
    console.log(JSON.stringify({
      nen: pl.nen,
      soCoChe: pl.coChe.length,
      soChanDung: pl.chanDung.length,
      soKetLuan: pl.chuong.reduce((a, c) => a + c.k.length, 0),
      soChuong: bai.chuong.length,
      tuBai: blTxt.trim().split(/\s+/).length,
    }));
    """
    r = subprocess.run(
        ["node", "--no-warnings", "--input-type=module", "-e", js, str(mau_dir)],
        cwd=str(WEB_DIR), capture_output=True, text=True, encoding="utf-8", errors="replace"
    )
    r_mau = json.loads(r.stdout.strip().splitlines()[-1])
    pl_ai = (ai_dir / "phieu_luan.md").read_text(encoding="utf-8")
    nen_ai = next((l for l in pl_ai.splitlines() if l.startswith("NEN ")), "")
    return {"chay_lien_R12_4": r_mau, "tach_buoc_R12_5": r_ai, "nen_ai": nen_ai}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ca", help="Chạy riêng 1 ca (ví dụ CA_GIA_1), mặc định chạy đủ 3 ca")
    ap.add_argument("--chi-tong-hop", action="store_true", help="Chỉ tổng hợp lại số đo từ các thư mục đã chạy")
    ap.add_argument("--models", default="gemini-3.8-flash,gemini-3.5-flash-lite,gemini-3.1-flash-lite")
    a = ap.parse_args()

    OUT_ROOT.mkdir(parents=True, exist_ok=True)
    ds = [c for c in CA_GIA if not a.ca or c["ma"] == a.ca]
    ket_qua = []
    for c in ds:
        if a.chi_tong_hop:
            ket_qua.append(tong_hop_ca(c, OUT_ROOT / c["ma"]))
        else:
            ket_qua.append(chay_mot_ca(c, a.models))

    if len(ket_qua) == 3 or (a.chi_tong_hop and len(ket_qua) == 3):
        tb_s = round(sum(x["api_tong_s"] for x in ket_qua) / 3, 2)
        tb_tok = round(sum(x["tokens"]["total"] for x in ket_qua) / 3)
        tb_pass = round(sum(x["ti_le_pass_lan_dau"] for x in ket_qua) / 3, 1)
        min_chip = min(x["ts_doi_va_can_cu"]["tiLeChip"] for x in ket_qua)
        bao_cao = {
            "ngay_do": time.strftime("%Y-%m-%d %H:%M +07:00"),
            "goi": "R12.5",
            "tong_hop": {
                "so_ca": 3,
                "api_tb_s": tb_s,
                "tokens_tb": tb_tok,
                "pass_lan_dau_tb_pct": tb_pass,
                "chip_can_cu_min_pct": min_chip,
                "b4_khong_pii": all(x["kiem_b4_tat_ca_dat"] for x in ket_qua),
            },
            "doi_chieu_CA_GIA_1": doi_chieu_ca_1(),
            "cac_ca": ket_qua,
        }
        (OUT_ROOT / "bao_cao_so_do.json").write_text(json.dumps(bao_cao, ensure_ascii=False, indent=2), encoding="utf-8")
        print("\n=== TỔNG HỢP 3 CA GIẢ WP9 ===")
        print(json.dumps(bao_cao["tong_hop"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
