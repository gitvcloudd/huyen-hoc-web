"use client";
/* Hỏi AI: giữ khung và trạng thái của PA4 (lịch sử theo từng hồ sơ và từng môn, lưu trong trình duyệt). Chưa nối AI. */
import { HOI_AI as C } from "@/chu/vi";
import { useEffect, useRef, useState } from "react";

type Tin = { r: "u" | "a"; t: string };
type CuocTro = { id: string; title: string; at: number; msgs: Tin[] };
const KHOA = "hh-chat";
const docTat = (): Record<string, CuocTro[]> => { try { return JSON.parse(localStorage.getItem(KHOA) || "{}"); } catch { return {}; } };
const bayGio = () => Date.now();

export default function HoiAI({
  khoa,
  goiY,
  mon = "bat-tu",
  nguCanh = "",
  onChepAI,
  daChepAI,
}: {
  khoa: string;
  goiY: string[];
  mon?: "bat-tu" | "tu-vi";
  nguCanh?: string;
  onChepAI?: () => void;
  daChepAI?: boolean;
}) {
  const [list, setList] = useState<CuocTro[]>(() => docTat()[khoa] || []);
  const [cur, setCur] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const log = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const listRef = useRef<CuocTro[]>(list);
  useEffect(() => { listRef.current = list; }, [list]);

  const luu = (l: CuocTro[]) => {
    listRef.current = l;
    setList(l);
    try { const a = docTat(); a[khoa] = l.slice(0, 30); localStorage.setItem(KHOA, JSON.stringify(a)); } catch { /* bỏ qua */ }
  };

  const gui = (cau: string) => {
    cau = cau.trim(); if (!cau) return;
    const truocDo = listRef.current.find((x) => x.id === cur)?.msgs || [];
    const l = [...listRef.current];
    let c = l.find((x) => x.id === cur);
    let targetId = cur;
    if (!c) {
      const t = bayGio();
      targetId = "c" + t.toString(36);
      c = { id: targetId, title: cau.length > 42 ? cau.slice(0, 40) + "…" : cau, at: t, msgs: [] };
      l.unshift(c);
      setCur(targetId);
    }
    const replyIdx = c.msgs.length + 1;
    c.msgs = [...c.msgs, { r: "u", t: cau }, { r: "a", t: C.dangTraLoi }];
    c.at = bayGio();
    luu(l);
    setQ("");
    requestAnimationFrame(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; input.current?.focus(); });

    fetch("/api/hoi-ai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ cau, mon, ngu_canh: nguCanh, lich_su: truocDo.slice(-6) }),
    })
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        const traLoi = j?.chua_bat ? C.traLoiMau : ok && typeof j?.tra_loi === "string" && j.tra_loi.trim() ? j.tra_loi.trim() : (j?.loi || C.loiTraLoi);
        const capNhat = listRef.current.map((item) => {
          if (item.id !== targetId || !item.msgs[replyIdx]) return item;
          const msgs = [...item.msgs];
          msgs[replyIdx] = { r: "a", t: traLoi };
          return { ...item, msgs, at: bayGio() };
        });
        luu(capNhat);
        requestAnimationFrame(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; });
      })
      .catch(() => {
        const capNhat = listRef.current.map((item) => {
          if (item.id !== targetId || !item.msgs[replyIdx]) return item;
          const msgs = [...item.msgs];
          msgs[replyIdx] = { r: "a", t: C.loiTraLoi };
          return { ...item, msgs };
        });
        luu(capNhat);
      });
  };
  const c = list.find((x) => x.id === cur);
  return (
    <div className="ai2">
      <aside className="ai-h" aria-label={C.lichSu}>
        <button type="button" className="ai-new" onClick={() => { setCur(null); input.current?.focus(); }}><span aria-hidden="true">+</span> {C.moi}</button>
        <p className="ai-hl">{C.lichSu}</p>
        {list.length ? <ul>{list.map((x) => <li key={x.id}><button type="button" aria-current={x.id === cur} onClick={() => setCur(x.id)}>{x.title}<small>{new Date(x.at).toLocaleDateString("vi-VN")}</small></button></li>)}</ul>
          : <p className="ai-empty">{C.trong}</p>}
      </aside>
      <section className="ai-c">
        <div className="ai-log" ref={log}>
          {c ? c.msgs.map((x, k) => <p key={k} className={`msg ${x.r}`} style={{ whiteSpace: "pre-line" }}>{x.t}</p>) : (
            <div className="ai-zero">
              <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c14.5-.4 26.3 11 26 25.6-.3 14.2-12 26-26.4 25.4C17.4 56.4 6.2 45 6.6 31 7 17.4 18.2 6.6 31 6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><path d="M33.5 8.4c12.4.6 22 10.6 21.6 23.1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".55" /></svg>
              <h3>{C.tieuDe}</h3><p>{C.moTa}</p>
              {onChepAI ? (
                <button type="button" className="ai-copy-btn" onClick={onChepAI}>
                  {daChepAI ? C.daChepChoAI : C.chepChoAI}
                </button>
              ) : null}
              <div className="ai-goi">{goiY.map((x) => <button key={x} type="button" onClick={() => gui(x)}>{x}</button>)}</div>
            </div>
          )}
        </div>
        <form className="ai-o" onSubmit={(e) => { e.preventDefault(); gui(q); }}>
          <label className="sr" htmlFor="aiI">{C.nhanO}</label>
          <input id="aiI" ref={input} placeholder={C.goiY} autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit" disabled={!q.trim()}>{C.gui}</button>
        </form>
        <p className="ai-note">{C.ghiChu}</p>
      </section>
    </div>
  );
}
