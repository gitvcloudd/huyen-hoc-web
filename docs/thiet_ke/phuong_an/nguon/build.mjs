// Gộp mọi thứ vào một file HTML mở thẳng bằng trình duyệt (file://), không cần server, không cần mạng.
// Chạy trong thư mục dựng có node_modules, nn.js và src/ (src trỏ tới thư mục nguon/).
//   node build.mjs [pa1 pa2 ...] [--den <thư mục phuong_an>]
// --den: ghi thêm ra đúng tên file cuối (pa1_ban_va_so.html …) trong thư mục đó.
import fs from "node:fs";
import path from "node:path";

const FS = "node_modules/@fontsource";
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
      if (name.includes("latin-ext") && !SUBSETS.includes("latin-ext")) continue;
      out += b.replace(/src:[^;]+;/, (src) => {
        const f = src.match(/url\(\.\/files\/([^)]+\.woff2)\)/)[1];
        const data = fs.readFileSync(path.join(FS, pkg, "files", f)).toString("base64");
        return `src:url(data:font/woff2;base64,${data}) format('woff2');`;
      });
    }
  }
  return out;
}

const PA4_FONTS = [["be-vietnam-pro", ["400", "500", "600", "700", "800"]], ["ibm-plex-mono", ["400", "500", "600"]], ["ibm-plex-sans-condensed", ["500", "600"]], ["noto-sans", ["400", "600"]], ["fraunces", ["400", "500", "600", "700"]]];
const FONTS = {
  pa1: [["ibm-plex-serif", ["500", "600"]], ["ibm-plex-sans", ["400", "500", "600"]], ["ibm-plex-mono", ["400", "500"]]],
  pa2: [["literata", ["400", "400-italic", "500", "600"]], ["ibm-plex-mono", ["400", "500"]]],
  pa4: PA4_FONTS,
  thu_o_cung: PA4_FONTS,
  pa3: [["ibm-plex-sans-condensed", ["400", "500", "600"]], ["ibm-plex-mono", ["400", "500"]]],
};
const TEN = { pa1: "pa1_ban_va_so", pa2: "pa2_so_doc", pa3: "pa3_la_so_day", pa4: "pa4_kieu_ouranic", thu_o_cung: "thu_o_cung" };

// Tranh trang chủ PA4: phuong_an/assets/tranh/<muc>.webp, nhúng base64 nếu có.
function tranh() {
  const dir = path.join(fs.realpathSync("src"), "..", "assets", "tranh");
  const out = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith(".webp")) out[f.slice(0, -5)] = "data:image/webp;base64," + fs.readFileSync(path.join(dir, f)).toString("base64");
  return JSON.stringify(out);
}
const doc = (f) => fs.readFileSync(`src/${f}`, "utf8");

const args = process.argv.slice(2);
const k = args.indexOf("--den");
const den = k >= 0 ? args[k + 1] : null;
const ids = args.filter((a, i) => a !== "--den" && i !== k + 1);

const base = doc("base.css");
const nn = fs.readFileSync("nn.js", "utf8");
const core = doc("core.js");
fs.mkdirSync("out", { recursive: true });
for (const id of ids.length ? ids : ["pa1", "pa2", "pa3", "pa4", "thu_o_cung"]) {
  const tpl = doc(`${id}.html`);
  const fonts = FONTS[id].map(([p, w]) => fontCSS(p, w)).join("\n");
  let html = tpl
    .replace("/*FONTS*/", () => fonts)
    .replace("/*BASE*/", () => base)
    .replace("/*NN*/", () => nn)
    .replace("/*CORE*/", () => core);
  // Chỗ giữ riêng của PA4: chỉ thay khi khuôn có, khuôn PA1–PA3 không có nên không đổi.
  const rieng = { "/*PA4THEME*/": "pa4_theme.css", "/*PA4O_CSS*/": "pa4_o.css", "/*PA4O_JS*/": "pa4_o.js", "/*PA4LUAN*/": "pa4_luan.js" };
  for (const [ph, f] of Object.entries(rieng)) if (html.includes(ph)) html = html.replace(ph, () => doc(f));
  if (html.includes("/*TRANH*/")) html = html.replace("/*TRANH*/", () => tranh());
  // Thư viện vẽ DOM thành ảnh (xuất PNG lá số), gói vào file để chạy được bằng file://.
  if (html.includes("/*H2I*/")) html = html.replace("/*H2I*/", () => fs.readFileSync("node_modules/html-to-image/dist/html-to-image.js", "utf8").replace(/\/\/# sourceMappingURL=.*$/m, ""));
  fs.writeFileSync(`out/${id}.html`, html);
  if (den) fs.writeFileSync(path.join(den, `${TEN[id]}.html`), html);
  console.log(id, (html.length / 1024).toFixed(0) + " KB");
}
