import type { Phieu, PhieuMay } from "../../bat-tu/phieu.ts";
import { chonTheoChuong } from "./chon.ts";
import { trichDacTrung } from "./dac-trung.ts";
import { khopLaSo } from "./khop.ts";
import { taiGoiBatTu } from "./tai-goi.ts";
import type { GoiBatTu, KetQuaBatTuNen } from "./types.ts";
import { vietBaiVaPhieu } from "./viet.ts";

export { taiGoiBatTu } from "./tai-goi.ts";
export { trichDacTrung } from "./dac-trung.ts";
export type { DacTrungBatTu, GoiBatTu, HangSoBatTu, KetQuaBatTuNen, MucYBatTu } from "./types.ts";

export function luanBatTuNen(
  p: Phieu,
  may: PhieuMay,
  goi: GoiBatTu,
  opts?: { ma?: string; namXem?: number },
): KetQuaBatTuNen {
  const dt = trichDacTrung(p, may, opts);
  const kRes = khopLaSo(dt, goi);
  const daChon = chonTheoChuong(kRes.ung_vien);
  return vietBaiVaPhieu(dt, kRes, daChon, goi);
}

export async function luanBatTuNenTuDong(
  p: Phieu,
  may: PhieuMay,
  opts?: { ma?: string; namXem?: number },
): Promise<KetQuaBatTuNen> {
  const goi = await taiGoiBatTu();
  return luanBatTuNen(p, may, goi, opts);
}
