"use client";
/* Trang riêng /ho-so (Hướng 2 — Đưa danh sách hồ sơ đã lưu & khung tạo nhanh lên ngay màn hình 1). */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TieuDeCongCu } from "@/components/khung/DauTrang";
import { PhieuTaoHoSo } from "@/components/nhap/FormMonRieng";
import { DA_LAP, HO_SO_UI as C, KHUNG } from "@/chu/vi";
import { useDanhSach } from "@/lib/use-ho-so";
import { DS, DS_TOI_DA, duongDan, GIA_BAT_TU, GIA_TU_VI, ngayHien, nhapDanhSach, xuatDanhSach, type HoSo } from "@/lib/ho-so";

export default function TrangHoSo() {
  const router = useRouter();
  const { ds, luuDuoc } = useDanhSach();
  const [tuKhoa, setTuKhoa] = useState("");
  const [hoSoSua, setHoSoSua] = useState<HoSo | null>(null);
  const [hoanTac, setHoanTac] = useState<{ cau: string; ds: HoSo[] } | null>(null);
  const [choXacNhanXoaHet, setChoXacNhanXoaHet] = useState(false);
  useEffect(() => { if (!choXacNhanXoaHet) return; const t = setTimeout(() => setChoXacNhanXoaHet(false), 5000); return () => clearTimeout(t); }, [choXacNhanXoaHet]);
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
    if (hoSoSua && (!ma || hoSoSua.ma === ma)) setHoSoSua(null);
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

  const cuonToi = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  const congCuHoSo = (
    <div className="alt-hs-tools">
      <button type="button" className="alt-btn-pri" onClick={() => cuonToi("tao-ho-so")}>+ Tạo hồ sơ mới</button>
      {ds.length ? <button type="button" className="alt-btn-sec" onClick={xuat}>{DA_LAP.xuat}</button> : null}
      <button type="button" className="alt-btn-sec" onClick={() => tep.current?.click()}>{DA_LAP.nhap}</button>
      {ds.length ? <button type="button" className="alt-btn-sec is-danger" onBlur={() => setChoXacNhanXoaHet(false)} onClick={() => { if (choXacNhanXoaHet) { xoa(); setChoXacNhanXoaHet(false); } else setChoXacNhanXoaHet(true); }}>{choXacNhanXoaHet ? "Xác nhận xóa hết?" : DA_LAP.xoaHet}</button> : null}
      <input ref={tep} type="file" accept="application/json,.json" hidden aria-label={DA_LAP.nhap} onChange={(e) => nhap(e.target.files?.[0])} />
    </div>
  );

  return (
    <main id="noi-dung" className="alt-main alt-util-main">
      <TieuDeCongCu
        nhan="LƯU TRỮ CỤC BỘ · TỰ ĐỘNG ĐIỀN HAI MÔN"
        tieuDe="Hồ sơ"
        tieuDeNghieng="của tôi"
        moTa="Lưu ngày giờ sinh trên trình duyệt này (tối đa 500 hồ sơ, không gửi máy chủ). Chọn Tử Vi hoặc Bát Tự trên từng hồ sơ để mở thẳng bàn lá số."
        phuPhai={congCuHoSo}
      />

      {/* Danh sách hồ sơ ngay màn hình 1 */}
      <section className="alt-util-stage" id="danh-sach-ho-so">
        <div className="alt-in">
          <div className="alt-hs-box khung-kep">
            {!luuDuoc ? <p className="ds-chan">{DA_LAP.khongLuuDuoc}</p> : null}

            <div className="alt-hs-bar">
              <div className="alt-hs-count">
                <span className="alt-eyebrow">DANH SÁCH TRÊN THIẾT BỊ NÀY</span>
                <h2>Hồ sơ đã lưu <em>({ds.length})</em></h2>
              </div>
              {ds.length > 0 ? (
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
              ) : null}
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
                <div className="alt-hs-samples">
                  <Link className="alt-btn-sec" href={duongDan(GIA_TU_VI, "tu-vi")}>Mở thử Tử Vi mẫu</Link>
                  <Link className="alt-btn-sec" href={duongDan(GIA_BAT_TU, "bat-tu")}>Mở thử Bát Tự mẫu</Link>
                </div>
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
                      <Link className="alt-btn-sec is-mon" href={duongDan(h, "tu-vi")}>{KHUNG.monTuVi} →</Link>
                      <Link className="alt-btn-sec is-mon" href={duongDan(h, "bat-tu")}>{KHUNG.monBatTu} →</Link>
                      <div className="alt-hs-act-sub"><button
                        type="button"
                        className="alt-btn-sec"
                        onClick={() => {
                          setHoSoSua(h);
                          cuonToi("tao-ho-so");
                        }}
                      >
                        {C.sua}
                      </button>
                      <button
                        type="button"
                        className="ds-x"
                        aria-label={DA_LAP.xoaMot(h.ten || ngayHien(h))}
                        onClick={() => xoa(h.ma, h.ten || ngayHien(h))}
                      >
                        ×
                      </button></div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Khung tạo / cập nhật hồ sơ bên dưới */}
      <section className="kq-sec kq-sec-alt">
        <div className="alt-in">
          <PhieuTaoHoSo
            hoSoSua={hoSoSua}
            onHuySua={() => setHoSoSua(null)}
            onDaLuu={(hs, moMon) => {
              setHoSoSua(null);
              if (moMon) {
                router.push(duongDan(hs, moMon));
                return;
              }
              setBao(`Đã lưu hồ sơ «${hs.ten || ngayHien(hs)}» vào trình duyệt này.`);
              cuonToi("danh-sach-ho-so");
            }}
          />
        </div>
      </section>
    </main>
  );
}
