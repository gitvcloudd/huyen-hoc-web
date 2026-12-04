#!/usr/bin/env python3
"""Xuất 5 bài mẫu cung Mệnh dạng HTML hai cột (Bài nền / Căn cứ từng câu) từ 50 lá số giả."""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
BAI_50_PATH = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_menh_50.json"
OUT_DIR = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "mau_menh"

TU_VI_PHU = {"Tử Vi", "Thiên Phủ"}
SAT_PHA_THAM = {"Thất Sát", "Phá Quân", "Tham Lang"}
CO_NGUYET_DONG_LUONG = {"Thiên Cơ", "Thái Âm", "Thiên Đồng", "Thiên Lương"}

CSS = """
:root {
  --bg: #f8f5ee;
  --card: #fffdf8;
  --ink: #1f1b18;
  --muted: #665e57;
  --line: #e4ddd0;
  --accent: #a8322a;
  --accent-soft: #f7eae8;
  --ok-bg: #e7f3ec;
  --ok-ink: #1f6142;
  --trend-bg: #eef2f7;
  --trend-ink: #274a78;
  --cond-bg: #fbf2df;
  --cond-ink: #7a5210;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.65;
}
header {
  background: var(--card);
  border-bottom: 1px solid var(--line);
  padding: 20px 28px;
}
.badge-demo {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}
h1 { margin: 4px 0 6px; font-size: 22px; }
.meta { color: var(--muted); font-size: 14px; display: flex; flex-wrap: wrap; gap: 14px; }
.layout {
  max-width: 1280px;
  margin: 24px auto;
  padding: 0 24px 48px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 24px;
  align-items: start;
}
@media (max-width: 900px) {
  .layout { grid-template-columns: 1fr; }
}
.panel {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 22px 24px;
}
.panel h2 {
  margin: 0 0 14px;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--accent);
  border-bottom: 1px solid var(--line);
  padding-bottom: 8px;
}
.item-btn {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 10px;
  cursor: pointer;
  font: inherit;
  color: inherit;
  transition: background 0.15s, border-color 0.15s;
}
.item-btn:hover { background: #f2ece1; }
.item-btn.active {
  background: var(--accent-soft);
  border-color: #dfb4b0;
}
.item-kind {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 4px;
}
.cite-card {
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 12px;
  background: #fcfaf5;
}
.cite-card.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(168, 50, 42, 0.12);
}
.cite-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.yid { font-family: ui-monospace, Consolas, monospace; font-size: 12px; color: var(--muted); }
.conf {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 999px;
}
.conf-thang { background: var(--ok-bg); color: var(--ok-ink); }
.conf-xu { background: var(--trend-bg); color: var(--trend-ink); }
.conf-dk { background: var(--cond-bg); color: var(--cond-ink); }
.quote-box {
  border-left: 3px solid var(--line);
  padding: 6px 10px;
  margin: 8px 0;
  font-size: 13.5px;
  background: #fff;
}
.quote-src { font-size: 12px; font-weight: 600; color: var(--muted); margin-bottom: 3px; }
"""

JS = """
<script>
document.addEventListener('DOMContentLoaded', () => {
  const btns = document.querySelectorAll('.item-btn');
  const cards = document.querySelectorAll('.cite-card');
  function selectIdx(idx) {
    btns.forEach(b => b.classList.toggle('active', b.dataset.idx === idx));
    cards.forEach(c => c.classList.toggle('active', c.dataset.idx === idx));
    const target = document.querySelector(`.cite-card[data-idx="${idx}"]`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  btns.forEach(b => b.addEventListener('click', () => selectIdx(b.dataset.idx)));
  if (btns.length) selectIdx(btns[0].dataset.idx);
});
</script>
"""


def menh_cung(bai: dict) -> dict:
    dt = bai["dac_trung"]
    idx = dt["thong_tin"]["cung_menh"]
    return dt["cung"][idx]


def pick_5_diverse(ds_bai: list[dict]) -> list[tuple[str, str, dict]]:
    used: set[str] = set()
    chosen: list[tuple[str, str, dict]] = []

    def add_pick(slug: str, label: str, b: dict):
        used.add(b["ma"])
        chosen.append((slug, label, b))

    # 1. Tử Vi / Thiên Phủ
    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & TU_VI_PHU and b["ma"] not in used:
            add_pick("01_tu_vi_thien_phu", "Nhóm Tử Vi / Thiên Phủ", b)
            break

    # 2. Vô Chính Diệu
    for b in ds_bai:
        if b["chuong"][0]["vo_chinh_dieu"] and b["ma"] not in used:
            add_pick("02_vo_chinh_dieu", "Mệnh Vô Chính Diệu (mượn đối cung)", b)
            break

    # 3. Sát Phá Tham
    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & SAT_PHA_THAM and b["ma"] not in used:
            add_pick("03_sat_pha_tham", "Nhóm Sát – Phá – Tham", b)
            break

    # 4. Cơ Nguyệt Đồng Lương
    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & CO_NGUYET_DONG_LUONG and b["ma"] not in used:
            add_pick("04_co_nguyet_dong_luong", "Nhóm Cơ – Nguyệt – Đồng – Lương", b)
            break

    # 5. Có Tuần/Triệt + nhiều câu bổ sung nhất
    rem = [b for b in ds_bai if b["ma"] not in used]
    rem.sort(
        key=lambda b: (
            int(menh_cung(b).get("tuan") or menh_cung(b).get("triet")),
            len(b["chuong"][0]["cac_muc"]),
        ),
        reverse=True,
    )
    if rem:
        add_pick("05_tuan_triet_va_tu_hoa", "Có Tuần/Triệt & nhiều câu bổ sung", rem[0])

    return chosen


CHU_DE_TV = {
    "tinh_cach": "Tính cách", "ngoai_hinh": "Ngoại hình", "tai_nang": "Tài năng",
    "cong_viec": "Công việc", "tien_bac": "Tiền bạc", "tinh_cam": "Tình duyên",
    "gia_dinh": "Gia đình", "con_cai": "Con cái", "ban_be": "Bạn bè, cộng sự",
    "suc_khoe": "Sức khỏe", "nha_cua": "Nhà đất", "di_xa": "Đi xa",
    "phuc_duc": "Phúc đức", "thoi_van": "Vận hạn",
}


def conf_cls(label: str) -> str:
    if label == "Rõ nét":
        return "conf-thang"
    if label == "Tùy điều kiện":
        return "conf-dk"
    return "conf-xu"


def render_html(label: str, bai: dict) -> str:
    dt = bai["dac_trung"]
    tt = dt["thong_tin"]
    mc = menh_cung(bai)
    ch = bai["chuong"][0]
    majors = [f"{s['ten']} ({s.get('trang_thai') or s.get('mieu_vuong') or '-'})" for s in mc["sao"] if s.get("loai") == "chinh"]
    sao_mo_ta = ", ".join(majors) if majors else "Vô Chính Diệu"
    tt_notes = []
    if mc.get("tuan"):
        tt_notes.append("Tuần")
    if mc.get("triet"):
        tt_notes.append("Triệt")
    tuan_triet = " · ".join(tt_notes) if tt_notes else "Không Tuần/Triệt"

    left_items = []
    right_cards = []
    for idx, muc in enumerate(ch["cac_muc"]):
        # Cột Đọc bài giữ văn xuôi liền mạch, không lộ nhãn kỹ thuật nội bộ hay nhãn độ chắc
        left_items.append(
            f'<button type="button" class="item-btn" data-idx="{idx}">'
            f'<div>{html.escape(muc["text"])}</div>'
            f"</button>"
        )
        quotes_html = []
        for cc in muc.get("can_cu") or []:
            sach = html.escape(str(cc.get("sach", "")))
            trang = html.escape(str(cc.get("trang", "")))
            eq = html.escape(str(cc.get("exact_quote", "")))
            rid = cc.get("rule_id")
            quotes_html.append(
                f'<div class="quote-box">'
                f'<div class="quote-src">Luật #{rid} — {sach} ({trang})</div>'
                f'<div>{eq}</div>'
                f"</div>"
            )
        rids_str = ", ".join(str(x) for x in (muc.get("rule_ids") or [])[:12])
        if len(muc.get("rule_ids") or []) > 12:
            rids_str += f" … (+{len(muc['rule_ids']) - 12})"
        cd_key = muc.get("chu_de", "")
        cd_label = CHU_DE_TV.get(cd_key, "Tính cách" if muc["loai_muc"] == "doan_loi" else cd_key)
        right_cards.append(
            f'<div class="cite-card" data-idx="{idx}">'
            f'<div class="cite-head">'
            f'<span><strong>{html.escape(cd_label)}</strong> <span class="yid">({html.escape(str(muc.get("y_luan_id", "")))})</span></span>'
            f'<span class="conf {conf_cls(muc.get("nhan_do_chac", ""))}">{html.escape(muc.get("nhan_do_chac", ""))}</span>'
            f"</div>"
            f'<div style="font-size:12px;color:var(--muted);margin-bottom:6px;">rule_ids: {html.escape(rids_str)} · Soát: {html.escape(str(muc.get("soat_trung_thanh", "")))}</div>'
            + "".join(quotes_html)
            + "</div>"
        )

    return f"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{html.escape(bai['ma'])} — {html.escape(label)} · Mẫu WP5</title>
  <style>{CSS}</style>
</head>
<body>
  <header>
    <div class="badge-demo">Lá số giả lập WP5 · Không dùng dữ liệu người thật · Nam phái (Tam hợp)</div>
    <h1>{html.escape(bai['ma'])} — {html.escape(label)}</h1>
    <div class="meta">
      <span>Giới tính: <strong>{html.escape(tt.get('gioi_tinh', ''))}</strong></span>
      <span>Cung Mệnh tại: <strong>{html.escape(mc.get('chi', ''))}</strong></span>
      <span>Chính tinh: <strong>{html.escape(sao_mo_ta)}</strong></span>
      <span>{html.escape(tuan_triet)}</span>
      <span>Thế sao: <code>{html.escape(ch.get('the_sao_id', ''))}</code></span>
    </div>
  </header>
  <main class="layout">
    <section class="panel">
      <h2>Luận giải cung Mệnh (theo sách) — bấm từng đoạn để xem căn cứ</h2>
      {''.join(left_items)}
    </section>
    <section class="panel">
      <h2>Căn cứ sách gốc theo từng mục</h2>
      {''.join(right_cards)}
    </section>
  </main>
  {JS}
</body>
</html>
"""


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = json.loads(BAI_50_PATH.read_text(encoding="utf-8"))
    picks = pick_5_diverse(data["bai"])
    index_links = []
    for slug, label, bai in picks:
        fname = f"{slug}_{bai['ma']}.html"
        out_p = OUT_DIR / fname
        out_p.write_text(render_html(label, bai), encoding="utf-8")
        index_links.append((fname, bai["ma"], label, bai["chuong"][0]["the_sao_id"]))
        print(f"HTML_OK: {fname} ({out_p.stat().st_size:,} bytes)")

    lis = "".join(
        f'<li><a href="{html.escape(fn)}"><strong>{html.escape(ma)}</strong> — {html.escape(lb)}</a> <code>{html.escape(ts)}</code></li>'
        for fn, ma, lb, ts in index_links
    )
    idx_html = f"""<!doctype html>
<html lang="vi">
<head><meta charset="utf-8"><title>5 bài mẫu cung Mệnh (WP5)</title><style>{CSS}</style></head>
<body>
  <header>
    <div class="badge-demo">WP5 · Lát mỏng cung Mệnh · Nam phái</div>
    <h1>5 bài mẫu lá số giả lập để đọc duyệt</h1>
  </header>
  <main class="layout" style="grid-template-columns:1fr;">
    <section class="panel">
      <h2>Danh sách 5 mẫu đa dạng</h2>
      <ul>{lis}</ul>
    </section>
  </main>
</body>
</html>"""
    (OUT_DIR / "index.html").write_text(idx_html, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
