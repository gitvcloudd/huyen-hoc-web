#!/usr/bin/env python3
"""Xuất 5 bài mẫu 12 cung + Chương Tổng quan dạng HTML hai cột từ 50 lá số giả (WP6 Bước 5)."""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

REPO_ROOT = Path(__file__).resolve().parents[3]
BAI_12C_PATH = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "bai_12_cung_50.json"
OUT_DIR = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "mau_12_cung"

TU_VI_PHU = {"Tử Vi", "Thiên Phủ"}
SAT_PHA_THAM = {"Thất Sát", "Phá Quân", "Tham Lang"}
CO_NGUYET_DONG_LUONG = {"Thiên Cơ", "Thái Âm", "Thiên Đồng", "Thiên Lương"}

CHU_DE_TV = {
    "tinh_cach": "Tính cách", "ngoai_hinh": "Ngoại hình", "tai_nang": "Tài năng",
    "cong_viec": "Công việc", "tien_bac": "Tiền bạc", "tinh_cam": "Tình duyên",
    "gia_dinh": "Gia đình", "con_cai": "Con cái", "ban_be": "Bạn bè, cộng sự",
    "suc_khoe": "Sức khỏe", "nha_cua": "Nhà đất", "di_xa": "Đi xa",
    "phuc_duc": "Phúc đức", "thoi_van": "Vận hạn",
}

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
  padding: 20px 28px 16px;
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
.tabs-wrap {
  max-width: 1280px;
  margin: 18px auto 0;
  padding: 0 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tab-btn {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  border-radius: 8px;
  padding: 7px 12px;
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.tab-btn:hover { background: #f2ece1; }
.tab-btn.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.tab-cnt {
  opacity: 0.72;
  font-size: 12px;
  margin-left: 4px;
}
.layout {
  max-width: 1280px;
  margin: 16px auto 48px;
  padding: 0 24px;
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
.ch-meta {
  font-size: 13px;
  color: var(--muted);
  margin: -6px 0 14px;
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
.jump-link {
  display: inline-block;
  margin-top: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent);
  background: #fff;
  border: 1px solid #dfb4b0;
  border-radius: 6px;
  padding: 2px 9px;
  cursor: pointer;
}
.jump-link:hover { background: var(--accent); color: #fff; }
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
.hidden { display: none; }
"""

JS = """
<script>
document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.chapter-panel');

  function activateChapter(chName) {
    tabBtns.forEach(t => t.classList.toggle('active', t.dataset.ch === chName));
    panels.forEach(p => p.classList.toggle('hidden', p.dataset.ch !== chName));
    const activePanel = document.querySelector(`.chapter-panel[data-ch="${chName}"]`);
    if (activePanel) {
      const firstBtn = activePanel.querySelector('.item-btn');
      if (firstBtn) selectItem(activePanel, firstBtn.dataset.idx);
    }
  }

  function selectItem(panel, idx) {
    panel.querySelectorAll('.item-btn').forEach(b => b.classList.toggle('active', b.dataset.idx === idx));
    panel.querySelectorAll('.cite-card').forEach(c => c.classList.toggle('active', c.dataset.idx === idx));
    const target = panel.querySelector(`.cite-card[data-idx="${idx}"]`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  tabBtns.forEach(t => t.addEventListener('click', () => activateChapter(t.dataset.ch)));
  panels.forEach(panel => {
    panel.querySelectorAll('.item-btn').forEach(b => {
      b.addEventListener('click', () => selectItem(panel, b.dataset.idx));
    });
    panel.querySelectorAll('.jump-link').forEach(j => {
      j.addEventListener('click', (ev) => {
        ev.stopPropagation();
        activateChapter(j.dataset.target);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  });

  if (tabBtns.length) activateChapter(tabBtns[0].dataset.ch);
});
</script>
"""


def word_count(txt: str) -> int:
    return len(re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", txt or "", flags=re.UNICODE))


def menh_cung(bai: dict) -> dict:
    dt = bai["dac_trung"]
    return dt["cung"][dt["thong_tin"]["cung_menh"]]


def menh_chapter(bai: dict) -> dict:
    for ch in bai["chuong"]:
        if ch["cung"] == "Mệnh":
            return ch
    return bai["chuong"][0]


def pick_5_diverse(ds_bai: list[dict]) -> list[tuple[str, str, dict]]:
    used: set[str] = set()
    chosen: list[tuple[str, str, dict]] = []

    def add_pick(slug: str, label: str, b: dict):
        used.add(b["ma"])
        chosen.append((slug, label, b))

    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & TU_VI_PHU and b["ma"] not in used:
            add_pick("01_tu_vi_thien_phu", "Nhóm Tử Vi / Thiên Phủ", b)
            break

    for b in ds_bai:
        if menh_chapter(b).get("vo_chinh_dieu") and b["ma"] not in used:
            add_pick("02_vo_chinh_dieu", "Mệnh Vô Chính Diệu (mượn đối cung)", b)
            break

    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & SAT_PHA_THAM and b["ma"] not in used:
            add_pick("03_sat_pha_tham", "Nhóm Sát – Phá – Tham", b)
            break

    for b in ds_bai:
        mc = menh_cung(b)
        majors = {s["ten"] for s in mc["sao"] if s.get("loai") == "chinh"}
        if majors & CO_NGUYET_DONG_LUONG and b["ma"] not in used:
            add_pick("04_co_nguyet_dong_luong", "Nhóm Cơ – Nguyệt – Đồng – Lương", b)
            break

    rem = [b for b in ds_bai if b["ma"] not in used]
    rem.sort(
        key=lambda b: (
            int(bool(menh_cung(b).get("tuan") or menh_cung(b).get("triet"))),
            sum(len(ch.get("cac_muc") or []) for ch in b["chuong"]),
        ),
        reverse=True,
    )
    if rem:
        add_pick("05_tuan_triet_va_tu_hoa", "Có Tuần/Triệt & giàu chi tiết nhất", rem[0])

    return chosen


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
    majors = [f"{s['ten']} ({s.get('trang_thai') or s.get('mieu_vuong') or '-'})" for s in mc["sao"] if s.get("loai") == "chinh"]
    sao_mo_ta = ", ".join(majors) if majors else "Vô Chính Diệu"
    total_words = sum(word_count(ch.get("van_ban", "")) for ch in bai["chuong"])
    total_items = sum(len(ch.get("cac_muc") or []) for ch in bai["chuong"])

    tabs_html = []
    chapters_html = []
    for ch in bai["chuong"]:
        ch_ten = ch["cung"]
        mucs = ch.get("cac_muc") or []
        ch_wc = word_count(ch.get("van_ban", ""))
        tabs_html.append(
            f'<button type="button" class="tab-btn" data-ch="{html.escape(ch_ten)}">'
            f'{html.escape(ch_ten)}<span class="tab-cnt">({len(mucs)})</span></button>'
        )

        left_items = []
        right_cards = []
        for idx, muc in enumerate(mucs):
            jump_btn = ""
            if ch_ten == "Tổng quan" and muc.get("cung_dich"):
                dst = muc["cung_dich"]
                jump_btn = (
                    f'<span role="button" tabindex="0" class="jump-link" data-target="{html.escape(dst)}">'
                    f'Xem cung {html.escape(dst)} →</span>'
                )
            left_items.append(
                f'<button type="button" class="item-btn" data-idx="{idx}">'
                f'<div>{html.escape(muc["text"])}</div>'
                f'{jump_btn}'
                f'</button>'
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
                    f'</div>'
                )
            rids_str = ", ".join(str(x) for x in (muc.get("rule_ids") or [])[:12])
            if len(muc.get("rule_ids") or []) > 12:
                rids_str += f" … (+{len(muc['rule_ids']) - 12})"
            cd_key = muc.get("chu_de", "")
            cd_label = CHU_DE_TV.get(cd_key, cd_key)
            dich_tag = f' · Cung {html.escape(muc["cung_dich"])}' if muc.get("cung_dich") else ""
            right_cards.append(
                f'<div class="cite-card" data-idx="{idx}">'
                f'<div class="cite-head">'
                f'<span><strong>{html.escape(cd_label)}{dich_tag}</strong> '
                f'<span class="yid">({html.escape(str(muc.get("y_luan_id", "")))})</span></span>'
                f'<span class="conf {conf_cls(muc.get("nhan_do_chac", ""))}">{html.escape(muc.get("nhan_do_chac", ""))}</span>'
                f'</div>'
                f'<div style="font-size:12px;color:var(--muted);margin-bottom:6px;">rule_ids: {html.escape(rids_str)} · Soát: {html.escape(str(muc.get("soat_trung_thanh", "")))}</div>'
                + "".join(quotes_html)
                + '</div>'
            )

        ts_info = f' · Thế sao: <code>{html.escape(ch["the_sao_id"])}</code>' if ch.get("the_sao_id") else ""
        vcd_info = " · Vô Chính Diệu (mượn đối cung)" if ch.get("vo_chinh_dieu") else ""
        chapters_html.append(
            f'<div class="layout chapter-panel hidden" data-ch="{html.escape(ch_ten)}">'
            f'<section class="panel">'
            f'<h2>{html.escape(ch_ten)} — Bài luận nền</h2>'
            f'<div class="ch-meta">{len(mucs)} mục · {ch_wc} chữ{vcd_info}{ts_info}</div>'
            f'{"".join(left_items)}'
            f'</section>'
            f'<section class="panel">'
            f'<h2>Căn cứ sách gốc ({html.escape(ch_ten)})</h2>'
            f'{"".join(right_cards)}'
            f'</section>'
            f'</div>'
        )

    return f"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{html.escape(bai['ma'])} — {html.escape(label)} · Mẫu 12 cung WP6</title>
  <style>{CSS}</style>
</head>
<body>
  <header>
    <div class="badge-demo">Lá số giả lập WP6 · Không dùng dữ liệu người thật · Nam phái (Tam hợp)</div>
    <h1>{html.escape(bai['ma'])} — {html.escape(label)}</h1>
    <div class="meta">
      <span>Giới tính: <strong>{html.escape(tt.get('gioi_tinh', ''))}</strong></span>
      <span>Cung Mệnh tại: <strong>{html.escape(mc.get('chi', ''))}</strong></span>
      <span>Chính tinh Mệnh: <strong>{html.escape(sao_mo_ta)}</strong></span>
      <span>Tổng độ dài: <strong>{total_words:,} chữ</strong> ({total_items} mục / {len(bai['chuong'])} chương)</span>
    </div>
  </header>
  <nav class="tabs-wrap" aria-label="Chuyển chương">
    {"".join(tabs_html)}
  </nav>
  {"".join(chapters_html)}
  {JS}
</body>
</html>
"""


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = json.loads(BAI_12C_PATH.read_text(encoding="utf-8"))
    picks = pick_5_diverse(data["bai"])
    index_links = []
    for slug, label, bai in picks:
        fname = f"{slug}_{bai['ma']}.html"
        out_p = OUT_DIR / fname
        out_p.write_text(render_html(label, bai), encoding="utf-8")
        total_words = sum(word_count(ch.get("van_ban", "")) for ch in bai["chuong"])
        total_items = sum(len(ch.get("cac_muc") or []) for ch in bai["chuong"])
        index_links.append((fname, bai["ma"], label, total_words, total_items))
        print(f"HTML_12C_OK: {fname} ({total_words} words, {total_items} items, {out_p.stat().st_size:,} bytes)")

    lis = "".join(
        f'<li><a href="{html.escape(fn)}"><strong>{html.escape(ma)}</strong> — {html.escape(lb)}</a> '
        f'<span style="color:var(--muted);">({wc:,} chữ · {ic} mục · 13 chương)</span></li>'
        for fn, ma, lb, wc, ic in index_links
    )
    idx_html = f"""<!doctype html>
<html lang="vi">
<head><meta charset="utf-8"><title>5 bài mẫu 12 cung đầy đủ (WP6)</title><style>{CSS}</style></head>
<body>
  <header>
    <div class="badge-demo">Lá số giả lập WP6 · Không dùng dữ liệu người thật · Nam phái (Tam hợp)</div>
    <h1>5 bài mẫu Tử Vi 12 cung + Chương Tổng quan</h1>
  </header>
  <main class="layout" style="grid-template-columns:1fr;">
    <section class="panel">
      <h2>Danh sách 5 mẫu đa dạng (13 chương/bài)</h2>
      <ul>{lis}</ul>
    </section>
  </main>
</body>
</html>"""
    (OUT_DIR / "index.html").write_text(idx_html, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
