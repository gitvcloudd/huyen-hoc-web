/* Xếp đường nối hợp xung kiểu dây ngoặc (YEU_CAU_VIEC2.md mục 7). Thuần tính toán, không đụng DOM.
   - Mỗi quan hệ một đường ngang riêng; thiên can ở trên các thẻ, địa chi ở dưới; đường ngắn gần thẻ, dài ở xa.
   - Mỗi chữ tham gia có một chân thẳng đứng từ mép thẻ tới đường ngang, góc bo r.
   - Một cột có nhiều chân thì chia khe cách nhau `khe`. Thứ tự khe chọn để chân ít cắt đường khác nhất:
     chân của đường đi sang trái đứng trước, chân giữa, rồi chân của đường đi sang phải;
     trong nhóm đi sang trái, đường xa hơn đứng bên phải; trong nhóm đi sang phải, đường xa hơn đứng bên trái.
   - Nhãn đặt giữa hai chân đầu tiên, trên đường ngang. */
import { TRU, type QuanHe } from "./phieu.ts";

export type DauVao = {
  /** tâm ngang của bốn thẻ trụ (Năm, Tháng, Ngày, Giờ) */
  cot: number[];
  /** mép trên và mép dưới của hàng thẻ */
  tren: number; duoi: number;
  /** bề ngang bàn, để giữ nhãn trong khung */
  rong: number;
  /** khoảng cách giữa hai làn, khoảng cách từ mép thẻ tới làn đầu, khe giữa hai chân, bán kính góc */
  lan: number; lan0: number; khe: number; r: number;
};
export type Chan = { x: number; y1: number; y2: number; tru: number };
export type DuongVe = { id: string; tang: "can" | "chi"; lan: number; y: number; chan: Chan[]; d: string; nhan: { x: number; y: number } };

const cotCua = (q: QuanHe) => q.chan.map((c) => TRU.indexOf(c.tru));
const tamDuong = (q: QuanHe) => { const c = cotCua(q); return Math.max(...c) - Math.min(...c); };

/** Thứ tự làn trong một tầng: đường ngắn trước (gần thẻ), cùng độ dài thì đường nằm bên trái trước. */
export function thuTuLan(ds: QuanHe[]): QuanHe[] {
  return [...ds].sort((a, b) => tamDuong(a) - tamDuong(b) || Math.min(...cotCua(a)) - Math.min(...cotCua(b)) || a.id.localeCompare(b.id));
}

/** Số làn mỗi tầng, để chừa chỗ trên và dưới hàng thẻ trước khi đo. */
export const soLan = (qh: QuanHe[]) => ({ can: qh.filter((q) => q.tang === "can").length, chi: qh.filter((q) => q.tang === "chi").length });

export function xepDuong(qh: QuanHe[], v: DauVao): DuongVe[] {
  const out: DuongVe[] = [];
  for (const tang of ["can", "chi"] as const) {
    const ds = thuTuLan(qh.filter((q) => q.tang === tang));
    const s = tang === "chi" ? 1 : -1, e = tang === "chi" ? v.duoi : v.tren;
    // chân theo cột: vai "trai" (đường đi sang trái từ chân này), "giua", "phai"
    type CC = { q: number; lan: number; vai: 0 | 1 | 2 };
    const theoCot: CC[][] = [[], [], [], []];
    ds.forEach((q, lan) => {
      const c = [...new Set(cotCua(q))].sort((a, b) => a - b);
      c.forEach((k, j) => theoCot[k].push({ q: lan, lan, vai: j === 0 ? 2 : j === c.length - 1 ? 0 : 1 }));
    });
    const xChan = new Map<string, number>();
    theoCot.forEach((ds2, k) => {
      const xep = [...ds2].sort((a, b) => a.vai - b.vai || (a.vai === 0 ? a.lan - b.lan : a.vai === 2 ? b.lan - a.lan : a.lan - b.lan));
      xep.forEach((c, i) => xChan.set(`${c.q}:${k}`, v.cot[k] + (i - (xep.length - 1) / 2) * v.khe));
    });
    ds.forEach((q, lan) => {
      const y = e + s * (v.lan0 + lan * v.lan);
      const cot = [...new Set(cotCua(q))].sort((a, b) => a - b);
      const chan: Chan[] = cot.map((k) => ({ x: xChan.get(`${lan}:${k}`)!, y1: e, y2: y, tru: k })).sort((a, b) => a.x - b.x);
      const x1 = chan[0].x, xn = chan[chan.length - 1].x;
      const r = Math.max(0, Math.min(v.r, (xn - x1) / 2, Math.abs(y - e)));
      let d = `M${f(x1)} ${f(e)}V${f(y - s * r)}Q${f(x1)} ${f(y)} ${f(x1 + r)} ${f(y)}H${f(xn - r)}Q${f(xn)} ${f(y)} ${f(xn)} ${f(y - s * r)}V${f(e)}`;
      for (const c of chan.slice(1, -1)) d += `M${f(c.x)} ${f(e)}V${f(y)}`;
      const nx = chan.length > 1 ? (chan[0].x + chan[1].x) / 2 : x1;
      out.push({ id: q.id, tang, lan, y, chan, d, nhan: { x: nx, y } });
    });
  }
  return out;
}
const f = (n: number) => Math.round(n * 10) / 10;

/** Giữ nhãn rộng w trong khung [bien, rong - bien]. */
export const giuTrongKhung = (x: number, w: number, rong: number, bien = 2) => Math.max(bien + w / 2, Math.min(rong - bien - w / 2, x));
