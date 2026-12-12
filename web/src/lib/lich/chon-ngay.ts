/* Bộ lọc Chọn ngày tốt theo 6 loại việc phổ thông + năm sinh gia chủ.
   Mọi ngày đều hiển thị lý do minh bạch (Hoàng đạo/Hắc đạo, Trực, Sao, ngày kỵ dân gian, xung tuổi), không chấm điểm mơ hồ. */
import { CAN_NGU_HANH, chiSoCan, chiSoChi, mod, yearCanChi } from "@nhatnguyet/am-lich";
import { nhanNgayAm, thongTinNgay, type CanhGioNgay, type ThongTinNgay } from "./lich.ts";

export type LoaiViec =
  | "cuoi-hoi"
  | "khai-truong"
  | "dong-tho"
  | "nhap-trach"
  | "xuat-hanh"
  | "ky-hop-dong";

export interface MoTaViec {
  ma: LoaiViec;
  ten: string;
  moTa: string;
  trucHop: readonly number[];
  trucKy: readonly number[];
}

export const VIEC_CHON_NGAY: readonly MoTaViec[] = [
  { ma: "cuoi-hoi", ten: "Cưới hỏi", moTa: "Ưu tiên ngày Hoàng đạo, Trực Thành, Khai, Định, Mãn, Bình; tránh ngày xung tuổi hoặc Trực Phá, Nguy.", trucHop: [2, 3, 4, 8, 10], trucKy: [0, 1, 6, 7, 11] },
  { ma: "khai-truong", ten: "Khai trương", moTa: "Ưu tiên ngày Hoàng đạo, Trực Khai, Thành, Mãn, Định; tránh Trực Phá, Nguy, Bế.", trucHop: [2, 4, 8, 10], trucKy: [6, 7, 11] },
  { ma: "dong-tho", ten: "Động thổ", moTa: "Ưu tiên ngày Hoàng đạo, Trực Thành, Khai, Chấp; tránh Trực Phá, Nguy, Kiến, Bình.", trucHop: [5, 8, 10], trucKy: [0, 3, 6, 7] },
  { ma: "nhap-trach", ten: "Nhập trạch", moTa: "Ưu tiên ngày Hoàng đạo, Trực Thành, Định, Mãn, Khai, Thu; tránh Trực Phá, Nguy.", trucHop: [2, 4, 5, 8, 9, 10], trucKy: [6, 7] },
  { ma: "xuat-hanh", ten: "Xuất hành", moTa: "Ưu tiên ngày Hoàng đạo, Trực Khai, Thành, Kiến, Bình; tránh Trực Nguy, Bế, Phá.", trucHop: [0, 3, 8, 10], trucKy: [4, 5, 6, 7, 9, 11] },
  { ma: "ky-hop-dong", ten: "Ký hợp đồng", moTa: "Ưu tiên ngày Hoàng đạo, Trực Thành, Định, Khai, Trừ, Mãn, Thu; tránh Trực Phá, Bế.", trucHop: [1, 2, 4, 5, 8, 9, 10], trucKy: [6, 11] },
];

export type MucThuan = "rat-thuan" | "can-nhac" | "nen-tranh";

const THU_TU_MUC: Readonly<Record<MucThuan, number>> = {
  "rat-thuan": 0,
  "can-nhac": 1,
  "nen-tranh": 2,
};

export interface KetQuaNgayTot {
  ngay: ThongTinNgay;
  muc: MucThuan;
  nhanMuc: string;
  lyDoThuan: string[];
  luuY: string[];
  gioTot: CanhGioNgay[];
  xungTuoi: boolean;
}

const HANH_KHAC: Readonly<Record<string, string>> = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };

function kiemXungTuoi(ngay: ThongTinNgay, namSinhAm: number): { xung: boolean; hai: boolean; lyDo: string | null } {
  const ccTuoi = yearCanChi(namSinhAm);
  const chiTuoi = chiSoChi(ccTuoi.chi);
  const canTuoi = chiSoCan(ccTuoi.can);
  const xung = mod(ngay.chiNgayIdx - chiTuoi, 12) === 6;
  const hai = mod(7 - chiTuoi, 12) === ngay.chiNgayIdx;
  if (xung) {
    const hTuoi = CAN_NGU_HANH[canTuoi];
    const hNgay = CAN_NGU_HANH[ngay.canNgayIdx];
    const thienKhac = HANH_KHAC[hNgay] === hTuoi || HANH_KHAC[hTuoi] === hNgay;
    return {
      xung: true,
      hai: false,
      lyDo: thienKhac
        ? `Ngày ${ngay.canChiNgay.label} thiên khắc địa xung với tuổi ${ccTuoi.label} (${namSinhAm})`
        : `Chi ngày ${ngay.canChiNgay.chi} lục xung với chi tuổi ${ccTuoi.chi} (${namSinhAm})`,
    };
  }
  if (hai) {
    return {
      xung: false,
      hai: true,
      lyDo: `Chi ngày ${ngay.canChiNgay.chi} lục hại nhẹ với tuổi ${ccTuoi.chi} (${namSinhAm})`,
    };
  }
  return { xung: false, hai: false, lyDo: null };
}

export function danhGiaNgay(ngay: ThongTinNgay, viec: LoaiViec, namSinhAm?: number | null): KetQuaNgayTot {
  const moTa = VIEC_CHON_NGAY.find((v) => v.ma === viec) || VIEC_CHON_NGAY[0];
  const lyDoThuan: string[] = [];
  const luuY: string[] = [];

  if (ngay.hoangDao) lyDoThuan.push(`Ngày Hoàng đạo (${ngay.thanNgay.ten})`);
  else luuY.push(`Ngày Hắc đạo (${ngay.thanNgay.ten})`);

  const hopTruc = moTa.trucHop.includes(ngay.truc.index);
  const kyTruc = moTa.trucKy.includes(ngay.truc.index);
  if (hopTruc) lyDoThuan.push(`Trực ${ngay.truc.ten} hợp việc ${moTa.ten.toLowerCase()}`);
  else if (kyTruc) luuY.push(`Trực ${ngay.truc.ten} thường tránh cho việc ${moTa.ten.toLowerCase()}`);
  else lyDoThuan.push(`Trực ${ngay.truc.ten} bình hòa`);

  if (ngay.tamNuong) luuY.push(`Ngày Tam nương theo tục dân gian (${nhanNgayAm(ngay.am.day)} âm)`);
  if (ngay.nguyetKy) luuY.push(`Ngày Nguyệt kỵ theo tục dân gian (${nhanNgayAm(ngay.am.day)} âm)`);

  let xungTuoi = false;
  let haiTuoi = false;
  if (namSinhAm && namSinhAm >= 1900 && namSinhAm <= 2100) {
    const xt = kiemXungTuoi(ngay, namSinhAm);
    xungTuoi = xt.xung;
    haiTuoi = xt.hai;
    if (xt.lyDo) luuY.push(xt.lyDo);
    else {
      const ccTuoi = yearCanChi(namSinhAm);
      const chiTuoi = chiSoChi(ccTuoi.chi);
      if (mod(ngay.chiNgayIdx - chiTuoi, 12) === 4 || mod(ngay.chiNgayIdx - chiTuoi, 12) === 8) {
        lyDoThuan.push(`Tam hợp với tuổi ${ccTuoi.label}`);
      } else if (mod(1 - chiTuoi, 12) === ngay.chiNgayIdx) {
        lyDoThuan.push(`Lục hợp với tuổi ${ccTuoi.label}`);
      }
    }
  }

  let muc: MucThuan;
  if (xungTuoi || kyTruc || ngay.nguyetKy) {
    muc = "nen-tranh";
  } else if (ngay.hoangDao && hopTruc && !ngay.tamNuong && !haiTuoi) {
    muc = "rat-thuan";
  } else if ((ngay.hoangDao || hopTruc) && !ngay.tamNuong) {
    muc = "can-nhac";
  } else if (ngay.hoangDao && hopTruc && ngay.tamNuong) {
    muc = "can-nhac";
  } else {
    muc = "nen-tranh";
  }

  const nhanMuc = muc === "rat-thuan" ? "Rất thuận" : muc === "can-nhac" ? "Cân nhắc" : "Nên tránh";
  const gioTot = ngay.canhGio.filter((g) => g.hoangDao);

  return { ngay, muc, nhanMuc, lyDoThuan, luuY, gioTot, xungTuoi };
}

export function locNgayTot({
  thang,
  nam,
  viec,
  namSinhGiaChu,
}: {
  thang: number;
  nam: number;
  viec: LoaiViec;
  namSinhGiaChu?: number | null;
}): KetQuaNgayTot[] {
  const soNgay = new Date(Date.UTC(nam, thang, 0)).getUTCDate();
  const out: KetQuaNgayTot[] = [];
  for (let d = 1; d <= soNgay; d++) {
    out.push(danhGiaNgay(thongTinNgay(d, thang, nam), viec, namSinhGiaChu));
  }
  out.sort((a, b) => THU_TU_MUC[a.muc] - THU_TU_MUC[b.muc] || a.ngay.duong.day - b.ngay.duong.day);
  return out;
}
