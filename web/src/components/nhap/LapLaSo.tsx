"use client";
/* Trang lập lá số 3 bước (Vòng 3 theo DESIGN.md):
   壹 Người xem (môn, dùng hồ sơ đã có, họ tên & giới tính thẳng hàng 50px)
   貳 Ngày giờ sinh (Ngày → Tháng → Năm, Dương/Âm + tháng nhuận, khay 12 canh giờ + giờ:phút, không biết giờ, múi giờ)
   參 Năm xem & mở lá số (mặc định tự động theo hôm nay khớp ranh Lập Xuân/Tết, nút CTA, lá số mẫu). */
import { KHUNG, NHAP as C } from "@/chu/vi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { DanhSachDaLap, useDanhSach } from "@/components/khung/DaLap";
import DauTrang from "@/components/khung/DauTrang";
import { CHI, GIO } from "@/lib/tuvi/core";
import { DS, docThamSo, duongDan, maHopLe, ngayHien, taoMa, GIA_BAT_TU, GIA_TU_VI, type HoSo, type Mon } from "@/lib/ho-so";
import { loiNgay } from "@/lib/kiem-ngay";
import { canHoiMien, lechTheoVung, lechVN, tatCaVung, VUNG_HAY_GAP, type Mien } from "@/lib/mui-gio";
import { lunarToSolar } from "@nhatnguyet/am-lich";
import { useNamHienTai } from "@/lib/nam-xem";

type O = "d" | "m" | "y" | "h" | "gt" | "mien" | "vung";
const ngheHash = (f: () => void) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); };

export type MonChon = Mon | "ca-hai";
const MON_CHON: [MonChon, string][] = [["tu-vi", KHUNG.monTuVi], ["bat-tu", KHUNG.monBatTu], ["ca-hai", C.caHai]];
const GIO_DAU_CANH = [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21] as const;

export default function LapLaSo({ monDau = "tu-vi" }: { monDau?: MonChon }) {
  const router = useRouter();
  const { ds } = useDanhSach();
  const [mon, setMon] = useState<MonChon>(monDau);
  const [lich, setLich] = useState<"duong" | "am">("duong");
  const [gt, setGt] = useState<"nam" | "nu" | "">("");
  const [y, setY] = useState(""), [m, setM] = useState(""), [d, setD] = useState("");
  const [h, setH] = useState(""), [mi, setMi] = useState("0");
  const [kbg, setKbg] = useState(false), [nhuan, setNhuan] = useState(false);
  const [nxChon, setNxChon] = useState("");
  const [mien, setMien] = useState<Mien | "">("");
  const [nuocNgoai, setNuocNgoai] = useState(false), [vung, setVung] = useState("");
  const [doiVe7, setDoiVe7] = useState<{ y: string; m: string; d: string; h: string; mi: string } | null>(null);
  const [ten, setTen] = useState(""), [noi, setNoi] = useState("");
  const [loi, setLoi] = useState<{ o: O | null; t: string } | null>(null);
  const [moDs, setMoDs] = useState(false);
  const [maSua, setMaSua] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const hash = useSyncExternalStore(ngheHash, () => location.hash, () => "");
  const [hashDaDoc, setHashDaDoc] = useState("");
  if (hash !== hashDaDoc) {
    setHashDaDoc(hash);
    const q = new URLSearchParams(hash.replace(/^#/, ""));
    const sua = q.get("sua") || "";
    const hs = maHopLe(sua) ? docThamSo(sua, q) : null;
    if (hs) {
      const [yy, mm, dd] = hs.d.split("-").map(Number), luu = DS.lay().find((x) => x.ma === sua);
      setMaSua(sua); setLich(hs.lich); setGt(hs.gt); setY(String(yy)); setM(String(mm)); setD(String(dd)); setNhuan(!!hs.nhuan);
      if (hs.gio) { const [hh, mn] = hs.gio.split(":").map(Number); setH(String(hh)); setMi(String(mn - (mn % 5))); } else setH("");
      setKbg(false); setTen(luu?.ten || ""); setNoi(luu?.noi || "");
      setMien(hs.mien || ""); setNuocNgoai(!!hs.mg); setVung(hs.mg || ""); setDoiVe7(null);
      setNxChon(hs.nx ? String(hs.nx) : "");
      const mo = q.get("mon"); if (mo === "tu-vi" || mo === "bat-tu") setMon(mo);
    } else {
      const ngayParam = q.get("ngay") || "";
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(ngayParam)) {
        const [yy, mm, dd] = ngayParam.split("-").map(Number);
        setLich("duong"); setY(String(yy)); setM(String(mm)); setD(String(dd));
      }
    }
  }

  const namNay = useNamHienTai();
  const yrs = useMemo(() => { const a: number[] = []; for (let k = Math.max(2026, namNay); k >= 1920; k--) a.push(k); return a; }, [namNay]);
  const yrsXem = useMemo(() => { const a: number[] = []; for (let k = 2040; k >= 1980; k--) a.push(k); return a; }, []);
  const ci = kbg || h === "" ? 0 : Math.floor(((+h + 1) % 24) / 2);
  const monMo: Mon = mon === "bat-tu" ? "bat-tu" : "tu-vi";
  const mau = monMo === "bat-tu" ? GIA_BAT_TU : GIA_TU_VI;

  const baoLoi = (o: O | null, t: string) => {
    setLoi({ o, t });
    if (o) requestAnimationFrame(() => (form.current?.querySelector(`[data-o="${o}"]`) as HTMLElement | null)?.focus());
  };

  const duong = useMemo(() => {
    if (!y || !m || !d) return null;
    if (lich === "duong") return { y: +y, m: +m, d: +d };
    const r = lunarToSolar(+d, +m, +y, nhuan, 7);
    return r.hopLe ? { y: r.duong.year, m: r.duong.month, d: r.duong.day } : null;
  }, [y, m, d, lich, nhuan]);

  const gh = kbg ? 0 : +(h || 0), gm = kbg ? 30 : +mi;
  const hoiMien = !nuocNgoai && !!duong && canHoiMien(duong.y, duong.m, duong.d, gh, gm);
  const lvn = !nuocNgoai && duong && !doiVe7 ? lechVN(duong.y, duong.m, duong.d, gh, gm, mien || null) : null;
  const lnn = nuocNgoai && vung && duong ? lechTheoVung(vung, duong.y, duong.m, duong.d, gh, gm) : null;
  const dsVung = useMemo(() => [...VUNG_HAY_GAP, ...tatCaVung().filter((v) => !VUNG_HAY_GAP.includes(v))], []);
  const utc = (n: number) => `UTC${n >= 0 ? "+" : "−"}${Math.abs(n)}`;

  const doiGio = () => {
    if (!lvn || !duong || h === "") return;
    const t = new Date(Date.UTC(duong.y, duong.m - 1, duong.d, +h, +mi) - (lvn.lech - 7) * 3600000);
    setDoiVe7({ y, m, d, h, mi });
    setY(String(t.getUTCFullYear())); setM(String(t.getUTCMonth() + 1)); setD(String(t.getUTCDate())); setH(String(t.getUTCHours()));
  };

  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    if (!d) return baoLoi("d", C.loi.ngay);
    if (!m) return baoLoi("m", C.loi.thang);
    if (!y) return baoLoi("y", C.loi.nam);
    const sai = loiNgay(lich, +y, +m, +d, lich === "am" && nhuan);
    if (sai) return baoLoi("d", sai);
    if (!kbg && h === "") return baoLoi("h", C.loi.gio);
    if (!gt) return baoLoi("gt", C.loi.gioiTinh);
    if (hoiMien && !mien) return baoLoi("mien", C.loi.mien);
    if (nuocNgoai && !vung) return baoLoi("vung", C.loi.muiGio);
    setLoi(null);
    const hs: HoSo = {
      ma: maSua || taoMa(), lich, d: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, nhuan: lich === "am" && nhuan, gt,
      gio: kbg ? null : `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`, chi: kbg ? 0 : null,
      ten: ten.trim() || undefined, noi: noi.trim() || undefined,
      mien: hoiMien && mien ? mien : undefined, tz: lnn != null ? lnn : doiVe7 ? 7 : undefined, mg: nuocNgoai && vung ? vung : undefined,
      nx: nxChon ? +nxChon : undefined,
    };
    DS.them(hs);
    router.push(duongDan(hs, monMo));
  };

  const loiO = (o: O) => (loi?.o === o ? { "aria-invalid": true, "aria-describedby": "loi-nhap" } : {});

  const dauTrang =
    mon === "tu-vi"
      ? {
          loai: "tu-vi" as const,
          nhan: "TỬ VI ĐẨU SỐ NAM PHÁI",
          tieuDe: "Lập lá số",
          tieuDeNghieng: "Tử Vi",
          moTa: "An đủ 12 cung, Tuần Triệt, sao lưu theo năm và 13 chương luận nền có dẫn nguồn sách gốc.",
        }
      : mon === "bat-tu"
        ? {
            loai: "bat-tu" as const,
            nhan: "TỬ BÌNH TỨ TRỤ · ĐIỀU HẬU",
            tieuDe: "Bản mệnh",
            tieuDeNghieng: "Bát Tự",
            moTa: "Dựng bốn trụ Năm Tháng Ngày Giờ theo tiết khí, cân lực ngũ hành, thước đại vận và bài luận 10 chương.",
          }
        : {
            loai: "ca-hai" as const,
            nhan: C.nhanTren,
            tieuDe: C.tieuDe,
            tieuDeNghieng: "hai môn",
            moTa: C.moTa,
          };

  return (
    <main id="noi-dung" className="alt-page-in">
      <DauTrang {...dauTrang} />
      <section className="n alt-nhap">
        <form className="fc alt-fc khung-kep" onSubmit={gui} noValidate ref={form}>
        <span className="fc-goc fc-goc-tl" aria-hidden="true" />
        <span className="fc-goc fc-goc-tr" aria-hidden="true" />
        <span className="fc-goc fc-goc-bl" aria-hidden="true" />
        <span className="fc-goc fc-goc-br" aria-hidden="true" />

        <div className="fc-head">
          <h2 className="fc-t">{C.tieuDeForm}</h2>
          {ds.length ? (
            <div className="fc-co">
              <button type="button" aria-expanded={moDs} onClick={() => setMoDs(!moDs)}>
                {C.dungHoSo} ({ds.length})
              </button>
            </div>
          ) : null}
        </div>

        {ds.length && moDs ? (
          <div className="fc-ds">
            <ul>
              {ds.map((x) => (
                <li key={x.ma}>
                  <button type="button" onClick={() => router.push(duongDan(x, monMo))}>
                    <span>{x.ten || ngayHien(x)}</span>
                    <small>{ngayHien(x, true)} · {x.gt === "nu" ? "nữ" : "nam"}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Bước 1: Người xem */}
        <div className="alt-step" role="group" aria-labelledby="buoc-1-head">
          <div className="alt-step-head" id="buoc-1-head">
            <span className="han alt-step-num" lang="zh" aria-hidden="true">壹</span>
            <b>{C.buoc1}</b>
          </div>

          <div className="alt-step-body">
            <div className="fc-field">
              <span className="l" id="monL">{C.xemTruoc}</span>
              <div className="mon-chon alt-seg" role="group" aria-labelledby="monL">
                {MON_CHON.map(([k, t]) => <button key={k} type="button" aria-pressed={mon === k} onClick={() => setMon(k)}>{t}</button>)}
              </div>
            </div>

            <div className="alt-step-row2">
              <div className="fc-field">
                <label className="l" htmlFor="ten">{C.ten}</label>
                <input type="text" id="ten" placeholder={C.tenVd} autoComplete="off" value={ten} onChange={(e) => setTen(e.target.value)} />
              </div>
              <div className="fc-field">
                <span className="l" id="gtL">{C.gioiTinh}</span>
                <div className="sx alt-seg" role="group" aria-labelledby="gtL" {...(loi?.o === "gt" ? { "aria-describedby": "loi-nhap" } : {})}>
                  <button type="button" data-o="gt" aria-pressed={gt === "nam"} onClick={() => setGt("nam")}>{C.nam_}</button>
                  <button type="button" aria-pressed={gt === "nu"} onClick={() => setGt("nu")}>{C.nu}</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bước 2: Ngày giờ sinh */}
        <div className="alt-step" role="group" aria-labelledby="buoc-2-head">
          <div className="alt-step-head" id="buoc-2-head">
            <span className="han alt-step-num" lang="zh" aria-hidden="true">貳</span>
            <b>{C.buoc2}</b>
          </div>

          <div className="alt-step-body">
            <div className="fc-field">
              <div className="fc-field-top">
                <span className="l" id="lichL">{C.ngaySinh(lich === "am")}</span>
                <div className="tg alt-seg" role="group" aria-labelledby="lichL">
                  <button type="button" aria-pressed={lich === "duong"} onClick={() => setLich("duong")}>{C.duongLich}</button>
                  <button type="button" aria-pressed={lich === "am"} onClick={() => setLich("am")}>{C.amLich}</button>
                </div>
              </div>
              <div className="g3">
                <select aria-label={C.ngaySinhO} data-o="d" {...loiO("d")} value={d} onChange={(e) => setD(e.target.value)}>
                  <option value="">{C.ngay}</option>
                  {Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>{C.ngaySo(k + 1)}</option>)}
                </select>
                <select aria-label={C.thangSinh} data-o="m" {...loiO("m")} value={m} onChange={(e) => setM(e.target.value)}>
                  <option value="">{C.thang}</option>
                  {Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>{C.thangSo(k + 1)}</option>)}
                </select>
                <select aria-label={C.namSinh} data-o="y" {...loiO("y")} value={y} onChange={(e) => setY(e.target.value)}>
                  <option value="">{C.nam}</option>
                  {yrs.map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
              {lich === "am" ? <label className="ck"><input type="checkbox" checked={nhuan} onChange={(e) => setNhuan(e.target.checked)} /> {C.thangNhuan}</label> : null}
            </div>

            <div className="fc-field">
              <span className="l">{C.gioSinh}</span>
              <div className={`tbox${kbg ? " is-kbg" : ""}`}>
                <div className="alt-canh-grid" role="group" aria-label={C.chonCanhGio}>
                  {CHI.map((tenChi, i) => {
                    const active = !kbg && h !== "" && ci === i;
                    return (
                      <button
                        key={tenChi}
                        type="button"
                        aria-pressed={active}
                        onClick={() => { setKbg(false); setH(String(GIO_DAU_CANH[i])); setMi("0"); }}
                      >
                        <b>{tenChi}</b>
                        <small>{GIO[i]}</small>
                      </button>
                    );
                  })}
                </div>
                <div className="g2">
                  <select aria-label={C.gioSinhO} data-o="h" {...loiO("h")} value={h} disabled={kbg} onChange={(e) => setH(e.target.value)}>
                    <option value="">{C.gio}</option>
                    {Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{C.gioSo(k)}</option>)}
                  </select>
                  <select aria-label={C.phut} value={mi} disabled={kbg} onChange={(e) => setMi(e.target.value)}>
                    {Array.from({ length: 12 }, (_, k) => <option key={k} value={k * 5}>{C.phutSo(k * 5)}</option>)}
                  </select>
                </div>
                <p className="gio-r" aria-live="polite">
                  {kbg ? <>{C.lapTheo} <b>giờ {CHI[ci]}</b> ({GIO[ci]})</> : h === "" ? <>{C.chonGio}</> : <>{String(h).padStart(2, "0")}:{String(mi).padStart(2, "0")} {C.thuoc} <b>giờ {CHI[ci]}</b> ({GIO[ci]})</>}
                </p>
              </div>
              <p className="gio-chu">{C.gioTy}</p>
              <label className="ck"><input type="checkbox" checked={kbg} onChange={(e) => setKbg(e.target.checked)} /> {C.khongBietGio}</label>
            </div>

            <div className="alt-subfold">
              <label className="ck"><input type="checkbox" checked={nuocNgoai} onChange={(e) => { setNuocNgoai(e.target.checked); setDoiVe7(null); }} /> {C.nuocNgoai}</label>
              {nuocNgoai ? (
                <div className="mg fc-field">
                  <label className="l" htmlFor="vung">{C.muiGio}</label>
                  <select id="vung" data-o="vung" {...loiO("vung")} value={vung} onChange={(e) => setVung(e.target.value)}>
                    <option value="">{C.chonMuiGio}</option>
                    {dsVung.map((v) => <option key={v} value={v}>{v.replace(/_/g, " ")}</option>)}
                  </select>
                  {lnn != null ? <p className="mg-r" aria-live="polite">{C.muiGioLucDo(vung.split("/").pop()?.replace(/_/g, " ") || vung, utc(lnn))}</p> : null}
                </div>
              ) : null}
              <div className="fc-field">
                <label className="l" htmlFor="noi">{C.noiSinh}</label>
                <input type="text" id="noi" placeholder={C.noiSinhVd} autoComplete="off" value={noi} onChange={(e) => setNoi(e.target.value)} />
              </div>
            </div>

            {hoiMien ? (
              <div className="mg fc-field">
                <span className="l" id="mienL">{C.hoiMien}</span>
                <div className="sx alt-seg" role="group" aria-labelledby="mienL" {...(loi?.o === "mien" ? { "aria-describedby": "loi-nhap" } : {})}>
                  <button type="button" data-o="mien" aria-pressed={mien === "bac"} onClick={() => setMien("bac")}>{C.mienBac}</button>
                  <button type="button" aria-pressed={mien === "nam"} onClick={() => setMien("nam")}>{C.mienNam}</button>
                </div>
                <p className="mg-r">{C.mienGhiChu}</p>
              </div>
            ) : null}
            {lvn && lvn.lech !== 7 && h !== "" && !kbg ? (
              <p className="mg-canh" role="status">
                {C.canhGio(lvn.ghiChu, utc(lvn.lech))} {lich === "duong" ? <>{C.doiGioHoi} <button type="button" onClick={doiGio}>{C.doiGioNut}</button></> : C.doiGioAm} {C.khongDoi}
              </p>
            ) : null}
            {doiVe7 ? <p className="mg-canh" role="status">{C.daDoi(`${doiVe7.h.padStart(2, "0")}:${doiVe7.mi.padStart(2, "0")}`, `${doiVe7.d}/${doiVe7.m}/${doiVe7.y}`)} <button type="button" onClick={() => { setY(doiVe7.y); setM(doiVe7.m); setD(doiVe7.d); setH(doiVe7.h); setMi(doiVe7.mi); setDoiVe7(null); }}>{C.hoanLai}</button></p> : null}
          </div>
        </div>

        {/* Bước 3: Năm xem & mở lá số */}
        <div className="alt-step" role="group" aria-labelledby="buoc-3-head">
          <div className="alt-step-head" id="buoc-3-head">
            <span className="han alt-step-num" lang="zh" aria-hidden="true">參</span>
            <b>{C.buoc3}</b>
          </div>
          <div className="alt-step-body">
            <div className="fc-field">
              <label className="l" htmlFor="nxChon">{C.namXemHan}</label>
              <select id="nxChon" value={nxChon} onChange={(e) => setNxChon(e.target.value)}>
                <option value="">{C.namXemTuDong}</option>
                {yrsXem.map((k) => <option key={k} value={k}>{C.namXemSo(k)}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="fc-foot">
          <button className="go alt-cta-shimmer" type="submit">{maSua ? C.lapLai : C.lap}</button>
          <p className="err" id="loi-nhap" role="alert" hidden={!loi}>{loi?.t}</p>
          <p className="fc-mau">{C.muonXem} <Link href={duongDan(mau, monMo)}>{C.xemMau}</Link> ({ngayHien(mau)}, {mau.gio}, {mau.gt === "nu" ? "nữ" : "nam"}; {C.khongPhai}).</p>
        </div>
        </form>
        <section className="n-l" aria-label={C.daLap}>
          <div className="rc-h">{C.daLap} <span>{C.luuO}</span></div>
          <DanhSachDaLap mon={monMo} />
        </section>
      </section>
    </main>
  );
}
