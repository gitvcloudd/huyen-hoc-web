import type { BaiLuan, ChuongBai, ChuongPL, KetLuan, Khoi, MucBai, NamVan, PhieuLuan } from "../../bat-tu/doi.ts";
import { stableIndex } from "../tu-vi/sha256.ts";
import { TT_SLUG } from "./khop.ts";
import type { DacTrungBatTu, GoiBatTu, KetQuaBatTuNen, KetQuaKhopBatTu, UngVienBatTu } from "./types.ts";

function trich4Gram(text: string): string[] {
  const words = (text || "").match(/[\p{L}\p{M}]+/gu)?.map((w) => w.toLowerCase()) || [];
  if (words.length < 4) return [];
  const out: string[] = [];
  for (let i = 0; i < words.length - 3; i++) {
    out.push(`${words[i]}\u0001${words[i + 1]}\u0001${words[i + 2]}\u0001${words[i + 3]}`);
  }
  return out;
}

function isUpperPy(s: string): boolean {
  return s.toLowerCase() !== s && s.toUpperCase() === s;
}

function chonPhuongAnKhongLap(
  cacPa: string[],
  seedKey: string,
  dem4Gram: Map<string, number>,
): string {
  if (!cacPa.length) return "";
  if (cacPa.length === 1) return cacPa[0].trim();

  const diemPa: { vuot: number; tongTrung: number; txt: string }[] = [];
  for (const pa of cacPa) {
    const txt = pa.trim();
    const grams = trich4Gram(txt);
    let vuot = 0;
    let tongTrung = 0;
    for (const g of grams) {
      const c = dem4Gram.get(g) ?? 0;
      if (c >= 2) vuot += 1;
      tongTrung += c;
    }
    diemPa.push({ vuot, tongTrung, txt });
  }
  const minVuot = Math.min(...diemPa.map((d) => d.vuot));
  const totNhat = diemPa.filter((d) => d.vuot === minVuot);
  const minTrung = Math.min(...totNhat.map((d) => d.tongTrung));
  const ungVien = totNhat.filter((d) => d.tongTrung === minTrung).map((d) => d.txt);
  return ungVien[stableIndex(seedKey, ungVien.length)];
}

function ganThem4Gram(dem4Gram: Map<string, number>, text: string): void {
  for (const g of trich4Gram(text)) {
    dem4Gram.set(g, (dem4Gram.get(g) ?? 0) + 1);
  }
}

function boSungMauDoiLap(textChinh: string, itemPhu: UngVienBatTu, seedKey: string, goi: GoiBatTu): string {
  const paPhu = goi.loi[itemPhu.id] || [];
  if (!paPhu.length) return textChinh;
  const congNoi = goi.hangSo.CONG_NOI_DOI_LAP;
  const doanPhu = String(paPhu[stableIndex(`${seedKey}|dl`, paPhu.length)]).trim();
  const noi = congNoi[stableIndex(`${seedKey}|noi`, congNoi.length)];
  const chuDau = doanPhu.length > 1 && !isUpperPy(doanPhu.slice(0, 2))
    ? doanPhu[0].toLowerCase() + doanPhu.slice(1)
    : doanPhu;
  return `${textChinh} ${noi}${chuDau}`;
}

function moTaQuanHeNam(
  rawQhs: string[],
  seedKey: string,
  goi: GoiBatTu,
  dem4Gram?: Map<string, number>,
): string {
  if (!rawQhs.length) return "";
  const blob = rawQhs.map((x) => x.toLowerCase()).join(" ");
  const nhom: "xung" | "khac" | "hop" = blob.includes("xung")
    ? "xung"
    : (blob.includes("hình") || blob.includes("hại") || blob.includes("phá"))
      ? "khac"
      : "hop";
  const ds = goi.hangSo.NHAC_QUAN_HE_NAM[nhom];
  if (dem4Gram) {
    const picked = chonPhuongAnKhongLap(ds, seedKey, dem4Gram);
    if (trich4Gram(picked).some((g) => (dem4Gram.get(g) ?? 0) >= 2)) return "";
    return " " + picked;
  }
  return " " + ds[stableIndex(seedKey, ds.length)];
}

function moTaQuanHeDaiVan(
  rawQhs: string[],
  seedKey: string,
  goi: GoiBatTu,
  dem4Gram?: Map<string, number>,
  tre = false,
): string {
  if (!rawQhs.length) return "";
  const blob = rawQhs.map((x) => x.toLowerCase()).join(" ");
  const nhom: "xung" | "khac" | "hop" = blob.includes("xung")
    ? "xung"
    : (blob.includes("hình") || blob.includes("hại") || blob.includes("phá"))
      ? "khac"
      : "hop";
  const ds = (tre ? goi.hangSo.NHAC_QUAN_HE_DAI_VAN_TRE : goi.hangSo.NHAC_QUAN_HE_DAI_VAN)[nhom];
  if (dem4Gram) {
    const picked = chonPhuongAnKhongLap(ds, seedKey, dem4Gram);
    if (trich4Gram(picked).some((g) => (dem4Gram.get(g) ?? 0) >= 2)) return "";
    return " " + picked;
  }
  return " " + ds[stableIndex(seedKey, ds.length)];
}

function idDaiVan(slug: string, tuoi: string, goi: GoiBatTu): string {
  const match = String(tuoi).match(/^(\d+)(?:\D+(\d+))?/);
  const tuoiGiua = match?.[2] ? (Number(match[1]) + Number(match[2])) / 2 : Number(match?.[1] || 0);
  const duoi = tuoiGiua < 18 ? ".TRE" : tuoiGiua >= 60 ? ".CAO" : "";
  const mid = `BT.VAN.DV.${slug}${duoi}`;
  return goi.yLuan[mid] ? mid : `BT.VAN.DV.TY_KIEN${duoi}`;
}

function taoMucGioiThieu(dt: DacTrungBatTu, soY: string[]): MucBai[] {
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const dk = dt.du_kien_khoa;
  const gioi = dt.gioi_tinh === "nu" ? "Nữ" : "Nam";

  const bangTru = dt.tu_tru.map((t) => [t.ten, t.can_chi, `${t.hanh_can} / ${t.hanh_chi}`, t.thap_than_can]);
  const cacMucDuKien = [
    `Ngày giờ sinh địa phương: ${dk.gio_dia_phuong} (${dk.mui_gio || "UTC+7"}); giới tính ${gioi}.`,
    `Âm lịch quy đổi: ${dk.am_lich_chuoi}; tiết khí liền trước: ${dk.tiet_truoc} (${dk.luc_tiet_truoc}).`,
    `Nhật chủ: ${nc.can} (${nc.hanh} ${nc.am_duong}); Nguyệt lệnh: tháng ${nl.chi} (${nl.mua}, bản khí ${nl.ban_khi} - ${nl.hanh_ban_khi}).`,
    `Năm xem hiện tại: ${dt.nam_xem} (mốc vận hạn tính từ tiết Lập Xuân).`,
  ];

  return [
    {
      ten: "Tóm tắt tổng quan",
      khoi: soY.map((s): Khoi => ({ kieu: "doan", text: s })),
      con: [],
    },
    {
      ten: "Dữ kiện đã khóa",
      khoi: [
        { kieu: "ds", so: false, muc: cacMucDuKien },
        { kieu: "bang", dau: ["Trụ", "Can Chi", "Ngũ hành", "Thập thần thiên can"], hang: bangTru },
      ],
      con: [],
    },
  ];
}

export function vietBaiVaPhieu(
  dt: DacTrungBatTu,
  khopRes: KetQuaKhopBatTu,
  daChonTheoChuong: Record<number, UngVienBatTu[]>,
  goi: GoiBatTu,
): KetQuaBatTuNen {
  const bamId = dt.bam_id || dt.ma || "bt";
  const tuTru = dt.tu_tru;
  const nc = dt.nhat_chu;
  const nl = dt.nguyet_lenh;
  const nh = dt.ngu_hanh;
  const cachUv = dt.cach_may_ung_vien;
  const hs = goi.hangSo;

  const chuongPhieu: ChuongPL[] = [];
  const chuongBai: ChuongBai[] = [];

  for (let c = 1; c <= 9; c++) {
    const dsMucChon = daChonTheoChuong[c] || [];
    const dem4Gram = new Map<string, number>();
    const kList: KetLuan[] = [];
    const mucTheoTen = new Map<string, Khoi[]>();
    const thuTuTen: string[] = [];
    let demKC = 0;

    for (const uv of dsMucChon) {
      const y = uv.y;
      const cacPa = (goi.loi[uv.id] || []).map(String).filter((s) => s.trim().length > 0);
      let textChinh = chonPhuongAnKhongLap(cacPa, `${bamId}|${uv.id}`, dem4Gram);
      if (!textChinh) continue;

      if (uv.doi_lap_kem) {
        textChinh = boSungMauDoiLap(textChinh, uv.doi_lap_kem, `${bamId}|${uv.id}`, goi);
      }

      const gramsMoi = trich4Gram(textChinh);
      if (!uv.bat_buoc && gramsMoi.some((g) => (dem4Gram.get(g) ?? 0) >= 2)) continue;

      ganThem4Gram(dem4Gram, textChinh);
      demKC += 1;
      const mk = `K${c}.${demKC}`;
      const nguonCc = (y.nguon_can_cu || []).map(String);
      const truongK: Record<string, string> = {
        y_luan_id: uv.id,
        nguon: nguonCc.length ? nguonCc.join("; ") : "Tài liệu Bát Tự nền",
        soat: "dat",
      };
      if (uv.ma_the) truongK.ma_the = String(uv.ma_the);

      const dcRaw = uv.do_chac || "nói kèm điều kiện";
      const doChac: string = dcRaw === "nói thẳng" || dcRaw === "nói kèm điều kiện" || dcRaw === "xu hướng"
        ? dcRaw
        : "nói kèm điều kiện";

      const kObj: KetLuan = {
        ma: mk,
        chuong: c,
        muc: uv.muc_ten,
        loi: textChinh,
        canCu: uv.can_cu,
        canh: uv.canh,
        dieuKien: uv.dieu_kien,
        doChac,
        truong: truongK,
      };
      if (y.viec_nen_lam) kObj.viecNenLam = String(y.viec_nen_lam);
      if (y.ly) kObj.ly = String(y.ly);
      kList.push(kObj);

      if (!mucTheoTen.has(uv.muc_ten)) {
        mucTheoTen.set(uv.muc_ten, []);
        thuTuTen.push(uv.muc_ten);
      }
      mucTheoTen.get(uv.muc_ten)!.push({ kieu: "doan", text: textChinh, maK: [mk] });
    }

    const cacMucCon: MucBai[] = thuTuTen.map((ten) => ({ ten, khoi: mucTheoTen.get(ten)!, con: [] }));
    if (c === 7) {
      if (cacMucCon.length) {
        cacMucCon[cacMucCon.length - 1].khoi.push({ kieu: "doan", text: hs.KHUYEN_CAO_7 });
      } else {
        cacMucCon.push({
          ten: "Vùng cơ thể và thói quen cần chăm sóc",
          khoi: [{ kieu: "doan", text: hs.KHUYEN_CAO_7 }],
          con: [],
        });
      }
    }

    const khongDuC = [...(hs.KHONG_DU_MAC_DINH[String(c)] || [])];
    const cpObj: ChuongPL = { so: c, k: kList, khongDu: khongDuC };
    if (c === 3) cpObj.d3 = khopRes.d3;
    if (c === 7) cpObj.h7 = khopRes.h7;
    chuongPhieu.push(cpObj);

    chuongBai.push({
      so: c,
      ten: hs.TEN_CHUONG_BT[String(c)],
      khoi: [],
      muc: cacMucCon,
    });
  }

  // Chương 10
  const kC10: KetLuan[] = [];
  let demK10 = 0;
  const dem4Gram10 = new Map<string, number>();
  const dsDv = dt.ds_dai_van || [];
  const dsLn = dt.ds_luu_nien || [];
  const dvHien = dt.dai_van_hien_tai;

  const dvCc = dvHien?.can_chi || dsDv[0]?.can_chi || "";
  const dvTuoi = dvHien?.tuoi || dsDv[0]?.tuoi || "";
  const dvTt = dvHien?.thap_than_can || dsDv[0]?.thap_than_can || "Tỷ Kiên";
  const ttSlugDv = TT_SLUG[dvTt] || "TY_KIEN";
  const dvItemId = idDaiVan(ttSlugDv, dvTuoi, goi);
  const dvY = goi.yLuan[dvItemId];
  const dvLoiArr = goi.loi[dvItemId] || [];

  demK10 += 1;
  const mkDvMo = `K10.${demK10}`;
  const dvLoiGoc = chonPhuongAnKhongLap(dvLoiArr, `${bamId}|mo-dai-van`, dem4Gram10);
  const mo10Text = "Bản xem ngay nêu những điều đáng lưu tâm, chưa kết luận vận nào thuận hay khó. " +
    `Ở chặng ${dvTuoi} tuổi, ${dvLoiGoc[0].toLowerCase() + dvLoiGoc.slice(1)}`;
  ganThem4Gram(dem4Gram10, mo10Text);

  const kDvMo: KetLuan = {
    ma: mkDvMo,
    chuong: 10,
    muc: "Tổng quan nhịp chuyển vận",
    loi: mo10Text,
    canCu: `đại vận ${dvCc}; ${nc.can} ngày; ${nl.chi} tháng`,
    canh: hs.CANH_THEO_CHUONG["10"],
    dieuKien: `Đại vận hiện tại ${dvCc} mang thiên can ${dvTt}`,
    doChac: "xu hướng",
    truong: { y_luan_id: dvItemId, nguon: (dvY.nguon_can_cu || []).join("; "), soat: "dat" },
    viecNenLam: String(dvY.viec_nen_lam || ""),
    ly: String(dvY.ly || ""),
  };
  kC10.push(kDvMo);

  const hangDv: string[][] = [];
  for (const dv of dsDv) {
    const ttDvRow = dv.thap_than_can || "";
    const slugRow = TT_SLUG[ttDvRow] || "TY_KIEN";
    const rowId = idDaiVan(slugRow, dv.tuoi || "", goi);
    const tomDv = chonPhuongAnKhongLap(goi.loi[rowId] || [], `${bamId}|${rowId}|${dv.thu_tu ?? 0}`, dem4Gram10);
    ganThem4Gram(dem4Gram10, tomDv);
    const qhs = dv.quan_he_voi_nguyen_cuc || [];
    const qhNgan = qhs.length ? moTaQuanHeDaiVan(qhs, `${bamId}|dv|${dv.thu_tu ?? 0}`, goi, dem4Gram10, rowId.endsWith(".TRE")) : "";
    ganThem4Gram(dem4Gram10, qhNgan);
    hangDv.push([dv.can_chi || "", `${dv.tuoi || ""} tuổi`, `${dv.tu || ""} - ${dv.den || ""}`, `${ttDvRow}: ${tomDv}${qhNgan}`]);
  }

  const conTungNam: MucBai[] = [];
  const namVanList: NamVan[] = [];
  for (const ln of dsLn) {
    const namSo = ln.nam;
    const canChiLn = ln.can_chi || "";
    const ttLn = ln.thap_than_can || "Tỷ Kiên";
    const lnId = goi.yLuan[`BT.VAN.LN.${TT_SLUG[ttLn] || "TY_KIEN"}`]
      ? `BT.VAN.LN.${TT_SLUG[ttLn] || "TY_KIEN"}`
      : "BT.VAN.LN.TY_KIEN";
    const lnY = goi.yLuan[lnId];
    const cacPaLn = (goi.loi[lnId] || []).map(String).filter((s) => s.trim().length > 0);
    const loiLn = chonPhuongAnKhongLap(cacPaLn, `${bamId}|${lnId}|${namSo}`, dem4Gram10);

    const giaoVan = ln.giao_van_trong_nam || [];
    const ghiChuGv = giaoVan.length ? ` Trong năm có mốc chuyển sang chặng mới (${giaoVan[0]}).` : "";
    const theoDv = ln.theo_dai_van || [];
    const rawQhLn = theoDv[0]?.quan_he || [];
    const qhNamTxt = moTaQuanHeNam(rawQhLn, `${bamId}|qh|${namSo}`, goi, dem4Gram10);

    const doanNam = `${loiLn.trim()}${ghiChuGv}${qhNamTxt}`;
    ganThem4Gram(dem4Gram10, doanNam);

    demK10 += 1;
    const mkLn = `K10.${demK10}`;
    kC10.push({
      ma: mkLn,
      chuong: 10,
      muc: "Điểm nhấn từng năm",
      loi: doanNam,
      canCu: `lưu niên ${canChiLn} (${namSo}); ${nc.can} ngày; ${tuTru[2].chi} ngày`,
      canh: hs.CANH_THEO_CHUONG["10"],
      dieuKien: `Lưu niên ${namSo} (${canChiLn}) mang thiên can ${ttLn}`,
      doChac: "xu hướng",
      truong: { y_luan_id: lnId, nguon: (lnY.nguon_can_cu || []).join("; "), soat: "dat" },
      moc: String(namSo),
      viecNenLam: String(lnY.viec_nen_lam || ""),
      ly: String(lnY.ly || ""),
    });

    conTungNam.push({
      ten: `Năm ${namSo} (${canChiLn})`,
      khoi: [{ kieu: "doan", text: doanNam, maK: [mkLn] }],
      con: [],
    });

    const cuaSoLn: { tu: string; den: string; y: string }[] = [];
    for (const lm of ln.luu_nguyet || []) {
      const qhLm = lm.quan_he || [];
      const ghiLm = lm.ghi_chu || [];
      if (qhLm.length || ghiLm.length) {
        let yCs = `Tháng ${lm.thang} (${lm.tiet}, ${lm.can_chi} - ${lm.thap_than_can})`;
        if (qhLm.length) yCs += `: ${qhLm[0].split(";")[0]}`;
        cuaSoLn.push({ tu: (lm.tu || "").slice(0, 5), den: (lm.den || "").slice(0, 5), y: yCs });
      }
      if (cuaSoLn.length >= 3) break;
    }
    if (!cuaSoLn.length && (ln.luu_nguyet || []).length) {
      const lm0 = ln.luu_nguyet[0];
      cuaSoLn.push({
        tu: (lm0.tu || "").slice(0, 5),
        den: (lm0.den || "").slice(0, 5),
        y: `Tháng ${lm0.thang} (${lm0.tiet}, ${lm0.can_chi} - ${lm0.thap_than_can})`,
      });
    }

    namVanList.push({
      nam: namSo,
      chuDe: `${canChiLn} (${ttLn}): ${String(lnY.ly || loiLn)}`,
      cuaSo: cuaSoLn,
      viecNenLam: String(lnY.viec_nen_lam || ""),
    });
  }

  demK10 += 1;
  const mkTk = `K10.${demK10}`;
  const tkText = [
    "Mỗi chặng tuổi đặt ra những mối quan tâm khác nhau. Hãy đọc các năm trong hoàn cảnh sống của mình, tránh quyết định việc lớn chỉ từ một vài lời luận.",
    "Những điều nêu ở đây là gợi ý để suy ngẫm về các bước chuyển trong đời. Khi lựa chọn, hoàn cảnh thực tế và điều bạn coi trọng vẫn cần được đặt lên trước.",
    "Không có một lời khuyên chung phù hợp với mọi lứa tuổi. Bạn có thể đối chiếu từng chặng với việc đã trải qua để nhận ra điều cần chuẩn bị cho mình.",
  ][stableIndex(`${bamId}|tong-ket`, 3)];
  kC10.push({
    ma: mkTk,
    chuong: 10,
    muc: "Tổng kết",
    loi: tkText,
    canCu: `đại vận ${dvCc}; ${nc.can} ngày; ${nl.chi} tháng`,
    canh: hs.CANH_THEO_CHUONG["10"],
    dieuKien: `Tổng hợp nhịp lưu niên trên nền đại vận ${dvCc}`,
    doChac: "xu hướng",
    truong: { y_luan_id: dvItemId, nguon: (dvY.nguon_can_cu || []).join("; "), soat: "dat" },
  });

  chuongPhieu.push({ so: 10, k: kC10, khongDu: [...(hs.KHONG_DU_MAC_DINH["10"] || [])] });
  chuongBai.push({
    so: 10,
    ten: hs.TEN_CHUONG_BT["10"],
    khoi: [],
    muc: [
      { ten: "Tổng quan nhịp chuyển vận", khoi: [{ kieu: "doan", text: mo10Text, maK: [mkDvMo] }], con: [] },
      { ten: "Bảng đại vận", khoi: [{ kieu: "bang", dau: ["Đại vận", "Tuổi", "Thời gian", "Ý chính"], hang: hangDv }], con: [] },
      { ten: "Điểm nhấn từng năm", khoi: [], con: conTungNam },
      { ten: "Tổng kết", khoi: [{ kieu: "doan", text: tkText, maK: [mkTk] }], con: [] },
    ],
  });

  const k1Loi = chuongPhieu[0]?.k[0]?.loi || "";
  const loiMoCh1 = k1Loi.trim().split(/(?<=[.!?])\s+/)[0]?.trim() || "";
  const netChinh = khopRes.chan_dung[0]?.net || "";
  const ttThang = dt.thap_than_lo.thang || cachUv.cach || "cân bằng";
  const ncPhieu: Record<string, string> = {
    "nhật chủ": `${nc.can} (${nc.hanh} ${nc.am_duong})`,
    "thân": hs.NHAN_THAN_NGAN[String(nh.nac_than ?? 2)] || hs.NHAN_THAN_NGAN["2"],
    "hướng sinh hóa": hs.GIONG_THAP_THAN[ttThang] || "Cách sống được định hình thêm qua học hỏi và trải nghiệm",
    "biểu hiện": hs.SAN_PHAM_THAP_THAN[ttThang] || "Thành quả từ việc học hỏi và thực hành đều đặn",
    "điểm vướng": nh.hanh_yeu_khuyet.length ? `${nh.hanh_yeu_khuyet.join(", ")} có mặt ít hơn` : "Các hành tương đối đều",
    "điều hậu": `Sinh tháng ${nl.chi} (${nl.mua})`,
  };
  const dinhGiong = (loiMoCh1 && loiMoCh1 !== netChinh)
    ? loiMoCh1
    : (netChinh || `Nhật chủ ${nc.can} sinh tháng ${nl.chi} mang bản sắc riêng theo mùa ${nl.mua}.`);

  const phieuLuan: PhieuLuan = {
    nc: ncPhieu,
    dv: `${dvCc} (${dvTuoi} tuổi)`,
    dinhGiong,
    boMay: khopRes.bo_may,
    coChe: khopRes.co_che,
    chanDung: khopRes.chan_dung,
    soY: khopRes.so_y,
    chuong: chuongPhieu,
    nam: namVanList,
    thieu: [],
  };

  const bai: BaiLuan = {
    tieuDe: `Bài luận nền Bát Tự — Nhật chủ ${nc.can}, tháng ${nl.chi}`,
    mo: taoMucGioiThieu(dt, khopRes.so_y),
    chuong: chuongBai,
  };

  return { phieu_luan: phieuLuan, bai, nguon: "nen" };
}
