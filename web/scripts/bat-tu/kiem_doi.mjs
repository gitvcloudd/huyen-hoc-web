// Kiểm bộ đổi phieu_luan.md và bai_luan.md sang JSON trên ba ca của goi_bat_tu/3_ca_mau_R12.0 (chỉ chạy ở máy nhà).
//   node scripts/bat-tu/kiem_doi.mjs
// Số cơ chế, chân dung, kết luận đối chiếu với BAO_CAO.md của gói. Chỉ in số đếm, không in nội dung.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { doiBaiLuan, doiPhieuLuan } from "../../src/lib/bat-tu/doi.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KHO = path.join(HERE, "..", "..", "..");
const MAU = path.join(KHO, "web", "src", "du-lieu", "bat-tu-mau");
const GOI = path.join(KHO, "goi_bat_tu", "3_ca_mau_R12.0");

// 1. Kiểm bài mẫu R12.4 (lá số giả 12/08/1994 07:20 nữ): không được thiếu trường nào của R12.4
let truot = 0;
{
  const bl = doiBaiLuan(fs.readFileSync(path.join(MAU, "bai_luan.md"), "utf8"));
  const pl = doiPhieuLuan(fs.readFileSync(path.join(MAU, "phieu_luan.md"), "utf8"), bl);
  const k = pl.chuong.flatMap((c) => c.k);
  const loi = [];
  if (!pl.dinhGiong) loi.push("thiếu DG (câu định giọng)");
  if (!pl.boMay?.nen || !pl.boMay?.can || !pl.boMay?.chi) loi.push("thiếu khối Cấu trúc lá số (BM_NEN/BM_CAN/BM_CHI)");
  if (k.some((x) => !x.ly)) loi.push("có K thiếu trường lý giải lý:");
  const coMaK = bl.chuong.some((c) => c.khoi.some((x) => x.kieu === "doan" && x.maK?.length) || c.muc.some((m) => m.khoi.some((x) => x.kieu === "doan" && x.maK?.length)));
  if (!coMaK) loi.push("bài chưa gắn <!-- K... -->");
  if (pl.thieu.length) loi.push(`còn thieu: ${pl.thieu.join("; ")}`);
  if (bl.chuong.length !== 10) loi.push(`bài có ${bl.chuong.length} chương`);
  if (loi.length) truot++;
  console.log(`${loi.length ? "✗" : " "} mẫu R12.4 (giả 12/08/1994): ${pl.coChe.length} cơ chế, ${pl.chanDung.length} chân dung, ${k.length} kết luận, ${pl.nam.length} năm, ${pl.thieu.length} trường thiếu${loi.length ? " → " + loi.join("; ") : ""}`);
}

// 2. Kiểm tương thích ngược với 3 ca R12.0 (nếu thư mục cục bộ tồn tại)
const MONG = { ca1: [6, 6, 45], ca2: [6, 6, 52], ca3: [5, 6, 49] };
const thieu = new Set();
for (const [ca, [nc, np, nk]] of Object.entries(MONG)) {
  if (!fs.existsSync(path.join(GOI, ca, "phieu_luan.md"))) continue;
  const bl = doiBaiLuan(fs.readFileSync(path.join(GOI, ca, "bai_luan.md"), "utf8"));
  const pl = doiPhieuLuan(fs.readFileSync(path.join(GOI, ca, "phieu_luan.md"), "utf8"), bl);
  const k = pl.chuong.flatMap((c) => c.k);
  const p = JSON.parse(fs.readFileSync(path.join(GOI, ca, "phieu.json"), "utf8"));
  const loi = [];
  if (pl.coChe.length !== nc) loi.push(`cơ chế ${pl.coChe.length}/${nc}`);
  if (pl.chanDung.length !== np) loi.push(`chân dung ${pl.chanDung.length}/${np}`);
  if (k.length !== nk) loi.push(`kết luận ${k.length}/${nk}`);
  if (!pl.nc || !pl.nen || !pl.kn) loi.push("thiếu NC/NEN/KN");
  if (!pl.chuong[2].d3 || !pl.chuong[4].t5 || !pl.chuong[6].h7) loi.push("thiếu D3/T5/H7");
  if (pl.nam.length !== p.luu_nien.length) loi.push(`năm ${pl.nam.length}/${p.luu_nien.length}`);
  if (pl.nam.some((n) => n.cuaSo.length < 2)) loi.push("năm có dưới 2 cửa sổ tháng");
  if (k.some((x) => !x.loi || !x.canCu || !x.canh || !x.dieuKien)) loi.push("kết luận thiếu lời/căn cứ/cảnh/điều kiện");
  if (bl.chuong.length !== 10) loi.push(`bài có ${bl.chuong.length} chương`);
  const c10 = bl.chuong.find((c) => c.so === 10);
  const bangDv = c10?.muc.find((m) => /đại vận/i.test(m.ten))?.khoi.find((x) => x.kieu === "bang");
  if (!bangDv) loi.push("không tách được bảng đại vận");
  const duKien = bl.mo.find((m) => /Dữ kiện/i.test(m.ten))?.khoi.find((x) => x.kieu === "bang");
  if (!duKien) loi.push("không tách được bảng dữ kiện đã khóa");
  const soDoan = bl.chuong.reduce((a, c) => a + c.khoi.length + c.muc.reduce((b, m) => b + m.khoi.length + m.con.reduce((x, y) => x + y.khoi.length, 0), 0), 0);
  pl.thieu.forEach((t) => thieu.add(t));
  const kd = pl.chuong.reduce((a, c) => a + c.khongDu.length, 0);
  if (loi.length) truot++;
  console.log(`${loi.length ? "✗" : " "} ${ca}: ${pl.coChe.length} cơ chế, ${pl.chanDung.length} chân dung, ${k.length} kết luận, ${kd} dòng không đủ căn cứ, ${pl.nam.length} năm (${pl.nam.reduce((a, n) => a + n.cuaSo.length, 0)} cửa sổ tháng); bài ${bl.chuong.length} chương, ${soDoan} khối, bảng đại vận ${bangDv ? bangDv.hang.length + " hàng" : "không"}${loi.length ? " → " + loi.join("; ") : ""}`);
}
console.log("\nTrường giao diện R12.4 cần mà ca cũ R12.0 chưa có:\n- " + ([...thieu].join("\n- ") || "(không)"));
console.log(truot ? `\n${truot} ca trượt` : "\nmẫu R12.4 + các ca R12.0 đổi đúng");
process.exit(truot ? 1 : 0);
