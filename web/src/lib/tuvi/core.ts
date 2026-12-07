/* Lõi Tử Vi của PA4, chuyển từ docs/thiet_ke/phuong_an/nguon/core.js sang TypeScript.
   Lập số bằng thư viện Nhật Nguyệt (@nhatnguyet/ziwei). Nội dung luận ở đây là BẢN MẪU ghép từ tính chất sao,
   chỉ để thấy hình dạng bài luận; bài thật do bộ khớp luật sinh ra. */
import { castZiWei, decadeLuck, horoscope, findPatterns } from "@nhatnguyet/ziwei";
import { toSolar } from "@nhatnguyet/am-lich";

type Chart = ReturnType<typeof castZiWei>;
type Horo = ReturnType<typeof horoscope>;
type Decade = ReturnType<typeof decadeLuck>[number];
type Pattern = ReturnType<typeof findPatterns>[number];

export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
export const GIO = ["23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59", "07:00–08:59", "09:00–10:59",
  "11:00–12:59", "13:00–14:59", "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59"];
/** Vị trí trên lưới 4×4: Tỵ góc trên trái, đi theo chiều kim đồng hồ. [hàng, cột] */
export const GRID: Record<number, [number, number]> = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
export const mod = (n: number) => ((n % 12) + 12) % 12;

/* ---------------- Từ điển ---------------- */
export const CUNG: Record<string, string> = {
  "Mệnh": "con người, tính cách và khuynh hướng chung của cả đời",
  "Phụ Mẫu": "cha mẹ, bề trên, và giấy tờ, học hành",
  "Phúc Đức": "phúc phần dòng họ và đời sống tinh thần",
  "Điền Trạch": "nhà cửa, đất đai, nơi mình ở",
  "Quan Lộc": "công việc, sự nghiệp, cách mình làm việc",
  "Nô Bộc": "bạn bè, đồng nghiệp, người dưới quyền",
  "Thiên Di": "lúc đi xa, và cách xã hội nhìn mình",
  "Tật Ách": "sức khỏe và những lúc gặp nạn",
  "Tài Bạch": "tiền bạc và cách kiếm tiền",
  "Tử Tức": "con cái và những gì mình tạo ra",
  "Phu Thê": "hôn nhân và người bạn đời",
  "Huynh Đệ": "anh chị em và người ngang hàng",
};

export type ChinhTinh = { h: string; tinh: string; tot: string; xau: string };
export const CHINH: Record<string, ChinhTinh> = {
  "Tử Vi": { h: "Thổ", tinh: "đế tinh, chủ về uy và sự được nể", tot: "có tầm nhìn, đứng ra gánh vác, được người nể", xau: "hơi kiêu, thích được chiều, khó nghe góp ý" },
  "Thiên Cơ": { h: "Mộc", tinh: "mưu tinh, chủ về trí óc và sự đổi thay", tot: "nhanh nhạy, khéo tính toán, giỏi việc cần kỹ thuật", xau: "hay lo xa, dễ đổi ý, tâm khó yên" },
  "Thái Dương": { h: "Hỏa", tinh: "chủ về danh tiếng, sự rộng rãi và người nam trong nhà", tot: "thẳng thắn, hào phóng, dễ có tiếng", xau: "hao sức vì người khác, nóng, thích phô" },
  "Vũ Khúc": { h: "Kim", tinh: "tài tinh, chủ về tiền bạc và sự quyết đoán", tot: "cương quyết, giỏi giữ tiền, làm thật", xau: "cứng nhắc, dễ cô độc, nặng chuyện tiền" },
  "Thiên Đồng": { h: "Thủy", tinh: "phúc tinh, chủ về sự ôn hòa và biết hưởng", tot: "hiền, dễ hòa, biết sống vui", xau: "thiếu quyết, ngại khó, dễ ỷ lại" },
  "Liêm Trinh": { h: "Hỏa", tinh: "chủ về nguyên tắc, kỷ luật và tình cảm mạnh", tot: "liêm chính, có kỷ luật, làm đến nơi", xau: "nóng, cố chấp, dễ vướng chuyện kiện tụng" },
  "Thiên Phủ": { h: "Thổ", tinh: "kho tinh, chủ về sự giữ gìn và ổn định", tot: "vững vàng, biết giữ của, đáng tin", xau: "bảo thủ, chậm đổi, dễ an phận" },
  "Thái Âm": { h: "Thủy", tinh: "chủ về tích lũy, nhà cửa và người nữ trong nhà", tot: "tinh tế, chu đáo, giỏi tích lũy", xau: "đa cảm, hay giữ trong lòng, dễ thất thường" },
  "Tham Lang": { h: "Thủy", tinh: "chủ về ham muốn, đa tài và giao tiếp", tot: "đa năng, khéo giao thiệp, có sức hút", xau: "ham vui, dễ sa đà, thiếu bền" },
  "Cự Môn": { h: "Thủy", tinh: "ám tinh, chủ về lời nói và sự hoài nghi", tot: "ăn nói sắc, phân tích kỹ, hợp nghề dùng lời", xau: "hay nghi, dễ dính thị phi miệng tiếng" },
  "Thiên Tướng": { h: "Thủy", tinh: "ấn tinh, chủ về phò tá và sự công bằng", tot: "chính trực, biết giúp người, giữ thể diện", xau: "dễ bị người khác cuốn theo, ngại va chạm" },
  "Thiên Lương": { h: "Mộc", tinh: "ấm tinh, chủ về che chở và nguyên tắc", tot: "nhân hậu, đứng đắn, hay giúp người", xau: "thích dạy người, dễ cô độc, gặp nạn rồi mới qua" },
  "Thất Sát": { h: "Kim", tinh: "tướng tinh, chủ về xông pha và quyết liệt", tot: "dám làm, chịu khó, quyết nhanh", xau: "nóng vội, độc đoán, đời nhiều lên xuống" },
  "Phá Quân": { h: "Thủy", tinh: "hao tinh, chủ về phá cũ lập mới", tot: "dám đổi, mở đường, không sợ khó", xau: "hao tán, bốc đồng, khó giữ lâu" },
};
export type PhuTinh = { h: string; y?: string; cat?: 1; sat?: 1 };
export const PHU: Record<string, PhuTinh> = {
  "Tả Phụ": { h: "Thổ", y: "được người giúp sức", cat: 1 }, "Hữu Bật": { h: "Thủy", y: "được người giúp sức", cat: 1 },
  "Văn Xương": { h: "Kim", y: "học vấn, chữ nghĩa, khéo léo", cat: 1 }, "Văn Khúc": { h: "Thủy", y: "tài ăn nói, nghệ thuật, khéo léo", cat: 1 },
  "Thiên Khôi": { h: "Hỏa", y: "quý nhân, dịp thi cử thăng tiến", cat: 1 }, "Thiên Việt": { h: "Hỏa", y: "quý nhân, dịp thi cử thăng tiến", cat: 1 },
  "Lộc Tồn": { h: "Thổ", y: "giữ của, tiền bạc ổn định", cat: 1 }, "Thiên Mã": { h: "Hỏa", y: "di chuyển, đổi chỗ, năng động" },
  "Kình Dương": { h: "Kim", y: "cứng rắn, cạnh tranh, va chạm", sat: 1 }, "Đà La": { h: "Kim", y: "chậm trễ, dây dưa, vướng víu", sat: 1 },
  "Hỏa Tinh": { h: "Hỏa", y: "nóng nảy, biến động bất ngờ", sat: 1 }, "Linh Tinh": { h: "Hỏa", y: "nóng ngầm, biến động bất ngờ", sat: 1 },
  "Địa Không": { h: "Hỏa", y: "hao hụt, ý tưởng lạ", sat: 1 }, "Địa Kiếp": { h: "Hỏa", y: "được mất thất thường", sat: 1 },
  "Đào Hoa": { h: "Mộc", y: "duyên dáng, chuyện tình cảm" }, "Hồng Loan": { h: "Thủy", y: "chuyện tình cảm, cưới hỏi" }, "Thiên Hỷ": { h: "Thủy", y: "tin vui" },
  "Thiên Hình": { h: "Hỏa", y: "kỷ luật, pháp lý, dao kéo" }, "Thiên Riêu": { h: "Thủy", y: "đa tình, mơ mộng" },
  "Hóa Lộc": { h: "Mộc" }, "Hóa Quyền": { h: "Mộc" }, "Hóa Khoa": { h: "Thủy" }, "Hóa Kỵ": { h: "Thủy" },
};
export type Hoa = "Lộc" | "Quyền" | "Khoa" | "Kỵ";
export const HOA_Y: Record<Hoa, string> = { "Lộc": "thêm thuận lợi, dễ được", "Quyền": "thêm quyền, chủ động, đôi khi cứng", "Khoa": "thêm tiếng tốt, học vấn, được giúp", "Kỵ": "vướng mắc, lo nghĩ, dễ trở ngại" };
export const BR: Record<string, string> = { "Miếu": "M", "Vượng": "V", "Đắc": "Đ", "Bình": "B", "Hãm": "H" };
export const SANG = (b?: string) => b === "Miếu" || b === "Vượng" || b === "Đắc";

/** Bảng Ngũ hành bổ sung chuẩn Nam phái cho toàn bộ phụ tinh, vòng Bác Sỹ, vòng Thái Tuế & tạp diệu. */
const HANH_PHU_BO_SUNG: Record<string, string> = {
  // Vòng Bác Sỹ (12)
  "Bác Sỹ": "Thủy", "Bác Sĩ": "Thủy", "Lực Sĩ": "Hỏa", "Thanh Long": "Thủy", "Tiểu Hao": "Hỏa",
  "Tướng Quân": "Mộc", "Tấu Thư": "Kim", "Phi Liêm": "Hỏa", "Hỷ Thần": "Hỏa",
  "Bệnh Phù": "Thổ", "Đại Hao": "Hỏa", "Phục Binh": "Hỏa", "Quan Phủ": "Hỏa",
  // Vòng Thái Tuế (12)
  "Thái Tuế": "Hỏa", "Thiếu Dương": "Hỏa", "Tang Môn": "Mộc", "Thiếu Âm": "Thủy",
  "Quan Phù": "Hỏa", "Tử Phù": "Hỏa", "Tuế Phá": "Hỏa", "Long Đức": "Thủy",
  "Bạch Hổ": "Kim", "Phúc Đức": "Thổ", "Điếu Khách": "Hỏa", "Trực Phù": "Hỏa",
  // Tạp diệu & trung tinh
  "Tam Thai": "Thủy", "Bát Tọa": "Mộc", "Ân Quang": "Mộc", "Thiên Quý": "Thổ",
  "Long Trì": "Thủy", "Phượng Các": "Thổ", "Giải Thần": "Mộc", "Thiên Tài": "Thổ",
  "Thiên Thọ": "Thổ", "Cô Thần": "Thổ", "Quả Tú": "Thổ", "Thiên Khốc": "Thủy",
  "Thiên Hư": "Thủy", "Quốc Ấn": "Thổ", "Đường Phù": "Mộc", "Thai Phụ": "Kim",
  "Phong Cáo": "Thổ", "Thiên Quan": "Hỏa", "Thiên Phúc": "Thổ", "Lưu Hà": "Thủy",
  "Kiếp Sát": "Hỏa", "Hoa Cái": "Kim", "Phá Toái": "Hỏa", "Thiên Không": "Hỏa",
  "Địa Giải": "Thổ", "Thiên Giải": "Hỏa", "Thiên Đức": "Hỏa", "Nguyệt Đức": "Hỏa",
  "Thiên Sứ": "Thủy", "Thiên Thương": "Thổ", "Thiên La": "Kim", "Địa Võng": "Kim",
  "Đẩu Quân": "Hỏa", "Thiên Trù": "Thổ", "Thiên Y": "Thủy", "Lưu Niên Văn Tinh": "Kim",
  "Văn Tinh": "Kim", "Thiên Diêu": "Thủy", "Kinh Dương": "Kim",
};

/** Phân nhóm Cát (cột trái) / Hung (cột phải) cho vòng Bác Sỹ & Thái Tuế khi đưa lên 2 cột lá số. */
export const SAO_VONG_CAT = new Set([
  "Bác Sỹ", "Bác Sĩ", "Lực Sĩ", "Thanh Long", "Tướng Quân", "Tấu Thư", "Hỷ Thần",
  "Thiếu Dương", "Thiếu Âm", "Long Đức", "Phúc Đức",
]);

/** Bảng độ sáng Nam phái (Tý=0..Hợi=11) cho Lục Sát, Văn Xương/Khúc, Thiên Hình/Riêu/Mã. */
const BR_PHU_BANG: Record<string, readonly string[]> = {
  "Kình Dương": ["Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm"],
  "Kinh Dương": ["Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm", "Hãm", "Miếu", "Hãm"],
  "Đà La": ["Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm"],
  "Hỏa Tinh": ["Hãm", "Đắc", "Miếu", "Đắc", "Hãm", "Đắc", "Miếu", "Đắc", "Hãm", "Hãm", "Miếu", "Hãm"],
  "Linh Tinh": ["Hãm", "Đắc", "Miếu", "Đắc", "Hãm", "Đắc", "Miếu", "Đắc", "Hãm", "Hãm", "Miếu", "Hãm"],
  "Địa Không": ["Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc"],
  "Địa Kiếp": ["Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc"],
  "Văn Xương": ["Đắc", "Miếu", "Hãm", "Đắc", "Đắc", "Miếu", "Hãm", "Đắc", "Đắc", "Miếu", "Hãm", "Đắc"],
  "Văn Khúc": ["Đắc", "Miếu", "Hãm", "Đắc", "Đắc", "Miếu", "Hãm", "Đắc", "Đắc", "Miếu", "Hãm", "Đắc"],
  "Thiên Hình": ["Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm", "Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm"],
  "Thiên Riêu": ["Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm", "Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm"],
  "Thiên Diêu": ["Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm", "Hãm", "Hãm", "Đắc", "Đắc", "Hãm", "Hãm"],
  "Thiên Mã": ["Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc", "Hãm", "Hãm", "Đắc"],
};
export const brPhu = (name: string, chiIdx: number): string | undefined => BR_PHU_BANG[name]?.[mod(chiIdx)];
export const hanh = (name: string) => (CHINH[name] || PHU[name])?.h || HANH_PHU_BO_SUNG[name] || "";
export const HOA_CLS: Record<Hoa, string> = { "Lộc": "loc", "Quyền": "quyen", "Khoa": "khoa", "Kỵ": "ky" };

/* ---------------- Kiểu dữ liệu lá số ---------------- */
export type Sao = { name: string; br?: string; hoa?: Hoa };
export type Cung = {
  i: number; chi: string; cc: string; name: string; life: boolean; body: boolean; tuan: boolean; triet: boolean;
  major: Sao[]; good: Sao[]; bad: Sao[]; misc: Sao[];
  growth?: string; scholar?: string; yearRing?: string;
  dh?: { from: number; to: number; fy: number; ty: number; order: number };
};
export type DauVao = { lich: "duong" | "am"; d: string; gio?: string | null; chi?: number | null; gt: "nam" | "nu"; ten?: string; nhuan?: boolean; nam?: number };
export type LaSo = {
  inp: DauVao; c: Chart; date: string; viewYear: number; palaces: Cung[]; decades: Decade[];
  ten: string; gt: string; lunar: Chart["lunar"]; gioChi: string; gioKhoang: string;
  namCC: string; amDuong: string; cuc: string; napAm: string; life: number; body: number;
  patterns: Pattern[]; age: number; tuTru: string[]; menhChu: string; thanChu: string; menhCuc: string; thuanLy: string;
  tieuHan: Record<number, string>; nguyet: Record<number, number>; curDecade: number;
  tieuHanNamIdx: number; luuNam: Record<number, string[]>;
  _h: Map<string, Horo>;
};

/* ---------------- Lập số ---------------- */
const hoaOf = (t?: string | null): Hoa | undefined => (t ? ((t.match(/Lộc|Quyền|Khoa|Kỵ/) || [])[0] as Hoa | undefined) : undefined);
const HANH5 = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
const SINH: Record<string, string> = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
const KHAC: Record<string, string> = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };
const hanhIn = (s: string) => HANH5.find((h) => String(s).split(" ").includes(h));

export function lap(inp: DauVao): LaSo {
  let date = inp.d;
  if (inp.lich === "am") {
    const [y, m, d] = inp.d.split("-").map(Number);
    date = toSolar({ year: y, month: m, day: d, leap: !!inp.nhuan }).date;
  }
  const viewYear = inp.nam || new Date().getFullYear();
  const c = castZiWei({ date, ...(inp.chi != null ? { hourBranch: inp.chi } : { time: inp.gio || "12:00" }), gender: inp.gt === "nu" ? "female" : "male", lang: "vi", viewYear } as Parameters<typeof castZiWei>[0]);
  const decades = decadeLuck(c);
  const palaces: Cung[] = c.palaces.map((p) => {
    const o: Cung = { i: p.index, chi: p.branch, cc: p.stemBranch, name: p.name, life: p.isLife, body: p.isBody, tuan: !!p.tuan, triet: !!p.triet, major: [], good: [], bad: [], misc: [] };
    for (const s of p.stars) {
      const br = s.brightness || (s.kind !== "major" ? brPhu(s.name, p.index) : undefined);
      const st: Sao = { name: s.name, br, hoa: hoaOf(s.transformation) };
      if (s.kind === "major") o.major.push(st);
      else if (s.kind === "growth") o.growth = s.name;
      else if (s.kind === "scholar") o.scholar = s.name;
      else if (s.kind === "year-ring") o.yearRing = s.name;
      else if (s.group === "auspicious") o.good.push(st);
      else if (s.group === "malefic") o.bad.push(st);
      else o.misc.push(st);
    }
    const d = decades.find((x) => x.palaceIndex === p.index);
    if (d) o.dh = { from: d.fromAge, to: d.toAge, fy: d.fromYear, ty: d.toYear, order: d.order };
    return o;
  });
  let patterns: Pattern[] = [];
  try { patterns = findPatterns(c); } catch { patterns = []; }
  const m = {
    inp, c, date, viewYear, palaces, decades,
    ten: inp.ten || "",
    gt: inp.gt === "nu" ? "Nữ" : "Nam",
    lunar: c.lunar, gioChi: c.hour.name, gioKhoang: c.hour.range.replace("-", "–"),
    namCC: c.yearPillar, amDuong: c.yinYang, cuc: c.bureau.name, napAm: c.naYin,
    life: c.lifePalace, body: c.bodyPalace,
    patterns,
    age: viewYear - c.lunar.year + 1,
    _h: new Map<string, Horo>(),
  } as unknown as LaSo;
  // Tứ trụ: tháng theo can năm, giờ theo can ngày.
  const ys = CAN.indexOf(c.yearPillar.split(" ")[0]);
  const ms = ((ys % 5) * 2 + 2 + (c.lunar.month - 1)) % 10, mb = (c.lunar.month + 1) % 12;
  const [yy, mm, dd] = date.split("-").map(Number);
  const dayN = Math.round((Date.UTC(yy, mm - 1, dd) - Date.UTC(1900, 0, 31)) / 864e5); // 31/1/1900 là ngày Giáp Thìn
  const dsF = ((dayN % 10) + 10) % 10, dbF = (((dayN + 4) % 12) + 12) % 12;
  const hb = c.hour.index, hs = ((dsF % 5) * 2 + hb) % 10;
  m.tuTru = [c.yearPillar, `${CAN[ms]} ${CHI[mb]}`, `${CAN[dsF]} ${CHI[dbF]}`, `${CAN[hs]} ${CHI[hb]}`];
  const MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc", "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
  const THAN_CHU = ["Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ", "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];
  m.menhChu = MENH_CHU[m.life];
  m.thanChu = THAN_CHU[CHI.indexOf(c.yearPillar.split(" ")[1])];
  const hm = hanhIn(m.napAm), hc = hanhIn(m.cuc);
  m.menhCuc = !hm || !hc ? "" : hm === hc ? "Mệnh và Cục đồng hành" : SINH[hc] === hm ? "Cục sinh Mệnh" : SINH[hm] === hc ? "Mệnh sinh Cục" : KHAC[hm] === hc ? "Mệnh khắc Cục" : "Cục khắc Mệnh";
  const namDuong = m.amDuong.startsWith("Dương"), cungDuong = m.life % 2 === 0;
  m.thuanLy = namDuong === cungDuong ? "Âm dương thuận lý" : "Âm dương nghịch lý";
  m.tieuHan = {}; m.nguyet = {};
  for (let k = 0; k < 12; k++) {
    const y = viewYear + k;
    const h = horo(m, `${y}-08-01`);
    m.tieuHan[h.minorLimit.palaceIndex] = CHI[mod(y - 4)];
  }
  for (let mo = 1; mo <= 12; mo++) {
    const h = horo(m, lunarDate(viewYear, mo));
    m.nguyet[h.month.palaceIndex] = mo;
  }
  m.curDecade = decades.findIndex((d) => m.age >= d.fromAge && m.age <= d.toAge);
  // Lưu niên mặc định của năm đang xem (Tiểu hạn năm xem + bộ sao Lưu theo cung)
  const hNow = horo(m, `${viewYear}-08-01`);
  m.tieuHanNamIdx = hNow.minorLimit.palaceIndex;
  const luuNam: Record<number, string[]> = {};
  const addLuu = (idx: number, ten: string) => {
    const k = mod(idx);
    if (!luuNam[k]) luuNam[k] = [];
    if (!luuNam[k].includes(ten)) luuNam[k].push(ten);
  };
  const yPart = hNow.year as unknown as {
    stars?: { name: string; palaceIndex: number }[];
    transformations?: { type: string; star: string; palaceIndex: number }[];
  };
  for (const s of yPart.stars || []) addLuu(s.palaceIndex, s.name.replace(/^Lưu\s+/, ""));
  const yChi = mod(viewYear - 4);
  addLuu(yChi + 2, "Tang Môn");
  addLuu(yChi + 8, "Bạch Hổ");
  addLuu(6 - yChi, "Thiên Khốc");
  addLuu(6 + yChi, "Thiên Hư");
  addLuu(3 - yChi, "Hồng Loan");
  addLuu([9, 6, 3, 0][yChi % 4], "Đào Hoa");
  addLuu([5, 2, 11, 8][yChi % 4], "Kiếp Sát");
  for (const t of yPart.transformations || []) addLuu(t.palaceIndex, t.type);
  m.luuNam = luuNam;
  return m;
}

function lunarDate(y: number, mo: number) {
  try { return toSolar({ year: y, month: mo, day: 15, leap: false }).date; } catch { return `${y}-${String(mo + 1).padStart(2, "0")}-15`; }
}
function horo(m: LaSo, date: string): Horo {
  let h = m._h.get(date);
  if (!h) { h = horoscope(m.c, { date }); m._h.set(date, h); }
  return h;
}

/* ---------------- Vận hạn ----------------
   v = {tang: 'goc'|'dai'|'nien'|'nguyet', d: chỉ số đại hạn 0..11, y: năm, mo: tháng âm} */
export type Tang = "goc" | "dai" | "nien" | "nguyet";
export type VanChon = { tang: Tang; d: number; y: number; mo: number };
export type HoaVan = { tang: "dai" | "nien" | "nguyet"; loai?: Hoa; sao: string; i: number };
export type Van = {
  tang: Tang; ten: Partial<Record<"dai" | "nien" | "nguyet", string[]>>; hoa: HoaVan[]; luu: { name: string; i: number }[];
  menh: Partial<Record<"dai" | "nien" | "nguyet", number>>;
};
export const vanMacDinh = (m: LaSo): VanChon => ({ tang: "goc", d: Math.max(0, m.curDecade), y: m.viewYear, mo: 1 });
export function van(m: LaSo, v: VanChon): Van {
  const out: Van = { tang: v.tang, ten: {}, hoa: [], luu: [], menh: {} };
  if (v.tang === "goc") return out;
  let date: string;
  if (v.tang === "dai") date = `${m.decades[v.d].fromYear}-08-01`;
  else if (v.tang === "nien") date = `${v.y}-08-01`;
  else date = lunarDate(v.y, v.mo);
  const h = horo(m, date);
  type Part = { palaceNames: string[]; palaceIndex: number; transformations?: { type: string; star: string; palaceIndex: number }[]; stars?: { name: string; palaceIndex: number }[] };
  const add = (key: "dai" | "nien" | "nguyet", part: Part) => {
    out.ten[key] = part.palaceNames;
    out.menh[key] = part.palaceIndex;
    for (const t of part.transformations || []) out.hoa.push({ tang: key, loai: hoaOf(t.type), sao: t.star, i: t.palaceIndex });
  };
  add("dai", h.decade as unknown as Part);
  if (v.tang === "nien" || v.tang === "nguyet") { add("nien", h.year as unknown as Part); out.luu = ((h.year as unknown as Part).stars || []).map((s) => ({ name: s.name, i: s.palaceIndex })); }
  if (v.tang === "nguyet") add("nguyet", h.month as unknown as Part);
  return out;
}
export const namTrongDaiHan = (m: LaSo, d: number) => { const x = m.decades[d]; const a: { y: number; tuoi: number; cc: string }[] = []; for (let y = x.fromYear; y <= x.toYear; y++) a.push({ y, tuoi: y - m.lunar.year + 1, cc: `${CAN[(((y - 4) % 10) + 10) % 10]} ${CHI[mod(y - 4)]}` }); return a; };
export const thangTrongNam = (m: LaSo, y: number) => { const a: { mo: number; i: number; cung: string }[] = []; for (let mo = 1; mo <= 12; mo++) { const h = horo(m, lunarDate(y, mo)); a.push({ mo, i: h.month.palaceIndex, cung: m.palaces[h.month.palaceIndex].name }); } return a; };
export const TANG: Record<string, string> = { dai: "Đại hạn", nien: "Lưu niên", nguyet: "Lưu nguyệt" };
export const TANG_NGAN: Record<string, string> = { dai: "Đ", nien: "N", nguyet: "T" };

/* ---------------- Quan hệ giữa các cung ---------------- */
const CUC_TAMHOP: Record<number, [string, string]> = { 0: ["Thủy", "Thân Tý Thìn"], 1: ["Kim", "Tỵ Dậu Sửu"], 2: ["Hỏa", "Dần Ngọ Tuất"], 3: ["Mộc", "Hợi Mão Mùi"] };
export const quanHe = (i: number) => ({ xung: mod(i + 6), tamHop: [mod(i + 4), mod(i + 8)] as [number, number], giap: [mod(i - 1), mod(i + 1)] as [number, number], nhiHop: mod(1 - i) });

export const allStars = (p: Cung) => [...p.major, ...p.good, ...p.bad, ...p.misc];
const has = (p: Cung, n: string) => allStars(p).some((s) => s.name === n);
const GIAP: [string, string, string][] = [["Văn Xương", "Văn Khúc", "tốt"], ["Tả Phụ", "Hữu Bật", "tốt"], ["Thiên Khôi", "Thiên Việt", "tốt"], ["Thái Dương", "Thái Âm", "tốt"],
  ["Kình Dương", "Đà La", "xấu"], ["Địa Không", "Địa Kiếp", "xấu"], ["Hỏa Tinh", "Linh Tinh", "xấu"]];

export type SaoMang = Sao & { loai: string; tu?: string };
function saoMangDen(p: Cung): SaoMang[] {
  const out: SaoMang[] = [];
  for (const s of p.major) out.push({ ...s, loai: "chinh" });
  for (const s of p.good) if (PHU[s.name]) out.push({ ...s, loai: PHU[s.name].cat ? "cat" : "phu" });
  for (const s of p.bad) if (PHU[s.name]) out.push({ ...s, loai: "sat" });
  for (const s of p.misc) if (s.hoa) out.push({ ...s, loai: "phu" });
  return out;
}

export type QuanHeCung = { loai: string; den: number[]; ten: string; y: string; sao: SaoMang[]; nhe?: boolean };
export type GiaiThich = { p: Cung; vcd: boolean; muon: Sao[]; rel: QuanHeCung[]; cat: string[]; sat: string[]; linhVuc: string; patterns: Pattern[] };
export function giaiThich(m: LaSo, i: number): GiaiThich {
  const p = m.palaces[i], q = quanHe(i);
  const P = (k: number) => m.palaces[k];
  const vcd = p.major.length === 0;
  const rel: QuanHeCung[] = [];
  const xp = P(q.xung);
  rel.push({ loai: "xung", den: [q.xung], ten: `Xung chiếu từ ${xp.name}`,
    y: `${xp.name} nằm đối diện, chiếu thẳng vào ${p.name}. Sao bên đó tác động mạnh, gần như cùng ngồi trong cung.` + (vcd ? ` ${p.name} không có chính tinh nên mượn sao của cung này để đọc.` : ""),
    sao: saoMangDen(xp) });
  const [a, b] = q.tamHop.map(P);
  const [hanhTH, bo] = CUC_TAMHOP[i % 4];
  rel.push({ loai: "tamhop", den: q.tamHop, ten: `Tam hợp với ${a.name} và ${b.name}`,
    y: `Ba cung cách đều nhau, cùng thế tam hợp ${hanhTH} (${bo}), đỡ lưng cho nhau. ${p.name} mạnh hay yếu phải xem cả hai cung này.`,
    sao: [...saoMangDen(a).map((s) => ({ ...s, tu: a.name })), ...saoMangDen(b).map((s) => ({ ...s, tu: b.name }))] });
  const [l, r] = q.giap.map(P);
  const cap = GIAP.filter(([x, y]) => (has(l, x) && has(r, y)) || (has(l, y) && has(r, x)));
  rel.push({ loai: "giap", den: q.giap, ten: `Giáp bởi ${l.name} và ${r.name}`,
    y: cap.length ? `Hai cung kề bên kẹp lấy ${p.name}. Ở đây có ${cap.map(([x, y, t]) => `${x} và ${y} giáp (giáp ${t})`).join("; ")}.`
      : `Hai cung kề bên kẹp lấy ${p.name}. Giáp chỉ đáng kể khi hai bên có cặp sao đi đôi như Xương Khúc, Tả Hữu hay Kình Đà; lá số này không có cặp nào như vậy ở đây.`,
    sao: cap.flatMap(([x, y]) => [{ name: x, loai: "phu" }, { name: y, loai: "phu" }]), nhe: !cap.length });
  const n = P(q.nhiHop);
  rel.push({ loai: "nhihop", den: [q.nhiHop], ten: `Nhị hợp với ${n.name}`,
    y: `Cặp cung hợp nhau theo địa chi (${p.chi} hợp ${n.chi}). Ảnh hưởng nhẹ hơn tam hợp, thường xem thêm khi luận kỹ.`,
    sao: saoMangDen(n).filter((s) => s.loai === "chinh"), nhe: true });
  const four = [i, q.xung, ...q.tamHop].map(P);
  const cat: string[] = [], sat: string[] = [];
  for (const c of four) for (const s of allStars(c)) {
    if (PHU[s.name] && PHU[s.name].cat) cat.push(s.name);
    if (PHU[s.name] && PHU[s.name].sat) sat.push(s.name);
    if (s.hoa === "Kỵ") sat.push(`${s.name} hóa Kỵ`);
    else if (s.hoa) cat.push(`${s.name} hóa ${s.hoa}`);
  }
  return { p, vcd, muon: vcd ? xp.major : [], rel, cat, sat, linhVuc: CUNG[p.name], patterns: m.patterns.filter((x) => (x as { palaceIndex?: number }).palaceIndex === i) };
}

/* ---------------- Luận mẫu ---------------- */
const NGUON = ["Tân Biên, phần II", "Toàn Thư, quyển 2", "Thiên Lương, Nghiệm lý", "Phú giải"];
export type CauSach = { t: string; can: string[]; n: string; muc: string };
export function luanCung(m: LaSo, i: number): { ketLuan: string; cau: CauSach[] } {
  const p = m.palaces[i], q = quanHe(i);
  const xp = m.palaces[q.xung];
  const sao = p.major.length ? p.major : xp.major;
  const muon = !p.major.length;
  const lv = CUNG[p.name];
  const cau: CauSach[] = [];
  let ketLuan: string;
  if (!sao.length) {
    ketLuan = `Về ${lv}, cung này để trống cả chính tinh lẫn sao mượn, nên đọc qua phụ tinh và tam hợp.`;
  } else {
    const s0 = CHINH[sao[0].name] || ({} as ChinhTinh);
    const sang = sao.every((s) => SANG(s.br));
    const ham = sao.some((s) => s.br === "Hãm");
    const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
    ketLuan = `${cap(sang ? s0.tot : ham ? s0.xau : s0.tot)}${sao[1] && CHINH[sao[1].name] ? `, thêm nét ${CHINH[sao[1].name].tot.split(",")[0]}` : ""}.`;
    cau.push({ t: `${muon ? `Cung vô chính diệu, mượn ${sao.map((s) => s.name).join(" và ")} ở ${xp.name}.` : `${sao.map((s) => `${s.name}${s.br ? ` (${s.br})` : ""}`).join(" và ")} tọa thủ.`} ${s0.tinh ? `${sao[0].name} là ${s0.tinh}.` : ""} ${sang ? "Sao đóng chỗ sáng nên mặt tốt dễ phát huy." : ham ? `Có sao hãm địa nên dễ lộ mặt trái: ${s0.xau}.` : "Sao ở thế bình, tốt xấu tùy sao đi kèm."}`, can: sao.map((s) => s.name), n: NGUON[0], muc: "theo sách" });
  }
  const hoa = allStars(p).filter((s) => s.hoa);
  for (const s of hoa) cau.push({ t: `${s.name} hóa ${s.hoa} ngay trong cung: ${HOA_Y[s.hoa as Hoa]}.`, can: [s.name], n: NGUON[1], muc: "theo sách" });
  const cat = p.good.filter((s) => PHU[s.name] && PHU[s.name].cat);
  if (cat.length) cau.push({ t: `Có ${cat.map((s) => s.name).join(", ")} trợ lực: ${[...new Set(cat.map((s) => PHU[s.name].y))].join("; ")}.`, can: cat.map((s) => s.name), n: NGUON[3], muc: "theo sách" });
  const sat = p.bad.filter((s) => PHU[s.name]);
  if (sat.length) cau.push({ t: `Có ${sat.map((s) => s.name).join(", ")} đi cùng: ${[...new Set(sat.map((s) => PHU[s.name].y))].join("; ")}. Nói ở mức xu hướng.`, can: sat.map((s) => s.name), n: NGUON[3], muc: "xu hướng" });
  if (p.tuan || p.triet) cau.push({ t: `Cung gặp ${p.tuan ? "Tuần" : ""}${p.tuan && p.triet ? " và " : ""}${p.triet ? "Triệt" : ""}: theo Nam phái, cái tốt bị chiết giảm ở tiền vận, cái xấu cũng được chế bớt.`, can: [p.tuan ? "Tuần" : "Triệt"], n: NGUON[2], muc: "xu hướng" });
  return { ketLuan, cau };
}

/** Tuần, Triệt: nhãn nằm trên biên chung của hai cung (a, b kề nhau) hoặc trên một cung (a = b). */
export function tuanTriet(m: LaSo) {
  const out: { k: "tuan" | "triet"; a: number; b: number }[] = [];
  for (const k of ["tuan", "triet"] as const) {
    const idx = m.palaces.filter((p) => p[k]).map((p) => p.i);
    for (const i of idx) if (idx.includes(mod(i + 1))) out.push({ k, a: i, b: mod(i + 1) });
    if (idx.length === 1) out.push({ k, a: idx[0], b: idx[0] });
  }
  return out;
}

/** Lá số mẫu (lá số giả dùng cho ảnh và thử). */
export const MAU: DauVao = { lich: "duong", d: "1990-09-19", gio: "20:00", chi: null, gt: "nam", ten: "Lá số mẫu" };
