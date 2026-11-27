/* Bài luận MẪU của PA4 (chuyển từ pa4_luan.js): mỗi đoạn mở bằng một câu in đậm nêu ý chính, sau đó diễn giải.
   Nguồn chữ là từ điển tính chất sao ngắn trong core.ts. Đây vẫn là bản mẫu; bài thật do bộ khớp luật sinh ra. */
import { CHINH, CUNG, HOA_Y, PHU, SANG, allStars, giaiThich, mod, quanHe, van, type ChinhTinh, type Cung, type GiaiThich, type Hoa, type LaSo, type Sao } from "./core";

export const cap = (t: string) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
export const va = (a: string[]) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1]);
const chinh = (s?: Sao | string): Partial<ChinhTinh> => CHINH[typeof s === "string" ? s : s?.name || ""] || {};
const dau = (s?: Sao) => (chinh(s).tot || "").split(",")[0].trim();
const BRL: Record<string, string> = { "Miếu": "miếu địa, chỗ sáng nhất", "Vượng": "vượng địa, chỗ sáng", "Đắc": "đắc địa, chỗ khá sáng", "Bình": "bình địa, không sáng không tối", "Hãm": "hãm địa, chỗ tối" };

/** Thẻ chủ đề: [mã, tên, cung] */
export const TABS: [string, string, string][] = [["tong", "Tổng quan", "Mệnh"], ["tai", "Tài lộc", "Tài Bạch"], ["nghiep", "Sự nghiệp", "Quan Lộc"], ["tinh", "Tình cảm", "Phu Thê"], ["tc", "Tính cách", "Mệnh"], ["sk", "Sức khỏe", "Tật Ách"],
  ["hd", "Anh em", "Huynh Đệ"], ["tt", "Con cái", "Tử Tức"], ["td", "Ra ngoài", "Thiên Di"], ["nb", "Bạn bè", "Nô Bộc"], ["dt", "Nhà cửa", "Điền Trạch"], ["pd", "Phúc đức", "Phúc Đức"], ["pm", "Cha mẹ", "Phụ Mẫu"]];
const LINH_VUC: Record<string, string> = { "Mệnh": "con người bạn", "Tài Bạch": "chuyện tiền bạc", "Quan Lộc": "công việc", "Phu Thê": "chuyện lứa đôi", "Tật Ách": "sức khỏe", "Huynh Đệ": "quan hệ anh chị em", "Tử Tức": "chuyện con cái", "Thiên Di": "những lúc ra ngoài, đi xa", "Nô Bộc": "quan hệ bạn bè, đồng nghiệp", "Điền Trạch": "nhà cửa, đất đai", "Phúc Đức": "đời sống tinh thần và phúc phần", "Phụ Mẫu": "quan hệ với cha mẹ, bề trên" };
export const cungCuaThe = (m: LaSo, tab: string) => { const t = TABS.find((x) => x[0] === tab); return m.palaces.find((p) => p.name === (t ? t[2] : "Mệnh")) as Cung; };
/** Thẻ chủ đề ứng với một cung (không lấy "Tính cách", vì Mệnh đã có "Tổng quan"). */
export const tabOf = (name: string) => (TABS.find((t) => t[2] === name && t[0] !== "tc") || TABS[0])[0];

export type Doan = { dam: string; than: string };

function nhanXetHoi(g: GiaiThich) {
  const d = g.cat.length - g.sat.length;
  if (d >= 3) return "nền đỡ khá dày, việc thuộc cung này thường có người giúp và dễ thành";
  if (d >= 1) return "thế tốt nhỉnh hơn, nhưng vẫn phải tự mình giữ nhịp";
  if (d === 0) return "tốt xấu cân nhau, kết quả phụ thuộc nhiều vào cách bạn xử sự";
  if (d >= -2) return "trở lực nhiều hơn trợ lực, nên đi chậm và chắc";
  return "trở lực khá nặng, cần tính trước đường lui";
}

function doanCotCach(m: LaSo, p: Cung, g: GiaiThich): Doan {
  const lv = LINH_VUC[p.name] || CUNG[p.name];
  const sao = p.major.length ? p.major : g.muon;
  if (!sao.length) return { dam: `Về ${lv}, cung ${p.name} để trống chính tinh và cũng không có sao để mượn.`, than: "Vì vậy cung này được đọc chủ yếu qua phụ tinh trong cung và qua tam hợp; nét chính của nó thường mờ, dễ đổi theo hoàn cảnh và người bên cạnh." };
  const s0 = sao[0], c0 = chinh(s0);
  const ten = va(sao.map((s) => s.name));
  const dam = p.major.length
    ? `Về ${lv}, ${ten} tọa thủ cho thấy ${c0.tot || "một nét riêng khó lẫn"}.`
    : `Về ${lv}, cung ${p.name} vô chính diệu nên mượn ${ten} từ ${m.palaces[mod(p.i + 6)].name}, mang nét ${c0.tot || "khó định"}.`;
  const cau: string[] = [];
  if (c0.tinh) cau.push(`${s0.name} là ${c0.tinh}${sao[1] && chinh(sao[1]).tinh ? `, còn ${sao[1].name} là ${chinh(sao[1]).tinh}` : ""}.`);
  const sang = sao.filter((s) => SANG(s.br)), ham = sao.filter((s) => s.br === "Hãm");
  if (sang.length === sao.length && sao[0].br) cau.push(`${sao.length > 1 ? "Các sao" : "Sao"} đóng ở ${BRL[sao[0].br]}, vì vậy mặt tốt dễ phát huy và ít bị kéo xuống.`);
  else if (ham.length) cau.push(`Tuy nhiên ${va(ham.map((s) => s.name))} ở ${BRL["Hãm"]}, nên mặt trái dễ lộ ra: ${chinh(ham[0]).xau || "dễ vướng việc lặt vặt"}.`);
  else if (sao[0].br) cau.push(`Sao ở thế ${sao[0].br.toLowerCase()}, nên tốt hay xấu tùy nhiều vào các sao đi kèm.`);
  if (!p.major.length) cau.push("Sao mượn thì tác động nhẹ hơn sao tọa thủ, nên những nét trên chỉ nên hiểu như xu hướng.");
  const hoa = allStars(p).filter((s) => s.hoa);
  for (const s of hoa) cau.push(`${hoa.indexOf(s) ? "Ngoài ra" : "Thêm vào đó"}, ${s.name} hóa ${s.hoa} ngay trong cung, tức là ${HOA_Y[s.hoa as Hoa]}${s.hoa === "Kỵ" ? "; đây là chỗ nên để tâm nhất" : ""}.`);
  if (p.tuan || p.triet) cau.push(`Cung gặp ${p.tuan && p.triet ? "cả Tuần lẫn Triệt" : p.tuan ? "Tuần" : "Triệt"}: theo Nam phái, cái tốt bị chiết giảm ở tiền vận, nhưng cái xấu cũng được chế bớt, thường về sau mới thấy rõ.`);
  return { dam, than: cau.join(" ") };
}

function doanTamPhuong(m: LaSo, p: Cung, g: GiaiThich): Doan {
  const q = quanHe(p.i), xp = m.palaces[q.xung], [a, b] = q.tamHop.map((k) => m.palaces[k]);
  const dam = `Xét cả tam phương tứ chính, ${p.name} hội về ${g.cat.length} sao tốt và ${g.sat.length} sao xấu, nên ${nhanXetHoi(g)}.`;
  const cau: string[] = [];
  const cat = p.good.filter((s) => PHU[s.name] && PHU[s.name].cat);
  if (cat.length) cau.push(`Ngay trong cung có ${va(cat.map((s) => s.name))} trợ lực, mang ý ${va([...new Set(cat.map((s) => PHU[s.name].y as string))])}.`);
  const sat = p.bad.filter((s) => PHU[s.name]);
  if (sat.length) cau.push(`${cat.length ? "Tuy nhiên" : "Trong cung lại"} có ${va(sat.map((s) => s.name))} đi cùng, dễ sinh chuyện ${va([...new Set(sat.map((s) => PHU[s.name].y as string))])}; đây là xu hướng, không phải điều chắc chắn.`);
  if (xp.major.length) cau.push(`Cung xung chiếu ${xp.name} có ${va(xp.major.map((s) => s.name))}, chiếu thẳng sang nên ${p.name} cũng mang ít nhiều nét ${dau(xp.major[0]) || "của cung ấy"}.`);
  const th = [a, b].filter((x) => x.major.length);
  if (th.length) cau.push(`Hai cung tam hợp ${a.name} và ${b.name} đỡ lưng với ${va(th.map((x) => x.major[0].name))}, vì vậy sức của ${p.name} còn tùy cả hai mặt đó.`);
  return { dam, than: cau.join(" ") };
}

function doanVan(m: LaSo, p: Cung, tong: boolean): Doan {
  const k = Math.max(0, m.curDecade), d = m.decades[k];
  const v = van(m, { tang: "nien", d: k, y: m.viewYear, mo: 1 });
  const tenDai = v.ten.dai ? v.ten.dai[p.i] : "", tenNien = v.ten.nien ? v.ten.nien[p.i] : "";
  const dam = `Trong đại hạn ${d.fromAge}–${d.toAge} tuổi, đóng ở cung ${d.palace}, cung ${p.name} đóng vai ${tenDai || "một cung phụ"} của vận.`;
  const cau: string[] = [];
  const hoaDai = v.hoa.filter((h) => h.tang === "dai" && h.i === p.i);
  if (hoaDai.length) cau.push(`Tứ Hóa của đại hạn rơi vào đây: ${va(hoaDai.map((h) => `${h.sao} hóa ${h.loai}`))}, nên mười năm này chuyện ${LINH_VUC[p.name] || "của cung"} ${hoaDai.some((h) => h.loai === "Kỵ") ? "dễ thành chỗ vướng, cần giữ nhịp chậm" : "có thêm thuận lợi, nên chủ động"}.`);
  else cau.push(`Tứ Hóa của đại hạn không rơi vào cung này, vì vậy trong mười năm ấy nét gốc của cung giữ vai chính, ít bị vận kéo lệch.`);
  const hoaNien = v.hoa.filter((h) => h.tang === "nien" && h.i === p.i);
  if (tong || hoaNien.length) cau.push(`Riêng năm ${m.viewYear}, theo lưu niên cung này là ${tenNien || "một cung phụ"}${hoaNien.length ? `, lại có ${va(hoaNien.map((h) => `${h.sao} hóa ${h.loai}`))} của năm ghé vào` : ""}; xem thêm hàng lưu niên dưới lá số để biết tháng nào cần giữ.`);
  return { dam, than: cau.join(" ") };
}

function loiKhuyen(m: LaSo, p: Cung, g: GiaiThich): Doan {
  const sao = p.major.length ? p.major : g.muon, c = chinh(sao[0]);
  const ky = allStars(p).some((s) => s.hoa === "Kỵ");
  const dam = c.tot ? `Nên dựa vào chỗ mạnh: ${dau(sao[0])}.` : "Nên đi từ những việc nhỏ, chắc tay.";
  const than = [
    c.tot ? `Chọn việc và cách sống cho phép nét ấy phát huy, thay vì cố sửa mình theo khuôn của người khác.` : "",
    c.xau ? `Đồng thời để ý mặt trái là ${c.xau}; nhận ra sớm thì dễ chỉnh.` : "",
    ky ? "Có hóa Kỵ trong cung nên những quyết định lớn ở mảng này nên hỏi thêm người tin cậy trước khi làm." : "",
    g.sat.length > g.cat.length ? "Khi vận không thuận, giữ nhịp chậm và chắc là đủ, đừng cố ép kết quả." : "Khi vận thuận, mạnh dạn nhận thêm việc, vì đỡ lưng ở tam phương khá vững.",
  ].filter(Boolean).join(" ");
  return { dam, than };
}

function baThe(m: LaSo) {
  const menh = m.palaces[m.life], g = giaiThich(m, m.life), sao = menh.major.length ? menh.major : g.muon;
  const s0 = sao[0], c0 = chinh(s0), s1 = sao[1];
  const nb = m.palaces.find((p) => p.name === "Nô Bộc") as Cung, pt = m.palaces.find((p) => p.name === "Phu Thê") as Cung;
  const saoOf = (p: Cung) => (p.major.length ? p.major : m.palaces[mod(p.i + 6)].major);
  const nbS = saoOf(nb)[0], ptS = saoOf(pt)[0];
  const manh = c0.tot
    ? `${cap(c0.tot)}. ${s1 && chinh(s1).tot ? `Thêm ${s1.name} nên còn ${dau(s1)}, hai nét này bổ cho nhau.` : SANG(s0.br) ? `${s0.name} đóng chỗ sáng nên những điểm mạnh này dễ được người khác thấy.` : "Những điểm mạnh này lộ rõ nhất khi bạn được tự chủ cách làm."}`
    : "Bạn linh hoạt, dễ thích nghi với hoàn cảnh. Điểm mạnh lộ ra rõ nhất qua những người và việc bạn chọn gắn bó.";
  const quanHeTxt = [
    nbS ? `Với bạn bè và đồng nghiệp, bạn thường gặp người ${chinh(nbS).tot || "có cá tính riêng"}${nb.bad.length ? ", nhưng cũng dễ có va chạm nếu không nói rõ từ đầu" : ""}.` : "Quanh bạn là những người khá khác nhau, khó gom về một kiểu.",
    ptS ? `Trong chuyện lứa đôi, người hợp với bạn thường ${dau(ptS)}${pt.bad.length || pt.major.some((s) => s.hoa === "Kỵ") ? "; cần kiên nhẫn ở những lúc hai người lệch nhịp" : "; nếu giữ được sự thẳng thắn thì quan hệ khá bền"}.` : "",
  ].filter(Boolean).join(" ");
  const ky = allStars(menh).find((s) => s.hoa === "Kỵ");
  const baiHoc = c0.xau
    ? `Mặt trái cần để ý là ${c0.xau}. ${ky ? `${ky.name} hóa Kỵ ở Mệnh khiến bạn dễ tự làm khó mình; học cách buông bớt là bài học lớn.` : "Nhận ra lúc nó trỗi lên và chậm lại nửa nhịp thì mọi việc trôi hơn."}`
    : "Bài học là giữ được hướng đi riêng khi hoàn cảnh xô đẩy. Có một vài nguyên tắc cố định sẽ giúp bạn đỡ chao đảo.";
  return { manh, quanHe: quanHeTxt, baiHoc };
}

export type BaiLuanMau = { p: Cung; g: GiaiThich; tieuDe: string; tomTat: string; doan: Doan[]; khuyen: Doan; ba: ReturnType<typeof baThe> | null };
export function luan(m: LaSo, tab: string): BaiLuanMau {
  const p = cungCuaThe(m, tab), g = giaiThich(m, p.i), tong = tab === "tong";
  const sao = p.major.length ? p.major : g.muon;
  const tieuDe = tong
    ? cap(`${chinh(sao[0]).tot ? (chinh(sao[0]).tot as string).split(",").slice(0, 2).join(",") : "linh hoạt, sống theo hoàn cảnh"}.`)
    : cap(`${p.name}: ${chinh(sao[0]).tot ? (chinh(sao[0]).tot as string).split(",")[0] : "đọc qua phụ tinh và tam hợp"}.`);
  const dh = m.decades[Math.max(0, m.curDecade)];
  const tomTat = tong
    ? `Mệnh an ở ${m.palaces[m.life].chi}${p.major.length ? ` có ${va(p.major.map((s) => s.name))}` : ", vô chính diệu"}; Thân cư ${m.palaces[m.body].name}. ${m.amDuong}, ${m.cuc}, ${m.menhCuc ? m.menhCuc.charAt(0).toLowerCase() + m.menhCuc.slice(1) : ""}, ${m.thuanLy.toLowerCase()}. Đang ở đại hạn ${dh.fromAge}–${dh.toAge} tuổi.`
    : `Cung ${p.name} nói về ${CUNG[p.name]}. Phần dưới đọc cung này theo sao tọa thủ, theo tam phương tứ chính và theo đại hạn bạn đang đi qua.`;
  return { p, g, tieuDe, tomTat, doan: [doanCotCach(m, p, g), doanTamPhuong(m, p, g), doanVan(m, p, tong)], khuyen: loiKhuyen(m, p, g), ba: tong ? baThe(m) : null };
}

/** Đường đi của Tứ Hóa năm sinh, viết thành câu. */
export function tuHoaCau(m: LaSo) {
  const out: { loai: string; t: string }[] = [];
  for (const q of m.palaces) for (const s of allStars(q)) if (s.hoa) out.push({ loai: s.hoa, t: `${s.name} hóa ${s.hoa} ở ${q.name}` });
  const thu = ["Lộc", "Quyền", "Khoa", "Kỵ"];
  out.sort((a, b) => thu.indexOf(a.loai) - thu.indexOf(b.loai));
  return out.length ? `Tứ Hóa năm sinh đi như sau: ${va(out.map((x) => x.t))}. Lộc và Khoa rơi vào đâu thì chỗ đó dễ được; Kỵ rơi vào đâu thì chỗ đó dễ vướng, nên đọc cung có Kỵ kỹ hơn.` : "Lá số này không ghi được Tứ Hóa năm sinh.";
}
