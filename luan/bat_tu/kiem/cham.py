#!/usr/bin/env python3
"""Chấm 10 cổng chất lượng cho bộ luận Bát Tự nền trên toàn bộ 50 lá số giả (WP8.2b)."""
from __future__ import annotations

import hashlib
import importlib.util
import json
import re
import sys
from collections import Counter
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO_ROOT / "luan" / "bat_tu" / "ghep"))

import bo_luan  # noqa: E402
import viet  # noqa: E402

DAC_TRUNG_50 = REPO_ROOT / "luan" / "bat_tu" / "dac_trung" / "dac_trung_50.json"
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
OUT_PATH = REPO_ROOT / "luan" / "bat_tu" / "kiem" / "ket_qua_cham_50.json"

CAN_DS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]
CHI_DS = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
TRU_LIST = ["nam", "thang", "ngay", "gio"]
TRU_TU = {"năm": "nam", "tháng": "thang", "ngày": "ngay", "giờ": "gio"}

FORBIDDEN_TY_RE = re.compile(r"\bTY-0[12349]\b")
FORBIDDEN_PHAM_VI_RE = re.compile(
    r"(dụng thần|hỉ thần|hỷ thần|kỵ thần|đại cát|đại hung|phát tài lớn|tai họa|xui xẻo|đại vận rất tốt|đại vận cực xấu)",
    re.IGNORECASE,
)


def _load_lint():
    spec = importlib.util.spec_from_file_location("lint_chu", LINT_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _dem_chu(text: str) -> int:
    return len(re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", text or "", flags=re.UNICODE))


def _canonical(obj: Any) -> str:
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def _sach_the(s: str) -> str:
    return re.sub(r"\s*\((?:CC2-\d{2}|[A-Z]{1,3}-\d{1,2}|T[1-6]|K1)\)", "", s).strip()


def _re_chu(c: str) -> re.Pattern[str]:
    return re.compile(rf"(?<![A-Za-zÀ-ỹĐđ]){re.escape(c)}(?![A-Za-zÀ-ỹĐđ])")


def _o_cua(tu_tru: list[dict], c: str, tr: str | None = None) -> list[str]:
    out: list[str] = []
    ds = [tr] if tr else TRU_LIST
    for t in ds:
        x = tu_tru[TRU_LIST.index(t)]
        if x["can"] == c:
            out.append(f"{t}-can")
        if x["chi"] == c:
            out.append(f"{t}-chi")
    if not out and c in CAN_DS:
        for t in ds:
            x = tu_tru[TRU_LIST.index(t)]
            for idx, h in enumerate(x.get("tang_can") or []):
                if h["can"] == c:
                    out.append(f"{t}-tang-{idx}")
    return out


def _chu_trong(tu_tru: list[dict], s: str) -> list[str]:
    cleaned = _sach_the(s)
    cleaned = re.sub(
        rf"(?:{'|'.join(CAN_DS)})\s+(?:{'|'.join(CHI_DS)})\s*\((?:đại vận|lưu niên|lưu nguyệt|đại hạn)[^)]*\)",
        "",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(
        rf"(?:đại vận|lưu niên|lưu nguyệt|tiểu vận)\s+(?:{'|'.join(CAN_DS)})\s+(?:{'|'.join(CHI_DS)})",
        "",
        cleaned,
        flags=re.IGNORECASE,
    )
    out: list[str] = []
    seen: set[str] = set()
    m_trong = re.search(
        rf"(?<![A-Za-zÀ-ỹĐđ])({'|'.join(CAN_DS)})\s+trong\s+({'|'.join(CHI_DS)})(?:\s+(?:trụ\s+)?(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ]))?",
        cleaned,
        flags=re.IGNORECASE,
    )
    if m_trong:
        t = TRU_TU[m_trong.group(3).lower()] if m_trong.group(3) else None
        for tr in ([t] if t else TRU_LIST):
            x = tu_tru[TRU_LIST.index(tr)]
            if x["chi"] == m_trong.group(2):
                found = False
                for idx, h in enumerate(x.get("tang_can") or []):
                    if h["can"] == m_trong.group(1):
                        o = f"{tr}-tang-{idx}"
                        if o not in seen:
                            seen.add(o)
                            out.append(o)
                        found = True
                        break
                if not found:
                    o = f"{tr}-chi"
                    if o not in seen:
                        seen.add(o)
                        out.append(o)
        if out:
            return out

    for c in CAN_DS + CHI_DS:
        m = re.search(
            rf"(?<![A-Za-zÀ-ỹĐđ]){re.escape(c)}(?![A-Za-zÀ-ỹĐđ])(?:\s+(?:trụ\s+)?(năm|tháng|ngày|giờ)(?![A-Za-zÀ-ỹĐđ]))?",
            cleaned,
            flags=re.IGNORECASE,
        )
        if not m:
            continue
        tr = TRU_TU[m.group(1).lower()] if m.group(1) else None
        for o in _o_cua(tu_tru, c, tr):
            if o not in seen:
                seen.add(o)
                out.append(o)

    if re.search(r"cung\s+(?:ngày|phu|thê|phối\s+ngẫu)", cleaned, flags=re.IGNORECASE):
        if "ngay-chi" not in seen:
            seen.add("ngay-chi")
            out.append("ngay-chi")
    return out


def _o_cua_van(dt: dict, s: str) -> list[str]:
    tu_tru = dt["tu_tru"]
    m_par = re.search(
        rf"({'|'.join(CAN_DS)})\s+({'|'.join(CHI_DS)})\s*\(\s*(đại vận|lưu niên|đại hạn)([^)]*)\)",
        s,
        flags=re.IGNORECASE,
    )
    m_pre = None if m_par else re.search(
        rf"(đại vận|lưu niên)\s+({'|'.join(CAN_DS)})\s+({'|'.join(CHI_DS)})(?:\s*\([^)]*\))?",
        s,
        flags=re.IGNORECASE,
    )
    cc = f"{m_par.group(1)} {m_par.group(2)}" if m_par else (f"{m_pre.group(2)} {m_pre.group(3)}" if m_pre else "")
    if not cc:
        return []
    loai = (m_par.group(3) if m_par else m_pre.group(1)).lower()
    lines: list[str] = []
    if "vận" in loai or "hạn" in loai:
        for d in dt.get("ds_dai_van") or []:
            if d.get("can_chi") == cc:
                lines = list(d.get("quan_he_voi_nguyen_cuc") or [])
                break
    else:
        m_nam = re.search(r"\b(\d{4})\b", s)
        for y in dt.get("ds_luu_nien") or []:
            if (m_nam and y.get("nam") == int(m_nam.group(1))) or (not m_nam and y.get("can_chi") == cc):
                for tdv in y.get("theo_dai_van") or []:
                    lines.extend(tdv.get("quan_he") or [])
                break
    out: list[str] = []
    seen: set[str] = set()
    for ln in lines:
        mt = re.search(r"với\s+trụ\s+(Năm|Tháng|Ngày|Giờ)", ln, flags=re.IGNORECASE)
        if not mt:
            continue
        tr = TRU_TU[mt.group(1).lower()]
        x = tu_tru[TRU_LIST.index(tr)]
        if _re_chu(x["can"]).search(ln) and f"{tr}-can" not in seen:
            seen.add(f"{tr}-can")
            out.append(f"{tr}-can")
        if _re_chu(x["chi"]).search(ln) and f"{tr}-chi" not in seen:
            seen.add(f"{tr}-chi")
            out.append(f"{tr}-chi")
        if f"{tr}-can" not in seen and f"{tr}-chi" not in seen:
            seen.update([f"{tr}-can", f"{tr}-chi"])
            out.extend([f"{tr}-can", f"{tr}-chi"])
    return out


def _ds_qh_nguyen_cuc(dt: dict) -> list[dict]:
    tu_tru = dt["tu_tru"]
    pair_map = {
        "Năm - Tháng": ("nam", "thang"),
        "Năm - Ngày": ("nam", "ngay"),
        "Năm - Giờ": ("nam", "gio"),
        "Tháng - Ngày": ("thang", "ngay"),
        "Tháng - Giờ": ("thang", "gio"),
        "Ngày - Giờ": ("ngay", "gio"),
    }
    qhs: list[dict] = []
    for nhom in dt.get("quan_he_nguyen_cuc") or []:
        cap = pair_map.get(nhom.get("giua", ""))
        if not cap:
            continue
        t1, t2 = cap
        x1, x2 = tu_tru[TRU_LIST.index(t1)], tu_tru[TRU_LIST.index(t2)]
        for s in nhom.get("chi_tiet") or []:
            sl = s.lower()
            loai = "hop" if ("hợp" in sl or "củng" in sl or "hội" in sl) else (
                "xung" if "xung" in sl else ("hinh" if "hình" in sl else ("hai" if "hại" in sl else ("pha" if "phá" in sl else "")))
            )
            if not loai:
                continue
            is_can = "thiên can" in sl
            chu = [x1["can"], x2["can"]] if is_can else [x1["chi"], x2["chi"]]
            qhs.append({"loai": loai, "chu": chu})
    return qhs


def _do_chip_sang(dt: dict, pl: dict) -> tuple[int, int]:
    tu_tru = dt["tu_tru"]
    qhs = _ds_qh_nguyen_cuc(dt)
    co_che = pl.get("coChe") or []
    tong = 0
    sang = 0
    all_chips: list[str] = []
    for ch in pl.get("chuong") or []:
        for k in ch.get("k") or []:
            all_chips.append(k.get("canCu") or "")
    for cd in pl.get("chanDung") or []:
        all_chips.append(cd.get("tu") or "")

    for txt in all_chips:
        for nhan in [x.strip() for x in re.split(r";\s*", txt) if x.strip()]:
            tong += 1
            sach = _sach_the(nhan)
            m_c = re.match(r"^C(\d+)\b", sach)
            if m_c:
                cc = next((c for c in co_che if c["ma"] == f"C{m_c.group(1)}"), None)
                if cc and _chu_trong(tu_tru, cc["kyThuat"]):
                    sang += 1
                continue
            if re.match(r"^(NC|NEN|KN)\b", sach):
                sang += 1
                continue
            hit_qh = any(
                len(set(q["chu"])) >= 2
                and all(_re_chu(ch).search(sach) for ch in set(q["chu"]))
                and re.search({"hop": "hợp|củng|hội", "xung": "xung", "hinh": "hình", "hai": "hại", "pha": "phá"}[q["loai"]], sach)
                for q in qhs
            )
            if hit_qh:
                sang += 1
                continue
            if _o_cua_van(dt, sach) or _chu_trong(tu_tru, sach):
                sang += 1
    return sang, tong


def _gom_doan_bai(muc_list: list[dict]) -> list[dict]:
    out: list[dict] = []
    for m in muc_list:
        for k in m.get("khoi") or []:
            if k.get("kieu") == "doan":
                out.append(k)
        out.extend(_gom_doan_bai(m.get("con") or []))
    return out


def _gom_tat_ca_chu(res: dict) -> list[str]:
    lines: list[str] = []
    pl = res["phieu_luan"]
    bai = res["bai"]
    lines.append(bai.get("tieuDe", ""))
    lines.append(pl.get("dinhGiong", ""))
    for m in bai.get("mo") or []:
        lines.extend(k["text"] for k in _gom_doan_bai([m]))
    for ch in bai.get("chuong") or []:
        for k in ch.get("khoi") or []:
            if k.get("kieu") == "doan":
                lines.append(k["text"])
        lines.extend(k["text"] for k in _gom_doan_bai(ch.get("muc") or []))
    for cp in pl.get("chuong") or []:
        for k in cp.get("k") or []:
            lines.append(k.get("loi", ""))
            if k.get("ly"):
                lines.append(k["ly"])
            if k.get("viecNenLam"):
                lines.append(k["viecNenLam"])
    for n in pl.get("nam") or []:
        lines.append(n.get("chuDe", ""))
        if n.get("viecNenLam"):
            lines.append(n["viecNenLam"])
    return [ln for ln in lines if ln.strip()]


def cham_50() -> dict[str, Any]:
    lint_mod = _load_lint()
    muc_thay, nhay_cam = lint_mod.load_tu_dien()
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    raw = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))
    ds = raw["dac_trung"]
    bo = bo_luan.BoLuanBatTu()

    chi_tiet: list[dict[str, Any]] = []
    cong_dem = Counter()
    tong_tu_ds: list[int] = []
    ti_le_chip_ds: list[float] = []

    for dt in ds:
        res1 = bo.luan_mot_la_so(dt)
        res2 = bo.luan_mot_la_so(dt)
        pl = res1["phieu_luan"]
        bai = res1["bai"]

        # 1. Truy nguyên 100%
        thieu_tn = 0
        tong_doan_ch = 0
        for idx_c, ch_b in enumerate(bai["chuong"]):
            cp = pl["chuong"][idx_c]
            k_map = {k["ma"]: k for k in cp["k"]}
            doans = [k for k in (ch_b.get("khoi") or []) if k.get("kieu") == "doan"] + _gom_doan_bai(ch_b.get("muc") or [])
            for d in doans:
                if ch_b["so"] == 7 and d["text"].strip() == viet.KHUYEN_CAO_7:
                    continue
                tong_doan_ch += 1
                mks = d.get("maK") or []
                if not mks or any(
                    (mk not in k_map) or not (k_map[mk].get("truong") or {}).get("y_luan_id") or not (k_map[mk].get("truong") or {}).get("nguon")
                    for mk in mks
                ):
                    thieu_tn += 1
        g1 = tong_doan_ch > 0 and thieu_tn == 0

        # 2. Tỉ lệ chip sáng ô >= 85%
        sang, tong_chip = _do_chip_sang(dt, pl)
        tl_chip = round(100.0 * sang / max(1, tong_chip), 2)
        ti_le_chip_ds.append(tl_chip)
        g2 = tl_chip >= 85.0

        # 3. Đã soát 100%
        chua_soat = sum(
            1 for cp in pl["chuong"] for k in cp["k"] if (k.get("truong") or {}).get("soat") != "dat"
        )
        g3 = chua_soat == 0

        # 4. Mâu thuẫn đứng rời == 0 (kiểm trên kết luận cùng (chương, chủ đề) chưa ghép đôi)
        mau_thuan = 0
        for cp in pl["chuong"]:
            theo_cd: dict[str, set[str]] = {}
            for k in cp["k"]:
                yid = (k.get("truong") or {}).get("y_luan_id", "")
                item = bo.dl.kho.get(yid)
                if not item:
                    continue
                cuc = item.get("cuc")
                if cuc in ("tot", "xau") and not any(c.strip() in k["loi"] for c in viet.CONG_NOI_DOI_LAP):
                    theo_cd.setdefault(item.get("chu_de", ""), set()).add(cuc)
            for cucs in theo_cd.values():
                if "tot" in cucs and "xau" in cucs:
                    mau_thuan += 1
        g4 = mau_thuan == 0

        # 5. Lặp cụm 4 chữ <= 2 lần mỗi chương
        max_lap_4 = 0
        for ch_b in bai["chuong"]:
            txt = " ".join(d["text"] for d in ([k for k in (ch_b.get("khoi") or []) if k.get("kieu") == "doan"] + _gom_doan_bai(ch_b.get("muc") or [])))
            if ch_b["so"] == 10:
                # Ý chính của từng Đại vận cũng là lời đọc, phải tính cùng các đoạn năm.
                def y_chinh_bang(mucs):
                    out = []
                    for m in mucs:
                        for k in m.get("khoi") or []:
                            if k.get("kieu") == "bang":
                                out.extend(str(row[-1]) for row in k.get("hang") or [])
                        out.extend(y_chinh_bang(m.get("con") or []))
                    return out
                txt += " " + " ".join(y_chinh_bang(ch_b.get("muc") or []))
            words = [w.lower() for w in re.findall(r"[^\W\d_]+", txt, flags=re.UNICODE)]
            grams = [tuple(words[i : i + 4]) for i in range(max(0, len(words) - 3))]
            if grams:
                _, top_cnt = Counter(grams).most_common(1)[0]
                if top_cnt > max_lap_4:
                    max_lap_4 = top_cnt
        g5 = max_lap_4 <= 2

        # 6. Tất định 2 lần chạy khớp từng byte
        g6 = hashlib.sha256(_canonical(res1).encode("utf-8")).hexdigest() == hashlib.sha256(_canonical(res2).encode("utf-8")).hexdigest()

        # 7. Lint chữ chan == 0
        van_ban_lines = _gom_tat_ca_chu(res1)
        chan_cnt = 0
        chan_msgs: list[str] = []
        for idx_ln, ln in enumerate(van_ban_lines):
            if ln.strip() == viet.KHUYEN_CAO_7:
                continue
            r_lint = lint_mod.lint_text(
                ln,
                tu_dien_chan=t_chan,
                tu_dien_canh_bao=t_cb,
                tu_nhay_cam=nhay_cam,
                context_label=f"{dt['ma']}:{idx_ln}",
                cho_phep_sao_cung=True,
            )
            chan_errs = r_lint.get("chan") or []
            if chan_errs:
                chan_cnt += len(chan_errs)
                chan_msgs.extend(f"{e['vi_tri']}: {e['chi_tiet']}" for e in chan_errs)
        g7 = chan_cnt == 0

        # 8. KHUYEN_CAO_7 ở cuối Chương 7 đúng 1 lần
        ch7 = bai["chuong"][6]
        ch7_doans = _gom_doan_bai(ch7.get("muc") or []) + [k for k in (ch7.get("khoi") or []) if k.get("kieu") == "doan"]
        all_kc7 = sum(1 for ln in van_ban_lines if viet.KHUYEN_CAO_7 in ln)
        g8 = bool(ch7_doans) and ch7_doans[-1]["text"].strip() == viet.KHUYEN_CAO_7 and all_kc7 == 1

        # 9. Phạm vi: 0 Dụng/Hỉ/Kỵ, 0 phán cát hung, 0 thẻ TY-01..04/09
        full_blob = _canonical(res1)
        pv_hits = FORBIDDEN_PHAM_VI_RE.findall(full_blob) + FORBIDDEN_TY_RE.findall(full_blob)
        g9 = len(pv_hits) == 0 and pl.get("nen") is None and pl.get("thieu") == []

        # 10. Đủ 10 chương, Chương 10 có bảng 10 đại vận + >= 5 lưu niên, độ dài cân đối
        bai_lines = (
            [k["text"] for m in bai.get("mo") or [] for k in _gom_doan_bai([m])]
            + [
                k["text"]
                for ch_b in bai["chuong"]
                for k in ([x for x in (ch_b.get("khoi") or []) if x.get("kieu") == "doan"] + _gom_doan_bai(ch_b.get("muc") or []))
            ]
        )
        tong_tu = sum(_dem_chu(ln) for ln in bai_lines if ln.strip() != viet.KHUYEN_CAO_7)
        tong_tu_ds.append(tong_tu)
        ch_ok = all(len(cp["k"]) >= 1 for cp in pl["chuong"])
        bang_dv = bai["chuong"][9]["muc"][1]["khoi"][0]["hang"]
        g10 = ch_ok and len(bang_dv) == len(dt.get("ds_dai_van") or []) and len(pl["nam"]) == len(dt.get("ds_luu_nien") or []) and 1200 <= tong_tu <= 5000

        gates = {
            "g1_truy_nguyen": g1,
            "g2_chip_sang_85": g2,
            "g3_da_soat": g3,
            "g4_mau_thuan_0": g4,
            "g5_lap_4gram_2": g5,
            "g6_tat_dinh": g6,
            "g7_lint_chan_0": g7,
            "g8_khuyen_cao_7": g8,
            "g9_pham_vi_0": g9,
            "g10_do_dai_du_chuong": g10,
        }
        for k_g, ok in gates.items():
            if ok:
                cong_dem[k_g] += 1

        chi_tiet.append({
            "ma": dt["ma"],
            "dat_tat_ca": all(gates.values()),
            "gates": gates,
            "ti_le_chip": tl_chip,
            "max_lap_4": max_lap_4,
            "tong_tu": tong_tu,
            "chan_msgs": chan_msgs[:5],
            "pv_hits": pv_hits[:5],
        })

    n = len(ds)
    ket_qua = {
        "tong_la_so": n,
        "dat_tat_ca_10_cong": sum(1 for x in chi_tiet if x["dat_tat_ca"]),
        "thong_ke_cong": {k: cong_dem[k] for k in sorted(chi_tiet[0]["gates"].keys())},
        "ti_le_chip_min": min(ti_le_chip_ds),
        "ti_le_chip_tb": round(sum(ti_le_chip_ds) / n, 2),
        "ti_le_chip_max": max(ti_le_chip_ds),
        "tong_tu_min": min(tong_tu_ds),
        "tong_tu_tb": round(sum(tong_tu_ds) / n, 1),
        "tong_tu_max": max(tong_tu_ds),
        "ca_khong_dat": [x for x in chi_tiet if not x["dat_tat_ca"]][:10],
    }
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(ket_qua, ensure_ascii=False, indent=2), encoding="utf-8")
    return ket_qua


if __name__ == "__main__":
    kq = cham_50()
    print(f"DAT_10_CONG: {kq['dat_tat_ca_10_cong']}/{kq['tong_la_so']}")
    for k, v in kq["thong_ke_cong"].items():
        print(f"  {k}: {v}/{kq['tong_la_so']}")
    print(f"Chip sang (%): min={kq['ti_le_chip_min']}, tb={kq['ti_le_chip_tb']}, max={kq['ti_le_chip_max']}")
    print(f"Do dai (tu): min={kq['tong_tu_min']}, tb={kq['tong_tu_tb']}, max={kq['tong_tu_max']}")
    if kq["ca_khong_dat"]:
        print("LOI MAU:", json.dumps(kq["ca_khong_dat"][:3], ensure_ascii=False, indent=2))
    sys.exit(0 if kq["dat_tat_ca_10_cong"] == kq["tong_la_so"] else 1)
