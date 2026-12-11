// 24 ảnh Bát Tự + 4 ảnh Tử Vi theo Mục 4 đặc tả R15.1; chỉ dùng hồ sơ giả.
import { chromium, moTrang, den, TU_VI } from './chung.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir = path.resolve('../docs/thiet_ke/anh_mau_lam_ngoc/r15_1');
fs.mkdirSync(dir, { recursive: true });
const bt = '/ho-so/kiemrvachu/bat-tu#l=duong&d=1994-08-12&g=nu&gio=07:20&nx=2026';
const ty = '/tu-vi#ma=kiemtuoity&l=duong&d=1996-05-15&g=nam&gio=10:00&nx=2026&ten=L%C3%A1+s%E1%BB%91+gi%E1%BA%A3';
const b = await chromium.launch();
const results = [];
const images = [];
async function shot(p, selector, name, device = false) {
  const e = p.locator(selector).first();
  await e.scrollIntoViewIfNeeded();
  await p.waitForTimeout(150);
  const file = name + '.png';
  await e.screenshot({ path: path.join(dir, file), scale: device ? 'device' : 'css', animations: 'disabled',
    style: '.alt-hdr,.cc-pill-doc,.cc-pill-ngang,.cc-len-dau{visibility:hidden!important}' });
  images.push(file);
}
try {
  for (const width of [1440, 390]) for (const theme of ['sang', 'toi']) {
    const { ctx, p } = await moTrang(b, width, theme);
    try {
      await den(p, bt);
      await p.locator('.bt-luan .tabs').waitFor({ timeout: 30000 });
      await p.locator('.bt-nen-ghi').waitFor();
      await p.locator('[data-chuong="tong"]').click();
      const tong = p.locator('#bt-sec-tong');
      assert.equal(await tong.locator('h2.ttl').count(), 1, 'Tổng quan có tiêu đề');
      const chip = await tong.locator('.bt-dau-c span').allTextContents();
      assert(chip.includes('Thân cường'), JSON.stringify(chip));
      assert((await tong.innerText()).includes('sinh tháng Thân (đầu thu)'));
      assert(!(await tong.innerText()).includes('Trục khí'));
      await shot(p, '#bt-sec-tong', `tong-quan-${width}-${theme}`);
      await shot(p, '.bt-nh:visible', `ngu-hanh-${width}-${theme}`);
      const bar = await p.locator('.bt-nh:visible .bt-vn ol li').evaluateAll(es => es.map((e, i) => ({ i, text: e.textContent, on: e.getAttribute('aria-current') === 'true' })));
      assert.deepEqual(bar.filter(x => x.on).map(x => x.i), [3]);
      assert.equal(bar[3].text, 'cường');
      await p.locator('[data-chuong="c3"]').click();
      const c3 = await p.locator('#bt-sec-c3').innerText();
      assert(!/phân công ranh giới|bàn giao/.test(c3));
      // Trục thuộc phần căn cứ, giữ đúng chế độ hiển thị hiện hành của sản phẩm.
      await p.locator('[data-che="cancu"]').click();
      const axis = await p.locator('#bt-sec-c3 .bt-d3-t').innerText();
      assert(axis.includes('Trụ tháng Nhâm Thân') && axis.includes('can tháng Thực Thần'), axis);
      await shot(p, '#bt-sec-c3', `chuong-3-d3-${width}-${theme}`);
      await p.locator('[data-che="doc"]').click();
      await p.locator('[data-chuong="c7"]').click();
      const c7 = await p.locator('#bt-sec-c7').innerText();
      assert(!/không dựa vào số lượng|tự suy ra bệnh|không tự giải thích bằng tiết khí/.test(c7));
      assert.equal(c7.split('Phần này nói về xu hướng thể trạng theo lá số').length - 1, 1);
      await shot(p, '#bt-sec-c7', `chuong-7-suc-khoe-${width}-${theme}`);
      await p.locator('[data-chuong="van"]').click();
      await shot(p, '#bt-sec-van', `chuong-10-van-trinh-${width}-${theme}`);
      const dk = p.locator('.bt-duc-ket:visible').first();
      await dk.waitFor();
      const dkText = await dk.innerText();
      assert(dkText.includes('Tránh hiểu nhầm thành '), dkText);
      assert(!/\.\.|cấp trên|người duyệt/.test(dkText));
      await shot(p, '.bt-duc-ket:visible', `duc-ket-${width}-${theme}`);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.equal(p._loi.length, 0, p._loi.join(' | '));
      results.push({ mon: 'bat-tu', width, theme, chip, thanh_do: bar, h2: await tong.locator('h2.ttl').innerText(), loi: p._loi });
    } finally { await ctx.close(); }
  }
  for (const width of [1440, 390]) for (const [name, url, expected] of [['canh-ngo', TU_VI, 'Hỏa Tinh (tuổi Ngọ)'], ['binh-ty', ty, 'Linh Tinh (tuổi Tý)']]) {
    const { ctx, p } = await moTrang(b, width, 'sang');
    try {
      await den(p, url);
      await p.locator('.tvls-giua').first().waitFor();
      const detail = await p.locator('.tvls-giua').first().evaluate(e => {
        const dt = [...e.querySelectorAll('dt')].find(x => x.textContent === 'Thân chủ');
        const dd = dt?.nextElementSibling;
        return { text: dd?.textContent, scroll: dd?.scrollWidth, width: dd?.clientWidth };
      });
      assert.equal(detail.text, expected);
      assert(detail.scroll <= detail.width + 1, JSON.stringify(detail));
      await shot(p, '#ch', `tu-vi-${name}-${width}-sang`, true);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.equal(p._loi.length, 0, p._loi.join(' | '));
      results.push({ mon: 'tu-vi', width, name, ...detail, loi: p._loi });
    } finally { await ctx.close(); }
  }
  assert.equal(images.length, 28);
} finally {
  await b.close();
  fs.writeFileSync(path.join(dir, 'kiem_hien_thi_r15_1.json'), JSON.stringify({ results, images }, null, 2));
}
console.log(`R15.1: ${images.length}/28 ảnh; thanh đo, tiêu đề, D3, sức khỏe, Đúc kết, Tý/Ngọ đúng; 0 lỗi trang.`);
