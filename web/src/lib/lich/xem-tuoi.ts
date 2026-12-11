/* Phép tra dân gian theo năm sinh âm lịch:
   Mệnh nạp âm, sao Cửu diệu, 8 niên hạn, Thái Tuế, Kim lâu, Hoang ốc, Tam tai và gợi ý tuổi xông đất.
   Mang tính tham khảo phong tục truyền thống, không thay thế lá số Tử Vi hay Bát Tự đủ ngày giờ sinh. */
import {
  CAN_NGU_HANH,
  DIA_CHI,
  THIEN_CAN,
  chiSoCan,
  chiSoChi,
  conGiapOfYear,
  mod,
  nguHanhKhacDuoc,
  nguHanhNapAm,
  nguHanhSinhRa,
  tuongSinhTuongKhac,
  yearCanChi,
} from "@nhatnguyet/am-lich";
import { CAN_HAN, CHI_HAN, HANH_HAN, hanCanChi } from "./lich.ts";

export interface ThongTinSaoHan {
  ten: string;
  hanh: string;
  muc: "tot" | "trung-binh" | "luu-y";
  nhanMuc: string;
  moTa: string;
}

export interface ThongTinNienHan {
  ten: string;
  muc: "binh-hoa" | "luu-y";
  moTa: string;
}

export interface ThongTinThaiTue {
  pham: boolean;
  loai: string;
  moTa: string;
}

export interface ThongTinKimLau {
  pham: boolean;
  loai: string;
  moTa: string;
}

export interface ThongTinHoangOc {
  cung: string;
  tot: boolean;
  moTa: string;
}

export interface ThongTinTamTai {
  pham: boolean;
  namThu?: number;
  baNam: readonly [string, string, string];
  moTa: string;
}

export interface TuoiXongDat {
  namSinh: number;
  canChi: string;
  han: string;
  napAm: string;
  hanh: string;
  diem: number;
  lyDo: string;
}

export interface KetQuaXemTuoi {
  namSinhAm: number;
  gioiTinh: "nam" | "nu";
  namXem: number;
  tuoiMu: number;
  canChiSinh: string;
  hanSinh: string;
  conGiap: string;
  napAmSinh: { ten: string; hanh: string; hanhHan: string; sinh: string; khac: string };
  canChiNamXem: string;
  napAmNamXem: { ten: string; hanh: string };
  saoChieu: ThongTinSaoHan | null;
  nienHan: ThongTinNienHan | null;
  thaiTue: ThongTinThaiTue;
  kimLau: ThongTinKimLau;
  hoangOc: ThongTinHoangOc | null;
  tamTai: ThongTinTamTai;
  xongDat: TuoiXongDat[];
}

const CUU_DIEU: Readonly<Record<string, Omit<ThongTinSaoHan, "ten">>> = {
  "La Hầu": { hanh: "Kim", muc: "luu-y", nhanMuc: "Cần thận trọng", moTa: "Dân gian xếp vào nhóm cần giữ lời ăn tiếng nói, tránh tranh cãi pháp lý và để ý sức khỏe vùng đầu, mắt." },
  "Thổ Tú": { hanh: "Thổ", muc: "trung-binh", nhanMuc: "Trung bình", moTa: "Năm thiên về ổn định, tránh nóng vội thay đổi lớn hay cho vay mượn thiếu ràng buộc." },
  "Thủy Diệu": { hanh: "Thủy", muc: "tot", nhanMuc: "Thuận lợi", moTa: "Có lợi cho công việc, giao thương và đi xa; chỉ cần cẩn trọng khi đi gần sông nước và giữ hòa khí trong nhà." },
  "Thái Bạch": { hanh: "Kim", muc: "luu-y", nhanMuc: "Cần thận trọng", moTa: "Thường nhắc giữ chặt chi tiêu, tránh đầu tư mạo hiểm và thận trọng giấy tờ tài chính." },
  "Thái Dương": { hanh: "Hỏa", muc: "tot", nhanMuc: "Rất thuận", moTa: "Dân gian xem là sao sáng: thuận cho học hành, thăng tiến và mở rộng công việc." },
  "Vân Hớn": { hanh: "Hỏa", muc: "trung-binh", nhanMuc: "Trung bình", moTa: "Bình hòa, nên kiềm chế nóng nảy, tránh va chạm lời nói và giữ điều độ sinh hoạt." },
  "Kế Đô": { hanh: "Thổ", muc: "luu-y", nhanMuc: "Cần thận trọng", moTa: "Nhắc giữ tâm lý bình tĩnh, tránh tự ti hay ôm đồm chuyện buồn; hợp dồn sức vào việc quen thuộc." },
  "Thái Âm": { hanh: "Thủy", muc: "tot", nhanMuc: "Thuận lợi", moTa: "Hài hòa cho gia đạo, đất đai và tích lũy; có lợi cho nữ giới nhiều hơn, công việc đi vào nề nếp." },
  "Mộc Đức": { hanh: "Mộc", muc: "tot", nhanMuc: "Rất thuận", moTa: "Thiên về hòa thuận, gặp người giúp đỡ và nhiều tin vui trong gia đình, công việc." },
};

const SAO_NAM: readonly string[] = ["Mộc Đức", "La Hầu", "Thổ Tú", "Thủy Diệu", "Thái Bạch", "Thái Dương", "Vân Hớn", "Kế Đô", "Thái Âm"];
const SAO_NU: readonly string[] = ["Thủy Diệu", "Kế Đô", "Vân Hớn", "Mộc Đức", "Thái Âm", "Thổ Tú", "La Hầu", "Thái Dương", "Thái Bạch"];

const NIEN_HAN_DS: readonly ThongTinNienHan[] = [
  { ten: "Huỳnh Tuyền", muc: "luu-y", moTa: "Lưu ý sức khỏe, ngủ nghỉ điều độ, tránh lao lực và không bảo lãnh tài chính." },
  { ten: "Tam Kheo", muc: "luu-y", moTa: "Chú ý xương khớp, tay chân, đi đứng cẩn thận và giữ mắt nghỉ ngơi hợp lý." },
  { ten: "Ngũ Mộ", muc: "luu-y", moTa: "Thận trọng khi mua bán đồ giá trị, kiểm kỹ nguồn gốc hàng hóa và hóa đơn." },
  { ten: "Thiên Tinh", muc: "luu-y", moTa: "Giữ tiêu hóa ổn định, ăn uống vệ sinh và cẩn thận lời nói nơi công sở." },
  { ten: "Tán Tận", muc: "luu-y", moTa: "Không mang nhiều tiền bạc khi đi xa, tránh thức khuya và sinh hoạt thất thường." },
  { ten: "Thiên La", muc: "binh-hoa", moTa: "Tâm dễ lo nghĩ vẩn vơ; giữ sinh hoạt đều đặn, chia sẻ với người thân sẽ nhẹ nhàng hơn." },
  { ten: "Địa Võng", muc: "binh-hoa", moTa: "Cẩn trọng giấy tờ giao dịch, giữ chữ tín và hạn chế đi tối một mình." },
  { ten: "Diêm Vương", muc: "binh-hoa", moTa: "Với người khỏe mạnh thường khá thuận đường tài chính; người có bệnh nền nên khám định kỳ." },
];

const HOANG_OC_DS: readonly ThongTinHoangOc[] = [
  { cung: "Nhất Cát", tot: true, moTa: "Làm nhà dễ an cư, mọi việc thuận bề ổn định." },
  { cung: "Nhì Nghi", tot: true, moTa: "Nhà cửa hưng vượng, gia đạo êm ấm." },
  { cung: "Tam Địa Sát", tot: false, moTa: "Dân gian kiêng khởi công vì dễ vướng trục trặc sức khỏe." },
  { cung: "Tứ Tấn Tài", tot: true, moTa: "Thuận cho xây dựng, gia tăng tích lũy." },
  { cung: "Ngũ Thọ Tử", tot: false, moTa: "Dân gian tránh làm nhà vì lo chia rẽ, bất hòa." },
  { cung: "Lục Hoang Ốc", tot: false, moTa: "Dân gian ngại động thổ vì dễ hao tổn công sức, khó thành." },
];

export function saoCuuDieu(tuoiMu: number, gioiTinh: "nam" | "nu"): ThongTinSaoHan | null {
  if (tuoiMu < 10) return null;
  const r = mod(tuoiMu, 9);
  const ten = gioiTinh === "nam" ? SAO_NAM[r] : SAO_NU[r];
  return { ten, ...CUU_DIEU[ten] };
}

export function tinhNienHan(tuoiMu: number, gioiTinh: "nam" | "nu"): ThongTinNienHan | null {
  if (tuoiMu < 10) return null;
  const chuc = Math.floor(tuoiMu / 10);
  const donVi = tuoiMu % 10;
  const buoc = chuc - 1 + donVi;
  const idx = gioiTinh === "nam" ? mod(buoc, 8) : mod(4 - buoc, 8);
  return NIEN_HAN_DS[idx];
}

export function tinhThaiTue(chiSinhIdx: number, chiXemIdx: number): ThongTinThaiTue {
  const diff = mod(chiXemIdx - chiSinhIdx, 12);
  if (diff === 0) return { pham: true, loai: "Trực Thái Tuế", moTa: "Năm bản mệnh trùng địa chi năm sinh: nhiều chuyển biến, nên thận trọng trước quyết định lớn." };
  if (diff === 6) return { pham: true, loai: "Xung Thái Tuế", moTa: "Địa chi năm xung trực diện với tuổi: dễ có thay đổi chỗ ở, công việc hoặc lịch trình." };
  if (chiXemIdx === mod(7 - chiSinhIdx, 12)) return { pham: true, loai: "Hại Thái Tuế", moTa: "Dễ phát sinh hiểu lầm trong giao tiếp, cần rõ ràng trong thỏa thuận." };
  const phaChi = mod(chiSinhIdx + (chiSinhIdx % 2 === 0 ? 9 : 3), 12);
  if (chiXemIdx === phaChi) return { pham: true, loai: "Phá Thái Tuế", moTa: "Dễ có sự xáo trộn nhỏ trong kế hoạch hoặc đồ đạc, chi tiêu phát sinh." };
  // Hình (Tý-Mão; Dần-Tỵ-Thân; Sửu-Tuất-Mùi; Thìn-Thìn/Ngọ-Ngọ/Dậu-Dậu/Hợi-Hợi)
  const hinhCap =
    (chiSinhIdx === 0 && chiXemIdx === 3) || (chiSinhIdx === 3 && chiXemIdx === 0) ||
    ([2, 5, 8].includes(chiSinhIdx) && [2, 5, 8].includes(chiXemIdx) && chiSinhIdx !== chiXemIdx) ||
    ([1, 7, 10].includes(chiSinhIdx) && [1, 7, 10].includes(chiXemIdx) && chiSinhIdx !== chiXemIdx);
  if (hinhCap) return { pham: true, loai: "Hình Thái Tuế", moTa: "Dễ gặp áp lực quy trình, giấy tờ hoặc tự tạo căng thẳng cho bản thân." };
  return { pham: false, loai: "Không phạm Thái Tuế", moTa: "Địa chi năm xem không xung khắc với Thái Tuế năm sinh." };
}

export function tinhKimLau(tuoiMu: number): ThongTinKimLau {
  if (tuoiMu <= 0) return { pham: false, loai: "Chưa xét", moTa: "Tuổi mụ chưa đủ 1." };
  const du = tuoiMu % 9 || 9;
  if (du === 1) return { pham: true, loai: "Kim Lâu Thân", moTa: "Dân gian tránh đứng tên làm nhà hoặc cưới hỏi lớn vì e bất lợi cho bản thân." };
  if (du === 3) return { pham: true, loai: "Kim Lâu Thê", moTa: "Dân gian thường tránh việc trọng đại liên quan gia đạo, vợ chồng." };
  if (du === 6) return { pham: true, loai: "Kim Lâu Tử", moTa: "Dân gian kiêng vì lo ngại ảnh hưởng đến con cái." };
  if (du === 8) return { pham: true, loai: "Kim Lâu Súc", moTa: "Dân gian kiêng vì ngại hao tán tài sản, vật nuôi hoặc công việc làm ăn." };
  return { pham: false, loai: "Không phạm Kim Lâu", moTa: "Tuổi mụ chia 9 không rơi vào cung 1, 3, 6, 8." };
}

export function tinhHoangOc(tuoiMu: number): ThongTinHoangOc | null {
  if (tuoiMu < 10) return null;
  const buoc = Math.floor(tuoiMu / 10) - 1 + (tuoiMu % 10);
  return HOANG_OC_DS[mod(buoc, 6)];
}

export function tinhTamTai(chiSinhIdx: number, chiXemIdx: number): ThongTinTamTai {
  const nhom = mod(chiSinhIdx, 4);
  // 0: Thân Tý Thìn -> kỵ Dần Mão Thìn (2,3,4)
  // 1: Dậu Sửu Tỵ -> kỵ Hợi Tý Sửu (11,0,1)
  // 2: Dần Ngọ Tuất -> kỵ Thân Dậu Tuất (8,9,10)
  // 3: Hợi Mão Mùi -> kỵ Tỵ Ngọ Mùi (5,6,7)
  const bang: Record<number, readonly [number, number, number]> = {
    0: [2, 3, 4],
    1: [11, 0, 1],
    2: [8, 9, 10],
    3: [5, 6, 7],
  };
  const bo = bang[nhom];
  const baNam: readonly [string, string, string] = [DIA_CHI[bo[0]], DIA_CHI[bo[1]], DIA_CHI[bo[2]]];
  const pos = bo.indexOf(chiXemIdx);
  if (pos >= 0) {
    return {
      pham: true,
      namThu: pos + 1,
      baNam,
      moTa: `Đang ở năm thứ ${pos + 1} của hạn Tam Tai (${baNam.join(", ")}); dân gian thường hạn chế khởi sự mạo hiểm.`,
    };
  }
  return {
    pham: false,
    baNam,
    moTa: `Không phạm Tam Tai (nhóm tuổi này chỉ gặp Tam Tai vào các năm ${baNam.join(", ")}).`,
  };
}

export function goiYTuoiXongDat(namSinhAm: number, namXem: number): TuoiXongDat[] {
  const ccChu = yearCanChi(namSinhAm);
  const canChu = chiSoCan(ccChu.can);
  const chiChu = chiSoChi(ccChu.chi);
  const naChu = nguHanhNapAm(canChu, chiChu);

  const ccNam = yearCanChi(namXem);
  const canNam = chiSoCan(ccNam.can);
  const chiNam = chiSoChi(ccNam.chi);

  const ds: TuoiXongDat[] = [];
  for (let y = namXem - 72; y <= namXem - 18; y++) {
    const cc = yearCanChi(y);
    const can = chiSoCan(cc.can);
    const chi = chiSoChi(cc.chi);
    const na = nguHanhNapAm(can, chi);

    // Loại xung hoặc hại với gia chủ hoặc năm xem
    if (mod(chi - chiChu, 12) === 6 || mod(7 - chiChu, 12) === chi) continue;
    if (mod(chi - chiNam, 12) === 6 || mod(7 - chiNam, 12) === chi) continue;

    let diem = 0;
    const lyDo: string[] = [];

    if (mod(1 - chiChu, 12) === chi) { diem += 3; lyDo.push(`Lục hợp với tuổi ${ccChu.chi}`); }
    else if (mod(chi - chiChu, 12) === 4 || mod(chi - chiChu, 12) === 8) { diem += 2; lyDo.push(`Tam hợp với tuổi ${ccChu.chi}`); }

    if (mod(1 - chiNam, 12) === chi) { diem += 3; lyDo.push(`Lục hợp với năm ${ccNam.chi}`); }
    else if (mod(chi - chiNam, 12) === 4 || mod(chi - chiNam, 12) === 8) { diem += 2; lyDo.push(`Tam hợp với năm ${ccNam.chi}`); }

    const qhNa = tuongSinhTuongKhac(na.hanh, naChu.hanh);
    if (qhNa === "tuong_sinh") {
      diem += nguHanhSinhRa(na.hanh) === naChu.hanh ? 3 : 2;
      lyDo.push(`Nạp âm ${na.ten} (${na.hanh}) tương sinh với mệnh ${naChu.hanh}`);
    } else if (qhNa === "tuong_hoa") {
      diem += 1;
      lyDo.push(`Cùng hành ${na.hanh}`);
    }

    if (mod(can + 5, 10) === canChu || mod(can + 5, 10) === canNam) {
      diem += 1;
      lyDo.push("Thiên can tương hợp");
    }

    if (diem >= 4) {
      ds.push({
        namSinh: y,
        canChi: cc.label,
        han: `${CAN_HAN[cc.can] || ""}${CHI_HAN[cc.chi] || ""}`,
        napAm: na.ten,
        hanh: na.hanh,
        diem,
        lyDo: lyDo.join("; "),
      });
    }
  }

  ds.sort((a, b) => b.diem - a.diem || b.namSinh - a.namSinh);
  // Giữ tối đa 1 tuổi đại diện cho mỗi cặp Can Chi (ưu tiên độ tuổi 25-55 gần đây)
  const daCo = new Set<string>();
  const loc: TuoiXongDat[] = [];
  for (const x of ds) {
    if (daCo.has(x.canChi)) continue;
    daCo.add(x.canChi);
    loc.push(x);
    if (loc.length >= 8) break;
  }
  return loc;
}

export function xemTuoiNhanh(namSinhAm: number, gioiTinh: "nam" | "nu", namXem: number): KetQuaXemTuoi {
  const ccSinh = yearCanChi(namSinhAm);
  const canSinh = chiSoCan(ccSinh.can);
  const chiSinh = chiSoChi(ccSinh.chi);
  const naSinh = nguHanhNapAm(canSinh, chiSinh);

  const ccNam = yearCanChi(namXem);
  const naNam = nguHanhNapAm(chiSoCan(ccNam.can), chiSoChi(ccNam.chi));
  const tuoiMu = namXem - namSinhAm + 1;

  return {
    namSinhAm,
    gioiTinh,
    namXem,
    tuoiMu,
    canChiSinh: ccSinh.label,
    hanSinh: hanCanChi(ccSinh),
    conGiap: conGiapOfYear(namSinhAm),
    napAmSinh: {
      ten: naSinh.ten,
      hanh: naSinh.hanh,
      hanhHan: HANH_HAN[naSinh.hanh] || "",
      sinh: nguHanhSinhRa(naSinh.hanh),
      khac: nguHanhKhacDuoc(naSinh.hanh),
    },
    canChiNamXem: ccNam.label,
    napAmNamXem: { ten: naNam.ten, hanh: naNam.hanh },
    saoChieu: saoCuuDieu(tuoiMu, gioiTinh),
    nienHan: tinhNienHan(tuoiMu, gioiTinh),
    thaiTue: tinhThaiTue(chiSinh, chiSoChi(ccNam.chi)),
    kimLau: tinhKimLau(tuoiMu),
    hoangOc: tinhHoangOc(tuoiMu),
    tamTai: tinhTamTai(chiSinh, chiSoChi(ccNam.chi)),
    xongDat: goiYTuoiXongDat(namSinhAm, namXem),
  };
}

export function thienCanHanh(can: string): string {
  const i = THIEN_CAN.indexOf(can);
  return i >= 0 ? CAN_NGU_HANH[i] : "";
}
