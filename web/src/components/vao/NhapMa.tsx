"use client";
/* Ô nhập mã vào trang. Đúng mã thì máy chủ đặt cookie, trang quay về chỗ người dùng định mở (kể cả phần #). */
import { useRef, useState } from "react";
import { VAO as C } from "@/chu/vi";

export default function NhapMa() {
  const [ma, setMa] = useState("");
  const [hien, setHien] = useState(false);
  const [loi, setLoi] = useState("");
  const [cho, setCho] = useState(false);
  const o = useRef<HTMLInputElement>(null);
  const gui = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ma.trim()) { setLoi(C.thieu); o.current?.focus(); return; }
    setCho(true); setLoi("");
    try {
      const r = await fetch("/api/vao", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ma }) });
      const j = await r.json();
      if (!r.ok) { setLoi(j.loi || C.khongGui); setCho(false); o.current?.focus(); return; }
      const tiep = new URLSearchParams(location.search).get("tiep") || "/";
      const an = tiep.startsWith("/") && !tiep.startsWith("//") && !/[\s\\]/.test(tiep) ? tiep : "/"; // chỉ đường dẫn trong trang, không cho chuyển sang trang khác
      location.assign(an + location.hash);
    } catch { setLoi(C.khongGui); setCho(false); }
  };
  return (
    <form className="vao-f" onSubmit={gui} noValidate>
      <label className="l" htmlFor="ma-vao">{C.nhan}</label>
      <div className="vao-o">
        <input ref={o} id="ma-vao" type={hien ? "text" : "password"} autoComplete="current-password" spellCheck={false} value={ma} onChange={(e) => setMa(e.target.value)} aria-invalid={!!loi} aria-describedby={loi ? "vao-loi" : "vao-ghi"} />
        <button
          type="button"
          className="vao-mat"
          aria-controls="ma-vao"
          onClick={() => setHien((giaTri) => !giaTri)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
            <circle cx="12" cy="12" r="2.5" />
            {hien ? <path d="m3 3 18 18" /> : null}
          </svg>
          <span className="sr">{hien ? "Ẩn mã" : "Hiện mã"}</span>
        </button>
      </div>
      <button className="go" type="submit" disabled={cho}>{cho ? C.dangKiem : C.nut}</button>
      <p className="err" id="vao-loi" role="alert" hidden={!loi}>{loi}</p>
      <p className="vao-ghi" id="vao-ghi">{C.ghiChu}</p>
    </form>
  );
}
