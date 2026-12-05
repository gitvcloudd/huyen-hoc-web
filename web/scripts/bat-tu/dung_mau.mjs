// Dựng dữ liệu bài mẫu của lá số giả: đổi web/src/du-lieu/bat-tu-mau/{phieu_luan,bai_luan}.md sang bat-tu-mau.json.
//   node scripts/bat-tu/dung_mau.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { doiBaiLuan, doiPhieuLuan } from "../../src/lib/bat-tu/doi.ts";

const D = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "src", "du-lieu");
const bai = doiBaiLuan(fs.readFileSync(path.join(D, "bat-tu-mau", "bai_luan.md"), "utf8"));
const pl = doiPhieuLuan(fs.readFileSync(path.join(D, "bat-tu-mau", "phieu_luan.md"), "utf8"), bai);
fs.writeFileSync(path.join(D, "bat-tu-mau.json"), JSON.stringify({ nguon: "mau", phieu_luan: pl, bai }, null, 1) + "\n");
console.log(`bài mẫu: ${pl.coChe.length} cơ chế, ${pl.chanDung.length} chân dung, ${pl.chuong.flatMap((c) => c.k).length} kết luận, ${pl.nam.length} năm; bài ${bai.chuong.length} chương`);
