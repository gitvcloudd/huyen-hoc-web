// Chụp bộ ảnh rút gọn của Việc 2b (lá số giả), khổ 1440 và 390 (dpr 3), ba theme.
//   node scripts/kiem/chup_2b.mjs <thư mục ảnh> [khổ,...] [theme,...] [trạng thái,...]
// Ảnh: v2b_<khổ>_<theme>_<trạng thái>.png, và bieu_tuong_hai_phuong_an.png. Báo lỗi trang, lỗi console, tràn ngang.
import fs from "node:fs";
import path from "node:path";
import { BAT_TU, chromium, den, moTrang } from "./chung.mjs";

const [, , dir = "anh", ws = "1440,390", ts = "sang,am,toi", ss = "chu,nhap_trong,nhap_loi,khong_co,trang_loi,gio_ty,da_lap,chia_se,vao,bt_laso,ung_dung"] = process.argv;
fs.mkdirSync(dir, { recursive: true });
const ZALO = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Zalo iOS/481";
const GIO_TY = "/ho-so/anhgiotybtxx/bat-tu#l=duong&d=1994-08-12&g=nu&chi=0&nx=2026";
const S = {
  chu: { url: "/" },
  nhap_trong: { url: "/lap-la-so" },
  nhap_loi: { url: "/lap-la-so", act: async (p) => { await p.locator(".go").click(); await p.waitForTimeout(400); } },
  khong_co: { url: "/khong-co" },
  trang_loi: { url: BAT_TU.replace("/bat-tu#", "/bat-tu?gia=nem#") },
  gio_ty: { url: GIO_TY, act: async (p) => { await p.waitForSelector("#gio-ty"); await p.waitForTimeout(800); } },
  da_lap: {
    url: "/", act: async (p, mob) => {
      for (const [ma, d] of [["anhdanhsachax", "1994-08-12"], ["anhdanhsachbx", "1990-09-19"], ["anhdanhsachcx", "1988-03-03"]]) { await den(p, `/ho-so/${ma}/tu-vi#l=duong&d=${d}&g=nu&gio=07:20&nx=2026`); await p.waitForSelector("#ch .cell", { state: "attached" }); }
      if (mob) { await den(p, "/lap-la-so"); await p.locator(".n-l .ds-x").first().click(); await p.locator(".n-l").scrollIntoViewIfNeeded(); }
      else { await p.locator(".dl-b").click(); await p.waitForTimeout(200); await p.locator(".dl-m .ds-x").first().click(); }
      await p.waitForTimeout(400);
    },
  },
  chia_se: { url: BAT_TU, act: async (p) => { await p.waitForSelector("#ban .bt-tru", { state: "attached", timeout: 30000 }); await p.locator(".cs-b").click(); await p.waitForTimeout(400); } },
  vao: { url: "/vao" },
  bt_laso: { url: BAT_TU, act: async (p, mob) => { if (mob) await p.locator("#mt-laso").click(); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await p.waitForTimeout(600); } },
  ung_dung: { url: BAT_TU, ua: ZALO, act: async (p, mob) => { if (mob) await p.locator("#mt-laso").click(); else { await p.waitForSelector("#taiB"); await p.locator("#taiB").click(); } await p.waitForTimeout(600); } },
};
const b = await chromium.launch();
let loi = 0;
for (const w of ws.split(",").map(Number)) for (const t of ts.split(",")) for (const s of ss.split(",")) {
  const { ctx, p, mob } = await moTrang(b, w, t, S[s].ua ? { userAgent: S[s].ua } : {});
  await den(p, S[s].url);
  if (S[s].act) await S[s].act(p, mob);
  const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (tran > 0) { loi++; console.log(`TRÀN NGANG ${tran}px: ${w} ${t} ${s}`); }
  await p.screenshot({ path: path.join(dir, `v2b_${w}_${t}_${s}.png`) });
  const that = p._loi.filter((x) => !(s === "trang_loi" && /lỗi giả để kiểm trang lỗi|Error/.test(x)) && !(s === "khong_co" && /404/.test(x)));
  if (that.length) { loi++; console.log(`LỖI ${w} ${t} ${s}: ${that.join(" | ")}`); }
  await ctx.close();
}
// Hai phương án biểu tượng cạnh nhau, ở cỡ lớn và cỡ thẻ trình duyệt
const g = await b.newPage({ viewport: { width: 980, height: 420 } });
const anh = (k, co) => `<img src="data:image/png;base64,${fs.readFileSync(path.join("public", "bieu-tuong", k, co === 512 ? "icon-512.png" : `icon-${co}.png`)).toString("base64")}" width="${co === 512 ? 220 : co}" height="${co === 512 ? 220 : co}">`;
await g.setContent(`<body style="margin:0;background:#F7F3EA;font:16px system-ui;color:#18232A;display:flex;gap:60px;padding:40px">
  ${["a", "b"].map((k) => `<div><div style="display:flex;align-items:flex-end;gap:24px">${anh(k, 512)}${anh(k, 48)}${anh(k, 32)}</div><p style="margin:18px 0 0;font-weight:600">Phương án ${k}: ${k === "a" ? 'chữ "V", chấm sao màu đồng' : "dấu triện chữ 問"}</p></div>`).join("")}</body>`);
await g.screenshot({ path: path.join(dir, "bieu_tuong_hai_phuong_an.png") });
await b.close();
console.log(loi ? `${loi} chỗ cần xem` : "chụp xong, không lỗi");
