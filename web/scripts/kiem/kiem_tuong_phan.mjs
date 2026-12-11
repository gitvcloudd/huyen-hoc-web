// Kiểm tương phản cho web (Lam Ngọc), hai chế độ Sáng và Tối.
//   node scripts/kiem/kiem_tuong_phan.mjs            → phần tĩnh: cặp màu trong styles/ngu-hanh.css và styles/alt-theme.css
//   node scripts/kiem/kiem_tuong_phan.mjs dong       → thêm phần động: mở các trang, đo mọi chữ thật trên nền thật (kể cả background-clip: text)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const css = ["ngu-hanh.css", "alt-theme.css"]
  .map((f) => fs.readFileSync(path.join(HERE, "..", "..", "src", "styles", f), "utf8"))
  .join("\n")
  .replace(/\/\*[\s\S]*?\*\//g, "");
const THEMES = ["sang", "toi"], TEN = { sang: "Sáng", toi: "Tối" };
function block(sel) {
  const out = {};
  const re = new RegExp(sel.replace(/[[\]"().]/g, "\\$&") + "\\s*\\{([^}]*)\\}", "g");
  for (const m of css.matchAll(re)) for (const d of m[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim();
  return out;
}
const root = block(":root");
const vars = (t) => ({ ...root, ...block(`[data-theme="${t}"]`) });
function resolve(v, name) {
  let x = v[name], n = 0;
  if (x == null) throw new Error("thiếu biến " + name);
  while (/var\(/.test(x) && n++ < 20) x = x.replace(/var\((--[\w-]+)\)/g, (_, k) => v[k]);
  return x;
}
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const r1 = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hexes = (s) => s.match(/#[0-9a-fA-F]{6}/g) || [s];
const ratio = (a, b) => Math.min(...hexes(a).flatMap((x) => hexes(b).map((y) => r1(x, y))));

const CHU = ["--ink", "--ink2", "--ink3", "--son", "--cat", "--sat", "--tap", "--maj", "--blue", "--green", "--purple"];
const PAIRS = [
  ["--jade", "--bg", 4.5, "chữ Lam Ngọc"], ["--indigo", "--bg", 4.5, "chữ Lam Khổng Tước"],
  ...CHU.flatMap((c) => ["--bg", "--paper", "--soft", "--raise"].map((n) => [c, n, 4.5, "chữ"])),
  ...["--hoa-loc", "--hoa-quyen", "--hoa-khoa", "--hoa-ky"].map((n) => ["--on-hoa", n, 4.5, "chữ trên ô Tứ Hóa"]),
  ["--c-tag-fg", "--c-tag-bg", 4.5, "tên cung"], ["--son", "--son-s", 4.5, "nhãn Mệnh"],
  ["--blue", "--blue-s", 4.5, "thẻ chọn"], ["--green", "--green-s", 4.5, "thẻ chọn"], ["--purple", "--purple-s", 4.5, "thẻ chọn"],
  ["--c-btn-dark-fg", "--c-btn-dark", 4.5, "nút chính"], ["--c-tt-fg", "--c-tt-bg", 4.5, "nhãn Tuần, Triệt"],
  ["--c-seg-on-fg", "--c-seg-on", 4.5, "nút đang chọn"], ["--c-chip-k", "--bg", 4.5, "nhãn chính tinh"],
  ["--c-life-fg", "--c-life-bg", 4.5, "nhãn cung Mệnh"], ["--c-tuan-fg", "--c-tuan-bg", 4.5, "nhãn Tuần"], ["--c-triet-fg", "--c-triet-bg", 4.5, "nhãn Triệt"],
  ["--c-accent-ink", "--bg", 4.5, "nhãn nhấn"], ["--c-radar", "--paper", 3, "nét biểu đồ"],
  ["--rel", "--paper", 3, "đường nối"], ["--sel", "--paper", 3, "viền cung đang chọn"], ["--c-rel-line", "--paper", 3, "đường tam phương"],
];
const HANH = ["moc", "hoa", "tho", "kim", "thuy"];
const NEN_KHAY = { sang: "--soft", toi: "--soft" };
const pairsNH = (t) => HANH.flatMap((h) => [
  [`--nh-${h}-d`, "--paper", 4.5, `chữ hành ${h} trên giấy`], [`--nh-${h}-d`, `--nh-${h}-n`, 4.5, `chữ hành ${h} trên ô nhạt`],
  [`--nh-${h}-v`, "--paper", 3, `nét hành ${h} trên giấy`], [`--nh-${h}-v`, NEN_KHAY[t], 3, `nét hành ${h} trên bàn`],
]).concat([["--ink2", NEN_KHAY[t], 3, "nét xung, hình, hại, phá trên bàn"], ["--ink2", "--paper", 4.5, "chữ phụ trên thẻ trụ"]]);
let truot = 0;
for (const t of THEMES) {
  const v = vars(t), ds = [...PAIRS, ...pairsNH(t)], rows = [];
  for (const [a, b, min, dung] of ds) {
    const r = ratio(resolve(v, a), resolve(v, b)), ok = r >= min;
    if (!ok) truot++;
    rows.push(`${ok ? "  " : "✗ "}${a} ${resolve(v, a)} trên ${b} ${resolve(v, b)}: ${r.toFixed(2)} (cần ${min}, ${dung})`);
  }
  const bad = rows.filter((x) => x.startsWith("✗"));
  console.log(`\n== ${TEN[t]}: ${ds.length - bad.length}/${ds.length} cặp đạt`);
  console.log((process.env.DU ? rows : bad).join("\n"));
}

if (process.argv[2] === "dong") {
  const { BAT_TU, BAT_TU_GIA, TU_VI, chromium, den, moTrang } = await import("./chung.mjs");
  const DO = () => {
    const rgb = (s) => { const m = s.match(/[\d.]+/g); if (!m) return null; const v = m.map(Number); if (s.startsWith("color(")) return [v[0] * 255, v[1] * 255, v[2] * 255, v[3]]; return v; };
    const grad = (s) => (s && s.includes("gradient") ? (s.match(/rgba?\([^)]*\)|color\([^)]*\)/g) || []).map(rgb).filter(Boolean) : null);
    const lumA = (c) => { const v = c.slice(0, 3).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const mix = (f, b) => { const a = f[3] == null ? 1 : f[3]; return [0, 1, 2].map((i) => f[i] * a + b[i] * (1 - a)); };
    const bgOf = (el) => {
      const stack = [];
      for (let e = el; e; e = e.parentElement) {
        const st = getComputedStyle(e);
        const clip = st.webkitBackgroundClip === "text" || st.backgroundClip === "text";
        if (!clip) {
          const g = grad(st.backgroundImage);
          if (g && g.length && g.every((x) => x[3] == null || x[3] === 1)) { stack.push(g.reduce((a, b) => (lumA(a) > lumA(b) ? a : b))); break; }
        }
        const c = rgb(st.backgroundColor);
        if (c && (c[3] == null || c[3] > 0)) { stack.push(c); if (c[3] == null || c[3] === 1) break; }
      }
      let base = [255, 255, 255];
      for (let i = stack.length - 1; i >= 0; i--) base = mix(stack[i], base);
      return base;
    };
    const out = [], seen = new Set(), walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement;
      if (seen.has(el)) continue;
      seen.add(el);
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
      let op = 1;
      for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;
      if (op < 0.95 || el.closest("[disabled],[aria-disabled='true'],svg,.xuat,#in,.bt-mo")) continue;
      const fs = parseFloat(cs.fontSize);
      const bg = bgOf(el);
      const clipText = cs.webkitBackgroundClip === "text" || cs.backgroundClip === "text";
      const tc = rgb(cs.color);
      let minRatio = 99;
      if (clipText && tc && tc[3] === 0) {
        const stops = grad(cs.backgroundImage);
        if (stops && stops.length) {
          for (const st of stops) {
            const fg = mix(st, bg), x = lumA(fg), y = lumA(bg);
            const rt = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
            if (rt < minRatio) minRatio = rt;
          }
        } else minRatio = 0;
      } else {
        const fg = mix(tc || [0, 0, 0, 1], bg), x = lumA(fg), y = lumA(bg);
        minRatio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      }
      const big = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700);
      if (minRatio < (big ? 3 : 4.5)) out.push(`${fs}px ${minRatio.toFixed(2)} "${n.textContent.trim().slice(0, 24)}" (${el.className || el.tagName})`);
    }
    return out;
  };

  const CA = [
    [1440, "chu", "/", []],
    [1440, "chu lật con giáp", "/", [".cg-flip-btn"]],
    [1440, "Thiên Bàn chọn cung", "/", ['.tb-nut[aria-controls="tb-tam"]']],
    [1440, "nhap tu-vi", "/tu-vi", []],
    [1440, "nhap bat-tu", "/bat-tu", []],
    [1440, "lich-ngay", "/lich-van-nien", []], [1440, "lich-thang", "/lich-van-nien?che=thang", []], [1440, "lich-doi", "/lich-van-nien?che=doi-ngay", []],
    [1440, "chon-ngay", "/chon-ngay-tot", []], [1440, "xem-tuoi", "/xem-tuoi", []], [1440, "ho-so", "/ho-so", []], [1440, "phuong-phap", "/phuong-phap", []],
    [1440, "tu-vi", TU_VI, []], [1440, "tu-vi chọn", TU_VI, ["#ch .cell.is-life"]], [1440, "tu-vi Hỏi AI", TU_VI, ["#hoiAiB"]],
    [390, "chu", "/", []], [390, "chu menu", "/", ["#menuB"]], [390, "lich-thang", "/lich-van-nien?che=thang", []], [390, "xem-tuoi", "/xem-tuoi", []],
    [390, "chọn việc trên điện thoại", "/chon-ngay-tot", [".alt-viec-pills button:nth-child(2)"]],
    [390, "tu-vi lá số", TU_VI, ["#ch .cell"]], [390, "tu-vi chọn Mệnh", TU_VI, ["#ch .cell.is-life"]],
    [1440, "bát tự", BAT_TU, ["!.bt-ban"]], [1440, "bát tự chọn chữ", BAT_TU, ["!.bt-ban", '.bt-o[data-o="ngay-can"]']], [1440, "bát tự căn cứ", BAT_TU, ["!.bt-luan", '[data-che="cancu"]']],
    [1440, "bát tự vận trình", BAT_TU, ["!.bt-luan", '[data-chuong="van"]']], [390, "bát tự lá số", BAT_TU, ["!.bt-ban"]],
    [1440, "bát tự căn cứ chương", BAT_TU, ["!.bt-luan .tabs", '[data-che="cancu"]', '[data-chuong="c5"]']], [1440, "bát tự chọn đường", BAT_TU, ["!.bt-nhan", ".bt-nhan"]],
    [1440, "bát tự đang luận", BAT_TU_GIA("dang"), ["!.bt-dang"]], [1440, "bát tự lỗi", BAT_TU_GIA("loi"), ["!.bt-loi"]], [390, "bát tự luận", BAT_TU, ["!.bt-luan .tabs"]],
  ];
  const b = await chromium.launch();
  for (const t of THEMES) for (const [w, ten, url, clicks] of CA) {
    const { ctx, p } = await moTrang(b, w, t, { reducedMotion: "reduce" });
    await den(p, url);
    let boQua = false;
    for (const s of clicks) {
      if (s.startsWith("!")) { try { await p.waitForSelector(s.slice(1), { timeout: 20000 }); } catch { boQua = true; break; } continue; }
      await p.locator(s).first().click(); await p.waitForTimeout(350);
    }
    if (boQua) { console.log(`  ${TEN[t]} · ${w} · ${ten}: chưa có trang, bỏ qua`); await ctx.close(); continue; }
    const bad = await p.evaluate(DO);
    if (bad.length) { truot += bad.length; console.log(`\n✗ ${TEN[t]} · ${w} · ${ten}: ${bad.length} chữ dưới ngưỡng`); console.log(bad.slice(0, 20).map((x) => "  " + x).join("\n")); }
    else console.log(`  ${TEN[t]} · ${w} · ${ten}: mọi chữ đạt`);
    await ctx.close();
  }
  await b.close();
}
console.log(truot ? `\nCÒN ${truot} chỗ trượt` : "\nTất cả đạt");
process.exit(truot ? 1 : 0);
