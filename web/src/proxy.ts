/* Chặn mọi trang và /api/* khi chưa nhập mã vào trang (YEU_CAU_VIEC2B.md mục 3; Next.js 16 gọi middleware là proxy).
   Không chặn: trang nhập mã /vao, POST /api/vao, robots.txt, và tệp tĩnh cần để vẽ trang nhập mã (mã JS, CSS, phông, biểu tượng,
   ảnh xem trước chung). Biến MA_VAO_TRANG trống (chạy máy nhà) thì không chặn gì.
   Trang bị chặn chuyển tới /vao?tiep=<đường dẫn>; phần # của đường dẫn (thông tin sinh) trình duyệt tự giữ qua lần chuyển. */
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_VAO, bamMa, bangNhau, maVaoTrang } from "@/lib/ma-vao";

export async function proxy(req: NextRequest) {
  const ma = maVaoTrang();
  if (!ma) return NextResponse.next();
  const co = req.cookies.get(COOKIE_VAO)?.value || "";
  if (co && bangNhau(co, await bamMa(ma))) return NextResponse.next();
  const { pathname, search } = req.nextUrl;
  if (pathname.startsWith("/api/")) return NextResponse.json({ loi: "Cần mã vào trang." }, { status: 401, headers: { "cache-control": "no-store" } });
  const vao = new URL("/vao", req.url);
  if (pathname !== "/") vao.searchParams.set("tiep", pathname + search);
  return NextResponse.redirect(vao);
}

export const config = {
  matcher: ["/((?!vao$|api/vao$|robots\\.txt$|_next/|phong/|bieu-tuong/|favicon\\.ico$|icon\\.png$|apple-icon\\.png$|manifest\\.webmanifest$|og\\.png$).*)"],
};
