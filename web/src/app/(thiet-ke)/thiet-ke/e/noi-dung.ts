// Nội dung cho bản E: tab, từ điển thuật ngữ, sáu mặt của lục giác, chữ mẫu theo tầng.
// Chữ luận đều là MẪU (nguồn sách giả định), chờ bộ khớp luật thật.
import type { Chart, Palace } from "@/lib/tuvi";

export interface TabDef {
  id: string;
  label: string;
  palace?: string; // tên cung gắn với tab
}

// Thứ tự theo yêu cầu: Tổng quan, Tính cách, Sự nghiệp, Tài lộc, Tình cảm, Sức khỏe, Gia đạo, rồi các cung còn lại.
export const TABS: TabDef[] = [
  { id: "tong-quan", label: "Tổng quan" },
  { id: "tinh-cach", label: "Tính cách", palace: "Mệnh" },
  { id: "su-nghiep", label: "Sự nghiệp", palace: "Quan Lộc" },
  { id: "tai-loc", label: "Tài lộc", palace: "Tài Bạch" },
  { id: "tinh-cam", label: "Tình cảm", palace: "Phu Thê" },
  { id: "suc-khoe", label: "Sức khỏe", palace: "Tật Ách" },
  { id: "gia-dao", label: "Gia đạo", palace: "Điền Trạch" },
  { id: "phuc-duc", label: "Phúc Đức", palace: "Phúc Đức" },
  { id: "phu-mau", label: "Phụ Mẫu", palace: "Phụ Mẫu" },
  { id: "huynh-de", label: "Huynh Đệ", palace: "Huynh Đệ" },
  { id: "tu-tuc", label: "Tử Tức", palace: "Tử Tức" },
  { id: "thien-di", label: "Thiên Di", palace: "Thiên Di" },
  { id: "no-boc", label: "Nô Bộc", palace: "Nô Bộc" },
];

export const tabOfPalace = (name: string) => TABS.find((t) => t.palace === name)?.id ?? "tong-quan";

// Giải nghĩa khi rê chuột hoặc chạm.
export const GLOSSARY: Record<string, string> = {
  "Tuần": "Tuần Trung Không Vong: án ngữ hai cung liền nhau. Lối Nam phái đọc là sao tốt bị giảm, sao xấu được chế, rõ nhất ở tiền vận.",
  "Triệt": "Triệt Lộ Không Vong: án ngữ hai cung liền nhau, mạnh hơn Tuần ở nửa đời đầu.",
  "Miếu": "Mức sáng cao nhất của sao theo bảng miếu hãm (Tân Biên).",
  "Vượng": "Mức sáng thứ hai: sao phát huy tốt.",
  "Đắc": "Đắc địa: sao ở vị trí hợp, phát huy khá.",
  "Bình": "Bình hòa: sao ở mức trung bình.",
  "Hãm": "Hãm địa: sao mờ, nét xấu của sao dễ lộ.",
  "Hóa Lộc": "Một trong Tứ Hóa: thêm thuận lợi, tài lộc cho sao và cung mang nó.",
  "Hóa Quyền": "Một trong Tứ Hóa: thêm quyền hành, sức mạnh, đôi khi cứng.",
  "Hóa Khoa": "Một trong Tứ Hóa: thêm danh tiếng, học vấn, được giúp đỡ.",
  "Hóa Kỵ": "Một trong Tứ Hóa: điểm vướng, trắc trở của sao và cung mang nó.",
  "Tứ Hóa": "Lộc, Quyền, Khoa, Kỵ: bốn biến hóa an theo can năm (gốc) hoặc can của đại hạn, lưu niên.",
  "Tam phương tứ chính": "Cung đang xét, cung xung chiếu (đối diện) và hai cung tam hợp. Đọc một cung phải đọc cả bốn cung này.",
  "Giáp": "Hai cung kề hai bên cung đang xét; sao ở đó 'kẹp' cung giữa.",
  "Đại hạn": "Vận mười năm, mỗi đại hạn đóng ở một cung, đi thuận hoặc nghịch theo âm dương nam nữ.",
  "Tiểu hạn": "Hạn từng năm tính theo chi năm sinh, chạy vòng quanh 12 cung.",
  "Lưu niên": "Năm đang xét: cung có chi trùng chi năm đó, kèm Tứ Hóa và sao lưu của năm.",
  "Cục": "Ngũ hành cục, định từ can năm và cung Mệnh; quyết định tuổi khởi đại hạn.",
  "Mệnh chủ": "Sao chủ cung Mệnh, ở đây tính theo chi cung Mệnh (quy ước còn để ngỏ).",
  "Thân chủ": "Sao chủ cung Thân, tính theo chi năm sinh.",
  "Cung Thân": "Cung chỉ phần hậu vận và cách sống khi đã trưởng thành.",
  "Vô chính diệu": "Cung không có chính tinh; đọc bằng cách mượn sao cung đối diện.",
  "Cách cục": "Bộ sao có tên trong sách, ví dụ Cơ Nguyệt Đồng Lương.",
};

export interface Aspect {
  key: string;
  label: string;
  palace?: number;
  star: string;
  value: number; // 0–1, độ mạnh tương đối
}

function strength(p: Palace) {
  const bright = p.major.filter((s) => s.brightness && /Miếu|Vượng|Đắc/.test(s.brightness)).length;
  const dim = p.major.filter((s) => s.brightness === "Hãm").length;
  const v = 0.5 + bright * 0.13 - dim * 0.1 + p.good.length * 0.05 - p.bad.length * 0.07 + (p.major.some((s) => s.hoa === "loc") ? 0.08 : 0) - (p.major.some((s) => s.hoa === "ky") ? 0.08 : 0);
  return Math.max(0.2, Math.min(0.95, v));
}

function starOf(c: Chart, p: Palace) {
  if (p.major.length) return p.major.map((s) => s.name).join(" · ");
  const opp = c.palaces[(p.index + 6) % 12];
  return `mượn ${opp.major.map((s) => s.name).join(" · ") || opp.branch}`;
}

export function aspects(c: Chart): Aspect[] {
  const by = (name: string) => c.palaces.find((p) => p.name === name)!;
  const list: Aspect[] = [
    ["su-nghiep", "Sự nghiệp", "Quan Lộc"],
    ["tai-loc", "Tài lộc", "Tài Bạch"],
    ["tinh-cam", "Tình cảm", "Phu Thê"],
    ["tinh-cach", "Tính cách", "Mệnh"],
    ["suc-khoe", "Sức khỏe", "Tật Ách"],
  ].map(([key, label, name]) => {
    const p = by(name);
    return { key, label, palace: p.index, star: starOf(c, p), value: strength(p) };
  });
  const avg = list.reduce((s, a) => s + a.value, 0) / list.length;
  list.splice(3, 0, { key: "tong-hop", label: "Tổng hợp", star: "trung bình năm mặt", value: avg });
  return list;
}

export interface Reading {
  headline: string;
  summary: string;
  overview: string;
  advice: string[];
  tone: string;
  points: { text: string; cite: string }[];
  reasoning: string;
  terms: string[];
}

// Chữ mẫu cho một tab. `p` là cung của tab (Tổng quan dùng cung Mệnh).
export function reading(c: Chart, p: Palace, isOverview: boolean): Reading {
  const stars = p.major.length ? p.major.map((s) => s.name).join(" và ") : "cung vô chính diệu";
  const subject = isOverview ? "lá số" : `cung ${p.name}`;
  return {
    headline: isOverview ? "Câu tiêu đề mẫu tóm người trong một dòng" : `${p.name}: câu tiêu đề mẫu cho cung này`,
    summary: `Câu mẫu thứ nhất nói nét nổi bật nhất của ${subject}, rút từ ${stars}. Câu thứ hai nói điều thuận. Câu thứ ba nói chỗ cần để ý, ở mức xu hướng.`,
    overview: `Đoạn tổng quan mẫu của ${subject}. Bài thật sẽ do bộ khớp luật sinh ra từ các thẻ tri thức: mỗi câu dựa trên một luật đã khớp với lá số (sao, cung, Tứ Hóa, Tuần Triệt), kèm nguồn sách và độ chắc. Đoạn này chỉ giữ chỗ để thấy độ dài và nhịp đọc.`,
    advice: ["Lời khuyên mẫu thứ nhất, một câu ngắn, hành động được.", "Lời khuyên mẫu thứ hai, gắn với đại hạn đang chạy."],
    tone: `“Một câu định giọng mẫu cho ${subject}, đọc xong là nhớ.”`,
    points: [
      { text: `${stars} ${p.major[0]?.brightness ? `ở thế ${p.major[0].brightness} ` : ""}tại ${p.stemBranch}: luận điểm mẫu thứ nhất.`, cite: "Tân Biên, tr. — (giả định)" },
      { text: `Tam phương tứ chính của ${p.name}: luận điểm mẫu thứ hai.`, cite: "Toàn Thư, q. 2 (giả định)" },
      { text: p.tuan || p.triet ? `Cung gặp ${p.tuan ? "Tuần" : "Triệt"}: luận điểm mẫu theo lối Nam phái.` : "Tứ Hóa chiếu vào cung: luận điểm mẫu thứ ba.", cite: "Thiên Lương, Nghiệm lý (giả định)" },
    ],
    reasoning: `Suy luận mẫu: từ ${stars} và Tam phương tứ chính, theo sách đi đến kết luận ở trên. Mỗi bước sẽ truy được về luật và trang sách.`,
    terms: ["Tam phương tứ chính", p.tuan ? "Tuần" : p.triet ? "Triệt" : "Tứ Hóa", p.major.length ? (p.major[0].brightness ?? "Miếu") : "Vô chính diệu"],
  };
}

export const THREE_CARDS = [
  { title: "Điểm mạnh cốt lõi", text: "Hai câu mẫu về điểm mạnh nổi bật nhất, rút từ cung Mệnh và tam hợp." },
  { title: "Cách quan hệ", text: "Hai câu mẫu về cách người này gần gũi, làm việc với người khác." },
  { title: "Bài học trưởng thành", text: "Hai câu mẫu về điều cần học dần theo năm tháng, nói ở mức xu hướng." },
];
