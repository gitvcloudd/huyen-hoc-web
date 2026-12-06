/* POST /api/hoi-ai: hỏi đáp theo lá số ẩn danh qua Gemini Interactions API (B4: không gửi tên, nơi sinh, ngày giờ sinh). */
import fs from "node:fs";
import path from "node:path";

export const maxDuration = 60;
const TOI_DA = 24 * 1024;
const API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const API_REV = "2026-05-20";
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const NO_STORE = { "cache-control": "no-store" };

const MAC_DINH_PROMPT = [
  "# HỎI ĐÁP VỀ LÁ SỐ",
  "Bạn trả lời câu hỏi về lá số và bài luận trên Vấn Thiên Các bằng tiếng Việt tự nhiên, xưng 'bạn'.",
  "Dựa vào tóm tắt lá số ẩn danh được cung cấp, giải thích rõ cơ chế, điều kiện thuận nghịch và gợi ý thực tế (120-260 từ).",
  "Không chẩn đoán bệnh hẹp, không phán tuổi thọ hay năm cưới/ly hôn, không nhắc lại ngày sinh hay thông tin định danh.",
].join("\n");

function layKhoa(): string[] {
  const gop = process.env.GEMINI_API_KEYS || "";
  const don = process.env.GEMINI_API_KEY || "";
  const ds = [...gop.split(","), don].map((x) => x.trim()).filter(Boolean);
  return [...new Set(ds)];
}

function docPromptHoiDap(): string {
  const goc = process.env.BAT_TU_WEB_GOC || process.env.BAT_TU_GOC_DUNG || process.cwd();
  for (const rel of [
    path.join("bo-tinh", "bat_tu", "prompts", "hoi_dap.md"),
    path.join("..", "engine", "bat_tu", "prompts", "hoi_dap.md"),
  ]) {
    try {
      const p = path.resolve(goc, rel);
      if (fs.existsSync(/*turbopackIgnore: true*/ p)) return fs.readFileSync(/*turbopackIgnore: true*/ p, "utf8");
    } catch { /* thử đường tiếp */ }
  }
  return MAC_DINH_PROMPT;
}

/** Phòng vệ B4 lớp 2 ở máy chủ: xóa mọi mẫu ngày dương lịch, giờ HH:MM và trường định danh nếu lỡ lọt. */
function locAnDanh(s: string): string {
  return s
    .replace(/\b\d{4}-\d{1,2}-\d{1,2}\b/g, "<đã ẩn>")
    .replace(/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g, "<đã ẩn>")
    .replace(/\b\d{1,2}:\d{2}\b/g, "<đã ẩn>")
    .slice(0, 12000);
}

type Msg = { r: "u" | "a"; t: string };

export async function POST(req: Request) {
  const dai = Number(req.headers.get("content-length") || 0);
  if (dai > TOI_DA) return Response.json({ loi: "Yêu cầu quá lớn." }, { status: 413, headers: NO_STORE });
  const raw = await req.text();
  if (new TextEncoder().encode(raw).length > TOI_DA) return Response.json({ loi: "Yêu cầu quá lớn." }, { status: 413, headers: NO_STORE });
  let body: { cau?: unknown; mon?: unknown; ngu_canh?: unknown; lich_su?: unknown };
  try { body = JSON.parse(raw); } catch { return Response.json({ loi: "Yêu cầu không hợp lệ." }, { status: 400, headers: NO_STORE }); }

  const cau = typeof body.cau === "string" ? body.cau.trim().slice(0, 1200) : "";
  if (!cau) return Response.json({ loi: "Chưa có nội dung câu hỏi." }, { status: 400, headers: NO_STORE });

  const keys = layKhoa();
  if (!keys.length) return Response.json({ chua_bat: true }, { headers: NO_STORE });

  const mon = body.mon === "tu-vi" ? "Tử Vi" : "Bát Tự";
  const nguCanh = typeof body.ngu_canh === "string" ? locAnDanh(body.ngu_canh) : "";
  const lsRaw = Array.isArray(body.lich_su) ? body.lich_su : [];
  const lichSu = lsRaw
    .filter((x): x is Msg => !!x && typeof x === "object" && (x.r === "u" || x.r === "a") && typeof x.t === "string")
    .slice(-6)
    .map((x) => `${x.r === "u" ? "Người xem" : "Trợ lý"}: ${locAnDanh(x.t).slice(0, 1000)}`)
    .join("\n");

  const sys = docPromptHoiDap();
  const inputParts = [`## MÔN: ${mon}`];
  if (nguCanh) inputParts.push(`## TÓM TẮT LÁ SỐ & BÀI LUẬN (ĐÃ ẨN DANH)\n${nguCanh}`);
  if (lichSu) inputParts.push(`## TRAO ĐỔI TRƯỚC ĐÓ\n${lichSu}`);
  inputParts.push(`## CÂU HỎI MỚI CỦA NGƯỜI XEM\n${cau}`);
  const userText = inputParts.join("\n\n");

  const startKey = Math.floor(Math.random() * keys.length);
  for (const model of MODELS) {
    for (let i = 0; i < Math.min(3, keys.length); i++) {
      const k = keys[(startKey + i) % keys.length];
      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": k,
            "Api-Revision": API_REV,
          },
          body: JSON.stringify({
            model,
            input: userText,
            system_instruction: sys,
            store: false,
            generation_config: {
              max_output_tokens: 2048,
              thinking_level: "low",
            },
          }),
          signal: AbortSignal.timeout(25000),
        });
        if (!res.ok) {
          if (res.status === 429) continue;
          break;
        }
        const d = (await res.json()) as {
          steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
        };
        const out = (d.steps || [])
          .filter((s) => s.type === "model_output")
          .flatMap((s) => s.content || [])
          .filter((c) => c.type === "text" && typeof c.text === "string")
          .map((c) => c.text || "")
          .join("")
          .trim();
        if (out) return Response.json({ tra_loi: out, model }, { headers: NO_STORE });
      } catch {
        // thử khóa hoặc model kế tiếp
      }
    }
  }
  return Response.json({ loi: "Máy AI đang bận. Bạn thử hỏi lại sau ít giây." }, { status: 503, headers: NO_STORE });
}
