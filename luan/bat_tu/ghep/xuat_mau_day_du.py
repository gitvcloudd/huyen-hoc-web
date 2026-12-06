#!/usr/bin/env python3
"""Xuất 5 bài mẫu HTML đầy đủ 11 tab hai cột (bài nền | căn cứ) + gói 50 câu phân tầng cho research."""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path
from typing import Any

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO_ROOT / "luan" / "bat_tu" / "ghep"))

import bo_luan  # noqa: E402

DAC_TRUNG_50 = REPO_ROOT / "luan" / "bat_tu" / "dac_trung" / "dac_trung_50.json"
OUT_HTML_DIR = REPO_ROOT / "luan" / "bat_tu" / "kiem" / "mau_day_du"
OUT_50_CAU = REPO_ROOT / "luan" / "bat_tu" / "kiem" / "mau_50_cau_soat.json"


def _chon_5_la_so_da_dang(ds: list[dict]) -> list[dict]:
    da_lay: list[dict] = []
    seen_hanh: set[str] = set()
    seen_than: set[str] = set()
    for x in ds:
        hanh = x["nhat_chu"]["hanh"]
        than = x["ngu_hanh"].get("nhan_than_may", "")
        if hanh not in seen_hanh or (len(seen_than) < 3 and than not in seen_than):
            da_lay.append(x)
            seen_hanh.add(hanh)
            seen_than.add(than)
        if len(da_lay) >= 5:
            break
    for x in ds:
        if len(da_lay) >= 5:
            break
        if x not in da_lay:
            da_lay.append(x)
    return da_lay[:5]


def _render_khoi(k: dict) -> str:
    kieu = k.get("kieu")
    if kieu == "doan":
        mk = f' <span class="mak">[{", ".join(k["maK"])}]</span>' if k.get("maK") else ""
        return f"<p>{html.escape(k['text'])}{mk}</p>"
    if kieu == "ds":
        tag = "ol" if k.get("so") else "ul"
        items = "".join(f"<li>{html.escape(str(m))}</li>" for m in k.get("muc") or [])
        return f"<{tag}>{items}</{tag}>"
    if kieu == "bang":
        dau = "".join(f"<th>{html.escape(str(h))}</th>" for h in k.get("dau") or [])
        hang = "".join(
            "<tr>" + "".join(f"<td>{html.escape(str(c))}</td>" for c in r) + "</tr>"
            for r in (k.get("hang") or [])
        )
        return f"<table><thead><tr>{dau}</tr></thead><tbody>{hang}</tbody></table>"
    return ""


def _render_muc(m: dict, level: int = 3) -> str:
    h = f"h{level}"
    parts = [f"<section><{h}>{html.escape(m['ten'])}</{h}>"]
    for k in m.get("khoi") or []:
        parts.append(_render_khoi(k))
    for c in m.get("con") or []:
        parts.append(_render_muc(c, min(4, level + 1)))
    parts.append("</section>")
    return "".join(parts)


def _render_bai_html(dt: dict, res: dict) -> str:
    pl = res["phieu_luan"]
    bai = res["bai"]
    sections = []

    # Tab 0: Tổng quan
    mo_left = "".join(_render_muc(m, 3) for m in bai["mo"])
    mo_right = (
        "<h3>Cấu trúc & Căn cứ nền</h3>"
        + "".join(f"<p><b>{html.escape(k)}:</b> {html.escape(v)}</p>" for k, v in pl["nc"].items())
        + "<h4>Cơ chế lõi</h4><ul>"
        + "".join(f"<li><b>{html.escape(c['ma'])}</b>: {html.escape(c['kyThuat'])}</li>" for c in pl["coChe"])
        + "</ul>"
    )
    sections.append(
        f'<article class="tab-sec"><h2>Tab 0 · Tổng quan — {html.escape(pl["dinhGiong"])}</h2>'
        f'<div class="cols"><div class="col-main">{mo_left}</div><aside class="col-cc">{mo_right}</aside></div></article>'
    )

    # Tabs 1..10
    for idx, ch in enumerate(bai["chuong"]):
        cp = pl["chuong"][idx]
        left = "".join(_render_khoi(k) for k in (ch.get("khoi") or [])) + "".join(_render_muc(m, 3) for m in ch["muc"])
        if cp.get("khongDu"):
            left += '<div class="kd"><em>Chưa trả lời: ' + html.escape("; ".join(cp["khongDu"])) + "</em></div>"
        right_items = []
        for k in cp["k"]:
            tr = k.get("truong") or {}
            right_items.append(
                f'<li><p><b>{html.escape(k["ma"])}</b> · <span>{html.escape(k["muc"])}</span> '
                f'<em>({html.escape(k.get("doChac", ""))})</em></p>'
                f'<p>{html.escape(k.get("ly", "") or "")}</p>'
                f'<p class="chip">{html.escape(k["canCu"])} · <code>{html.escape(tr.get("y_luan_id", ""))}</code></p></li>'
            )
        right = f"<h3>Căn cứ Chương {ch['so']}</h3><ol>{''.join(right_items)}</ol>"
        sections.append(
            f'<article class="tab-sec"><h2>Tab {ch["so"]} · {html.escape(ch["ten"])}</h2>'
            f'<div class="cols"><div class="col-main">{left}</div><aside class="col-cc">{right}</aside></div></article>'
        )

    return f"""<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>{html.escape(bai['tieuDe'])} ({html.escape(dt['ma'])})</title>
<style>
  body {{ font-family: system-ui, -apple-system, sans-serif; max-width: 1180px; margin: 24px auto; padding: 0 18px; color: #1b1916; background: #fbfaf7; line-height: 1.6; }}
  h1 {{ font-size: 1.45rem; border-bottom: 2px solid #c9bea6; padding-bottom: 10px; }}
  .tab-sec {{ margin: 24px 0; padding: 16px; background: #fff; border: 1px solid #e4dcc9; border-radius: 10px; }}
  .cols {{ display: grid; grid-template-columns: 1.35fr 1fr; gap: 24px; }}
  .col-cc {{ border-left: 1px solid #ece5d5; padding-left: 16px; font-size: 0.92rem; color: #463f37; }}
  .mak {{ color: #8c6a32; font-size: 0.82rem; }}
  .chip {{ font-size: 0.84rem; color: #5b4d3c; }}
  .kd {{ margin-top: 10px; padding: 8px 12px; background: #f6f2e9; border-radius: 6px; font-size: 0.9rem; }}
  table {{ width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.9rem; }}
  th, td {{ border: 1px solid #ded6c4; padding: 6px 8px; text-align: left; }}
  th {{ background: #f3eee3; }}
  @media (max-width: 820px) {{ .cols {{ grid-template-columns: 1fr; }} .col-cc {{ border-left: 0; border-top: 1px solid #ece5d5; padding-left: 0; padding-top: 12px; }} }}
</style>
</head>
<body>
<h1>{html.escape(bai['tieuDe'])} — {html.escape(dt['ma'])}</h1>
{"".join(sections)}
</body>
</html>"""


def _xuat_50_cau_phan_tang(ds: list[dict], bo: bo_luan.BoLuanBatTu) -> list[dict]:
    """Lấy đúng 50 đoạn phân tầng phủ cả 7 kho YAML và đủ 10 chương."""
    bo_ket: list[dict] = []
    da_lay_id: set[str] = set()
    theo_nguon: dict[str, list[dict]] = {}

    for dt in ds:
        res = bo.luan_mot_la_so(dt)
        for cp in res["phieu_luan"]["chuong"]:
            for k in cp["k"]:
                tr = k.get("truong") or {}
                yid = tr.get("y_luan_id", "")
                if not yid or yid in da_lay_id:
                    continue
                nguon_file = bo.dl.nguon_tep.get(yid, "khac")
                theo_nguon.setdefault(nguon_file, []).append({
                    "ma_la_so": dt["ma"],
                    "chuong": cp["so"],
                    "muc": k["muc"],
                    "tep_kho": nguon_file,
                    "y_luan_id": yid,
                    "can_cu": k["canCu"],
                    "dieu_kien": k["dieuKien"],
                    "nguon_goc": tr.get("nguon", ""),
                    "ly": k.get("ly", ""),
                    "cau_xuat_ra": k["loi"],
                })
                da_lay_id.add(yid)

    # Phân tầng theo 7 tệp YAML: lấy đều tới khi đủ 50 câu
    chi_tieu = {
        "nhat_chu_nguyet_lenh.yaml": 8,
        "do_manh.yaml": 6,
        "thap_than.yaml": 12,
        "quan_he.yaml": 8,
        "luc_than.yaml": 7,
        "than_sat.yaml": 5,
        "van_trinh.yaml": 4,
    }
    for fn, limit in chi_tieu.items():
        ds_fn = theo_nguon.get(fn) or []
        for idx, rec in enumerate(ds_fn[:limit]):
            bo_ket.append({"stt": len(bo_ket) + 1, **rec})

    # Nếu tệp nào thiếu ít hơn chỉ tiêu, bù tròn từ thap_than/quan_he/do_manh cho đủ đúng 50
    all_pool = [r for fn, arr in theo_nguon.items() for r in arr]
    da_chon_ids = {r["y_luan_id"] for r in bo_ket}
    for r in all_pool:
        if len(bo_ket) >= 50:
            break
        if r["y_luan_id"] not in da_chon_ids:
            bo_ket.append({"stt": len(bo_ket) + 1, **r})
            da_chon_ids.add(r["y_luan_id"])

    OUT_50_CAU.write_text(json.dumps(bo_ket, ensure_ascii=False, indent=2), encoding="utf-8")
    return bo_ket


def main() -> int:
    raw = json.loads(DAC_TRUNG_50.read_text(encoding="utf-8"))
    ds = raw["dac_trung"]
    bo = bo_luan.BoLuanBatTu()

    OUT_HTML_DIR.mkdir(parents=True, exist_ok=True)
    mau_5 = _chon_5_la_so_da_dang(ds)
    links: list[str] = []
    for idx, dt in enumerate(mau_5, 1):
        res = bo.luan_mot_la_so(dt)
        fn = f"{idx:02d}_{dt['ma']}.html"
        (OUT_HTML_DIR / fn).write_text(_render_bai_html(dt, res), encoding="utf-8")
        links.append(
            f'<li><a href="{fn}">{html.escape(fn)} — {html.escape(res["bai"]["tieuDe"])} '
            f'({html.escape(dt["ngu_hanh"].get("nhan_than_may", ""))})</a></li>'
        )

    index_html = f"""<!doctype html><html lang="vi"><head><meta charset="utf-8" /><title>5 Bài Mẫu Bát Tự Nền Đầy Đủ</title></head>
<body style="font-family:system-ui;max-width:760px;margin:32px auto;line-height:1.6">
<h1>5 Bài Mẫu Bát Tự Nền Đầy Đủ 11 Tab</h1><ul>{"".join(links)}</ul></body></html>"""
    (OUT_HTML_DIR / "index.html").write_text(index_html, encoding="utf-8")

    bo_50 = _xuat_50_cau_phan_tang(ds, bo)
    print(f"XUAT_5_MAU_OK: {OUT_HTML_DIR}")
    print(f"XUAT_50_CAU_OK: {len(bo_50)} cau -> {OUT_50_CAU}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
