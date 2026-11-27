# -*- coding: utf-8 -*-
"""Hàm Python của Bát tự: nhận hồ sơ, trả về phieu.json và phieu_may.json đúng như khi chạy thẳng script.

Bộ tính giữ đúng một nguồn: engine/bat_tu/scripts/bazi_calc.py và phieu_may.py (không viết lại).
Hàm chạy hai script bằng dòng lệnh y như người chạy tay, đọc nguyên văn hai tệp kết quả (từng byte) rồi trả về
trong JSON dạng chuỗi: {"phieu": "<nội dung phieu.json>", "phieu_may": "<nội dung phieu_may.json>", "lenh": [...]}.

Hai cách chạy:
- Vercel (thư mục api/ của dự án web): lớp `handler` nhận POST, thân là JSON hồ sơ.
- Máy nhà: `python api/bat_tu.py` đọc JSON hồ sơ từ stdin, in JSON kết quả ra stdout (route Next.js /api/bat-tu gọi cách này).

Hồ sơ: {"lich": "duong"|"am", "d": "YYYY-MM-DD", "nhuan": bool, "gio": "HH:MM"|null, "gt": "nam"|"nu",
        "nam_xem": 2026, "nen": "cach=...;dung=...;hi=...;ky=..." (không bắt buộc, bước 2 của phieu_may)}.
Thư mục bộ tính: biến môi trường BAT_TU_ENGINE, mặc định <kho>/engine/bat_tu.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from http.server import BaseHTTPRequestHandler

try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stdin.reconfigure(encoding="utf-8")
except Exception:
    pass

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE = os.environ.get("BAT_TU_ENGINE") or os.path.normpath(os.path.join(HERE, "..", "..", "engine", "bat_tu"))
NAM_XEM = 2026


def lenh_lap(hs, phieu, may):
    """Dòng lệnh đúng như chạy tay (dùng chung cho kiểm khớp)."""
    d = hs.get("d", "")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", d):
        raise ValueError("ngày sinh phải dạng YYYY-MM-DD")
    gio = hs.get("gio") or "00:30"  # không biết giờ: lập theo giờ Tý, như trang Tử Vi
    if not re.fullmatch(r"\d{1,2}:\d{2}", gio):
        raise ValueError("giờ sinh phải dạng HH:MM")
    gioi = "nu" if hs.get("gt") == "nu" else "nam"
    nam = int(hs.get("nam_xem") or NAM_XEM)
    a = [sys.executable, os.path.join(ENGINE, "scripts", "bazi_calc.py"), "--ngay", d, "--gio", gio, "--gioi", gioi, "--nam-xem", str(nam), "--json", "--luu", phieu]
    if hs.get("lich") == "am":
        a.append("--am-lich")
        if hs.get("nhuan"):
            a.append("--thang-nhuan")
    b = [sys.executable, os.path.join(ENGINE, "scripts", "phieu_may.py"), "--phieu", phieu, "--luu", may]
    nen = hs.get("nen")
    if nen:
        if not re.fullmatch(r"[\wÀ-ỹĐđ=;,\- ]{3,120}", nen):
            raise ValueError("NỀN không hợp lệ")
        b += ["--nen", nen]
    return a, b


def lap_phieu(hs):
    with tempfile.TemporaryDirectory() as tmp:
        phieu, may = os.path.join(tmp, "phieu.json"), os.path.join(tmp, "phieu_may.json")
        a, b = lenh_lap(hs, phieu, may)
        env = dict(os.environ, PYTHONIOENCODING="utf-8")
        for cmd in (a, b):
            r = subprocess.run(cmd, cwd=tmp, env=env, capture_output=True, timeout=60)
            if r.returncode != 0:
                raise RuntimeError(r.stderr.decode("utf-8", "replace").strip()[-400:] or "script lỗi")
        with open(phieu, "rb") as f:
            p = f.read().decode("utf-8")
        with open(may, "rb") as f:
            m = f.read().decode("utf-8")
    return {"phieu": p, "phieu_may": m, "phien_ban": {"calc": "R11-calc", "may": "R12-may"}}


# Ba ca mẫu trong goi_bat_tu/3_ca_mau_R12.0 là người thật: chỉ đọc khi chạy máy nhà và bật BAT_TU_CA_MAU=1.
# Không có trong bản triển khai (thư mục goi_bat_tu nằm ngoài dự án web). Mã hồ sơ cố định cho ba ca.
CA_MAU = {"camaumotxx": "ca1", "camauhaixx": "ca2", "camaubaxxx": "ca3"}


def doc_bai(ma):
    """Bài luận và phiếu luận của hồ sơ, nếu có ở máy nhà; không có thì {"chua": true}."""
    ca = CA_MAU.get(ma)
    if os.environ.get("BAT_TU_CA_MAU") != "1" or not ca:
        return {"chua": True}
    goc = os.path.normpath(os.path.join(ENGINE, "..", "..", "goi_bat_tu", "3_ca_mau_R12.0", ca))
    with open(os.path.join(goc, "phieu_luan.md"), encoding="utf-8") as f:
        pl = f.read()
    with open(os.path.join(goc, "bai_luan.md"), encoding="utf-8") as f:
        bl = f.read()
    return {"phieu_luan": pl, "bai_luan": bl, "nguon": "ca"}


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            n = int(self.headers.get("content-length") or 0)
            hs = json.loads(self.rfile.read(n).decode("utf-8") or "{}")
            body, code = json.dumps(lap_phieu(hs), ensure_ascii=False), 200
        except Exception as e:  # lỗi nhập hoặc lỗi script: trả lý do, không lộ đường dẫn máy
            body, code = json.dumps({"loi": str(e).replace(ENGINE, "<engine>")}, ensure_ascii=False), 400
        out = body.encode("utf-8")
        self.send_response(code)
        self.send_header("content-type", "application/json; charset=utf-8")
        self.send_header("cache-control", "no-store")
        self.send_header("content-length", str(len(out)))
        self.end_headers()
        self.wfile.write(out)


if __name__ == "__main__":
    try:
        vao = json.loads(sys.stdin.read() or "{}")
        print(json.dumps(doc_bai(vao["bai"]) if "bai" in vao else lap_phieu(vao), ensure_ascii=False))
    except Exception as e:
        print(json.dumps({"loi": str(e)}, ensure_ascii=False))
        sys.exit(1)
