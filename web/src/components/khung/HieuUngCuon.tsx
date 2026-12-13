"use client";
import { useEffect } from "react";

const KHOI = ".home-books .book-card,.trio-grid,.home-calendar .alt-lich-card,.alt-cg-grid .cg-card,.alt-so-panel,.alt-xt-card,.tv-xem,.tv-tang3,.bt-nh,.bt-tv";
const SPOT = ".book-card,.alt-ngay-item,.cg-truoc,.alt-xt-card,.tv-van-card,.tv-xem,.alt-filter-box,.alt-lich-card,.bt-tru";

export default function HieuUngCuon() {
  useEffect(() => {
    const noReduce = matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const fallback = !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") && noReduce;
    const io = fallback ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.reveal = "in"; io?.unobserve(e.target); }
    }), { threshold: 0 }) : null;
    const gan = () => {
      document.querySelectorAll<HTMLElement>(KHOI).forEach((el) => el.classList.add("vtc-reveal"));
      if (io) document.querySelectorAll<HTMLElement>(".vtc-reveal:not([data-reveal])").forEach((el) => {
        el.dataset.reveal = el.getBoundingClientRect().top < innerHeight ? "in" : "wait";
        if (el.dataset.reveal === "wait") io.observe(el);
      });
    };
    gan();
    const mo = new MutationObserver(gan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Mức 2 R16: Vệt sáng lướt theo con trỏ (rAF, chỉ chạy khi có hover và không giảm chuyển động)
    const root = document.documentElement;
    let sRaf = 0;
    let lastEv: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      lastEv = e;
      if (sRaf) return;
      sRaf = requestAnimationFrame(() => {
        sRaf = 0;
        const t = lastEv?.target;
        const card = t instanceof Element ? t.closest<HTMLElement>(SPOT) : null;
        if (!card || !lastEv) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${Math.round(lastEv.clientX - r.left)}px`);
        card.style.setProperty("--my", `${Math.round(lastEv.clientY - r.top)}px`);
      });
    };
    const coHover = noReduce && matchMedia("(hover: hover)").matches;
    if (coHover) document.addEventListener("pointermove", onMove, { passive: true });

    // Mức 2 R16: Độ sâu cuộn nhẹ cho hậu cảnh sơn thủy & họa tiết biên
    let pRaf = 0;
    const onScroll = () => {
      if (pRaf) return;
      pRaf = requestAnimationFrame(() => {
        pRaf = 0;
        const y = window.scrollY || 0;
        root.style.setProperty("--vtc-par", `${Math.round((y % 900) * -0.1)}px`);
        root.style.setProperty("--vtc-par-bg", `${Math.max(-36, Math.round(y * -0.025))}px`);
      });
    };
    if (noReduce) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mo.disconnect();
      io?.disconnect();
      if (coHover) document.removeEventListener("pointermove", onMove);
      if (noReduce) window.removeEventListener("scroll", onScroll);
      if (sRaf) cancelAnimationFrame(sRaf);
      if (pRaf) cancelAnimationFrame(pRaf);
    };
  }, []);
  return null;
}
