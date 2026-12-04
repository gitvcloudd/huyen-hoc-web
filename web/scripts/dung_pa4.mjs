// Dựng lại pa4_kieu_ouranic.html và thu_o_cung.html từ docs/thiet_ke/phuong_an/nguon/,
// dùng @fontsource/* và html-to-image trong web/node_modules/, rồi chép CSS PA4 sang web/src/styles/pa4/.
//   node scripts/dung_pa4.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const KHO = path.join(WEB, "..");
const PA = path.join(KHO, "docs", "thiet_ke", "phuong_an");
const NGUON = path.join(PA, "nguon");
const FS = path.join(WEB, "node_modules", "@fontsource");
const SUBSETS = ["latin", "latin-ext", "vietnamese"];

function fontCSS(pkg, weights) {
  let out = "";
  for (const w of weights) {
    const file = path.join(FS, pkg, `${w}.css`);
    const css = fs.readFileSync(file, "utf8");
    const blocks = css.split(/(?=\/\* )/);
    for (const b of blocks) {
      const name = (b.match(/\/\* ([^*]+) \*\//) || [])[1] || "";
      if (!SUBSETS.some((s) => name.includes(`-${s}-`))) continue;
      out += b.replace(/src:[^;]+;/, (src) => {
        const m = src.match(/url\(\.\/files\/([^)]+\.woff2)\)/);
        if (!m) return src;
        const data = fs.readFileSync(path.join(FS, pkg, "files", m[1])).toString("base64");
        return `src:url(data:font/woff2;base64,${data}) format('woff2');`;
      });
    }
  }
  return out;
}

const PA4_FONTS = [
  ["be-vietnam-pro", ["400", "500", "600", "700", "800"]],
  ["ibm-plex-mono", ["400", "500", "600"]],
  ["ibm-plex-sans-condensed", ["500", "600"]],
  ["noto-sans", ["400", "600"]],
  ["fraunces", ["400", "500", "600", "700"]],
];

function tranh() {
  const dir = path.join(PA, "assets", "tranh");
  const out = {};
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith(".webp")) {
        out[f.slice(0, -5)] = "data:image/webp;base64," + fs.readFileSync(path.join(dir, f)).toString("base64");
      }
    }
  }
  return JSON.stringify(out);
}

function docNN() {
  const cu = fs.readFileSync(path.join(PA, "pa4_kieu_ouranic.html"), "utf8");
  const m = cu.match(/<script>(var NN=\(\(\)=>[\s\S]*?)<\/script>/);
  if (!m) throw new Error("Không tìm thấy gói var NN trong pa4_kieu_ouranic.html");
  return m[1];
}

const doc = (f) => fs.readFileSync(path.join(NGUON, f), "utf8");
const fonts = PA4_FONTS.map(([p, w]) => fontCSS(p, w)).join("\n");
const base = doc("base.css");
const nn = docNN();
const core = doc("core.js");
const h2i = fs
  .readFileSync(path.join(WEB, "node_modules", "html-to-image", "dist", "html-to-image.js"), "utf8")
  .replace(/\/\/# sourceMappingURL=.*$/m, "");
const tranhJson = tranh();

const RIENG = {
  "/*PA4THEME*/": doc("pa4_theme.css"),
  "/*PA4O_CSS*/": doc("pa4_o.css"),
  "/*PA4O_JS*/": doc("pa4_o.js"),
  "/*PA4LUAN*/": doc("pa4_luan.js"),
};

for (const [id, tenRa] of [
  ["pa4", "pa4_kieu_ouranic.html"],
  ["thu_o_cung", "thu_o_cung.html"],
]) {
  let html = doc(`${id}.html`)
    .replace("/*FONTS*/", () => fonts)
    .replace("/*BASE*/", () => base)
    .replace("/*NN*/", () => nn)
    .replace("/*CORE*/", () => core);
  for (const [ph, noiDung] of Object.entries(RIENG)) {
    if (html.includes(ph)) html = html.replace(ph, () => noiDung);
  }
  if (html.includes("/*TRANH*/")) html = html.replace("/*TRANH*/", () => tranhJson);
  if (html.includes("/*H2I*/")) html = html.replace("/*H2I*/", () => h2i);
  fs.writeFileSync(path.join(PA, tenRa), html);
  console.log("đã dựng", tenRa, (html.length / 1024).toFixed(0) + " KB");
}
