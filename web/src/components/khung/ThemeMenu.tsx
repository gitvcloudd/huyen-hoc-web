"use client";
/* Nút 1 chạm Mặt Trời / Mặt Trăng chuyển trực tiếp giữa 2 chế độ Sáng ↔ Tối. */
import { KHUNG } from "@/chu/vi";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const dong = () => setT(layTheme());
    dong();
    window.addEventListener("hh-theme", dong);
    return () => window.removeEventListener("hh-theme", dong);
  }, []);

  const keTiep: Theme = t === "sang" ? "toi" : "sang";
  const doi = () => {
    datTheme(keTiep);
    setT(keTiep);
  };
  const nhan = `${KHUNG.giaoDien}${THEMES[t]} · Chuyển sang ${THEMES[keTiep]}`;

  return (
    <div className="thm">
      <button
        type="button"
        className="thm-b"
        aria-pressed={t === "toi"}
        aria-label={nhan}
        title={nhan}
        onClick={doi}
      >
        <IconTheme theme={t} />
      </button>
    </div>
  );
}
