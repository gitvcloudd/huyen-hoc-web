import { pyRound, THE_KHONG_UNG_HO } from "./dac-trung.ts";
import type { DacTrungBatTu, GoiBatTu, KetQuaKhopBatTu, UngVienBatTu } from "./types.ts";

export const TT_SLUG: Record<string, string> = {
  "Tỷ Kiên": "TY_KIEN",
  "Kiếp Tài": "KIEP_TAI",
  "Thực Thần": "THUC_THAN",
  "Thương Quan": "THUONG_QUAN",
  "Thiên Tài": "THIEN_TAI",
  "Chính Tài": "CHINH_TAI",
  "Thất Sát": "THAT_SAT",
  "Chính Quan": "CHINH_QUAN",
  "Thiên Ấn": "THIEN_AN",
  "Chính Ấn": "CHINH_AN",
};

const HANH_SLUG: Record<string, string> = {
  Mộc: "MOC", Hỏa: "HOA", Thổ: "THO", Kim: "KIM", Thủy: "THUY",
};

const CAP_TRU_MAP: Record<string, string> = {
  "Năm - Tháng": "NAM_THANG",
  "Năm - Ngày": "NAM_NGAY",
  "Năm - Giờ": "NAM_GIO",
  "Tháng - Ngày": "THANG_NGAY",
  "Tháng - Giờ": "THANG_GIO",
  "Ngày - Giờ": "NGAY_GIO",
};

const CAP_TRU_PILLARS: Record<string, [number, number, string, string]> = {
  NAM_THANG: [0, 1, "năm", "tháng"],
  NAM_NGAY: [0, 2, "năm", "ngày"],
  NAM_GIO: [0, 3, "năm", "giờ"],
  THANG_NGAY: [1, 2, "tháng", "ngày"],
  THANG_GIO: [1, 3, "tháng", "giờ"],
  NGAY_GIO: [2, 3, "ngày", "giờ"],
};

const SAO_VI_TRI_TRU: Record<string, number> = { năm: 0, tháng: 1, ngày: 2, giờ: 3 };

const NHOM_SAO_CHUC_MANG: Record<string, "ty_kiep" | "thuc_thuong" | "tai" | "quan_sat" | "an"> = {
  "Tỷ Kiên": "ty_kiep",
  "Kiếp Tài": "ty_kiep",
  "Thực Thần": "thuc_thuong",
  "Thương Quan": "thuc_thuong",
  "Thiên Tài": "tai",
  "Chính Tài": "tai",
  "Thất Sát": "quan_sat",
  "Chính Quan": "quan_sat",
  "Thiên Ấn": "an",
  "Chính Ấn": "an",
};

function demNhomThapThan(dt: DacTrungBatTu) {
  const keys = ["ty_kiep", "thuc_thuong", "tai", "quan_sat", "an"] as const;
  const lo: Record<string, number> = Object.fromEntries(keys.map((k) => [k, 0]));
  const tang: Record<string, number> = Object.fromEntries(keys.map((k) => [k, 0]));
  const tong: Record<string, number> = Object.fromEntries(keys.map((k) => [k, 0]));
  const ct: Record<string, number> = Object.fromEntries(Object.values(TT_SLUG).map((k) => [k, 0]));

  for (const tru of dt.tu_tru) {
    const ttCan = tru.thap_than_can || "";
    const nhom = NHOM_SAO_CHUC_MANG[ttCan];
    if (nhom) {
      lo[nhom] += 1;
      tong[nhom] += 1;
    }
    if (TT_SLUG[ttCan]) ct[TT_SLUG[ttCan]] += 1;
    for (const tc of tru.tang_can || []) {
      const ttTc = tc.thap_than || "";
      const nhomTc = NHOM_SAO_CHUC_MANG[ttTc];
      if (nhomTc) {
        tang[nhomTc] += 1;
        tong[nhomTc] += 1;
      }
      if (TT_SLUG[ttTc]) ct[TT_SLUG[ttTc]] += 1;
    }
  }
  return { lo, tang, tong, ct };
}

function canCuNhom(dt: DacTrungBatTu, nhomMucTieu: Set<string>): string {
  const chips: string[] = [];
  const seen = new Set<string>();
  const addChip = (c: string) => {
    if (!seen.has(c)) {
      seen.add(c);
      chips.push(c);
    }
  };
  for (const tru of dt.tu_tru) {
    const vi = tru.ten.toLowerCase();
    const ttCan = tru.thap_than_can || "";
    if (NHOM_SAO_CHUC_MANG[ttCan] && nhomMucTieu.has(NHOM_SAO_CHUC_MANG[ttCan])) {
      addChip(`${tru.can} ${vi}`);
    }
    for (const tc of tru.tang_can || []) {
      const ttTc = tc.thap_than || "";
      if (NHOM_SAO_CHUC_MANG[ttTc] && nhomMucTieu.has(NHOM_SAO_CHUC_MANG[ttTc])) {
        addChip(`${tc.can} trong ${tru.chi} ${vi}`);
        break;
      }
    }
  }
  if (!chips.length) return `${dt.nhat_chu.can} ngày; ${dt.nguyet_lenh.chi} tháng`;
  return chips.slice(0, 4).join("; ");
}

export function khopLaSo(dt: DacTrungBatTu, goi: GoiBatTu): KetQuaKhopBatTu {
  const tuTru = dt.tu_tru;
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const nh = dt.ngu_hanh;
  const luc = nh.luc;
  const { lo, tong, ct } = demNhomThapThan(dt);
  const canhTheoChuong = goi.hangSo.CANH_THEO_CHUONG;
  const coQuanMap = goi.hangSo.TEN_HANH_CO_QUAN;
  const thoiQuenMap = goi.hangSo.TEN_HANH_THOI_QUEN;

  const ccCoBan = `${nc.can} ngày; ${nl.chi} tháng`;
  const ccTuTru = `${tuTru[0].can} năm; ${tuTru[1].chi} tháng; ${tuTru[2].can} ngày; ${tuTru[3].can} giờ`;

  const ungVien: UngVienBatTu[] = [];

  const them = (
    itemId: string,
    canCu: string,
    dieuKien: string,
    opts: { diem: number; chuongOverride?: number; mucOverride?: string; maThe?: string | null; batBuoc?: boolean },
  ) => {
    const y = goi.yLuan[itemId];
    if (!y || y.soat?.trung_thanh !== "dat") return;
    const chuong = opts.chuongOverride ?? (y.chuong || 1);
    const mucTen = opts.mucOverride ?? (y.muc_ten || "Mệnh cục và Nhật chủ");
    ungVien.push({
      id: itemId,
      y,
      chuong,
      muc_ten: mucTen,
      chu_de: y.chu_de || "tong_quan",
      cuc: y.cuc || "trung",
      muc: y.muc || 2,
      xung_ho: y.xung_ho || "ban",
      do_chac: y.do_chac || "nói kèm điều kiện",
      can_cu: canCu,
      dieu_kien: dieuKien,
      canh: canhTheoChuong[String(chuong)] || "Nếp sống hằng ngày",
      diem: opts.diem,
      ma_the: opts.maThe !== undefined ? opts.maThe : (y.ma_the ?? null),
      bat_buoc: Boolean(opts.batBuoc),
      doi_lap_kem: null,
      da_xu_ly_mau_thuan: false,
    });
  };

  // 1. Đoạn lõi Nhật chủ × Nguyệt lệnh
  them(dt.ma_nhom_loi, ccCoBan, `Nhật chủ ${nc.can} (${nc.hanh}), tháng ${nl.chi} (${nl.mua})`, {
    diem: 100.0,
    chuongOverride: 1,
    mucOverride: "Mệnh cục và Nhật chủ",
    batBuoc: true,
  });

  // 2. Độ mạnh thân & Ngũ hành
  them(`BT.MANH.THAN.${nh.nac_than}`, ccCoBan, `Cân bằng Nhật chủ và lực tháng (${nh.nhan_than_may || "cân bằng"})`, {
    diem: 22.0,
    batBuoc: true,
  });

  const hanhTroi = nh.hanh_troi || "";
  if (HANH_SLUG[hanhTroi]) {
    them(`BT.MANH.TROI.${HANH_SLUG[hanhTroi]}`, ccTuTru, `Hành ${hanhTroi} chiếm tỷ trọng cao nhất (${pyRound((luc[hanhTroi] || 0) * 100)}%)`, {
      diem: 18.0,
    });
  }
  const yeuKhuyet = nh.hanh_yeu_khuyet || [];
  yeuKhuyet.slice(0, 2).forEach((hYk, idxYk) => {
    if (HANH_SLUG[hYk]) {
      them(`BT.MANH.KHUYET.${HANH_SLUG[hYk]}`, ccTuTru, `Hành ${hYk} trong cục ít (${pyRound((luc[hYk] || 0) * 100)}%)`, {
        diem: 16.0 - idxYk,
      });
    }
  });

  // Chương 7: Sức khỏe
  const giaTriLuc = (["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"] as const).map((h) => Number(luc[h] || 0));
  const canBangSk = Math.max(...giaTriLuc) < 0.28 && Math.min(...giaTriLuc) >= 0.12;
  if (canBangSk) {
    them("BT.SK.CAN_BANG", ccTuTru, "Ngũ hành phân bổ tương đối đều trong nguyên cục (SK-01)", { diem: 24.0, batBuoc: true });
  } else {
    if (HANH_SLUG[hanhTroi] && Number(luc[hanhTroi] || 0) >= 0.27) {
      them(`BT.SK.VUONG.${HANH_SLUG[hanhTroi]}`, ccTuTru, `Hành ${hanhTroi} tập trung mạnh (${pyRound((luc[hanhTroi] || 0) * 100)}%)`, {
        diem: 22.0,
        batBuoc: true,
      });
    }
    yeuKhuyet.slice(0, 2).forEach((hYk, idxSk) => {
      if (HANH_SLUG[hYk] && Number(luc[hYk] || 0) <= 0.12) {
        them(`BT.SK.YEU.${HANH_SLUG[hYk]}`, ccTuTru, `Hành ${hYk} mỏng (${pyRound((luc[hYk] || 0) * 100)}%)`, {
          diem: 20.0 - idxSk,
          batBuoc: idxSk === 0,
        });
      }
    });
  }
  if ((Number(luc["Kim"] || 0) >= 0.24 && Number(luc["Mộc"] || 0) >= 0.24) || (Number(luc["Thủy"] || 0) >= 0.24 && Number(luc["Hỏa"] || 0) >= 0.24)) {
    them("BT.SK.CHIEN", ccTuTru, "Hai hành đối lập cùng có lực mạnh trong cục (SK-02)", { diem: 18.0 });
  }
  if (Number(luc["Thổ"] || 0) >= 0.34) {
    them("BT.SK.THO_LECH", ccTuTru, `Tỷ trọng Thổ chênh lệch (${pyRound((luc["Thổ"] || 0) * 100)}%, SK-06)`, { diem: 17.0 });
  }

  // 3. Thập thần lộ can
  const ttLo = dt.thap_than_lo;
  if (TT_SLUG[ttLo.nam]) {
    them(`BT.TT.LO.NAM.${TT_SLUG[ttLo.nam]}`, `${tuTru[0].can} năm`, `Can Năm ${tuTru[0].can} là ${ttLo.nam}`, { diem: 19.0, batBuoc: true });
  }
  if (TT_SLUG[ttLo.thang]) {
    them(`BT.TT.LO.THANG.${TT_SLUG[ttLo.thang]}`, `${tuTru[1].can} tháng`, `Can Tháng ${tuTru[1].can} là ${ttLo.thang}`, { diem: 21.0, batBuoc: true });
  }
  if (TT_SLUG[ttLo.gio]) {
    them(`BT.TT.LO.GIO.${TT_SLUG[ttLo.gio]}`, `${tuTru[3].can} giờ`, `Can Giờ ${tuTru[3].can} là ${ttLo.gio}`, { diem: 17.0 });
  }

  // 4. 12 mã thẻ tính cách máy
  for (const maRaw of nh.the_tinh_cach_may || []) {
    if (THE_KHONG_UNG_HO.has(maRaw)) continue;
    const maId = maRaw === "TT-04?" ? "BT.TT.THE.TT-04Q" : `BT.TT.THE.${maRaw}`;
    const nhanHienThi = maRaw === "TT-04?" ? "TT-04" : maRaw;
    them(maId, `${nc.can} ngày; ${tuTru[1].can} tháng (${nhanHienThi})`, `Tổ hợp tính cách ${maRaw}`, {
      diem: 20.0,
      maThe: nhanHienThi,
      batBuoc: true,
    });
  }

  // 5. Học tập (Ch 1), Nghề nghiệp (Ch 3), Tài chính (Ch 4), Nguyên tắc (Ch 9)
  if (tong.quan_sat >= 1 && tong.an >= 1) {
    them("BT.TT.HV.QUAN_AN", canCuNhom(dt, new Set(["quan_sat", "an"])), "Có Quan Sát và Ấn trong nguyên cục (HV-01)", { diem: 14.0 });
  }
  if (tong.thuc_thuong >= 2 || lo.thuc_thuong >= 1) {
    them("BT.TT.HV.THUC_THUONG", canCuNhom(dt, new Set(["thuc_thuong"])), "Thực Thương hiện rõ trong cục (HV-07)", { diem: 13.5 });
  }
  if (tong.an >= 1 && tong.thuc_thuong >= 1) {
    them("BT.TT.HV.AN_THUONG", canCuNhom(dt, new Set(["an", "thuc_thuong"])), "Ấn và Thực Thương cùng có lực (HV-06)", { diem: 13.0 });
  }
  if (lo.tai >= 1 && lo.an >= 1) {
    them("BT.TT.HV.TAI_PHA_AN", canCuNhom(dt, new Set(["tai", "an"])), "Tài và Ấn cùng lộ trên thiên can (HV-08)", { diem: 12.5 });
  }
  if (tong.ty_kiep >= 3) {
    them("BT.TT.HV.TY_KIEP", canCuNhom(dt, new Set(["ty_kiep"])), "Tỷ Kiếp nhiều trong nguyên cục (HV-09)", { diem: 12.0 });
  }
  if (Number(luc["Kim"] || 0) + Number(luc["Thủy"] || 0) >= 0.48) {
    them("BT.TT.HV.LY_KY", ccTuTru, "Tỷ trọng Kim Thủy cao trong cục (HV-10)", { diem: 11.0 });
  } else if (Number(luc["Mộc"] || 0) + Number(luc["Hỏa"] || 0) >= 0.48) {
    them("BT.TT.HV.VAN_NGON", ccTuTru, "Tỷ trọng Mộc Hỏa cao trong cục (HV-10)", { diem: 11.0 });
  }

  if (tong.thuc_thuong >= 2) {
    them("BT.TT.NG.CHUYEN_MON", canCuNhom(dt, new Set(["thuc_thuong"])), "Thực Thương có lực tạo hướng chuyên môn (NG-05)", { diem: 18.0 });
  }
  if (tong.tai >= 1 && (tong.thuc_thuong >= 1 || tong.an >= 1)) {
    them("BT.TT.NG.KINH_DOANH", canCuNhom(dt, new Set(["tai", "thuc_thuong"])), "Tài phối Thực Thương hoặc Ấn (NG-02)", { diem: 17.0 });
  }
  if (tong.quan_sat >= 1 && tong.an >= 1) {
    them("BT.TT.NG.TO_CHUC", canCuNhom(dt, new Set(["quan_sat", "an"])), "Quan Sát kết hợp Ấn (NG-07)", { diem: 17.5 });
  }
  if (ct.THUC_THAN >= 1 && tong.an >= 1) {
    them("BT.TT.NG.GIANG_DAY", canCuNhom(dt, new Set(["thuc_thuong", "an"])), "Thực Thần phối Ấn (NG-10)", { diem: 15.0 });
  }
  if (tong.quan_sat >= 2 && (tong.thuc_thuong >= 1 || tong.ty_kiep >= 2)) {
    them("BT.TT.NG.KY_LUAT", canCuNhom(dt, new Set(["quan_sat", "ty_kiep"])), "Quan Sát đi cùng chế hóa hoặc Tỷ Kiếp (NG-09)", { diem: 15.5 });
  }
  if (tong.ty_kiep >= 3) {
    them("BT.TT.NG.TU_DO", canCuNhom(dt, new Set(["ty_kiep"])), "Tỷ Kiếp nhiều chuộng tự chủ (NG-04)", { diem: 14.5 });
  }

  if (tong.tai === 0) {
    them("BT.TT.TI.KHONG_TAI", ccTuTru, "Nguyên cục không có Tài lộ rõ hay tàng rõ", { diem: 21.0, batBuoc: true });
  } else {
    if (tong.thuc_thuong >= 1) {
      them("BT.TT.TI.THUC_SINH_TAI", canCuNhom(dt, new Set(["thuc_thuong", "tai"])), "Thực Thương và Tài cùng hiện diện (TI-04)", { diem: 19.0 });
    }
    if (tong.quan_sat >= 1) {
      them("BT.TT.TI.TAI_QUAN", canCuNhom(dt, new Set(["tai", "quan_sat"])), "Tài và Quan Sát cùng có trong cục (TI-01)", { diem: 18.5 });
    }
    if (lo.tai === 0 && tong.tai >= 1) {
      them("BT.TT.TI.TAI_AN", canCuNhom(dt, new Set(["tai"])), "Tài tàng trong địa chi, không lộ thiên can (TI-06)", { diem: 19.5 });
    }
    if (tong.ty_kiep >= 2) {
      them("BT.TT.TI.TY_KIEP_TRANH", canCuNhom(dt, new Set(["ty_kiep", "tai"])), "Tỷ Kiếp nhiều cùng gặp Tài (TI-13)", { diem: 17.5 });
    }
    if (tong.tai >= 2 && tong.an >= 1) {
      them("BT.TT.TI.TAI_PHA_AN_CHI", canCuNhom(dt, new Set(["tai", "an"])), "Tài nhiều gặp Ấn (TI-15)", { diem: 16.5 });
    }
  }

  if (tong.quan_sat >= 1 && (tong.an >= 1 || tong.thuc_thuong >= 1)) {
    them("BT.TT.NT.QUAN_AN_GIAY_TO", canCuNhom(dt, new Set(["quan_sat", "an"])), "Quan Sát có Ấn hoặc Thực kèm theo (PL-03)", { diem: 16.0 });
  }
  if (tong.quan_sat >= 3 || (tong.quan_sat >= 1 && tong.an === 0)) {
    them("BT.TT.NT.CANH_BAO_QUAN_SAT", canCuNhom(dt, new Set(["quan_sat"])), "Quan Sát mạnh hoặc thiếu lớp Ấn đệm (PL-01)", { diem: 15.0 });
  }
  if (tong.ty_kiep >= 2 && tong.tai >= 1) {
    them("BT.TT.NT.THOA_THUAN_TIEN", canCuNhom(dt, new Set(["ty_kiep", "tai"])), "Tỷ Kiếp đối diện Tài (PL-02)", { diem: 15.5 });
  }
  if (tong.thuc_thuong >= 2) {
    them("BT.TT.NT.THUC_THUONG_TRACH_NHIEM", canCuNhom(dt, new Set(["thuc_thuong"])), "Thực Thương nổi bật đề cao chất lượng tay nghề", { diem: 13.5 });
  }

  // 6. Quan hệ nguyên cục
  let coXungPhanNgamHinh = false;
  const qhNoiBat: [string, string, string][] = [];
  for (const nhomQh of dt.quan_he_nguyen_cuc || []) {
    const cap = CAP_TRU_MAP[nhomQh.giua || ""];
    if (!cap) continue;
    const [p1, p2, v1, v2] = CAP_TRU_PILLARS[cap];
    for (const detail of nhomQh.chi_tiet || []) {
      const dlLow = detail.toLowerCase();
      const isCanQh = dlLow.includes("thiên can") || dlLow.includes("ngũ hợp");
      const ccQh = isCanQh
        ? `${detail}; ${tuTru[p1].can} ${v1}; ${tuTru[p2].can} ${v2}`
        : `${detail}; ${tuTru[p1].chi} ${v1}; ${tuTru[p2].chi} ${v2}`;
      qhNoiBat.push([nhomQh.giua, detail, ccQh]);
      if (isCanQh && dlLow.includes("hợp")) {
        them(`BT.QH.CAN.HOP.${cap}`, ccQh, detail, { diem: 18.0 });
      } else if (isCanQh && dlLow.includes("xung")) {
        them(`BT.QH.CAN.XUNG.${cap}`, ccQh, detail, { diem: 18.5 });
        coXungPhanNgamHinh = true;
      } else if (dlLow.includes("phản ngâm")) {
        them("BT.QH.PHAN_NGAM", ccQh, detail, { diem: 20.0 });
        coXungPhanNgamHinh = true;
      } else if (dlLow.includes("lục xung") || (dlLow.includes("xung") && !dlLow.includes("thiên can"))) {
        them(`BT.QH.CHI.XUNG.${cap}`, ccQh, detail, { diem: 19.0 });
        coXungPhanNgamHinh = true;
      } else if (dlLow.includes("tự hình")) {
        them("BT.QH.TU_HINH", ccQh, detail, { diem: 16.5 });
        coXungPhanNgamHinh = true;
      } else if (dlLow.includes("tam hình") || dlLow.includes("tương hình") || dlLow.includes("lục hại") || dlLow.includes("tương hại") || dlLow.includes("phá")) {
        them(`BT.QH.CHI.HHP.${cap}`, ccQh, detail, { diem: 16.0 });
        if (dlLow.includes("tý") && dlLow.includes("mão") && dlLow.includes("hình")) them("BT.QH.TAM_HINH", ccQh, detail, { diem: 17.5 });
        coXungPhanNgamHinh = true;
      } else if (dlLow.includes("phục ngâm")) {
        them("BT.QH.PHUC_NGAM", ccQh, detail, { diem: 17.0 });
      } else if (dlLow.includes("hợp")) {
        them(`BT.QH.CHI.HOP.${cap}`, ccQh, detail, { diem: 17.0 });
      }
    }
  }

  for (const toHop of dt.to_hop_ba_chu || []) {
    const thLow = toHop.toLowerCase();
    if (thLow.includes("tam hợp") || thLow.includes("tam hội")) {
      them("BT.QH.TAM_HOP", `${toHop}; ${ccCoBan}`, toHop, { diem: 18.0 });
    }
    if (thLow.includes("tam hình")) {
      them("BT.QH.TAM_HINH", `${toHop}; ${ccCoBan}`, toHop, { diem: 17.5 });
      coXungPhanNgamHinh = true;
    }
  }
  if (!coXungPhanNgamHinh) {
    them("BT.QH.AN_TINH", ccTuTru, "Bốn trụ không có xung mạnh hay tam hình", { diem: 13.0 });
  }

  // 7. Lục thân
  const lt = dt.luc_than;
  const ngayChi = tuTru[2].chi;
  const cungPnTt = tuTru[2].tang_can?.[0]?.thap_than || "";
  if (TT_SLUG[cungPnTt]) {
    them(`BT.LT.CUNG.${TT_SLUG[cungPnTt]}`, `${ngayChi} ngày`, `Bản khí chi Ngày (${ngayChi}) là ${cungPnTt}`, {
      diem: 21.0,
      batBuoc: true,
    });
  }

  const saoVt = lt.sao_vi_tri || [];
  if (!saoVt.length) {
    them("BT.LT.SAO.AN", ccCoBan, "Sao phối ngẫu ẩn hoặc thưa trong nguyên cục", { diem: 18.0 });
  } else {
    const coTrongNgay = saoVt.some((v) => v[0] === "ngày");
    const coNamThang = saoVt.filter((v) => (v[0] === "năm" || v[0] === "tháng") && (v[1] === "can" || v[1] === "chi"));
    const coGio = saoVt.some((v) => v[0] === "giờ");
    if (coTrongNgay) {
      them("BT.LT.SAO.TRONG_CUNG", `${ngayChi} ngày`, "Sao phối ngẫu có mặt ngay tại trụ Ngày", { diem: 19.0 });
    }
    if (coNamThang.length) {
      const truTen = coNamThang[0][0];
      const pIdx = SAO_VI_TRI_TRU[truTen];
      const chuChip = coNamThang[0][1] === "can" ? tuTru[pIdx].can : tuTru[pIdx].chi;
      them("BT.LT.SAO.LO_NAM_THANG", `${chuChip} ${truTen}`, "Sao phối ngẫu lộ ở trụ Năm hoặc Tháng (TY-10)", { diem: 17.5 });
    }
    if (coGio && !coTrongNgay && !coNamThang.length) {
      them("BT.LT.SAO.LO_GIO", `${tuTru[3].can} giờ`, "Sao phối ngẫu tập trung ở trụ Giờ (TY-10)", { diem: 17.0 });
    }
  }

  for (const maHn of lt.goi_y_ma || []) {
    if (THE_KHONG_UNG_HO.has(maHn)) continue;
    them(`BT.LT.THE.${maHn}`, `${ngayChi} ngày; ${ccCoBan} (${maHn})`, `Tổ hợp quan hệ phối ngẫu ${maHn}`, {
      diem: 20.0,
      maThe: maHn,
      batBuoc: true,
    });
  }

  const namTt = ttLo.nam || "";
  if (namTt === "Chính Quan" || namTt === "Chính Ấn" || namTt === "Thiên Ấn" || namTt === "Thất Sát") {
    them("BT.LT.GD.AN_QUAN", `${tuTru[0].can} năm; ${tuTru[1].can} tháng`, "Trụ Năm có Quan hoặc Ấn (GD-01)", { diem: 14.0 });
  }
  if (
    ((namTt === "Chính Tài" || namTt === "Thiên Tài") && (ttLo.thang === "Tỷ Kiên" || ttLo.thang === "Kiếp Tài")) ||
    ((namTt === "Tỷ Kiên" || namTt === "Kiếp Tài") && (ttLo.thang === "Chính Tài" || ttLo.thang === "Thiên Tài"))
  ) {
    them("BT.LT.GD.TAI_PHA", `${tuTru[0].can} năm; ${tuTru[1].can} tháng`, "Trụ Năm - Tháng có Tài và Tỷ Kiếp đối nhau (AE-02)", { diem: 14.5 });
  }
  if (lo.ty_kiep >= 1 || ttLo.nam === "Kiếp Tài") {
    them("BT.LT.GD.TU_LAP", `${tuTru[0].can} năm`, "Xu hướng tự lập sớm (GD-03)", { diem: 12.5 });
  }
  them("BT.LT.GD.AN_TINH", `${tuTru[0].can} năm; ${tuTru[1].chi} tháng`, "Quan hệ gia đình giữ chừng mực", { diem: 11.0 });

  const gioCanTt = ttLo.gio || "";
  const gioChiTt = tuTru[3].tang_can?.[0]?.thap_than || "";
  const gioNhoms = new Set([NHOM_SAO_CHUC_MANG[gioCanTt], NHOM_SAO_CHUC_MANG[gioChiTt]].filter(Boolean));
  if (gioNhoms.has("thuc_thuong")) {
    them("BT.LT.CC.THUC_THUONG", `${tuTru[3].can} giờ; ${tuTru[3].chi} giờ`, "Trụ Giờ mang Thực Thương (CC2-03)", { diem: 18.0 });
  }
  if (gioNhoms.has("quan_sat")) {
    them("BT.LT.CC.QUAN_SAT", `${tuTru[3].can} giờ; ${tuTru[3].chi} giờ`, "Trụ Giờ mang Quan Sát (CC2-02)", { diem: 17.5 });
  }
  if (gioNhoms.has("an")) {
    them("BT.LT.CC.AN", `${tuTru[3].can} giờ; ${tuTru[3].chi} giờ`, "Trụ Giờ mang Ấn (CC2-01)", { diem: 17.0 });
  }
  if (gioNhoms.has("tai")) {
    them("BT.LT.CC.TAI", `${tuTru[3].can} giờ; ${tuTru[3].chi} giờ`, "Trụ Giờ mang Tài (CC2-01)", { diem: 16.5 });
  }
  if (gioNhoms.has("ty_kiep") || !gioNhoms.size) {
    them("BT.LT.CC.TY_KIEP", `${tuTru[3].can} giờ; ${tuTru[3].chi} giờ`, "Trụ Giờ mang Tỷ Kiếp hoặc thế tự chủ", { diem: 15.0 });
  }

  // 8. Thần sát & Môi trường
  const dmTb = dt.dich_ma.tu_binh || [];
  const dmMp = dt.dich_ma.manh_phai || [];
  const dmMap: Record<string, string> = { Năm: "BT.TS.DM.NAM", Tháng: "BT.TS.DM.THANG", Ngày: "BT.TS.DM.NGAY", Giờ: "BT.TS.DM.GIO" };
  const truIdxMap: Record<string, [number, string]> = { Năm: [0, "năm"], Tháng: [1, "tháng"], Ngày: [2, "ngày"], Giờ: [3, "giờ"] };
  if (dmTb.length) {
    for (const tDm of dmTb.slice(0, 2)) {
      const midDm = dmMap[tDm];
      if (midDm) {
        const [pI, vS] = truIdxMap[tDm];
        them(midDm, `${tuTru[pI].chi} ${vS}`, `Dịch Mã đóng tại trụ ${tDm} (DC-01)`, { diem: 18.5 });
      }
    }
  } else if (dmMp.length) {
    them("BT.TS.DM.MANH_PHAI", ccTuTru, "Dấu hiệu di chuyển theo nhóm vận động Manh Phái (DC-01)", { diem: 16.0 });
  } else {
    them("BT.TS.DM.AN_TINH", ccTuTru, "Không thấy Dịch Mã nổi rõ ở bốn trụ", { diem: 15.0 });
  }

  const chiThang = nl.chi;
  const hoa = Number(luc["Hỏa"] || 0), thuy = Number(luc["Thủy"] || 0);
  let mt: string, lyMt: string;
  if (["Tỵ", "Ngọ", "Mùi"].includes(chiThang)) {
    [mt, lyMt] = thuy >= 0.28 ? ["CAN", "Mùa hạ có Thủy điều hòa"] : ["NONG", "Mùa hạ thiên ấm nóng"];
  } else if (["Hợi", "Tý", "Sửu"].includes(chiThang)) {
    [mt, lyMt] = hoa >= 0.28 ? ["CAN", "Mùa đông có Hỏa sưởi ấm"] : ["LANH", "Mùa đông thiên mát lạnh"];
  } else {
    [mt, lyMt] = hoa >= 0.34 && thuy < 0.15 ? ["NONG", "Cục thế thiên ấm nóng do Hỏa nhiều, Thủy ít"] : thuy >= 0.34 && hoa < 0.15 ? ["LANH", "Cục thế thiên mát lạnh do Thủy nhiều, Hỏa ít"] : ["CAN", "Mùa sinh và cục thế tương đối ôn hòa"];
  }
  them(`BT.TS.MT.${mt}`, ccTuTru, lyMt, { diem: mt === "CAN" ? 15.5 : 17.0 });

  const kvNgay = dt.khong_vong.theo_ngay[2] || [];
  const kvNam = dt.khong_vong.theo_nam[2] || [];
  const kvTru = [...new Set([...kvNgay, ...kvNam])];
  const kvMap: Record<string, string> = { Năm: "BT.TS.KV.NAM", Tháng: "BT.TS.KV.THANG", Ngày: "BT.TS.KV.NGAY", Giờ: "BT.TS.KV.GIO" };
  if (kvTru.length) {
    for (const tKv of kvTru.slice(0, 2)) {
      const midKv = kvMap[tKv];
      if (midKv) {
        const [pI, vS] = truIdxMap[tKv];
        them(midKv, `${tuTru[pI].chi} ${vS}`, `Không Vong tại trụ ${tKv}`, { diem: 16.5 });
      }
    }
  } else {
    them("BT.TS.KV.KHONG", ccTuTru, "Bốn trụ không rơi Không Vong", { diem: 14.0 });
  }

  // 9. Cấu trúc bộ máy, cơ chế, chân dung, d3, h7
  const canStr = tuTru.map((t) => `${t.can} (${t.thap_than_can})`).join(" ");
  const chiStr = tuTru.map((t) => `${t.chi} (${t.hanh_chi})`).join(" ");
  const cachUv = dt.cach_may_ung_vien;
  const boMay = {
    nen: {
      loi: `Nhật chủ ${nc.can} (${nc.hanh}) sinh tháng ${nl.chi} (${nl.mua}); ${nh.nhan_than_may || "cân bằng trung bình"}.`,
      canCu: ccCoBan,
    },
    can: {
      loi: `Hàng Thiên can gồm: ${canStr}.`,
      canCu: `${tuTru[0].can} năm; ${tuTru[1].can} tháng; ${nc.can} ngày; ${tuTru[3].can} giờ`,
    },
    chi: {
      loi: `Hàng Địa chi gồm: ${chiStr}.`,
      canCu: `${tuTru[0].chi} năm; ${tuTru[1].chi} tháng; ${tuTru[2].chi} ngày; ${tuTru[3].chi} giờ`,
    },
  };

  const coChe: KetQuaKhopBatTu["co_che"] = [];
  if (cachUv.cach) {
    coChe.push({
      ma: "C1",
      kyThuat: `${ccCoBan} · Định hướng cách cục sơ bộ: ${cachUv.cach} (${cachUv.cach_lay || "chờ xét"})`,
      doiThuong: "Nền khí tháng sinh gợi ra cách làm việc và hướng tạo giá trị phù hợp nhất với bạn",
      chuongChu: 3,
      bieuHien: "Học đúng hướng sở trường, tránh ôm đồm việc trái tính",
    });
  }
  coChe.push({
    ma: "C2",
    kyThuat:
      `${ccTuTru} · Ngũ hành trội ${hanhTroi} (${pyRound((luc[hanhTroi] || 0) * 100)}%)` +
      (yeuKhuyet.length ? `, ít ${yeuKhuyet.join(", ")}` : ""),
    doiThuong: "Sự phân bố năm hành gợi những lưu ý về nếp ăn ngủ và cách giữ sức bền hằng ngày",
    chuongChu: 7,
    bieuHien: "Điều chỉnh nhịp nghỉ ngơi và thói quen ăn uống để giữ sức bền",
  });
  if (qhNoiBat.length) {
    const [capLbl, , ccQh] = qhNoiBat[0];
    coChe.push({
      ma: "C3",
      kyThuat: `Tương tác ${capLbl}: ${ccQh}`,
      doiThuong: "Các mối liên hệ trong lá số gợi những bước chuyển về hoàn cảnh sống và quan hệ gần gũi",
      chuongChu: capLbl.includes("Ngày") ? 5 : 2,
      bieuHien: "Cần thỏa thuận rõ ràng và giữ khoảng đệm bình tĩnh khi xảy ra bất đồng",
    });
  }
  if (dmTb.length) {
    const dmChips = dmTb
      .filter((t) => Boolean(truIdxMap[t]))
      .map((t) => `${tuTru[truIdxMap[t][0]].chi} ${truIdxMap[t][1]}`)
      .join("; ") || ccTuTru;
    coChe.push({
      ma: "C4",
      kyThuat: `${dmChips} · Dịch Mã tại trụ ${dmTb.join(", ")}`,
      doiThuong: "Công việc hoặc chỗ ở thường gắn với việc đi lại, công tác xa hoặc thay đổi môi trường",
      chuongChu: 8,
      bieuHien: "Chủ động chuẩn bị sức khỏe và lịch trình cho những đợt thay đổi nơi làm việc",
    });
  }

  const chanDung: KetQuaKhopBatTu["chan_dung"] = [];
  for (const uv of ungVien) {
    if (uv.id.startsWith("BT.TT.THE.") && chanDung.length < 3) {
      const loiList = goi.loi[uv.id] || [];
      const cdStr = String(uv.y.net_rieng || (loiList[0] || "").split(". ")[0]).trim();
      const idxCd = chanDung.length;
      chanDung.push({
        ma: `CD${idxCd + 1}`,
        net: cdStr,
        khongPhai: uv.y.khong_phai || goi.hangSo.KHONG_PHAI_DU_PHONG[nc.hanh] || "không có chính kiến riêng",
        tu: uv.can_cu,
      });
    }
  }
  if (!chanDung.length) {
    const cauLoi = (goi.loi[dt.ma_nhom_loi][0] || "").trim().split(/(?<=[.!?])\s+/);
    const netDuPhong = cauLoi.length > 1 ? cauLoi[1] : `${cauLoi[0]} ${goi.hangSo.NET_HANH_DU_PHONG[nc.hanh]}`;
    chanDung.push({
      ma: "CD1",
      net: netDuPhong,
      khongPhai: goi.hangSo.KHONG_PHAI_DU_PHONG[nc.hanh] || "không có chính kiến riêng",
      tu: ccCoBan,
    });
  }

  const cachTxt = cachUv.cach || "";
  const doManh = goi.hangSo.GIONG_DO_MANH[String(nh.nac_than ?? 2)] || goi.hangSo.GIONG_DO_MANH["2"];
  const giongViec = goi.hangSo.GIONG_THAP_THAN[ttLo.thang || ""] || goi.hangSo.GIONG_CACH[cachTxt] || "Bạn cần thử sức thực tế để nhận ra cách làm phù hợp với mình.";
  const phanYeu = yeuKhuyet.length ? `Hành ${hanhTroi} nổi trội; ${yeuKhuyet.join(", ")} có mặt ít hơn trong bốn trụ.` : `Hành ${hanhTroi} nổi trội, các hành còn lại không quá chênh lệch.`;
  const qhDau = qhNoiBat[0]?.[1].toLowerCase() || "";
  const nhomQhTomTat = !qhDau ? "it" : qhDau.includes("xung") ? "xung" : ["hình", "hại", "phá"].some(s => qhDau.includes(s)) ? "khac" : "hop";
  const phanQh = goi.hangSo.GIONG_QUAN_HE[nhomQhTomTat];
  const soY = [
    `Nhật chủ ${nc.can}, sinh tháng ${nl.chi} (${nl.mua}). ${doManh} ${phanYeu}`,
    `${giongViec} ${phanQh}`,
  ];

  const yeuChinh = hanhTroi;
  const nhomThang = NHOM_SAO_CHUC_MANG[ttLo.thang || ""];
  const nhomBanKhi = NHOM_SAO_CHUC_MANG[tuTru[1].tang_can[0]?.thap_than || ""];
  let nhomNghe = nhomThang || nhomBanKhi || "ty_kiep";
  if (["quan_sat", "an"].includes(nhomNghe) && !(lo.quan_sat || lo.an || ["quan_sat", "an"].includes(nhomBanKhi))) nhomNghe = "ty_kiep";
  const d3 = {
    "môi trường hợp": goi.hangSo.MOI_TRUONG_THEO_NHOM[nhomNghe],
    "sản phẩm": goi.hangSo.SAN_PHAM_THAP_THAN[ttLo.thang || ""] || "Thành quả từ việc học hỏi và thực hành đều đặn",
    "cách làm": goi.hangSo.CACH_LAM_THAP_THAN[ttLo.thang || ""] || "Làm vừa sức, hỏi rõ điều chưa hiểu và giữ chữ tín",
    "môi trường khó": ["ty_kiep", "thuc_thuong"].includes(nhomNghe) ? "Nơi gò ép cách làm, ít lắng nghe và không ghi nhận công sức" : "Nơi phân công không rõ trách nhiệm hoặc thường xuyên thay đổi yêu cầu đánh giá",
    "trục": `Trụ tháng ${tuTru[1].can} ${nl.chi} · can tháng ${ttLo.thang || "chưa rõ"}, nguyệt lệnh ${nl.ban_khi}`,
  };
  const h7 = {
    "hướng chính": thoiQuenMap[yeuChinh] || "Giữ giờ ăn ngủ ổn định",
    "hệ": coQuanMap[yeuChinh] || "Hệ tiêu hóa và giấc ngủ",
    "thiên lệch": `Trội ${hanhTroi}` + (yeuKhuyet.length ? `, mỏng ${yeuKhuyet.join(", ")}` : ""),
  };

  return {
    core_id: dt.ma_nhom_loi,
    ung_vien: ungVien,
    bo_may: boMay,
    co_che: coChe,
    chan_dung: chanDung,
    so_y: soY,
    d3,
    h7,
    qh_noi_bat: qhNoiBat,
  };
}
