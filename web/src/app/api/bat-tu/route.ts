/* POST /api/bat-tu: hồ sơ → phieu.json và phieu_may.json của bộ tính Bát tự (engine/bat_tu, không viết lại).
   Máy nhà: gọi cùng hàm Python web/api/bat_tu.py, chuyển nguyên văn kết quả (giống từng byte khi chạy thẳng script).
   Trên Vercel: hàm Python ở web/api/bat_tu.py chạy riêng (xem báo cáo Việc 2 về cấu hình). */
import { chayPy } from "@/lib/bat-tu/chay-py";

export async function POST(req: Request) {
  let hs: unknown;
  try { hs = await req.json(); } catch { return Response.json({ loi: "Thân yêu cầu không phải JSON." }, { status: 400 }); }
  const kq = await chayPy(hs);
  if (kq.code !== 0) {
    let loi = "Không chạy được bộ tính Bát tự.";
    try { loi = JSON.parse(kq.out).loi || loi; } catch { /* giữ lời mặc định */ }
    return Response.json({ loi }, { status: kq.code === -1 ? 503 : 400 });
  }
  return new Response(kq.out, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}
