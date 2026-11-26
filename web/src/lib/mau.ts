// Nội dung MẪU cho bản thiết kế: luật khớp, bài luận, điểm các mặt.
// Toàn bộ là chữ giữ chỗ, nguồn sách là giả định. Sẽ thay bằng bộ khớp luật thật.
import type { Chart, Palace } from "./tuvi";

export interface RuleSample {
  text: string;
  source: string;
  level: "theo sách" | "đã kiểm" | "xu hướng";
}

const nguon = ["Tân Biên, phần II (giả định)", "Toàn Thư, quyển 2 (giả định)", "Thiên Lương, Nghiệm lý (giả định)", "Việt Viêm Tử (giả định)"];

function chinhTinh(p: Palace) {
  return p.major.length ? p.major.map((s) => s.name).join(", ") : "vô chính diệu";
}

export function rulesFor(chart: Chart, p: Palace): RuleSample[] {
  const opp = chart.palaces[(p.index + 6) % 12];
  const out: RuleSample[] = [];
  if (p.major.length) {
    const s = p.major[0];
    out.push({
      text: `${s.name} ${s.brightness ? `ở thế ${s.brightness} ` : ""}tọa cung ${p.name}: đoạn mẫu tả nét chính của sao khi đóng ở cung này, viết bằng lời thường, hai ba câu.`,
      source: nguon[0],
      level: "theo sách",
    });
  } else {
    out.push({
      text: `Cung ${p.name} vô chính diệu, mượn ${chinhTinh(opp)} ở cung ${opp.name} để đọc. Đoạn mẫu giải thích cách mượn sao và mức độ.`,
      source: nguon[0],
      level: "theo sách",
    });
  }
  const hoa = p.major.concat(p.good, p.misc).find((s) => s.hoa);
  if (hoa) {
    out.push({ text: `${hoa.name} hóa ${hoa.hoa === "loc" ? "Lộc" : hoa.hoa === "quyen" ? "Quyền" : hoa.hoa === "khoa" ? "Khoa" : "Kỵ"} tại ${p.name}: đoạn mẫu nói Hóa này đổi sắc thái cung ra sao.`, source: nguon[1], level: "theo sách" });
  }
  if (p.tuan || p.triet) {
    out.push({ text: `Cung gặp ${p.tuan ? "Tuần" : "Triệt"}: đoạn mẫu theo lối Nam phái, nói sao tốt bị chiết giảm ở tiền vận còn sao xấu được chế bớt.`, source: nguon[2], level: "xu hướng" });
  }
  if (p.bad.length) {
    out.push({ text: `Có ${p.bad.map((s) => s.name).join(", ")} trong cung: đoạn mẫu về sát tinh, nói ở mức xu hướng, không phán chắc.`, source: nguon[3], level: "xu hướng" });
  }
  if (out.length < 3) {
    out.push({ text: `Xung chiếu từ ${opp.name} (${chinhTinh(opp)}): đoạn mẫu về ảnh hưởng của cung đối diện.`, source: nguon[2], level: "theo sách" });
  }
  if (out.length < 3) {
    out.push({ text: `Hai cung giáp và tam hợp: đoạn mẫu tổng hợp thế cung khi đọc cả bốn cung cùng nhau.`, source: nguon[1], level: "đã kiểm" });
  }
  return out.slice(0, 4);
}

// Các mặt đời sống cho biểu đồ (điểm mẫu, tính tạm từ số cát tinh và sát tinh).
const MAT = [
  { key: "Mệnh", label: "Bản thân" },
  { key: "Quan Lộc", label: "Công việc" },
  { key: "Tài Bạch", label: "Tiền bạc" },
  { key: "Phu Thê", label: "Tình cảm" },
  { key: "Tật Ách", label: "Sức khỏe" },
  { key: "Nô Bộc", label: "Quan hệ" },
];

export function aspectScores(chart: Chart) {
  return MAT.map((m) => {
    const p = chart.palaces.find((x) => x.name === m.key)!;
    const bright = p.major.filter((s) => s.brightness && /Miếu|Vượng|Đắc/.test(s.brightness)).length;
    const raw = 50 + bright * 12 + p.good.length * 6 - p.bad.length * 8 + (p.major.some((s) => s.hoa === "loc") ? 8 : 0) - (p.major.some((s) => s.hoa === "ky") ? 8 : 0);
    return { ...m, palace: p.index, score: Math.max(15, Math.min(95, raw)) };
  });
}

export function headline(chart: Chart): string {
  const m = chart.palaces[chart.lifePalace];
  const star = m.major[0]?.name ?? "cung vô chính diệu";
  return `Người mang ${star} ở Mệnh: câu mẫu tóm người trong một dòng, chờ bộ luận thật.`;
}

export const THE_TOM_TAT = [
  { title: "Điểm mạnh", text: "Hai câu mẫu về điểm mạnh nổi bật nhất, rút từ cung Mệnh và tam hợp." },
  { title: "Cách quan hệ", text: "Hai câu mẫu về cách người này gần gũi, làm việc với người khác." },
  { title: "Bài học", text: "Hai câu mẫu về điều cần để ý, nói ở mức xu hướng." },
];

export interface Chapter {
  id: string;
  palace: Palace;
  title: string;
  lead: string;
  paragraphs: string[];
  basis: string;
}

export function essayChapters(chart: Chart, order: Palace[]): Chapter[] {
  return order.map((p) => {
    const majors = p.major.length ? p.major.map((s) => `${s.name}${s.brightness ? ` (${s.brightness})` : ""}`).join(", ") : "vô chính diệu";
    return {
      id: `cung-${p.index}`,
      palace: p,
      title: `Cung ${p.name}`,
      lead: `${majors} tại ${p.stemBranch}${p.tuan ? ", gặp Tuần" : ""}${p.triet ? ", gặp Triệt" : ""}.`,
      paragraphs: [
        `Đoạn mẫu thứ nhất của chương ${p.name}: nói nét chính của cung bằng lời thường, dẫn từ chính tinh và Tứ Hóa. Bài thật sẽ do bộ khớp luật sinh ra từ các thẻ tri thức, mỗi ý kèm nguồn sách và độ chắc.`,
        `Đoạn mẫu thứ hai: đọc cung cùng tam phương tứ chính, nêu chỗ thuận và chỗ cần để ý. Phần chưa kiểm ngoài mẫu sẽ chỉ nói ở mức xu hướng.`,
      ],
      basis: `${p.name} · ${majors}${p.good.length ? ` · ${p.good.slice(0, 3).map((s) => s.name).join(", ")}` : ""}`,
    };
  });
}
