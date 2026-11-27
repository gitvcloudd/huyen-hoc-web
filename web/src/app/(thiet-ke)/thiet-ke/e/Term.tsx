"use client";

import { useId, type ReactNode } from "react";
import { GLOSSARY } from "./noi-dung";

// Từ chuyên môn có giải nghĩa: hiện khi rê chuột, khi được chọn bằng bàn phím, hoặc khi chạm (nút nhận focus).
export default function Term({ k, children }: { k: string; children?: ReactNode }) {
  const id = useId();
  const def = GLOSSARY[k];
  if (!def) return <>{children ?? k}</>;
  return (
    <span className="e-term">
      <button type="button" className="e-term-btn" aria-describedby={id}>{children ?? k}</button>
      <span role="tooltip" id={id} className="e-term-tip">
        <b>{k}.</b> {def}
      </span>
    </span>
  );
}
