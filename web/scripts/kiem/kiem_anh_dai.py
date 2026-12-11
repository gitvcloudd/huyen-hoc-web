"""Kiểm vùng trắng do giới hạn texture trên hai ảnh Bát Tự bắt buộc."""
from pathlib import Path
from PIL import Image, ImageStat
import json

root = Path(__file__).resolve().parents[3] / 'docs/thiet_ke/anh_mau_lam_ngoc/r13'
rows = []
for width in (390, 1440):
    file = root / 'da_kho' / f'alt_{width}_sang_bat_tu_full.png'
    im = Image.open(file).convert('RGB')
    assert im.width == width, 'Ảnh ghép phải dùng điểm ảnh CSS'
    blank = []
    for y in range(0, im.height, 500):
        stat = ImageStat.Stat(im.crop((0, y, im.width, min(y+500, im.height))))
        if min(stat.mean) > 250 and max(stat.stddev) < 2:
            blank.append(y)
    foot = ImageStat.Stat(im.crop((0, im.height-100, im.width, im.height))).mean
    row = dict(file=file.name, width=im.width, height=im.height, blank_bands=blank, footer_rgb=foot)
    rows.append(row)
    assert not blank and min(foot) < 245, row
(root / 'kiem/anh_dai.json').write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(rows, ensure_ascii=False))
