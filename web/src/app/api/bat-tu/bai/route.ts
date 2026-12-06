/* GET /api/bat-tu/bai?ma=<mã hồ sơ>: bài luận và phiếu luận đã đổi sang JSON (hợp đồng ghi trong VIEC2_BAO_CAO.md).
   - Lá số giả: bài mẫu viết tay (web/src/du-lieu/bat-tu-mau).
   - Ba ca mẫu (người thật): chỉ ở máy nhà khi bật BAT_TU_CA_MAU=1, đọc qua hàm Python, không có trong bản triển khai.
   - Hồ sơ khác: trả {"trang_thai": "nen"} để trình duyệt dựng bài luận nền (bat_tu/v1).
   - Giả lập để dựng giao diện: &gia=dang trả trạng thái đang luận (lá số giả: bốn chương đầu đã xong), &gia=loi trả lỗi 503. */
import mau from "@/du-lieu/bat-tu-mau.json";
import { chayPy } from "@/lib/bat-tu/chay-py";
import { doiBaiLuan, doiPhieuLuan } from "@/lib/bat-tu/doi";
import { GIA_BAT_TU } from "@/lib/ho-so";

export const maxDuration = 60;

const TEN = ["Bản thể, tính cách và con đường học tập", "Gia đình, cha mẹ và các mối quan hệ xã hội", "Sự nghiệp, vị thế và cách tạo ra giá trị", "Tài chính, thu nhập và tích lũy", "Tình cảm, bạn đời và gia đình riêng", "Con cái, thế hệ sau và hậu vận", "Sức khỏe", "Di chuyển, nơi ở và tài sản cư trú", "Nguyên tắc làm việc, giấy tờ và trách nhiệm", "Đại vận, lưu niên và tổng kết"];
function giaLap(ma: string, gia: string) {
  if (gia === "loi") return Response.json({ trang_thai: "loi", loi: "Máy luận đang bận (lỗi giả lập)." }, { status: 503 });
  const xong = ma === GIA_BAT_TU.ma ? 4 : 0;
  const tien_do = { xong, tong: 10, cap_nhat: new Date().toISOString(), chuong: TEN.map((ten, i) => ({ so: i + 1, ten, trang_thai: i < xong ? "xong" : i === xong ? "dang" : "cho" })) };
  if (!xong) return Response.json({ trang_thai: "dang", tien_do }, { headers: { "cache-control": "no-store" } });
  const bai = { ...mau.bai, chuong: mau.bai.chuong.filter((c) => c.so <= xong) };
  return Response.json({ trang_thai: "dang", tien_do, phieu_luan: mau.phieu_luan, bai }, { headers: { "cache-control": "no-store" } });
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams, ma = q.get("ma") || "", gia = q.get("gia");
  if (!/^[a-z2-9]{8,24}$/.test(ma)) return Response.json({ trang_thai: "loi", loi: "Mã hồ sơ không đúng." }, { status: 400 });
  if (gia === "dang" || gia === "loi") return giaLap(ma, gia);
  if (ma === GIA_BAT_TU.ma) return Response.json({ trang_thai: "xong", ...mau });
  const origin = new URL(req.url).origin;
  const kq = await chayPy({ bai: ma }, { origin });
  if (kq.code !== 0) return Response.json({ trang_thai: "nen" }, { headers: { "cache-control": "no-store" } });
  try {
    const j = JSON.parse(kq.out);
    if (j.loi_ai) return Response.json({ trang_thai: "nen", co_ai: true, loi_ai: j.loi_ai }, { headers: { "cache-control": "no-store" } });
    if (j.dang) {
      const res: Record<string, unknown> = { trang_thai: "dang", tien_do: j.tien_do };
      if (j.bai_luan) {
        const bai = doiBaiLuan(j.bai_luan);
        res.bai = bai;
        if (j.phieu_luan) res.phieu_luan = doiPhieuLuan(j.phieu_luan, bai);
      }
      return Response.json(res, { headers: { "cache-control": "no-store" } });
    }
    if (j.chua) return Response.json({ trang_thai: "nen", ...(j.co_ai ? { co_ai: true } : {}) }, { headers: { "cache-control": "no-store" } });
    const bai = doiBaiLuan(j.bai_luan);
    return Response.json({ trang_thai: "xong", nguon: j.nguon, phieu_luan: doiPhieuLuan(j.phieu_luan, bai), bai }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ trang_thai: "loi", loi: "Không đọc được bài luận." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const dai = Number(req.headers.get("content-length") || 0);
  if (dai > 2048) return Response.json({ trang_thai: "loi", loi: "Yêu cầu quá lớn." }, { status: 413 });
  const than = await req.text();
  if (new TextEncoder().encode(than).length > 2048) return Response.json({ trang_thai: "loi", loi: "Yêu cầu quá lớn." }, { status: 413 });
  let vao: Record<string, unknown>;
  try { vao = JSON.parse(than); } catch { return Response.json({ trang_thai: "loi", loi: "Yêu cầu không hợp lệ." }, { status: 400 }); }
  const ma = typeof vao?.ma === "string" ? vao.ma : "";
  if (!vao || typeof vao !== "object" || Array.isArray(vao) || !/^[a-z2-9]{8,24}$/.test(ma)) {
    return Response.json({ trang_thai: "loi", loi: "Mã hồ sơ không đúng." }, { status: 400 });
  }
  const hs: Record<string, unknown> = {
    chay_ai: ma,
    lich: vao.lich === "am" ? "am" : "duong",
    d: vao.d,
    gio: vao.gio ?? null,
    gt: vao.gt === "nu" ? "nu" : "nam",
    nhuan: !!vao.nhuan,
  };
  if (vao.mien === "bac" || vao.mien === "nam") hs.mien = vao.mien;
  if (vao.tz !== undefined && vao.tz !== null && vao.tz !== "") hs.tz = vao.tz;
  if (vao.nam_xem) hs.nam_xem = vao.nam_xem;
  if (vao.che_do === "buoc") hs.che_do = "buoc";
  const kq = await chayPy(hs, { origin: new URL(req.url).origin });
  if (kq.code === 0) {
    try {
      const j = JSON.parse(kq.out);
      if (j.dang) {
        return Response.json(
          { trang_thai: "dang", tien_do: j.tien_do, ...(j.che_do === "buoc" ? { che_do: "buoc" as const } : {}) },
          { headers: { "cache-control": "no-store" } },
        );
      }
      if (j.bai_luan) {
        const bai = doiBaiLuan(j.bai_luan);
        return Response.json({ trang_thai: "xong", nguon: j.nguon || "ai", phieu_luan: doiPhieuLuan(j.phieu_luan, bai), bai }, { headers: { "cache-control": "no-store" } });
      }
    } catch { /* rơi xuống báo lỗi chung */ }
  }
  let loi = "Không khởi chạy được bài luận chuyên sâu.";
  try { const j = JSON.parse(kq.out); if (j?.loi) loi = j.loi; } catch { /* giữ mặc định */ }
  return Response.json({ trang_thai: "loi", loi }, { status: kq.code === 2 ? 400 : 503, headers: { "cache-control": "no-store" } });
}
