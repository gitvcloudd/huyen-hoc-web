// Rà trợ năng tự động (WCAG 2.1 AA, phần máy kiểm được), chuyển từ nguon/kiem_tro_nang.mjs của PA4, thêm các trang Bát tự:
//  - vùng chạm ≥ 44×44 trên điện thoại (2.5.5) cho mọi thành phần bấm được;
//  - ô nhập có nhãn (3.3.2), nút và liên kết có tên (4.1.2), ảnh có alt (1.1.1);
//  - khổ 390 không tràn ngang; phóng 200% (khổ 720) không tràn ngang (1.4.10).
//   node scripts/kiem/kiem_tro_nang.mjs
// Ngoại lệ có ghi: nhãn đường nối trên bàn tứ trụ cao bằng khoảng cách làn (≥ 24 px, đạt 2.5.8 AA), vì 44 px làm các làn chồng nhau;
// mỗi quan hệ còn chọn được qua nút chữ ở hai đầu (thẻ chữ liệt kê quan hệ) và bằng bàn phím.
import { BAT_TU, BAT_TU_GIA, TU_VI, chromium, den } from "./chung.mjs";

const b = await chromium.launch();
let loi = 0;
const cho = (sel) => async (p) => p.waitForSelector(sel, { timeout: 30000 });
const TRANG = [
  ["trang không tìm thấy", "/khong-co"], ["trang nhập mã", "/vao"],
  ["trang chủ", "/"], ["trang chủ · menu", "/", async (p) => p.locator("#menuB").click()],
  ["Tử Vi · trang nhập", "/tu-vi"],
  ["Bát Tự · trang nhập", "/bat-tu"],
  ["Lịch vạn niên · ngày", "/lich-van-nien"],
  ["Lịch vạn niên · tháng", "/lich-van-nien?che=thang"],
  ["Lịch vạn niên · đổi ngày", "/lich-van-nien?che=doi-ngay"],
  ["Chọn ngày tốt", "/chon-ngay-tot"],
  ["Xem tuổi nhanh", "/xem-tuoi"],
  ["Hồ sơ của tôi", "/ho-so"],
  ["Phương pháp", "/phuong-phap"],
  ["Tử Vi · Kết quả", TU_VI, cho("#ch .cell")],
  ["Tử Vi · tấm chi tiết cung", TU_VI, async (p) => { await cho("#ch .cell")(p); await p.locator("#ch .cell.is-life").click(); }],
  ["Tử Vi · phóng to", TU_VI, async (p) => { await cho("#ch .cell")(p); await p.locator("#zoomB").click(); }],
  ["Tử Vi · Hỏi AI", TU_VI, async (p) => { await cho("#ch .cell")(p); await p.locator("#hoiAiB").click(); }],
  ["Tử Vi · Công cụ nổi", TU_VI, async (p) => { await cho("#ch .cell")(p); await p.evaluate(() => window.scrollTo(0, 600)); await p.waitForTimeout(250); await p.locator(".cc-pill-ngang").click(); }],
  ["Bát tự · Luận giải", BAT_TU, cho(".bt-luan .tabs")],
  ["Bát tự · căn cứ", BAT_TU, async (p) => { await cho(".bt-luan .tabs")(p); await p.locator('[data-che="cancu"]').click(); await p.locator('[data-chuong="c5"]').click(); }],
  ["Bát tự · Vận trình", BAT_TU, async (p) => { await cho(".bt-luan .tabs")(p); await p.locator('[data-chuong="van"]').click(); }],
  ["Bát tự · đang luận", BAT_TU_GIA("dang"), cho(".bt-dang")],
  ["Bát tự · Hỏi AI", BAT_TU, async (p) => { await cho(".bt-luan .tabs")(p); await p.locator("#hoiAiB").click(); }],
];
async function quet(p) {
  return p.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && !e.closest(".xuat,#in,[aria-hidden='true']"); };
    const ten = (e) => (e.getAttribute("aria-label") || e.textContent || e.getAttribute("title") || "").trim();
    const nho = [], khongTen = [], khongNhan = [], anh = [];
    for (const e of document.querySelectorAll("a[href],button,input,select,[role=button],[tabindex='0']")) {
      if (!vis(e) || e.disabled) continue;
      if (e.tagName === "A" && e.closest("p")) continue; // liên kết trong câu văn: miễn theo 2.5.5
      const r = e.getBoundingClientRect();
      const ngoaiLe = e.classList.contains("bt-nhan") && r.height >= 20 && r.width >= 44; // xem đầu tệp
      // R12: nút kim khí 28px có ::after mở vùng chạm thực lên 44px.
      const moRong = ["::before", "::after"].map((pseudo) => {
        const s = getComputedStyle(e, pseudo);
        if (s.content === "none" || s.content === "normal" || s.pointerEvents === "none" || s.position !== "absolute") return [0, 0];
        return [Math.max(0, -parseFloat(s.left)) + Math.max(0, -parseFloat(s.right)), Math.max(0, -parseFloat(s.top)) + Math.max(0, -parseFloat(s.bottom))];
      });
      const hitW = r.width + Math.max(0, ...moRong.map((a) => a[0]).filter(Number.isFinite));
      const hitH = r.height + Math.max(0, ...moRong.map((a) => a[1]).filter(Number.isFinite));
      if ((hitW < 44 || hitH < 44) && e.type !== "checkbox" && !ngoaiLe) nho.push(`${e.tagName.toLowerCase()} "${ten(e).slice(0, 26)}" ${Math.round(hitW)}×${Math.round(hitH)}`);
      if ((e.tagName === "BUTTON" || e.tagName === "A" || e.getAttribute("role") === "button") && !ten(e)) khongTen.push(e.outerHTML.slice(0, 60));
      if ((e.tagName === "INPUT" || e.tagName === "SELECT") && e.type !== "hidden") {
        const id = e.id, lab = (id && document.querySelector(`label[for="${id}"]`)) || e.closest("label") || e.getAttribute("aria-label") || e.getAttribute("aria-labelledby");
        if (!lab) khongNhan.push(e.outerHTML.slice(0, 60));
      }
    }
    for (const i of document.querySelectorAll("img")) if (!i.hasAttribute("alt")) anh.push(i.src.slice(0, 40));
    return { nho, khongTen, khongNhan, anh };
  });
}
for (const [ten, url, act] of TRANG) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); await den(p, url);
  if (act) { await act(p); await p.waitForTimeout(400); }
  const r = await quet(p);
  const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const n = r.nho.length + r.khongTen.length + r.khongNhan.length + r.anh.length + (tran > 0 ? 1 : 0); loi += n;
  console.log(`${n ? "✗" : " "} 390 · ${ten}: vùng chạm nhỏ ${r.nho.length}, thiếu tên ${r.khongTen.length}, ô nhập thiếu nhãn ${r.khongNhan.length}, ảnh thiếu alt ${r.anh.length}, tràn ngang ${tran > 0 ? tran + "px" : 0}`);
  if (n) console.log("    " + [...r.nho, ...r.khongTen, ...r.khongNhan, ...r.anh].slice(0, 30).join("\n    "));
  await ctx.close();
}
for (const [ten, url, act] of TRANG.filter((x) => !x[2] || x[0].startsWith("Bát tự · Luận"))) {
  const ctx = await b.newContext({ viewport: { width: 720, height: 450 } });
  const p = await ctx.newPage(); await den(p, url); if (act) await act(p); await p.waitForTimeout(300);
  const t = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (t > 0) loi++;
  console.log(`${t > 0 ? "✗" : " "} phóng 200% (720px) · ${ten}: ${t > 0 ? `tràn ngang ${t}px` : "không tràn"}`);
  await ctx.close();
}
await b.close();
console.log(loi ? `\nCÒN ${loi} chỗ` : "\nTất cả đạt");
process.exit(loi ? 1 : 0);
