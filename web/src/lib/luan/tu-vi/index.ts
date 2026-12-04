/* Điểm vào bộ luận nền Tử Vi (phiên bản TypeScript chạy tại chỗ, không gọi AI lúc chạy). */
import { chonCung } from "./chon.ts";
import { khopCung } from "./khop.ts";
import { TvChart } from "./tvdsl.ts";
import type { BaiLuanNen, ChuongLuan, DacTrungTuVi, GoiLoi, GoiYLuan } from "./types.ts";
import { vietCung, vietTongQuan } from "./viet.ts";

export { canonicalJson } from "./chon.ts";
export type * from "./types.ts";

export function luanTuViNen(
  dacTrung: DacTrungTuVi,
  goiYLuan: GoiYLuan,
  goiLoi: GoiLoi,
): BaiLuanNen {
  const chart = new TvChart(dacTrung);
  let cacChuong: ChuongLuan[] = [];
  for (const meta of goiYLuan.cung_meta) {
    const khopRes = khopCung(dacTrung, meta, goiYLuan, goiLoi, chart);
    const daChon = chonCung(
      khopRes.sup_matched,
      meta.max_cau,
      meta.max_moi_chu_de ?? 2,
    );
    const chuong = vietCung(
      dacTrung.ma,
      meta.ten,
      khopRes,
      daChon,
      goiLoi.cau_noi,
      meta.max_words,
    );
    cacChuong.push(chuong);
  }
  if (cacChuong.length >= 2) {
    const tq = vietTongQuan(cacChuong, 5);
    cacChuong = [tq, ...cacChuong];
  }
  return {
    ma: dacTrung.ma,
    phai: "nam_phai",
    phien_ban: "0.2-12cung",
    chuong: cacChuong,
  };
}
