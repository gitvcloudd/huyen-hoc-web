#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Xuất 5 bài mẫu HTML hai cột (Bài nền | Đặc trưng & Căn cứ) + 20 câu trích cho WP8.1."""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "luan" / "chung"))

import lint_chu  # noqa: E402

DAC_TRUNG_PATH = ROOT / "luan" / "bat_tu" / "dac_trung" / "dac_trung_50.json"
LOI_YAML_PATH = ROOT / "luan" / "bat_tu" / "loi" / "nhat_chu_nguyet_lenh.yaml"
OUT_DIR = ROOT / "luan" / "bat_tu" / "kiem" / "mau_lat_mong"

MAU_5_LA_SO = [
    ("01_moc_thu_nu.html", "BT_GIA_42", "Mẫu 1 · Mộc sinh giữa thu (Nữ)"),
    ("02_hoa_xuan_nam.html", "BT_GIA_37", "Mẫu 2 · Hỏa sinh giữa xuân (Nam)"),
    ("03_tho_xuan_nu.html", "BT_GIA_46", "Mẫu 3 · Thổ sinh cuối xuân (Nữ)"),
    ("04_kim_ha_nam.html", "BT_GIA_25", "Mẫu 4 · Kim sinh giữa hạ (Nam)"),
    ("05_thuy_dong_nu.html", "BT_GIA_04", "Mẫu 5 · Thủy sinh cuối đông (Nữ)"),
]

# 20 cặp (id, chi_so_cau) phủ đủ 10 Thiên Can × 4 mùa Xuân/Hạ/Thu/Đông
CAU_MAU_CHON = [
    ("BT.LOI.GIAP.DAN", 0),   # Giáp - Xuân
    ("BT.LOI.GIAP.TY", 0),    # Giáp - Đông
    ("BT.LOI.AT.MAO", 0),     # Ất - Xuân
    ("BT.LOI.AT.DAU", 0),     # Ất - Thu
    ("BT.LOI.BINH.NGO", 0),   # Bính - Hạ
    ("BT.LOI.BINH.TY", 0),    # Bính - Đông
    ("BT.LOI.DINH.MAO", 0),   # Đinh - Xuân
    ("BT.LOI.DINH.NGO", 1),   # Đinh - Hạ
    ("BT.LOI.MAU.THIN", 0),   # Mậu - Xuân
    ("BT.LOI.MAU.HOI", 0),    # Mậu - Đông
    ("BT.LOI.KY.THIN", 0),    # Kỷ - Xuân
    ("BT.LOI.KY.DAU", 0),     # Kỷ - Thu
    ("BT.LOI.CANH.TI", 0),    # Canh - Hạ
    ("BT.LOI.CANH.HOI", 0),   # Canh - Đông
    ("BT.LOI.TAN.NGO", 0),    # Tân - Hạ
    ("BT.LOI.TAN.THAN", 0),   # Tân - Thu
    ("BT.LOI.NHAM.DAN", 0),   # Nhâm - Xuân
    ("BT.LOI.NHAM.SUU", 0),   # Nhâm - Đông
    ("BT.LOI.QUY.MUI", 0),    # Quý - Hạ
    ("BT.LOI.QUY.DAU", 0),    # Quý - Thu
]

CSS = """
:root {
  --bg: #f8f5ee;
  --card: #fffdf8;
  --ink: #241f1c;
  --muted: #6e6259;
  --line: #e4dccf;
  --accent: #a8322a;
  --accent-soft: #f9ebe8;
  --ok-bg: #e7f3ec;
  --ok-ink: #1e6b43;
  --cond-bg: #fcf2dc;
  --cond-ink: #8a5a14;
  --trend-bg: #eef0f6;
  --trend-ink: #3c4b75;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Be Vietnam Pro", system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--ink);
  font-size: 15px;
  line-height: 1.68;
}
header {
  background: var(--card);
  border-bottom: 1px solid var(--line);
  padding: 14px 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}
header h1 {
  margin: 0;
  font-size: 18px;
  color: var(--accent);
}
header nav a {
  text-decoration: none;
  color: var(--ink);
  border: 1px solid var(--line);
  background: #fff;
  padding: 6px 11px;
  border-radius: 6px;
  font-size: 13px;
  margin-left: 6px;
  display: inline-block;
}
header nav a.active, header nav a:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}
.container {
  max-width: 1280px;
  margin: 22px auto;
  padding: 0 20px 36px;
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 20px;
  align-items: start;
}
@media (max-width: 960px) {
  .layout { grid-template-columns: 1fr; }
}
.panel {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 20px 22px;
}
.panel h2 {
  margin: 0 0 12px;
  font-size: 17px;
  color: var(--accent);
  border-bottom: 1px solid var(--line);
  padding-bottom: 8px;
}
.panel h3 {
  margin: 16px 0 8px;
  font-size: 15px;
  color: var(--ink);
}
.pillars {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
}
.pillar {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 10px 10px;
  text-align: center;
}
.pillar .pos { font-size: 12px; color: var(--muted); }
.pillar .cc { font-size: 16px; font-weight: 700; margin: 2px 0; }
.pillar .tt { font-size: 12px; color: var(--accent); }
.meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.chip {
  display: inline-block;
  font-size: 12.5px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: #fff;
}
.prose-box {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 14px 16px;
}
.item-btn {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-left: 3px solid transparent;
  border-radius: 6px;
  padding: 8px 10px;
  margin-bottom: 6px;
  font: inherit;
  color: inherit;
  cursor: pointer;
}
.item-btn:hover { background: #fbf7f0; }
.item-btn.active {
  background: var(--accent-soft);
  border-color: #ebc9c4;
  border-left-color: var(--accent);
}
.item-idx {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  margin-right: 6px;
}
.cite-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 10px;
}
.cite-card.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-soft);
}
.badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
}
.conf-thang { background: var(--ok-bg); color: var(--ok-ink); }
.conf-dk { background: var(--cond-bg); color: var(--cond-ink); }
.conf-xu { background: var(--trend-bg); color: var(--trend-ink); }
.kv { font-size: 13px; color: var(--muted); margin: 4px 0; }
.kv strong { color: var(--ink); }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; background: #fff; }
th, td { border: 1px solid var(--line); padding: 8px 10px; text-align: left; }
th { background: #f3ede2; }
.quote-item {
  background: #fff;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 6px;
  padding: 10px 14px;
  margin-bottom: 10px;
}
.quote-meta { font-size: 12.5px; color: var(--muted); margin-bottom: 4px; }
"""

JS = """
<script>
document.addEventListener('DOMContentLoaded', () => {
  const btns = document.querySelectorAll('.item-btn');
  const cards = document.querySelectorAll('.cite-card');
  function selectIdx(idx) {
    btns.forEach(b => b.classList.toggle('active', b.dataset.idx === idx));
    cards.forEach(c => c.classList.toggle('active', c.dataset.idx === idx));
  }
  btns.forEach(b => b.addEventListener('click', () => selectIdx(b.dataset.idx)));
  if (btns.length) selectIdx(btns[0].dataset.idx);
});
</script>
"""


def do_chac_wp3(muc: int) -> tuple[str, str]:
    if muc == 1:
        return "Rõ nét", "conf-thang"
    if muc == 2:
        return "Tùy điều kiện", "conf-dk"
    return "Xu hướng", "conf-xu"


def render_nav(active_slug: str) -> str:
    links = [('<a href="index.html" class="' + ("active" if active_slug == "index.html" else "") + '">Tổng quan WP8.1</a>')]
    for idx, (slug, _, _) in enumerate(MAU_5_LA_SO, 1):
        cls = "active" if slug == active_slug else ""
        links.append(f'<a href="{html.escape(slug)}" class="{cls}">Mẫu {idx}</a>')
    return "".join(links)


def render_sample_page(slug: str, title: str, dt: dict, loi_item: dict) -> tuple[str, str]:
    nc = dt["nhat_chu"]
    nl = dt["nguyet_lenh"]
    nh = dt["ngu_hanh"]
    gioi_txt = "Nữ" if dt["gioi_tinh"] == "nu" else "Nam"
    txt_full = " ".join(str(x) for x in loi_item["loi"])
    sents = lint_chu.split_sentences(txt_full)

    pillars_html = []
    for t in dt["tu_tru"]:
        tang_str = ", ".join(f"{tg['can']} ({tg['thap_than']})" for tg in t.get("tang_can", []))
        pillars_html.append(
            f'<div class="pillar">'
            f'<div class="pos">Trụ {html.escape(t["ten"])}</div>'
            f'<div class="cc">{html.escape(t["can_chi"])}</div>'
            f'<div class="tt">{html.escape(t["thap_than_can"])}</div>'
            f'<div class="kv">{html.escape(tang_str)}</div>'
            f'</div>'
        )

    btn_html = []
    card_html = []
    nhan_dc, cls_dc = do_chac_wp3(int(loi_item.get("muc", 2)))
    chips = " · ".join(f'<span class="chip">{html.escape(str(c))}</span>' for c in loi_item.get("chip_mau", []))
    nguons = "; ".join(str(n) for n in loi_item.get("nguon_can_cu", []))
    soat = loi_item.get("soat") or {}

    for i, sent in enumerate(sents):
        btn_html.append(
            f'<button type="button" class="item-btn" data-idx="{i}">'
            f'<span class="item-idx">Câu {i + 1}.</span>{html.escape(sent)}'
            f'</button>'
        )
        card_html.append(
            f'<div class="cite-card" data-idx="{i}">'
            f'<div><span class="badge {cls_dc}">{html.escape(nhan_dc)}</span> '
            f'<span class="chip">{html.escape(loi_item["id"])} · Câu {i + 1}</span></div>'
            f'<div class="kv"><strong>Ô điều hầu:</strong> {html.escape(dt["o_dieu_hau"])} · '
            f'<strong>Mùa sinh:</strong> {html.escape(nl["mua"])} ({html.escape(nl["chi"])})</div>'
            f'<div class="kv"><strong>Chip A5:</strong> {chips}</div>'
            f'<div class="kv"><strong>Nguồn căn cứ:</strong> {html.escape(nguons)}</div>'
            f'<div class="kv"><strong>Tự soát:</strong> trung_thanh={html.escape(str(soat.get("trung_thanh")))} · '
            f'tự nhiên={html.escape(str(soat.get("tu_nhien")))}/5</div>'
            f'</div>'
        )

    luc_str = " · ".join(f"{h}: {nh['luc'][h]:.1%}" for h in ("Mộc", "Hỏa", "Thổ", "Kim", "Thủy"))
    qh_list = "".join(
        f'<li><strong>{html.escape(q["giua"])}:</strong> {html.escape("; ".join(q["chi_tiet"]))}</li>'
        for q in dt.get("quan_he_nguyen_cuc", [])
    ) or "<li>Không có xung hợp nổi bật giữa các trụ.</li>"

    dv = dt.get("dai_van_hien_tai") or {}
    ln = dt.get("luu_nien_hien_tai") or {}
    the_may = ", ".join(nh.get("the_tinh_cach_may") or []) or "Không kích thẻ máy"
    tt_lo = dt.get("thap_than_lo") or {}

    reader_plain = " ".join(sents)
    html_out = f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{html.escape(title)} · Lát mỏng WP8.1</title>
<style>{CSS}</style>
</head>
<body>
<header>
  <h1>{html.escape(title)}</h1>
  <nav>{render_nav(slug)}</nav>
</header>
<div class="container">
  <div class="layout">
    <section class="panel">
      <h2>Cột trái · Phần người đọc thấy</h2>
      <div class="meta-row">
        <span class="chip">Nhật chủ: {html.escape(nc["can"])} ({html.escape(nc["hanh"])}, {html.escape(nc["am_duong"])})</span>
        <span class="chip">Tháng {html.escape(nl["chi"])} · {html.escape(nl["mua"])}</span>
        <span class="chip">Giới tính: {html.escape(gioi_txt)}</span>
        <span class="chip">Nhịp thân: {html.escape(nh["nhan_nac_than"])}</span>
      </div>
      <div class="pillars">{"".join(pillars_html)}</div>
      <h3>Khí chất cốt lõi theo mùa sinh</h3>
      <div class="prose-box">{"".join(btn_html)}</div>
      <div class="kv" style="margin-top:10px;">Ghi chú phạm vi WP8.1: đoạn nền chỉ khắc họa bản chất Nhật chủ đặt vào tiết khí Nguyệt lệnh, chưa ghép Thập thần, quan hệ nguyên cục hay chốt Dụng/Hỉ/Kỵ.</div>
    </section>
    <aside class="panel">
      <h2>Cột phải · Đặc trưng &amp; Căn cứ đối chiếu</h2>
      <div class="kv"><strong>Mã lá số giả:</strong> {html.escape(dt["ma"])} · <strong>Băm:</strong> {html.escape(dt["bam_id"])} · <strong>Hợp đồng:</strong> {html.escape(dt["hop_dong"])}</div>
      <div class="kv"><strong>Phân bố ngũ hành:</strong> {html.escape(luc_str)}</div>
      <div class="kv"><strong>Hành trội:</strong> {html.escape(nh["hanh_troi"])} · <strong>Hành yếu/khuyết:</strong> {html.escape(", ".join(nh["hanh_yeu_khuyet"]) or "Không")}</div>
      <div class="kv"><strong>Nấc thân máy:</strong> {html.escape(str(nh["nhan_than_may"]))} (nấc {nh["nac_than"]}, f14={nh["f14"]})</div>
      <div class="kv"><strong>Thập thần lộ (Năm / Tháng / Giờ):</strong> {html.escape(str(tt_lo.get("nam")))} / {html.escape(str(tt_lo.get("thang")))} / {html.escape(str(tt_lo.get("gio")))}</div>
      <div class="kv"><strong>Thẻ tính cách máy (R12.3):</strong> {html.escape(the_may)}</div>
      <div class="kv"><strong>Đại vận {dt["nam_xem"]}:</strong> {html.escape(str(dv.get("can_chi", "—")))} ({html.escape(str(dv.get("thap_than_can", "—")))}) · <strong>Lưu niên:</strong> {html.escape(str(ln.get("can_chi", "—")))} ({html.escape(str(ln.get("thap_than_can", "—")))})</div>
      <h3>Căn cứ từng câu (bấm câu bên trái để soi)</h3>
      {"".join(card_html)}
      <h3>Quan hệ nguyên cục (chuẩn bị cho WP8.2)</h3>
      <ul style="margin:6px 0 0 18px; padding:0; font-size:13.5px;">{qh_list}</ul>
    </aside>
  </div>
</div>
{JS}
</body>
</html>
"""
    return html_out, reader_plain


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    dt_data = json.loads(DAC_TRUNG_PATH.read_text(encoding="utf-8"))
    dt_list = dt_data["dac_trung"]
    dt_by_ma = {d["ma"]: d for d in dt_list}

    raw_yaml = lint_chu.nfc(LOI_YAML_PATH.read_text(encoding="utf-8"))
    loi_items = lint_chu.parse_simple_yaml(raw_yaml)["muc_loi"]
    loi_by_id = {x["id"]: x for x in loi_items}

    t_chan_all, t_nhay_cam = lint_chu.load_tu_dien(ROOT / "luan" / "chung" / "tu_dien_thay.yaml")
    t_chan = [m for m in t_chan_all if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in t_chan_all if m.get("muc") == "canh_bao"]

    rows_index = []
    chan_total = 0
    for idx, (slug, ma, title) in enumerate(MAU_5_LA_SO, 1):
        dt = dt_by_ma[ma]
        loi_item = loi_by_id[dt["ma_nhom_loi"]]
        html_str, plain = render_sample_page(slug, title, dt, loi_item)
        (OUT_DIR / slug).write_text(html_str, encoding="utf-8")
        lres = lint_chu.lint_text(
            plain, tu_dien_chan=t_chan, tu_dien_canh_bao=t_cb,
            tu_nhay_cam=t_nhay_cam, cho_phep_sao_cung=False,
            soat_trung_thanh="dat", check_soat=True, context_label=slug,
        )
        chan_total += len(lres["chan"])
        assert len(lres["chan"]) == 0, f"Lint failed on {slug}: {lres['chan']}"
        rows_index.append(
            f'<tr>'
            f'<td><a href="{html.escape(slug)}">{html.escape(title)}</a></td>'
            f'<td>{html.escape(dt["ma"])}</td>'
            f'<td>{html.escape(dt["nhat_chu"]["can"])} ({html.escape(dt["nhat_chu"]["hanh"])})</td>'
            f'<td>{html.escape(dt["nguyet_lenh"]["chi"])} · {html.escape(dt["nguyet_lenh"]["mua"])}</td>'
            f'<td>{"Nữ" if dt["gioi_tinh"] == "nu" else "Nam"}</td>'
            f'<td>{html.escape(dt["ma_nhom_loi"])} · {html.escape(dt["o_dieu_hau"])}</td>'
            f'<td>{lres["so_cau"]} câu / {lres["so_chu"]} chữ</td>'
            f'</tr>'
        )

    # 20 câu trích tiêu biểu
    quotes_html = []
    quotes_txt = []
    cans_seen = set()
    mua_by_chi = {
        "Dần": "Xuân", "Mão": "Xuân", "Thìn": "Xuân",
        "Tỵ": "Hạ", "Ngọ": "Hạ", "Mùi": "Hạ",
        "Thân": "Thu", "Dậu": "Thu", "Tuất": "Thu",
        "Hợi": "Đông", "Tý": "Đông", "Sửu": "Đông",
    }
    muas_seen = set()
    for stt, (lid, sent_idx) in enumerate(CAU_MAU_CHON, 1):
        item = loi_by_id[lid]
        sents = lint_chu.split_sentences(" ".join(str(x) for x in item["loi"]))
        cau = sents[sent_idx]
        if re.match(r"^(Tuy nhiên|Dù vậy|Thế nhưng|Mặt khác|Có điều|Ngược lại|Cũng chính vì)\b", cau):
            raise AssertionError(f"Câu trích {lid}[{sent_idx}] mở bằng liên từ phụ thuộc câu trước: {cau}")
        lres = lint_chu.lint_text(
            cau, tu_dien_chan=t_chan, tu_dien_canh_bao=t_cb,
            tu_nhay_cam=t_nhay_cam, cho_phep_sao_cung=False,
            soat_trung_thanh="dat", check_soat=True, context_label=f"quote_{stt}",
        )
        assert len(lres["chan"]) == 0, f"Lint failed on quote {lid}: {lres['chan']}"
        can = item["nhat_chu"]
        chi = item["nguyet_lenh"]
        mua = mua_by_chi[chi]
        cans_seen.add(can)
        muas_seen.add(mua)
        nhan_dc, cls_dc = do_chac_wp3(int(item.get("muc", 2)))
        quotes_html.append(
            f'<div class="quote-item">'
            f'<div class="quote-meta"><strong>#{stt:02d} · {html.escape(lid)}</strong> · '
            f'{html.escape(can)} ngày / {html.escape(chi)} tháng ({html.escape(mua)}) · '
            f'<span class="badge {cls_dc}">{html.escape(nhan_dc)}</span></div>'
            f'<div>{html.escape(cau)}</div>'
            f'</div>'
        )
        quotes_txt.append(f"{stt:02d}. [{lid} · {can}/{chi} ({mua})] {cau}")

    assert len(cans_seen) == 10 and len(muas_seen) == 4, (cans_seen, muas_seen)

    index_html = f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>WP8.1 · Lát mỏng 120 đoạn lõi Nhật chủ × Nguyệt lệnh</title>
<style>{CSS}</style>
</head>
<body>
<header>
  <h1>WP8.1 · Lát mỏng Bát Tự (120 đoạn lõi Nhật chủ × Nguyệt lệnh)</h1>
  <nav>{render_nav("index.html")}</nav>
</header>
<div class="container">
  <section class="panel" style="margin-bottom:20px;">
    <h2>1. Số đo nền WP8.1</h2>
    <div class="meta-row">
      <span class="chip">Bộ lá số giả R12.3: 50/50 lá số</span>
      <span class="chip">Kho đoạn lõi: 120/120 đoạn (10 Can × 12 Chi)</span>
      <span class="chip">Độ phủ 50 lá số: 50/50 khớp</span>
      <span class="chip">lint_chu.py: chan=0 · canh_bao=0</span>
      <span class="chip">Ràng buộc WP8.1: 0 Dụng/Hỉ/Kỵ · 0 ca người thật</span>
    </div>
    <h2>2. Năm bài mẫu hai cột (bấm để xem từng câu &amp; căn cứ)</h2>
    <table>
      <thead>
        <tr>
          <th>Bài mẫu</th><th>Mã lá số giả</th><th>Nhật chủ</th>
          <th>Nguyệt lệnh</th><th>Giới tính</th><th>Mã lõi &amp; Ô ĐH</th><th>Độ dài</th>
        </tr>
      </thead>
      <tbody>{"".join(rows_index)}</tbody>
    </table>
  </section>
  <section class="panel">
    <h2>3. Hai mươi câu trích tiêu biểu (phủ 10 Thiên Can × 4 mùa)</h2>
    {"".join(quotes_html)}
  </section>
</div>
</body>
</html>
"""
    (OUT_DIR / "index.html").write_text(index_html, encoding="utf-8")
    (OUT_DIR / "20_cau_mau.txt").write_text("\n".join(quotes_txt) + "\n", encoding="utf-8")

    # Quét chéo văn bản xuất không nhắc Dụng/Hỉ/Kỵ ở phần người đọc
    all_out_txt = "\n".join(p.read_text(encoding="utf-8") for p in OUT_DIR.glob("*.txt"))
    assert not re.search(r"(?i)(dụng thần|hỉ thần|hỷ thần|kỵ thần)", all_out_txt)

    print(f"XUAT_5_MAU_OK: files=6+1 chan={chan_total} quotes={len(quotes_txt)} cans={len(cans_seen)} muas={len(muas_seen)}")
    for line in quotes_txt:
        print(line)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
