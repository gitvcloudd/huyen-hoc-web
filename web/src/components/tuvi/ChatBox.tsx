"use client";

import { useState, type FormEvent } from "react";

// Ô chat giữ chỗ: chưa nối AI, chỉ ghi lại câu hỏi để thấy bố cục.
export default function ChatBox({ palaceName, suggestions }: { palaceName: string; suggestions?: string[] }) {
  const [msgs, setMsgs] = useState<{ who: "ban" | "may"; text: string }[]>([]);
  const [text, setText] = useState("");
  const ask = (q: string) => {
    if (!q.trim()) return;
    setMsgs((m) => [
      ...m,
      { who: "ban", text: q.trim() },
      { who: "may", text: `Chat chưa nối AI. Khi nối, câu hỏi sẽ được gửi kèm lá số và các luật khớp của cung ${palaceName}.` },
    ]);
    setText("");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };
  const chips = suggestions ?? [`Cung ${palaceName} mạnh ở đâu?`, "Đại hạn này nên để ý gì?"];
  return (
    <div className="tv-chat">
      {msgs.length > 0 && (
        <ul className="tv-chat-log" aria-live="polite">
          {msgs.map((m, i) => (
            <li key={i} data-who={m.who}>{m.text}</li>
          ))}
        </ul>
      )}
      {msgs.length === 0 && (
        <div className="tv-chat-chips">
          {chips.map((c) => (
            <button key={c} type="button" onClick={() => ask(c)}>{c}</button>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="tv-chat-form">
        <label className="sr-only" htmlFor={`chat-${palaceName}`}>Hỏi về cung {palaceName}</label>
        <input id={`chat-${palaceName}`} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Hỏi về cung ${palaceName}…`} />
        <button type="submit">Gửi</button>
      </form>
    </div>
  );
}
