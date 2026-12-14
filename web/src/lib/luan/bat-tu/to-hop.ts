import type { ChuongBai, ChuongPL, KetLuan, MucBai, NamVan } from "../../bat-tu/doi.ts";
import { stableIndex } from "../tu-vi/sha256.ts";
import { cmpLex, pyRound } from "./dac-trung.ts";
import type { DacTrungBatTu, DieuHau120Entry, GoiBatTu, KetQuaKhopBatTu, UngVienBatTu } from "./types.ts";

const TRU_IDX_MAP: Record<string, [number, string]> = {
  Năm: [0, "năm"],
  Tháng: [1, "tháng"],
  Ngày: [2, "ngày"],
  Giờ: [3, "giờ"],
};

const NHOM_TT: Record<string, "ty_kiep" | "thuc_thuong" | "tai" | "quan_sat" | "an"> = {
  "Tỷ Kiên": "ty_kiep", "Kiếp Tài": "ty_kiep",
  "Thực Thần": "thuc_thuong", "Thương Quan": "thuc_thuong",
  "Thiên Tài": "tai", "Chính Tài": "tai",
  "Thất Sát": "quan_sat", "Chính Quan": "quan_sat",
  "Thiên Ấn": "an", "Chính Ấn": "an",
};

const TT_SLUG: Record<string, string> = {
  "Tỷ Kiên": "TY_KIEN", "Kiếp Tài": "KIEP_TAI",
  "Thực Thần": "THUC_THAN", "Thương Quan": "THUONG_QUAN",
  "Thiên Tài": "THIEN_TAI", "Chính Tài": "CHINH_TAI",
  "Thất Sát": "THAT_SAT", "Chính Quan": "CHINH_QUAN",
  "Thiên Ấn": "THIEN_AN", "Chính Ấn": "CHINH_AN",
};

function trich4Gram(text: string): string[] {
  const words = (text || "").match(/[\p{L}\p{M}]+/gu)?.map((w) => w.toLowerCase()) || [];
  if (words.length < 4) return [];
  const out: string[] = [];
  for (let i = 0; i < words.length - 3; i++) {
    out.push(`${words[i]}\u0001${words[i + 1]}\u0001${words[i + 2]}\u0001${words[i + 3]}`);
  }
  return out;
}

function moDau2Tu(text: string): string {
  const words = (text || "").match(/[\p{L}\p{M}]+/gu)?.map((w) => w.toLowerCase()) || [];
  return words.length >= 2 ? `${words[0]} ${words[1]}` : (words[0] || "");
}

function chonKhacMoDau(
  cacPa: string[],
  seedKey: string,
  dem4Gram: Map<string, number>,
  prevOpener = "",
): string {
  if (!cacPa.length) return "";
  const loc = cacPa.map((p) => p.trim()).filter((p) => p && (!prevOpener || moDau2Tu(p) !== prevOpener));
  const pool = loc.length ? loc : cacPa.map((p) => p.trim()).filter(Boolean);
  if (pool.length === 1) return pool[0];

  const diemPa = pool.map((txt) => {
    const grams = trich4Gram(txt);
    let vuot = 0;
    let tongTrung = 0;
    for (const g of grams) {
      const c = dem4Gram.get(g) ?? 0;
      if (c >= 2) vuot += 1;
      tongTrung += c;
    }
    return { vuot, tongTrung, txt };
  });
  const minVuot = Math.min(...diemPa.map((d) => d.vuot));
  const totNhat = diemPa.filter((d) => d.vuot === minVuot);
  const minTrung = Math.min(...totNhat.map((d) => d.tongTrung));
  const ungVien = totNhat.filter((d) => d.tongTrung === minTrung).map((d) => d.txt);
  return ungVien[stableIndex(seedKey, ungVien.length)];
}

function gan4Gram(dem4Gram: Map<string, number>, text: string): void {
  for (const g of trich4Gram(text)) {
    dem4Gram.set(g, (dem4Gram.get(g) ?? 0) + 1);
  }
}

function canCuNhom(dt: DacTrungBatTu, nhomMucTieu: Set<string>): string {
  const chips: string[] = [];
  for (const tru of dt.tu_tru) {
    const vi = tru.ten.toLowerCase();
    const ttCan = tru.thap_than_can || "";
    if (NHOM_TT[ttCan] && nhomMucTieu.has(NHOM_TT[ttCan])) chips.push(`${tru.can} ${vi}`);
    for (const tc of tru.tang_can || []) {
      const ttTc = tc.thap_than || "";
      if (NHOM_TT[ttTc] && nhomMucTieu.has(NHOM_TT[ttTc])) {
        chips.push(`${tc.can} trong ${tru.chi} ${vi}`);
        break;
      }
    }
  }
  const dedup = [...new Set(chips)];
  if (!dedup.length) return `${dt.nhat_chu.can} ngày; ${dt.nguyet_lenh.chi} tháng`;
  return dedup.slice(0, 4).join("; ");
}

function canCuThapThanCuThe(dt: DacTrungBatTu, tenDs: Set<string>): string {
  const chips: string[] = [];
  for (const tru of dt.tu_tru) {
    const vi = tru.ten.toLowerCase();
    if (tenDs.has(tru.thap_than_can || "")) chips.push(`${tru.can} ${vi}`);
    for (const tc of tru.tang_can || []) {
      if (tenDs.has(tc.thap_than || "")) {
        chips.push(`${tc.can} trong ${tru.chi} ${vi}`);
        break;
      }
    }
  }
  const dedup = [...new Set(chips)];
  if (!dedup.length) return `${dt.nhat_chu.can} ngày; ${dt.nguyet_lenh.chi} tháng`;
  return dedup.slice(0, 4).join("; ");
}

export type DieuHauInfo = {
  id: string;
  can_chinh: string;
  can_dong_hang: string[];
  can_ky: string[];
  khi_hau: string;
  trang_thai: string;
  co_xung_dot: boolean;
  ky_lo_chips: string[];
  ma_van: string[];
  can_cu: string;
  nhan_ngan: string;
  tom_tat: string;
};

export type ToHopSpec = {
  id: string;
  can_cu: string;
  dieu_kien: string;
  diem: number;
  bat_buoc: boolean;
};

export function phanTichDieuHau(dt: DacTrungBatTu, goi: GoiBatTu): DieuHauInfo {
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const tuTru = dt.tu_tru;
  const maVan = [...(dt.cach_may_ung_vien.ma_van || [])];
  const dhMap: Record<string, DieuHau120Entry> = goi.hangSo.DIEU_HAU_120 || {};

  const entry: DieuHau120Entry = dhMap[`${nc.can}|${nl.chi}`] || {
    id: String(dt.o_dieu_hau || "DH-000"),
    can_chinh: "",
    can_phu: [],
    can_dong_hang: [],
    can_ky: [],
    khi_hau: "xuan_on_hoa",
    co_nhanh_dieu_kien: false,
  };
  const dhId = String(entry.id || dt.o_dieu_hau || "DH-000");
  const canChinh = String(entry.can_chinh || "");
  const rawDongHang = entry.can_dong_hang?.length ? [...entry.can_dong_hang] : (canChinh ? [canChinh] : []);
  const canKy = [...(entry.can_ky || [])];
  const khiHau = String(entry.khi_hau || "xuan_on_hoa");

  // Lọc nhánh Điều Hậu đối nghịch nhiệt/hàn theo khí hậu thực tế của lá số
  const lucNh = dt.ngu_hanh?.luc || {};
  const hoaNh = Number(lucNh["Hỏa"] || 0);
  const thoNh = Number(lucNh["Thổ"] || 0);
  const thuyNh = Number(lucNh["Thủy"] || 0);
  const kimNh = Number(lucNh["Kim"] || 0);
  const canHoa = new Set(["Bính", "Đinh"]);
  const canThuy = new Set(["Nhâm", "Quý"]);
  const hasHoaDh = rawDongHang.some((c) => canHoa.has(c));
  const hasThuyDh = rawDongHang.some((c) => canThuy.has(c));
  let canDongHang: string[];
  if (hasHoaDh && hasThuyDh) {
    if ((["ha_tao_nhiet", "ha_cuoi_tao", "thu_dau_tao"].includes(khiHau) && kimNh + thuyNh < 0.45) || (hoaNh >= 0.28 && thuyNh < 0.16)) {
      const loc = rawDongHang.filter((c) => !canHoa.has(c));
      canDongHang = loc.length ? loc : rawDongHang;
    } else if ((["dong_han_lanh", "dong_cuoi_han", "xuan_am_dan", "thu_cuoi_lanh"].includes(khiHau) && hoaNh + thoNh < 0.45) || (thuyNh >= 0.28 && hoaNh < 0.16)) {
      const loc = rawDongHang.filter((c) => !canThuy.has(c));
      canDongHang = loc.length ? loc : rawDongHang;
    } else {
      canDongHang = rawDongHang;
    }
  } else {
    canDongHang = rawDongHang;
  }

  const loChips: string[] = [];
  const tangChips: string[] = [];
  const loStems: string[] = [];
  const tangStems: string[] = [];
  const kyLoChips: string[] = [];

  for (const idx of [0, 1, 3]) {
    const t = tuTru[idx];
    const vi = t.ten.toLowerCase();
    const c = t.can;
    if (canDongHang.includes(c)) {
      loStems.push(c);
      loChips.push(`${c} ${vi}`);
    }
    if (canKy.includes(c)) kyLoChips.push(`${c} ${vi}`);
  }
  for (const t of tuTru) {
    const vi = t.ten.toLowerCase();
    for (const tc of t.tang_can || []) {
      const c = tc.can;
      if (canDongHang.includes(c)) {
        tangStems.push(c);
        tangChips.push(`${c} trong ${t.chi} ${vi}`);
      }
    }
  }

  let trangThai: string;
  if (loStems.length) trangThai = "THAU_DU";
  else if (tangStems.length) trangThai = "TANG_CHI";
  else if (["dong_han_lanh", "dong_cuoi_han", "xuan_am_dan", "thu_cuoi_lanh"].includes(khiHau)) trangThai = "THIEU_LANH";
  else if (["ha_tao_nhiet", "ha_cuoi_tao", "thu_dau_tao"].includes(khiHau)) trangThai = "THIEU_NONG";
  else trangThai = "THIEU_CAN_BANG";

  const coXungDot = kyLoChips.length > 0;
  const chips = [`${nc.can} ngày`, `${nl.chi} tháng (${dhId})`];
  for (const ch of (loChips.length ? loChips : tangChips).slice(0, 2)) {
    if (!chips.includes(ch)) chips.push(ch);
  }

  return {
    id: dhId,
    can_chinh: canChinh,
    can_dong_hang: canDongHang,
    can_ky: canKy,
    khi_hau: khiHau,
    trang_thai: trangThai,
    co_xung_dot: coXungDot,
    ky_lo_chips: kyLoChips,
    ma_van: maVan,
    can_cu: chips.join("; "),
    nhan_ngan: goi.hangSo.DIEU_HAU_NHAN_NGAN[trangThai] || "khí mùa cần theo dõi cân bằng",
    tom_tat: goi.hangSo.DIEU_HAU_TOM_TAT[trangThai] || "",
  };
}

export function demThucLucTt(dt: DacTrungBatTu) {
  const manhCt: Record<string, number> = Object.fromEntries(Object.values(TT_SLUG).map((k) => [k, 0]));
  const manhNhom: Record<string, number> = { ty_kiep: 0, thuc_thuong: 0, tai: 0, quan_sat: 0, an: 0 };
  dt.tu_tru.forEach((tru, idxT) => {
    if (idxT !== 2) {
      const ttC = tru.thap_than_can || "";
      if (TT_SLUG[ttC]) manhCt[TT_SLUG[ttC]] += 1;
      const nhC = NHOM_TT[ttC];
      if (nhC) manhNhom[nhC] += 1;
    }
    const tcs = tru.tang_can || [];
    if (tcs.length) {
      const ttBk = tcs[0].thap_than || "";
      if (TT_SLUG[ttBk]) manhCt[TT_SLUG[ttBk]] += 1;
      const nhBk = NHOM_TT[ttBk];
      if (nhBk) manhNhom[nhBk] += 1;
    }
  });
  return { ct: manhCt, nhom: manhNhom };
}

function demKhongVongGiai(dt: DacTrungBatTu): [string[], string[]] {
  const kvNgay = dt.khong_vong.theo_ngay[2] || [];
  const kvNam = dt.khong_vong.theo_nam[2] || [];
  const kvTru = [...new Set([...kvNgay, ...kvNam])];
  if (!kvTru.length) return [[], []];

  const daGiai: string[] = [];
  const chuaGiai: string[] = [];
  const tuTru = dt.tu_tru;
  const qhs = dt.quan_he_nguyen_cuc || [];
  const baChu = (dt.to_hop_ba_chu || []).map((x) => x.toLowerCase()).join(" ");

  for (const tenTru of kvTru) {
    if (!TRU_IDX_MAP[tenTru]) continue;
    const [pIdx] = TRU_IDX_MAP[tenTru];
    const chiTru = tuTru[pIdx].chi;
    let giai = false;
    for (const nhom of qhs) {
      if (!(nhom.giua || "").includes(tenTru)) continue;
      for (const ct of nhom.chi_tiet || []) {
        const cl = ct.toLowerCase();
        if (!cl.includes("thiên can") && (cl.includes("xung") || cl.includes("lục hợp") || cl.includes("bán tam hợp"))) {
          giai = true;
          break;
        }
      }
      if (giai) break;
    }
    if (!giai && baChu.includes(chiTru.toLowerCase()) && (baChu.includes("tam hợp") || baChu.includes("tam hội"))) {
      giai = true;
    }
    if (giai) daGiai.push(tenTru);
    else chuaGiai.push(tenTru);
  }
  return [daGiai, chuaGiai];
}

export function khopToHopDong(
  dt: DacTrungBatTu,
  dem: { lo: Record<string, number>; tong: Record<string, number>; ct: Record<string, number> },
  qhNoiBat: [string, string, string][],
  dhInfo: DieuHauInfo,
): ToHopSpec[] {
  const tuTru = dt.tu_tru;
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const nh = dt.ngu_hanh;
  const luc = nh.luc;
  const nacThan = nh.nac_than ?? 2;
  const { lo, tong } = dem;
  const thuc = demThucLucTt(dt);
  const ctM = thuc.ct;
  const nhM = thuc.nhom;

  const ccCoBan = `${nc.can} ngày; ${nl.chi} tháng`;
  const ccTuTru = `${tuTru[0].can} năm; ${tuTru[1].chi} tháng; ${tuTru[2].can} ngày; ${tuTru[3].can} giờ`;
  const out: ToHopSpec[] = [];
  const add = (id: string, can_cu: string, dieu_kien: string, diem: number, bat_buoc = false) => {
    out.push({ id, can_cu, dieu_kien, diem, bat_buoc });
  };

  // Nhóm A
  add(`BT.TH.DH.${dhInfo.trang_thai}`, dhInfo.can_cu, `Điều hòa khí mùa ${dhInfo.id} (${nl.mua}): ${dhInfo.nhan_ngan}`, 34.0, true);
  if (dhInfo.co_xung_dot) {
    const ccXd = [...new Set([`${nc.can} ngày`, `${nl.chi} tháng (${dhInfo.id})`, ...dhInfo.ky_lo_chips.slice(0, 2)])].join("; ");
    add("BT.TH.DH.XUNG_DOT_CACH", ccXd, `Xét song song Điều Hậu ${dhInfo.id} với yếu tố lộ trên thiên can`, 31.0, false);
  }

  const hoa = Number(luc["Hỏa"] || 0);
  const thuy = Number(luc["Thủy"] || 0);
  const hanhAnMap: Record<string, string> = { "Mộc": "Thủy", "Hỏa": "Mộc", "Thổ": "Hỏa", "Kim": "Thổ", "Thủy": "Kim" };
  const hanhAn = hanhAnMap[nc.hanh] || "";
  const lucAn = Number(luc[hanhAn] || 0);
  const nlTt = String(tuTru[1].tang_can?.[0]?.thap_than || "");
  if (["ha_tao_nhiet", "ha_cuoi_tao"].includes(dhInfo.khi_hau) || (hoa >= 0.34 && thuy < 0.14)) {
    add("BT.TH.DH.NHIET_TAO_SK", `${nl.chi} tháng (${dhInfo.id}); ${ccTuTru}`, `Khí mùa thiên nóng khô (${dhInfo.id})`, 28.0, true);
  } else if (["dong_han_lanh", "dong_cuoi_han"].includes(dhInfo.khi_hau) || (thuy >= 0.34 && hoa < 0.14)) {
    add("BT.TH.DH.HAN_THAP_SK", `${nl.chi} tháng (${dhInfo.id}); ${ccTuTru}`, `Khí mùa thiên lạnh ẩm (${dhInfo.id})`, 28.0, true);
  }

  // Nhóm B (Lộ Can / Nguyệt Lệnh vi trọng)
  let coThucTaiNhuoc = false;
  if (nhM.thuc_thuong >= 1 && nhM.tai >= 1) {
    if (nacThan >= 3 && (lo.thuc_thuong >= 1 || lo.tai >= 1 || ["Thực Thần", "Thương Quan", "Chính Tài", "Thiên Tài"].includes(nlTt))) {
      add("BT.TH.TT.THUC_SINH_TAI_VUONG", canCuNhom(dt, new Set(["thuc_thuong", "tai"])), "Thực Thương phối Tài (lộ/bản khí) trên nền thân cường", 33.0, true);
    } else if (nacThan <= 1 && (lo.thuc_thuong >= 1 || ["Thực Thần", "Thương Quan"].includes(nlTt)) && !(nhM.tai >= 2 && lo.thuc_thuong === 0)) {
      add("BT.TH.TT.THUC_SINH_TAI_NHUOC", canCuNhom(dt, new Set(["thuc_thuong", "tai"])), "Thực Thương phối Tài (lộ/Nguyệt lệnh) trên nền thân nhược", 33.0, true);
      coThucTaiNhuoc = true;
    }
  }

  if (ctM.THUONG_QUAN >= 1 && ctM.THAT_SAT >= 1 && (lo.thuc_thuong >= 1 || nlTt === "Thương Quan")) {
    add("BT.TH.TT.THUONG_QUAN_CHE_SAT", canCuThapThanCuThe(dt, new Set(["Thương Quan", "Thất Sát"])), "Thương Quan phối Thất Sát (lộ/Nguyệt lệnh) tạo thế chế hóa", 33.0, true);
  } else if (ctM.THUC_THAN >= 1 && ctM.THAT_SAT >= 1 && (lo.thuc_thuong >= 1 || nlTt === "Thực Thần")) {
    add("BT.TH.TT.THUC_THAN_CHE_SAT", canCuThapThanCuThe(dt, new Set(["Thực Thần", "Thất Sát"])), "Thực Thần phối Thất Sát (lộ/Nguyệt lệnh) điều tiết áp lực", 32.5, true);
  }

  if (ctM.THAT_SAT >= 1 && nhM.an >= 1 && (lo.quan_sat >= 1 || lo.an >= 1) && lucAn >= 0.12) {
    add("BT.TH.TT.SAT_AN_TUONG_SINH", canCuNhom(dt, new Set(["quan_sat", "an"])), "Thất Sát và Ấn cùng hiện rõ (Ấn có lực)", 32.0, true);
  } else if (ctM.CHINH_QUAN >= 1 && ctM.CHINH_AN >= 1 && (lo.quan_sat >= 1 || lo.an >= 1) && lucAn >= 0.12) {
    add("BT.TH.TT.QUAN_AN_TUONG_SINH", canCuThapThanCuThe(dt, new Set(["Chính Quan", "Chính Ấn"])), "Chính Quan phối Chính Ấn (Ấn có lực) giữ nền quy củ", 31.5, true);
  }

  if (ctM.THUONG_QUAN >= 1 && nhM.an >= 1 && (lo.thuc_thuong >= 1 || lo.an >= 1 || nlTt === "Thương Quan") && lucAn >= 0.12) {
    add("BT.TH.TT.THUONG_QUAN_PHOI_AN", canCuNhom(dt, new Set(["thuc_thuong", "an"])), "Thương Quan phối Ấn (lộ/Nguyệt lệnh, Ấn có lực) tạo chiều sâu tư duy", 30.0);
  }
  if (ctM.THUONG_QUAN >= 1 && ctM.CHINH_QUAN >= 1 && (lo.thuc_thuong >= 1 || lo.quan_sat >= 1)) {
    add("BT.TH.TT.THUONG_QUAN_KIEN_QUAN", canCuThapThanCuThe(dt, new Set(["Thương Quan", "Chính Quan"])), "Thương Quan và Chính Quan cùng lộ rõ hoặc đắc bản khí", 30.5, true);
  }
  if (nhM.tai >= 2 && nacThan <= 1 && !coThucTaiNhuoc) {
    add("BT.TH.TT.TAI_VUONG_THAN_NHUOC", canCuNhom(dt, new Set(["tai"])), "Tài vượng trên nền thân nhược cần lượng sức", 32.5, true);
  } else if (nhM.tai >= 2 && nacThan >= 3) {
    add("BT.TH.TT.TAI_VUONG_THAN_CUONG", canCuNhom(dt, new Set(["tai"])), "Tài có lực đi cùng thân cường đủ sức gánh", 32.0, true);
  }
  if ((nhM.ty_kiep >= 2 || lo.ty_kiep >= 2) && nhM.tai >= 1) {
    add("BT.TH.TT.TY_KIEP_DOAT_TAI", canCuNhom(dt, new Set(["ty_kiep", "tai"])), "Tỷ Kiếp mạnh đối diện Tài dễ chia phần", 31.0);
  }
  if (lo.tai >= 1 && lo.an >= 1) {
    add("BT.TH.TT.TAI_PHA_AN", canCuNhom(dt, new Set(["tai", "an"])), "Tài và Ấn cùng lộ trên thiên can", 29.5);
  }
  if (ctM.CHINH_QUAN >= 1 && ctM.THAT_SAT >= 1 && nhM.quan_sat >= 2) {
    add("BT.TH.TT.QUAN_SAT_HON_TAP", canCuNhom(dt, new Set(["quan_sat"])), "Cả Chính Quan và Thất Sát cùng hiện rõ trên can/bản khí", 29.5);
  }
  if (ctM.THIEN_AN >= 1 && ctM.THUC_THAN >= 1 && lo.tai === 0) {
    add("BT.TH.TT.KIEU_AN_DOAT_THUC", canCuThapThanCuThe(dt, new Set(["Thiên Ấn", "Thực Thần"])), "Thiên Ấn đi cùng Thực Thần thiếu Tài đệm", 29.5);
  }
  if (nacThan >= 3 && ctM.KIEP_TAI >= 1 && ctM.THAT_SAT >= 1) {
    add("BT.TH.TT.DUONG_NHAN_GIA_SAT", canCuThapThanCuThe(dt, new Set(["Kiếp Tài", "Thất Sát"])), "Thân cường có Kiếp Tài phối Thất Sát", 31.0);
  }
  if (nhM.thuc_thuong >= 2 && tong.tai === 0) {
    add("BT.TH.TT.THUC_THUONG_VUONG_KHONG_TAI", canCuNhom(dt, new Set(["thuc_thuong"])), "Thực Thương vượng nhưng thiếu Tài dẫn rõ", 31.0, true);
  }

  // Nhóm C
  let coPhanNgam = false;
  let coThdx = false;
  let coMoKho = false;
  let ccPhanNgam = "";
  let ccThdx = "";
  let ccMoKho = "";
  let ngayChiXung = "";
  let ngayChiHop = "";
  let namThangXung = "";
  let namThangHop = "";

  for (const [capLbl, det, ccQh] of qhNoiBat) {
    const dlLow = det.toLowerCase();
    if (dlLow.includes("phản ngâm") && !coPhanNgam) {
      coPhanNgam = true;
      ccPhanNgam = ccQh;
    }
    if (dlLow.includes("thiên hợp địa xung") && !coThdx) {
      coThdx = true;
      ccThdx = ccQh;
    }
    if (
      (dlLow.includes("mở khố") ||
        (dlLow.includes("thìn") && dlLow.includes("tuất") && dlLow.includes("xung")) ||
        (dlLow.includes("sửu") && dlLow.includes("mùi") && dlLow.includes("xung"))) &&
      !coMoKho
    ) {
      coMoKho = true;
      ccMoKho = ccQh;
    }
    if (capLbl.includes("Ngày") && !dlLow.includes("thiên can")) {
      const isKe = capLbl === "Tháng - Ngày" || capLbl === "Ngày - Giờ";
      if (
        (["lục xung", "phản ngâm", "tự hình", "tam hình", "tương hình"].some((w) => dlLow.includes(w)) ||
          (isKe && ["hại", "phá"].some((w) => dlLow.includes(w)))) &&
        !ngayChiXung
      ) {
        ngayChiXung = ccQh;
      } else if (isKe && ["lục hợp", "bán tam hợp", "tam hợp"].some((w) => dlLow.includes(w)) && !ngayChiHop) {
        ngayChiHop = ccQh;
      }
    }
    if (capLbl === "Năm - Tháng" && !dlLow.includes("thiên can")) {
      if (["lục xung", "phản ngâm", "hình", "hại"].some((w) => dlLow.includes(w)) && !namThangXung) {
        namThangXung = ccQh;
      } else if (["lục hợp", "bán tam hợp", "tam hợp"].some((w) => dlLow.includes(w)) && !namThangHop) {
        namThangHop = ccQh;
      }
    }
  }

  if (coPhanNgam) add("BT.TH.CV.PHAN_NGAM_TRU", ccPhanNgam, "Có tương tác Phản ngâm giữa hai trụ trong nguyên cục", 32.0, true);
  if (coThdx) add("BT.TH.CV.THIEN_HOP_DIA_XUNG", ccThdx, "Có tương tác Thiên hợp Địa xung trong nguyên cục", 31.0, true);
  if (coMoKho) add("BT.TH.CV.XUNG_MO_KHO", ccMoKho, "Có thế tương xung tứ khố cần xét điều kiện mở khố", 31.5, true);

  const tcList = dt.thong_can || [];
  const voCanChips: string[] = [];
  let ncSoGoc = 0;
  tcList.forEach((itemTc, idxTc) => {
    const sg = Number(itemTc.so_goc || 0);
    if (idxTc === 2) ncSoGoc = sg;
    else if (sg === 0 && idxTc < tuTru.length) voCanChips.push(`${tuTru[idxTc].can} ${tuTru[idxTc].ten.toLowerCase()}`);
  });
  if (voCanChips.length) add("BT.TH.CV.HU_THAU_VO_CAN", voCanChips.slice(0, 3).join("; "), "Có thiên can lộ nhưng không có gốc ở địa chi", 28.0);
  if (ncSoGoc >= 2 && nacThan >= 3) add("BT.TH.CV.THONG_CAN_VUNG", `${nc.can} ngày; ${tuTru[2].chi} ngày`, `Nhật chủ thông căn đắc địa trên nền thân cường (${ncSoGoc} gốc trong địa chi)`, 28.5);

  const [daGiaiKv, chuaGiaiKv] = demKhongVongGiai(dt);
  if (daGiaiKv.length) {
    const kvChips = daGiaiKv.slice(0, 2).map((t) => `${tuTru[TRU_IDX_MAP[t][0]].chi} ${TRU_IDX_MAP[t][1]}`).join("; ");
    add("BT.TH.CV.KHONG_VONG_DA_GIAI", kvChips, `Không Vong tại trụ ${daGiaiKv.join(", ")} có quan hệ xung hoặc hợp tháo gỡ`, 29.0);
  } else if (chuaGiaiKv.length) {
    const kvChips = chuaGiaiKv.slice(0, 2).map((t) => `${tuTru[TRU_IDX_MAP[t][0]].chi} ${TRU_IDX_MAP[t][1]}`).join("; ");
    add("BT.TH.CV.KHONG_VONG_CHUA_GIAI", kvChips, `Không Vong tại trụ ${chuaGiaiKv.join(", ")} chưa có xung hợp giải trong cục`, 28.5);
  }

  const hopHoi = (dt.to_hop_ba_chu || []).filter((x) => x.toLowerCase().includes("tam hợp") || x.toLowerCase().includes("tam hội"));
  if (hopHoi.length) add("BT.TH.CV.TAM_HOP_HOI_CUC", `${hopHoi[0]}; ${ccCoBan}`, hopHoi[0], 30.0);

  // Nhóm D
  const goiYMa = new Set(dt.luc_than.goi_y_ma || []);
  if (ngayChiXung) add("BT.TH.LT.PHOI_NGAU_XUNG_CUNG", ngayChiXung, "Chi Ngày chịu tương tác xung hoặc hình hại trong nguyên cục", 31.5, true);
  else if (ngayChiHop) add("BT.TH.LT.PHOI_NGAU_HOP_CUNG", ngayChiHop, "Chi Ngày có quan hệ hợp thuận trong nguyên cục", 30.5, true);

  if (goiYMa.has("HN-07")) add("BT.TH.LT.SAO_TRANH_HOP", `${tuTru[2].chi} ngày; ${ccCoBan} (HN-07)`, "Sao phối ngẫu có dấu hiệu tranh hợp (HN-07)", 31.0, true);
  if (goiYMa.has("HN-01")) add("BT.TH.LT.SAO_PHOI_NGAU_HON_TAP", `${tuTru[2].chi} ngày; ${ccCoBan} (HN-01)`, "Sao phối ngẫu xuất hiện cả hai nhóm Chính và Thiên (HN-01)", 30.0);

  if (namThangXung) add("BT.TH.LT.NAM_THANG_XUNG_KHAC", namThangXung, "Trụ Năm và Trụ Tháng có tương tác xung hoặc hình hại", 30.5, true);
  else if (namThangHop) add("BT.TH.LT.NAM_THANG_HOA_THUAN", namThangHop, "Trụ Năm và Trụ Tháng có tương tác hợp hòa thuận", 30.0, true);

  // Nhóm E
  const dmTb = dt.dich_ma.tu_binh || [];
  if (dmTb.length >= 2 || (dmTb.length === 1 && coPhanNgam)) {
    const dmChips = dmTb.slice(0, 2).filter((t) => Boolean(TRU_IDX_MAP[t])).map((t) => `${tuTru[TRU_IDX_MAP[t][0]].chi} ${TRU_IDX_MAP[t][1]}`).join("; ") || ccTuTru;
    add("BT.TH.TS.DICH_MA_KEP", dmChips, `Dịch Mã nổi bật tại trụ ${dmTb.join(", ")}`, 31.0, true);
  } else if (!dmTb.length && !coPhanNgam && !ngayChiXung) {
    add("BT.TH.TS.TRAC_DIA_ON_DINH", ccTuTru, "Bốn trụ không Dịch Mã xung động và cung Ngày yên ổn", 28.0);
  }

  return out;
}

export function xayTongQuanDong(
  dt: DacTrungBatTu,
  goi: GoiBatTu,
  dhInfo: DieuHauInfo,
  thSpecs: ToHopSpec[],
  ungVien: UngVienBatTu[],
  qhNoiBat: [string, string, string][],
) {
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const nh = dt.ngu_hanh;
  const luc = nh.luc;
  const tuTru = dt.tu_tru;
  const hs = goi.hangSo;
  const hanhTroi = nh.hanh_troi || "";
  const yeuKhuyet = nh.hanh_yeu_khuyet || [];
  const ccCoBan = `${nc.can} ngày; ${nl.chi} tháng`;
  const ccTuTru = `${tuTru[0].can} năm; ${tuTru[1].chi} tháng; ${tuTru[2].can} ngày; ${tuTru[3].can} giờ`;

  const thSorted = [...thSpecs].sort((a, b) => (b.diem !== a.diem ? b.diem - a.diem : cmpLex(a.id, b.id)));

  const coChe: KetQuaKhopBatTu["co_che"] = [];
  const seenCh = new Set<number>();
  const dhSpec = thSorted[0];
  if (dhSpec && goi.yLuan[dhSpec.id]) {
    const itDh = goi.yLuan[dhSpec.id];
    coChe.push({
      ma: "C1",
      kyThuat: `${dhSpec.can_cu} · ${dhSpec.dieu_kien}`,
      doiThuong: String(itDh.ly || dhInfo.tom_tat),
      chuongChu: Number(itDh.chuong || 1),
      bieuHien: String(itDh.viec_nen_lam || "Giữ nhịp sinh hoạt hài hòa theo mùa sinh"),
    });
    seenCh.add(Number(itDh.chuong || 1));
  }

  const nonDh = thSorted.filter((s) => !s.id.startsWith("BT.TH.DH.") && Boolean(goi.yLuan[s.id]));
  const pickedForCc: ToHopSpec[] = [];
  for (const passDistinct of [true, false]) {
    for (const s of nonDh) {
      if (pickedForCc.length >= 3) break;
      if (pickedForCc.includes(s)) continue;
      const chS = Number(goi.yLuan[s.id].chuong || 1);
      if (passDistinct && seenCh.has(chS)) continue;
      pickedForCc.push(s);
      seenCh.add(chS);
    }
  }

  for (const s of pickedForCc) {
    const it = goi.yLuan[s.id];
    coChe.push({
      ma: `C${coChe.length + 1}`,
      kyThuat: `${s.can_cu} · ${s.dieu_kien}`,
      doiThuong: String(it.ly || ""),
      chuongChu: Number(it.chuong || 1),
      bieuHien: String(it.viec_nen_lam || ""),
    });
  }

  if (coChe.length < 2) {
    coChe.push({
      ma: `C${coChe.length + 1}`,
      kyThuat:
        `${ccTuTru} · Ngũ hành trội ${hanhTroi} (${pyRound((luc[hanhTroi] || 0) * 100)}%)` +
        (yeuKhuyet.length ? `, mỏng ${yeuKhuyet.join(", ")}` : ""),
      doiThuong: `Tỷ trọng ${hanhTroi} nổi trội tạo nét khí chất riêng và nhắc lưu ý nhịp nghỉ ngơi hằng ngày.`,
      chuongChu: 7,
      bieuHien: "Điều chỉnh thói quen ăn ngủ vừa sức để giữ sức bền ổn định",
    });
  }

  const chanDung: KetQuaKhopBatTu["chan_dung"] = [];
  const seenNets = new Set<string>();
  for (const s of thSorted) {
    if (chanDung.length >= 3) break;
    const it = goi.yLuan[s.id];
    const net = String(it?.net_rieng || "").trim();
    const kp = String(it?.khong_phai || "").trim();
    if (net && kp && !seenNets.has(net)) {
      seenNets.add(net);
      chanDung.push({ ma: `CD${chanDung.length + 1}`, net, khongPhai: kp, tu: s.can_cu });
    }
  }
  for (const uv of ungVien) {
    if (chanDung.length >= 3) break;
    if (uv.id.startsWith("BT.TT.THE.")) {
      const loiList = goi.loi[uv.id] || [];
      const net = String(uv.y.net_rieng || (loiList[0] || "").split(". ")[0]).trim();
      const kp = String(uv.y.khong_phai || hs.KHONG_PHAI_DU_PHONG[nc.hanh] || "người thiếu chính kiến riêng").trim();
      if (net && !seenNets.has(net)) {
        seenNets.add(net);
        chanDung.push({ ma: `CD${chanDung.length + 1}`, net, khongPhai: kp, tu: uv.can_cu });
      }
    }
  }
  if (!chanDung.length) {
    const cauLoi = (goi.loi[dt.ma_nhom_loi]?.[0] || "").trim().split(/(?<=[.!?])\s+/);
    const netDp = cauLoi.length > 1 ? cauLoi[1] : `${cauLoi[0]} ${hs.NET_HANH_DU_PHONG[nc.hanh]}`;
    chanDung.push({
      ma: "CD1",
      net: netDp,
      khongPhai: hs.KHONG_PHAI_DU_PHONG[nc.hanh] || "người thiếu chính kiến riêng",
      tu: ccCoBan,
    });
  }

  const doManh = hs.GIONG_DO_MANH[String(nh.nac_than ?? 2)] || hs.GIONG_DO_MANH["2"];
  const phanYeu = yeuKhuyet.length
    ? `Hành ${hanhTroi} chiếm tỷ trọng cao nhất, trong khi ${yeuKhuyet.join(", ")} xuất hiện ít hơn.`
    : `Hành ${hanhTroi} nổi trội hơn đôi chút nhưng năm hành nhìn chung khá cân đối.`;
  const doan1 = `Nhật chủ ${nc.can} sinh vào mùa ${nl.mua}, tháng ${nl.chi}. ${dhInfo.tom_tat} ${doManh} ${phanYeu}`;

  const lyNoiBat: string[] = [];
  for (const s of pickedForCc.slice(0, 2)) {
    const lyS = String(goi.yLuan[s.id]?.ly || "").trim();
    if (lyS && !lyNoiBat.includes(lyS)) lyNoiBat.push(lyS.endsWith(".") ? lyS : `${lyS}.`);
  }
  if (lyNoiBat.length < 2) {
    const ttThang = dt.thap_than_lo.thang || "";
    const cachTxt = dt.cach_may_ung_vien.cach || "";
    const gViec = hs.GIONG_THAP_THAN[ttThang] || hs.GIONG_CACH[cachTxt] || "";
    if (gViec) lyNoiBat.push(gViec);
    const qhDau = qhNoiBat[0]?.[1].toLowerCase() || "";
    const nhomQh = !qhDau ? "it" : qhDau.includes("xung") ? "xung" : ["hình", "hại", "phá"].some((x) => qhDau.includes(x)) ? "khac" : "hop";
    lyNoiBat.push(hs.GIONG_QUAN_HE[nhomQh]);
  }
  const doan2 = lyNoiBat.slice(0, 2).join(" ");
  const ncDieuHau = `Tháng ${nl.chi}, mùa ${nl.mua} · ${dhInfo.id}, ${dhInfo.nhan_ngan}`;

  return { co_che: coChe, chan_dung: chanDung, so_y: [doan1, doan2], nc_dieu_hau: ncDieuHau };
}

function phanLoaiQuanHe(qhList: string[], tuTru: DacTrungBatTu["tu_tru"]) {
  const tags: string[] = [];
  const highRisk: string[] = [];
  const supportive: string[] = [];
  const a5Chips: string[] = [];

  for (const q of qhList || []) {
    const qs = String(q || "").trim();
    if (!qs) continue;
    const ql = qs.toLowerCase();
    if (qs.startsWith("Tam hợp") || qs.startsWith("Tam hội") || qs.startsWith("Đủ tam hình")) {
      let neo = `${tuTru[1].chi} tháng`;
      for (const t of tuTru) {
        if (qs.includes(t.chi)) {
          neo = `${t.chi} ${t.ten.toLowerCase()}`;
          break;
        }
      }
      a5Chips.push(`${neo} (${qs})`);
      if (ql.includes("tam hình")) {
        tags.push("du_tam_hinh");
        highRisk.push(qs);
      } else if (ql.includes("tam hội")) {
        tags.push("tam_hoi");
        highRisk.push(qs);
      } else {
        tags.push("tam_hop");
        supportive.push(qs);
      }
      continue;
    }

    const idxColon = qs.indexOf(":");
    const target = (idxColon >= 0 ? qs.slice(0, idxColon) : qs).replace("với ", "").trim();
    const detail = idxColon >= 0 ? qs.slice(idxColon + 1).trim() : qs;
    const subEdges = detail.split(";").map((s) => s.trim()).filter(Boolean);
    const kept: string[] = [];
    for (const s of subEdges) {
      const sl = s.toLowerCase();
      const sClean = s.split("(")[0].trim();
      if (sl.includes("phản ngâm")) {
        tags.push("phan_ngam"); highRisk.push(`${target}: phản ngâm`); kept.push("phản ngâm");
      } else if (sl.includes("thiên hợp địa xung")) {
        tags.push("thien_hop_dia_xung"); highRisk.push(`${target}: thiên hợp địa xung`); kept.push("thiên hợp địa xung");
      } else if (sl.includes("phục ngâm")) {
        tags.push("phuc_ngam"); highRisk.push(`${target}: phục ngâm`); kept.push("phục ngâm");
      } else if (sl.includes("lục xung")) {
        tags.push("xung"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("mở khố")) {
        tags.push("mo_kho"); kept.push("cần xét điều kiện mở khố");
      } else if (sl.includes("thiên can") && sl.includes("xung")) {
        tags.push("can_xung"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("tự hình")) {
        tags.push("tu_hinh"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("hình")) {
        tags.push("hinh"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("phá")) {
        tags.push("pha"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("hại")) {
        tags.push("hai"); highRisk.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("ngũ hợp")) {
        tags.push("can_hop"); kept.push(sClean);
      } else if (sl.includes("lục hợp")) {
        tags.push("luc_hop"); supportive.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("bán tam hợp")) {
        tags.push("ban_hop"); supportive.push(`${target}: ${sClean}`); kept.push(sClean);
      } else if (sl.includes("củng hợp")) {
        tags.push("cung_hop"); kept.push(sClean);
      }
    }

    if (kept.length) {
      const mTru = target.match(/trụ\s+(Năm|Tháng|Ngày|Giờ)/i);
      if (mTru) {
        const tenChuan = mTru[1][0].toUpperCase() + mTru[1].slice(1).toLowerCase();
        const [pI, vS] = TRU_IDX_MAP[tenChuan];
        const isOnlyCan = kept.every((k) => k.toLowerCase().includes("thiên can") || k.toLowerCase().includes("ngũ hợp"));
        const chuNeo = isOnlyCan ? tuTru[pI].can : tuTru[pI].chi;
        a5Chips.push(`${chuNeo} ${vS} (${kept.join(", ")})`);
      } else {
        a5Chips.push(`${tuTru[2].chi} ngày · ${target} (${kept.join(", ")})`);
      }
    }
  }

  return {
    tags: [...new Set(tags)].sort(cmpLex),
    high_risk: highRisk,
    supportive,
    a5_chips: [...new Set(a5Chips)],
  };
}

function tuoiGiua(tuoiStr: string): number {
  const m = String(tuoiStr || "").match(/^(\d+)(?:\D+(\d+))?/);
  if (!m) return 30.0;
  return m[2] ? (Number(m[1]) + Number(m[2])) / 2.0 : Number(m[1]);
}

export function xaySignalBagVan(dt: DacTrungBatTu) {
  const tuTru = dt.tu_tru;
  const kvNgayChis = dt.khong_vong.theo_ngay[1] || [];
  const kvNgayRoi = dt.khong_vong.theo_ngay[2] || [];
  const kvNamChis = dt.khong_vong.theo_nam[1] || [];
  const kvNamRoi = dt.khong_vong.theo_nam[2] || [];
  const dvDiemMap = dt.dai_van_diem || {};
  const lnMayMap = dt.luu_nien_may || {};

  const dvBags = (dt.ds_dai_van || []).map((d) => {
    const cc = String(d.can_chi || "");
    const parts = cc.split(/\s+/);
    const zDv = parts.length >= 2 ? parts[1] : "";
    const dm = dvDiemMap[cc];
    const pu = Number(dm?.phu_uc || 0);
    const bangScores: Record<string, number> = {};
    if (dm?.bang) {
      for (const [k, v] of Object.entries(dm.bang)) bangScores[k] = Number(v);
    }
    const rel = phanLoaiQuanHe(d.quan_he_voi_nguyen_cuc || [], tuTru);
    const kvHit: string[] = [];
    if (kvNgayChis.includes(zDv) && kvNgayRoi.length) kvHit.push("trùng Không Vong trụ ngày");
    if (kvNamChis.includes(zDv) && kvNamRoi.length) kvHit.push("trùng Không Vong trụ năm");

    const tags = rel.tags;
    const bVals = Object.values(bangScores);
    const allNeg = pu <= -1 && bVals.length > 0 && bVals.every((v) => v <= -1);
    const allNegStrong = pu <= -2 && bVals.length > 0 && bVals.some((v) => v <= -2);
    const allPos = pu >= 1 && bVals.length > 0 && bVals.every((v) => v >= 1);
    const hasSevere =
      ["phan_ngam", "thien_hop_dia_xung", "xung", "du_tam_hinh", "tam_hoi"].some((t) => tags.includes(t)) ||
      (tags.includes("hinh") && tags.includes("pha"));

    let polarity: string;
    if ((allNeg && hasSevere) || allNegStrong) polarity = "NGHICH_BIEN_DONG_MANH";
    else if (allNeg || pu <= -2) polarity = "NGHICH_AP_LUC";
    else if (allPos && pu >= 2 && hasSevere) polarity = "HAI_MAT_CAN_THU_XEP";
    else if (hasSevere) polarity = "HAI_MAT_BIEN_DONG";
    else if (allPos && !rel.high_risk.length) polarity = "THUAN_ON_DINH";
    else if (rel.high_risk.length || (bVals.length > 0 && new Set(bVals.map((v) => v > 0)).size > 1)) polarity = "HAI_MAT_CAN_THU_XEP";
    else polarity = "TRUNG_TINH";

    const tg = tuoiGiua(d.tuoi);
    const nhomTuoi: "tre" | "trung_nien" | "cao_tuoi" = tg < 22 ? "tre" : tg >= 60 ? "cao_tuoi" : "trung_nien";

    return {
      thu_tu: Number(d.thu_tu || 0),
      can_chi: cc,
      tuoi: String(d.tuoi || ""),
      tu: String(d.tu || ""),
      den: String(d.den || ""),
      thap_than_can: String(d.thap_than_can || "Tỷ Kiên"),
      nhom_tuoi: nhomTuoi,
      phu_uc: pu,
      bang_scores: bangScores,
      rel,
      kv_hit: kvHit,
      polarity,
    };
  });

  const lnBags = (dt.ds_luu_nien || []).map((y) => {
    const nam = Number(y.nam);
    const cc = String(y.can_chi || "");
    const age = Number(y.tuoi_duong_lich || 30);
    const nhomTuoi: "tre" | "trung_nien" | "cao_tuoi" = age < 25 ? "tre" : age >= 60 ? "cao_tuoi" : "trung_nien";
    const rawQhs: string[] = [];
    for (const blk of y.theo_dai_van || []) {
      for (const q of blk.quan_he || []) rawQhs.push(String(q));
    }
    const rel = phanLoaiQuanHe(rawQhs, tuTru);
    const ghiChu = (y.ghi_chu || []).map(String);
    const giaoVan = (y.giao_van_trong_nam || []).map(String);
    const ym = lnMayMap[String(nam)];

    const tags = rel.tags;
    let polarity: string;
    if (
      ["phan_ngam", "thien_hop_dia_xung", "tam_hoi", "du_tam_hinh"].some((t) => tags.includes(t)) ||
      (tags.includes("hinh") && tags.includes("pha")) ||
      rel.high_risk.length >= 3
    ) {
      polarity = "BIEN_DONG_MANH_CAN_PHONG_BI";
    } else if (["xung", "can_xung", "tu_hinh", "hinh", "hai", "pha"].some((t) => tags.includes(t))) {
      polarity = "HAI_MAT_CO_AP_LUC";
    } else {
      polarity = "TUONG_DOI_ON_DINH";
    }

    const coDichMa = ghiChu.some((g) => g.toLowerCase().includes("dịch mã"));
    const coKhongVong = ghiChu.some((g) => g.toLowerCase().includes("không vong"));
    const coMoKho = tags.includes("mo_kho");

    const chipParts = [`lưu niên ${cc} (${nam})`, `${tuTru[2].can} ngày`, `${tuTru[2].chi} ngày`, ...rel.a5_chips.slice(0, 4)];
    if (coDichMa) chipParts.push(`${tuTru[0].chi} năm (Dịch Mã)`);
    if (coKhongVong) chipParts.push(`${tuTru[2].chi} ngày (trùng Không Vong)`);
    const canCuLn = [...new Set(chipParts)].join("; ");

    return {
      nam,
      can_chi: cc,
      tuoi: age,
      nhom_tuoi: nhomTuoi,
      thap_than_can: String(y.thap_than_can || "Tỷ Kiên"),
      rel,
      ghi_chu: ghiChu,
      giao_van: giaoVan,
      cham_sao: [...(ym?.cham_sao || [])],
      cham_cung: [...(ym?.cham_cung || [])],
      co_dich_ma: coDichMa,
      co_khong_vong: coKhongVong,
      co_mo_kho: coMoKho,
      polarity,
      can_cu: canCuLn,
      luu_nguyet: y.luu_nguyet || [],
    };
  });

  return { dai_van: dvBags, luu_nien: lnBags };
}

function idDaiVanKho(slug: string, nhomTuoi: string, goi: GoiBatTu): string {
  const duoi = nhomTuoi === "tre" ? ".TRE" : nhomTuoi === "cao_tuoi" ? ".CAO" : "";
  const mid = `BT.VAN.DV.${slug}${duoi}`;
  return goi.yLuan[mid] ? mid : `BT.VAN.DV.TY_KIEN${duoi}`;
}

export function vietChuong10Dong(
  dt: DacTrungBatTu,
  goi: GoiBatTu,
  bamId: string,
  canh10: string,
  khongDu10: string[],
  tenChuong10: string,
): {
  dv_cc: string;
  dv_tuoi: string;
  chuong_phieu_10: ChuongPL;
  chuong_bai_10: ChuongBai;
  nam_van_list: NamVan[];
} {
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const hs = goi.hangSo;
  const bag = xaySignalBagVan(dt);
  const dvBags = bag.dai_van;
  const lnBags = bag.luu_nien;
  const dvHien = dt.dai_van_hien_tai;

  const dem4Gram10 = new Map<string, number>();
  const kC10: KetLuan[] = [];
  let demK = 0;

  const dvCc = String(dvHien?.can_chi || dvBags[0]?.can_chi || "");
  const dvBagHien = dvBags.find((b) => b.can_chi === dvCc) ?? dvBags[0] ?? null;
  const dvTuoi = dvBagHien ? dvBagHien.tuoi : String(dvHien?.tuoi || "");
  const dvTt = dvBagHien ? dvBagHien.thap_than_can : String(dvHien?.thap_than_can || "Tỷ Kiên");
  const dvNt = dvBagHien ? dvBagHien.nhom_tuoi : dt.nhom_tuoi;
  const dvPol = dvBagHien ? dvBagHien.polarity : "TRUNG_TINH";

  const dvItemId = idDaiVanKho(TT_SLUG[dvTt] || "TY_KIEN", dvNt, goi);
  const dvY = goi.yLuan[dvItemId] || goi.yLuan["BT.VAN.DV.TY_KIEN"];
  const dvLoiArr = goi.loi[dvItemId] || goi.loi["BT.VAN.DV.TY_KIEN"] || [];

  const bankDvPol = (nhomTuoi: string, polarity: string): string[] => {
    if (nhomTuoi === "tre") return hs.DV_POLARITY_BANKS_TRE[polarity];
    if (nhomTuoi === "cao_tuoi") return hs.DV_POLARITY_BANKS_CAO[polarity];
    return hs.DV_POLARITY_BANKS[polarity];
  };

  // 1. Đoạn mở Tổng quan vận trình
  demK += 1;
  const mkMo = `K10.${demK}`;
  const moPol = chonKhacMoDau(bankDvPol(dvNt, dvPol), `${bamId}|mo-dv-pol`, dem4Gram10);
  const dvLoiGoc = chonKhacMoDau(dvLoiArr.map(String), `${bamId}|mo-dv-goc`, dem4Gram10, moDau2Tu(moPol));
  const mo10Text = `Ở khoảng ${dvTuoi} tuổi, ${moPol[0].toLowerCase() + moPol.slice(1)} ${dvLoiGoc}`;
  gan4Gram(dem4Gram10, mo10Text);

  const canCuDvHien = [`đại vận ${dvCc}`, `${nc.can} ngày`, `${nl.chi} tháng`];
  if (dvBagHien) canCuDvHien.push(...dvBagHien.rel.a5_chips.slice(0, 3));
  kC10.push({
    ma: mkMo,
    chuong: 10,
    muc: "Tổng quan nhịp chuyển vận",
    loi: mo10Text,
    canCu: [...new Set(canCuDvHien)].join("; "),
    canh: canh10,
    dieuKien: `Đại vận hiện tại ${dvCc} mang thiên can ${dvTt}`,
    doChac: "xu hướng",
    truong: { y_luan_id: dvItemId, nguon: (dvY.nguon_can_cu || []).join("; "), soat: "dat" },
    viecNenLam: String(dvY.viec_nen_lam || ""),
    ly: String(dvY.ly || ""),
  });

  // 2. Bảng 10 Đại vận
  const hangDv: string[][] = [];
  let prevDvOpener = "";
  const usedDvSents = new Set<string>();
  dvBags.forEach((b, idxDv) => {
    const slugRow = TT_SLUG[b.thap_than_can] || "TY_KIEN";
    const rowId = idDaiVanKho(slugRow, b.nhom_tuoi, goi);
    const rowLoiArr = (goi.loi[rowId] || []).map(String);
    const poolPolRow = bankDvPol(b.nhom_tuoi, b.polarity);
    const freshPolCand = poolPolRow.filter((p) => !usedDvSents.has(p.trim()));
    const freshPol = freshPolCand.length ? freshPolCand : poolPolRow;

    let bodyDv: string;
    if (["NGHICH_BIEN_DONG_MANH", "NGHICH_AP_LUC", "HAI_MAT_BIEN_DONG"].includes(b.polarity)) {
      const cauChinh = chonKhacMoDau(freshPol, `${bamId}|dv-pol|${idxDv}|${b.can_chi}`, dem4Gram10, prevDvOpener);
      usedDvSents.add(cauChinh);
      gan4Gram(dem4Gram10, cauChinh);
      let cauPhu: string;
      if (b.nhom_tuoi === "cao_tuoi") {
        const pCao = hs.DV_CAO_TUOI_SUFFIX.filter((p) => !usedDvSents.has(p.trim()));
        cauPhu = chonKhacMoDau(pCao.length ? pCao : hs.DV_CAO_TUOI_SUFFIX, `${bamId}|dv-cao|${idxDv}`, dem4Gram10);
      } else if (b.nhom_tuoi === "tre") {
        const pTre = hs.NHAC_QUAN_HE_DAI_VAN_TRE.xung.filter((p) => !usedDvSents.has(p.trim()));
        cauPhu = chonKhacMoDau(pTre.length ? pTre : hs.NHAC_QUAN_HE_DAI_VAN_TRE.xung, `${bamId}|dv-tre|${idxDv}`, dem4Gram10);
      } else {
        const pickedSub = chonKhacMoDau(rowLoiArr, `${bamId}|dv-sub|${idxDv}`, dem4Gram10);
        const sentsSub = pickedSub.trim().split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
        if (["NGHICH_BIEN_DONG_MANH", "NGHICH_AP_LUC"].includes(b.polarity) && sentsSub.length >= 2) {
          cauPhu = sentsSub[sentsSub.length - 1];
        } else {
          cauPhu = sentsSub[0] || "";
        }
      }
      if (usedDvSents.has(cauPhu) || trich4Gram(cauPhu).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) {
        cauPhu = "";
      } else {
        usedDvSents.add(cauPhu);
        gan4Gram(dem4Gram10, cauPhu);
      }
      bodyDv = `${cauChinh} ${cauPhu}`.trim();
    } else {
      const freshRow = rowLoiArr.filter((p) => !usedDvSents.has(p.trim()));
      const candRow = chonKhacMoDau(freshRow.length ? freshRow : rowLoiArr, `${bamId}|${rowId}|${idxDv}`, dem4Gram10, prevDvOpener);
      const cauChinh =
        usedDvSents.has(candRow) || (prevDvOpener && moDau2Tu(candRow) === prevDvOpener)
          ? chonKhacMoDau(freshPol, `${bamId}|dv-alt|${idxDv}`, dem4Gram10, prevDvOpener)
          : candRow;
      usedDvSents.add(cauChinh);
      gan4Gram(dem4Gram10, cauChinh);

      let cauPhu = "";
      if (b.nhom_tuoi === "cao_tuoi") {
        const pCao = hs.DV_CAO_TUOI_SUFFIX.filter((p) => !usedDvSents.has(p.trim()));
        const candCao = chonKhacMoDau(pCao.length ? pCao : hs.DV_CAO_TUOI_SUFFIX, `${bamId}|dv-cao|${idxDv}`, dem4Gram10);
        if (!usedDvSents.has(candCao) && !trich4Gram(candCao).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) cauPhu = candCao;
      } else if (b.rel.tags.length) {
        const tagsDv = b.rel.tags;
        const nhomQh: "xung" | "khac" | "hop" = ["xung", "phan_ngam", "thien_hop_dia_xung"].some((t) => tagsDv.includes(t))
          ? "xung"
          : ["hình", "hinh", "hai", "pha", "tu_hinh", "du_tam_hinh"].some((t) => tagsDv.includes(t))
            ? "khac"
            : "hop";
        const rawPoolQh = b.nhom_tuoi === "tre" ? hs.NHAC_QUAN_HE_DAI_VAN_TRE[nhomQh] : hs.NHAC_QUAN_HE_DAI_VAN[nhomQh];
        const pQh = rawPoolQh.filter((p) => !usedDvSents.has(p.trim()));
        const candQh = chonKhacMoDau(pQh.length ? pQh : rawPoolQh, `${bamId}|dv-qh|${idxDv}`, dem4Gram10);
        if (!usedDvSents.has(candQh) && !trich4Gram(candQh).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) cauPhu = candQh;
      }
      if (cauPhu) {
        usedDvSents.add(cauPhu);
        gan4Gram(dem4Gram10, cauPhu);
      }
      bodyDv = `${cauChinh} ${cauPhu}`.trim();
    }

    prevDvOpener = moDau2Tu(bodyDv);
    hangDv.push([b.can_chi, `${b.tuoi} tuổi`, `${b.tu} - ${b.den}`, `${b.thap_than_can}: ${bodyDv}`]);
  });

  // 3. Điểm nhấn từng năm
  const conTungNam: MucBai[] = [];
  const namVanList: NamVan[] = [];
  let prevLnOpener = "";

  for (const b of lnBags) {
    const namSo = b.nam;
    const ccLn = b.can_chi;
    const ttLn = b.thap_than_can;
    const candLnId = `BT.VAN.LN.${TT_SLUG[ttLn] || "TY_KIEN"}`;
    const lnId = goi.yLuan[candLnId] ? candLnId : "BT.VAN.LN.TY_KIEN";
    const lnY = goi.yLuan[lnId];

    let poolChuDe: string[];
    if (b.nhom_tuoi === "cao_tuoi") {
      poolChuDe = hs.LN_TT_CAO_TUOI[ttLn] || hs.LN_TT_CAO_TUOI["Tỷ Kiên"];
    } else if (b.nhom_tuoi === "tre") {
      poolChuDe = hs.LN_TT_TRE[ttLn] || hs.LN_TT_TRE["Tỷ Kiên"];
    } else {
      poolChuDe = (goi.loi[lnId] || []).map(String).filter((s) => s.trim().length > 0);
    }

    const poolLnPol = (ntLn: string, polLn: string): string[] => {
      if (ntLn === "tre") return hs.LN_POLARITY_NOTES_TRE[polLn];
      if (ntLn === "cao_tuoi") return hs.LN_POLARITY_NOTES_CAO[polLn];
      return hs.LN_POLARITY_NOTES[polLn];
    };
    const polPoolLn = poolLnPol(b.nhom_tuoi, b.polarity);

    let cau1: string;
    let cau2: string;
    if (b.polarity === "BIEN_DONG_MANH_CAN_PHONG_BI") {
      cau1 = chonKhacMoDau(polPoolLn, `${bamId}|ln-pol|${namSo}`, dem4Gram10, prevLnOpener);
      gan4Gram(dem4Gram10, cau1);
      const poolAnToan = poolChuDe.filter((p) => !/thoải mái|thư thái|nhẹ nhàng/i.test(p));
      cau2 = poolAnToan.length ? chonKhacMoDau(poolAnToan, `${bamId}|ln-tt|${namSo}`, dem4Gram10, moDau2Tu(cau1)) : "";
      if (cau2 && trich4Gram(cau2).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) cau2 = "";
      else if (cau2) gan4Gram(dem4Gram10, cau2);
    } else {
      const locTt = b.polarity === "HAI_MAT_CO_AP_LUC" ? poolChuDe.filter((p) => !/thư thái hơn|thoải mái/i.test(p)) : poolChuDe;
      const poolLocTt = locTt.length ? locTt : poolChuDe;
      cau1 = chonKhacMoDau(poolLocTt, `${bamId}|ln-tt|${namSo}`, dem4Gram10, prevLnOpener);
      if (prevLnOpener && moDau2Tu(cau1) === prevLnOpener) {
        cau1 = chonKhacMoDau(polPoolLn, `${bamId}|ln-alt|${namSo}`, dem4Gram10, prevLnOpener);
      }
      gan4Gram(dem4Gram10, cau1);
      cau2 = chonKhacMoDau(polPoolLn, `${bamId}|ln-pol|${namSo}`, dem4Gram10, moDau2Tu(cau1));
      if (trich4Gram(cau2).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) cau2 = "";
      else gan4Gram(dem4Gram10, cau2);
    }

    const extras: string[] = [];
    if (b.giao_van.length) {
      const gvClean = b.giao_van[0].replace(/[()]/g, "").trim();
      extras.push(`Trong năm có mốc chuyển sang đại vận mới vào ${gvClean}.`);
    }
    if (b.co_dich_ma) {
      const dmTxt = chonKhacMoDau(hs.LN_DICH_MA_NOTES, `${bamId}|ln-dm|${namSo}`, dem4Gram10);
      if (!trich4Gram(dmTxt).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) {
        gan4Gram(dem4Gram10, dmTxt);
        extras.push(dmTxt);
      }
    } else if (b.co_mo_kho) {
      const mkPool = b.nhom_tuoi === "tre" ? hs.LN_MO_KHO_NOTES_TRE : b.nhom_tuoi === "cao_tuoi" ? hs.LN_MO_KHO_NOTES_CAO : hs.LN_MO_KHO_NOTES;
      const mkTxt = chonKhacMoDau(mkPool, `${bamId}|ln-mk|${namSo}`, dem4Gram10);
      if (!trich4Gram(mkTxt).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) {
        gan4Gram(dem4Gram10, mkTxt);
        extras.push(mkTxt);
      }
    } else if (b.co_khong_vong) {
      const kvTxt = chonKhacMoDau(hs.LN_KHONG_VONG_NOTES, `${bamId}|ln-kv|${namSo}`, dem4Gram10);
      if (!trich4Gram(kvTxt).some((g) => (dem4Gram10.get(g) ?? 0) >= 2)) {
        gan4Gram(dem4Gram10, kvTxt);
        extras.push(kvTxt);
      }
    }

    const doanNam = [cau1, cau2, ...extras].filter(Boolean).join(" ");
    prevLnOpener = moDau2Tu(doanNam);

    demK += 1;
    const mkLn = `K10.${demK}`;
    const dieuKienLn = `Lưu niên ${namSo} (${ccLn}, ${b.tuoi} tuổi) mang thiên can ${ttLn}`;
    const viecLn =
      b.nhom_tuoi === "cao_tuoi"
        ? "Giữ nếp ăn ngủ điều độ, bảo vệ tài sản an toàn và chia sẻ việc lớn cùng người thân."
        : b.nhom_tuoi === "tre"
          ? "Tập trung rèn kỹ năng nền tảng, quản lý thời gian học tập và giữ kỷ luật chi tiêu cá nhân."
          : String(lnY.viec_nen_lam || "");
    const lyLn =
      b.nhom_tuoi === "cao_tuoi" || b.nhom_tuoi === "tre"
        ? `${cau1.split(".")[0].trim()}.`
        : String(lnY.ly || cau1);

    kC10.push({
      ma: mkLn,
      chuong: 10,
      muc: "Điểm nhấn từng năm",
      loi: doanNam,
      canCu: b.can_cu,
      canh: canh10,
      dieuKien: dieuKienLn,
      doChac: "xu hướng",
      truong: { y_luan_id: lnId, nguon: (lnY.nguon_can_cu || []).join("; "), soat: "dat" },
      moc: String(namSo),
      viecNenLam: viecLn,
      ly: lyLn,
    });
    conTungNam.push({
      ten: `Năm ${namSo} (${ccLn})`,
      khoi: [{ kieu: "doan", text: doanNam, maK: [mkLn] }],
      con: [],
    });

    const cuaSoLn: { tu: string; den: string; y: string }[] = [];
    for (const lm of b.luu_nguyet) {
      const qhLm = lm.quan_he || [];
      const ghiLm = lm.ghi_chu || [];
      if (qhLm.length || ghiLm.length) {
        let yCs = `Tháng ${lm.thang} (${lm.tiet}, ${lm.can_chi} - ${lm.thap_than_can})`;
        if (qhLm.length) yCs += `: ${qhLm[0].split(";")[0]}`;
        cuaSoLn.push({ tu: (lm.tu || "").slice(0, 5), den: (lm.den || "").slice(0, 5), y: yCs });
      }
      if (cuaSoLn.length >= 3) break;
    }
    if (!cuaSoLn.length && b.luu_nguyet.length) {
      const lm0 = b.luu_nguyet[0];
      cuaSoLn.push({
        tu: (lm0.tu || "").slice(0, 5),
        den: (lm0.den || "").slice(0, 5),
        y: `Tháng ${lm0.thang} (${lm0.tiet}, ${lm0.can_chi} - ${lm0.thap_than_can})`,
      });
    }

    namVanList.push({
      nam: namSo,
      chuDe: `${ccLn} (${ttLn}): ${lyLn}`,
      cuaSo: cuaSoLn,
      viecNenLam: viecLn,
    });
  }

  // 4. Tổng kết Chương 10
  demK += 1;
  const mkTk = `K10.${demK}`;
  const tkText = [
    "Mỗi giai đoạn tuổi đặt ra những mối quan tâm khác nhau. Hãy đọc các năm trong hoàn cảnh sống thực tế của mình, tránh quyết định việc lớn chỉ từ vài dòng nhận định nhanh.",
    "Những mốc nêu ở đây giúp bạn nhìn trước nhịp chuyển của từng năm để chủ động chuẩn bị. Khi đưa ra lựa chọn, hoàn cảnh gia đình và ưu tiên thực tế của bạn vẫn là điều quan trọng nhất.",
    "Không có lời khuyên chung nào phù hợp với mọi lứa tuổi. Đối chiếu từng năm với những gì bạn đang trải qua sẽ giúp nhận ra đâu là việc cần giữ chắc và đâu là lúc cần chậm lại.",
  ][stableIndex(`${bamId}|tong-ket`, 3)];
  kC10.push({
    ma: mkTk,
    chuong: 10,
    muc: "Tổng kết",
    loi: tkText,
    canCu: `đại vận ${dvCc}; ${nc.can} ngày; ${nl.chi} tháng`,
    canh: canh10,
    dieuKien: `Tổng hợp nhịp lưu niên trên nền đại vận ${dvCc}`,
    doChac: "xu hướng",
    truong: { y_luan_id: dvItemId, nguon: (dvY.nguon_can_cu || []).join("; "), soat: "dat" },
  });

  const chuongPhieu10: ChuongPL = { so: 10, k: kC10, khongDu: [...khongDu10] };
  const chuongBai10: ChuongBai = {
    so: 10,
    ten: tenChuong10,
    khoi: [],
    muc: [
      { ten: "Tổng quan nhịp chuyển vận", khoi: [{ kieu: "doan", text: mo10Text, maK: [mkMo] }], con: [] },
      { ten: "Bảng đại vận", khoi: [{ kieu: "bang", dau: ["Đại vận", "Tuổi", "Thời gian", "Ý chính"], hang: hangDv }], con: [] },
      { ten: "Điểm nhấn từng năm", khoi: [], con: conTungNam },
      { ten: "Tổng kết", khoi: [{ kieu: "doan", text: tkText, maK: [mkTk] }], con: [] },
    ],
  };

  return {
    dv_cc: dvCc,
    dv_tuoi: dvTuoi,
    chuong_phieu_10: chuongPhieu10,
    chuong_bai_10: chuongBai10,
    nam_van_list: namVanList,
  };
}
