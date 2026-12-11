/* Trang in và ẩn tên khi in, tải (YEU_CAU_VIEC2B.md Giai đoạn 8).
   - Ẩn tên: mặc định theo cài đặt chia sẻ (B2): chưa chọn "Kèm tên" khi chia sẻ thì ẩn tên khi in và tải.
   - Trang in: luôn dùng màu theme Sáng (nền trắng, chữ đậm, đọc được khi in đen trắng vì tương phản tính theo độ sáng),
     đầu và chân mỗi trang bằng @page margin boxes (Chrome, Edge; trình duyệt không hỗ trợ thì chỉ có đầu trang đầu và dòng phiên bản cuối bài). */
import { IN } from "@/chu/vi";
import type { HoSo } from "@/lib/ho-so";

const K_KEM = "hh-kem-ten", K_AN = "hh-an-ten";

/** Cài đặt "Kèm tên" của ô Chia sẻ (mặc định tắt). */
export function docKemTen() { try { return localStorage.getItem(K_KEM) === "1"; } catch { return false; } }
export function ghiKemTen(v: boolean) { try { localStorage.setItem(K_KEM, v ? "1" : "0"); } catch { /* bị chặn: chỉ giữ trong phiên trang */ } }

/** "Ẩn tên khi in và tải": người dùng chưa chọn lần nào thì theo cài đặt chia sẻ. */
export function docAnTen() {
  try { const v = localStorage.getItem(K_AN); return v == null ? !docKemTen() : v === "1"; } catch { return true; }
}
export function ghiAnTen(v: boolean) { try { localStorage.setItem(K_AN, v ? "1" : "0"); } catch { /* bị chặn */ } }

/** Tên để in hoặc ghi vào ảnh: rỗng khi ẩn tên, khi không có tên, hay khi là lá số mẫu. */
export function tenIn(hs: HoSo, anTen: boolean) { return !anTen && hs.ten && hs.ten !== "Lá số mẫu" && hs.ten !== "Lá số giả" ? hs.ten : ""; }

/** Ngày sinh ghi ở đầu trang in, ví dụ "12/8/1994, 07:20, nữ". */
export function sinhIn(hs: HoSo, gio?: string) {
  const [y, m, d] = hs.d.split("-");
  return `${+d}/${+m}/${y}${hs.lich === "am" ? " âm lịch" : ""}${gio ? `, ${gio}` : ""}, ${hs.gt === "nu" ? "nữ" : "nam"}`;
}

const chuoiCss = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ")}"`;

/** Chuẩn bị trang in: đổi sang màu theme Sáng, ghi đầu và chân mỗi trang. Trả hàm dọn (trả lại theme cũ). */
export function chuanBiIn({ mon, sinh, namXem, phienBan }: { mon: string; sinh: string; namXem: number | string; phienBan: string }) {
  const html = document.documentElement, cu = html.getAttribute("data-theme");
  html.setAttribute("data-theme", "sang");
  const st = document.createElement("style");
  st.id = "in-trang";
  st.textContent = `@media print{@page{@top-left{content:${chuoiCss(IN.dau(mon, sinh))}}@bottom-left{content:${chuoiCss(IN.chan(namXem, phienBan))}}@bottom-right{content:${chuoiCss(IN.trang + " ")} counter(page) " / " counter(pages)}}}`;
  document.head.appendChild(st);
  return () => { st.remove(); if (cu == null) html.removeAttribute("data-theme"); else html.setAttribute("data-theme", cu); };
}

/** Bộ kiểm đặt window.__hhGiuIn = true để giữ trang in lại (không mở hộp thoại in, không dọn) rồi xuất PDF. */
export const giuIn = () => typeof window !== "undefined" && !!(window as unknown as { __hhGiuIn?: boolean }).__hhGiuIn;

/** Chỉ tháo trang in khi trình duyệt đã thoát chế độ in. */
export function inAnToan(don: () => void, onXong: () => void): () => void {
  const mq = window.matchMedia("print");
  let xong = false, daIn = mq.matches;
  const batDau = performance.now();
  const donLangNghe = () => {
    window.removeEventListener("afterprint", ketThuc);
    window.removeEventListener("focus", veTrang);
    mq.removeEventListener("change", doiIn);
  };
  const ketThuc = () => { if (xong) return; xong = true; donLangNghe(); don(); onXong(); };
  const veTrang = () => { if (performance.now() - batDau >= 400 && !mq.matches) ketThuc(); };
  const doiIn = (e: MediaQueryListEvent) => { if (e.matches) daIn = true; else if (daIn) ketThuc(); };
  window.addEventListener("afterprint", ketThuc);
  window.addEventListener("focus", veTrang);
  mq.addEventListener("change", doiIn);
  try { window.print(); } catch { ketThuc(); }
  return () => { if (!xong) { xong = true; donLangNghe(); don(); } };
}
