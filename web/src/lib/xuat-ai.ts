/* Tạo bản tóm tắt Markdown chuẩn chỉnh của lá số Tử Vi & Bát Tự để người dùng sao chép sang AI (ChatGPT, Gemini, Claude).
   Giữ chặt nguyên tắc riêng tư: ẩn tên và nơi sinh khi anTen = true (hoặc hồ sơ mẫu);
   khi anNgay = true (Tử Vi), ẩn ngày tháng năm sinh dương/âm bằng số, chỉ giữ Tứ trụ Can Chi. */
import type { BaiLuan, Khoi, PhieuLuan } from "./bat-tu/doi";
import { HANH, TRU, TEN_TRU, amDuong, type Phieu, type PhieuMay, type QuanHe } from "./bat-tu/phieu";
import { namDV } from "./bat-tu/van";
import type { HoSo } from "./ho-so";
import type { BaiLuanNen } from "./luan/tu-vi";
import {
  HOA_Y,
  mod,
  type Cung,
  type Hoa,
  type LaSo,
  type Sao,
  type Van,
  type VanChon,
} from "./tuvi/core";

const MAU_TEN = new Set(["Lá số mẫu", "Lá số giả"]);
const HOA_THU_TU: Hoa[] = ["Lộc", "Quyền", "Khoa", "Kỵ"];
const sachMaBang = (s: string) => s.replace(/\s*\([A-ZĐ]{2,4}-\d+[a-z]?\)/g, "").trim();

export async function chepVanBan(text: string): Promise<boolean> {
  if (typeof window !== "undefined") {
    (window as unknown as { __hhChepAI?: string }).__hhChepAI = text;
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* thử fallback execCommand bên dưới */
  }
  if (typeof document === "undefined") return false;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  ta.style.top = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

function dinhDangSao(s: Sao): string {
  const parts = [s.name];
  if (s.br) parts.push(`(${s.br})`);
  if (s.hoa) parts.push(`[Hóa ${s.hoa}]`);
  return parts.join(" ");
}

function moTaTangTuVi(m: LaSo, vc: VanChon): string {
  if (vc.tang === "goc") return "Bản mệnh nguyên cục";
  const dh = m.decades[vc.d];
  if (vc.tang === "dai") return dh ? `Đại hạn ${dh.fromAge}–${dh.toAge} tuổi (cung ${dh.palace})` : "Đại hạn";
  if (vc.tang === "nien") return `Lưu niên ${vc.y}`;
  return `Lưu nguyệt tháng ${vc.mo} âm lịch năm ${vc.y}`;
}

export function taoVanBanAITuVi({
  m,
  van,
  vc,
  baiNen,
  anTen,
  anNgay,
}: {
  m: LaSo;
  van: Van;
  vc: VanChon;
  baiNen: BaiLuanNen | null;
  anTen: boolean;
  anNgay: boolean;
}): string {
  const dong: string[] = [];
  const tenHien = !anTen && m.ten && !MAU_TEN.has(m.ten.trim()) ? m.ten.trim() : "";
  const [y, mo, d] = m.date.split("-");

  dong.push("# Dữ liệu lá số Tử Vi (Nam phái · Vấn Thiên Các)");
  dong.push("");
  dong.push("## 1. Thông tin gốc & Bản mệnh");
  if (tenHien) dong.push(`- **Họ tên:** ${tenHien}`);
  dong.push(`- **Giới tính:** ${m.gt}`);
  if (!anNgay) {
    dong.push(`- **Dương lịch:** ${+d}/${+mo}/${y}${m.inp.gio ? `, ${m.inp.gio}` : ""}`);
    dong.push(`- **Âm lịch:** ${m.lunar.day}/${m.lunar.month}${m.lunar.leap ? " (nhuận)" : ""} năm ${m.namCC}, giờ ${m.gioChi}`);
  }
  dong.push(`- **Tứ trụ Can Chi:** ${m.tuTru.join(" · ")}`);
  dong.push(`- **Âm dương & Cục:** ${m.amDuong} · ${m.cuc}`);
  if (m.napAm || m.menhCuc) {
    dong.push(`- **Bản mệnh nạp âm:** ${[m.napAm, m.menhCuc, m.thuanLy].filter(Boolean).join(" · ")}`);
  }
  dong.push(`- **Mệnh chủ / Thân chủ:** Mệnh chủ ${m.menhChu} (${m.palaces[m.life].chi}) · Thân chủ ${m.thanChu} (${m.palaces[m.body].chi})`);
  dong.push(`- **Cung Mệnh / Cung Thân:** Mệnh tại ${m.palaces[m.life].chi} · Thân cư ${m.palaces[m.body].name} (${m.palaces[m.body].chi})`);
  dong.push(`- **Năm xem & Vận đang chọn:** Năm ${m.viewYear} (${m.age} tuổi mụ) · ${moTaTangTuVi(m, vc)}`);

  dong.push("");
  dong.push("## 2. Tứ Hóa nguyên cục");
  for (const h of HOA_THU_TU) {
    let tim: { sao: string; cung: string } | null = null;
    for (const p of m.palaces) {
      for (const s of [...p.major, ...p.good, ...p.bad, ...p.misc]) {
        if (s.hoa === h) {
          tim = { sao: s.name, cung: p.name };
          break;
        }
      }
      if (tim) break;
    }
    dong.push(`- **Hóa ${h}:** ${tim ? `${tim.sao} tại cung ${tim.cung}` : "Chưa an"} (${HOA_Y[h]})`);
  }

  dong.push("");
  dong.push("## 3. Chi tiết 12 cung trên lá số");
  for (const p of m.palaces as Cung[]) {
    const nhan: string[] = [];
    if (p.life) nhan.push("Mệnh");
    if (p.body) nhan.push("Thân");
    if (p.tuan) nhan.push("Tuần");
    if (p.triet) nhan.push("Triệt");
    const tieuDe = `### Cung ${p.name} (${p.cc})${nhan.length ? ` [${nhan.join(" · ")}]` : ""}`;
    dong.push(tieuDe);
    if (p.dh) dong.push(`- **Đại hạn:** ${p.dh.from}–${p.dh.to} tuổi (${p.dh.fy}–${p.dh.ty})`);

    if (p.major.length) {
      dong.push(`- **Chính tinh:** ${p.major.map(dinhDangSao).join(", ")}`);
    } else {
      const doi = m.palaces[mod(p.i + 6)];
      const muon = doi.major.length ? doi.major.map(dinhDangSao).join(", ") : "không có";
      dong.push(`- **Chính tinh:** Vô chính diệu (mượn từ ${doi.name}: ${muon})`);
    }
    if (p.good.length) dong.push(`- **Cát tinh & phụ tinh tốt:** ${p.good.map(dinhDangSao).join(", ")}`);
    if (p.bad.length) dong.push(`- **Sát tinh & phụ tinh lưu ý:** ${p.bad.map(dinhDangSao).join(", ")}`);
    if (p.misc.length) dong.push(`- **Tạp diệu:** ${p.misc.map(dinhDangSao).join(", ")}`);

    const vong = [p.scholar, p.growth, p.yearRing].filter(Boolean);
    const th = m.tieuHan[p.i];
    if (vong.length || th) {
      dong.push(`- **Ba vòng & Tiểu hạn:** ${[...vong, th ? `Tiểu hạn ${th}` : ""].filter(Boolean).join(" · ")}`);
    }
    const luuCung = van.luu.filter((x) => x.i === p.i).map((x) => x.name);
    if (luuCung.length) dong.push(`- **Sao lưu năm ${vc.y}:** ${luuCung.join(", ")}`);
  }

  if (baiNen && baiNen.chuong.length) {
    dong.push("");
    dong.push("## 4. Tóm tắt bài luận nền theo sách Nam phái");
    for (const ch of baiNen.chuong) {
      const tom = ch.van_ban.trim().split(/\n+/)[0] || ch.cau_mo;
      if (tom) dong.push(`- **${ch.cung}:** ${sachMaBang(tom)}`);
    }
  }

  dong.push("");
  dong.push("## 5. Gợi ý cách hỏi AI");
  dong.push(
    "Hãy dùng nguyên dữ liệu 12 cung, vị trí sao và miếu/vượng/hãm đã an ở trên theo Tử Vi Nam phái (không tự lập lại lá số hay chuyển sang Bắc phái). Khi trả lời, xưng \"bạn\", giải thích bằng ngôn ngữ đời thường rõ ràng kèm hướng xử lý thực tế, tránh phán đoán tuyệt đối về tuổi thọ hay bệnh tật.",
  );
  return dong.join("\n");
}

function trichDoanDau(khoi: Khoi[]): string {
  for (const k of khoi) {
    if (k.kieu === "doan" && k.text.trim()) return sachMaBang(k.text);
  }
  return "";
}

export function taoVanBanAIBatTu({
  hs,
  p,
  may,
  qh,
  bai,
  pl,
  nguon,
  anTen,
}: {
  hs: HoSo;
  p: Phieu;
  may: PhieuMay;
  qh: QuanHe[];
  bai: BaiLuan | null;
  pl: PhieuLuan | null;
  nguon?: string;
  anTen: boolean;
}): string {
  const dong: string[] = [];
  const tenHien = !anTen && hs.ten && !MAU_TEN.has(hs.ten.trim()) && hs.ma !== "maubattugia94" ? hs.ten.trim() : "";
  const [y, mo, d] = hs.d.split("-");
  const kvNgay = p.khong_vong?.theo_tru_ngay?.chi_nguyen_cuc_roi_vao || [];
  const dm = p.dich_ma?.co_trong_nguyen_cuc || [];

  dong.push("# Dữ liệu lá số Bát Tự Tứ Trụ (Vấn Thiên Các)");
  dong.push("");
  dong.push("## 1. Thông tin gốc & Nhật chủ");
  if (tenHien) dong.push(`- **Họ tên:** ${tenHien}`);
  dong.push(`- **Giới tính:** ${hs.gt === "nu" ? "Nữ" : "Nam"}`);
  dong.push(`- **Ngày giờ sinh:** ${+d}/${+mo}/${y}${hs.lich === "am" ? " (âm lịch)" : ""}${hs.gio ? `, ${hs.gio}` : ", lập theo giờ Tý"}${p.dau_vao?.mui_gio ? ` · ${p.dau_vao.mui_gio}` : ""}`);
  if (p.am_lich?.chuoi) dong.push(`- **Âm lịch quy đổi:** ${p.am_lich.chuoi}`);
  dong.push(`- **Năm xem:** ${p.luu_nien[0]?.nam ?? hs.nx ?? ""}`);
  dong.push(`- **Nhật chủ:** ${p.nhat_chu.can} (${amDuong(p.nhat_chu.can)} ${p.nhat_chu.hanh})`);
  const than = pl?.nc?.["thân"] || may.cach_may?.than;
  if (than) dong.push(`- **Độ vượng Nhật chủ:** ${than}`);
  if (may.cach_may?.cach) dong.push(`- **Cách cục sơ bộ:** ${may.cach_may.cach}`);
  if (pl?.nen) {
    const ds = [
      pl.nen["dụng"] ? `Dụng: ${pl.nen["dụng"]}` : "",
      (pl.nen["hỉ"] || pl.nen["hỷ"]) ? `Hỷ: ${pl.nen["hỉ"] || pl.nen["hỷ"]}` : "",
      pl.nen["kỵ"] ? `Kỵ: ${pl.nen["kỵ"]}` : "",
    ].filter(Boolean);
    if (ds.length) dong.push(`- **Dụng / Hỷ / Kỵ:** ${ds.join(" · ")}`);
  }

  dong.push("");
  dong.push("## 2. Bảng Tứ Trụ (Năm · Tháng · Ngày · Giờ)");
  p.tu_tru.forEach((tr, idx) => {
    const key = TRU[idx];
    const tenTru = key ? TEN_TRU[key] : tr.tru;
    const tang = tr.tang_can.map((tc) => `${tc.can} (${tc.thap_than}, ${tc.vi_tri})`).join(", ");
    const ghiChu: string[] = [];
    if (kvNgay.includes(tr.chi)) ghiChu.push("Không vong");
    if (dm.includes(tr.chi)) ghiChu.push("Dịch Mã");
    dong.push(
      `- **Trụ ${tenTru}:** ${tr.can_chi} · Thập thần Can: ${key === "ngay" ? "Nhật chủ" : tr.thap_than_can} · Tàng can: ${tang || "không"} · Trường sinh: ${tr.truong_sinh_nhat_chu?.he_duong_thuan_am_nghich || ""}${ghiChu.length ? ` · [${ghiChu.join(", ")}]` : ""}`,
    );
  });

  dong.push("");
  dong.push("## 3. Tỉ lệ Ngũ hành & Quan hệ nguyên cục");
  const lucStr = HANH.map((h) => `${h} ${Math.round((may.luc_ngu_hanh[h] || 0) * 100)}%`).join(", ");
  dong.push(`- **Lực Ngũ hành:** ${lucStr}`);
  dong.push(`- **Quan hệ Hợp / Xung / Hình / Hại / Phá:** ${qh.length ? qh.map((q) => q.nhan).join("; ") : "Không có quan hệ nổi bật"}`);

  dong.push("");
  dong.push("## 4. Đại vận & Lưu niên");
  if (p.khoi_van) {
    dong.push(`- **Khởi vận:** ${p.khoi_van.ngay_khoi_van} · đi ${p.khoi_van.chieu}`);
  }
  dong.push("- **10 Đại vận:** " + p.dai_van.map((dv) => `${dv.can_chi} (${dv.tuoi} tuổi, ${namDV(dv).join("–")})`).join("; "));
  dong.push("- **Lưu niên gần đây:** " + p.luu_nien.map((ln) => `${ln.nam} ${ln.can_chi} (${ln.tuoi_duong_lich} tuổi)`).join("; "));

  if (bai) {
    dong.push("");
    dong.push(`## 5. Tóm tắt bài luận hiện hành (${nguon === "nen" ? "Xem ngay" : "Luận sâu"})`);
    for (const m of bai.mo) {
      const tom = trichDoanDau(m.khoi);
      if (tom) dong.push(`- **${m.ten}:** ${tom}`);
    }
    for (const c of bai.chuong) {
      const tom = trichDoanDau(c.khoi) || c.muc.map((x) => trichDoanDau(x.khoi)).find(Boolean) || "";
      if (tom) dong.push(`- **Chương ${c.so}. ${c.ten}:** ${tom}`);
    }
  }

  dong.push("");
  dong.push("## 6. Gợi ý cách hỏi AI");
  dong.push(
    "Hãy dùng nguyên Tứ Trụ và Đại vận đã lập theo ranh 24 Tiết khí ở trên (không tự đổi trụ tháng/năm theo Tết âm lịch). Giải thích theo ngữ cảnh đời sống hiện đại bằng tiếng Việt tự nhiên, xưng \"bạn\", tách rõ điểm thuận và điểm cần lưu ý kèm hướng điều chỉnh thực tế.",
  );
  return dong.join("\n");
}
