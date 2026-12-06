"use client";
/* Nút icon Mặt Trời / Mặt Trăng gọn 44×44 px mở menu 3 chế độ Sáng / Ấm / Tối. */
import { KHUNG } from "@/chu/vi";
import { useEffect, useRef, useState } from "react";
import { THEMES, datTheme, layTheme, type Theme } from "@/lib/theme";

function IconTheme({ theme }: { theme: Theme }) {
  if (theme === "toi") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M19.8 14.3a8.2 8.2 0 0 1-10.1-10.1 8.2 8.2 0 1 0 10.1 10.1Z"
          transform="translate(0.75 -0.75)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (theme === "am") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 6.8a5.2 5.2 0 0 0 0 10.4Z" fill="currentColor" opacity="0.28" />
        <path
          d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M6.2 6.2 4.8 4.8M19.2 19.2l-1.4-1.4M17.8 6.2l1.4-1.4M4.8 19.2l1.4-1.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.7 12H2.5M21.5 12h-2.2M6.4 6.4 4.8 4.8M19.2 19.2l-1.6-1.6M17.6 6.4l1.6-1.6M4.8 19.2l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ThemeMenu() {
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
    const items = [...(menu.current?.querySelectorAll<HTMLButtonElement>("[data-thm]") || [])];
    const k = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setMo(false); nut.current?.focus(); }
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[(k + items.length - 1) % items.length].focus(); }
  };

  const nhan = `${KHUNG.giaoDien}${THEMES[t]}`;
  return (
    <div className="thm" ref={goc}>
      <button
        ref={nut}
        type="button"
        className="thm-b"
        aria-haspopup="menu"
        aria-expanded={mo}
        aria-label={nhan}
        title={nhan}
        onClick={(e) => { e.stopPropagation(); setMo(!mo); }}
      >
        <IconTheme theme={t} />
      </button>
      <div className="thm-m" role="menu" aria-label={KHUNG.giaoDien} hidden={!mo} ref={menu} onKeyDown={phim}>
        {(Object.keys(THEMES) as Theme[]).map((k) => (
          <button key={k} type="button" role="menuitemradio" aria-checked={k === t} data-thm={k} onClick={() => chon(k)}>
            <i className={`thm-sw thm-${k}`} aria-hidden="true" />
            {THEMES[k]}
          </button>
        ))}
      </div>
    </div>
  );
}
