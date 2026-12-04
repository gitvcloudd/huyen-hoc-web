/* Chuyển đầu ra @nhatnguyet/ziwei (hoặc LaSo trên web) sang DacTrungTuVi chuẩn khớp 100% với sinh_la_so_gia.mjs. */
import type { castZiWei } from "@nhatnguyet/ziwei";
import type { LaSo } from "../../tuvi/core.ts";
import type { DacTrungCung, DacTrungDauVao, DacTrungSao, DacTrungTuVi } from "./types.ts";

type ZiWeiChart = ReturnType<typeof castZiWei>;

const CHI = [
  "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ",
  "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi",
];

function chuanHoaLoai(kind: string): DacTrungSao["loai"] {
  if (kind === "major") return "chinh";
  if (kind === "growth") return "trang_sinh";
  if (kind === "scholar") return "bac_sy";
  if (kind === "year-ring") return "thai_tue";
  return "phu";
}

export function tuZiWeiSangDacTrung(
  ma: string,
  dauVao: DacTrungDauVao,
  chart: ZiWeiChart,
): DacTrungTuVi {
  let tuViPos = -1;
  const cung: DacTrungCung[] = chart.palaces.map((p) => {
    const sao: DacTrungSao[] = p.stars.map((s) => {
      if (s.name === "Tử Vi") tuViPos = p.index;
      return {
        ten: s.name,
        loai: chuanHoaLoai(s.kind),
        nhom: s.group || null,
        trang_thai: s.brightness || null,
        tu_hoa: s.transformation || null,
      };
    });
    return {
      vi_tri: p.index,
      chi: p.branch,
      can_chi: p.stemBranch,
      ten: p.name,
      la_menh: !!p.isLife,
      la_than: !!p.isBody,
      tuan: !!p.tuan,
      triet: !!p.triet,
      sao,
    };
  });

  return {
    ma,
    dau_vao: dauVao,
    thong_tin: {
      cung_menh: chart.lifePalace,
      cung_menh_chi: CHI[chart.lifePalace],
      cung_than: chart.bodyPalace,
      cung_than_ten: chart.palaces.find((p) => p.isBody)?.name || "",
      gioi_tinh: dauVao.gt === "nu" ? "Nữ" : "Nam",
      can_chi_nam: chart.yearPillar,
      am_duong_menh: chart.yinYang,
      ban_menh_nap_am: chart.naYin,
      ten_cuc: chart.bureau.name,
      gio_sinh: chart.hour.name,
      am_lich: {
        nam: chart.lunar.year,
        thang: chart.lunar.month,
        ngay: chart.lunar.day,
        nhuan: !!chart.lunar.leap,
      },
      tu_vi_vi_tri: tuViPos,
      tu_vi_chi: CHI[tuViPos] || "",
    },
    cung,
  };
}

/** Tạo DacTrungTuVi từ LaSo trên web, dùng mã hạt giống tất định theo lá số để cùng 1 lá số luôn ra cùng 1 bài. */
export function tuLaSoSangDacTrung(m: LaSo): DacTrungTuVi {
  const maSeed = `${m.namCC}|${m.lunar.year}-${m.lunar.month}-${m.lunar.day}${m.lunar.leap ? "L" : ""}|${m.gioChi}|${m.gt}`;
  return tuZiWeiSangDacTrung(
    maSeed,
    {
      lich: m.inp.lich,
      d: m.date,
      gio: m.inp.gio ?? null,
      chi: m.inp.chi ?? null,
      gt: m.inp.gt,
      nam_xem: m.viewYear,
    },
    m.c,
  );
}
