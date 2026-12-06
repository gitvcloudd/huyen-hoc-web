import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/* Dòng phiên bản (YEU_CAU_HAU_TRUONG.md B5), đọc lúc dựng, không ghi cứng trong mã:
   - bản dựng: 7 ký tự đầu mã commit git (trên Vercel lấy VERCEL_GIT_COMMIT_SHA);
   - bộ tính: phiên bản gói và 8 ký tự đầu SHA-256 trong NGUON.md của thư mục bộ tính;
   - bộ luật: chưa có gói luận nền, ghi "chưa có". */
function thuMucBoTinh() {
  const ds = [process.env.BAT_TU_ENGINE, path.join(process.cwd(), "bo-tinh", "bat_tu"), path.join(process.cwd(), "..", "engine", "bat_tu")];
  return ds.find((d) => d && fs.existsSync(path.join(d, "NGUON.md"))) || "";
}
function boTinh() {
  const d = thuMucBoTinh();
  if (!d) return "không rõ";
  const s = fs.readFileSync(path.join(d, "NGUON.md"), "utf8");
  const pb = s.match(/\*\*Phiên bản gói:\*\*\s*([^\s(]+)/)?.[1] || "?";
  const sha = s.match(/\*\*SHA-256:\*\*\s*`?([0-9A-Fa-f]{8})/)?.[1]?.toLowerCase() || "?";
  return `${pb} (${sha})`;
}
function boLuat() {
  const coTuVi = [
    path.join(process.cwd(), "..", "luan", "goi", "tu_vi", "v1", "mo_ta.json"),
    path.join(process.cwd(), "public", "goi-luan", "tu_vi", "v1", "mo_ta.json"),
  ].some((f) => fs.existsSync(f));
  const coBatTu = [
    path.join(process.cwd(), "..", "luan", "goi", "bat_tu", "v1", "mo_ta.json"),
    path.join(process.cwd(), "public", "goi-luan", "bat_tu", "v1", "mo_ta.json"),
  ].some((f) => fs.existsSync(f));
  if (coTuVi && coBatTu) return "Tử Vi v1 · Bát Tự v1";
  if (coTuVi) return "Tử Vi v1";
  if (coBatTu) return "Bát Tự v1";
  return "v1";
}
function banDung() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  try { return execSync("git rev-parse --short=7 HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return "máy nhà"; }
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    NEXT_PUBLIC_BAN_DUNG: banDung(),
    NEXT_PUBLIC_BO_TINH: boTinh(),
    NEXT_PUBLIC_BO_LUAT: boLuat(),
    BAT_TU_GOC_DUNG: process.cwd(),
  },
  /* Đầu HTTP bảo vệ cho mọi đường, kể cả /api/* (YEU_CAU_HAU_TRUONG.md A3). */
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
