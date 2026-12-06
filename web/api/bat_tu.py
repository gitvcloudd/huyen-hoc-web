# -*- coding: utf-8 -*-
"""Hàm Python của Bát tự: nhận hồ sơ, trả về phieu.json và phieu_may.json đúng như khi chạy thẳng script.

Bộ tính giữ đúng một nguồn: engine/bat_tu/scripts/bazi_calc.py và phieu_may.py (không viết lại).
Hàm chạy hai script bằng dòng lệnh y như người chạy tay, đọc nguyên văn hai tệp kết quả (từng byte) rồi trả về
trong JSON dạng chuỗi: {"phieu": "<nội dung phieu.json>", "phieu_may": "<nội dung phieu_may.json>", "lenh": [...]}.

Hai cách chạy:
- Vercel (thư mục api/ của dự án web): lớp `handler` nhận POST, thân là JSON hồ sơ.
- Máy nhà: `python api/bat_tu.py` đọc JSON hồ sơ từ stdin, in JSON kết quả ra stdout (route Next.js /api/bat-tu gọi cách này).

Hồ sơ: {"lich": "duong"|"am", "d": "YYYY-MM-DD", "nhuan": bool, "gio": "HH:MM"|null, "gt": "nam"|"nu",
        "nam_xem": 2027 (không bắt buộc), "hom_nay": "YYYY-MM-DDTHH:MM" giờ Việt Nam (không bắt buộc),
        "nen": "cach=...;dung=...;hi=...;ky=..." (không bắt buộc, bước 2 của phieu_may)}.
Năm xem: có "nam_xem" thì dùng; không có thì lấy năm của "hom_nay" (thiếu thì đồng hồ máy chủ, giờ Việt Nam),
chạy bộ tính, rồi lùi một năm nếu hôm nay còn trước lúc lưu niên đầu tiên bắt đầu (Lập Xuân, đọc từ chính phiếu).
Thư mục bộ tính: biến môi trường BAT_TU_ENGINE, mặc định <kho>/engine/bat_tu.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler

try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stdin.reconfigure(encoding="utf-8")
except Exception:
    pass

HERE = os.path.dirname(os.path.abspath(__file__))
_CHEP = os.path.normpath(os.path.join(HERE, "..", "bo-tinh", "bat_tu"))  # bản chép lúc dựng (scripts/chep_bo_tinh.mjs)
ENGINE = os.environ.get("BAT_TU_ENGINE") or (_CHEP if os.path.isfile(os.path.join(_CHEP, "CHEP.json")) else os.path.normpath(os.path.join(HERE, "..", "..", "engine", "bat_tu")))
VN = timezone(timedelta(hours=7))


class LoiNhap(ValueError):
    """Hồ sơ gửi lên sai; câu báo dành cho người đọc."""


def lenh_lap(hs, phieu, may):
    """Dòng lệnh đúng như chạy tay (dùng chung cho kiểm khớp)."""
    d = hs.get("d", "")
    if not isinstance(d, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", d):
        raise LoiNhap("Ngày sinh không hợp lệ.")
    try:
        datetime.strptime(d, "%Y-%m-%d")
    except ValueError:
        if hs.get("lich") != "am" or not (1 <= int(d[5:7]) <= 12 and 1 <= int(d[8:10]) <= 30):
            raise LoiNhap("Ngày sinh không có trong lịch.")
    gio = hs.get("gio") or "00:30"  # không biết giờ: lập theo giờ Tý, như trang Tử Vi
    if not isinstance(gio, str) or not re.fullmatch(r"\d{1,2}:\d{2}", gio) or int(gio.split(":")[0]) > 23 or int(gio.split(":")[1]) > 59:
        raise LoiNhap("Giờ sinh không hợp lệ.")
    gioi = "nu" if hs.get("gt") == "nu" else "nam"
    nam = int(hs["nam_xem"])
    a = [sys.executable, os.path.join(ENGINE, "scripts", "bazi_calc.py"), "--ngay", d, "--gio", gio, "--gioi", gioi, "--nam-xem", str(nam), "--json", "--luu", phieu]
    tz = hs.get("tz")
    if tz is not None:  # múi giờ đã chốt (sinh ở nước ngoài, hoặc người dùng đã đổi giờ về UTC+7)
        try:
            tz = float(tz)
        except (TypeError, ValueError):
            raise LoiNhap("Múi giờ không hợp lệ.")
        if not -12 <= tz <= 14:
            raise LoiNhap("Múi giờ không hợp lệ.")
        a += ["--tz", ("%g" % tz)]
    elif hs.get("mien") in ("bac", "nam"):  # sinh ở Việt Nam 1947-1975: bộ tính tra múi giờ theo miền
        a += ["--mien", hs["mien"]]
    if hs.get("lich") == "am":
        a.append("--am-lich")
        if hs.get("nhuan"):
            a.append("--thang-nhuan")
    b = [sys.executable, os.path.join(ENGINE, "scripts", "phieu_may.py"), "--phieu", phieu, "--luu", may]
    nen = hs.get("nen")
    if nen:
        if not re.fullmatch(r"[\wÀ-ỹĐđ=;,\- ]{3,120}", nen):
            raise LoiNhap("Dòng nền không hợp lệ.")
        b += ["--nen", nen]
    return a, b


def _hom_nay(hs):
    t = hs.get("hom_nay") or ""
    try:
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}", t):
            return datetime.strptime(t, "%Y-%m-%dT%H:%M")
    except ValueError:
        pass
    return datetime.now(VN).replace(tzinfo=None)


def _chay(hs, nam):
    with tempfile.TemporaryDirectory() as tmp:
        phieu, may = os.path.join(tmp, "phieu.json"), os.path.join(tmp, "phieu_may.json")
        a, b = lenh_lap(dict(hs, nam_xem=nam), phieu, may)
        env = dict(os.environ, PYTHONIOENCODING="utf-8")
        for cmd in (a, b):
            r = subprocess.run(cmd, cwd=tmp, env=env, capture_output=True, timeout=60)
            if r.returncode != 0:
                raise LoiBoTinh(r.stderr.decode("utf-8", "replace").strip()[-400:] or "script lỗi")
        with open(phieu, "rb") as f:
            p = f.read().decode("utf-8")
        with open(may, "rb") as f:
            m = f.read().decode("utf-8")
    return p, m


def _bat_dau_luu_nien(p):
    """Lúc lưu niên đầu tiên của phiếu bắt đầu ("04/02/2027 09:46 đến ..."), giờ Việt Nam."""
    try:
        s = json.loads(p)["luu_nien"][0]["hieu_luc"].split(" đến ")[0].strip()
        return datetime.strptime(s, "%d/%m/%Y %H:%M")
    except Exception:
        return None


def chon_nam_xem(hs):
    """Năm xem và kết quả bộ tính. Ranh đổi năm do bộ tính quyết (Lập Xuân trong phiếu), không tự tính."""
    if hs.get("nam_xem"):
        try:
            n = int(hs["nam_xem"])
        except (TypeError, ValueError):
            raise LoiNhap("Năm xem không hợp lệ.")
        if not 1900 <= n <= 2200:
            raise LoiNhap("Năm xem không hợp lệ.")
        return (n,) + _chay(hs, n)
    hn = _hom_nay(hs)
    n = hn.year
    p, m = _chay(hs, n)
    bd = _bat_dau_luu_nien(p)
    if bd and hn < bd:
        n -= 1
        p, m = _chay(hs, n)
    return n, p, m


def _chay_chi_phieu(hs, nam):
    with tempfile.TemporaryDirectory() as tmp:
        phieu, may = os.path.join(tmp, "phieu.json"), os.path.join(tmp, "phieu_may.json")
        a, _ = lenh_lap(dict(hs, nam_xem=nam), phieu, may)
        env = dict(os.environ, PYTHONIOENCODING="utf-8")
        r = subprocess.run(a, cwd=tmp, env=env, capture_output=True, timeout=30)
        if r.returncode != 0:
            raise LoiBoTinh(r.stderr.decode("utf-8", "replace").strip()[-400:] or "script lỗi")
        with open(phieu, "rb") as f:
            return f.read().decode("utf-8")


def _chon_nam_chi_phieu(hs):
    if hs.get("nam_xem"):
        try:
            n = int(hs["nam_xem"])
        except (TypeError, ValueError):
            raise LoiNhap("Năm xem không hợp lệ.")
        if not 1900 <= n <= 2200:
            raise LoiNhap("Năm xem không hợp lệ.")
        return n, _chay_chi_phieu(hs, n)
    hn = _hom_nay(hs)
    n = hn.year
    p = _chay_chi_phieu(hs, n)
    bd = _bat_dau_luu_nien(p)
    if bd and hn < bd:
        n -= 1
        p = _chay_chi_phieu(hs, n)
    return n, p


class LoiBoTinh(RuntimeError):
    """Script bộ tính báo lỗi; chi tiết chỉ vào nhật ký máy chủ."""


class LoiAi(RuntimeError):
    """Bước luận chuyên sâu bằng AI gặp lỗi hoặc quá hạn chờ; câu báo dành cho người đọc."""


MODELS_AI = os.environ.get("BAT_TU_MODELS_AI") or "gemini-3.5-flash-lite,gemini-3.1-flash-lite"


def phien_ban():
    """Phiên bản gói và 8 ký tự đầu SHA-256, đọc từ NGUON.md của thư mục bộ tính (B5)."""
    try:
        with open(os.path.join(ENGINE, "NGUON.md"), encoding="utf-8") as f:
            s = f.read()
        goi = (re.search(r"\*\*Phiên bản gói:\*\*\s*([^\s(]+)", s) or [None, "?"])[1]
        sha = (re.search(r"\*\*SHA-256:\*\*\s*`?([0-9A-Fa-f]{8})", s) or [None, "?"])[1].lower()
    except OSError:
        goi, sha = "?", "?"
    nguon = "ban-chep" if os.path.normpath(ENGINE) == _CHEP else ("bien-moi-truong" if os.environ.get("BAT_TU_ENGINE") else "engine")
    return {"goi": goi, "sha256": sha, "calc": "R11-calc", "may": "R12-may", "nguon": nguon}


def lap_phieu(hs):
    if not isinstance(hs, dict):
        raise LoiNhap("Yêu cầu không hợp lệ.")
    if hs.get("lich", "duong") not in ("duong", "am") or hs.get("gt", "nam") not in ("nam", "nu"):
        raise LoiNhap("Hồ sơ không hợp lệ.")
    n, p, m = chon_nam_xem(hs)
    return {"phieu": p, "phieu_may": m, "nam_xem": n, "phien_ban": phien_ban()}


_NGAY = re.compile(r"\d{4}-\d{1,2}-\d{1,2}|\d{1,2}/\d{1,2}/\d{2,4}|\d{1,2}:\d{2}")


def ghi_nhat_ky(e):
    """Nhật ký máy chủ (stderr): loại lỗi và lời đã bỏ ngày, giờ; không ghi hồ sơ."""
    loi = _NGAY.sub("<…>", str(e)).replace(ENGINE, "<engine>")[:300]
    print(f"[bat_tu] {type(e).__name__}: {loi}", file=sys.stderr)


CAU_LOI = "Bộ tính Bát tự gặp lỗi khi lập lá số này. Thử lại sau."


# Ba ca mẫu trong goi_bat_tu/3_ca_mau_R12.0 là người thật: chỉ đọc khi chạy máy nhà và bật BAT_TU_CA_MAU=1.
# Không có trong bản triển khai (thư mục goi_bat_tu nằm ngoài dự án web). Mã hồ sơ cố định cho ba ca.
CA_MAU = {"camaumotxx": "ca1", "camauhaixx": "ca2", "camaubaxxx": "ca3"}
LUU_AI = os.environ.get("BAT_TU_LUU_AI") or os.path.normpath(os.path.join(HERE, "..", ".luu-ai"))
CHUONG_TEN_AI = [
    (1, "Bản thể, tính cách và con đường học tập"),
    (2, "Gia đình, cha mẹ và các mối quan hệ xã hội"),
    (3, "Sự nghiệp, vị thế và cách tạo ra giá trị"),
    (4, "Tài chính, thu nhập và tích lũy"),
    (5, "Tình cảm, bạn đời và gia đình riêng"),
    (6, "Con cái, thế hệ sau và hậu vận"),
    (7, "Sức khỏe"),
    (8, "Di chuyển, nơi ở và tài sản cư trú"),
    (9, "Nguyên tắc làm việc, giấy tờ và trách nhiệm"),
    (10, "Đại vận, lưu niên và tổng kết"),
]


def co_khoa_ai():
    return bool((os.environ.get("GEMINI_API_KEYS") or os.environ.get("GEMINI_API_KEY") or "").strip())


def _doc_tep(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def _ghep_bai_tam(thu_muc):
    dau = os.path.join(thu_muc, "dau_bai.md")
    if not os.path.isfile(dau):
        return None
    parts = [_doc_tep(dau).strip()]
    buoc = os.path.join(thu_muc, "buoc")
    b3_ok, b3_md = os.path.join(buoc, "b3.ok"), os.path.join(buoc, "b3_tom_tat.md")
    if os.path.isfile(b3_ok) and os.path.isfile(b3_md):
        parts.append(_doc_tep(b3_md).strip())
    for s, _ in CHUONG_TEN_AI:
        c_ok = os.path.join(buoc, f"c{s:02d}.ok")
        c_md = os.path.join(buoc, f"c{s:02d}.md")
        if os.path.isfile(c_ok) and os.path.isfile(c_md):
            parts.append(_doc_tep(c_md).strip())
    return "\n\n".join(parts) + "\n" if len(parts) > 1 else None


def doc_bai(ma):
    """Bài luận và phiếu luận của hồ sơ (ca mẫu máy nhà hoặc kết quả AI trong .luu-ai)."""
    ca = CA_MAU.get(ma)
    if os.environ.get("BAT_TU_CA_MAU") == "1" and ca:
        goc = os.path.normpath(os.path.join(HERE, "..", "..", "goi_bat_tu", "3_ca_mau_R12.0", ca))
        return {
            "phieu_luan": _doc_tep(os.path.join(goc, "phieu_luan.md")),
            "bai_luan": _doc_tep(os.path.join(goc, "bai_luan.md")),
            "nguon": "ca",
        }
    if not re.fullmatch(r"[a-z2-9]{8,24}", str(ma or "")):
        return {"chua": True, "co_ai": co_khoa_ai()}
    thu_muc = os.path.join(LUU_AI, ma)
    td_path = os.path.join(thu_muc, "tien_do.json")
    if os.path.isfile(td_path):
        try:
            td = json.loads(_doc_tep(td_path))
        except Exception:
            td = {}
        tt = td.get("trang_thai")
        pl_p = os.path.join(thu_muc, "phieu_luan.md")
        bl_p = os.path.join(thu_muc, "bai_luan.md")
        if tt == "xong" and os.path.isfile(pl_p) and os.path.isfile(bl_p):
            return {"phieu_luan": _doc_tep(pl_p), "bai_luan": _doc_tep(bl_p), "nguon": "ai"}
        if tt == "dang":
            out = {"dang": True, "tien_do": td.get("tien_do")}
            if os.path.isfile(pl_p):
                out["phieu_luan"] = _doc_tep(pl_p)
            bai_tam = _ghep_bai_tam(thu_muc)
            if bai_tam:
                out["bai_luan"] = bai_tam
            return out
        if tt == "loi":
            return {"loi_ai": td.get("loi") or "Không tạo được bài luận chuyên sâu."}
    return {"chua": True, "co_ai": co_khoa_ai()}


def _viet_json_tam(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


def bat_dau_ai(vao):
    """Khởi chạy đường luận chuyên sâu tách bước R12.5 ở tiến trình nền (B4: không nhận/lưu tên hay nơi sinh)."""
    ma = str(vao.get("chay_ai") or "")
    if not re.fullmatch(r"[a-z2-9]{8,24}", ma):
        raise LoiNhap("Mã hồ sơ không đúng.")
    if not co_khoa_ai():
        raise LoiNhap("Máy chủ chưa cấu hình khóa AI.")
    hs = {
        "lich": "am" if vao.get("lich") == "am" else "duong",
        "d": vao.get("d"),
        "gio": vao.get("gio"),
        "gt": "nu" if vao.get("gt") == "nu" else "nam",
        "nhuan": bool(vao.get("nhuan")),
    }
    if vao.get("mien") in ("bac", "nam"):
        hs["mien"] = vao["mien"]
    if vao.get("tz") is not None:
        hs["tz"] = vao["tz"]
    if vao.get("nam_xem"):
        hs["nam_xem"] = vao["nam_xem"]
    if vao.get("hom_nay"):
        hs["hom_nay"] = vao["hom_nay"]

    _, p_str = _chon_nam_chi_phieu(hs)
    td_init = {
        "trang_thai": "dang",
        "tien_do": {
            "xong": 0,
            "tong": 10,
            "buoc": "khoi_tao",
            "cap_nhat": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
            "chuong": [{"so": s, "ten": ten, "trang_thai": "cho"} for s, ten in CHUONG_TEN_AI],
        },
    }
    if os.environ.get("VERCEL") == "1" or vao.get("che_do") == "buoc":
        return {"dang": True, "che_do": "buoc", "tien_do": td_init["tien_do"]}

    thu_muc = os.path.join(LUU_AI, ma)
    os.makedirs(thu_muc, exist_ok=True)
    td_path = os.path.join(thu_muc, "tien_do.json")
    if os.path.isfile(td_path):
        try:
            cu = json.loads(_doc_tep(td_path))
            if cu.get("trang_thai") == "xong" and os.path.isfile(os.path.join(thu_muc, "bai_luan.md")):
                return doc_bai(ma)
            if cu.get("trang_thai") == "dang":
                cap = cu.get("tien_do", {}).get("cap_nhat", "")
                try:
                    age_s = (datetime.now(timezone.utc) - datetime.fromisoformat(cap.replace("Z", "+00:00"))).total_seconds()
                except Exception:
                    age_s = 9999
                if age_s < 300:
                    return {"dang": True, "tien_do": cu.get("tien_do")}
        except Exception:
            pass

    phieu_path = os.path.join(thu_muc, "phieu.json")
    with open(phieu_path, "w", encoding="utf-8") as f:
        f.write(p_str)
    _viet_json_tam(td_path, td_init)

    script = os.path.join(ENGINE, "scripts", "chay_tach_buoc.py")
    cmd = [sys.executable, "-X", "utf8", script, "--phieu", phieu_path, "--out", thu_muc, "--models", MODELS_AI, "--tiep"]
    log_path = os.path.join(thu_muc, "chay.log")
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    kw = {
        "cwd": ENGINE,
        "env": env,
        "stdin": subprocess.DEVNULL,
        "stderr": subprocess.STDOUT,
        "close_fds": True,
    }
    if os.name == "nt":
        kw["creationflags"] = 0x00000200 | 0x00000008 | 0x08000000
    else:
        kw["start_new_session"] = True
    log_f = open(log_path, "ab")
    try:
        subprocess.Popen(cmd, stdout=log_f, **kw)
    finally:
        log_f.close()
    return {"dang": True, "tien_do": td_init["tien_do"]}


_TEP_CHO_PHEP = re.compile(
    r"^(dau_bai\.md|phieu_may\.json|phieu_luan\.md|bai_luan\.md|tien_do\.json|"
    r"buoc/(phieu_may_b1\.json|phieu_may_b1_ai\.md|b1a\.md|b1a\.ok|phieu_may_b2_ai\.md|"
    r"phieu_luan_dau\.md|b1b\.md|b1b\.ok|b1c\.md|phieu_luan\.ok|b3_tom_tat\.md|b3\.ok|c(0[1-9]|10)\.(md|ok)))$"
)
_THU_TU_BUOC = ["b1a", "b1b", "b1c", "c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "b3", "all"]


def _da_xong_buoc(thu_muc, b):
    buoc = os.path.join(thu_muc, "buoc")
    if b == "b1a":
        return os.path.isfile(os.path.join(buoc, "b1a.ok")) and os.path.isfile(os.path.join(buoc, "b1a.md"))
    if b == "b1b":
        return os.path.isfile(os.path.join(buoc, "b1b.ok")) and os.path.isfile(os.path.join(buoc, "b1b.md"))
    if b == "b1c":
        return os.path.isfile(os.path.join(buoc, "phieu_luan.ok")) and os.path.isfile(os.path.join(thu_muc, "phieu_luan.md"))
    if b.startswith("c") and len(b) == 3:
        return os.path.isfile(os.path.join(buoc, f"{b}.ok")) and os.path.isfile(os.path.join(buoc, f"{b}.md"))
    if b == "b3":
        return os.path.isfile(os.path.join(buoc, "b3.ok")) and os.path.isfile(os.path.join(buoc, "b3_tom_tat.md"))
    if b == "all":
        return os.path.isfile(os.path.join(thu_muc, "bai_luan.md")) and os.path.isfile(os.path.join(thu_muc, "phieu_luan.md"))
    return False


def _gom_tep_buoc(thu_muc):
    out = {}
    for rel in (
        "dau_bai.md",
        "phieu_may.json",
        "phieu_luan.md",
        "tien_do.json",
        "buoc/phieu_may_b1.json",
        "buoc/phieu_may_b1_ai.md",
        "buoc/b1a.md",
        "buoc/b1a.ok",
        "buoc/phieu_may_b2_ai.md",
        "buoc/phieu_luan_dau.md",
        "buoc/b1b.md",
        "buoc/b1b.ok",
        "buoc/b1c.md",
        "buoc/phieu_luan.ok",
        "buoc/b3_tom_tat.md",
        "buoc/b3.ok",
    ) + tuple(f"buoc/c{s:02d}.{ext}" for s in range(1, 11) for ext in ("md", "ok")):
        p = os.path.join(thu_muc, *rel.split("/"))
        if os.path.isfile(p):
            out[rel] = _doc_tep(p)
    return out


def _chay_mot_buoc_trong_thu_muc(thu_muc, p_str, tep_da_co):
    os.makedirs(os.path.join(thu_muc, "buoc"), exist_ok=True)
    for rel, nd in tep_da_co.items():
        dich = os.path.join(thu_muc, *rel.split("/"))
        os.makedirs(os.path.dirname(dich), exist_ok=True)
        with open(dich, "w", encoding="utf-8") as f:
            f.write(nd)
    phieu_path = os.path.join(thu_muc, "phieu.json")
    with open(phieu_path, "w", encoding="utf-8") as f:
        f.write(p_str)

    buoc_ke = next((b for b in _THU_TU_BUOC if not _da_xong_buoc(thu_muc, b)), None)
    pl_p = os.path.join(thu_muc, "phieu_luan.md")
    bl_p = os.path.join(thu_muc, "bai_luan.md")
    if buoc_ke is None:
        return {"xong": True, "nguon": "ai", "phieu_luan": _doc_tep(pl_p), "bai_luan": _doc_tep(bl_p)}

    # chay_tach_buoc.py đọc phieu_luan.md ở dòng 888 ngay cả khi chỉ chạy b1a/b1b; tạo tệp rỗng tạm rồi gỡ sau bước.
    pl_ok_p = os.path.join(thu_muc, "buoc", "phieu_luan.ok")
    tao_tam_pl = buoc_ke in ("b1a", "b1b") and not os.path.isfile(pl_p)
    if tao_tam_pl:
        with open(pl_p, "w", encoding="utf-8") as f:
            f.write("")

    script = os.path.join(ENGINE, "scripts", "chay_tach_buoc.py")
    cmd = [sys.executable, "-X", "utf8", script, "--phieu", phieu_path, "--out", thu_muc, "--models", MODELS_AI, "--buoc", buoc_ke, "--tiep"]
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    try:
        r = subprocess.run(cmd, cwd=ENGINE, env=env, capture_output=True, timeout=50)
    except subprocess.TimeoutExpired as e:
        ghi_nhat_ky(e)
        raise LoiAi("Bước luận chuyên sâu bằng AI chạy quá thời gian chờ của máy chủ. Bạn vẫn đọc được Bài nền ngay, hoặc thử lại sau ít phút.")
    finally:
        if not os.path.isfile(pl_ok_p) and os.path.isfile(pl_p) and os.path.getsize(pl_p) == 0:
            try:
                os.remove(pl_p)
            except OSError:
                pass

    if r.returncode != 0:
        chi_tiet = (r.stderr.decode("utf-8", "replace") or r.stdout.decode("utf-8", "replace")).strip()[-400:]
        ghi_nhat_ky(LoiBoTinh(chi_tiet or f"bước {buoc_ke} lỗi"))
        if any(k in chi_tiet for k in ("429", "RESOURCE_EXHAUSTED", "503", "UNAVAILABLE")):
            raise LoiAi("Máy AI đang bận hoặc chạm hạn mức miễn phí tạm thời. Bạn vẫn đọc được Bài nền ngay, hoặc thử lại sau ít phút.")
        raise LoiAi("Chưa hoàn tất được bước luận chuyên sâu bằng AI ở lượt này. Bạn vẫn đọc được Bài nền ngay, hoặc thử lại sau.")

    if buoc_ke == "all" and os.path.isfile(pl_p) and os.path.isfile(bl_p):
        return {"xong": True, "nguon": "ai", "phieu_luan": _doc_tep(pl_p), "bai_luan": _doc_tep(bl_p)}

    buoc_tiep_nua = next((b for b in _THU_TU_BUOC if not _da_xong_buoc(thu_muc, b)), "all")
    dang_chuong = int(buoc_tiep_nua[1:]) if buoc_tiep_nua.startswith("c") and len(buoc_tiep_nua) == 3 else None
    chuong_ds = []
    xong_n = 0
    for s, ten in CHUONG_TEN_AI:
        da_c = _da_xong_buoc(thu_muc, f"c{s:02d}")
        if da_c:
            xong_n += 1
        tt_c = "xong" if da_c else ("dang" if s == dang_chuong else "cho")
        chuong_ds.append({"so": s, "ten": ten, "trang_thai": tt_c})

    tien_do = {
        "xong": xong_n,
        "tong": 10,
        "buoc": buoc_tiep_nua,
        "cap_nhat": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "chuong": chuong_ds,
    }
    out = {"dang": True, "che_do": "buoc", "tien_do": tien_do, "tep_da_co": _gom_tep_buoc(thu_muc)}
    if os.path.isfile(pl_ok_p) and os.path.isfile(pl_p):
        out["phieu_luan"] = _doc_tep(pl_p)
    bai_tam = _ghep_bai_tam(thu_muc)
    if bai_tam:
        out["bai_luan"] = bai_tam
    return out


def chay_mot_buoc_ai(vao):
    """Chạy đúng 1 bước R12.5 phục vụ Step-Tick Serverless trên Vercel Hobby (< 60s, không cần CSDL ngoài)."""
    ma = str(vao.get("buoc_tiep") or "")
    if not re.fullmatch(r"[a-z2-9]{8,24}", ma):
        raise LoiNhap("Mã hồ sơ không đúng.")
    tep_raw = vao.get("tep_da_co") or {}
    if not isinstance(tep_raw, dict) or len(tep_raw) > 40:
        raise LoiNhap("Dữ liệu bước không hợp lệ.")
    tep_sach = {}
    tong_byte = 0
    for k, v in tep_raw.items():
        if not isinstance(k, str) or not isinstance(v, str) or not _TEP_CHO_PHEP.fullmatch(k):
            raise LoiNhap("Dữ liệu bước không hợp lệ.")
        tong_byte += len(v.encode("utf-8"))
        if tong_byte > 220000:
            raise LoiNhap("Dữ liệu bước vượt giới hạn.")
        tep_sach[k] = v
    if not co_khoa_ai():
        raise LoiNhap("Máy chủ chưa cấu hình khóa AI.")

    hs_in = vao.get("hs") if isinstance(vao.get("hs"), dict) else vao
    hs = {
        "lich": "am" if hs_in.get("lich") == "am" else "duong",
        "d": hs_in.get("d"),
        "gio": hs_in.get("gio"),
        "gt": "nu" if hs_in.get("gt") == "nu" else "nam",
        "nhuan": bool(hs_in.get("nhuan")),
    }
    if hs_in.get("mien") in ("bac", "nam"):
        hs["mien"] = hs_in["mien"]
    if hs_in.get("tz") is not None:
        hs["tz"] = hs_in["tz"]
    if hs_in.get("nam_xem"):
        hs["nam_xem"] = hs_in["nam_xem"]

    _, p_str = _chon_nam_chi_phieu(hs)
    if os.environ.get("VERCEL") == "1":
        with tempfile.TemporaryDirectory() as tmp:
            return _chay_mot_buoc_trong_thu_muc(tmp, p_str, tep_sach)
    thu_muc = os.path.join(LUU_AI, ma)
    return _chay_mot_buoc_trong_thu_muc(thu_muc, p_str, tep_sach)


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            n = int(self.headers.get("content-length") or 0)
            if n > 262144:
                raise LoiNhap("Yêu cầu quá lớn.")
            raw = self.rfile.read(n).decode("utf-8") or "{}"
            hs = json.loads(raw)
            if not (isinstance(hs, dict) and "buoc_tiep" in hs) and n > 2048:
                raise LoiNhap("Yêu cầu quá lớn.")
            if isinstance(hs, dict) and "buoc_tiep" in hs:
                kq = chay_mot_buoc_ai(hs)
            elif isinstance(hs, dict) and "chay_ai" in hs:
                kq = bat_dau_ai(hs)
            elif isinstance(hs, dict) and "bai" in hs:
                kq = doc_bai(hs["bai"])
            else:
                kq = lap_phieu(hs)
            body, code = json.dumps(kq, ensure_ascii=False), 200
        except LoiNhap as e:
            body, code = json.dumps({"loi": str(e)}, ensure_ascii=False), 413 if "quá lớn" in str(e) else 400
        except LoiAi as e:
            body, code = json.dumps({"loi": str(e)}, ensure_ascii=False), 503
        except json.JSONDecodeError:
            body, code = json.dumps({"loi": "Yêu cầu không hợp lệ."}, ensure_ascii=False), 400
        except Exception as e:  # lỗi bộ tính: chi tiết vào nhật ký, trình duyệt chỉ nhận câu cho người đọc
            ghi_nhat_ky(e)
            body, code = json.dumps({"loi": CAU_LOI}, ensure_ascii=False), 500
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
        if isinstance(vao, dict) and "buoc_tiep" in vao:
            kq = chay_mot_buoc_ai(vao)
        elif isinstance(vao, dict) and "chay_ai" in vao:
            kq = bat_dau_ai(vao)
        elif isinstance(vao, dict) and "bai" in vao:
            kq = doc_bai(vao["bai"])
        else:
            kq = lap_phieu(vao)
        print(json.dumps(kq, ensure_ascii=False))
    except LoiNhap as e:  # mã 2: lỗi nhập, câu báo đưa thẳng cho người đọc
        print(json.dumps({"loi": str(e)}, ensure_ascii=False))
        sys.exit(2)
    except LoiAi as e:  # mã 3: lỗi bước AI, giữ câu báo tiếng Việt cho người đọc
        print(json.dumps({"loi": str(e)}, ensure_ascii=False))
        sys.exit(3)
    except json.JSONDecodeError:
        print(json.dumps({"loi": "Yêu cầu không hợp lệ."}, ensure_ascii=False))
        sys.exit(2)
    except Exception as e:  # mã 1: lỗi bộ tính, chi tiết chỉ vào nhật ký
        ghi_nhat_ky(e)
        print(json.dumps({"loi": CAU_LOI}, ensure_ascii=False))
        sys.exit(1)
