"use client";
/* Hỏi AI: giữ khung và trạng thái của PA4 (lịch sử theo từng hồ sơ và từng môn, lưu trong trình duyệt). Chưa nối AI. */
import { HOI_AI as C } from "@/chu/vi";
import { useEffect, useRef, useState } from "react";

type Tin = { r: "u" | "a"; t: string };
type CuocTro = { id: string; title: string; at: number; msgs: Tin[] };
const KHOA = "hh-chat";
const docTat = (): Record<string, CuocTro[]> => { try { return JSON.parse(localStorage.getItem(KHOA) || "{}"); } catch { return {}; } };
const bayGio = () => Date.now();

function HoiAITheoHoSo({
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
  const [dangGui, setDangGui] = useState(false);
  const khoaGui = useRef(false);
  const boGui = useRef<AbortController | null>(null);
  useEffect(() => () => { boGui.current?.abort(); }, []);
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
    cau = cau.trim(); if (!cau || khoaGui.current) return;
    khoaGui.current = true; setDangGui(true);
    const controller = new AbortController(); boGui.current = controller;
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
      signal: controller.signal,
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ cau, mon, ngu_canh: nguCanh, lich_su: truocDo.slice(-6) }),
    })
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (controller.signal.aborted) return;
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
        if (controller.signal.aborted) return;
        const capNhat = listRef.current.map((item) => {
          if (item.id !== targetId || !item.msgs[replyIdx]) return item;
          const msgs = [...item.msgs];
          msgs[replyIdx] = { r: "a", t: C.loiTraLoi };
          return { ...item, msgs };
        });
        luu(capNhat);
      }).finally(() => { if (!controller.signal.aborted) { khoaGui.current = false; setDangGui(false); } });
  };
  const c = list.find((x) => x.id === cur);
  return (
    <div className="ai2">
      <aside className="ai-h" aria-label={C.lichSu}>
        <button type="button" className="ai-new" onClick={() => { setCur(null); input.current?.focus(); }}><span aria-hidden="true">+</span> {C.moi}</button>
        <p className="ai-hl">{C.lichSu}</p>
        {list.length ? <ul>{list.map((x) => <li key={x.id}><button type="button" aria-current={x.id === cur} onClick={() => setCur(x.id)}>{x.title}<small>{new Date(x.at).toLocaleDateString("vi-VN")}</small></button><button type="button" className="ai-delete" aria-label="Xóa cuộc trò chuyện" onClick={() => { luu(listRef.current.filter(c => c.id !== x.id)); if (cur === x.id) setCur(null); }}>×</button></li>)}</ul>
          : <p className="ai-empty">{C.trong}</p>}
      </aside>
      <section className="ai-c">
        <div className="ai-log" ref={log}>
          {c ? c.msgs.map((x, k) => <div key={k} className={`msg ${x.r}`}>{noiDungAI(x.t)}</div>) : (
            <div className="ai-zero">
              <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c14.5-.4 26.3 11 26 25.6-.3 14.2-12 26-26.4 25.4C17.4 56.4 6.2 45 6.6 31 7 17.4 18.2 6.6 31 6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><path d="M33.5 8.4c12.4.6 22 10.6 21.6 23.1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".55" /></svg>
              <h3>{C.tieuDe}</h3><p>{C.moTa}</p>
              {onChepAI ? (
                <button type="button" className="ai-copy-btn" onClick={onChepAI}>
                  {daChepAI ? C.daChepChoAI : C.chepChoAI}
                </button>
              ) : null}
              <div className="ai-goi">{goiY.map((x) => <button key={x} type="button" disabled={dangGui} onClick={() => gui(x)}>{x}</button>)}</div>
            </div>
          )}
        </div>
        <form className="ai-o" onSubmit={(e) => { e.preventDefault(); gui(q); }}>
          <label className="sr" htmlFor="aiI">{C.nhanO}</label>
          <input id="aiI" ref={input} placeholder={C.goiY} autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit" disabled={dangGui || !q.trim()}>{C.gui}</button>
        </form>
        <p className="ai-note">{C.ghiChu}</p>
      </section>
    </div>
  );
}

/** Một phiên riêng theo khóa: đổi hồ sơ hủy yêu cầu và nạp đúng lịch sử. */
export default function HoiAI(props: Parameters<typeof HoiAITheoHoSo>[0]) {
  return <HoiAITheoHoSo key={props.khoa} {...props} />;
}
function dam(s: string) { return s.split(/(\*\*[^*]+\*\*)/g).map((t,i)=>t.startsWith("**") && t.endsWith("**") ? <strong key={i}>{t.slice(2,-2)}</strong> : t); }
export function noiDungAI(s: string) {
  const khoi: React.ReactNode[] = []; let ds: string[] = [];
  const ketDanhSach = () => { if(ds.length) { khoi.push(<ul key={khoi.length}>{ds.map((t,i)=><li key={i}>{dam(t)}</li>)}</ul>); ds=[]; } };
  for(const line of s.split(/\r?\n/)) { const m=line.match(/^\s*[-*•]\s+(.+)/); if(m) ds.push(m[1]); else { ketDanhSach(); if(line.trim()) khoi.push(<p key={khoi.length}>{dam(line)}</p>); } }
  ketDanhSach(); return khoi;
}
