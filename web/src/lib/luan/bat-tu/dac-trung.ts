import type { Phieu, PhieuMay } from "../../bat-tu/phieu.ts";
import { sha256Hex16 } from "../tu-vi/sha256.ts";
import type { DacTrungBatTu } from "./types.ts";

const HANH_THU_TU = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"] as const;
const NAC_THAN_NHAN = ["cực nhược", "nhược", "trung hòa", "cường", "cực cường"] as const;
const MA_TRU = ["nam", "thang", "ngay", "gio"] as const;

export const THE_KHONG_UNG_HO = new Set(["TY-01", "TY-02", "TY-03", "TY-04", "TY-09"]);
const THE_LUC_THAN_AN_TOAN = new Set(["HN-01", "HN-05", "HN-07", "HN-08", "HN-09", "TY-05", "TY-06", "TY-08"]);

const KHONG_DAU_MAP: Record<string, string> = {
  Giáp: "GIAP", Ất: "AT", Bính: "BINH", Đinh: "DINH", Mậu: "MAU",
  Kỷ: "KY", Canh: "CANH", Tân: "TAN", Nhâm: "NHAM", Quý: "QUY",
};

const CHI_MA: Record<string, string> = {
  Tý: "TY", Sửu: "SUU", Dần: "DAN", Mão: "MAO", Thìn: "THIN", Tỵ: "TI",
  Ngọ: "NGO", Mùi: "MUI", Thân: "THAN", Dậu: "DAU", Tuất: "TUAT", Hợi: "HOI",
};

export function nacThan(nhanThan: string): number {
  const t = (nhanThan || "").toLowerCase();
  if (/(cực|rất) (nhược|yếu)|tòng/.test(t)) return 0;
  if (/nhược|yếu/.test(t)) return 1;
  if (/(cực|rất) (cường|vượng)|chuyên vượng/.test(t)) return 4;
  if (/cường|vượng|mạnh/.test(t)) return 3;
  return 2;
}

export function pyRound(x: number): number {
  const fl = Math.floor(x);
  const diff = x - fl;
  if (Math.abs(diff - 0.5) < 1e-9) return fl % 2 === 0 ? fl : fl + 1;
  return Math.round(x);
}

function soThucChuan(val: unknown): number {
  const v = pyRound(Number(val || 0) * 10000) / 10000;
  return v === 0 ? 0 : v;
}

function timDaiVanHienTai(phieu: Phieu, namXem: number) {
  for (const dv of phieu.dai_van || []) {
    const yTu = parseInt(String(dv.tu || "").slice(-4), 10);
    const yDen = parseInt(String(dv.den || "").slice(-4), 10);
    if (!Number.isNaN(yTu) && !Number.isNaN(yDen) && yTu <= namXem && namXem < yDen) {
      return {
        can_chi: String(dv.can_chi),
        tuoi: String(dv.tuoi),
        tu: String(dv.tu),
        den: String(dv.den),
        thap_than_can: String(dv.thap_than_can),
      };
    }
  }
  return null;
}

function trichGoiYLucThan(goiY: string[] | undefined): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const dong of goiY || []) {
    const m = String(dong).match(/^\s*([A-Z]{2,3}-\d{2})\b/);
    if (!m) continue;
    const ma = m[1];
    if (THE_KHONG_UNG_HO.has(ma) || !THE_LUC_THAN_AN_TOAN.has(ma) || seen.has(ma)) continue;
    seen.add(ma);
    out.push(ma);
  }
  return out;
}

export function cmpLex(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function trichDacTrung(
  phieu: Phieu,
  phieuMay: PhieuMay,
  opts?: { ma?: string; namXem?: number },
): DacTrungBatTu {
  const nc = phieu.nhat_chu;
  const nl = phieu.nguyet_lenh;
  const dv = phieu.dau_vao || {};
  const gioi: "nam" | "nu" = dv.gioi_tinh === "nu" || dv.gioi_tinh === "nữ" ? "nu" : "nam";
  const lnDs = phieu.luu_nien || [];
  const namHienHanh = opts?.namXem ?? (lnDs[0]?.nam ?? 2026);

  const tuTru = (phieu.tu_tru || []).map((t, idx) => ({
    vi_tri: MA_TRU[idx],
    ten: t.tru,
    can_chi: t.can_chi,
    can: t.can,
    chi: t.chi,
    hanh_can: t.hanh_can,
    hanh_chi: t.hanh_chi,
    thap_than_can: t.thap_than_can,
    tang_can: (t.tang_can || []).map((tc) => ({ ...tc })),
  }));

  const khoaBam = `${tuTru.map((t) => t.can_chi).join("|")}|${gioi}`;
  const bamId = sha256Hex16(khoaBam);

  const lucGoc = phieuMay.luc_ngu_hanh || {};
  const luc: Record<string, number> = {};
  for (const h of HANH_THU_TU) luc[h] = soThucChuan(lucGoc[h] ?? 0);

  const hanhTroi = [...HANH_THU_TU].sort((a, b) => {
    if (luc[b] !== luc[a]) return luc[b] - luc[a];
    return HANH_THU_TU.indexOf(a) - HANH_THU_TU.indexOf(b);
  })[0];

  const hanhYeuKhuyet = HANH_THU_TU
    .filter((h) => luc[h] < 0.10)
    .sort((a, b) => {
      if (luc[a] !== luc[b]) return luc[a] - luc[b];
      return HANH_THU_TU.indexOf(a) - HANH_THU_TU.indexOf(b);
    });

  const cachMay = phieuMay.cach_may || ({} as PhieuMay["cach_may"]);
  const nhanThan = String(cachMay?.than || "");
  const nac = nacThan(nhanThan);

  const theLoc = [...(phieuMay.the_tinh_cach_may || [])].filter((t) => !THE_KHONG_UNG_HO.has(t)).sort(cmpLex);
  const lt = phieuMay.luc_than || {};
  const dmTb = phieu.dich_ma || { co_trong_nguyen_cuc: [] };
  const kv = phieu.khong_vong || { theo_tru_ngay: { chi: [], chi_nguyen_cuc_roi_vao: [] } };
  const tiet = phieu.tiet || {};
  const ranh = phieu.ranh_gio || {};
  const kvan = phieu.khoi_van || { chieu: "", quy_doi: "", ngay_khoi_van: "" };
  const amLich = phieu.am_lich || { chuoi: "" };

  const ln0 = lnDs.find((y) => y.nam === namHienHanh) ?? lnDs[0] ?? null;
  const tuoiHienTai = ln0 ? Number(ln0.tuoi_duong_lich || 30) : 30;
  const nhomTuoi: "tre" | "trung_nien" | "cao_tuoi" = tuoiHienTai < 25 ? "tre" : tuoiHienTai < 60 ? "trung_nien" : "cao_tuoi";
  const scriptInfo = phieu.script;

  const daiVanDiem: Record<string, { phu_uc: number; bang: Record<string, number> }> = {};
  for (const dmRow of phieuMay.dai_van || []) {
    const ccDv = String(dmRow.can_chi || "");
    if (!ccDv) continue;
    const bangClean: Record<string, number> = {};
    for (const [kB, vB] of Object.entries(dmRow.bang || {})) {
      if (vB && typeof vB === "object" && vB.diem !== undefined) bangClean[String(kB)] = Number(vB.diem);
    }
    daiVanDiem[ccDv] = { phu_uc: Number(dmRow.phu_uc || 0), bang: bangClean };
  }

  const luuNienMay: Record<string, { cham_sao: string[]; cham_cung: string[] }> = {};
  for (const lmRow of phieuMay.luu_nien || []) {
    const namS = String(lmRow.nam || "");
    if (!namS) continue;
    luuNienMay[namS] = {
      cham_sao: (lmRow.cham_sao || []).map(String),
      cham_cung: (lmRow.cham_cung || []).map(String),
    };
  }

  return {
    ma: opts?.ma || bamId,
    bam_id: bamId,
    hop_dong: typeof scriptInfo === "object" && scriptInfo?.hop_dong ? scriptInfo.hop_dong : "1.0",
    gioi_tinh: gioi,
    nam_xem: Number(namHienHanh),
    tuoi_hien_tai: tuoiHienTai,
    nhom_tuoi: nhomTuoi,
    nhat_chu: { can: nc.can, hanh: nc.hanh, am_duong: nc.am_duong },
    nguyet_lenh: {
      chi: nl.chi,
      mua: nl.mua,
      ban_khi: String(nl.ban_khi || ""),
      hanh_ban_khi: String(nl.hanh_ban_khi || ""),
    },
    ma_nhom_loi: `BT.LOI.${KHONG_DAU_MAP[nc.can]}.${CHI_MA[nl.chi]}`,
    o_dieu_hau: phieu.dieu_hau?.id ?? null,
    tu_tru: tuTru,
    ngu_hanh: {
      luc,
      hanh_troi: hanhTroi,
      hanh_yeu_khuyet: hanhYeuKhuyet,
      nhan_than_may: nhanThan,
      nac_than: nac,
      nhan_nac_than: NAC_THAN_NHAN[nac],
      f14: phieuMay.f14 ?? null,
      the_tinh_cach_may: theLoc,
    },
    cach_may_ung_vien: {
      cach: String(cachMay?.cach || ""),
      chu: String(cachMay?.chu || ""),
      cach_lay: String(cachMay?.cach_lay || ""),
      ma_van: (cachMay?.ma_van || []).map(String),
    },
    thap_than_lo: {
      nam: tuTru[0].thap_than_can,
      thang: tuTru[1].thap_than_can,
      gio: tuTru[3].thap_than_can,
    },
    thong_can: (phieu.thong_can || []).map((x) => ({
      can: x.can,
      so_goc: (x.goc || []).filter((g) => !String(g).toLowerCase().includes("không có gốc")).length,
    })),
    quan_he_nguyen_cuc: (phieu.quan_he_nguyen_cuc || []).map((q) => ({ giua: q.giua, chi_tiet: [...(q.quan_he || [])] })),
    to_hop_ba_chu: [...(phieu.to_hop_ba_chu || [])],
    luc_than: {
      sao_phoi_ngau: [...(lt.sao || [])],
      cung_phoi_ngau: lt.cung ?? null,
      cung_thap_than: lt.cung_thap_than ?? null,
      sao_vi_tri: (lt.sao_vi_tri || []).map((x) => [String(x[0]), String(x[1]), String(x[2])]),
      goi_y_ma: trichGoiYLucThan(lt.goi_y),
    },
    dich_ma: {
      tu_binh: [...(dmTb.co_trong_nguyen_cuc || [])],
      manh_phai: (phieuMay.dich_ma_manh_phai || []).map((d) => d.vi_tri),
    },
    khong_vong: {
      theo_ngay: [
        kv.theo_tru_ngay?.tuan ?? null,
        kv.theo_tru_ngay?.chi || [],
        kv.theo_tru_ngay?.chi_nguyen_cuc_roi_vao || [],
      ],
      theo_nam: [
        kv.theo_tru_nam?.tuan ?? null,
        kv.theo_tru_nam?.chi || [],
        kv.theo_tru_nam?.chi_nguyen_cuc_roi_vao || [],
      ],
    },
    dai_van_hien_tai: timDaiVanHienTai(phieu, namHienHanh),
    luu_nien_hien_tai: ln0 ? { nam: ln0.nam, can_chi: ln0.can_chi, thap_than_can: ln0.thap_than_can } : null,
    ds_dai_van: (phieu.dai_van || []).map((d) => ({
      thu_tu: Number(d.thu_tu),
      can_chi: String(d.can_chi),
      tuoi: String(d.tuoi),
      tu: String(d.tu),
      den: String(d.den),
      thap_than_can: String(d.thap_than_can),
      tang_can_chi: (d.tang_can_chi || []).map(String),
      quan_he_voi_nguyen_cuc: (d.quan_he_voi_nguyen_cuc || []).map(String),
    })),
    ds_luu_nien: lnDs.map((y) => ({
      nam: Number(y.nam),
      can_chi: String(y.can_chi),
      tuoi_duong_lich: Number(y.tuoi_duong_lich),
      tuoi_mu: Number(y.tuoi_mu),
      thap_than_can: String(y.thap_than_can),
      tang_can_chi: (y.tang_can_chi || []).map(String),
      giao_van_trong_nam: (y.giao_van_trong_nam || []).map(String),
      theo_dai_van: (y.theo_dai_van || []).map((td) => ({
        dai_van: String(td.dai_van),
        quan_he: (td.quan_he || []).map(String),
      })),
      ghi_chu: (y.ghi_chu || []).map(String),
      luu_nguyet: (y.luu_nguyet || []).map((m) => ({
        thang: Number(m.thang),
        tiet: String(m.tiet),
        can_chi: String(m.can_chi),
        tu: String(m.tu),
        den: String(m.den),
        thap_than_can: String(m.thap_than_can),
        dai_van: String(m.dai_van || ""),
        quan_he: (m.quan_he || []).map(String),
        ghi_chu: (m.ghi_chu || []).map(String),
      })),
    })),
    dai_van_diem: daiVanDiem,
    luu_nien_may: luuNienMay,
    du_kien_khoa: {
      gio_dia_phuong: String(dv.gio_dia_phuong || ""),
      mui_gio: String(dv.mui_gio || ""),
      quy_uoc_doi_ngay: String(dv.quy_uoc_doi_ngay || ""),
      am_lich_chuoi: String(amLich.chuoi || ""),
      tiet_truoc: String(tiet.tiet_truoc || ""),
      luc_tiet_truoc: String(tiet.luc_tiet_truoc || ""),
      tiet_sau: String(tiet.tiet_sau || ""),
      luc_tiet_sau: String(tiet.luc_tiet_sau || ""),
      canh_gio: String(ranh.canh || ""),
      khoi_van_chieu: String(kvan.chieu || ""),
      khoi_van_quy_doi: String(kvan.quy_doi || ""),
      ngay_khoi_van: String(kvan.ngay_khoi_van || ""),
    },
  };
}
