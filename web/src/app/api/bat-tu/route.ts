/* POST /api/bat-tu: hồ sơ → phieu.json và phieu_may.json của bộ tính Bát tự (engine/bat_tu, không viết lại).
   Máy nhà: gọi cùng hàm Python web/api/bat_tu.py, chuyển nguyên văn kết quả (giống từng byte khi chạy thẳng script).
   Trên Vercel: hàm Python ở web/api/bat_tu.py chạy riêng (xem 07_BAN_GIAO_MA_WEB.md, Phần 10).
   Lỗi (YEU_CAU_HAU_TRUONG.md B6): trình duyệt chỉ nhận câu cho người đọc; thân yêu cầu tối đa 2 KB; nhật ký không có ngày sinh. */
import { chayPy } from "@/lib/bat-tu/chay-py";

export const maxDuration = 60;
const TOI_DA = 2048;
const tra = (loi: string, status: number) => Response.json({ loi }, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  const dai = Number(req.headers.get("content-length") || 0);
  if (dai > TOI_DA) return tra("Yêu cầu quá lớn.", 413);
  const than = await req.text();
  if (new TextEncoder().encode(than).length > TOI_DA) return tra("Yêu cầu quá lớn.", 413);
  let hs: unknown;
  try { hs = JSON.parse(than); } catch { return tra("Yêu cầu không hợp lệ.", 400); }
  if (!hs || typeof hs !== "object" || Array.isArray(hs) || "bai" in hs || "chay_ai" in hs || "buoc_tiep" in hs) return tra("Yêu cầu không hợp lệ.", 400);
  const kq = await chayPy(hs, { origin: new URL(req.url).origin });
  if (kq.code === 0) return new Response(kq.out, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
  console.error(`[api/bat-tu] lỗi bộ tính: mã ${kq.code}, ${kq.ms} ms`); // không ghi thân yêu cầu (có ngày sinh)
  if (kq.code === -2) return tra("Bộ tính chạy quá lâu. Thử lại sau ít phút.", 504);
  if (kq.code === -1) return tra("Máy chủ chưa chạy được bộ tính Bát Tự.", 503);
  let loi = "Bộ tính Bát Tự gặp lỗi khi lập lá số này. Thử lại sau.";
  try { const j = JSON.parse(kq.out); if (kq.code === 2 && j.loi) loi = j.loi; } catch { /* giữ câu mặc định */ }
  return tra(loi, kq.code === 2 ? 400 : 500);
}
