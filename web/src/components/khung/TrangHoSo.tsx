"use client";
/* Trang quản lý Hồ sơ đã lập (/ho-so): tìm kiếm, mở nhanh cả Tử Vi & Bát Tự, sửa giờ sinh, xóa/hoàn tác, xuất/nhập tệp JSON. */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { DA_LAP, HO_SO_UI as C, KHUNG } from "@/chu/vi";
import { useDanhSach } from "@/components/khung/DaLap";
import { DS, DS_TOI_DA, duongDan, duongDanSua, ngayHien, nhapDanhSach, xuatDanhSach, type HoSo } from "@/lib/ho-so";

export default function TrangHoSo() {
  const { ds, luuDuoc } = useDanhSach();
  const [tuKhoa, setTuKhoa] = useState("");
  const [hoanTac, setHoanTac] = useState<{ cau: string; ds: HoSo[] } | null>(null);
  const [bao, setBao] = useState("");
  const tep = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hoanTac) return;
    const t = setTimeout(() => setHoanTac(null), 10000);
    return () => clearTimeout(t);
  }, [hoanTac]);

  const loc = useMemo(() => {
    const q = tuKhoa.trim().toLowerCase();
    if (!q) return ds;
    return ds.filter((h) => (h.ten || "").toLowerCase().includes(q) || ngayHien(h, true).toLowerCase().includes(q) || h.d.includes(q));
  }, [ds, tuKhoa]);

  const xoa = (ma?: string, ten?: string) => {
    const truoc = DS.xoa(ma);
    setBao("");
    setHoanTac({ cau: ma ? DA_LAP.daXoaMot(ten || "") : DA_LAP.daXoaHet, ds: truoc });
  };

  const xuat = () => {
    const blob = new Blob([JSON.stringify(xuatDanhSach(), null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `la-so-da-lap-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const nhap = async (f: File | undefined) => {
    if (!f) return;
    let kq: ReturnType<typeof nhapDanhSach> = null;
    try { kq = nhapDanhSach(JSON.parse(await f.text())); } catch { kq = null; }
    setHoanTac(null);
    setBao(kq ? DA_LAP.daNhap(kq.them, kq.capNhat) : DA_LAP.tepSai);
    if (tep.current) tep.current.value = "";
  };

  return (
    <main id="noi-dung" className="alt-page-in">
      <div className="alt-in">
        <header className="alt-pg-head">
          <p className="alt-eyebrow">{C.nhan}</p>
          <h1>{C.tieuDe}</h1>
          <p className="alt-pg-sub">{C.moTa}</p>
        </header>

        <section className="alt-hs-box khung-kep">
          {!luuDuoc ? <p className="ds-chan">{DA_LAP.khongLuuDuoc}</p> : null}

          <div className="alt-hs-bar">
            <div className="alt-hs-search">
              <label htmlFor="hs-tim">{C.timKiem}</label>
              <input
                id="hs-tim"
                type="search"
                value={tuKhoa}
                placeholder={C.timPlaceholder}
                onChange={(e) => setTuKhoa(e.target.value)}
              />
            </div>
            <div className="alt-hs-tools">
              <Link className="alt-btn-pri" href="/lap-la-so">{DA_LAP.lapMoi}</Link>
              {ds.length ? <button type="button" className="alt-btn-sec" onClick={xuat}>{DA_LAP.xuat}</button> : null}
              <button type="button" className="alt-btn-sec" onClick={() => tep.current?.click()}>{DA_LAP.nhap}</button>
              {ds.length ? <button type="button" className="alt-btn-sec" onClick={() => xoa()}>{DA_LAP.xoaHet}</button> : null}
              <input ref={tep} type="file" accept="application/json,.json" hidden aria-label={DA_LAP.nhap} onChange={(e) => nhap(e.target.files?.[0])} />
            </div>
          </div>

          <p className="ds-bao" role="status" aria-live="polite">
            {hoanTac ? (
              <>
                {hoanTac.cau} ·{" "}
                <button type="button" onClick={() => { DS.datLai(hoanTac.ds); setHoanTac(null); }}>
                  {DA_LAP.hoanTac}
                </button>
              </>
            ) : (
              bao
            )}
          </p>

          {ds.length >= DS_TOI_DA - 50 ? <p className="ds-chan">{DA_LAP.ganDay(ds.length, DS_TOI_DA)}</p> : null}

          {!ds.length ? (
            <div className="alt-empty">
              <p>{DA_LAP.trong}</p>
              <Link className="alt-btn-pri" href="/lap-la-so">{DA_LAP.lapMoi}</Link>
            </div>
          ) : !loc.length ? (
            <div className="alt-empty">
              <p>{C.khongTimThay}</p>
            </div>
          ) : (
            <ul className="alt-hs-list">
              {loc.map((h) => (
                <li key={h.ma} className="alt-hs-item">
                  <div className="alt-hs-info">
                    <strong>{h.ten || ngayHien(h)}</strong>
                    <span>
                      {ngayHien(h, true)} · {h.gt === "nu" ? "Nữ" : "Nam"} · {h.gio ? h.gio : DA_LAP.khongGio}
                      {h.noi ? ` · ${h.noi}` : ""}
                    </span>
                  </div>
                  <div className="alt-hs-act">
                    <Link className="alt-btn-sec" href={duongDan(h, "tu-vi")}>{KHUNG.monTuVi}</Link>
                    <Link className="alt-btn-sec" href={duongDan(h, "bat-tu")}>{KHUNG.monBatTu}</Link>
                    <Link className="alt-btn-sec" href={duongDanSua(h, "tu-vi")}>{C.sua}</Link>
                    <button
                      type="button"
                      className="ds-x"
                      aria-label={DA_LAP.xoaMot(h.ten || ngayHien(h, true))}
                      title={DA_LAP.xoa}
                      onClick={() => xoa(h.ma, h.ten || ngayHien(h))}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
