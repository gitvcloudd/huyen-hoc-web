"use client";
/* Nút chọn giao diện Sáng / Ấm / Tối (giữ đúng cấu trúc và lớp CSS của PA4: .thm, .thm-b, .thm-m). */
import { KHUNG } from "@/chu/vi";
import { useEffect, useRef, useState } from "react";
import { THEMES, datTheme, layTheme, type Theme } from "@/lib/theme";

export default function ThemeMenu({ gon = false }: { gon?: boolean }) {
  const [t, setT] = useState<Theme>("sang");
  const [mo, setMo] = useState(false);
  const goc = useRef<HTMLDivElement>(null), nut = useRef<HTMLButtonElement>(null), menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dong = () => setT(layTheme());
    dong();
    window.addEventListener("hh-theme", dong);
    return () => window.removeEventListener("hh-theme", dong);
  }, []);
  useEffect(() => {
    if (!mo) return;
    (menu.current?.querySelector('[aria-checked="true"]') as HTMLElement | null)?.focus();
    const ngoai = (e: MouseEvent) => { if (!goc.current?.contains(e.target as Node)) setMo(false); };
    document.addEventListener("click", ngoai);
    return () => document.removeEventListener("click", ngoai);
  }, [mo]);
  const chon = (k: Theme) => { datTheme(k); setT(k); setMo(false); };
  const phim = (e: React.KeyboardEvent) => {
    const items = [...(menu.current?.querySelectorAll<HTMLButtonElement>("[data-thm]") || [])], k = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setMo(false); nut.current?.focus(); }
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[(k + items.length - 1) % items.length].focus(); }
  };
  return (
    <div className="thm" ref={goc}>
      <button ref={nut} type="button" className="thm-b" aria-haspopup="menu" aria-expanded={mo} onClick={(e) => { e.stopPropagation(); setMo(!mo); }}>
        {gon ? null : <span className="thm-l">{KHUNG.giaoDien}</span>}
        <b suppressHydrationWarning>{THEMES[t]}</b>
        <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      <div className="thm-m" role="menu" hidden={!mo} ref={menu} onKeyDown={phim}>
        {(Object.keys(THEMES) as Theme[]).map((k) => (
          <button key={k} type="button" role="menuitemradio" aria-checked={k === t} data-thm={k} onClick={() => chon(k)}>
            <i className={`thm-sw thm-${k}`} aria-hidden="true" />{THEMES[k]}
          </button>
        ))}
      </div>
    </div>
  );
}
