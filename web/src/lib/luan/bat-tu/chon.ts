import { cmpLex } from "./dac-trung.ts";
import type { UngVienBatTu } from "./types.ts";

const GIOI_HAN_CHUONG: Record<number, number> = {
  1: 6, 2: 4, 3: 4, 4: 4, 5: 4, 6: 3, 7: 3, 8: 4, 9: 4,
};

const ORDER_CUC: Record<string, number> = { tot: 0, hai_mat: 1, trung: 2, xau: 3 };

export function chonTheoChuong(ungVien: UngVienBatTu[]): Record<number, UngVienBatTu[]> {
  const valid: UngVienBatTu[] = [];
  const seenIds = new Set<string>();
  for (const uv of ungVien) {
    if (seenIds.has(uv.id)) continue;
    if (uv.y.soat?.trung_thanh !== "dat") continue;
    seenIds.add(uv.id);
    valid.push({ ...uv, doi_lap_kem: null, da_xu_ly_mau_thuan: false });
  }

  const theoChuong: Record<number, UngVienBatTu[]> = {};
  for (let c = 1; c <= 9; c++) theoChuong[c] = [];
  for (const x of valid) {
    if (x.chuong >= 1 && x.chuong <= 9) theoChuong[x.chuong].push(x);
  }

  const ketQua: Record<number, UngVienBatTu[]> = {};
  for (let c = 1; c <= 9; c++) {
    const ds = theoChuong[c];
    ds.sort((a, b) => {
      const ab = a.bat_buoc ? 1 : 0;
      const bb = b.bat_buoc ? 1 : 0;
      if (bb !== ab) return bb - ab;
      if (b.diem !== a.diem) return b.diem - a.diem;
      return cmpLex(b.id, a.id);
    });

    const theoCd = new Map<string, UngVienBatTu[]>();
    for (const x of ds) {
      const arr = theoCd.get(x.chu_de);
      if (arr) arr.push(x);
      else theoCd.set(x.chu_de, [x]);
    }

    const sauGhep: UngVienBatTu[] = [];
    for (const group of theoCd.values()) {
      const tots = group.filter((x) => x.cuc === "tot");
      const xaus = group.filter((x) => x.cuc === "xau");
      const others = group.filter((x) => x.cuc !== "tot" && x.cuc !== "xau");

      if (tots.length && xaus.length) {
        const dropIds = new Set<string>();
        const pairLen = Math.min(tots.length, xaus.length);
        for (let i = 0; i < pairLen; i++) {
          tots[i].doi_lap_kem = xaus[i];
          tots[i].da_xu_ly_mau_thuan = true;
          dropIds.add(xaus[i].id);
        }
        if (xaus.length > tots.length) {
          for (const xExtra of xaus.slice(tots.length)) dropIds.add(xExtra.id);
        }
        for (const x of [...tots, ...others]) {
          if (!dropIds.has(x.id)) sauGhep.push(x);
        }
      } else {
        sauGhep.push(...group);
      }
    }

    sauGhep.sort((a, b) => {
      const ra = a.id.startsWith("BT.LOI.") ? 0 : a.id.startsWith("BT.TH.") ? 1 : a.bat_buoc ? 2 : 3;
      const rb = b.id.startsWith("BT.LOI.") ? 0 : b.id.startsWith("BT.TH.") ? 1 : b.bat_buoc ? 2 : 3;
      if (ra !== rb) return ra - rb;
      if (a.diem !== b.diem) return b.diem - a.diem;
      const ca = ORDER_CUC[a.cuc] ?? 2;
      const cb = ORDER_CUC[b.cuc] ?? 2;
      if (ca !== cb) return ca - cb;
      return cmpLex(a.id, b.id);
    });

    const gioiHan = GIOI_HAN_CHUONG[c] ?? 5;
    const daChon: UngVienBatTu[] = [];
    const demCd = new Map<string, number>();
    for (const x of sauGhep) {
      const isCore = x.id.startsWith("BT.LOI.") || x.id.startsWith("BT.TH.DH.");
      if (daChon.length >= gioiHan && !isCore) continue;
      const curCd = demCd.get(x.chu_de) ?? 0;
      if (!isCore && curCd >= 3) continue;
      daChon.push(x);
      demCd.set(x.chu_de, curCd + 1);
    }
    ketQua[c] = daChon;
  }

  return ketQua;
}
