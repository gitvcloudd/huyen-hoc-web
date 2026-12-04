/* PA4: ô cung đủ sao theo lối Ouranic, nhãn Tuần/Triệt trong khung ở màn hẹp, và bộ chọn theme ba lựa chọn.
   Chỉ PA4 và trang thử thu_o_cung.html nạp file này. */
(function () {
  "use strict";
  const TV = window.TV, esc = TV.esc;
  const PA4 = (window.PA4 = window.PA4 || {});

  /* ---------- Theme: Sáng, Ấm, Tối. Khóa riêng để không đụng theme của PA1–PA3 (cùng gốc file://). ---------- */
  const KEY = "tv-theme-pa4", TEN = { sang: "Sáng", am: "Ấm", toi: "Tối" };
  PA4.THEMES = TEN;
  PA4.theme = {
    get() { return document.documentElement.dataset.theme; },
    init() {
      let t = null; try { t = localStorage.getItem(KEY); } catch (e) {}
      if (!TEN[t]) t = matchMedia("(prefers-color-scheme: dark)").matches ? "toi" : "sang";
      document.documentElement.dataset.theme = t;
    },
    set(t) {
      if (!TEN[t]) return;
      document.documentElement.dataset.theme = t;
      try { localStorage.setItem(KEY, t); } catch (e) {}
    },
  };
  // Nút mở menu theme. Trang tự gắn sự kiện bằng PA4.ganTheme(root, onChange).
  PA4.themeHTML = (gon) => {
    const t = PA4.theme.get();
    return `<div class="thm"><button type="button" class="thm-b" aria-haspopup="menu" aria-expanded="false" data-thm-b>${gon ? "" : `<span class="thm-l">Giao diện: </span>`}<b>${TEN[t]}</b><svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <div class="thm-m" role="menu" hidden>${Object.entries(TEN).map(([k, v]) => `<button type="button" role="menuitemradio" aria-checked="${k === t}" data-thm="${k}"><i class="thm-sw thm-${k}" aria-hidden="true"></i>${v}</button>`).join("")}</div></div>`;
  };
  PA4.ganTheme = (root, onChange) => {
    root.querySelectorAll(".thm").forEach((w) => {
      const b = w.querySelector("[data-thm-b]"), m = w.querySelector(".thm-m");
      const dong = (focus) => { m.hidden = true; b.setAttribute("aria-expanded", "false"); if (focus) b.focus(); };
      b.onclick = (e) => { e.stopPropagation(); const mo = m.hidden; document.querySelectorAll(".thm-m").forEach((x) => (x.hidden = true)); m.hidden = !mo; b.setAttribute("aria-expanded", String(mo)); if (mo) (m.querySelector('[aria-checked="true"]') || m.firstElementChild).focus(); };
      m.onclick = (e) => { const x = e.target.closest("[data-thm]"); if (!x) return; PA4.theme.set(x.dataset.thm); dong(false); onChange && onChange(x.dataset.thm); };
      m.onkeydown = (e) => {
        const items = [...m.querySelectorAll("[data-thm]")], k = items.indexOf(document.activeElement);
        if (e.key === "Escape") { e.preventDefault(); dong(true); }
        if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); items[(k + items.length - 1) % items.length].focus(); }
      };
    });
    if (!PA4._thmDoc) { PA4._thmDoc = true; document.addEventListener("click", (e) => { if (!e.target.closest(".thm")) document.querySelectorAll(".thm-m").forEach((m) => { m.hidden = true; const b = m.parentElement.querySelector("[data-thm-b]"); if (b) b.setAttribute("aria-expanded", "false"); }); }); }
  };

  /* ---------- Ô cung ---------- */
  const BR = TV.BR;
  const VAN_MAU = { dai: "var(--c-van-dai)", nien: "var(--c-van-nien)", nguyet: "var(--c-van-nguyet)" };
  function badges(s, vh) {
    return (s.hoa ? TV.hoaHTML(s.hoa) : "") + vh.filter((h) => h.sao === s.name).map((h) => TV.hoaHTML(h.loai, h.tang)).join("");
  }
  function sao(s, cls, vh) {
    return `<span class="s ${cls}" data-sao="${esc(s.name)}" data-h="${TV.hanh(s.name)}">${esc(s.name)}${s.br ? `<i title="${esc(s.br)}">${BR[s.br] || ""}</i>` : ""}${badges(s, vh)}</span>`;
  }
  PA4.cellHTML = function (m, p, van) {
    const vh = (van && van.hoa ? van.hoa : []).filter((h) => h.i === p.i);
    const tags = [];
    if (van && van.tang !== "goc") for (const k of ["dai", "nien", "nguyet"]) if (van.ten[k]) tags.push(`<span class="vt vt-${k}${van.menh[k] === p.i ? " vt-menh" : ""}"><i>${TV.TANG_NGAN[k]}</i>${esc(van.ten[k][p.i])}</span>`);
    const luu = van && van.luu ? van.luu.filter((s) => s.i === p.i) : [];
    const majors = p.major.length
      ? p.major.map((s) => `<div class="maj"><span class="maj-n" data-sao="${esc(s.name)}" data-h="${TV.hanh(s.name)}">${esc(s.name)}</span>${s.br ? `<span class="br" data-br="${s.br}" title="${s.br}">${BR[s.br] || s.br}</span>` : ""}${badges(s, vh)}</div>`).join("")
      : `<div class="vcd">Vô chính diệu<span>mượn ${esc(m.palaces[TV.mod(p.i + 6)].major.map((s) => s.name).join(", ") || "không")}</span></div>`;
    const stars = [...p.good.map((s) => sao(s, "cat", vh)), ...p.bad.map((s) => sao(s, "sat", vh)), ...p.misc.map((s) => sao(s, "tap", vh)), ...luu.map((s) => `<span class="s luu" data-sao="${esc(s.name)}">${esc(s.name)}</span>`)].join("");
    const vn = van && van.ten && van.tang !== "goc" ? Object.entries(van.ten).map(([k, n]) => `<span class="vn" style="color:${VAN_MAU[k]}">${esc(n[p.i])}</span>`).join(" ") : "";
    return `<div class="cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}" data-i="${p.i}" style="grid-row:${TV.GRID[p.i][0]};grid-column:${TV.GRID[p.i][1]}" tabindex="0" role="button" aria-label="Cung ${esc(p.name)}, ${esc(p.cc)}${p.major.length ? ", " + esc(p.major.map((s) => s.name).join(", ")) : ", vô chính diệu"}">
      ${tags.length ? `<div class="c-van">${tags.join("")}</div>` : ""}
      <div class="c-major">${majors}</div>
      ${stars ? `<div class="o-sao">${stars}</div>` : ""}
      <div class="pf"><div class="rings"><span>${esc(p.scholar || "")}</span><span>${esc(p.growth || "")}</span><span>${esc(p.yearRing || "")}</span></div>
        <div class="meta"><span class="ma">${p.dh ? `${p.dh.from}–${p.dh.to}` : ""}</span><br><span class="mcc">${esc(p.cc)}</span><br>${vn ? vn + " " : ""}<span class="tag">${esc(p.name)}${p.body ? " · Thân" : ""}</span></div></div>
    </div>`;
  };

  /* Cho vừa ô: tên sao dài hơn nửa ô thì chiếm cả hàng; vẫn tràn thì thu chữ ô đó (không dưới 10,5 px). Không giấu sao nào. */
  // Đo chính xác bề rộng chữ (Range, không làm tròn như scrollWidth). Chữ sát mép dưới 1px cũng coi là tràn,
  // vì dấu móc của ư, ơ nhô quá bề rộng ký tự và bị cắt. Phần tử co theo chữ (chân ô) thì gọi le âm để chỉ bắt tràn thật.
  PA4.tran = function (e, le = 1) {
    if (e.scrollWidth > e.clientWidth + 0.5) return true;
    const r = document.createRange(); r.selectNodeContents(e);
    const cs = getComputedStyle(e), cw = e.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    return r.getBoundingClientRect().width > cw - le;
  };
  // Một đơn vị của bản vẽ gốc (px CSS) tại phần tử: giá trị --u đã tính (biến @property kiểu <length>).
  PA4.W0 = 831;
  PA4.vien = function (el) { const cs = getComputedStyle(el); return [parseFloat(cs.borderLeftWidth) || 0, parseFloat(cs.borderTopWidth) || 0]; };
  PA4.u = function (el) { const v = parseFloat(getComputedStyle(el).getPropertyValue("--u")); return v > 0 ? v : 1; };
  // Cho vừa ô luôn đo ở cỡ gốc (u = 1px, lá số rộng như ở khổ 2048) rồi giữ quyết định đó ở mọi cỡ,
  // để bố cục bên trong lá số không bao giờ tự xếp lại khi thu phóng.
  PA4.vuaO = function (wrap) {
    const fr = wrap.closest(".frame");
    if (!fr) return PA4.vuaODo(wrap);
    const u = PA4.u(fr), cs = getComputedStyle(fr);
    const rong = PA4.W0 - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)) / u;
    const cu = wrap.getAttribute("style");
    wrap.style.setProperty("--u", "1px"); wrap.style.width = rong + "px"; wrap.style.flex = "none";
    try { PA4.vuaODo(wrap); wrap._vuaChua = false; } finally { if (cu == null) wrap.removeAttribute("style"); else wrap.setAttribute("style", cu); }
  };
  // Phụ tinh hai cột theo lối tuvicac: cát tinh cột trái, sát tinh cột phải (căn phải), cùng hàng chạy song song;
  // tạp diệu và sao lưu xếp tiếp bên dưới, hai cột. Sao tên dài (.rong) chiếm cả hàng. Đặt bằng số hàng, cột của lưới
  // nên giữ nguyên ở mọi cỡ.
  PA4.xepCot = function (ss) {
    const cat = ss.filter((s) => s.classList.contains("cat")), sat = ss.filter((s) => s.classList.contains("sat"));
    const con = ss.filter((s) => !s.classList.contains("cat") && !s.classList.contains("sat"));
    const dat = (s, r, c) => { s.style.gridRow = String(r); s.style.gridColumn = c; };
    let r = 1, i = 0, j = 0;
    while (i < cat.length || j < sat.length) {
      const c = cat[i], s = sat[j];
      if (c && c.classList.contains("rong")) { dat(c, r++, "1 / -1"); i++; continue; }
      if (s && s.classList.contains("rong")) { if (c) { dat(c, r++, "1"); i++; } dat(s, r++, "1 / -1"); s.classList.add("phai"); j++; continue; }
      if (c) { dat(c, r, "1"); i++; }
      if (s) { dat(s, r, "2"); s.classList.add("phai"); j++; }
      r++;
    }
    // Tạp diệu và sao lưu lấp vào cột đang ngắn hơn (không để ô trống phía trên), mỗi cột căn một phía thống nhất:
    // cột trái căn trái, cột phải căn phải.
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
  };
  PA4.vuaODo = function (wrap) {
    wrap.querySelectorAll(".cell").forEach((cell) => {
      cell.classList.remove("o-nho");
      const ss = [...cell.querySelectorAll(".o-sao .s")];
      ss.forEach((s) => { s.classList.remove("rong", "phai", "tap-dau"); s.style.gridRow = s.style.gridColumn = ""; });
      for (const s of ss) if (PA4.tran(s)) s.classList.add("rong");
      PA4.xepCot(ss);
      // chân ô: ô hẹp thì ba vòng sao lên một hàng riêng, đại hạn, can chi và tên cung xuống hàng dưới
      const pf = cell.querySelector(".pf");
      // Vòng sao ở chân ô chiếm phần còn lại của hàng: cần chừa 1px ở cỡ gốc để khi thu nhỏ (chữ không co đúng tỉ lệ) vẫn không bị cắt.
      const chan = (e, le) => (e.matches(".pf:not(.pf2) .rings span") ? PA4.tran(e, 1) : PA4.tran(e, le));
      if (pf) { pf.classList.remove("pf2"); if ([...pf.querySelectorAll(".rings span, .meta")].some((e) => chan(e, -0.25))) pf.classList.add("pf2"); }
      const tran = () => [...cell.querySelectorAll(".o-sao .s")].some((e) => PA4.tran(e, 0)) || [...cell.querySelectorAll(".pf .rings span, .pf .meta")].some((e) => chan(e, -0.25)) || [...cell.querySelectorAll(".maj")].some((e) => e.scrollWidth > e.clientWidth + 0.5);
      if (tran()) cell.classList.add("o-nho");
    });
  };

  /* Tuần, Triệt ở màn hẹp: nhãn đè lên đường biên chung, nằm trong khung, nền đặc; ô kề nhãn được chừa chỗ để nhãn không che chữ. */
  PA4.ttTrong = function (wrap, m) {
    // Dùng ở mọi khổ màn: nhãn luôn nằm trong phạm vi lá số, thay cho nhãn ngoài khung của core.js.
    wrap.querySelectorAll(".cell").forEach((c) => c.classList.remove("tt-dt", "tt-db"));
    wrap.querySelectorAll(".tt-tag").forEach((n) => n.remove());
    const grid = wrap.querySelector(".grid");
    const cell = (i) => grid.querySelector(`.cell[data-i="${i}"]`);
    const ra = (i) => TV.rectOf(grid, i);
    // Lượt 1: quyết vị trí và chừa chỗ trong ô kề nhãn. Lượt 2 (sau khi ô đã giãn): tính tọa độ.
    const ds = TV.tuanTriet(m).map((t) => {
      const [r1, c1] = TV.GRID[t.a], [r2] = TV.GRID[t.b];
      if (t.a !== t.b && r1 === r2) { const side = r1 === 1 ? "t" : "b"; [t.a, t.b].forEach((i) => cell(i).classList.add(side === "t" ? "tt-dt" : "tt-db")); return { t, kieu: "doc", side }; }
      if (t.a !== t.b) { const tren = TV.GRID[t.a][0] < TV.GRID[t.b][0] ? t.a : t.b, duoi = tren === t.a ? t.b : t.a; cell(tren).classList.add("tt-db"); cell(duoi).classList.add("tt-dt"); return { t, kieu: "ngang", side: c1 === 1 ? "l" : "r" }; }
      if (r1 === 1 || r1 === 4) { const side = r1 === 1 ? "t" : "b"; cell(t.a).classList.add(side === "t" ? "tt-dt" : "tt-db"); return { t, kieu: "mot", side }; }
      cell(t.a).classList.add("tt-dt"); return { t, kieu: "mot", side: c1 === 1 ? "l" : "r" };
    });
    const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    // phần tử định vị tuyệt đối tính từ mép trong viền khung lá số
    const bw = PA4.vien(wrap), ox = g.left - w.left - bw[0], oy = g.top - w.top - bw[1], u = PA4.u(wrap);
    for (const { t, kieu, side } of ds) {
      let x, y;
      if (kieu === "doc") { const A = ra(t.a), B = ra(t.b); x = (Math.min(A.x + A.w, B.x + B.w) + Math.max(A.x, B.x)) / 2; y = side === "t" ? 0 : g.height; }
      else if (kieu === "ngang") { const A = ra(t.a), B = ra(t.b); y = (Math.min(A.y + A.h, B.y + B.h) + Math.max(A.y, B.y)) / 2; x = side === "l" ? 0 : g.width; }
      else { const A = ra(t.a); if (side === "t" || side === "b") { x = A.x + A.w / 2; y = side === "t" ? 0 : g.height; } else { x = side === "l" ? 0 : g.width; y = A.y + 8 * u; } }
      const el = document.createElement("span");
      el.className = `tt-tag tt-in tt-${t.k} tt-i${side}`;
      el.textContent = t.k === "tuan" ? "Tuần" : "Triệt";
      el.style.left = ox + x + "px"; el.style.top = oy + y + "px";
      wrap.appendChild(el);
    }
  };

  /* Đường tam phương tứ chính theo lối Ouranic: chấm nằm giữa mỗi cung, nét đứt mảnh nối thẳng qua lá số. */
  PA4.veDuong = function (wrap, sel) {
    const grid = wrap.querySelector(".grid");
    let svg = wrap.querySelector("svg.lines");
    if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "lines"); svg.setAttribute("aria-hidden", "true"); wrap.appendChild(svg); }
    const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    svg.setAttribute("width", g.width); svg.setAttribute("height", g.height);
    const bw = PA4.vien(wrap);
    svg.style.left = g.left - w.left - bw[0] + "px"; svg.style.top = g.top - w.top - bw[1] + "px";
    // nét và chấm theo đơn vị bản vẽ gốc, nét không mỏng hơn 1px
    const u = PA4.u(wrap);
    svg.style.setProperty("--lw", Math.max(1 / (window.devicePixelRatio || 1), u) + "px"); svg.style.setProperty("--da", `${5 * u}px ${4 * u}px`);
    if (sel == null) { svg.innerHTML = ""; return; }
    const q = TV.quanHe(sel);
    const C = (i) => { const r = TV.rectOf(grid, i); return [Math.round(r.x + r.w / 2) + 0.5, Math.round(r.y + r.h / 2) + 0.5]; };
    const seg = (i, j, cls) => { const [x1, y1] = C(i), [x2, y2] = C(j); return `<line class="ln ${cls}" data-rel="${cls.split(" ")[0]}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
    const dot = (i, cls) => { const [x, y] = C(i); return `<circle class="dot ${cls}" cx="${x}" cy="${y}" r="${Math.max(1.25, (cls === "goc" ? 2.5 : 2.0) * u).toFixed(2)}"/>`; };
    svg.innerHTML = seg(sel, q.tamHop[0], "tamhop") + seg(sel, q.tamHop[1], "tamhop") + seg(q.tamHop[0], q.tamHop[1], "tamhop tamhop-day") + seg(sel, q.xung, "xung")
      + dot(q.tamHop[0], "tamhop") + dot(q.tamHop[1], "tamhop") + dot(q.xung, "xung") + dot(sel, "goc");
  };
})();
