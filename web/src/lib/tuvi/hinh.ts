/* Phần vẽ theo kích thước thật của lá số PA4 (chuyển từ pa4_o.js và phần hình học của core.js).
   Lá số có một bản vẽ gốc rộng W0 = 831 px CSS; mọi kích thước bên trong theo --u (xem styles/pa4/o.css).
   Các hàm ở đây chạy sau khi React đã dựng ô cung: đo cho vừa ô ở cỡ gốc, đặt nhãn Tuần/Triệt, vẽ đường nối, đặt hướng. */
import { GRID, quanHe, tuanTriet, type LaSo } from "./core";

export const W0 = 831;

/** Một đơn vị của bản vẽ gốc (px CSS) tại phần tử: giá trị --u đã tính. */
export function donVi(el: Element) {
  const v = parseFloat(getComputedStyle(el).getPropertyValue("--u"));
  return v > 0 ? v : 1;
}
/** Bề dày viền trái và trên (phần tử định vị tuyệt đối tính từ mép trong viền). */
function vien(el: Element): [number, number] {
  const cs = getComputedStyle(el);
  return [parseFloat(cs.borderLeftWidth) || 0, parseFloat(cs.borderTopWidth) || 0];
}
export function rectOf(grid: Element, i: number) {
  const el = grid.querySelector(`.cell[data-i="${i}"]`) as HTMLElement;
  const g = grid.getBoundingClientRect(), r = el.getBoundingClientRect();
  return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height };
}

/** Đo chính xác bề rộng chữ (Range, không làm tròn như scrollWidth). le âm: chỉ bắt tràn thật ở phần tử co theo chữ. */
function tran(e: Element, le = 1) {
  const h = e as HTMLElement;
  if (h.scrollWidth > h.clientWidth + 0.5) return true;
  const r = document.createRange(); r.selectNodeContents(e);
  const cs = getComputedStyle(e), cw = e.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  return r.getBoundingClientRect().width > cw - le;
}

/** Phụ tinh hai cột: cát tinh trái, sát tinh phải (căn phải); tạp diệu và sao lưu lấp vào cột ngắn hơn. */
function xepCot(ss: HTMLElement[]) {
  const cat = ss.filter((s) => s.classList.contains("cat")), sat = ss.filter((s) => s.classList.contains("sat"));
  const con = ss.filter((s) => !s.classList.contains("cat") && !s.classList.contains("sat"));
  const dat = (s: HTMLElement, r: number, c: string) => { s.style.gridRow = String(r); s.style.gridColumn = c; };
  let r = 1, i = 0, j = 0;
  while (i < cat.length || j < sat.length) {
    const c = cat[i], s = sat[j];
    if (c && c.classList.contains("rong")) { dat(c, r++, "1 / -1"); i++; continue; }
    if (s && s.classList.contains("rong")) { if (c) { dat(c, r++, "1"); i++; } dat(s, r++, "1 / -1"); s.classList.add("phai"); j++; continue; }
    if (c) { dat(c, r, "1"); i++; }
    if (s) { dat(s, r, "2"); s.classList.add("phai"); j++; }
    r++;
  }
  let hL = 0, hR = 0;
  for (const s of [...cat, ...sat]) {
    const row = +s.style.gridRow;
    if (s.style.gridColumn === "1 / -1") { hL = Math.max(hL, row); hR = Math.max(hR, row); }
    else if (s.style.gridColumn === "1") hL = Math.max(hL, row); else hR = Math.max(hR, row);
  }
  const rTap = Math.max(hL, hR);
  hL = rTap; hR = rTap;
  for (const t of con) {
    if (t.classList.contains("rong")) { const row = Math.max(hL, hR) + 1; dat(t, row, "1 / -1"); if (rTap > 0 && row === rTap + 1) t.classList.add("tap-dau"); hL = hR = row; continue; }
    if (hL <= hR) { const row = ++hL; dat(t, row, "1"); if (rTap > 0 && row === rTap + 1) t.classList.add("tap-dau"); }
    else { const row = ++hR; dat(t, row, "2"); t.classList.add("phai"); if (rTap > 0 && row === rTap + 1) t.classList.add("tap-dau"); }
  }
}

/** Cho vừa ô (đo tại chỗ): sao tên dài chiếm cả hàng, chân ô hai tầng khi hẹp, vẫn tràn thì thu chữ ô đó. Không giấu sao nào. */
export function vuaODo(wrap: Element) {
  wrap.querySelectorAll(".cell").forEach((cell) => {
    cell.classList.remove("o-nho");
    const ss = [...cell.querySelectorAll<HTMLElement>(".o-sao .s")];
    ss.forEach((s) => { s.classList.remove("rong", "phai", "tap-dau"); s.style.gridRow = s.style.gridColumn = ""; });
    for (const s of ss) if (tran(s)) s.classList.add("rong");
    xepCot(ss);
    // Vòng sao ở chân ô chiếm phần còn lại của hàng: chừa 1px ở cỡ gốc để khi thu nhỏ vẫn không bị cắt.
    const chan = (e: Element, le: number) => (e.matches(".pf:not(.pf2) .rings span") ? tran(e, 1) : tran(e, le));
    const pf = cell.querySelector(".pf");
    if (pf) { pf.classList.remove("pf2"); if ([...pf.querySelectorAll(".rings span, .meta")].some((e) => chan(e, -0.25))) pf.classList.add("pf2"); }
    const tranO = () => [...cell.querySelectorAll(".o-sao .s")].some((e) => tran(e, 0)) || [...cell.querySelectorAll(".pf .rings span, .pf .meta")].some((e) => chan(e, -0.25)) || [...cell.querySelectorAll<HTMLElement>(".maj")].some((e) => e.scrollWidth > e.clientWidth + 0.5);
    if (tranO()) cell.classList.add("o-nho");
  });
}
/** Cho vừa ô luôn đo ở cỡ gốc (u = 1px, lá số rộng như ở khổ 2048) rồi giữ quyết định đó ở mọi cỡ. */
export function vuaO(wrap: HTMLElement) {
  const fr = wrap.closest(".frame");
  if (!fr) { vuaODo(wrap); return true; }
  if (!wrap.getClientRects().length) return false; // đang ẩn: đo khi hiện lại
  const u = donVi(fr), cs = getComputedStyle(fr);
  const rong = W0 - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)) / u;
  const cu = wrap.getAttribute("style");
  wrap.style.setProperty("--u", "1px"); wrap.style.width = rong + "px"; wrap.style.flex = "none";
  try { vuaODo(wrap); } finally { if (cu == null) wrap.removeAttribute("style"); else wrap.setAttribute("style", cu); }
  return true;
}

/** Tuần, Triệt: nhãn đè lên đường biên chung, nằm trong khung lá số; ô kề nhãn được chừa chỗ. */
export function ttTrong(wrap: HTMLElement, m: LaSo) {
  wrap.querySelectorAll(".cell").forEach((c) => c.classList.remove("tt-dt", "tt-db"));
  wrap.querySelectorAll(".tt-tag").forEach((n) => n.remove());
  const grid = wrap.querySelector(".grid") as HTMLElement;
  const cell = (i: number) => grid.querySelector(`.cell[data-i="${i}"]`) as HTMLElement;
  const ra = (i: number) => rectOf(grid, i);
  const ds = tuanTriet(m).map((t) => {
    const [r1, c1] = GRID[t.a], [r2] = GRID[t.b];
    if (t.a !== t.b && r1 === r2) { const side = r1 === 1 ? "t" : "b"; [t.a, t.b].forEach((i) => cell(i).classList.add(side === "t" ? "tt-dt" : "tt-db")); return { t, kieu: "doc", side }; }
    if (t.a !== t.b) { const tren = GRID[t.a][0] < GRID[t.b][0] ? t.a : t.b, duoi = tren === t.a ? t.b : t.a; cell(tren).classList.add("tt-db"); cell(duoi).classList.add("tt-dt"); return { t, kieu: "ngang", side: c1 === 1 ? "l" : "r" }; }
    if (r1 === 1 || r1 === 4) { const side = r1 === 1 ? "t" : "b"; cell(t.a).classList.add(side === "t" ? "tt-dt" : "tt-db"); return { t, kieu: "mot", side }; }
    cell(t.a).classList.add("tt-dt"); return { t, kieu: "mot", side: c1 === 1 ? "l" : "r" };
  });
  const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
  const bw = vien(wrap), ox = g.left - w.left - bw[0], oy = g.top - w.top - bw[1], u = donVi(wrap);
  for (const { t, kieu, side } of ds) {
    let x: number, y: number;
    if (kieu === "doc") { const A = ra(t.a), B = ra(t.b); x = (Math.min(A.x + A.w, B.x + B.w) + Math.max(A.x, B.x)) / 2; y = side === "t" ? 0 : g.height; }
    else if (kieu === "ngang") { const A = ra(t.a), B = ra(t.b); y = (Math.min(A.y + A.h, B.y + B.h) + Math.max(A.y, B.y)) / 2; x = side === "l" ? 0 : g.width; }
    else { const A = ra(t.a); if (side === "t" || side === "b") { x = A.x + A.w / 2; y = side === "t" ? 0 : g.height; } else { x = side === "l" ? 0 : g.width; y = A.y + 8 * u; } }
    const el = document.createElement("span");
    el.className = `tt-tag tt-in tt-${t.k} tt-i${side}`;
    el.textContent = t.k === "tuan" ? "Tuần" : "Triệt";
    el.style.left = ox + x + "px"; el.style.top = oy + y + "px";
    wrap.appendChild(el);
  }
}

/** Đánh dấu quan hệ lên ô (data-rel) khi chọn cung. */
export function danhDauO(wrap: HTMLElement, sel: number | null) {
  const q = sel == null ? null : quanHe(sel);
  wrap.querySelectorAll<HTMLElement>(".cell").forEach((c) => {
    const i = +(c.dataset.i as string);
    let r = "";
    if (q) r = i === sel ? "goc" : i === q.xung ? "xung" : q.tamHop.includes(i) ? "tamhop" : q.giap.includes(i) ? "giap" : i === q.nhiHop ? "nhihop" : "xa";
    if (r) c.dataset.rel = r; else delete c.dataset.rel;
  });
  wrap.dataset.co = sel == null ? "" : "1";
}

/** Đường tam phương tứ chính theo lối Ouranic: chấm giữa mỗi cung, nét đứt mảnh nối thẳng qua lá số. */
export function veDuong(wrap: HTMLElement, sel: number | null) {
  const grid = wrap.querySelector(".grid") as HTMLElement;
  let svg = wrap.querySelector("svg.lines") as SVGSVGElement | null;
  if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "lines"); svg.setAttribute("aria-hidden", "true"); wrap.appendChild(svg); }
  const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
  svg.setAttribute("width", String(g.width)); svg.setAttribute("height", String(g.height));
  const bw = vien(wrap);
  svg.style.left = g.left - w.left - bw[0] + "px"; svg.style.top = g.top - w.top - bw[1] + "px";
  const u = donVi(wrap);
  svg.style.setProperty("--lw", Math.max(1 / (window.devicePixelRatio || 1), u) + "px"); svg.style.setProperty("--da", `${5 * u}px ${4 * u}px`);
  if (sel == null) { svg.innerHTML = ""; return; }
  const q = quanHe(sel);
  const C = (i: number) => { const r = rectOf(grid, i); return [Math.round(r.x + r.w / 2) + 0.5, Math.round(r.y + r.h / 2) + 0.5]; };
  const seg = (i: number, j: number, cls: string) => { const [x1, y1] = C(i), [x2, y2] = C(j); return `<line class="ln ${cls}" data-rel="${cls.split(" ")[0]}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
  const dot = (i: number, cls: string) => { const [x, y] = C(i); return `<circle class="dot ${cls}" cx="${x}" cy="${y}" r="${Math.max(1.25, (cls === "goc" ? 2.5 : 2.0) * u).toFixed(2)}"/>`; };
  svg.innerHTML = seg(sel, q.tamHop[0], "tamhop") + seg(sel, q.tamHop[1], "tamhop") + seg(q.tamHop[0], q.tamHop[1], "tamhop tamhop-day") + seg(sel, q.xung, "xung")
    + dot(q.tamHop[0], "tamhop") + dot(q.tamHop[1], "tamhop") + dot(q.xung, "xung") + dot(sel, "goc");
}

/** Mười hai hướng quanh khung lá số. */
export const HUONG: Record<number, string> = { 0: "Chính Bắc", 1: "Bắc lệch Đông", 2: "Đông lệch Bắc", 3: "Chính Đông", 4: "Đông lệch Nam", 5: "Nam lệch Đông", 6: "Chính Nam", 7: "Nam lệch Tây", 8: "Tây lệch Nam", 9: "Chính Tây", 10: "Tây lệch Bắc", 11: "Bắc lệch Tây" };
export function datHuong(fr: HTMLElement, w: HTMLElement) {
  fr.querySelectorAll(".dir").forEach((n) => n.remove());
  const grid = w.querySelector(".grid") as HTMLElement;
  const g = grid.getBoundingClientRect(), F = fr.getBoundingClientRect(), u = donVi(fr);
  for (const k of Object.keys(HUONG)) {
    const i = +k, r = rectOf(grid, i), [row, col] = GRID[i];
    const el = document.createElement("span"); el.className = "dir"; el.textContent = HUONG[i]; el.setAttribute("aria-hidden", "true");
    const ox = g.left - F.left, oy = g.top - F.top;
    if (row === 1 && col > 1 && col < 4) { el.style.left = ox + r.x + r.w / 2 + "px"; el.style.top = oy - 24 * u + "px"; el.style.transform = "translateX(-50%)"; }
    else if (row === 4 && col > 1 && col < 4) { el.style.left = ox + r.x + r.w / 2 + "px"; el.style.top = oy + g.height + 9 * u + "px"; el.style.transform = "translateX(-50%)"; }
    else if (col === 1) { el.classList.add("v"); el.style.left = ox - 23 * u + "px"; el.style.top = oy + r.y + r.h / 2 + "px"; el.style.transform = "translateY(-50%) rotate(180deg)"; }
    else { el.classList.add("v"); el.style.left = ox + g.width + 9 * u + "px"; el.style.top = oy + r.y + r.h / 2 + "px"; el.style.transform = "translateY(-50%)"; }
    fr.appendChild(el);
  }
}

/** Vẽ lại toàn bộ phần phụ thuộc kích thước. doVua: đo lại cho vừa ô (chỉ cần khi dựng mới hoặc phông vừa tải). */
export function veLai(fr: HTMLElement, w: HTMLElement, m: LaSo, sel: number | null, doVua = true) {
  if (!w.querySelector(".grid")) return;
  const el = w as HTMLElement & { _vuaChua?: boolean };
  if (!w.getClientRects().length) { el._vuaChua = true; return; }
  if (doVua || el._vuaChua) el._vuaChua = !vuaO(w);
  ttTrong(w, m); danhDauO(w, sel); veDuong(w, sel); datHuong(fr, w);
}
