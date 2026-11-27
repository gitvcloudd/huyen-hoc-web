"use client";
/* "Lá số đã lập": danh sách hồ sơ lưu trong trình duyệt này, mở lại ở Tử Vi hoặc Bát tự. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DS, duongDan, ngayHien, type HoSo } from "@/lib/ho-so";

export function useDanhSach() {
  const [ds, setDs] = useState<HoSo[]>([]);
  useEffect(() => {
    const doc = () => setDs(DS.lay());
    doc();
    window.addEventListener("hh-ho-so", doc);
    window.addEventListener("storage", doc);
    return () => { window.removeEventListener("hh-ho-so", doc); window.removeEventListener("storage", doc); };
  }, []);
  return ds;
}

export default function DaLap() {
  const ds = useDanhSach();
  const [mo, setMo] = useState(false);
  const goc = useRef<HTMLDivElement>(null), nut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mo) return;
    const ngoai = (e: MouseEvent) => { if (!goc.current?.contains(e.target as Node)) setMo(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setMo(false); nut.current?.focus(); } };
    document.addEventListener("click", ngoai); document.addEventListener("keydown", esc, true);
    (goc.current?.querySelector(".dl-m a, .dl-m button") as HTMLElement | null)?.focus();
    return () => { document.removeEventListener("click", ngoai); document.removeEventListener("keydown", esc, true); };
  }, [mo]);
  return (
    <div className="dl" ref={goc}>
      <button ref={nut} type="button" className="dl-b" aria-haspopup="dialog" aria-expanded={mo} onClick={(e) => { e.stopPropagation(); setMo(!mo); }}>
        Lá số đã lập{ds.length ? <span className="dl-n">{ds.length}</span> : null}
      </button>
      {mo ? (
        <div className="dl-m" role="dialog" aria-label="Lá số đã lập">
          <p className="dl-h">Lưu trong trình duyệt này</p>
          {ds.length ? (
            <ul>
              {ds.map((h) => (
                <li key={h.ma}>
                  <b>{h.ten || ngayHien(h)}</b>
                  <small>{ngayHien(h, true)} · {h.gt === "nu" ? "nữ" : "nam"}{h.gio ? ` · ${h.gio}` : ""}</small>
                  <span className="dl-l"><Link href={duongDan(h, "tu-vi")} onClick={() => setMo(false)}>Tử Vi</Link><Link href={duongDan(h, "bat-tu")} onClick={() => setMo(false)}>Bát tự</Link></span>
                </li>
              ))}
            </ul>
          ) : <p className="dl-trong">Chưa có lá số nào. Lá số bạn lập sẽ hiện ở đây.</p>}
          <div className="dl-c">
            <Link href="/lap-la-so" onClick={() => setMo(false)}>Lập lá số mới</Link>
            {ds.length ? <button type="button" onClick={() => DS.xoa()}>Xóa danh sách</button> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
