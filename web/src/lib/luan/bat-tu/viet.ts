import type { BaiLuan, ChuongBai, ChuongPL, KetLuan, Khoi, MucBai, PhieuLuan } from "../../bat-tu/doi.ts";
import { stableIndex } from "../tu-vi/sha256.ts";
import { vietChuong10Dong } from "./to-hop.ts";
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

  // Chương 10 (Signal Bag đa cạnh + Polarity Override + Age Gate)
  const c10 = vietChuong10Dong(
    dt,
    goi,
    bamId,
    hs.CANH_THEO_CHUONG["10"],
    hs.KHONG_DU_MAC_DINH["10"] || [],
    hs.TEN_CHUONG_BT["10"],
  );
  const dvCc = c10.dv_cc;
  const dvTuoi = c10.dv_tuoi;
  const namVanList = c10.nam_van_list;
  chuongPhieu.push(c10.chuong_phieu_10);
  chuongBai.push(c10.chuong_bai_10);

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
    "điều hậu": khopRes.nc_dieu_hau || `Sinh tháng ${nl.chi} (${nl.mua})`,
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
    tieuDe: `Bài luận nền Bát Tự · Nhật chủ ${nc.can}, tháng ${nl.chi}`,
    mo: taoMucGioiThieu(dt, khopRes.so_y),
    chuong: chuongBai,
  };

  return { phieu_luan: phieuLuan, bai, nguon: "nen" };
}
