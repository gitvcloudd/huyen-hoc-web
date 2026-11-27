"use client";
/* Trang chủ, chuyển từ PA4 (home và homeMobile trong pa4.html).
   Máy tính: cuộn từng tranh có dừng, tranh sáng rõ, mô tả chỉ hiện khi di chuột, có tiêu điểm hoặc chạm lần đầu.
   Điện thoại (≤760px): tranh rộng hết màn xếp dọc, chữ đè chân tranh, menu dạng tấm. Hai bố cục cùng có trong trang, CSS chọn bản hiện. */
import { TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DaLap, { useDanhSach } from "@/components/khung/DaLap";
import ThemeMenu from "@/components/khung/ThemeMenu";
import { duongDan, ngayHien } from "@/lib/ho-so";
import { DONG_PHIEN_BAN } from "@/lib/phien-ban";

type Muc = { k: string; t: string; sub: string; r: string; moi: string; go?: string };
const SP: Muc[] = [
  { k: "tuvi", t: "Lá số Tử Vi", sub: "Đẩu số · Nam phái", r: "Luận theo sách, hỏi thêm bằng AI", moi: "Nhập ngày giờ sinh để lập lá số và đọc luận giải theo sách.", go: "/lap-la-so?mon=tu-vi" },
  { k: "battu", t: "Bát tự", sub: "Tử Bình · Điều hậu", r: "Tứ trụ, ngũ hành, đại vận", moi: "Nhập ngày giờ sinh để lập tứ trụ và đọc bài luận Bát tự.", go: "/lap-la-so?mon=bat-tu" },
  { k: "hop", t: "Xem hợp lá số", sub: "Hai lá số cạnh nhau", r: "Sắp có", moi: "Sắp có. Đặt hai lá số cạnh nhau để xem chỗ hợp, chỗ vênh." },
  { k: "thu-vien", t: "Thư viện sách", sub: "Kinh điển đã số hóa", r: "Sắp có", moi: "Sắp có. Đọc các câu sách mà phần luận trích dẫn." },
];
const LK = [{ href: "/phuong-phap", t: "Phương pháp và nguồn sách" }, { href: "/xem-hop", t: "Xem hợp lá số" }, { href: "/thu-vien", t: "Thư viện sách" }];
const boSapCo = (s: string) => s.replace(/^Sắp có\. /, "");
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function MayTinh() {
  const [spi, setSpi] = useState(0);
  const hsRef = useRef<HTMLDivElement>(null);
  const toKRef = useRef<(k: number, instant?: boolean) => void>(() => {});
  useEffect(() => {
    const hs = hsRef.current; if (!hs) return;
    const secs = [...hs.querySelectorAll<HTMLElement>(".h-sec")], arts = secs.map((s) => s.querySelector(".h-art") as HTMLElement);
    let cur = 0;
    const size = () => {
      const H = hs.clientHeight, W = hs.clientWidth;
      if (!H || !W) return;
      const ah = Math.max(240, Math.min(H * 0.56, 560)), aw = Math.min(ah * 0.77, W - 24), sec = ah + H * 0.1;
      hs.style.setProperty("--art-h", ah + "px"); hs.style.setProperty("--art-w", aw + "px"); hs.style.setProperty("--sec", sec + "px"); hs.style.setProperty("--pad", Math.max(0, (H - sec) / 2) + "px");
    };
    const paint = () => {
      const c = hs.scrollTop + hs.clientHeight / 2; let best = 0, bd = 1e9;
      secs.forEach((s, k) => {
        const sc = s.offsetTop + s.offsetHeight / 2, d = (sc - c) / s.offsetHeight;
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = k; }
        const t = Math.max(-1, Math.min(1, d)), below = t > 0;
        const op = below ? 1 - 0.55 * t : 1 - 0.92 * -t, sc2 = below ? 1 - 0.14 * t : 1 - 0.06 * -t;
        arts[k].style.opacity = op.toFixed(3); arts[k].style.transform = `scale(${sc2.toFixed(3)})`;
      });
      if (best !== cur) { cur = best; setSpi(best); }
    };
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
    hs.addEventListener("scroll", onScroll, { passive: true });
    const toK = (k: number, instant = false) => {
      const s = secs[k], target = s.offsetTop + s.offsetHeight / 2 - hs.clientHeight / 2;
      if (instant || reduce()) { hs.scrollTop = target; paint(); return; }
      const from = hs.scrollTop, t0 = performance.now(), D = 450, ease = (x: number) => 1 - Math.pow(1 - x, 3.2);
      hs.classList.add("is-auto");
      const step = (now: number) => { const x = Math.min(1, (now - t0) / D); hs.scrollTop = from + (target - from) * ease(x); if (x < 1) requestAnimationFrame(step); else { hs.classList.remove("is-auto"); paint(); } };
      requestAnimationFrame(step);
    };
    toKRef.current = toK;
    const reSize = () => { size(); toK(cur, true); };
    reSize();
    window.addEventListener("resize", reSize);
    document.fonts.ready.then(() => { if (hs.isConnected) reSize(); });
    // Máy cảm ứng: chạm lần đầu để hiện mô tả, chạm lần nữa mới mở mục
    const cham = (e: MouseEvent) => {
      const c = (e.target as Element).closest(".h-card"); if (!c || !matchMedia("(hover: none)").matches) return;
      if (!c.classList.contains("is-hien")) { e.preventDefault(); hs.querySelectorAll(".h-card.is-hien").forEach((x) => x.classList.remove("is-hien")); c.classList.add("is-hien"); }
    };
    hs.addEventListener("click", cham);
    return () => { hs.removeEventListener("scroll", onScroll); window.removeEventListener("resize", reSize); hs.removeEventListener("click", cham); };
  }, []);
  return (
    <section className="h">
      <div className="h-top"><Link className="wm" href="/"><b>{TEN_TRANG}</b><span>Tử Vi · Bát tự</span></Link><div className="acct"><DaLap /><ThemeMenu /></div></div>
      <div className="h-mid">
        <nav className="h-nav" aria-label="Các mục">
          <ul>{SP.map((x, k) => <li key={x.k}><button type="button" aria-current={k === spi} onClick={() => toKRef.current(k)}>{x.t}</button></li>)}</ul>
          <div className="sub">{SP[spi].sub}</div>
        </nav>
        <div className="h-scroll" ref={hsRef}>
          <div className="h-pad" aria-hidden="true" />
          {SP.map((s) => (
            <section className="h-sec" key={s.k} aria-label={s.t}>
              <div className="h-art">
                {s.go ? (
                  <Link className="h-card" href={s.go} aria-label={`${s.t}: ${s.moi}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/tranh/${s.k}.webp`} alt="" />
                    <span className="h-txt"><b>{s.t}</b><i>{s.sub}</i><span>{s.moi}</span></span>
                  </Link>
                ) : (
                  <div className="h-card is-off" aria-disabled="true" tabIndex={0} role="group" aria-label={`${s.t}, sắp có`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/tranh/${s.k}.webp`} alt="" />
                    <span className="h-txt"><b>{s.t}</b><i>Sắp có</i><span>{boSapCo(s.moi)}</span></span>
                  </div>
                )}
              </div>
            </section>
          ))}
          <div className="h-pad" aria-hidden="true" />
        </div>
        <div className="h-right" aria-live="polite"><span>{SP[spi].r}</span><em>0{spi + 1}</em></div>
      </div>
      <footer className="h-foot"><nav aria-label="Liên kết">{LK.map((x) => <Link key={x.href} href={x.href}>{x.t}</Link>)}</nav>
        <div className="r">{TEN_TRANG} · Trang cá nhân, dùng cho bạn bè, không thương mại<br />Lịch Việt Nam UTC+7 · bộ lập số Nhật Nguyệt<br /><span className="pb">{DONG_PHIEN_BAN}</span></div></footer>
    </section>
  );
}

function DienThoai() {
  const [mo, setMo] = useState(false);
  const { ds } = useDanhSach();
  const sh = useRef<HTMLDivElement>(null), mb = useRef<HTMLButtonElement>(null), list = useRef<HTMLElement>(null);
  useEffect(() => {
    const cards = [...(list.current?.querySelectorAll<HTMLElement>(".hm-card") || [])];
    if (reduce() || !("IntersectionObserver" in window)) return;
    cards.forEach((c) => c.classList.add("se-vao"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("da-vao"); io.unobserve(e.target); } }), { threshold: 0.18 });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("zm-on", mo);
    if (mo) (sh.current?.querySelector("[data-den]") as HTMLElement | null)?.focus();
    return () => document.documentElement.classList.remove("zm-on");
  }, [mo]);
  const dong = () => { setMo(false); mb.current?.focus(); };
  const giu = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); dong(); return; }
    if (e.key !== "Tab" || !sh.current) return;
    const f = [...sh.current.querySelectorAll<HTMLElement>("button,a[href]")].filter((x) => x.getClientRects().length);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };
  const txt = (s: Muc, k: number) => (
    <span className="hm-txt"><i>0{k + 1} / {s.sub}</i><b>{s.t}</b><span>{s.go ? s.moi : boSapCo(s.moi)}</span>{s.go ? null : <em>Sắp có</em>}</span>
  );
  return (
    <div className="hm">
      <header className="hm-top"><Link className="wm" href="/"><b>{TEN_TRANG}</b><span>Tử Vi · Bát tự</span></Link>
        <div className="hm-r"><ThemeMenu gon /><button ref={mb} type="button" className="hm-menu" id="menuB" aria-expanded={mo} aria-controls="menuS" aria-label="Mở danh sách mục" onClick={() => setMo(true)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button></div></header>
      <main className="hm-list" ref={list}>
        {SP.map((s, k) => s.go ? (
          <Link className="hm-card" id={`hm-${k}`} key={s.k} href={s.go} aria-label={`${s.t}: ${s.moi}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/tranh/${s.k}.webp`} alt="" />{txt(s, k)}
          </Link>
        ) : (
          <div className="hm-card is-off" id={`hm-${k}`} key={s.k} aria-disabled="true" role="group" aria-label={`${s.t}, sắp có`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/tranh/${s.k}.webp`} alt="" />{txt(s, k)}
          </div>
        ))}
      </main>
      <footer className="hm-foot"><nav aria-label="Liên kết">{LK.map((x) => <Link key={x.href} href={x.href}>{x.t}</Link>)}</nav><p>{TEN_TRANG}. Trang cá nhân, dùng cho bạn bè, không thương mại. Lịch Việt Nam UTC+7, bộ lập số Nhật Nguyệt.</p><p className="pb">{DONG_PHIEN_BAN}</p></footer>
      <div className="hm-sheet" id="menuS" role="dialog" aria-modal="true" aria-label="Danh sách mục" hidden={!mo} ref={sh} onKeyDown={giu} onClick={(e) => { if (e.target === sh.current) dong(); }}>
        <div className="hm-sh-in">
          <div className="hm-sh-h"><b>Các mục</b><button type="button" className="hm-x" aria-label="Đóng danh sách mục" onClick={dong}>×</button></div>
          <ul className="hm-sh-l">{SP.map((s, k) => (
            <li key={s.k}><button type="button" data-den={k} onClick={() => { setMo(false); document.getElementById(`hm-${k}`)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" }); }}>
              <span>0{k + 1}</span><b>{s.t}</b><small>{s.go ? s.sub : "Sắp có"}</small></button></li>
          ))}</ul>
          {ds.length ? (
            <div className="hm-sh-ds"><b>Lá số đã lập</b><ul>{ds.slice(0, 6).map((h) => (
              <li key={h.ma}><span>{h.ten || ngayHien(h)}</span><Link href={duongDan(h, "tu-vi")}>Tử Vi</Link><Link href={duongDan(h, "bat-tu")}>Bát tự</Link></li>
            ))}</ul></div>
          ) : null}
          <nav className="hm-sh-f" aria-label="Liên kết">{LK.map((x) => <Link key={x.href} href={x.href}>{x.t}</Link>)}</nav>
        </div>
      </div>
    </div>
  );
}

export default function TrangChu() {
  return (<><MayTinh /><DienThoai /></>);
}
