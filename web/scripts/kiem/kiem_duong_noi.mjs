// Kiểm đường nối hợp xung kiểu dây ngoặc (YEU_CAU_VIEC2.md mục 7, 11) trên bản dựng ở cổng 3100.
//   node scripts/kiem/kiem_duong_noi.mjs [khổ,...] [theme,...]
// Mỗi lá số giả × khổ × theme: đủ đường cho mọi quan hệ nguyên cục; không nhãn nào đè nhãn; không chân nào chồng chân
// (cùng tầng, cách nhau dưới 3 px mà đoạn dọc chồng nhau); nhãn nằm trong bàn; nét đạt 3:1 trên nền bàn.
import { chromium, den, moTrang } from "./chung.mjs";

const LA_SO = [ // lá số giả, chọn vì có nhiều quan hệ
  ["maubattugia94", "1994-08-12", "07:20", "nu"],
  ["giaduongnoimot", "1983-12-05", "13:10", "nam"],
  ["giaduongnoihai", "2005-04-20", "12:10", "nu"],
  ["giaduongnoiba", "1994-04-03", "18:40", "nam"],
  ["giaduongnoibon", "1987-08-12", "09:10", "nu"],
];
const [, , ws = "2048,1536,1440,1280,1024,768,390", ts = "sang,am,toi"] = process.argv;
const b = await chromium.launch();
let loi = 0, ca = 0;
for (const [ma, d, gio, g] of LA_SO) for (const w of ws.split(",").map(Number)) for (const t of ts.split(",")) {
  const { ctx, p, mob } = await moTrang(b, w, t);
  await den(p, `/ho-so/${ma}/bat-tu#l=duong&d=${d}&g=${g}&gio=${gio}&nx=2026`);
  if (mob) await p.locator("#mt-laso").click();
  await p.waitForSelector("#ban .bt-tru", { timeout: 30000 });
  await p.waitForTimeout(500);
  const kq = await p.evaluate(() => {
    const L = (c) => { const m = c.match(/[\d.]+/g).map(Number); return m.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); };
    const tp = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const ban = document.getElementById("ban"), rb = ban.getBoundingClientRect();
    const duong = window.__hhDuong || [], soG = ban.querySelectorAll(".bt-g").length;
    const nhan = [...ban.querySelectorAll(".bt-nhan")].map((e) => ({ id: e.dataset.qh, r: e.getBoundingClientRect(), t: e.textContent }));
    const sai = [];
    for (let i = 0; i < nhan.length; i++) for (let j = i + 1; j < nhan.length; j++) {
      const a = nhan[i].r, c = nhan[j].r, ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
      if (ox > 0.5 && oy > 0.5) sai.push(`nhãn đè nhãn: "${nhan[i].t}" / "${nhan[j].t}"`);
    }
    for (const n of nhan) if (n.r.left < rb.left - 0.5 || n.r.right > rb.right + 0.5) sai.push(`nhãn tràn khỏi bàn: "${n.t}"`);
    const chan = duong.flatMap((d) => d.chan.map((c) => ({ ...c, id: d.id, tang: d.tang })));
    for (let i = 0; i < chan.length; i++) for (let j = i + 1; j < chan.length; j++) {
      const a = chan[i], c = chan[j]; if (a.tang !== c.tang || a.id === c.id && a.x === c.x) continue;
      const lo = (x) => [Math.min(x.y1, x.y2), Math.max(x.y1, x.y2)], [a1, a2] = lo(a), [c1, c2] = lo(c);
      if (Math.abs(a.x - c.x) < 3 && Math.min(a2, c2) - Math.max(a1, c1) > 1) sai.push(`chân chồng chân: ${a.id} / ${c.id} ở x=${a.x.toFixed(1)}`);
    }
    const nen = getComputedStyle(ban).backgroundColor;
    const tpMin = Math.min(99, ...[...ban.querySelectorAll(".bt-net")].map((e) => tp(getComputedStyle(e).stroke, nen)));
    if (tpMin < 3) sai.push(`nét chỉ đạt ${tpMin.toFixed(2)}:1 trên nền bàn`);
    if (duong.length !== soG || nhan.length !== soG) sai.push(`số đường ${duong.length}, nhóm ${soG}, nhãn ${nhan.length} không khớp`);
    return { sai, n: soG, tpMin };
  });
  ca++;
  if (kq.sai.length || p._loi.length) { loi++; console.log(`SAI ${ma} ${w} ${t}: ${[...kq.sai, ...p._loi].join(" | ")}`); }
  await ctx.close();
}
await b.close();
console.log(loi ? `${loi}/${ca} ca sai` : `đạt ${ca}/${ca} ca (${LA_SO.length} lá số × khổ × theme)`);
process.exit(loi ? 1 : 0);
