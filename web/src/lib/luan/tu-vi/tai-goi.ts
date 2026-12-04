/* Bộ nạp gói dữ liệu luận Tử Vi (y_luan, loi và can_cu từng cung theo yêu cầu) với bộ nhớ đệm tại trình duyệt. */
import type { CanCuMap, GoiLoi, GoiYLuan } from "./types.ts";

export type GoiTuVi = {
  yLuan: GoiYLuan;
  loi: GoiLoi;
};

const BASE_GOI = "/goi-luan/tu_vi/v1";

export const TEN_CUNG_TO_SLUG: Record<string, string> = {
  "Mệnh": "menh",
  "Quan Lộc": "quan_loc",
  "Tài Bạch": "tai_bach",
  "Phu Thê": "phu_the",
  "Thiên Di": "thien_di",
  "Phúc Đức": "phuc_duc",
  "Điền Trạch": "dien_trach",
  "Tật Ách": "tat_ach",
  "Tử Tức": "tu_tuc",
  "Phụ Mẫu": "phu_mau",
  "Huynh Đệ": "huynh_de",
  "Nô Bộc": "no_boc",
};

export const TAB_TO_CUNG: Record<string, string> = {
  tong: "Tổng quan",
  tai: "Tài Bạch",
  nghiep: "Quan Lộc",
  tinh: "Phu Thê",
  tc: "Mệnh",
  sk: "Tật Ách",
  hd: "Huynh Đệ",
  tt: "Tử Tức",
  td: "Thiên Di",
  nb: "Nô Bộc",
  dt: "Điền Trạch",
  pd: "Phúc Đức",
  pm: "Phụ Mẫu",
};

let goiPromise: Promise<GoiTuVi> | null = null;
const canCuPromises = new Map<string, Promise<CanCuMap>>();
const canCuResolved = new Map<string, CanCuMap>();

async function docJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} khi tải ${url}`);
  }
  return (await res.json()) as T;
}

export function taiGoiTuVi(): Promise<GoiTuVi> {
  if (!goiPromise) {
    goiPromise = Promise.all([
      docJson<GoiYLuan>(`${BASE_GOI}/y_luan.json`),
      docJson<GoiLoi>(`${BASE_GOI}/loi.json`),
    ])
      .then(([yLuan, loi]) => ({ yLuan, loi }))
      .catch((err) => {
        goiPromise = null;
        throw err;
      });
  }
  return goiPromise;
}

export function taiCanCuCung(slug: string): Promise<CanCuMap> {
  const hit = canCuResolved.get(slug);
  if (hit) return Promise.resolve(hit);
  let p = canCuPromises.get(slug);
  if (!p) {
    p = docJson<CanCuMap>(`${BASE_GOI}/can_cu/${slug}.json`)
      .then((data) => {
        canCuResolved.set(slug, data);
        return data;
      })
      .catch((err) => {
        canCuPromises.delete(slug);
        throw err;
      });
    canCuPromises.set(slug, p);
  }
  return p;
}

export function docCanCuDaCo(slug: string): CanCuMap | null {
  return canCuResolved.get(slug) || null;
}
