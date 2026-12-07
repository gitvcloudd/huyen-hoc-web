"use client";
/* Chia sẻ đường dẫn lá số (YEU_CAU_HAU_TRUONG.md B2). Đường dẫn giữ chỗ đang đọc (phần #), mặc định không kèm tên và nơi sinh;
   ô "Kèm tên" mặc định tắt, lựa chọn được nhớ (cũng là mặc định của "Ẩn tên khi in và tải"). Trên máy có bảng chia sẻ (Web Share, thường là điện thoại) thì dùng bảng đó. */
import { useEffect, useRef, useState } from "react";
import { CHIA_SE as C } from "@/chu/vi";
import type { HoSo } from "@/lib/ho-so";
import { docKemTen, ghiKemTen } from "@/lib/in";

/** Đường dẫn để gửi: chỗ đang mở, bỏ tên và nơi sinh; kèm tên khi người dùng chọn. */
export function duongDanChiaSe(hs: HoSo, kemTen: boolean) {
  const q = new URLSearchParams(location.hash.replace(/^#/, ""));
  q.set("ma", hs.ma);
  q.delete("sua");
  q.delete("ten");
  q.delete("noi");
  if (kemTen && hs.ten) q.set("ten", hs.ten);
  return `${location.origin}${location.pathname}#${q}`;
}

export default function ChiaSe({ hs }: { hs: HoSo }) {
  const [mo, setMo] = useState(false);
  const [kemTen, setKemTen] = useState(docKemTen);
  const [bao, setBao] = useState("");
  const goc = useRef<HTMLDivElement>(null), nut = useRef<HTMLButtonElement>(null);
  const coBang = typeof navigator !== "undefined" && typeof navigator.share === "function" && matchMedia("(pointer:coarse)").matches;
  useEffect(() => {
    if (!mo) return;
    const ngoai = (e: MouseEvent) => { const t = e.target as Node; if (t.isConnected && !goc.current?.contains(t)) setMo(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setMo(false); nut.current?.focus(); } };
    document.addEventListener("click", ngoai); document.addEventListener("keydown", esc, true);
    (goc.current?.querySelector(".cs-m input, .cs-m button") as HTMLElement | null)?.focus();
    return () => { document.removeEventListener("click", ngoai); document.removeEventListener("keydown", esc, true); };
  }, [mo]);
  const saoChep = async () => {
    const url = duongDanChiaSe(hs, kemTen);
    if (coBang) {
      try { await navigator.share({ title: C.tieuDeChiaSe, url }); setBao(""); return; } catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); setBao(C.daChep); }
    catch {
      // trình duyệt không cho ghi bộ nhớ tạm (webview, trang không an toàn): hiện đường dẫn để người dùng tự chép
      setBao(url);
    }
  };
  return (
    <div className="cs" ref={goc}>
      <button ref={nut} type="button" className="cs-b" aria-haspopup="dialog" aria-expanded={mo} onClick={(e) => { e.stopPropagation(); setBao(""); setMo(!mo); }}>
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.6 2.6 0 013.7 3.7L10.7 8.2M9 11.5l-1.2 1.2a2.6 2.6 0 01-3.7-3.7L5.3 7.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        <span>{C.nut}</span>
      </button>
      {mo ? (
        <div className="dl-m cs-m" role="dialog" aria-label={C.nut}>
          <p className="cs-nhac">{C.nhac}</p>
          {hs.ten ? <label className="ck cs-ten"><input type="checkbox" checked={kemTen} onChange={(e) => { setKemTen(e.target.checked); ghiKemTen(e.target.checked); setBao(""); }} /> {C.kemTen}</label> : null}
          <button type="button" className="go cs-go" onClick={saoChep}>{coBang ? C.chiaSe : C.saoChep}</button>
          <p className="cs-bao" role="status" aria-live="polite">{bao}</p>
        </div>
      ) : null}
    </div>
  );
}
