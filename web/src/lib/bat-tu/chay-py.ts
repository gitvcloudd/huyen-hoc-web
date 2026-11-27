/* Chạy hàm Python web/api/bat_tu.py ở máy chủ (máy nhà): gửi JSON qua stdin, nhận JSON ở stdout.
   Lệnh và tham số là hằng, để bản dựng không dò cả dự án. */
import "server-only";
import { spawn } from "node:child_process";

export function chayPy(vao: unknown): Promise<{ code: number; out: string }> {
  return new Promise((ok) => {
    const p = process.platform === "win32" ? spawn("python", ["-X", "utf8", "api/bat_tu.py"]) : spawn("python3", ["-X", "utf8", "api/bat_tu.py"]);
    let out = "";
    p.stdout.setEncoding("utf8");
    p.stdout.on("data", (d) => (out += d));
    p.stderr.resume();
    p.on("error", () => ok({ code: -1, out: "" }));
    p.on("close", (code) => ok({ code: code ?? -1, out }));
    p.stdin.end(JSON.stringify(vao));
  });
}
