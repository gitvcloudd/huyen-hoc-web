// Chuyển lá số Nhật Nguyệt (an sao theo Tân Biên, lịch Việt UTC+7) sang kiểu dữ liệu giao diện astro-lens.
// Astro-lens gốc lấy dữ liệu từ iztro; ở đây chỉ thay nguồn, giao diện giữ nguyên.
import { yearlyLuck, castZiWei } from "@nhatnguyet/ziwei";
import { dayPillar } from "@nhatnguyet/am-lich";
import type { Chart, HoaKind, Star } from "@/lib/tuvi";
import { solarDateOf } from "@/lib/tuvi";
import { essayChapters, headline, THE_TOM_TAT } from "@/lib/mau";
import { palaceOrder } from "@/lib/tuvi";
import type { ChartData, DecadalPeriod, HoroscopeItem, PalaceData, StarData } from "./types";

const HOA: Record<HoaKind, string> = { loc: "Lộc", quyen: "Quyền", khoa: "Khoa", ky: "Kỵ" };
const CON_GIAP = ["Chuột", "Trâu", "Hổ", "Mèo", "Rồng", "Rắn", "Ngựa", "Dê", "Khỉ", "Gà", "Chó", "Lợn"];
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];

// Cung hoàng đạo theo ngày dương (trường `sign` của iztro, astro-lens hiển thị ở ô "Cung").
function zodiacSign(month: number, day: number): string {
  const edges: [number, string][] = [[20, "Ma Kết"], [19, "Bảo Bình"], [21, "Song Ngư"], [20, "Bạch Dương"], [21, "Kim Ngưu"], [21, "Song Tử"], [23, "Cự Giải"], [23, "Sư Tử"], [23, "Xử Nữ"], [23, "Thiên Bình"], [22, "Bọ Cạp"], [22, "Nhân Mã"]];
  const next = ["Bảo Bình", "Song Ngư", "Bạch Dương", "Kim Ngưu", "Song Tử", "Cự Giải", "Sư Tử", "Xử Nữ", "Thiên Bình", "Bọ Cạp", "Nhân Mã", "Ma Kết"];
  const [edge, before] = edges[month - 1];
  return day < edge ? before : next[month - 1];
}
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
// Mệnh chủ theo chi cung Mệnh, thân chủ theo chi năm sinh (bảng chuẩn).
const MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc", "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
const THAN_CHU = ["Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ", "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];

function star(s: Star, type: string, lower = true): StarData {
  return {
    name: s.name,
    type,
    brightness: s.brightness ? (lower ? s.brightness.toLowerCase() : s.brightness) : undefined,
    mutagen: s.hoa ? HOA[s.hoa] : undefined,
  };
}

export interface AstroView {
  chart: ChartData;
  periods: DecadalPeriod[];
  interpretation: string;
  birthYear: number;
  tuan: number[]; // index chi các cung bị Tuần
  triet: number[];
}

export function toAstro(c: Chart, viewYear = c.viewYear): AstroView {
  const palaces: PalaceData[] = c.palaces.map((p) => ({
    index: p.index,
    name: p.name,
    heavenlyStem: p.stemBranch.split(" ")[0],
    earthlyBranch: p.branch,
    majorStars: p.major.map((s) => star(s, "major")),
    minorStars: [...p.good.map((s) => star(s, "soft")), ...p.bad.map((s) => star(s, "tough"))],
    adjectiveStars: p.misc.map((s) => star(s, "adjective")),
    isBodyPalace: p.isBody,
    isOriginalPalace: false,
    changsheng12: p.growth ?? "",
    boshi12: p.scholar ?? "",
    decadalRange: p.decade ? `${p.decade.fromAge}-${p.decade.toAge}` : "",
    decadalHeavenlyStem: p.stemBranch.split(" ")[0],
    decadalEarthlyBranch: p.branch,
    ages: [],
    suiqian12: p.yearRing ?? "",
    jiangqian12: "",
  }));

  const birthYear = c.lunar.year;
  const age = viewYear - birthYear + 1;
  const periods: DecadalPeriod[] = c.decades.map((d) => {
    const p = palaces[d.palaceIndex];
    return {
      palaceIndex: d.palaceIndex,
      palaceName: d.palace,
      range: [d.fromAge, d.toAge],
      heavenlyStem: p.heavenlyStem,
      earthlyBranch: p.earthlyBranch,
      majorStars: p.majorStars,
      minorStars: p.minorStars,
      adjectiveStars: p.adjectiveStars,
      mutagen: [],
      isCurrentDecadal: age >= d.fromAge && age <= d.toAge,
    };
  });

  // Vận năm và tháng lấy từ Nhật Nguyệt (yearlyLuck).
  const raw = castZiWei({
    date: solarDateOf(c.input),
    ...(c.input.timeMode === "branch" ? { hourBranch: c.input.hourBranch ?? 0 } : { time: c.input.time ?? "12:00" }),
    gender: c.input.gender,
    lang: "vi",
    viewYear,
  });
  const yl = yearlyLuck(raw, viewYear);
  const item = (index: number, extra: Partial<HoroscopeItem> = {}): HoroscopeItem => ({
    index,
    name: palaces[index].name,
    heavenlyStem: palaces[index].heavenlyStem,
    earthlyBranch: palaces[index].earthlyBranch,
    palaceNames: [],
    mutagen: [],
    ...extra,
  });
  const month = new Date().getMonth() + 1;
  const cur = periods.find((p) => p.isCurrentDecadal);
  const horoscope = {
    decadal: item(cur?.palaceIndex ?? c.lifePalace),
    yearly: {
      ...item(yl.yearPalace.index),
      heavenlyStem: yl.yearPillar.split(" ")[0],
      earthlyBranch: yl.yearPillar.split(" ")[1],
      mutagen: yl.transformations.map((t) => `${t.type.replace("Hóa ", "")} ${t.star}`),
    },
    monthly: item(yl.months.find((m) => m.month === month)?.index ?? yl.yearPalace.index),
  };
  // Astro-lens đọc tên cung của vận năm từ `name`; giữ đúng cung của năm xem.
  horoscope.yearly.name = yl.yearPalace.palace;

  const yearBranch = CHI.indexOf(c.yearPillar.split(" ")[1]);
  const [, m, d] = c.solarDate.split("-");
  // Bốn trụ như ô "Can chi" của astro-lens. Tháng theo tháng âm (lối Tử Vi), giờ theo can ngày.
  const yearStem = CAN.indexOf(c.yearPillar.split(" ")[0]);
  const monthStem = ((yearStem % 5) * 2 + 2 + (c.lunar.month - 1)) % 10;
  const monthBranch = (c.lunar.month + 1) % 12;
  const day = dayPillar(c.solarDate, { lang: "vi" });
  const hourBranch = CHI.indexOf(c.hourName);
  const hourStem = ((day.stemIndex % 5) * 2 + hourBranch) % 10;
  const fourPillars = [c.yearPillar, `${CAN[monthStem]} ${CHI[monthBranch]}`, day.label, `${CAN[hourStem]} ${CHI[hourBranch]}`].join(" - ");
  const chart: ChartData = {
    gender: c.input.gender === "male" ? "Nam" : "Nữ",
    solarDate: c.solarDate,
    lunarDate: `${c.lunar.day}/${c.lunar.month}${c.lunar.leap ? " nhuận" : ""}/${c.lunar.year}`,
    chineseDate: fourPillars,
    time: c.hourName,
    timeRange: c.hourRange.replace("-", "–"),
    sign: zodiacSign(+m, +d),
    zodiac: CON_GIAP[yearBranch] ?? "",
    fiveElementsClass: c.bureau,
    earthlyBranchOfSoulPalace: c.palaces[c.lifePalace].branch,
    earthlyBranchOfBodyPalace: c.palaces[c.bodyPalace].branch,
    soul: MENH_CHU[c.lifePalace],
    body: THAN_CHU[yearBranch] ?? "",
    palaces,
    horoscope,
  };

  return {
    chart,
    periods,
    interpretation: sampleReading(c),
    birthYear,
    tuan: c.palaces.filter((p) => p.tuan).map((p) => p.index),
    triet: c.palaces.filter((p) => p.triet).map((p) => p.index),
  };
}

const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII"];

// Bài luận mẫu dạng Markdown, cùng khuôn với bài Gemini của astro-lens (tiêu đề La Mã, khối "Căn cứ").
function sampleReading(c: Chart): string {
  const chapters = essayChapters(c, palaceOrder(c));
  const out: string[] = [];
  out.push(`## ${LA_MA[0]}. Tóm tắt`);
  out.push(headline(c));
  for (const t of THE_TOM_TAT) out.push(`**${t.title}.** ${t.text}`);
  chapters.forEach((ch, k) => {
    out.push(`## ${LA_MA[k + 1] ?? k + 2}. ${ch.title}`);
    out.push(`*${ch.lead}*`);
    out.push(...ch.paragraphs);
    out.push(`> Căn cứ: ${ch.basis}`);
  });
  return out.join("\n\n");
}
