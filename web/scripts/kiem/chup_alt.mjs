// Chụp bộ ảnh đối chiếu alt-thien-ban ở khổ 1440 và 390 (dpr 3), chế độ Sáng (giấy dó) và Tối (mực huyền), dùng lá số giả.
//   node scripts/kiem/chup_alt.mjs [thư mục ảnh]
import fs from "node:fs";
import path from "node:path";
import { BAT_TU, TU_VI, chromium, den, moTrang } from "./chung.mjs";

const dir = process.argv[2] || "../docs/thiet_ke/alt_thien_ban_anh";
fs.mkdirSync(dir, { recursive: true });

const CA = [
  { ten: "trang_chu", url: "/" },
  { ten: "lap_la_so", url: "/lap-la-so" },
  { ten: "tu_vi", url: TU_VI, act: async (p, mob) => { if (mob) await p.locator("#mt-laso").click(); await p.waitForSelector("#ch .cell"); await p.waitForTimeout(400); } },
  { ten: "bat_tu", url: BAT_TU, act: async (p, mob) => { if (mob) await p.locator("#mt-laso").click(); await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await p.waitForTimeout(500); } },
  { ten: "lich_ngay", url: "/lich-van-nien" },
  { ten: "lich_thang", url: "/lich-van-nien?che=thang" },
  { ten: "lich_doi_ngay", url: "/lich-van-nien?che=doi-ngay" },
  { ten: "chon_ngay_tot", url: "/chon-ngay-tot" },
  { ten: "xem_tuoi", url: "/xem-tuoi" },
  {
    ten: "ho_so",
    url: "/",
    act: async (p) => {
      await den(p, TU_VI);
      await p.waitForSelector("#ch .cell", { state: "attached" });
      await den(p, BAT_TU);
      await p.waitForSelector("#ban .bt-tru", { state: "attached", timeout: 30000 });
      await den(p, "/ho-so");
      await p.waitForSelector(".alt-hs-item");
    },
  },
  { ten: "phuong_phap", url: "/phuong-phap" },
];

const b = await chromium.launch();
let loi = 0;
let dem = 0;

for (const w of [1440, 390]) {
  for (const t of ["sang", "toi"]) {
    for (const c of CA) {
      const { ctx, p, mob } = await moTrang(b, w, t, { reducedMotion: "reduce" });
      await den(p, c.url);
      if (c.act) await c.act(p, mob);
      const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (tran > 0) {
        loi++;
        console.log(`✗ TRÀN NGANG ${tran}px: ${w} ${t} ${c.ten}`);
      }
      if (p._loi.length) {
        loi++;
        console.log(`✗ LỖI ${w} ${t} ${c.ten}: ${p._loi.join(" | ")}`);
      }
      await p.screenshot({ path: path.join(dir, `alt_${w}_${t}_${c.ten}.png`) });
      dem++;
      await ctx.close();
    }
  }
}

await b.close();
console.log(loi ? `Chụp ${dem} ảnh, CÒN ${loi} lỗi` : `Chụp xong ${dem} ảnh, 0 tràn ngang, 0 lỗi console`);
process.exit(loi ? 1 : 0);
