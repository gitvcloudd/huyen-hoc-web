// Dữ liệu suy thêm cho bản E2: sinh khắc Mệnh–Cục, âm dương thuận nghịch lý, bảng sao đầy đủ.
import { palaceOrder, type Chart, type Palace } from "@/lib/tuvi";

const HANH = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as const;
type Hanh = (typeof HANH)[number];
const SINH: Record<Hanh, Hanh> = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
const KHAC: Record<Hanh, Hanh> = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };

const hanhOf = (s: string): Hanh | undefined => HANH.find((h) => s.split(" ").includes(h));

// Tân Biên, "Những điều cần chú ý" điểm 4: bản Mệnh và Cục sinh khắc nhau thế nào.
export function menhCuc(c: Chart) {
  const m = hanhOf(c.naYin);
  const k = hanhOf(c.bureau);
  if (!m || !k) return { menh: m, cuc: k, rel: "", tone: "" as const };
  if (m === k) return { menh: m, cuc: k, rel: "Mệnh và Cục đồng hành", tone: "thuan" as const };
  if (SINH[k] === m) return { menh: m, cuc: k, rel: "Cục sinh Mệnh", tone: "thuan" as const };
  if (SINH[m] === k) return { menh: m, cuc: k, rel: "Mệnh sinh Cục", tone: "binh" as const };
  if (KHAC[m] === k) return { menh: m, cuc: k, rel: "Mệnh khắc Cục", tone: "binh" as const };
  return { menh: m, cuc: k, rel: "Cục khắc Mệnh", tone: "nghich" as const };
}

// Tân Biên, điểm 5: âm dương của năm sinh và của cung an Mệnh cùng chiều là thuận lý.
export function thuanNghich(c: Chart) {
  const namDuong = c.yinYang.startsWith("Dương");
  const cungDuong = c.lifePalace % 2 === 0; // Tý, Dần, Thìn, Ngọ, Thân, Tuất là cung dương
  const thuan = namDuong === cungDuong;
  return {
    thuan,
    text: `${namDuong ? "Năm dương" : "Năm âm"}, Mệnh an tại cung ${cungDuong ? "dương" : "âm"} (${c.palaces[c.lifePalace].branch}): ${thuan ? "âm dương thuận lý" : "âm dương nghịch lý"}`,
  };
}

export type StarKind = "Chính tinh" | "Cát tinh" | "Sát tinh" | "Tạp diệu" | "Vòng sao";
export interface StarRow { palace: Palace; name: string; brightness: string; kind: StarKind; hoa?: string }

export function starTable(c: Chart): StarRow[] {
  const rows: StarRow[] = [];
  const HOA = { loc: "Hóa Lộc", quyen: "Hóa Quyền", khoa: "Hóa Khoa", ky: "Hóa Kỵ" } as const;
  for (const p of palaceOrder(c)) {
    for (const s of p.major) rows.push({ palace: p, name: s.name, brightness: s.brightness ?? "", kind: "Chính tinh", hoa: s.hoa && HOA[s.hoa] });
    for (const s of p.good) rows.push({ palace: p, name: s.name, brightness: "", kind: "Cát tinh", hoa: s.hoa && HOA[s.hoa] });
    for (const s of p.bad) rows.push({ palace: p, name: s.name, brightness: "", kind: "Sát tinh", hoa: s.hoa && HOA[s.hoa] });
    for (const s of p.misc) rows.push({ palace: p, name: s.name, brightness: "", kind: "Tạp diệu", hoa: s.hoa && HOA[s.hoa] });
    for (const n of [p.growth, p.scholar, p.yearRing]) if (n) rows.push({ palace: p, name: n, brightness: "", kind: "Vòng sao" });
  }
  return rows;
}
