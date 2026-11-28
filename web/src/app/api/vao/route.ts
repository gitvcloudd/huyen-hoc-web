/* POST /api/vao {"ma": "..."}: đúng mã vào trang thì đặt cookie HttpOnly, Secure, SameSite=Lax, hạn 30 ngày. */
import { COOKIE_VAO, HAN_COOKIE_GIAY, bamMa, bangNhau, maVaoTrang } from "@/lib/ma-vao";

export async function POST(req: Request) {
  const dung = maVaoTrang();
  const than = await req.text();
  if (than.length > 512) return Response.json({ loi: "Yêu cầu quá lớn." }, { status: 413 });
  let ma = "";
  try { ma = String(JSON.parse(than).ma || "").trim(); } catch { return Response.json({ loi: "Yêu cầu không hợp lệ." }, { status: 400 }); }
  if (!dung) return Response.json({ ok: true }); // máy nhà, không đặt mã: không cần cookie
  const [a, b] = await Promise.all([bamMa(ma), bamMa(dung)]);
  if (!ma || !bangNhau(a, b)) {
    await new Promise((x) => setTimeout(x, 600)); // làm chậm việc đoán mã
    return Response.json({ loi: "Mã chưa đúng. Kiểm tra lại với người gửi đường dẫn." }, { status: 401, headers: { "cache-control": "no-store" } });
  }
  const res = Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
  res.headers.append("set-cookie", `${COOKIE_VAO}=${b}; Path=/; Max-Age=${HAN_COOKIE_GIAY}; HttpOnly; Secure; SameSite=Lax`);
  return res;
}
