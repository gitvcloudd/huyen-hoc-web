"use client";
/* "Lá số đã lập": danh sách hồ sơ lưu trong trình duyệt này, mở lại ở Tử Vi hoặc Bát tự (YEU_CAU_HAU_TRUONG.md A5).
   Xóa từng mục; xóa cả danh sách có dòng "Đã xóa · Hoàn tác" trong 10 giây; xuất và nhập tệp để chuyển máy;
   báo khi trình duyệt không lưu được. Dùng ở menu trên thanh đầu và ở trang nhập. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DS, DS_TOI_DA, duongDan, ngayHien, nhapDanhSach, xuatDanhSach, type HoSo, type Mon } from "@/lib/ho-so";
import { DA_LAP as C } from "@/chu/vi";

export function useDanhSach() {
  const [ds, setDs] = useState<HoSo[]>([]);
  const [luuDuoc, setLuuDuoc] = useState(true);
  useEffect(() => {
    const doc = () => { setDs(DS.lay()); setLuuDuoc(DS.luuDuoc()); };
    doc();
    window.addEventListener("hh-ho-so", doc);
    window.addEventListener("storage", doc);
    return () => { window.removeEventListener("hh-ho-so", doc); window.removeEventListener("storage", doc); };
  }, []);
  return { ds, luuDuoc };
}

/** Danh sách kèm công cụ: dùng chung cho menu "Lá số đã lập" và trang nhập. `mon`: chỉ một lối mở (trang nhập), không thì hai lối. */
export function DanhSachDaLap({ mon, onMo }: { mon?: Mon; onMo?: () => void }) {
  const { ds, luuDuoc } = useDanhSach();
  const [hoanTac, setHoanTac] = useState<{ cau: string; ds: HoSo[] } | null>(null);
  const [bao, setBao] = useState("");
  const tep = useRef<HTMLInputElement>(null);
  useEffect(() => { if (!hoanTac) return; const t = setTimeout(() => setHoanTac(null), 10000); return () => clearTimeout(t); }, [hoanTac]);
  const xoa = (ma?: string, ten?: string) => { const truoc = DS.xoa(ma); setBao(""); setHoanTac({ cau: ma ? C.daXoaMot(ten || "") : C.daXoaHet, ds: truoc }); };
  const xuat = () => {
    const blob = new Blob([JSON.stringify(xuatDanhSach(), null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `la-so-da-lap-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const nhap = async (f: File | undefined) => {
    if (!f) return;
    let kq: ReturnType<typeof nhapDanhSach> = null;
    try { kq = nhapDanhSach(JSON.parse(await f.text())); } catch { kq = null; }
    setHoanTac(null);
    setBao(kq ? C.daNhap(kq.them, kq.capNhat) : C.tepSai);
    if (tep.current) tep.current.value = "";
  };
  return (
    <div className="ds">
      {!luuDuoc ? <p className="ds-chan">{C.khongLuuDuoc}</p> : null}
      {ds.length ? (
        <ul className="ds-l">
          {ds.map((h) => (
            <li key={h.ma}>
              <span className="ds-t"><b>{h.ten || ngayHien(h)}</b><small>{ngayHien(h, true)} · {h.gt === "nu" ? "nữ" : "nam"}{h.gio ? ` · ${h.gio}` : ` · ${C.khongGio}`}</small></span>
              <span className="ds-mo">
                {mon ? <Link href={duongDan(h, mon)} onClick={onMo}>{C.mo}</Link> : <><Link href={duongDan(h, "tu-vi")} onClick={onMo}>Tử Vi</Link><Link href={duongDan(h, "bat-tu")} onClick={onMo}>Bát Tự</Link></>}
                <button type="button" className="ds-x" aria-label={C.xoaMot(h.ten || ngayHien(h, true))} title={C.xoa} onClick={() => xoa(h.ma, h.ten || ngayHien(h))}>×</button>
              </span>
            </li>
          ))}
        </ul>
      ) : <p className="ds-trong">{C.trong}</p>}
      {ds.length >= DS_TOI_DA - 50 ? <p className="ds-chan">{C.ganDay(ds.length, DS_TOI_DA)}</p> : null}
      <p className="ds-bao" role="status" aria-live="polite">
        {hoanTac ? <>{hoanTac.cau} · <button type="button" onClick={() => { DS.datLai(hoanTac.ds); setHoanTac(null); }}>{C.hoanTac}</button></> : bao}
      </p>
      <div className="ds-c">
        {ds.length ? <button type="button" onClick={() => xoa()}>{C.xoaHet}</button> : null}
        {ds.length ? <button type="button" onClick={xuat}>{C.xuat}</button> : null}
        <button type="button" onClick={() => tep.current?.click()}>{C.nhap}</button>
        <input ref={tep} type="file" accept="application/json,.json" hidden aria-label={C.nhap} onChange={(e) => nhap(e.target.files?.[0])} />
      </div>
    </div>
  );
}

export default function DaLap() {
  const { ds } = useDanhSach();
  const [mo, setMo] = useState(false);
  const goc = useRef<HTMLDivElement>(null), nut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mo) return;
    // phần tử vừa bị gỡ khỏi trang (nút xóa một mục) không tính là bấm ra ngoài
    const ngoai = (e: MouseEvent) => { const t = e.target as Node; if (t.isConnected && !goc.current?.contains(t)) setMo(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setMo(false); nut.current?.focus(); } };
    document.addEventListener("click", ngoai); document.addEventListener("keydown", esc, true);
    (goc.current?.querySelector(".dl-m a, .dl-m button") as HTMLElement | null)?.focus();
    return () => { document.removeEventListener("click", ngoai); document.removeEventListener("keydown", esc, true); };
  }, [mo]);
  return (
    <div className="dl" ref={goc}>
      <button ref={nut} type="button" className="dl-b" aria-haspopup="dialog" aria-expanded={mo} onClick={(e) => { e.stopPropagation(); setMo(!mo); }}>
        {C.tieuDe}{ds.length ? <span className="dl-n">{ds.length}</span> : null}
      </button>
      {mo ? (
        <div className="dl-m" role="dialog" aria-label={C.tieuDe}>
          <p className="dl-h">{C.luuO}</p>
          <DanhSachDaLap onMo={() => setMo(false)} />
          <div className="dl-c">
            <Link href="/ho-so" onClick={() => setMo(false)}>Mở Hồ sơ của tôi</Link>
            <Link href="/tu-vi" onClick={() => setMo(false)}>+ Tử Vi mới</Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
