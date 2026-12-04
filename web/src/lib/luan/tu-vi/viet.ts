/* Port tầng viết (4) từ luan/tu_vi/ghep/viet.py. */
import type { ChonItem } from "./chon.ts";
import type { KhopCungResult } from "./khop.ts";
import { stableIndex } from "./sha256.ts";
import type { CauNoiMap, ChuongLuan, DoanLoiMuc, MucLuan, YLuan } from "./types.ts";

const CAVEAT_OPENERS = ["Tuy vậy,", "Có điều,", "Tuy nhiên,", "Lưu ý thêm là"] as const;
const SPECIAL_FIRST_WORDS = new Set(["dù", "tuy", "nếu", "vì", "nhờ"]);
const STRIP_OPENER_RX =
  /^(?:Bên cạnh đó|Ngoài ra|Thêm vào đó|Cùng với đó|Không chỉ vậy|Hơn nữa|Tuy nhiên|Có điều|Mặt khác|Dù vậy|Tuy vậy|Ngược lại|Song bên cạnh đó|Ở chiều ngược lại|Song cũng cần lưu ý|Đổi lại|Bù lại|Nhờ vậy|Vì thế|Nhờ đó|Do đó|Chính vì vậy|Thành ra),\s+/i;

const TRU_COT: Record<string, number> = {
  "Mệnh": 5,
  "Quan Lộc": 4,
  "Tài Bạch": 4,
  "Phu Thê": 3,
  "Phúc Đức": 3,
};

function dedupInts(arr: number[]): number[] {
  const seen = new Set<number>();
  const out: number[] = [];
  for (const x of arr) {
    if (!seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
  }
  return out;
}

export function doChacNhan(
  y: YLuan,
  hasCaveat = false,
): "Rõ nét" | "Tùy điều kiện" | "Xu hướng" {
  if (hasCaveat || y.loai === "CAVEAT" || y.loai === "EXCEPTION") {
    return "Tùy điều kiện";
  }
  if (Number(y.so_sach ?? 1) >= 2) {
    return "Rõ nét";
  }
  return "Xu hướng";
}

function lowercaseFirst(s: string): string {
  const t = s.trim();
  if (!t) return t;
  return t.charAt(0).toLowerCase() + t.slice(1);
}

const WORD_RX = /\p{L}+(?:'\p{L}+)?/gu;

export function wordList(s: string): string[] {
  const m = (s || "").match(WORD_RX);
  return m ? m.map((w) => w.toLowerCase()) : [];
}

function connectorsClash(cn: string, nextText: string, prevText = ""): boolean {
  if (prevText) {
    const cnClean = cn.replace(/[,.:;!?]+$/, "").trim().toLowerCase();
    if (cnClean && prevText.toLowerCase().includes(cnClean)) return true;
  }
  const cw = wordList(cn);
  const nw = wordList(nextText);
  if (cw.length === 0 || nw.length === 0) return false;

  const firstSent = (nextText || "").trim().split(/(?<=[.!?])\s+/)[0] || "";
  const firstSentWords = wordList(firstSent);
  if (
    (cw.includes("vì") && firstSentWords.includes("vì")) ||
    (cw.includes("nên") && firstSentWords.includes("nên")) ||
    (cw.includes("nhưng") && firstSentWords.includes("nhưng"))
  ) {
    return true;
  }
  if (cw[0] === nw[0]) return true;
  if (SPECIAL_FIRST_WORDS.has(cw[0]) && SPECIAL_FIRST_WORDS.has(nw[0]) && cw[0] === nw[0]) {
    return true;
  }
  if (cw[cw.length - 1] === nw[0]) return true;
  return false;
}

function chonCauNoi(
  rel: keyof CauNoiMap,
  seed: string,
  cauNoiMap: CauNoiMap,
  usedCnt: Map<string, number>,
  nextText = "",
  prevText = "",
): string {
  const pool = cauNoiMap[rel] || [];
  if (pool.length === 0) return "";
  const start = stableIndex(seed, pool.length);
  for (let off = 0; off < pool.length; off++) {
    const cand = pool[(start + off) % pool.length];
    const used = usedCnt.get(cand) || 0;
    if (used < 2 && !connectorsClash(cand, nextText, prevText)) {
      usedCnt.set(cand, used + 1);
      return cand;
    }
  }
  for (let off = 0; off < pool.length; off++) {
    const cand = pool[(start + off) % pool.length];
    if (!connectorsClash(cand, nextText, prevText)) {
      return cand;
    }
  }
  return "";
}

function tomTatMoDau(coreLoi: DoanLoiMuc): string {
  return (coreLoi.loi[0] || "").trim().split(/(?<=[.!?])\s+/)[0] || "";
}

function has4gramOverflow(existingWords: string[], addText: string): boolean {
  const comb = [...existingWords, ...wordList(addText)];
  if (comb.length < 4) return false;
  const grams = new Map<string, number>();
  for (let i = 0; i < comb.length - 3; i++) {
    const g = `${comb[i]} ${comb[i + 1]} ${comb[i + 2]} ${comb[i + 3]}`;
    const c = (grams.get(g) || 0) + 1;
    if (c > 2) return true;
    grams.set(g, c);
  }
  return false;
}

function pickOption(opts: string[], seed: string, existingWords: string[]): string {
  const start = stableIndex(seed, opts.length);
  for (let off = 0; off < opts.length; off++) {
    const cand = opts[(start + off) % opts.length].trim();
    if (!has4gramOverflow(existingWords, cand)) {
      return cand;
    }
  }
  return opts[start].trim();
}

function pickCanCuIds(
  mainRids: number[],
  oppRids: number[],
  cavRids: number[],
  limit = 6,
): number[] {
  const picked: number[] = [];
  const seen = new Set<number>();
  const hasExtra = oppRids.length > 0 || cavRids.length > 0;
  const quota: [number[], number][] = [
    [mainRids, hasExtra ? 3 : limit],
    [oppRids, 2],
    [cavRids, 1],
  ];
  for (const [rids, cap] of quota) {
    let taken = 0;
    for (const r of rids) {
      if (!seen.has(r)) {
        picked.push(r);
        seen.add(r);
        taken += 1;
        if (taken >= cap || picked.length >= limit) break;
      }
    }
  }
  for (const r of [...mainRids, ...oppRids, ...cavRids]) {
    if (picked.length >= limit) break;
    if (!seen.has(r)) {
      picked.push(r);
      seen.add(r);
    }
  }
  return picked;
}

export function vietCung(
  maLaSo: string,
  cungTen: string,
  khopRes: KhopCungResult,
  daChon: ChonItem[],
  cauNoiMap: CauNoiMap,
  maxWords = 300,
): ChuongLuan {
  const coreLoi = khopRes.core_loi;
  const usedCn = new Map<string, number>();
  const cacMuc: MucLuan[] = [];
  const minKeep = cungTen === "Mệnh" ? 3 : 2;

  const coreText = (coreLoi.loi[0] || "").trim();
  const coreYids = coreLoi.y_luan_ids && coreLoi.y_luan_ids.length > 0 ? coreLoi.y_luan_ids : [coreLoi.id];
  const coreRids = coreLoi.rule_ids || [];

  cacMuc.push({
    loai_muc: "doan_loi",
    text: coreText,
    chu_de: coreLoi.chu_de || "tinh_cach",
    cuc: coreLoi.cuc || "trung",
    loai: "BASE",
    y_luan_id: coreYids[0] || coreLoi.id,
    y_luan_ids: coreYids,
    rule_ids: coreRids,
    soat_trung_thanh: coreLoi.soat_trung_thanh || "dat",
    nhan_do_chac: coreRids.length >= 2 ? "Rõ nét" : "Xu hướng",
    da_xu_ly_mau_thuan: true,
    can_cu_ids: coreRids.slice(0, 6),
  });

  const runningWords = wordList(coreText);

  for (let idx = 0; idx < daChon.length; idx++) {
    const item = daChon[idx];
    const y = item.y;
    const opts = item.loi.loi || [];
    let baseSentence = pickOption(opts, `${maLaSo}|${y.id}`, runningWords);
    let quanHeNoi: string | null = null;

    const mainRids = (y.luat || []).map((r) => Number(r));
    let oppRids: number[] = [];
    let cavRids: number[] = [];
    const allRids: number[] = [...mainRids];
    const allYids: string[] = [y.id];

    if (item.doi_lap_kem) {
      const opItem = item.doi_lap_kem;
      const opOpts = opItem.loi.loi || [];
      const opText = pickOption(
        opOpts,
        `${maLaSo}|${opItem.y.id}`,
        [...runningWords, ...wordList(baseSentence)],
      );
      const cnDl = chonCauNoi("doi_lap", `${maLaSo}|dl|${idx}`, cauNoiMap, usedCn, opText, baseSentence) || "Mặt khác,";
      baseSentence = `${baseSentence} ${cnDl} ${lowercaseFirst(opText)}`;
      oppRids = (opItem.y.luat || []).map((r) => Number(r));
      allRids.push(...oppRids);
      allYids.push(opItem.y.id);
      quanHeNoi = quanHeNoi || "doi_lap";
    }

    const hasCav = item.caveats.length > 0;
    if (hasCav) {
      const cav = item.caveats[0];
      const cavOpts = cav.loi.loi || [];
      const cavText = pickOption(
        cavOpts,
        `${maLaSo}|${cav.y.id}`,
        [...runningWords, ...wordList(baseSentence)],
      );
      const startOp = stableIndex(`${maLaSo}|cav|${idx}`, CAVEAT_OPENERS.length);
      let cnCav = "";
      for (let off = 0; off < CAVEAT_OPENERS.length; off++) {
        const candOp = CAVEAT_OPENERS[(startOp + off) % CAVEAT_OPENERS.length];
        if (!connectorsClash(candOp, cavText, baseSentence)) {
          cnCav = candOp;
          break;
        }
      }
      if (cnCav) {
        baseSentence = `${baseSentence} ${cnCav} ${lowercaseFirst(cavText)}`;
      } else {
        baseSentence = `${baseSentence} ${cavText}`;
      }
      cavRids = (cav.y.luat || []).map((r) => Number(r));
      allRids.push(...cavRids);
      allYids.push(cav.y.id);
      quanHeNoi = quanHeNoi || "dieu_kien";
    }

    const addWords = wordList(baseSentence);
    if (has4gramOverflow(runningWords, baseSentence)) continue;
    if (idx >= minKeep && runningWords.length + addWords.length > maxWords) continue;

    cacMuc.push({
      loai_muc: "cau_bo_sung",
      text: baseSentence,
      chu_de: item.chu_de,
      cuc: item.doi_lap_kem ? "hai_mat" : item.cuc,
      loai: item.loai,
      quan_he_noi: quanHeNoi,
      da_xu_ly_mau_thuan: item.da_xu_ly_mau_thuan,
      y_luan_id: y.id,
      y_luan_ids: allYids,
      rule_ids: dedupInts(allRids),
      soat_trung_thanh: item.loi.soat_trung_thanh || "dat",
      nhan_do_chac: doChacNhan(y, hasCav),
      can_cu_ids: pickCanCuIds(mainRids, oppRids, cavRids, 6),
    });

    runningWords.push(...addWords);
  }

  return {
    cung: cungTen,
    the_sao_id: khopRes.core_id,
    vo_chinh_dieu: Boolean(coreLoi.vo_chinh_dieu),
    cau_mo: tomTatMoDau(coreLoi),
    van_ban: cacMuc.map((m) => m.text).join("\n\n"),
    cac_muc: cacMuc,
  };
}

function cleanSummarySentence(text: string): string {
  let s = ((text || "").trim().split(/(?<=[.!?])\s+/)[0] || "").trim();
  const m = STRIP_OPENER_RX.exec(s);
  if (m) {
    s = s.slice(m[0].length).trim();
    if (s) s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  return s;
}

function cmpStrDesc(a: string, b: string): number {
  if (a === b) return 0;
  return a > b ? -1 : 1;
}

export function vietTongQuan(cacChuong: ChuongLuan[], maxItems = 5): ChuongLuan {
  type Cand = {
    wPal: number;
    isRo: number;
    isSup: number;
    nRules: number;
    cungTen: string;
    m: MucLuan;
  };
  const cands: Cand[] = [];
  for (const ch of cacChuong) {
    const cungTen = ch.cung || "";
    const wPal = TRU_COT[cungTen] ?? 1;
    for (const m of ch.cac_muc || []) {
      const rids = m.rule_ids || [];
      if (rids.length === 0) continue;
      if (m.cuc === "hai_mat") continue;
      const isSup = m.loai_muc === "cau_bo_sung" ? 1 : 0;
      const isRo = m.nhan_do_chac === "Rõ nét" ? 2 : m.nhan_do_chac === "Tùy điều kiện" ? 1 : 0;
      cands.push({
        wPal,
        isRo,
        isSup,
        nRules: Math.min(rids.length, 8),
        cungTen,
        m,
      });
    }
  }

  // Sắp xếp khớp Python tuple: (w_pal, is_sup, is_ro, min(len(rids), 8), cung_ten, y_luan_id), reverse=True
  cands.sort((a, b) => {
    if (a.wPal !== b.wPal) return b.wPal - a.wPal;
    if (a.isSup !== b.isSup) return b.isSup - a.isSup;
    if (a.isRo !== b.isRo) return b.isRo - a.isRo;
    if (a.nRules !== b.nRules) return b.nRules - a.nRules;
    const c = cmpStrDesc(a.cungTen, b.cungTen);
    if (c !== 0) return c;
    return cmpStrDesc(a.m.y_luan_id || "", b.m.y_luan_id || "");
  });

  const daLayCung = new Set<string>();
  const cacMuc: MucLuan[] = [];
  const runningWords: string[] = [];

  for (const c of cands) {
    if (cacMuc.length >= maxItems) break;
    if (daLayCung.has(c.cungTen)) continue;
    const sent = cleanSummarySentence(c.m.text || "");
    if (!sent || wordList(sent).length < 6) continue;
    if (has4gramOverflow(runningWords, sent)) continue;

    daLayCung.add(c.cungTen);
    runningWords.push(...wordList(sent));
    const rids = (c.m.rule_ids || []).map((r) => Number(r));
    cacMuc.push({
      loai_muc: "tong_quan",
      cung_dich: c.cungTen,
      text: sent,
      chu_de: c.m.chu_de || "tinh_cach",
      cuc: c.m.cuc || "trung",
      loai: c.m.loai || "BASE",
      da_xu_ly_mau_thuan: true,
      y_luan_id: c.m.y_luan_id,
      y_luan_ids: c.m.y_luan_ids && c.m.y_luan_ids.length > 0 ? c.m.y_luan_ids : [String(c.m.y_luan_id || "")],
      rule_ids: rids,
      soat_trung_thanh: c.m.soat_trung_thanh || "dat",
      nhan_do_chac: c.m.nhan_do_chac || "Rõ nét",
      can_cu_ids: rids.slice(0, 6),
    });
  }

  return {
    cung: "Tổng quan",
    the_sao_id: null,
    vo_chinh_dieu: false,
    cau_mo: cacMuc[0]?.text || "",
    van_ban: cacMuc.map((x) => x.text).join("\n\n"),
    cac_muc: cacMuc,
  };
}
