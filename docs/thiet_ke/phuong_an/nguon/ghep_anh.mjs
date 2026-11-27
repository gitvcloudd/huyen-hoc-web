// Ghép hai hoặc nhiều ảnh đặt cạnh nhau, mỗi ảnh có nhãn, để so bằng mắt.
//   node ghep_anh.mjs <playwright/index.mjs> <ảnh ra.png> <rộng mỗi ảnh> <ảnh 1>::<nhãn 1> <ảnh 2>::<nhãn 2> ...
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , pw, out, wStr, ...items] = process.argv;
const W = +wStr;
const list = items.map((x) => { const [f, n] = x.split("::"); return { src: "data:image/png;base64," + fs.readFileSync(path.resolve(f)).toString("base64"), n: n || path.basename(f) }; });
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#E9E6E0;font:600 18px system-ui,sans-serif;color:#222}
.r{display:flex;gap:24px;padding:24px;align-items:flex-start;width:max-content}.c{width:${W}px}.c p{margin:0 0 10px}.c img{width:100%;display:block;box-shadow:0 2px 12px rgba(0,0,0,.18)}</style>
<div class="r">${list.map((x) => `<div class="c"><p>${x.n}</p><img src="${x.src}"></div>`).join("")}</div>`;
const { chromium } = await import(pathToFileURL(pw).href);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 400, height: 400 } });
await p.setContent(html);
await p.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
await p.locator(".r").screenshot({ path: out });
await b.close();
console.log("ghép xong:", out);
