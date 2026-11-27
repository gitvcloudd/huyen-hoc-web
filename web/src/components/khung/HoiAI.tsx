"use client";
/* Hỏi AI: giữ khung và trạng thái của PA4 (lịch sử theo từng hồ sơ và từng môn, lưu trong trình duyệt). Chưa nối AI. */
import { useRef, useState } from "react";

type Tin = { r: "u" | "a"; t: string };
type CuocTro = { id: string; title: string; at: number; msgs: Tin[] };
const KHOA = "hh-chat";
const docTat = (): Record<string, CuocTro[]> => { try { return JSON.parse(localStorage.getItem(KHOA) || "{}"); } catch { return {}; } };
const bayGio = () => Date.now();

export default function HoiAI({ khoa, goiY }: { khoa: string; goiY: string[] }) {
  const [list, setList] = useState<CuocTro[]>(() => docTat()[khoa] || []);
  const [cur, setCur] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const log = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const luu = (l: CuocTro[]) => { setList(l); try { const a = docTat(); a[khoa] = l.slice(0, 30); localStorage.setItem(KHOA, JSON.stringify(a)); } catch { /* bỏ qua */ } };
  const gui = (cau: string) => {
    cau = cau.trim(); if (!cau) return;
    const l = [...list]; let c = l.find((x) => x.id === cur);
    if (!c) { const t = bayGio(); c = { id: "c" + t.toString(36), title: cau.length > 42 ? cau.slice(0, 40) + "…" : cau, at: t, msgs: [] }; l.unshift(c); setCur(c.id); }
    c.msgs = [...c.msgs, { r: "u", t: cau }, { r: "a", t: "Phần trò chuyện chưa nối. Khi nối xong, câu trả lời sẽ dựa trên lá số và bài luận bên cạnh." }]; c.at = bayGio();
    luu(l); setQ("");
    requestAnimationFrame(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; input.current?.focus(); });
  };
  const c = list.find((x) => x.id === cur);
  return (
    <div className="ai2">
      <aside className="ai-h" aria-label="Lịch sử trò chuyện">
        <button type="button" className="ai-new" onClick={() => { setCur(null); input.current?.focus(); }}><span aria-hidden="true">+</span> Cuộc trò chuyện mới</button>
        <p className="ai-hl">Lịch sử trò chuyện</p>
        {list.length ? <ul>{list.map((x) => <li key={x.id}><button type="button" aria-current={x.id === cur} onClick={() => setCur(x.id)}>{x.title}<small>{new Date(x.at).toLocaleDateString("vi-VN")}</small></button></li>)}</ul>
          : <p className="ai-empty">Chưa có cuộc trò chuyện nào. Câu hỏi bạn gửi sẽ được lưu ở đây.</p>}
      </aside>
      <section className="ai-c">
        <div className="ai-log" ref={log}>
          {c ? c.msgs.map((x, k) => <p key={k} className={`msg ${x.r}`}>{x.t}</p>) : (
            <div className="ai-zero">
              <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c14.5-.4 26.3 11 26 25.6-.3 14.2-12 26-26.4 25.4C17.4 56.4 6.2 45 6.6 31 7 17.4 18.2 6.6 31 6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><path d="M33.5 8.4c12.4.6 22 10.6 21.6 23.1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".55" /></svg>
              <h3>Hỏi thêm về lá số này</h3><p>Đặt câu hỏi về bất kỳ chỗ nào trong lá số hay vận hạn. Câu trả lời dựa trên lá số và bài luận bên cạnh.</p>
              <div className="ai-goi">{goiY.map((x) => <button key={x} type="button" onClick={() => gui(x)}>{x}</button>)}</div>
            </div>
          )}
        </div>
        <form className="ai-o" onSubmit={(e) => { e.preventDefault(); gui(q); }}>
          <label className="sr" htmlFor="aiI">Câu hỏi về lá số</label>
          <input id="aiI" ref={input} placeholder="Hỏi về lá số này" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit" disabled={!q.trim()}>Gửi</button>
        </form>
        <p className="ai-note">Phần trả lời chưa nối với AI, hiện chỉ có câu trả lời mẫu. Câu hỏi được lưu trong trình duyệt này.</p>
      </section>
    </div>
  );
}
