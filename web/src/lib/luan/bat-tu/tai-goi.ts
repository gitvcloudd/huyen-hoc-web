import type { GoiBatTu } from "./types.ts";

let cache: GoiBatTu | null = null;
let dangTai: Promise<GoiBatTu> | null = null;

async function taiJson<T>(duongDan: string): Promise<T> {
  const res = await fetch(duongDan, { cache: "force-cache" });
  if (!res.ok) throw new Error(`Không tải được ${duongDan} (${res.status})`);
  return (await res.json()) as T;
}

export async function taiGoiBatTu(): Promise<GoiBatTu> {
  if (cache) return cache;
  if (dangTai) return dangTai;
  dangTai = (async () => {
    const goc = "/goi-luan/bat_tu/v1";
    const [moTa, yLuanRaw, loiRaw] = await Promise.all([
      taiJson<Record<string, unknown>>(`${goc}/mo_ta.json`),
      taiJson<{ muc_y: GoiBatTu["yLuan"] }>(`${goc}/y_luan.json`),
      taiJson<{ loi: GoiBatTu["loi"]; hang_so: GoiBatTu["hangSo"] }>(`${goc}/loi.json`),
    ]);
    cache = {
      moTa,
      yLuan: yLuanRaw.muc_y,
      loi: loiRaw.loi,
      hangSo: loiRaw.hang_so,
    };
    return cache;
  })();
  try {
    return await dangTai;
  } catch (err) {
    dangTai = null;
    throw err;
  }
}
