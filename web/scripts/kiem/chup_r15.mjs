// Ảnh đọc bài và căn cứ trên ca giả; bổ sung cho các cổng tương tác có sẵn.
import { chromium, moTrang, den } from './chung.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir = path.resolve('../docs/thiet_ke/anh_mau_lam_ngoc/r15');
fs.mkdirSync(dir, { recursive: true });
const url = '/ho-so/kiemrnamchu/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026';
const b = await chromium.launch();
const results = [];
try {
  for (const width of [1440, 390]) for (const theme of ['sang', 'toi']) {
    const { ctx, p } = await moTrang(b, width, theme);
    try {
      await den(p, url);
      try { await p.locator('.bt-luan .tabs').waitFor({ timeout: 30000 }); }
      catch (e) { console.log((await p.locator('body').innerText()).slice(-5000)); throw e; }
      const note = p.locator('.bt-nen-ghi'); await note.waitFor();
      await p.locator('[data-chuong="tong"]').click();
      await p.locator('#bt-sec-tong').scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(dir, `tong-quan-${width}-${theme}.png`) });
      const net = await p.locator('#bt-sec-tong .bt-the-k').allTextContents();
      await p.locator('[data-chuong="c1"]').click();
      await p.locator('#bt-sec-c1').scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(dir, `doc-bai-${width}-${theme}.png`) });
      const doan = await p.locator('#bt-sec-c1 .bt-vb p').allTextContents();
      assert(doan.length >= 3, `Chương 1 cần giữ các đoạn độc lập: ${doan.length}`);
      assert(await p.locator('#bt-sec-c1 .bt-vb strong').count() > 0, 'Câu mở đầu còn được in đậm');
      await p.locator('[data-che="cancu"]').click();
      const chip = p.locator('#bt-sec-c1 .bt-chip-c:not(.tat)').first();
      await chip.click();
      assert(await p.locator('#ban .sang').count() > 0, 'Chạm căn cứ làm sáng chữ trên bàn');
      await p.locator('#bt-sec-c1').scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(dir, `can-cu-${width}-${theme}.png`) });
      await p.locator('[data-chuong="van"]').click();
      await p.locator('#bt-sec-van').scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(dir, `van-trinh-${width}-${theme}.png`) });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Không tràn trang');
      results.push({ width, theme, so_doan_c1: doan.length, doan, net, loi: p._loi });
      assert.equal(p._loi.length, 0);
    } finally { await ctx.close(); }
  }
} finally { await b.close(); fs.writeFileSync(path.join(dir, 'kiem_hien_thi_r15.json'), JSON.stringify(results, null, 2)); }
console.log(`R15: ${results.length}/4 Sáng/Tối desktop/mobile; 16 ảnh; tách đoạn, in đậm và chạm căn cứ đạt.`);
