// Chụp ảnh khảo sát giao diện. Chạy: node docs/khao_sat/chup.mjs <đường-dẫn-tới-module-playwright>
// Dùng lá số mẫu công khai trong tài liệu Nhật Nguyệt (19/9/1990, 20:00), không phải người thật.
import path from "node:path";
import { pathToFileURL } from "node:url";

const pwPath = process.argv[2];
const { chromium } = await import(pathToFileURL(pwPath).href);
const OUT = path.resolve("docs/khao_sat");

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };

const browser = await chromium.launch();

async function shot(name, url, vp, act) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor ?? 1, locale: "vi-VN" });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(4000);
    if (act) await act(page);
    await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: false });
    console.log("ok", name);
  } catch (e) {
    console.log("loi", name, e.message.split("\n")[0]);
  }
  await ctx.close();
}

const zw = "https://ziwei.pub/vi-VN/astrolabe/?d=1990-09-19&t=10&g=male&type=solar&n=";
const nn = async (page) => {
  await page.getByRole("button", { name: "Từ chối" }).click({ timeout: 3000 }).catch(() => {});
  await page.getByPlaceholder("dd").fill("19");
  await page.getByPlaceholder("mm").fill("09");
  await page.getByPlaceholder("yyyy").fill("1990");
  await page.locator("select").first().selectOption("10");
  await page.getByRole("button", { name: "An lá số" }).click();
  await page.waitForTimeout(2500);
};
const nnChart = async (page) => {
  await nn(page);
  await page.getByText("Hội sao (tam phương tứ chính)").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.locator("text=Quan Lộc").first().click().catch(() => {});
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollBy(0, -700));
};

const jobs = [
  ["iztro_trang_chu", "https://iztro.com", DESKTOP],
  ["ziweipub_la_so", zw, DESKTOP],
  ["ziweipub_dien_thoai", zw, MOBILE],
  ["ouranic_trang_chu", "https://ouranic.cn", DESKTOP],
  ["ouranic_dien_thoai", "https://ouranic.cn", MOBILE],
  ["starask_trang_chu", "https://app.ziwei.pro", DESKTOP],
  ["starask_dien_thoai", "https://app.ziwei.pro", MOBILE],
  ["tuvimcp_trang_chu", "https://tuvi-mcp.vercel.app", DESKTOP],
  ["nhatnguyet_tom_tat", "https://nhatnguyet.org/tien-ich/tu-vi", DESKTOP, nn],
  ["nhatnguyet_la_so", "https://nhatnguyet.org/tien-ich/tu-vi", DESKTOP, nnChart],
  ["nhatnguyet_dien_thoai", "https://nhatnguyet.org/tien-ich/tu-vi", MOBILE, async (p) => { await nn(p); await p.evaluate(() => window.scrollBy(0, 1400)); await p.waitForTimeout(800); }],
  ["astrolens_la_so", "http://localhost:3100/result?fixture=tuvi-ty&tab=chart", DESKTOP, async (p) => { await p.locator(".chart:not(.print) [class*=palace]").nth(5).hover().catch(() => {}); await p.waitForTimeout(600); }],
  ["astrolens_bai_luan", "http://localhost:3100/result?fixture=tuvi-ty&tab=interpretation", DESKTOP],
  ["astrolens_dai_van", "http://localhost:3100/result?fixture=tuvi-ty&tab=daivan", DESKTOP],
  ["astrolens_dien_thoai", "http://localhost:3100/result?fixture=tuvi-ty&tab=chart", MOBILE],
];

const only = process.argv[3]; // tùy chọn: chỉ chụp các ảnh có tên chứa chuỗi này (cách nhau dấu phẩy)
for (const [name, url, vp, act] of jobs) {
  if (only && !only.split(",").some((k) => name.includes(k))) continue;
  await shot(name, url, vp, act);
}
await browser.close();
