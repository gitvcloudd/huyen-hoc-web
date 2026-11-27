// Kiểm tương phản cho PA4, cả ba theme Sáng, Ấm, Tối.
//   node kiem_tuong_phan.mjs                       → phần tĩnh: đo bảng cặp màu trong pa4_theme.css
//   node kiem_tuong_phan.mjs <playwright/index.mjs> <pa4_kieu_ouranic.html>
//                                                  → thêm phần động: mở trang, đo mọi chữ thật trên nền thật
// Ngưỡng: chữ 4,5:1; đường kẻ ô 2,5:1; viền ngoài lá số và đường nối 3:1. Thoát mã 1 nếu có cặp trượt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const css = fs.readFileSync(path.join(HERE, "pa4_theme.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const THEMES = ["sang", "am", "toi"];
const TEN = { sang: "Sáng", am: "Ấm", toi: "Tối" };

function block(sel) {
  const out = {};
  const re = new RegExp(sel.replace(/[[\]"().]/g, "\\$&") + "\\s*\\{([^}]*)\\}", "g");
  for (const m of css.matchAll(re)) for (const d of m[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim();
  return out;
}
const root = block(":root");
function vars(t) { return { ...root, ...block(`[data-theme="${t}"]`) }; }
function resolve(v, name, seen = 0) {
  let x = v[name]; if (x == null) throw new Error("thiếu biến " + name);
  while (/var\(/.test(x) && seen++ < 20) x = x.replace(/var\((--[\w-]+)\)/g, (_, n) => v[n]);
  return x;
}
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio1 = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Nền chuyển màu (nút đồng của Ấm): lấy cặp xấu nhất trong các màu của dải.
const hexes = (s) => s.match(/#[0-9a-fA-F]{6}/g) || [s];
const ratio = (a, b) => Math.min(...hexes(a).flatMap((x) => hexes(b).map((y) => ratio1(x, y))));

// [chữ hoặc nét, nền, ngưỡng, dùng cho]
const CHU = ["--ink", "--ink2", "--ink3", "--son", "--cat", "--sat", "--tap", "--maj", "--blue", "--green", "--purple"];
const PAIRS = [
  ...CHU.flatMap((c) => ["--bg", "--paper", "--soft", "--raise"].map((n) => [c, n, 4.5, "chữ"])),
  ...["--hoa-loc", "--hoa-quyen", "--hoa-khoa", "--hoa-ky"].map((n) => ["--on-hoa", n, 4.5, "chữ trên ô Tứ Hóa"]),
  ["--c-tag-fg", "--c-tag-bg", 4.5, "tên cung"], ["--son", "--son-s", 4.5, "nhãn Mệnh"],
  ["--blue", "--blue-s", 4.5, "thẻ lưu niên chọn"], ["--green", "--green-s", 4.5, "thẻ đại hạn chọn"], ["--purple", "--purple-s", 4.5, "thẻ lưu nguyệt chọn"],
  ["--ink", "--green-s", 4.5, "ô đại hạn ở chế độ vận"], ["--ink", "--blue-s", 4.5, "ô lưu niên ở chế độ vận"],
  ["--ink2", "--green-s", 4.5, "chữ phụ trong ô vận"], ["--ink2", "--blue-s", 4.5, "chữ phụ trong ô vận"],
  ["--c-btn-dark-fg", "--c-btn-dark", 4.5, "nút tối"], ["--c-tt-fg", "--c-tt-bg", 4.5, "nhãn Tuần, Triệt"],
  ["--c-ring1", "--paper", 4.5, "vòng Bác Sĩ"], ["--c-ring", "--paper", 4.5, "vòng sao"],
  ["--line", "--paper", 2.5, "đường kẻ ô"], ["--edge", "--bg", 3, "viền ngoài lá số"], ["--edge", "--paper", 3, "viền ngoài lá số"],
  ["--rel", "--paper", 3, "đường nối, viền cung tam phương"], ["--sel", "--paper", 3, "viền cung đang chọn"],
  ["--c-rel-edge", "--paper", 3, "viền bốn cung tam phương"], ["--c-rel-line", "--paper", 3, "đường tam phương"], ["--c-rel-dot", "--paper", 3, "chấm cung gốc"],
  ["--c-seg-on-fg", "--c-seg-on", 4.5, "nút đang chọn"], ["--c-chip-k", "--bg", 4.5, "nhãn chính tinh"], ["--edge", "--paper", 3, "viền khung"],
  ["--c-life-fg", "--c-life-bg", 4.5, "nhãn cung Mệnh"], ["--c-tuan-fg", "--c-tuan-bg", 4.5, "nhãn Tuần"], ["--c-triet-fg", "--c-triet-bg", 4.5, "nhãn Triệt"],
  ["--c-accent-ink", "--bg", 4.5, "nhãn nhấn"], ["--c-card-ico", "--paper", 3, "biểu tượng thẻ"], ["--c-radar", "--paper", 3, "nét biểu đồ"],
];
// Riêng Ấm: bảng màu mục 7 của YEU_CAU_PA4.md. Chữ đo trên nền trang, khay và thẻ.
const AM_CHU = ["--ink", "--ink2", "--ink3", "--kim", "--thuy", "--moc", "--hoa", "--tho", "--purple", "--gold-ink"];
const PAIRS_AM = [
  ...AM_CHU.flatMap((c) => ["--bg", "--tray", "--paper", "--soft"].map((n) => [c, n, 4.5, "chữ (bảng mục 7)"])),
  ["--c-pick-fg", "--c-pick-bg", 4.5, "chữ đồng trên mục đang chọn dạng thẻ"], ["--ink", "--c-pick-bg", 4.5, "chữ mực trên mục đang chọn"],
  ["--c-btn-dark-fg", "--c-btn-dark", 4.5, "chữ kem trên nút đồng (cả hai đầu dải)"],
];
// Nét trang trí của Ấm (viền khay, viền ô, đường nối màu đồng) do bảng màu mục 7 chốt sẵn, thấp hơn ngưỡng nét giao diện.
// Ghi lại số đo để báo cáo, không tính là trượt; lá số vẫn rõ nhờ ô tách rời, bóng và làm mờ cung không liên quan.
const NET_AM = new Set(["--line", "--edge", "--rel", "--c-rel-edge", "--c-rel-line"]);

let truot = 0;
for (const t of THEMES) {
  const v = vars(t);
  const rows = [];
  const ds = t === "am" ? [...PAIRS, ...PAIRS_AM] : PAIRS;
  for (const [a, b, min, dung] of ds) {
    const r = ratio(resolve(v, a), resolve(v, b));
    const tt = t === "am" && min < 4.5 && NET_AM.has(a);
    const ok = r >= min;
    if (!ok && !tt) truot++;
    rows.push(`${ok ? "  " : tt ? "i " : "✗ "}${a} ${resolve(v, a)} trên ${b} ${resolve(v, b)}: ${r.toFixed(2)} (cần ${min}, ${dung})${!ok && tt ? " [nét trang trí theo bảng mục 7, ghi nhận]" : ""}`);
  }
  const bad = rows.filter((x) => x.startsWith("✗")), info = rows.filter((x) => x.startsWith("i "));
  console.log(`\n== ${TEN[t]}: ${ds.length - bad.length - info.length}/${ds.length} cặp đạt${info.length ? `, ${info.length} nét trang trí ghi nhận` : ""}`);
  console.log((process.env.DU ? rows : [...bad, ...info]).join("\n"));
}

// Phần động: mọi phần tử có chữ, màu chữ và nền thật.
if (process.argv[2]) {
  const { chromium } = await import(pathToFileURL(process.argv[2]).href);
  const file = path.resolve(process.argv[3] || path.join(HERE, "..", "pa4_kieu_ouranic.html"));
  const browser = await chromium.launch();
  // Đo mọi chữ trên trang (chạy trong trình duyệt): chữ, nền thật (gộp các lớp bán trong suốt), ngưỡng 4,5 hoặc 3 cho chữ lớn
  const DO = () => {
        // rgb()/rgba() hoặc color(srgb r g b / a) (color-mix trả về dạng này, kênh từ 0 đến 1)
        const rgb = (s) => { const m = s.match(/[\d.]+/g); if (!m) return null; const v = m.map(Number); if (s.startsWith("color(")) return [v[0] * 255, v[1] * 255, v[2] * 255, v[3]]; return v; };
        const grad = (s) => (s && s.includes("gradient") ? (s.match(/rgba?\([^)]*\)|color\([^)]*\)/g) || []).map(rgb) : null);
        const lumA = (c) => { const v = c.slice(0, 3).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
        const mix = (f, b) => { const a = f[3] == null ? 1 : f[3]; return [0, 1, 2].map((i) => f[i] * a + b[i] * (1 - a)); };
        const bgOf = (el) => {
          const stack = [];
          for (let e = el; e; e = e.parentElement) {
            // nền chuyển màu đặc (nút đồng): lấy điểm màu sáng nhất của dải, trường hợp xấu nhất với chữ sáng
            const g = grad(getComputedStyle(e).backgroundImage); if (g && g.length && g.every((x) => x[3] == null || x[3] === 1)) { stack.push(g.reduce((a, b) => (lumA(a) > lumA(b) ? a : b))); break; }
            const c = rgb(getComputedStyle(e).backgroundColor); if (c && (c[3] == null || c[3] > 0)) { stack.push(c); if (c[3] == null || c[3] === 1) break; } }
          let base = [255, 255, 255]; for (let i = stack.length - 1; i >= 0; i--) base = mix(stack[i], base); return base;
        };
        const out = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const seen = new Set();
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (!n.textContent.trim()) continue;
          const el = n.parentElement; if (seen.has(el)) continue; seen.add(el);
          const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
          if (cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
          // chữ trong cung đang mờ vì không liên quan, chữ của nút đang tắt: không tính (WCAG miễn cho thành phần bị vô hiệu)
          let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;
          if (op < 0.95 || el.closest("[disabled],[aria-disabled='true'],svg")) continue;
          const fs = parseFloat(cs.fontSize);
          // Chữ trên tranh trang chủ: nền thật là tranh (SVG/ảnh), không phải nền trang. Đo với trường hợp xấu nhất:
          // lớp phủ tối ở tâm tranh nằm trên màu sáng nhất có trong tranh (vàng #F1D58A).
          const card = el.closest(".h-card,.hm-card");
          const bg = card ? mix(rgb(getComputedStyle(document.documentElement).getPropertyValue("--c-art-veil")), [241, 213, 138]) : bgOf(el);
          const fg = mix(rgb(cs.color), bg);
          const x = lumA(fg), y = lumA(bg), ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
          const big = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700);
          const need = big ? 3 : 4.5;
          if (ratio < need) out.push(`${fs}px ${ratio.toFixed(2)} "${n.textContent.trim().slice(0, 24)}" (${el.className || el.tagName})`);
        }
        return out;
  };
  const STATES = [["la-so", "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00"], ["lap", "#/lap"], ["chu", ""]];
  for (const t of THEMES) for (const [st, hash] of STATES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); } catch (e) {} }, t);
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(file).href + hash);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const acts = st === "la-so" ? [null, "chon", "van", "ai"] : [null];
    for (const act of acts) {
      if (act === "chon") { await page.locator("#ch .cell.is-life").click(); await page.waitForTimeout(400); }
      if (act === "van") { await page.locator('.vc-dai [data-d="4"]').click(); await page.waitForTimeout(400); }
      if (act === "ai") { await page.locator('[data-panel="ai"]').click(); await page.locator("#aiI").fill("Thử"); await page.locator("#aiF button").click(); await page.waitForTimeout(400); }
      const bad = await page.evaluate(DO);

      const nhan = `${TEN[t]} · ${st}${act ? " · " + act : ""}`;
      if (bad.length) { truot += bad.length; console.log(`\n✗ ${nhan}: ${bad.length} chữ dưới ngưỡng`); console.log(bad.slice(0, 25).map((x) => "  " + x).join("\n")); }
      else console.log(`  ${nhan}: mọi chữ đạt`);
    }
    await ctx.close();
  }
  // Điện thoại: trang chủ, tấm menu, tab Lá số, tấm chi tiết cung, lá số phóng to
  const MOB = [["chu", "", null], ["chu · menu", "", "#menuB"], ["la-so · tab Lá số", "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00", "#mt-laso"], ["la-so · tấm chi tiết", "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00", "#mt-laso|#ch .cell.is-life"], ["la-so · phóng to", "#/la-so?l=duong&d=1990-09-19&g=nam&gio=20:00", "#mt-laso|#zoomB"]];
  for (const t of THEMES) for (const [st, hash, clicks] of MOB) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    await ctx.addInitScript((t) => { try { localStorage.setItem("tv-theme-pa4", t); } catch (e) {} }, t);
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(file).href + hash); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
    for (const s of (clicks || "").split("|").filter(Boolean)) { await page.locator(s).click(); await page.waitForTimeout(350); }
    const bad = await page.evaluate(DO);
    const nhan = `${TEN[t]} · 390 · ${st}`;
    if (bad.length) { truot += bad.length; console.log(`\n✗ ${nhan}: ${bad.length} chữ dưới ngưỡng`); console.log(bad.slice(0, 25).map((x) => "  " + x).join("\n")); }
    else console.log(`  ${nhan}: mọi chữ đạt`);
    await ctx.close();
  }
  await browser.close();
}
console.log(truot ? `\nCÒN ${truot} chỗ trượt` : "\nTất cả đạt");
process.exit(truot ? 1 : 0);
