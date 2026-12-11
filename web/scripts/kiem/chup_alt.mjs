// Chụp các màn Lam Ngọc ở bảy khổ, hai chế độ, dùng hồ sơ giả.
import fs from "node:fs";
import { chupDai } from "./chup_dai.mjs";
import path from "node:path";
import { BAT_TU, TU_VI, chromium, den, moTrang } from "./chung.mjs";

const dir = process.argv[2] || "../docs/thiet_ke/alt_thien_ban_anh";
const kho = process.argv[3]?.split(",").map(Number) ?? [320, 390, 768, 1024, 1280, 1440, 2048];
fs.mkdirSync(dir, { recursive: true });

const CA = [
  { ten: "trang_chu", url: "/", full: true },
  { ten: "nhap_tu_vi", url: "/tu-vi" },
  { ten: "nhap_bat_tu", url: "/bat-tu" },
  { ten: "tu_vi", url: TU_VI, full: true, act: async (p) => { await p.waitForSelector("#ch .cell"); await p.waitForTimeout(400); } },
  { ten: "bat_tu", url: BAT_TU, full: true, act: async (p) => { await p.waitForSelector("#ban .bt-tru", { timeout: 30000 }); await p.waitForTimeout(500); } },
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

for (const w of kho) {
  for (const t of ["sang", "toi"]) {
    for (const c of CA) {
      const { ctx, p } = await moTrang(b, w, t, { reducedMotion: "reduce" });
      await den(p, c.url);
      if (c.act) await c.act(p);
      // Mở toàn bộ reveal nếu cần rồi chụp
      await p.evaluate(() => document.querySelectorAll(".vtc-reveal").forEach((el) => { el.dataset.reveal = "in"; }));
      await p.waitForTimeout(150);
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
      if (c.full) {
        await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=900){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,20));}window.scrollTo(0,0);});
        await p.addStyleTag({content:"*{backdrop-filter:none!important;animation:none!important}.vtc-reveal{opacity:1!important;translate:none!important}"});
        await chupDai(p,path.join(dir, `alt_${w}_${t}_${c.ten}_full.png`));
        dem++;
      }
      await ctx.close();
    }
  }
}

await b.close();
console.log(loi ? `Chụp ${dem} ảnh, CÒN ${loi} lỗi` : `Chụp xong ${dem} ảnh, 0 tràn ngang, 0 lỗi console`);
process.exit(loi ? 1 : 0);
