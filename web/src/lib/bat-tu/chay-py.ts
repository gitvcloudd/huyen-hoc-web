/* Chạy hàm Python web/api/bat_tu.py ở máy chủ (máy nhà): gửi JSON qua stdin, nhận JSON ở stdout.
   - Đường dẫn tuyệt đối tính từ gốc web/ lúc dựng (BAT_TU_GOC_DUNG, đặt trong next.config.ts), không theo thư mục đang chạy;
     đặt BAT_TU_WEB_GOC để chỉ chỗ khác.
   - Lệnh Python chọn qua biến BAT_TU_PYTHON (mặc định python trên Windows, python3 nơi khác).
   - BAT_TU_SCRIPT: tệp Python thay cho api/bat_tu.py (chỉ để kiểm, ví dụ giả Python treo).
   - Hạn chờ 30 giây (BAT_TU_HAN_CHO_MS để đổi khi kiểm); quá hạn thì dừng tiến trình, trả code -2 (YEU_CAU_HAU_TRUONG.md B6). */
import "server-only";
import { spawn } from "node:child_process";
import { COOKIE_VAO, bamMa, maVaoTrang } from "@/lib/ma-vao";

const GOC = process.env.BAT_TU_WEB_GOC || process.env.BAT_TU_GOC_DUNG || process.cwd();
const LENH = process.env.BAT_TU_PYTHON || (process.platform === "win32" ? "python" : "python3");
const HAN = Number(process.env.BAT_TU_HAN_CHO_MS) || 30000;

export type TuyChayPy = { origin?: string; hanMs?: number };

async function chayPyVercel(vao: unknown, base: string, han: number): Promise<{ code: number; out: string; ms: number }> {
  const t0 = Date.now();
  const headers: Record<string, string> = { "content-type": "application/json" };
  const ma = maVaoTrang();
  if (ma) headers.cookie = `${COOKIE_VAO}=${await bamMa(ma)}`;
  if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
    headers["x-vercel-protection-bypass"] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  }
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/api/bat_tu`, {
      method: "POST",
      headers,
      body: JSON.stringify(vao),
      cache: "no-store",
      signal: AbortSignal.timeout(han),
    });
    const out = await r.text();
    const code = r.status === 200 ? 0 : r.status === 400 || r.status === 413 ? 2 : r.status === 503 ? 3 : 1;
    return { code, out, ms: Date.now() - t0 };
  } catch (e) {
    const isTimeout = e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError");
    return { code: isTimeout ? -2 : -1, out: "", ms: Date.now() - t0 };
  }
}

/** code: mã thoát của Python; -1 không chạy được Python; -2 quá hạn chờ. */
export function chayPy(vao: unknown, tuy?: TuyChayPy): Promise<{ code: number; out: string; ms: number }> {
  const han = tuy?.hanMs || HAN;
  const baseVercel = tuy?.origin || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  if (process.env.VERCEL === "1" && !process.env.BAT_TU_SCRIPT && baseVercel) {
    return chayPyVercel(vao, baseVercel, han);
  }
  const t0 = Date.now();
  return new Promise((ok) => {
    // chạy trong thư mục gốc web/ (đường dẫn tuyệt đối), tệp tính từ đó; tham số là hằng để bản dựng không dò cả dự án
    const p = spawn(/* turbopackIgnore: true */ LENH, ["-X", "utf8", process.env.BAT_TU_SCRIPT || "api/bat_tu.py"], { cwd: GOC });
    let out = "", xong = false;
    const het = (code: number) => { if (xong) return; xong = true; clearTimeout(hen); ok({ code, out, ms: Date.now() - t0 }); };
    const hen = setTimeout(() => { p.kill("SIGKILL"); het(-2); }, han);
    p.stdout.setEncoding("utf8");
    p.stdout.on("data", (d) => (out += d));
    p.stderr.setEncoding("utf8");
    p.stderr.on("data", (d: string) => { for (const l of d.split("\n")) if (l.startsWith("[bat_tu]")) console.error(l); }); // nhật ký của hàm Python, đã bỏ ngày sinh
    p.on("error", () => het(-1));
    p.on("close", (code) => het(code ?? -1));
    p.stdin.end(JSON.stringify(vao));
  });
}
