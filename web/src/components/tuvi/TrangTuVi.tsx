"use client";
/* Trang kết quả Tử Vi: chuyển từ PA4 sang React, gắn bộ luận nền 12 cung (WP7) và căn cứ sách gốc.
   Tương tác một chiều: bấm cung thì phần luận đổi theo. Esc gỡ từng lớp. Điện thoại: ba tab, tấm chi tiết cung, lá số phóng to. */
import { KET_QUA as Q, TU_VI as C, TEN_TRANG } from "@/chu/vi";
import GhiChuUngDung from "@/components/khung/GhiChuUngDung";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import HoiAI from "@/components/khung/HoiAI";
import ThanhKetQua, { type MTab } from "@/components/khung/ThanhKetQua";
import { DS, datHash, docHash, duongDanSua, soTrongKhoang, tieuDeHoSo, type HoSo } from "@/lib/ho-so";
import { namXemTuVi } from "@/lib/nam-xem";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import { chuanBiIn, docAnTen, ghiAnTen, giuIn, sinhIn, tenIn } from "@/lib/in";
import { luanTuViNen, type BaiLuanNen } from "@/lib/luan/tu-vi";
import { tuLaSoSangDacTrung } from "@/lib/luan/tu-vi/dac-trung";
import { taiGoiTuVi, type GoiTuVi } from "@/lib/luan/tu-vi/tai-goi";
import { CUNG, giaiThich, lap, mod, namTrongDaiHan, thangTrongNam, van as tinhVan, vanMacDinh, type LaSo as TLaSo, type VanChon } from "@/lib/tuvi/core";
import { TABS, tabOf } from "@/lib/tuvi/luan";
import { W0, vuaODo, veLai as veLaiHinh } from "@/lib/tuvi/hinh";
import LaSo, { Cell } from "./LaSo";
import { BaiLuan, type TrangThaiLuan } from "./phan-tich";

const MON_TRANG = "tu-vi";
const IN_W = 680;
const ICO = {
  mo: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  thu: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 6.5h-4v-4M9.5 6.5L14 2M2.5 9.5h4v4M6.5 9.5L2 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  tai: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
};
const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:760px)").matches;
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TrangTuVi({ hs }: { hs: HoSo }) {
  const m = useMemo<TLaSo>(() => lap({ lich: hs.lich, d: hs.d, gio: hs.gio, chi: hs.chi, gt: hs.gt, nhuan: hs.nhuan, ten: hs.ten, nam: hs.nx ?? namXemTuVi() }), [hs]);
  const [sel, setSel] = useState<number | null>(() => soTrongKhoang(docHash().get("cung"), 0, 11));
  const [vc, setVc] = useState<VanChon>(() => {
    const q = docHash(), g = vanMacDinh(m), tg = q.get("tg");
    if (tg !== "dai" && tg !== "nien" && tg !== "nguyet") return g;
    return { tang: tg, d: soTrongKhoang(q.get("dh"), 0, m.decades.length - 1) ?? g.d, y: soTrongKhoang(q.get("ln"), 1900, 2200) ?? g.y, mo: soTrongKhoang(q.get("lt"), 1, 12) ?? 1 };
  });
  const [tab, setTab] = useState(() => { const c = docHash().get("c"); return c && TABS.some((x) => x[0] === c) ? c : "tong"; });
  const [tabL, setTabL] = useState(tab);
  const [an, setAn] = useState<Set<string>>(new Set());
  const [moRong, setMoRong] = useState(false);
  const [mtab, setMtab] = useState<MTab>("luan");
  const [sheet, setSheet] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [taiMo, setTaiMo] = useState(false);
  const [anNgay, setAnNgay] = useState(false);
  const [xuat, setXuat] = useState<null | "png" | "in">(null);
  const [anTen, setAnTen] = useState(docAnTen);
  const [hep, setHep] = useState(false);

  const [goi, setGoi] = useState<GoiTuVi | null>(null);
  const [trangThaiLuan, setTrangThaiLuan] = useState<TrangThaiLuan>("dang");
  const [lanTaiGoi, setLanTaiGoi] = useState(0);

  useEffect(() => {
    let huy = false;
    taiGoiTuVi()
      .then((g) => {
        if (huy) return;
        setGoi(g);
        setTrangThaiLuan("xong");
      })
      .catch(() => {
        if (huy) return;
        setTrangThaiLuan("loi");
      });
    return () => { huy = true; };
  }, [lanTaiGoi]);

  const thuLaiLuan = useCallback(() => {
    setTrangThaiLuan("dang");
    setLanTaiGoi((n) => n + 1);
  }, []);

  const baiNen = useMemo<BaiLuanNen | null>(() => {
    if (!goi) return null;
    return luanTuViNen(tuLaSoSangDacTrung(m), goi.yLuan, goi.loi);
  }, [m, goi]);

  const van = useMemo(() => tinhVan(m, vc), [m, vc]);
  const nguCanhAi = useMemo(() => {
    const dvNow = m.curDecade >= 0 ? m.decades[m.curDecade] : null;
    const cungStr = m.palaces.map((p) => {
      const saoChinh = p.major.map((s) => `${s.name}${s.hoa ? `(${s.hoa})` : ""}`).join(", ") || "Vô chính diệu";
      const saoPhu = [...p.good, ...p.bad].slice(0, 6).map((s) => s.name).join(", ");
      return `- ${p.name} [${p.cc}]${p.body ? " (Thân)" : ""}: ${saoChinh}${saoPhu ? ` | ${saoPhu}` : ""}`;
    }).join("\n");
    return [
      `Giới tính: ${m.gt} | Năm xem: ${m.viewYear} (${m.age} tuổi)`,
      `${m.amDuong} | ${m.cuc} | ${m.napAm} | ${m.menhCuc} | ${m.thuanLy}`,
      dvNow ? `Đại hạn hiện tại: ${dvNow.fromAge}–${dvNow.toAge} tuổi tại cung ${dvNow.palace} (${m.palaces[dvNow.palaceIndex]?.cc || ""})` : "",
      `Cách cục nổi bật: ${m.patterns?.slice(0, 5).map((x) => x.name).join(", ") || "chưa ghi"}`,
      `12 cung:\n${cungStr}`,
    ].filter(Boolean).join("\n");
  }, [m]);
  const rc = useRef<HTMLElement>(null), taiB = useRef<HTMLButtonElement>(null), moB = useRef<HTMLButtonElement>(null);
  useEffect(() => { DS.them(hs); }, [hs]);
  useEffect(() => {
    const hasVan = vc.tang !== "goc";
    datHash({ c: tabL === "tong" ? null : tabL, cung: sel, tg: hasVan ? vc.tang : null, dh: hasVan ? vc.d : null, ln: vc.tang === "nien" || vc.tang === "nguyet" ? vc.y : null, lt: vc.tang === "nguyet" ? vc.mo : null });
  }, [tabL, sel, vc]);
  useEffect(() => { if (!hs.nx) datHash({ nx: m.viewYear }); }, [hs.nx, m.viewYear]);
  useEffect(() => {
    document.title = `${tieuDeHoSo(hs)} · Tử Vi`;
    const mq = matchMedia("(max-width:760px)"); const f = () => { setHep(mq.matches); if (!mq.matches) { setSheet(false); setZoom(false); } }; f();
    mq.addEventListener("change", f); return () => mq.removeEventListener("change", f);
  }, [hs]);

  const chonTab = useCallback((t: string) => { setTab(t); if (t !== "ai") setTabL(t); }, []);
  const select = useCallback((i: number | null) => {
    setSel(i);
    setSheet(i != null && laMobile() && !document.getElementById("zoom"));
    if (i != null) { const t = tabOf(m.palaces[i].name); setTab((cu) => (laMobile() && cu === "ai" ? cu : t)); if (!(laMobile() && tab === "ai")) setTabL(t); }
    if (i != null && !laMobile() && matchMedia("(max-width:1100px)").matches) rc.current?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
  }, [m, tab]);
  useLayoutEffect(() => {
    const w = window as unknown as { __hhTuVi?: unknown };
    w.__hhTuVi = { m, sel, select: (i: number | null) => flushSync(() => select(i)), veLai: () => { const fr = document.getElementById("fr"), ch = document.getElementById("ch"); if (fr && ch) veLaiHinh(fr, ch, m, sel, true); } };
  }, [m, sel, select]);
  const datMTab = (t: MTab) => {
    setMtab(t); if (t !== "laso") setSheet(false);
    if (t === "ai") setTab("ai"); else if (t === "luan" && tab === "ai") setTab(tabL || "tong");
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || (e.target as Element).closest("input,textarea,select,.thm-m")) return;
      if (taiMo) { e.preventDefault(); setTaiMo(false); taiB.current?.focus(); return; }
      if (zoom) { e.preventDefault(); setZoom(false); return; }
      if (sheet) { e.preventDefault(); select(null); return; }
      if (moRong) { e.preventDefault(); setMoRong(false); requestAnimationFrame(() => moB.current?.focus()); return; }
      if (sel != null) select(null);
    };
    document.addEventListener("keydown", f); return () => document.removeEventListener("keydown", f);
  }, [taiMo, zoom, sheet, moRong, sel, select]);
  useEffect(() => {
    if (!taiMo) return;
    (document.querySelector(".tai-m [data-tai]") as HTMLElement | null)?.focus();
    const f = (e: MouseEvent) => { if (!(e.target as Element).closest(".tai")) setTaiMo(false); };
    document.addEventListener("click", f); return () => document.removeEventListener("click", f);
  }, [taiMo]);

  const decade = m.decades[vc.d];
  const T: [string, string][] = [["goc", Q.banMenh], ["dai", C.daiHan(decade.fromAge, decade.toAge)], ["nien", C.luuNien(vc.y)], ["nguyet", C.luuNguyet(vc.tang === "nguyet" ? vc.mo : undefined)]];
  const tang = (cls: string, id: string) => (
    <div className={cls} id={id} role="group" aria-label={Q.tangThoiGian}>
      {T.map(([k, t]) => <button key={k} type="button" aria-pressed={vc.tang === k}
        onClick={() => setVc({ ...vc, tang: k as VanChon["tang"] })}>{t}</button>)}
    </div>
  );
  const on = vc.tang !== "goc";
  const ys = namTrongDaiHan(m, vc.d);
  const ai = tab === "ai";
  const tabPhim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-tab]")], k = it.indexOf(document.activeElement as HTMLButtonElement);
    if (k < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault(); const n = it[(k + (e.key === "ArrowRight" ? 1 : it.length - 1)) % it.length]; n.focus(); chonTab(n.dataset.tab!);
  };

  const tenFile = () => { const [y, mo, d] = m.date.split("-"); return `la-so-${d}-${mo}-${y}`; };
  return (
    <>
      <ThanhKetQua hs={hs} mon="tu-vi" mtab={mtab} onMTab={datMTab} tang={tang("tl", "tl")} />
      <div className={`sp${moRong ? " is-mo" : ""}`} data-mtab={mtab}>
        <aside className="lcol" id="lcol" aria-label={Q.laSo}>
          {tang("tl tl2", "tl2")}
          <div className="mact">
            <button type="button" id="zoomB" onClick={() => setZoom(true)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>{Q.phongTo}</button>
            <button type="button" id="taiM" onClick={() => setXuat("png")}>{ICO.tai}{Q.taiLaSo}</button>
          </div>
          <GhiChuUngDung />
          {on ? (
            <div id="vcs" className="vc-tren">
              <div className="vc vc-dai"><div className="vc-h"><b>{C.daiHanTen}</b>{C.daiHanGhi}</div><div className="cards">
                {m.decades.map((d, k) => <button key={k} type="button" className={k === m.curDecade ? "now" : ""} aria-pressed={on && vc.d === k} onClick={() => setVc({ ...vc, tang: "dai", d: k, y: m.decades[k].fromYear })}><i>{C.tuoi(`${d.fromAge}–${d.toAge}`)}</i><b>{m.palaces[d.palaceIndex].cc}</b><span>{d.palace}</span></button>)}
              </div></div>
              {vc.tang === "nien" || vc.tang === "nguyet" ? (
                <div className="vc vc-nien"><div className="vc-h"><b>{C.luuNienTen}</b>{C.luuNienGhi}</div><div className="cards">
                  {ys.map((o) => <button key={o.y} type="button" className={o.y === m.viewYear ? "now" : ""} aria-pressed={(vc.tang === "nien" || vc.tang === "nguyet") && vc.y === o.y} onClick={() => setVc({ ...vc, tang: "nien", y: o.y })}><i>{C.tuoi(o.tuoi)}</i><b>{o.y}</b><span>{o.cc}</span></button>)}
                </div></div>
              ) : null}
              {vc.tang === "nguyet" ? (
                <div className="vc vc-ng"><div className="vc-h"><b>{C.luuNguyetTen}</b>{C.luuNguyetGhi(vc.y)}</div><div className="cards">
                  {thangTrongNam(m, vc.y).map((o) => <button key={o.mo} type="button" aria-pressed={vc.tang === "nguyet" && vc.mo === o.mo} onClick={() => setVc({ ...vc, tang: "nguyet", mo: o.mo })}><i>{C.thangSo(o.mo)}</i><b>{o.cung}</b><span>{m.palaces[o.i].chi}</span></button>)}
                </div></div>
              ) : null}
            </div>
          ) : null}
          <ChumMo onMo={() => setZoom(true)}>
            <div className={anNgay ? "an-ngay" : undefined}>
              <LaSo m={m} van={van} sel={sel} an={[...an].join(" ")} onSelect={select} id="ch" frId="fr" dungId={JSON.stringify(vc)} />
            </div>
          </ChumMo>
          <p className="m-goi">{C.chamCung}</p>
          <div className="lay" id="lay"><span>{C.bamCung}</span></div>
          <div className="lay" id="lay2" role="group" aria-label={C.lopSao}>
            {([["chinh", "l1", C.chinhTinh], ["phu", "l2", C.phuTinh], ["tap", "", C.tapDieu]] as const).map(([k, cls, t]) => (
              <button key={k} type="button" className={cls || undefined} data-an={k} aria-pressed={!an.has(k)} onClick={() => { const n = new Set(an); if (n.has(k)) n.delete(k); else n.add(k); setAn(n); }}>{t}</button>
            ))}
          </div>
          <div className="acts"><a href={duongDanSua(hs, MON_TRANG)}>{Q.suaNgay}</a><button type="button" aria-pressed={anNgay} onClick={() => setAnNgay(!anNgay)}>{anNgay ? C.hienNgay : C.anNgay}</button><a href="/lap-la-so">{Q.lapMoi}</a></div>
        </aside>
        <main className="rcol" id="rc" ref={rc}>
          <div className="rhead">
            <div className="big" role="group" aria-label={Q.khungPhai}>
              <button type="button" aria-pressed={!ai} onClick={() => setTab(sel != null ? tabOf(m.palaces[sel].name) : tabL || "tong")}>{Q.phanTich}</button>
              <button type="button" aria-pressed={ai} onClick={() => setTab("ai")}>{Q.hoiAI}</button>
            </div>
            <div className="ic">
              <button ref={moB} type="button" id="moB" aria-pressed={moRong} title={moRong ? Q.thuVeEsc : Q.moRong} aria-label={moRong ? Q.thuVe : Q.moRong} onClick={() => setMoRong(!moRong)}>{moRong ? ICO.thu : ICO.mo}</button>
              <div className="tai">
                <button ref={taiB} type="button" id="taiB" aria-haspopup="menu" aria-expanded={taiMo} title={Q.taiVe} aria-label={Q.taiVe} onClick={(e) => { e.stopPropagation(); setTaiMo(!taiMo); }}>{ICO.tai}</button>
                <div className="tai-m" role="menu" aria-label={Q.taiVe} hidden={!taiMo} onKeyDown={(e) => {
                  const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-tai]")], k = it.indexOf(document.activeElement as HTMLElement);
                  if (e.key === "ArrowDown") { e.preventDefault(); it[(k + 1) % it.length].focus(); } if (e.key === "ArrowUp") { e.preventDefault(); it[(k + it.length - 1) % it.length].focus(); }
                }}>
                  <button type="button" role="menuitem" data-tai="png" onClick={() => { setTaiMo(false); setXuat("png"); }}>{C.anhLaSo}</button>
                  <button type="button" role="menuitem" data-tai="in" onClick={() => { setTaiMo(false); setXuat("in"); }}>{Q.inBai}</button>
                  {tenIn(hs, false) ? <button type="button" role="menuitemcheckbox" aria-checked={anTen} data-tai="an" className="tai-an" onClick={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}><span aria-hidden="true">{anTen ? "✓" : ""}</span>{Q.anTen}</button> : null}
                  <GhiChuUngDung /></div>
              </div>
            </div>
          </div>
          {ai ? null : (
            <div className="tabs" role="tablist" aria-label={C.chuDe} onKeyDown={tabPhim}>
              {[TABS.slice(0, 6), TABS.slice(6)].map((hang, hi) => (
                <div key={hi} className="tabs-hang" role="presentation">
                  {hang.map(([k, t, cung]) => <button key={k} type="button" role="tab" data-tab={k} aria-selected={tab === k} tabIndex={tab === k ? 0 : -1} title={C.cung(cung)} onClick={() => chonTab(k)}>{t}</button>)}
                </div>
              ))}
            </div>
          )}
          {ai ? <HoiAI khoa={`${hs.ma}:tu-vi`} goiY={C.goiY(m.viewYear)} mon="tu-vi" nguCanh={nguCanhAi} />
            : <BaiLuan m={m} tab={tab} sel={sel} hep={hep} baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={thuLaiLuan} onChonTab={chonTab} />}
        </main>
      </div>
      <TamChiTiet m={m} sel={sheet ? sel : null} van={van} onDong={() => select(null)} onDoc={() => { setSheet(false); datMTab("luan"); }} />
      {zoom ? <LopPhong m={m} van={van} sel={sel} an={[...an].join(" ")} onSelect={select} onDong={() => { setZoom(false); requestAnimationFrame(() => document.getElementById("zoomB")?.focus()); }} /> : null}
      {xuat ? <Xuat kieu={xuat} m={m} van={van} hs={hs} anTen={anTen} tenFile={tenFile()} baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={thuLaiLuan} onXong={() => setXuat(null)} /> : null}
    </>
  );
}

/** Chụm hai ngón trên lá số thì mở lá số phóng to. */
function ChumMo({ onMo, children }: { onMo: () => void; children: React.ReactNode }) {
  const pts = useRef(new Set<number>());
  return (
    <div onPointerDown={(e) => { if (e.pointerType !== "touch") return; pts.current.add(e.pointerId); if (pts.current.size === 2) { pts.current.clear(); onMo(); } }}
      onPointerUp={(e) => pts.current.delete(e.pointerId)} onPointerCancel={(e) => pts.current.delete(e.pointerId)}>{children}</div>
  );
}

/** Điện thoại: tấm trượt lên từ đáy, ghi ô cung ở cỡ chữ thật, kèm tóm tắt tam phương tứ chính. */
function TamChiTiet({ m, sel, van, onDong, onDoc }: { m: TLaSo; sel: number | null; van: ReturnType<typeof tinhVan>; onDong: () => void; onDoc: () => void }) {
  const box = useRef<HTMLElement>(null), xRef = useRef<HTMLButtonElement>(null);
  const p = sel != null ? m.palaces[sel] : null;
  useLayoutEffect(() => {
    if (!p || !box.current) return;
    const fr = box.current.querySelector(".sh-fr"); if (fr) vuaODo(fr);
    if (document.activeElement?.closest(".cell")) xRef.current?.focus({ preventScroll: true });
  }, [p]);
  const g = p ? giaiThich(m, p.i) : null;
  return (
    <section className={`sheet2${p ? " is-open" : ""}`} id="sheet" role="dialog" aria-label={C.chiTiet} aria-hidden={!p} ref={box}>
      {p && g ? (
        <>
          <div className="sh-grip" aria-hidden="true" />
          <div className="sh-h"><h3>{C.cung(p.name)}{p.body ? C.than : ""}</h3><button ref={xRef} type="button" className="sh-x" aria-label={C.dongChiTiet} onClick={onDong}>×</button></div>
          <p className="sh-mo">{C.cungNoiVe(p.name, CUNG[p.name])} {p.cc}{p.dh ? C.daiHanTuoi(p.dh.from, p.dh.to) : ""}{p.body ? C.thanCu : ""}.</p>
          <div className="frame sh-fr"><Cell m={m} p={p} van={van} la /></div>
          <p className="mc-rel"><b>{C.tamPhuong}</b>{C.tamPhuongCau(m.palaces[mod(p.i + 6)].name, m.palaces[mod(p.i + 4)].name, m.palaces[mod(p.i + 8)].name, g.cat.length, g.sat.length)}</p>
          <button type="button" className="mc-go" id="mcGo" onClick={onDoc}>{C.docLuanCung}</button>
        </>
      ) : null}
    </section>
  );
}

/** Lá số phóng to toàn màn: dựng lại ở bề rộng k × màn (k từ 1 đến 2,5), chữ vẫn sắc; kéo để xem, chụm hai ngón để phóng. */
function LopPhong({ m, van, sel, an, onSelect, onDong }: { m: TLaSo; van: ReturnType<typeof tinhVan>; sel: number | null; an: string; onSelect: (i: number | null) => void; onDong: () => void }) {
  const [k, setK] = useState(1);
  const s = useRef<HTMLDivElement>(null), z = useRef<HTMLDivElement>(null), kRef = useRef(1);
  const datK = useCallback((nk: number, mx?: number, my?: number) => {
    const el = s.current; if (!el) return;
    nk = Math.max(1, Math.min(2.5, nk)); const k0 = kRef.current; if (Math.abs(nk - k0) < 0.002) return;
    const r = el.getBoundingClientRect(); const x = mx ?? r.width / 2, y = my ?? r.height / 2;
    const fx = (el.scrollLeft + x) / k0, fy = (el.scrollTop + y) / k0;
    kRef.current = nk; el.style.setProperty("--k", String(nk)); setK(nk);
    el.scrollLeft = fx * nk - x; el.scrollTop = fy * nk - y;
  }, []);
  useEffect(() => {
    document.documentElement.classList.add("zm-on");
    (z.current?.querySelector('[data-z="x"]') as HTMLElement | null)?.focus();
    const w = window as unknown as { __hhZoom?: (v: number) => void }; w.__hhZoom = (v) => datK(v);
    const el = s.current!;
    const pts = new Map<number, { x: number; y: number }>(); let d0 = 0, k0 = 1, keo: null | { x: number; y: number; l: number; t: number } = null, daKeo = false;
    const down = (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button !== 0) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); daKeo = false;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a.x - b.x, a.y - b.y); k0 = kRef.current; keo = null; } else keo = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop }; };
    const move = (e: PointerEvent) => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0) { const [a, b] = [...pts.values()], r = el.getBoundingClientRect(); daKeo = true; datK((k0 * Math.hypot(a.x - b.x, a.y - b.y)) / d0, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); }
      else if (keo && (e.pointerType !== "mouse" || e.buttons === 1)) { const dx = e.clientX - keo.x, dy = e.clientY - keo.y; if (Math.abs(dx) + Math.abs(dy) > 6) daKeo = true; if (daKeo) { el.scrollLeft = keo.l - dx; el.scrollTop = keo.t - dy; } } };
    const up = (e: PointerEvent) => { pts.delete(e.pointerId); if (pts.size < 2) d0 = 0; if (!pts.size) keo = null; };
    const click = (e: MouseEvent) => { if (daKeo) { e.stopPropagation(); e.preventDefault(); daKeo = false; } };
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); const r = el.getBoundingClientRect(); datK(kRef.current * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX - r.left, e.clientY - r.top); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true); el.addEventListener("wheel", wheel, { passive: false });
    return () => { document.documentElement.classList.remove("zm-on"); delete w.__hhZoom; el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("click", click, true); el.removeEventListener("wheel", wheel); };
  }, [datK]);
  const giu = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !z.current) return;
    const f = [...z.current.querySelectorAll<HTMLElement>("button,[tabindex='0']")].filter((x) => x.getClientRects().length); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };
  return createPortal(
    <div className="zoom" id="zoom" role="dialog" aria-modal="true" aria-label={C.phongToNhan} ref={z} onKeyDown={giu}>
      <div className="zm-h"><b>{Q.laSo}</b><span className="zm-k" aria-live="polite">{String(Math.round(k * 10) / 10).replace(".", ",")}×</span>
        <button type="button" data-z="-" aria-label={C.thuNho} onClick={() => datK(kRef.current * 0.8)}>−</button>
        <button type="button" data-z="+" aria-label={C.phongToThem} onClick={() => datK(kRef.current * 1.25)}>+</button>
        <button type="button" data-z="x" onClick={onDong}>{C.dong}</button></div>
      <div className="zm-s" id="zms" ref={s}><LaSo m={m} van={van} sel={sel} an={an} onSelect={onSelect} id="chz" frId="frz" /></div>
    </div>, document.body);
}

/** Dựng riêng một lá số ngoài màn hình để xuất ảnh (bề rộng gốc W0, ảnh gấp đôi) hoặc in (bề rộng IN_W, kèm bài luận). */
function Xuat({
  kieu, m, van, hs, anTen, tenFile, baiNen, trangThaiLuan, onThuLai, onXong,
}: {
  kieu: "png" | "in";
  m: TLaSo;
  van: ReturnType<typeof tinhVan>;
  hs: HoSo;
  anTen: boolean;
  tenFile: string;
  baiNen: BaiLuanNen | null;
  trangThaiLuan: TrangThaiLuan;
  onThuLai: () => void;
  onXong: () => void;
}) {
  const goc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let huy = false;
    if (kieu === "in" && trangThaiLuan === "dang" && !baiNen) {
      return;
    }
    (async () => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (huy || !goc.current) return;
      if (kieu === "png") {
        try {
          const { toPng } = await import("html-to-image");
          const fr = goc.current.querySelector(".tv-xk") as HTMLElement;
          const url = await toPng(fr, { pixelRatio: 2, backgroundColor: getComputedStyle(document.body).backgroundColor });
          (window as unknown as { __hhPNG?: number }).__hhPNG = url.length;
          const a = document.createElement("a"); a.href = url; a.download = tenFile + ".png"; document.body.appendChild(a); a.click(); a.remove();
        } finally { onXong(); }
      } else {
        const don = chuanBiIn({ mon: "Tử Vi", sinh: sinhIn(hs, m.inp.gio || "giờ " + m.gioChi), namXem: m.viewYear, phienBan: DONG_PHIEN_BAN });
        if (giuIn()) return;
        const xong = () => { removeEventListener("afterprint", xong); don(); onXong(); };
        addEventListener("afterprint", xong);
        window.print();
      }
    })();
    return () => { huy = true; };
  }, [kieu, onXong, tenFile, hs, m, baiNen, trangThaiLuan]);
  const [y, mo, d] = m.date.split("-");
  if (kieu === "png") return createPortal(<div className="xuat" aria-hidden="true" ref={goc}><div style={{ width: W0 }} className="tv-xk"><LaSo m={m} van={van} sel={null} /><p className="pb">{TEN_TRANG} · {DONG_PHIEN_BAN} · năm xem {m.viewYear}</p></div></div>, document.body);
  return createPortal(
    <div id="in" ref={goc}>
      <div className="in-h"><b>{C.inTieuDe}<small>{TEN_TRANG}</small></b><span>{tenIn(hs, anTen) ? tenIn(hs, anTen) + ", " : ""}{+d}/{+mo}/{y}, {m.inp.gio || "giờ " + m.gioChi}, {m.inp.gt === "nu" ? "nữ" : "nam"} · năm xem {m.viewYear}</span></div>
      <div className="in-ls"><div style={{ width: IN_W }}><LaSo m={m} van={van} sel={null} /></div></div>
      <div className="in-luan">{TABS.map(([k]) => <div key={k} className="in-ch"><BaiLuan m={m} tab={k} sel={null} moHet baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={onThuLai} /></div>)}</div>
      <p className="pb">{DONG_PHIEN_BAN}</p>
    </div>, document.body);
}
