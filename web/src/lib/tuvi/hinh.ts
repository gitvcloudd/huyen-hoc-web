/* Phần hình học lá số Tử Vi 4×4 cho alt-thien-ban Vòng 2:
   - Trên màn rộng (>= 680px) và khi xuất PNG / PDF: đo 2 cột cát/sát ở cỡ gốc W0 = 831px rồi giữ nguyên bố cục khi co giãn.
   - Đặt Tuần / Triệt thành 1 thẻ giấy thư tịch duy nhất trên đường giáp ranh giữa 2 cung (4 cặp cạnh ngang + 2 cặp cạnh dọc sát mép Thiên Bàn + đồng vị [Tuần][Triệt]).
   - Vẽ tia Tam hợp (nét liền) và Xung chiếu (nét đứt) trên svg.lines nằm dưới lớp chữ Thiên Bàn. */
import { GRID, quanHe, tuanTriet, type LaSo } from "./core";

export const W0 = 831;
const CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
export const chiHan = (chi: string) => {
  const ds = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  return CHI_HAN[ds.indexOf(chi)] || "";
};

export function donVi(el: Element) {
  const v = parseFloat(getComputedStyle(el).getPropertyValue("--u"));
  return v > 0 ? v : 1;
}

function vien(el: Element): [number, number] {
  const cs = getComputedStyle(el);
  return [parseFloat(cs.borderLeftWidth) || 0, parseFloat(cs.borderTopWidth) || 0];
}

export function rectOf(grid: Element, i: number) {
  const el = grid.querySelector(`.cell[data-i="${i}"]`) as HTMLElement;
  const g = grid.getBoundingClientRect(), r = el.getBoundingClientRect();
  return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height };
}

function tran(e: Element, le = 1) {
  const h = e as HTMLElement;
  if (h.scrollWidth > h.clientWidth + 0.5) return true;
  const r = document.createRange();
  r.selectNodeContents(e);
  const cs = getComputedStyle(e);
  const cw = e.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  return r.getBoundingClientRect().width > cw - le;
}

function xepCot(ss: HTMLElement[]) {
  const cat = ss.filter((s) => s.classList.contains("cat"));
  const sat = ss.filter((s) => s.classList.contains("sat"));
  const con = ss.filter((s) => !s.classList.contains("cat") && !s.classList.contains("sat"));
  const dat = (s: HTMLElement, r: number, c: string) => {
    s.style.gridRow = String(r);
    s.style.gridColumn = c;
  };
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
    else if (s.style.gridColumn === "1") hL = Math.max(hL, row);
    else hR = Math.max(hR, row);
  }
  for (const t of con) {
    if (t.classList.contains("rong")) { const row = Math.max(hL, hR) + 1; dat(t, row, "1 / -1"); hL = hR = row; continue; }
    if (hL <= hR) dat(t, ++hL, "1");
    else { dat(t, ++hR, "2"); t.classList.add("phai"); }
  }
}

export function vuaODo(wrap: Element) {
  wrap.querySelectorAll(".cell").forEach((cell) => {
    cell.classList.remove("o-nho");
    const ss = [...cell.querySelectorAll<HTMLElement>(".o-sao .s")];
    ss.forEach((s) => { s.classList.remove("rong", "phai"); s.style.gridRow = s.style.gridColumn = ""; });
    for (const s of ss) if (tran(s)) s.classList.add("rong");
    xepCot(ss);
    const chan = (e: Element, le: number) => (e.matches(".pf:not(.pf2) .rings span") ? tran(e, 1) : tran(e, le));
    const pf = cell.querySelector(".pf");
    if (pf) {
      pf.classList.remove("pf2");
      if ([...pf.querySelectorAll(".rings span, .meta")].some((e) => chan(e, -0.25))) pf.classList.add("pf2");
    }
    const tranO = () =>
      [...cell.querySelectorAll(".o-sao .s")].some((e) => tran(e, 0)) ||
      [...cell.querySelectorAll(".pf .rings span, .pf .meta")].some((e) => chan(e, -0.25)) ||
      [...cell.querySelectorAll<HTMLElement>(".maj")].some((e) => e.scrollWidth > e.clientWidth + 0.5);
    if (tranO()) cell.classList.add("o-nho");
  });
}

export function vuaO(wrap: HTMLElement) {
  const fr = wrap.closest(".frame");
  if (!fr) { vuaODo(wrap); return true; }
  if (!wrap.getClientRects().length) return false;
  const u = donVi(fr), cs = getComputedStyle(fr);
  const rong = W0 - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)) / u;
  const cu = wrap.getAttribute("style");
  wrap.style.setProperty("--u", "1px");
  wrap.style.width = rong + "px";
  wrap.style.flex = "none";
  try { vuaODo(wrap); } finally {
    if (cu == null) wrap.removeAttribute("style");
    else wrap.setAttribute("style", cu);
  }
  return true;
}

/** Tuần, Triệt: 1 thẻ duy nhất (hoặc ghép đôi [Tuần][Triệt] khi đồng vị) nằm trên đường kẻ giáp ranh 2 cung.
 *  - 4 cặp cạnh ngang (Thìn–Tỵ [4,5], Dần–Mão [2,3], Thân–Dậu [8,9], Tuất–Hợi [10,11]): chính giữa đường kẻ ngang chung.
 *  - 2 cặp cạnh dọc (Ngọ–Mùi [6,7] hàng 1, Tý–Sửu [0,1] hàng 4): vắt ngang đường kẻ dọc sát mép Thiên Bàn.
 *  - Chừa khoảng thoáng trên ô dưới / đáy ô trên để không đè dải Đại hạn / chân ô. */
export function ttTrong(wrap: HTMLElement, m: LaSo) {
  wrap.querySelectorAll(".cell").forEach((c) => c.classList.remove("tt-dt", "tt-db"));
  wrap.querySelectorAll(".tt-anchor").forEach((n) => n.remove());
  const grid = wrap.querySelector(".grid") as HTMLElement;
  if (!grid) return;
  const cell = (i: number) => grid.querySelector(`.cell[data-i="${i}"]`) as HTMLElement | null;
  const ra = (i: number) => rectOf(grid, i);

  // Gom nhóm theo cặp cung chuẩn hóa
  const nhom = new Map<string, { a: number; b: number; loai: ("tuan" | "triet")[] }>();
  for (const t of tuanTriet(m)) {
    const x = Math.min(t.a, t.b), y = Math.max(t.a, t.b);
    const key = `${x}-${y}`;
    const cur = nhom.get(key) || { a: t.a, b: t.b, loai: [] };
    if (!cur.loai.includes(t.k)) cur.loai.push(t.k);
    nhom.set(key, cur);
  }

  // Lượt 1: gắn hết lớp đệm tt-dt / tt-db trước khi đo tọa độ để nhãn bám đúng ranh giới sau bố cục cuối.
  for (const item of nhom.values()) {
    const { a, b } = item;
    const [r1] = GRID[a], [r2] = GRID[b];
    const ca = cell(a), cb = cell(b);
    if (!ca || !cb) continue;
    if (a !== b && r1 !== r2) {
      const tren = r1 < r2 ? a : b;
      const duoi = tren === a ? b : a;
      cell(tren)?.classList.add("tt-db");
      cell(duoi)?.classList.add("tt-dt");
    } else if (a !== b && r1 === r2) {
      const cls = r1 === 1 ? "tt-db" : "tt-dt";
      ca.classList.add(cls);
      cb.classList.add(cls);
    } else {
      ca.classList.add(r1 === 1 ? "tt-db" : "tt-dt");
    }
  }

  const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
  const bw = vien(wrap), ox = g.left - w.left - bw[0], oy = g.top - w.top - bw[1], u = donVi(wrap);

  // Lượt 2: đo tọa độ thực sau khi các ô đã chừa khoảng đệm và đặt nhãn Tuần/Triệt đúng đường giáp ranh.
  for (const item of nhom.values()) {
    const { a, b, loai } = item;
    const [r1, c1] = GRID[a], [r2] = GRID[b];
    const ca = cell(a), cb = cell(b);
    if (!ca || !cb) continue;

    let x = 0, y = 0;
    let posCls = "tt-edge-h";

    if (a !== b && r1 !== r2) {
      // 4 cặp cạnh ngang (cột 1 hoặc cột 4): nằm chính giữa đường kẻ ngang chung giữa 2 ô
      const tren = r1 < r2 ? a : b;
      const duoi = tren === a ? b : a;
      const A = ra(tren), B = ra(duoi);
      x = A.x + A.w / 2;
      y = (A.y + A.h + B.y) / 2;
      posCls = "tt-edge-h";
    } else if (a !== b && r1 === r2) {
      // 2 cặp cạnh dọc (Ngọ–Mùi hàng 1 hoặc Tý–Sửu hàng 4): vắt cân trên đường ranh giữa 2 ô và Thiên Bàn
      const A = ra(a), B = ra(b);
      x = (Math.min(A.x + A.w, B.x + B.w) + Math.max(A.x, B.x)) / 2;
      const inset = Math.max(1, Math.round(1.5 * u));
      if (r1 === 1) {
        // Sát mép trên Thiên Bàn (đáy hàng 1)
        y = Math.min(A.y + A.h, B.y + B.h) - inset;
        posCls = "tt-edge-vt";
      } else {
        // Sát mép dưới Thiên Bàn (đỉnh hàng 4)
        y = Math.max(A.y, B.y) + inset;
        posCls = "tt-edge-vb";
      }
    } else {
      // Trường hợp đặc biệt chỉ đóng 1 cung
      const A = ra(a);
      if (r1 === 1 || r1 === 4) {
        x = A.x + A.w / 2;
        y = r1 === 1 ? A.y + A.h - 13 * u : A.y + 13 * u;
        posCls = r1 === 1 ? "tt-edge-vt" : "tt-edge-vb";
      } else {
        x = c1 === 1 ? A.x + A.w - 28 * u : A.x + 28 * u;
        y = A.y + 13 * u;
        posCls = "tt-edge-h";
      }
    }

    const wrapEl = document.createElement("div");
    wrapEl.className = `tt-anchor ${posCls}${loai.length > 1 ? " is-dong-vi" : ""}`;
    wrapEl.dataset.a = String(a);
    wrapEl.dataset.b = String(b);
    wrapEl.style.left = ox + x + "px";
    wrapEl.style.top = oy + y + "px";
    for (const k of loai) {
      const span = document.createElement("span");
      span.className = `tt-tag tt-${k}`;
      span.textContent = k === "tuan" ? "Tuần" : "Triệt";
      wrapEl.appendChild(span);
    }
    wrap.appendChild(wrapEl);
  }
}

export function danhDauO(wrap: HTMLElement, sel: number | null) {
  const q = sel == null ? null : quanHe(sel);
  wrap.querySelectorAll<HTMLElement>(".cell").forEach((c) => {
    const i = +(c.dataset.i as string);
    let r = "";
    if (q) r = i === sel ? "goc" : i === q.xung ? "xung" : q.tamHop.includes(i) ? "tamhop" : q.giap.includes(i) ? "giap" : i === q.nhiHop ? "nhihop" : "xa";
    if (r) c.dataset.rel = r;
    else delete c.dataset.rel;
  });
  wrap.dataset.co = sel == null ? "" : "1";
}

export function veDuong(wrap: HTMLElement, sel: number | null) {
  const grid = wrap.querySelector(".grid") as HTMLElement;
  if (!grid) return;
  let svg = wrap.querySelector("svg.lines") as SVGSVGElement | null;
  if (!svg) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "lines");
    svg.setAttribute("aria-hidden", "true");
    wrap.appendChild(svg);
  }
  const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
  svg.setAttribute("width", String(g.width));
  svg.setAttribute("height", String(g.height));
  const bw = vien(wrap);
  svg.style.left = g.left - w.left - bw[0] + "px";
  svg.style.top = g.top - w.top - bw[1] + "px";
  const u = donVi(wrap);
  svg.style.setProperty("--lw", Math.max(1 / (window.devicePixelRatio || 1), 1.3 * u) + "px");
  svg.style.setProperty("--da", `${5 * u}px ${4 * u}px`);
  if (sel == null) { svg.innerHTML = ""; return; }
  const q = quanHe(sel);
  const C = (i: number) => {
    const r = rectOf(grid, i);
    return [Math.round(r.x + r.w / 2) + 0.5, Math.round(r.y + r.h / 2) + 0.5];
  };
  const seg = (i: number, j: number, cls: string) => {
    const [x1, y1] = C(i), [x2, y2] = C(j);
    return `<line class="ln ${cls}" data-rel="${cls.split(" ")[0]}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  };
  const dot = (i: number, cls: string) => {
    const [x, y] = C(i);
    return `<circle class="dot ${cls}" cx="${x}" cy="${y}" r="${Math.max(2, (cls === "goc" ? 3.8 : 2.8) * u).toFixed(2)}"/>`;
  };
  svg.innerHTML =
    seg(sel, q.tamHop[0], "tamhop") +
    seg(sel, q.tamHop[1], "tamhop") +
    seg(q.tamHop[0], q.tamHop[1], "tamhop tamhop-day") +
    seg(sel, q.xung, "xung") +
    dot(q.tamHop[0], "tamhop") +
    dot(q.tamHop[1], "tamhop") +
    dot(q.xung, "xung") +
    dot(sel, "goc");
}

export function veLai(fr: HTMLElement, w: HTMLElement, m: LaSo, sel: number | null, doVua = true) {
  void fr;
  if (!w.querySelector(".grid")) return;
  const el = w as HTMLElement & { _vuaChua?: boolean };
  if (!w.getClientRects().length) { el._vuaChua = true; return; }
  if (doVua || el._vuaChua) el._vuaChua = !vuaO(w);
  ttTrong(w, m);
  danhDauO(w, sel);
  veDuong(w, sel);
}
