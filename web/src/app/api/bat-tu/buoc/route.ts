/* POST /api/bat-tu/buoc: chạy đúng 1 bước của đường luận chuyên sâu R12.5 (Step-Tick Serverless cho Vercel Hobby 60s).
   Trạng thái trung gian (tep_da_co) được giữ ở trình duyệt (localStorage) và kiểm danh sách trắng nghiêm ngặt ở máy chủ;
   không cần CSDL ngoài ($0), không gửi tên hay nơi sinh (B4). */
import { chayPy } from "@/lib/bat-tu/chay-py";
import { doiBaiLuan, doiPhieuLuan } from "@/lib/bat-tu/doi";

export const maxDuration = 60;
const TOI_DA = 256 * 1024;
const NO_STORE = { "cache-control": "no-store" };

export async function POST(req: Request) {
  const dai = Number(req.headers.get("content-length") || 0);
  if (dai > TOI_DA) return Response.json({ trang_thai: "loi", loi: "Yêu cầu quá lớn." }, { status: 413, headers: NO_STORE });
  const than = await req.text();
  if (new TextEncoder().encode(than).length > TOI_DA) {
    return Response.json({ trang_thai: "loi", loi: "Yêu cầu quá lớn." }, { status: 413, headers: NO_STORE });
  }
  let vao: Record<string, unknown>;
  try {
    vao = JSON.parse(than);
  } catch {
    return Response.json({ trang_thai: "loi", loi: "Yêu cầu không hợp lệ." }, { status: 400, headers: NO_STORE });
  }
  const ma = typeof vao?.ma === "string" ? vao.ma : "";
  if (!vao || typeof vao !== "object" || Array.isArray(vao) || !/^[a-z2-9]{8,24}$/.test(ma)) {
    return Response.json({ trang_thai: "loi", loi: "Mã hồ sơ không đúng." }, { status: 400, headers: NO_STORE });
  }
  const hsRaw = (vao.hs && typeof vao.hs === "object" && !Array.isArray(vao.hs) ? vao.hs : vao) as Record<string, unknown>;
  const hs: Record<string, unknown> = {
    lich: hsRaw.lich === "am" ? "am" : "duong",
    d: hsRaw.d,
    gio: hsRaw.gio ?? null,
    gt: hsRaw.gt === "nu" ? "nu" : "nam",
    nhuan: !!hsRaw.nhuan,
  };
  if (hsRaw.mien === "bac" || hsRaw.mien === "nam") hs.mien = hsRaw.mien;
  if (hsRaw.tz !== undefined && hsRaw.tz !== null && hsRaw.tz !== "") hs.tz = hsRaw.tz;
  if (hsRaw.nam_xem) hs.nam_xem = hsRaw.nam_xem;

  const tepDaCo = vao.tep_da_co && typeof vao.tep_da_co === "object" && !Array.isArray(vao.tep_da_co) ? vao.tep_da_co : {};
  const kq = await chayPy(
    { buoc_tiep: ma, hs, tep_da_co: tepDaCo },
    { origin: new URL(req.url).origin, hanMs: 58000 },
  );
  if (kq.code === 0) {
    try {
      const j = JSON.parse(kq.out);
      if (j.xong && j.bai_luan) {
        const bai = doiBaiLuan(j.bai_luan);
        return Response.json(
          { trang_thai: "xong", nguon: j.nguon || "ai", phieu_luan: doiPhieuLuan(j.phieu_luan || "", bai), bai },
          { headers: NO_STORE },
        );
      }
      if (j.dang) {
        const res: Record<string, unknown> = {
          trang_thai: "dang",
          che_do: "buoc",
          tien_do: j.tien_do,
          tep_da_co: j.tep_da_co || {},
        };
        if (j.bai_luan) {
          const bai = doiBaiLuan(j.bai_luan);
          res.bai = bai;
          if (j.phieu_luan) res.phieu_luan = doiPhieuLuan(j.phieu_luan, bai);
        } else if (j.phieu_luan) {
          res.phieu_luan = doiPhieuLuan(j.phieu_luan);
        }
        return Response.json(res, { headers: NO_STORE });
      }
    } catch { /* rơi xuống báo lỗi */ }
  }
  let loi = kq.code === -2 ? "Bước luận AI chạy quá hạn chờ. Bạn bấm Thử lại để chạy tiếp từ bước dở." : "Không thực hiện được bước luận chuyên sâu.";
  try {
    const j = JSON.parse(kq.out);
    if (j?.loi) loi = j.loi;
  } catch { /* giữ mặc định */ }
  return Response.json({ trang_thai: "loi", loi }, { status: kq.code === 2 ? 400 : 503, headers: NO_STORE });
}
