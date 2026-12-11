"use client";
/* Trang kết quả Tử Vi Vòng 2: Bố cục cuộn dọc rộng 1240px gồm 4 tầng rõ rệt (thoát hoàn toàn PA4 / Ouranic):
   - Tầng 1: Lá số 4×4 đầy đủ 12 cung, Tuần/Triệt 1 thẻ cắt đường giáp ranh, 5 màu Ngũ hành + chú giải, nút Phóng to 2× & Tải ảnh.
   - Tầng 2: Hộp xem nhanh cung đang chọn (0.9fr / 1.5fr), 3 nút nhảy Tam hợp/Xung chiếu, nút "Đọc bài luận cung này ↓".
   - Tầng 3: Dải 12 Đại hạn ngang + 3 thẻ tóm tắt vận + 4 ô Tứ Hóa + Lưu niên / Lưu nguyệt.
   - Tầng 4: Bài luận nền 13 chương WP7 kiểu thư tịch + mục lục 6+7 + "↑ Về lá số" gọn đầu khối + ngăn Hỏi AI thu gọn cuối trang. */
import { KHUNG, KET_QUA as Q, TU_VI as C, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import ChiaSe from "@/components/khung/ChiaSe";
import GhiChuUngDung from "@/components/khung/GhiChuUngDung";
import ThanhCongCuNoi from "@/components/khung/ThanhCongCuNoi";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import HoiAI from "@/components/khung/HoiAI";
import { DS, datHash, docHash, duongDan, duongDanSua, ngayHien, soTrongKhoang, tieuDeHoSo, type HoSo } from "@/lib/ho-so";
import { namXemTuVi } from "@/lib/nam-xem";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";
import { useScrollSpy } from "@/lib/use-scroll-spy";
import { chuanBiIn, docAnTen, ghiAnTen, giuIn, inAnToan, sinhIn, tenIn } from "@/lib/in";
import { luanTuViNen, type BaiLuanNen } from "@/lib/luan/tu-vi";
import { tuLaSoSangDacTrung } from "@/lib/luan/tu-vi/dac-trung";
import { taiGoiTuVi, type GoiTuVi } from "@/lib/luan/tu-vi/tai-goi";
import { CAN, CHI, CUNG, HOA_CLS, giaiThich, lap, mod, namTrongDaiHan, quanHe, thangTrongNam, van as tinhVan, vanMacDinh, type Hoa, type LaSo as TLaSo, type VanChon } from "@/lib/tuvi/core";
import { TABS, tabOf } from "@/lib/tuvi/luan";
import { W0, veLai as veLaiHinh } from "@/lib/tuvi/hinh";
import { chepVanBan, taoVanBanAITuVi } from "@/lib/xuat-ai";
import LaSo from "./LaSo";
import PopoverSao, { coNghiaSao, type ThongTinSaoMo } from "./PopoverSao";
import { BaiLuan, type TrangThaiLuan } from "./phan-tich";

const IN_W = 680;
const HANH_CHU_GIAI = [
  { h: "moc", ten: "Mộc" },
  { h: "hoa", ten: "Hỏa" },
  { h: "tho", ten: "Thổ" },
  { h: "kim", ten: "Kim" },
  { h: "thuy", ten: "Thủy" },
] as const;

const HOA_LIST: { loai: Hoa; label: string }[] = [
  { loai: "Lộc", label: "Hóa Lộc" },
  { loai: "Quyền", label: "Hóa Quyền" },
  { loai: "Khoa", label: "Hóa Khoa" },
  { loai: "Kỵ", label: "Hóa Kỵ" },
];

const ICO = {
  tai: <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
};
const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:767px)").matches;
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TrangTuVi({
  hs,
  onSuaNgay,
}: {
  hs: HoSo;
  onSuaNgay?: (focusGio?: boolean) => void;
}) {
  const m = useMemo<TLaSo>(() => lap({ lich: hs.lich, d: hs.d, gio: hs.gio, chi: hs.chi, gt: hs.gt, nhuan: hs.nhuan, ten: hs.ten, nam: hs.nx ?? namXemTuVi() }), [hs]);
  const [sel, setSel] = useState<number | null>(() => soTrongKhoang(docHash().get("cung"), 0, 11));
  const [vc, setVc] = useState<VanChon>(() => {
    const q = docHash(), g = vanMacDinh(m), tg = q.get("tg");
    if (tg !== "dai" && tg !== "nien" && tg !== "nguyet") return g;
    return { tang: tg, d: soTrongKhoang(q.get("dh"), 0, m.decades.length - 1) ?? g.d, y: soTrongKhoang(q.get("ln"), 1900, 2200) ?? g.y, mo: soTrongKhoang(q.get("lt"), 1, 12) ?? 1 };
  });
  const [tab, setTab] = useState(() => { const c = docHash().get("c"); return c && TABS.some((x) => x[0] === c) ? c : "tong"; });
  const [kieuDoc, setKieuDoc] = useState<"lien" | "mot">("lien");
  const [an, setAn] = useState<Set<string>>(new Set());
  const [zoom, setZoom] = useState(false);
  const dongZoom = useCallback(() => {
    setZoom(false);
    requestAnimationFrame(() => document.getElementById("zoomB")?.focus());
  }, []);
  const [taiMo, setTaiMo] = useState(false);
  const [anNgay, setAnNgay] = useState(false);
  const [aiMo, setAiMo] = useState(false);
  const [baoXuat, setBaoXuat] = useState("");
  const [xuat, setXuat] = useState<null | "png" | "in">(null);
  const [anTen, setAnTen] = useState(docAnTen);
  const [hep, setHep] = useState(false);
  const [saoXem, setSaoXem] = useState<ThongTinSaoMo | null>(null);
  const [daChepAI, setDaChepAI] = useState(false);
  const nutSaoRef = useRef<HTMLElement | null>(null);
  const chepTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [goi, setGoi] = useState<GoiTuVi | null>(null);
  const [trangThaiLuan, setTrangThaiLuan] = useState<TrangThaiLuan>("dang");
  const [lanTaiGoi, setLanTaiGoi] = useState(0);

  useEffect(() => {
    let huy = false;
    taiGoiTuVi()
      .then((g) => { if (!huy) { setGoi(g); setTrangThaiLuan("xong"); } })
      .catch(() => { if (!huy) setTrangThaiLuan("loi"); });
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
  const rc = useRef<HTMLElement>(null), lcol = useRef<HTMLElement>(null), xemRef = useRef<HTMLDivElement>(null), taiB = useRef<HTMLButtonElement>(null);

  useEffect(() => { DS.them(hs); }, [hs]);
  useEffect(() => {
    const hasVan = vc.tang !== "goc";
    datHash({ c: tab === "tong" ? null : tab, cung: sel, tg: hasVan ? vc.tang : null, dh: hasVan ? vc.d : null, ln: vc.tang === "nien" || vc.tang === "nguyet" ? vc.y : null, lt: vc.tang === "nguyet" ? vc.mo : null });
  }, [tab, sel, vc]);
  useEffect(() => { if (!hs.nx) datHash({ nx: m.viewYear }); }, [hs.nx, m.viewYear]);
  useEffect(() => {
    document.title = `${tieuDeHoSo(hs)} · Tử Vi`;
    const mq = matchMedia("(max-width:767px)");
    const f = () => { setHep(mq.matches); if (!mq.matches) setZoom(false); };
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [hs]);

  useEffect(() => () => clearTimeout(chepTimer.current), []);

  const cuonSmooth = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    el.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
  }, []);

  const chonTabVaCuon = useCallback((t: string) => {
    setTab(t);
    if (kieuDoc === "lien") {
      requestAnimationFrame(() => requestAnimationFrame(() => cuonSmooth(document.getElementById(`tv-sec-${t}`))));
    } else {
      cuonSmooth(rc.current);
    }
  }, [kieuDoc, cuonSmooth]);

  const select = useCallback((i: number | null, tuZoom = false) => {
    setSel(i);
    if (i == null) setSaoXem(null);
    if (i != null) {
      setTab(tabOf(m.palaces[i].name));
      if (!tuZoom && laMobile() && !document.getElementById("zoom")) {
        requestAnimationFrame(() => requestAnimationFrame(() => cuonSmooth(xemRef.current)));
      }
    }
  }, [m, cuonSmooth]);

  const xuLyChepAI = useCallback(async () => {
    const text = taoVanBanAITuVi({ m, van, vc, baiNen, anTen, anNgay });
    await chepVanBan(text);
    setDaChepAI(true);
    clearTimeout(chepTimer.current);
    chepTimer.current = setTimeout(() => setDaChepAI(false), 2200);
  }, [m, van, vc, baiNen, anTen, anNgay]);

  useScrollSpy(kieuDoc === "lien", ".tv-ch-sec", setTab, baiNen);
  const moSaoTuNut = useCallback((e: React.MouseEvent<HTMLElement>, info: Omit<ThongTinSaoMo, "rect">) => {
    e.stopPropagation();
    const el = e.currentTarget;
    if (saoXem && saoXem.ten === info.ten && saoXem.cung === info.cung) {
      setSaoXem(null);
      nutSaoRef.current = null;
      return;
    }
    nutSaoRef.current = el;
    const r = el.getBoundingClientRect();
    setSaoXem({ ...info, rect: { top: r.top, left: r.left, bottom: r.bottom, right: r.right }, el });
  }, [saoXem]);

  useEffect(() => {
    const w = window as unknown as { __hhTuVi?: unknown };
    w.__hhTuVi = {
      m,
      sel,
      select: (i: number | null) => select(i, true),
      veLai: () => {
        const fr = document.getElementById("fr"), ch = document.getElementById("ch");
        if (fr && ch) veLaiHinh(fr, ch, m, sel, true);
      },
    };
  }, [m, sel, select]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || (e.target as Element).closest("input,textarea,select,.thm-m")) return;
      if (taiMo) { e.preventDefault(); setTaiMo(false); taiB.current?.focus(); return; }
      if (zoom) { e.preventDefault(); dongZoom(); return; }
      if (saoXem) {
        e.preventDefault();
        setSaoXem(null);
        nutSaoRef.current?.focus();
        nutSaoRef.current = null;
        return;
      }
      if (sel != null) {
        select(null);
      }
    };
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, [taiMo, zoom, dongZoom, saoXem, sel, select]);

  useEffect(() => {
    if (!taiMo) return;
    (document.querySelector(".tai-m [data-tai]") as HTMLElement | null)?.focus();
    const f = (e: MouseEvent) => { if (!(e.target as Element).closest(".tai")) setTaiMo(false); };
    document.addEventListener("click", f);
    return () => document.removeEventListener("click", f);
  }, [taiMo]);

  const decade = m.decades[vc.d];
  const T: [string, string][] = [
    ["goc", Q.banMenh],
    ["dai", C.daiHan(decade.fromAge, decade.toAge)],
    ["nien", C.luuNien(vc.y)],
    ["nguyet", C.luuNguyet(vc.tang === "nguyet" ? vc.mo : undefined)],
  ];
  const tang = (cls: string, id: string) => (
    <div className={cls} id={id} role="group" aria-label={Q.tangThoiGian}>
      {T.map(([k, t]) => (
        <button key={k} type="button" aria-pressed={vc.tang === k} onClick={() => setVc({ ...vc, tang: k as VanChon["tang"] })}>
          {t}
        </button>
      ))}
    </div>
  );

  const on = vc.tang !== "goc";
  const ys = namTrongDaiHan(m, vc.d);
  const tenFile = () => { const [y, mo, d] = m.date.split("-"); return `la-so-${d}-${mo}-${y}`; };

  // Cung hiển thị ở Tầng 2 (Hộp xem nhanh): cung đang chọn hoặc mặc định cung Mệnh
  const cungXem = m.palaces[sel ?? m.life];
  const qhXem = useMemo(() => quanHe(cungXem.i), [cungXem.i]);
  const gtXem = useMemo(() => giaiThich(m, cungXem.i), [m, cungXem.i]);
  const namCanChiXem = `${CAN[(((vc.y - 4) % 10) + 10) % 10]} ${CHI[mod(vc.y - 4)]}`;
  const cungTieuHanNam = m.decades[vc.d]?.palace || m.palaces[m.life].name;
  const cungLuuNien = m.palaces.find((p) => m.tieuHan[p.i] === namCanChiXem.split(" ")[1]);

  // 4 sao Hóa nguyên cục của lá số
  const tuHoaGoc = useMemo(() => {
    const out: Record<Hoa, { sao: string; cung: string } | null> = { Lộc: null, Quyền: null, Khoa: null, Kỵ: null };
    for (const p of m.palaces) {
      for (const s of [...p.major, ...p.good, ...p.bad, ...p.misc]) {
        if (s.hoa && !out[s.hoa]) out[s.hoa] = { sao: s.name, cung: p.name };
      }
    }
    return out;
  }, [m]);

  const hanhDongTai = (
    <div className="tai">
      <button
        ref={taiB}
        type="button"
        id="taiB"
        className="tai-b"
        aria-haspopup="menu"
        aria-expanded={taiMo}
        title={Q.taiVe}
        aria-label={Q.taiVe}
        onClick={(e) => { e.stopPropagation(); setTaiMo(!taiMo); }}
      >
        {ICO.tai}
        <span>{Q.taiVe}</span>
      </button>
      <div
        className="tai-m"
        role="menu"
        aria-label={Q.taiVe}
        hidden={!taiMo}
        onKeyDown={(e) => {
          const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-tai]")], k = it.indexOf(document.activeElement as HTMLElement);
          if (e.key === "ArrowDown") { e.preventDefault(); it[(k + 1) % it.length].focus(); }
          if (e.key === "ArrowUp") { e.preventDefault(); it[(k + it.length - 1) % it.length].focus(); }
        }}
      >
        <button type="button" role="menuitem" data-tai="png" disabled={xuat !== null} onClick={() => { setTaiMo(false); setXuat("png"); }}>{C.anhLaSo}</button>
        <button type="button" role="menuitem" data-tai="in" disabled={trangThaiLuan === "loi" || xuat !== null} onClick={() => { setTaiMo(false); setXuat("in"); }}>{Q.inBai}</button>
        <button type="button" role="menuitem" data-tai="ai" onClick={() => { setTaiMo(false); void xuLyChepAI(); }}>{daChepAI ? Q.daChepAI : Q.chepAIMenu}</button>
        {tenIn(hs, false) ? (
          <button type="button" role="menuitemcheckbox" aria-checked={anTen} data-tai="an" className="tai-an" onClick={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}>
            <span aria-hidden="true">{anTen ? "✓" : ""}</span>{Q.anTen}
          </button>
        ) : null}
        <GhiChuUngDung />
      </div>
    </div>
  );

  return (
    <div id="ket-qua" className="kq-mon kq-tu-vi">
      {!hs.gio ? (
        <p className="gio-ty" id="gio-ty">
          <span className="alt-in kq-gioty-in">
            <span>{KHUNG.gioTy}</span>
            <a
              href={duongDanSua(hs, "tu-vi")}
              onClick={(e) => {
                if (onSuaNgay) {
                  e.preventDefault();
                  onSuaNgay(true);
                }
              }}
            >
              {KHUNG.nhapGio}
            </a>
          </span>
        </p>
      ) : null}

      {/* SECTION 1 (1240px): BÀN LÁ SỐ TỬ VI 4×4 */}
      <section className="kq-sec lcol tv-tang1 vtc-reveal" id="lcol" ref={lcol} aria-label={Q.laSo}>
        <div className="alt-in tv-sec-in">
          <div className="kq-head-bar">
            <div>
              <span className="alt-eyebrow">BÀN LÁ SỐ MƯỜI HAI CUNG · NAM PHÁI</span>
              <h2 className="kq-h2">
                Lá số Tử Vi{" "}
                <em>{anNgay ? `Năm ${m.namCC} · ${m.amDuong}` : hs.ten && hs.ten !== "Lá số mẫu" ? hs.ten : ngayHien(hs)}</em>
              </h2>
            </div>
            <div className="kq-head-tools">
              {tang("tl", "tl")}
              <Link className="tv-pill-btn" href={duongDan(hs, "bat-tu")}>
                Xem Bát Tự →
              </Link>
              <ChiaSe hs={hs} />
              {hanhDongTai}
            </div>
          </div>

          <div className={anNgay ? "an-ngay" : undefined}>
            <LaSo anNgay={anNgay}
              m={m}
              van={van}
              sel={sel}
              an={[...an].join(" ")}
              saoDangMo={saoXem?.ten || null}
              onSelect={(i) => select(i, false)}
              onChonSao={(info) => { nutSaoRef.current = null; setSaoXem(info); }}
              id="ch"
              frId="fr"
              dungId={JSON.stringify(vc)}
            />
          </div>

          <div className="tv-duoi-ls">
            <div className="tv-hanh-cg" aria-label="Chú giải 5 màu Ngũ hành của sao">
              <span className="tv-hanh-lbl">Ngũ hành sao:</span>
              {HANH_CHU_GIAI.map((h) => (
                <span key={h.h} className="tv-hanh-muc" data-h={h.h}>
                  <i aria-hidden="true" />{h.ten}
                </span>
              ))}
            </div>

            <div className="tv-ls-tools">
              <div className="lay" id="lay2" role="group" aria-label={C.lopSao}>
                {([["chinh", C.chinhTinh], ["phu", C.phuTinh], ["tap", C.tapDieu]] as const).map(([k, t]) => (
                  <button key={k} type="button" data-an={k} aria-pressed={!an.has(k)} onClick={() => { const n = new Set(an); if (n.has(k)) n.delete(k); else n.add(k); setAn(n); }}>
                    {t}
                  </button>
                ))}
              </div>
              <div className="tv-ls-act">
                <button type="button" id="zoomB" className="tv-pill-btn" onClick={() => setZoom(true)}>
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                  Phóng to 2×
                </button>
                <button type="button" id="taiM" disabled={xuat !== null} className="tv-pill-btn tv-pill-pri" onClick={() => setXuat("png")}>
                  {ICO.tai}
                  Tải ảnh lá số
                </button>
                <button type="button" id="chepAiB" className="tv-pill-btn" onClick={() => { void xuLyChepAI(); }}>
                  {daChepAI ? Q.daChepAI : Q.chepAI}
                </button>
                <button type="button" className="tv-pill-btn" aria-pressed={anNgay} onClick={() => setAnNgay(!anNgay)}>
                  {anNgay ? C.hienNgay : C.anNgay}
                </button>
                <span className="sr" role="status" aria-live="polite">{daChepAI ? Q.chepAIBao : ""}</span>
              </div>
            </div>
            <GhiChuUngDung />
          </div>
        </div>
      </section>

      {/* SECTION 2 (1240px · Chuyển vùng kem ấm): XEM NHANH CUNG & ĐẠI HẠN, TỨ HÓA */}
      <section className="kq-sec kq-sec-alt vtc-reveal" aria-label="Cung đang chọn và vận hạn">
        <div className="alt-in tv-sec-in">
          <div className="tv-xem khung-kep" id="tv-xem" ref={xemRef} aria-live="polite" aria-label="Xem nhanh cung đang chọn">
          <div className="tv-xem-l">
            <span className="alt-eyebrow">{sel == null ? "CUNG MỆNH MẶC ĐỊNH" : "CUNG ĐANG CHỌN"}</span>
            <h2>
              Cung {cungXem.name}
              {cungXem.body ? <span className="tv-xem-seal is-than" aria-hidden="true">Thân</span> : null}
            </h2>
            <p className="tv-xem-mo">{C.cungNoiVe(cungXem.name, CUNG[cungXem.name])}</p>
            <dl className="tv-xem-kv">
              <div><dt>Can Chi</dt><dd>{cungXem.cc} ({cungXem.chi})</dd></div>
              {cungXem.dh ? <div><dt>Đại hạn</dt><dd>{cungXem.dh.from}–{cungXem.dh.to} tuổi</dd></div> : null}
              {cungXem.tuan || cungXem.triet ? (
                <div><dt>Không vong</dt><dd>{[cungXem.tuan ? "Tuần" : "", cungXem.triet ? "Triệt" : ""].filter(Boolean).join(" & ")}</dd></div>
              ) : null}
            </dl>
          </div>

          <div className="tv-xem-r">
            <div className="tv-xem-sao-nhom">
              <b>Chính tinh:</b>
              {cungXem.major.length ? (
                <span className="tv-xem-maj-list">
                  {cungXem.major.map((s) =>
                    coNghiaSao(s.name) ? (
                      <button
                        key={s.name}
                        type="button"
                        className="tv-sao-btn is-maj"
                        data-sao={s.name}
                        aria-expanded={saoXem?.ten === s.name && saoXem?.cung === cungXem.name}
                        onClick={(e) => moSaoTuNut(e, { ten: s.name, br: s.br, hoa: s.hoa, cung: cungXem.name })}
                      >
                        {s.name}{s.br ? ` (${s.br})` : ""}{s.hoa ? ` · Hóa ${s.hoa}` : ""}
                      </button>
                    ) : (
                      <span key={s.name} className="tv-xem-chip">{s.name}{s.br ? ` (${s.br})` : ""}{s.hoa ? ` · Hóa ${s.hoa}` : ""}</span>
                    ),
                  )}
                </span>
              ) : (
                <span className="tv-xem-vcd">
                  Vô chính diệu (mượn{" "}
                  {gtXem.muon.length ? (
                    <span className="tv-xem-maj-list">
                      {gtXem.muon.map((s) =>
                        coNghiaSao(s.name) ? (
                          <button
                            key={s.name}
                            type="button"
                            className="tv-sao-btn is-maj"
                            data-sao={s.name}
                            aria-expanded={saoXem?.ten === s.name && saoXem?.cung === m.palaces[(cungXem.i + 6) % 12].name}
                            onClick={(e) => moSaoTuNut(e, { ten: s.name, br: s.br, hoa: s.hoa, cung: m.palaces[(cungXem.i + 6) % 12].name })}
                          >
                            {s.name}
                          </button>
                        ) : (
                          <span key={s.name}>{s.name}</span>
                        ),
                      )}
                    </span>
                  ) : "chưa rõ"})
                </span>
              )}
            </div>

            <div className="tv-xem-chips">
              {cungXem.good.map((s) =>
                coNghiaSao(s.name) ? (
                  <button
                    key={s.name}
                    type="button"
                    className="tv-xem-chip tv-sao-btn is-cat"
                    data-sao={s.name}
                    aria-expanded={saoXem?.ten === s.name && saoXem?.cung === cungXem.name}
                    onClick={(e) => moSaoTuNut(e, { ten: s.name, br: s.br, hoa: s.hoa, cung: cungXem.name })}
                  >
                    {s.name}{s.hoa ? ` · ${s.hoa}` : ""}
                  </button>
                ) : (
                  <span key={s.name} className="tv-xem-chip is-cat">{s.name}{s.hoa ? ` · ${s.hoa}` : ""}</span>
                ),
              )}
              {cungXem.bad.map((s) =>
                coNghiaSao(s.name) ? (
                  <button
                    key={s.name}
                    type="button"
                    className="tv-xem-chip tv-sao-btn is-sat"
                    data-sao={s.name}
                    aria-expanded={saoXem?.ten === s.name && saoXem?.cung === cungXem.name}
                    onClick={(e) => moSaoTuNut(e, { ten: s.name, br: s.br, hoa: s.hoa, cung: cungXem.name })}
                  >
                    {s.name}{s.hoa ? ` · ${s.hoa}` : ""}
                  </button>
                ) : (
                  <span key={s.name} className="tv-xem-chip is-sat">{s.name}{s.hoa ? ` · ${s.hoa}` : ""}</span>
                ),
              )}
            </div>

            <div className="tv-xem-nhay">
              <span>Tam phương tứ chính:</span>
              <button type="button" onClick={() => select(qhXem.xung, true)}>
                Xung chiếu: {m.palaces[qhXem.xung].name}
              </button>
              <button type="button" onClick={() => select(qhXem.tamHop[0], true)}>
                Tam hợp: {m.palaces[qhXem.tamHop[0]].name}
              </button>
              <button type="button" onClick={() => select(qhXem.tamHop[1], true)}>
                Tam hợp: {m.palaces[qhXem.tamHop[1]].name}
              </button>
            </div>

            <div className="tv-xem-foot">
              <button
                type="button"
                className="alt-btn-pri"
                onClick={() => chonTabVaCuon(tabOf(cungXem.name))}
              >
                Đọc bài luận cung này ↓
              </button>
              <button type="button" className="tv-ve-laso" onClick={() => cuonSmooth(lcol.current)}>
                ↑ Về lá số
              </button>
            </div>
          </div>
          </div>

          <div className="tv-tang3" id="vcs" aria-label="Đại hạn, Lưu niên và Tứ Hóa">
          <div className="vc vc-dai khung-kep">
            <div className="vc-h">
              <b>{C.daiHanTen} (12 cung)</b>
              <span>{C.daiHanGhi}</span>
            </div>
            <div className="cards tv-dai-12">
              {m.decades.map((d, k) => (
                <button
                  key={k}
                  type="button"
                  className={k === m.curDecade ? "now" : ""}
                  aria-pressed={on && vc.d === k}
                  onClick={() => setVc({ ...vc, tang: "dai", d: k, y: m.decades[k].fromYear })}
                >
                  <i>{d.fromAge}–{d.toAge}</i>
                  <b>{m.palaces[d.palaceIndex].cc}</b>
                  <span>{d.palace}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="tv-van-3">
            <article className="tv-van-card khung-kep">
              <span className="alt-eyebrow">ĐẠI HẠN ĐANG CHỌN</span>
              <strong>{decade.fromAge}–{decade.toAge} tuổi</strong>
              <p>An tại cung <b>{decade.palace}</b> ({decade.fromYear}–{decade.toYear}).</p>
            </article>
            <article className="tv-van-card khung-kep">
              <span className="alt-eyebrow">TIỂU HẠN / LƯU NIÊN</span>
              <strong>Năm {vc.y} · {namCanChiXem}</strong>
              <p>Đại hạn <b>{cungTieuHanNam}</b>{cungLuuNien ? ` · Tiểu hạn tại cung ${cungLuuNien.name}` : ""}.</p>
            </article>
            <article className="tv-van-card khung-kep">
              <span className="alt-eyebrow">TUỔI MỤ XEM HẠN</span>
              <strong>{vc.y - m.lunar.year + 1} tuổi</strong>
              <p>Lịch âm {m.lunar.day}/{m.lunar.month} năm {m.namCC}, {m.cuc}.</p>
            </article>
          </div>

          <div className="tv-tuhoa-4" aria-label="Tứ Hóa nguyên cục">
            {HOA_LIST.map(({ loai, label }) => {
              const tt = tuHoaGoc[loai];
              return (
                <button
                  key={loai}
                  type="button"
                  className={`tv-th-box tv-sao-btn is-${HOA_CLS[loai]}`}
                  data-sao={tt ? tt.sao : label}
                  aria-expanded={saoXem?.ten === (tt ? tt.sao : label) && saoXem?.hoa === loai}
                  onClick={(e) => moSaoTuNut(e, { ten: tt ? tt.sao : label, hoa: loai, cung: tt?.cung, br: m.palaces.flatMap(p => [...p.major, ...p.good, ...p.bad, ...p.misc]).find(s => s.name === tt?.sao)?.br })}
                >
                  <span className={`hoa hoa-${HOA_CLS[loai]}`}>{label}</span>
                  <b>{tt ? tt.sao : "—"}</b>
                  <small>{tt ? `Tại cung ${tt.cung}` : "Chưa an"}</small>
                </button>
              );
            })}
          </div>

          <div className="vc vc-nien khung-kep">
            <div className="vc-h"><b>{C.luuNienTen}</b><span>{C.luuNienGhi}</span></div>
            <div className="cards tv-nien-10">
              {ys.map((o) => (
                <button key={o.y} type="button" className={o.y === m.viewYear ? "now" : ""} aria-pressed={(vc.tang === "nien" || vc.tang === "nguyet") && vc.y === o.y} onClick={() => setVc({ ...vc, tang: "nien", y: o.y })}>
                  <i>{C.tuoi(o.tuoi)}</i>
                  <b>{o.y}</b>
                  <span>{o.cc}</span>
                </button>
              ))}
            </div>
          </div>

          {vc.tang === "nien" || vc.tang === "nguyet" ? (
            <div className="vc vc-ng khung-kep">
              <div className="vc-h"><b>{C.luuNguyetTen}</b><span>{C.luuNguyetGhi(vc.y)}</span></div>
              <div className="cards tv-ng-12">
                {thangTrongNam(m, vc.y).map((o) => (
                  <button key={o.mo} type="button" aria-pressed={vc.tang === "nguyet" && vc.mo === o.mo} onClick={() => setVc({ ...vc, tang: "nguyet", mo: o.mo })}>
                    <i>{C.thangSo(o.mo)}</i>
                    <b>{o.cung}</b>
                    <span>{m.palaces[o.i].chi}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 3 (1240px): SÁCH LUẬN 13 CHƯƠNG NAM PHÁI */}
      <section className="kq-sec rcol tv-tang4 vtc-reveal" id="rc" ref={rc} aria-label="Bài luận 13 chương">
        <div className="alt-in tv-sec-in">
          <div className="kq-luan-sheet">
          <div className="tv-luan-top">
            <div>
              <span className="alt-eyebrow">LUẬN GIẢI NGUYÊN CỤC · 13 CHƯƠNG</span>
              <h2 className="tv-luan-head">Bài luận theo sách <em>Nam phái</em></h2>
            </div>
            <div className="tv-luan-top-r">
              <div className="tv-kieu" role="group" aria-label="Kiểu hiển thị bài luận">
                <button type="button" data-kieu="lien" aria-pressed={kieuDoc === "lien"} onClick={() => setKieuDoc("lien")}>Đọc liền mạch</button>
                <button type="button" data-kieu="mot" aria-pressed={kieuDoc === "mot"} onClick={() => setKieuDoc("mot")}>Từng cung</button>
              </div>
              <button type="button" className="tv-ve-laso" onClick={() => cuonSmooth(lcol.current)}>
                ↑ Về lá số
              </button>
            </div>
          </div>

          <div className={`tv-sach-grid${kieuDoc === "lien" ? " co-lien" : ""}`}>
            <div className="tabs tabs-2h tabs-tv" role="tablist" aria-label={C.chuDe}>
              {TABS.map(([k, t, cung]) => (
                <button key={k} type="button" role="tab" data-tab={k} data-sub={cung} aria-selected={tab === k} title={C.cung(cung)} onClick={() => chonTabVaCuon(k)}>
                  {t}
                </button>
              ))}
            </div>

            <div className="tv-luan-than">
              {kieuDoc === "lien" ? (
                TABS.map(([k]) => (
                  <section key={k} id={`tv-sec-${k}`} className="tv-ch-sec" data-sec={k}>
                    <BaiLuan m={m} tab={k} sel={sel} hep={hep} baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={thuLaiLuan} onChonTab={chonTabVaCuon} />
                  </section>
                ))
              ) : (
                <BaiLuan m={m} tab={tab} sel={sel} hep={hep} baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={thuLaiLuan} onChonTab={chonTabVaCuon} />
              )}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (1240px · Chuyển vùng kem ấm): HỎI THÊM AI */}
      <section className="kq-sec kq-sec-alt vtc-reveal" aria-label="Hỏi thêm về lá số">
        <div className="alt-in tv-sec-in">
          <details className="tv-ai-drawer" id="hoi-ai" open={aiMo} onToggle={(e) => setAiMo(e.currentTarget.open)}>
            <summary id="hoiAiB">
              <b>Hỏi thêm về lá số này</b>
              <span>{aiMo ? "Thu gọn" : "Mở ngăn hỏi đáp"}</span>
            </summary>
            <div className="tv-ai-in">
              <HoiAI khoa={`${hs.ma}:tu-vi`} goiY={C.goiY(m.viewYear)} mon="tu-vi" nguCanh={nguCanhAi} onChepAI={() => { void xuLyChepAI(); }} daChepAI={daChepAI} />
            </div>
          </details>

          <p className="pb pb-khay">{DONG_PHIEN_BAN}</p>
        </div>
      </section>

      <ThanhCongCuNoi
        hs={hs}
        mon="tu-vi"
        tangUI={tang("tl cc-tl", "tl-noi")}
        mucNhay={[
          { id: "nhap-lieu", nhan: "↑ Biểu mẫu nhập ngày sinh" },
          { id: "lcol", nhan: "Bàn lá số 12 cung" },
          { id: "tv-xem", nhan: "Cung đang chọn" },
          { id: "vcs", nhan: "Đại hạn · Lưu niên · Tứ Hóa" },
          { id: "rc", nhan: "Bài luận 13 chương" },
          { id: "hoi-ai", nhan: "Hỏi thêm AI" },
        ]}
        onSuaNgay={() => onSuaNgay?.(false)}
        onTaiAnh={() => setXuat("png")}
        onInBai={() => setXuat("in")}
        onChepAI={() => { void xuLyChepAI(); }}
        daChepAI={daChepAI}
        coAnTen={!!tenIn(hs, false)}
        anTen={anTen}
        onDoiAnTen={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}
        choAnh={xuat !== null}
        choIn={trangThaiLuan === "loi" || xuat !== null}
      />
      <PopoverSao
        info={saoXem}
        onDong={() => {
          setSaoXem(null);
          nutSaoRef.current?.focus();
          nutSaoRef.current = null;
        }}
      />

      <p className="xuat-bao" role="alert">{baoXuat}</p>
      {zoom ? (
        <LopPhong anNgay={anNgay}
          m={m}
          van={van}
          sel={sel}
          an={[...an].join(" ")}
          onSelect={(i) => select(i, true)}
          onDong={dongZoom}
        />
      ) : null}
      {xuat ? (
        <Xuat
          onLoi={setBaoXuat} anNgay={anNgay} kieu={xuat}
          m={m}
          van={van}
          hs={hs}
          anTen={anTen}
          tenFile={tenFile()}
          baiNen={baiNen}
          trangThaiLuan={trangThaiLuan}
          onThuLai={thuLaiLuan}
          onXong={() => setXuat(null)}
        />
      ) : null}
    </div>
  );
}

/** Lá số phóng to toàn màn (khởi tạo 2× theo nút "Phóng to 2×"). */
function LopPhong({ anNgay, m, van, sel, an, onSelect, onDong }: { anNgay?: boolean; m: TLaSo; van: ReturnType<typeof tinhVan>; sel: number | null; an: string; onSelect: (i: number | null) => void; onDong: () => void }) {
  const [k, setK] = useState(2);
  const s = useRef<HTMLDivElement>(null), z = useRef<HTMLDivElement>(null), kRef = useRef(2);
  const datK = useCallback((nk: number, mx?: number, my?: number) => {
    const el = s.current;
    if (!el) return;
    nk = Math.max(1, Math.min(2.5, nk));
    const k0 = kRef.current;
    if (Math.abs(nk - k0) < 0.002) return;
    const r = el.getBoundingClientRect(), x = mx ?? r.width / 2, y = my ?? r.height / 2;
    const fx = (el.scrollLeft + x) / k0, fy = (el.scrollTop + y) / k0;
    kRef.current = nk;
    el.style.setProperty("--k", String(nk));
    setK(nk);
    el.scrollLeft = fx * nk - x;
    el.scrollTop = fy * nk - y;
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("zm-on");
    if (s.current) s.current.style.setProperty("--k", "2");
    (z.current?.querySelector('[data-z="x"]') as HTMLElement | null)?.focus();
    const w = window as unknown as { __hhZoom?: (v: number) => void };
    w.__hhZoom = (v) => datK(v);
    const el = s.current!;
    const pts = new Map<number, { x: number; y: number }>();
    let d0 = 0, k0 = 2, keo: null | { x: number; y: number; l: number; t: number } = null, daKeo = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      daKeo = false;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a.x - b.x, a.y - b.y); k0 = kRef.current; keo = null; }
      else keo = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop };
    };
    const move = (e: PointerEvent) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0) {
        const [a, b] = [...pts.values()], r = el.getBoundingClientRect();
        daKeo = true;
        datK((k0 * Math.hypot(a.x - b.x, a.y - b.y)) / d0, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      } else if (keo && (e.pointerType !== "mouse" || e.buttons === 1)) {
        const dx = e.clientX - keo.x, dy = e.clientY - keo.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) daKeo = true;
        if (daKeo) { el.scrollLeft = keo.l - dx; el.scrollTop = keo.t - dy; }
      }
    };
    const up = (e: PointerEvent) => {
      if (!pts.delete(e.pointerId) || pts.size >= 2) return;
      d0 = 0;
      const conLai = pts.values().next().value;
      keo = conLai ? { ...conLai, l: el.scrollLeft, t: el.scrollTop } : null;
    };
    const click = (e: MouseEvent) => { if (daKeo) { e.stopPropagation(); e.preventDefault(); daKeo = false; } };
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); const r = el.getBoundingClientRect(); datK(kRef.current * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX - r.left, e.clientY - r.top); };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      document.documentElement.classList.remove("zm-on");
      delete w.__hhZoom;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("wheel", wheel);
    };
  }, [datK]);

  const giu = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !z.current) return;
    const f = [...z.current.querySelectorAll<HTMLElement>("button,[tabindex='0']")].filter((x) => x.getClientRects().length);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  return createPortal(
    <div className="zoom" id="zoom" role="dialog" aria-modal="true" aria-label={C.phongToNhan} ref={z} onKeyDown={giu}>
      <div className="zm-h">
        <b>{Q.laSo}</b>
        <span className="zm-k" aria-live="polite">{String(Math.round(k * 10) / 10).replace(".", ",")}×</span>
        <button type="button" data-z="-" aria-label={C.thuNho} onClick={() => datK(kRef.current * 0.8)}>−</button>
        <button type="button" data-z="+" aria-label={C.phongToThem} onClick={() => datK(kRef.current * 1.25)}>+</button>
        <button type="button" data-z="x" onClick={onDong}>{C.dong}</button>
      </div>
      <div className="zm-s" id="zms" ref={s}>
        <LaSo anNgay={anNgay} m={m} van={van} sel={sel} an={an} onSelect={onSelect} id="chz" frId="frz" />
      </div>
    </div>,
    document.body
  );
}

function Xuat({
  anNgay, kieu, m, van, hs, anTen, tenFile, baiNen, trangThaiLuan, onThuLai, onLoi, onXong,
}: {
  anNgay: boolean; kieu: "png" | "in"; m: TLaSo; van: ReturnType<typeof tinhVan>; hs: HoSo; anTen: boolean; tenFile: string;
  baiNen: BaiLuanNen | null; trangThaiLuan: TrangThaiLuan; onThuLai: () => void; onLoi: (s: string) => void; onXong: () => void;
}) {
  const goc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let huy = false;
    let huyIn: (() => void) | undefined;
    if (kieu === "in" && trangThaiLuan === "dang" && !baiNen) return;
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
          const a = document.createElement("a");
          a.href = url;
          a.download = tenFile + ".png";
          document.body.appendChild(a);
          a.click();
          a.remove();
        } catch { onLoi("Chưa tải được ảnh. Bạn thử lại nhé."); } finally { onXong(); }
      } else {
        const don = chuanBiIn({ mon: "Tử Vi", sinh: sinhIn(hs, m.inp.gio || "giờ " + m.gioChi), namXem: m.viewYear, phienBan: DONG_PHIEN_BAN });
        if (giuIn()) return;
        huyIn = inAnToan(don, onXong);
      }
    })();
    return () => { huy = true; huyIn?.(); };
  }, [kieu, onLoi, onXong, tenFile, hs, m, baiNen, trangThaiLuan]);

  const [y, mo, d] = m.date.split("-");
  const mXuat = anTen ? { ...m, ten: "" } : m;
  if (kieu === "png") {
    return createPortal(
      <div className="xuat" aria-hidden="true" ref={goc}>
        <div style={{ width: W0 }} className="tv-xk">
          <LaSo anNgay={anNgay} m={mXuat} van={van} sel={null} />
          <p className="pb">{TEN_TRANG} · {DONG_PHIEN_BAN} · năm xem {m.viewYear}</p>
        </div>
      </div>,
      document.body
    );
  }
  return createPortal(
    <div id="in" ref={goc}>
      <div className="in-h">
        <b>{C.inTieuDe}<small>{TEN_TRANG}</small></b>
        <span>{tenIn(hs, anTen) ? tenIn(hs, anTen) + ", " : ""}{+d}/{+mo}/{y}, {m.inp.gio || "giờ " + m.gioChi}, {m.inp.gt === "nu" ? "nữ" : "nam"} · năm xem {m.viewYear}</span>
      </div>
      <div className="in-ls"><div style={{ width: IN_W }}><LaSo anNgay={anNgay} m={mXuat} van={van} sel={null} /></div></div>
      <div className="in-luan">
        {TABS.map(([k]) => (
          <div key={k} className="in-ch">
            <BaiLuan m={m} tab={k} sel={null} moHet baiNen={baiNen} trangThaiLuan={trangThaiLuan} onThuLai={onThuLai} />
          </div>
        ))}
      </div>
      <p className="pb">{DONG_PHIEN_BAN}</p>
    </div>,
    document.body
  );
}
