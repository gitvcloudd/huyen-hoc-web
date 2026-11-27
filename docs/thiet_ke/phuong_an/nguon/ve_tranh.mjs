// Xuất tranh trang chủ PA4 từ ve_tranh.html ra phuong_an/assets/tranh/<muc>.webp (build.mjs tự nhúng).
//   node ve_tranh.mjs <playwright/index.mjs> [muc,...]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const [, , pw, chon] = process.argv;
const here = path.dirname(fileURLToPath(import.meta.url));
const den = path.join(here, "..", "assets", "tranh");
fs.mkdirSync(den, { recursive: true });
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(pathToFileURL(path.join(here, "ve_tranh.html")).href);
const cac = chon ? chon.split(",") : await p.evaluate(() => window.CAC);
for (const k of cac) {
  const url = await p.evaluate((k) => window.ve(k), k);
  const buf = Buffer.from(url.split(",")[1], "base64");
  fs.writeFileSync(path.join(den, `${k}.webp`), buf);
  console.log(k, (buf.length / 1024).toFixed(0) + " KB");
}
await b.close();
