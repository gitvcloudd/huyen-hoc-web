/* Port tầng chọn (3) từ luan/tu_vi/ghep/chon.py. */
import type { SupMatchedItem } from "./khop.ts";
import type { CauBoSungMuc, DieuKienAtom, YLuan } from "./types.ts";

const CHINH_TINH = new Set([
  "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
  "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
  "Thất Sát", "Phá Quân",
]);

const CAT_SAT_TRONG_YEU = new Set([
  "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp",
  "Văn Xương", "Văn Khúc", "Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt",
]);

const KEY_OPS = new Set(["hoa", "gap_hoa", "tuan", "triet", "tuan_hoac_triet", "nhom"]);

const HEADCOUNT_HIGH = [
  "đông con", "nhiều con", "đông anh chị em", "nhiều anh chị em", "năm anh em", "nhiều thành viên",
];
const HEADCOUNT_LOW = [
  "ít con", "hiếm muộn", "không con", "ít anh chị em", "không có anh chị em", "thưa vắng",
];
const ACCUM_HIGH = [
  "dễ tích lũy", "tích lũy tài chính", "tích lũy tài sản", "tích lũy dần", "tích lũy được",
  "khéo tích lũy", "giỏi giữ", "khéo giữ", "giữ vững tiền", "giữ gìn tiền bạc", "giữ gìn tài sản",
  "cầm giữ tiền bạc", "tài sản bền lâu", "giữ được lâu bền", "dễ trở nên giàu có", "tạo dựng sự khá giả",
  "gây dựng khối tài sản lớn", "vừa ý về chuyện tiền bạc", "hài lòng suốt quãng đời",
  "từ trung niên trở đi sẽ như ý", "ổn định và vừa lòng", "tạo dựng nhà cửa khá dễ dàng",
  "sở hữu rất nhiều đất đai", "cơ ngơi đẹp đẽ, cao rộng",
];
const ACCUM_LOW = [
  "khó tích lũy", "khó tích tụ", "khó để tích góp", "khó giữ bền", "khó giữ được lâu", "khó lòng giữ lại",
  "không giữ được lâu", "không giữ nổi", "chẳng giữ nổi", "trắng tay", "túng thiếu", "nghèo túng",
  "nghèo khó", "cảnh túng quẫn", "hao hụt liên miên", "nguồn tiền tích lũy bị suy giảm",
  "vừa đủ trang trải ăn uống qua ngày", "vừa đủ ăn qua ngày", "buổi đầu dựng nhà gặp nhiều trắc trở",
];
const INHERIT_HIGH = [
  "thừa hưởng", "hưởng phần cơ ngơi", "di sản gia đình", "cha mẹ để lại", "tổ tiên truyền lại", "tổ tiên để lại",
];
const INHERIT_LOW = [
  "không truyền lại", "không truyền sang", "không được thừa hưởng", "khó hưởng tài sản", "không được hưởng cơ ngơi",
];
const CLASH_AXES: [string[], string[]][] = [
  [HEADCOUNT_HIGH, HEADCOUNT_LOW],
  [ACCUM_HIGH, ACCUM_LOW],
  [INHERIT_HIGH, INHERIT_LOW],
];

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function tinhDiem(y: YLuan): number {
  const atoms: DieuKienAtom[] = y.dieu_kien?.all || [];
  const doCuThe = Math.max(1, atoms.length);
  const doUngHo = 1.0 + Math.log2(Math.max(1, Number(y.so_sach ?? 1)));
  const ops = new Set(atoms.map((a) => a.op));

  const hasChinh = atoms.some(
    (a) =>
      (a.op === "toa_thu" && (a.stars || []).some((s) => CHINH_TINH.has(s))) ||
      ((a.op === "trang_thai" || a.op === "don_thu") && a.star != null && CHINH_TINH.has(a.star)),
  );

  let hasKey = false;
  for (const op of ops) {
    if (KEY_OPS.has(op)) {
      hasKey = true;
      break;
    }
  }
  if (!hasKey) {
    hasKey = atoms.some((a) => {
      if (a.op !== "toa_thu" && a.op !== "chieu") return false;
      const list = a.stars || [a.star];
      return list.some((s) => s != null && CAT_SAT_TRONG_YEU.has(s));
    });
  }

  const doNoi = hasChinh ? 1.5 : hasKey ? 1.2 : 1.0;
  return round4(doCuThe * doUngHo * doNoi);
}

export function canonicalJson(val: unknown): string {
  if (val === null || typeof val !== "object") {
    return JSON.stringify(val);
  }
  if (Array.isArray(val)) {
    return `[${val.map((x) => canonicalJson(x)).join(",")}]`;
  }
  const obj = val as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => obj[k] !== undefined)
    .sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(",")}}`;
}

function atomSet(y: YLuan): Set<string> {
  const atoms = y.dieu_kien?.all || [];
  return new Set(atoms.map((a) => canonicalJson(a)));
}

function isSubset(sub: Set<string>, sup: Set<string>): boolean {
  for (const x of sub) {
    if (!sup.has(x)) return false;
  }
  return true;
}

function hasIntersection<T>(a: T[], bSet: Set<T>): boolean {
  for (const x of a) {
    if (bSet.has(x)) return true;
  }
  return false;
}

function words(s: string): Set<string> {
  const trimmed = s.trim();
  if (!trimmed) return new Set();
  const out = new Set<string>();
  for (const w of trimmed.split(/\s+/)) {
    if (w.length > 2) out.add(w.toLowerCase());
  }
  return out;
}

export type ChonItem = {
  y: YLuan;
  loi: CauBoSungMuc;
  diem: number;
  atoms: Set<string>;
  chu_de: string;
  cuc: string;
  loai: string;
  caveats: ChonItem[];
  doi_lap_kem: ChonItem | null;
  da_xu_ly_mau_thuan: boolean;
};

function itemTextBlob(it: ChonItem): string {
  const tom = String(it.y?.tom_y || "");
  const lois = (it.loi?.loi || []).map((x) => String(x)).join(" ");
  return `${tom} ${lois}`.toLowerCase();
}

function isDirectClash(a: ChonItem, b: ChonItem): boolean {
  const ta = itemTextBlob(a);
  const tb = itemTextBlob(b);
  for (const [hiKw, loKw] of CLASH_AXES) {
    const aHi = hiKw.some((k) => ta.includes(k));
    const aLo = loKw.some((k) => ta.includes(k));
    const bHi = hiKw.some((k) => tb.includes(k));
    const bLo = loKw.some((k) => tb.includes(k));
    if ((aHi && bLo) || (aLo && bHi)) return true;
  }
  return false;
}

const ORDER_CUC: Record<string, number> = {
  tot: 0,
  hai_mat: 1,
  trung: 2,
  xau: 3,
};

export function chonCung(
  supMatched: SupMatchedItem[],
  maxCau = 4,
  maxMoiChuDe = 2,
): ChonItem[] {
  let valid: ChonItem[] = [];
  for (const item of supMatched) {
    if (item.loi.soat_trung_thanh !== "dat") continue;
    const y = item.y_luan;
    valid.push({
      y,
      loi: item.loi,
      diem: tinhDiem(y),
      atoms: atomSet(y),
      chu_de: y.chu_de,
      cuc: y.cuc,
      loai: y.loai,
      caveats: [],
      doi_lap_kem: null,
      da_xu_ly_mau_thuan: false,
    });
  }

  // 0. EXCEPTION chặn BASE toàn cục (xuyên chu_de) nếu atoms(BASE) subset atoms(EXCEPTION) hoặc trùng rule_id gốc
  const excsAll = valid.filter((x) => x.loai === "EXCEPTION");
  const basesAll = valid.filter((x) => x.loai === "BASE");
  const boGlobalIds = new Set<string>();
  for (const e of excsAll) {
    const eRids = new Set(e.y.luat || []);
    for (const b of basesAll) {
      if (isSubset(b.atoms, e.atoms) || hasIntersection(b.y.luat || [], eRids)) {
        boGlobalIds.add(b.y.id);
      }
    }
  }
  valid = valid.filter((x) => !boGlobalIds.has(x.y.id));

  // Nhóm theo chu_de
  const theoCd = new Map<string, ChonItem[]>();
  for (const x of valid) {
    let arr = theoCd.get(x.chu_de);
    if (!arr) {
      arr = [];
      theoCd.set(x.chu_de, arr);
    }
    arr.push(x);
  }

  const ungVien: ChonItem[] = [];
  for (const ds of theoCd.values()) {
    const excs = ds.filter((x) => x.loai === "EXCEPTION");
    const bases = ds.filter((x) => x.loai === "BASE");
    const cavs = ds.filter((x) => x.loai === "CAVEAT");

    // 1. EXCEPTION thắng BASE trong cùng chu_de
    const boBaseIds = new Set<string>();
    for (const e of excs) {
      for (const b of bases) {
        if (isSubset(b.atoms, e.atoms)) {
          boBaseIds.add(b.y.id);
        }
      }
    }
    const giu = [...bases, ...excs].filter((x) => !boBaseIds.has(x.y.id));

    // 2. Khử trùng cùng nghĩa (tom_y gần giống nhau): giữ điểm cao hơn, gộp rule_ids
    giu.sort((a, b) => b.diem - a.diem);
    let dedup: ChonItem[] = [];
    for (const x of giu) {
      const wX = words(x.y.tom_y);
      let dupTarget: ChonItem | null = null;
      for (const d of dedup) {
        if (d.cuc === x.cuc) {
          const wD = words(d.y.tom_y);
          let inter = 0;
          for (const w of wX) {
            if (wD.has(w)) inter += 1;
          }
          if (inter / Math.max(1, Math.min(wX.size, wD.size)) >= 0.72) {
            dupTarget = d;
            break;
          }
        }
      }
      if (dupTarget !== null) {
        const mergedSeen = new Set<number>();
        const mergedRids: number[] = [];
        for (const r of [...(dupTarget.y.luat || []), ...(x.y.luat || [])]) {
          if (!mergedSeen.has(r)) {
            mergedSeen.add(r);
            mergedRids.push(r);
          }
        }
        dupTarget.y = {
          ...dupTarget.y,
          luat: mergedRids,
          so_sach: Math.max(dupTarget.y.so_sach, x.y.so_sach),
        };
      } else {
        dedup.push(x);
      }
    }

    // 3. Gắn CAVEAT sau ý điểm cao nhất trong cùng chủ đề
    if (cavs.length > 0 && dedup.length > 0) {
      dedup[0].caveats.push(cavs[0]);
      dedup[0].da_xu_ly_mau_thuan = true;
    } else if (cavs.length > 0 && dedup.length === 0) {
      dedup.push(cavs[0]);
    }

    // 4. Hai ý trái cực (tot vs xau) cùng chủ đề
    const tots = dedup.filter((x) => x.cuc === "tot");
    const xaus = dedup.filter((x) => x.cuc === "xau");
    if (tots.length > 0 && xaus.length > 0) {
      const dropIds = new Set<string>();
      for (const tItem of tots) {
        if (dropIds.has(tItem.y.id)) continue;
        for (const xItem of xaus) {
          if (dropIds.has(xItem.y.id)) continue;
          if (isDirectClash(tItem, xItem)) {
            if (xItem.diem >= tItem.diem) {
              dropIds.add(tItem.y.id);
              break;
            }
            dropIds.add(xItem.y.id);
          }
        }
      }

      const remTots = tots.filter((x) => !dropIds.has(x.y.id) && !x.da_xu_ly_mau_thuan);
      const remXaus = xaus.filter((x) => !dropIds.has(x.y.id) && !x.da_xu_ly_mau_thuan);
      if (remTots.length > 0 && remXaus.length > 0) {
        const pairs = Math.min(remTots.length, remXaus.length);
        for (let k = 0; k < pairs; k++) {
          remTots[k].doi_lap_kem = remXaus[k];
          remTots[k].da_xu_ly_mau_thuan = true;
          dropIds.add(remXaus[k].y.id);
        }
        if (remTots.some((t) => !dropIds.has(t.y.id) && !t.da_xu_ly_mau_thuan)) {
          for (const xItem of remXaus) dropIds.add(xItem.y.id);
        } else if (
          remXaus.length > remTots.length &&
          tots.some((t) => !dropIds.has(t.y.id) && t.cuc === "tot" && !t.da_xu_ly_mau_thuan)
        ) {
          for (const xItem of remXaus.slice(remTots.length)) dropIds.add(xItem.y.id);
        }
      }
      dedup = dedup.filter((x) => !dropIds.has(x.y.id));
    }

    ungVien.push(...dedup);
  }

  // Sắp xếp toàn cục giảm dần theo diem
  ungVien.sort((a, b) => b.diem - a.diem);
  const daChon: ChonItem[] = [];
  const demCd = new Map<string, number>();
  for (const x of ungVien) {
    if (daChon.length >= maxCau) break;
    const cnt = demCd.get(x.chu_de) || 0;
    if (cnt >= maxMoiChuDe) continue;
    daChon.push(x);
    demCd.set(x.chu_de, cnt + 1);
  }

  // Dàn thứ tự: tot -> hai_mat -> trung -> xau
  daChon.sort((a, b) => {
    const oa = ORDER_CUC[a.cuc] ?? 2;
    const ob = ORDER_CUC[b.cuc] ?? 2;
    if (oa !== ob) return oa - ob;
    return b.diem - a.diem;
  });

  return daChon;
}
