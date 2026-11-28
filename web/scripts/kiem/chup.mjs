// Chụp bộ ảnh Việc 2 (lá số giả) ở nhiều khổ, ba theme, các trạng thái.
//   node scripts/kiem/chup.mjs <thư mục ảnh> [khổ,...] [theme,...] [trạng thái,...]
// Ảnh: v2_<khổ>_<theme>_<trạng thái>.png. Báo lỗi trang, lỗi console và tràn ngang.
import { BAT_TU, BAT_TU_GIA, TU_VI, chromium, den, moTrang } from "./chung.mjs";
import path from "node:path";
import fs from "node:fs";

const [, , dir = "anh", ws = "2048,1440,390", ts = "sang,am,toi", ss = "chu,nhap,tv_laso,tv_menh,tv_luan,tv_ai"] = process.argv;
fs.mkdirSync(dir, { recursive: true });
const tabLaSo = async (p, mob) => { if (mob) { await p.locator("#mt-laso").click(); await p.waitForTimeout(350); } };
const S = {
  chu: { url: "/" },
  chu_cuon: { url: "/", act: async (p, mob) => { await p.mouse.move(195, 400); await p.mouse.wheel(0, mob ? 700 : 300); await p.waitForTimeout(1200); } },
  nhap: { url: "/lap-la-so?mon=bat-tu" },
  tv_laso: { url: TU_VI, act: tabLaSo },
  tv_menh: { url: TU_VI, act: async (p, mob) => { await tabLaSo(p, mob); await p.locator("#ch .cell.is-life").click(); await p.waitForTimeout(500); } },
  tv_phong: { url: TU_VI, act: async (p, mob) => { await tabLaSo(p, mob); await p.locator("#zoomB").click(); await p.waitForTimeout(400); await p.evaluate(() => window.__hhZoom && window.__hhZoom(2)); await p.waitForTimeout(500); } },
  tv_luan: { url: TU_VI },
  tv_ai: { url: TU_VI, act: async (p, mob) => { await p.locator(mob ? "#mt-ai" : '.big button:nth-child(2)').click(); await p.waitForTimeout(400); } },
  bt_chua: { url: BAT_TU, act: async (p, mob) => { await tabLaSo(p, mob); await p.waitForSelector(".bt-ban", { timeout: 20000 }); } },
  bt_chu: { url: BAT_TU, act: async (p, mob) => { await tabLaSo(p, mob); await p.waitForSelector(".bt-ban", { timeout: 20000 }); await p.locator('.bt-o[data-o="thang-can"]').click(); await p.waitForTimeout(400); } },
  bt_duong: { url: BAT_TU, act: async (p, mob) => { await tabLaSo(p, mob); await p.waitForSelector(".bt-ban", { timeout: 20000 }); await p.locator(".bt-dn .bt-nhan").first().click(); await p.waitForTimeout(400); } },
  bt_cancu: { url: BAT_TU, act: async (p) => { await p.waitForSelector(".bt-luan", { timeout: 20000 }); await p.locator('[data-che="cancu"]').first().click(); await p.waitForTimeout(400); } },
  bt_morong: { url: BAT_TU, act: async (p, mob) => { await p.waitForSelector(".bt-luan .tabs", { timeout: 20000 }); await p.locator('[data-che="cancu"]').first().click(); if (!mob) await p.locator("#moB").click(); await p.locator('[data-chuong="c1"]').click(); await p.waitForTimeout(400); } },
  bt_van: { url: BAT_TU, act: async (p) => { await p.waitForSelector(".bt-luan", { timeout: 20000 }); await p.locator('[data-chuong="van"]').click(); await p.waitForTimeout(400); } },
  bt_dang: { url: BAT_TU_GIA("dang"), act: async (p) => { await p.waitForSelector(".bt-dang", { timeout: 20000 }); await p.waitForTimeout(1500); } },
};
const b = await chromium.launch();
let loi = 0;
for (const w of ws.split(",").map(Number)) for (const t of ts.split(",")) for (const s of ss.split(",")) {
  const { ctx, p, mob } = await moTrang(b, w, t);
  await den(p, S[s].url);
  if (S[s].act) await S[s].act(p, mob);
  const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (tran > 0) { loi++; console.log(`TRÀN NGANG ${tran}px: ${w} ${t} ${s}`); }
  await p.screenshot({ path: path.join(dir, `v2_${w}_${t}_${s}.png`) });
  if (p._loi.length) { loi++; console.log(`LỖI ${w} ${t} ${s}: ${p._loi.join(" | ")}`); }
  await ctx.close();
}
await b.close();
console.log(loi ? `${loi} ảnh có lỗi` : "chụp xong, không lỗi");
process.exit(loi ? 1 : 0);
