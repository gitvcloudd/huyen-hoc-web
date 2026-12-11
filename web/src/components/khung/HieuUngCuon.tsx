"use client";
import { useEffect } from "react";

const KHOI = ".home-books .book-card,.trio-grid,.home-calendar .alt-lich-card,.alt-cg-grid .cg-card,.alt-so-panel,.alt-xt-card,.tv-xem,.tv-tang3,.bt-nh,.bt-tv";

export default function HieuUngCuon() {
  useEffect(() => {
    const fallback = !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") && matchMedia("(prefers-reduced-motion: no-preference)").matches;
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
    return () => { mo.disconnect(); io?.disconnect(); };
  }, []);
  return null;
}
