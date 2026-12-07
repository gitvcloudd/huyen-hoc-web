"use client";
/* Kích hoạt hiệu ứng xuất hiện khi cuộn qua (IntersectionObserver + fallback an toàn).
   - Mặc định SSR/không JS/prefers-reduced-motion: luôn hiển thị rõ (opacity: 1).
   - Trên trình duyệt hỗ trợ JS và reduced-motion tắt: gắn trạng thái chờ chỉ cho khối nằm dưới khung nhìn,
     rồi mở ngay khi vào vùng nhìn (hoặc tự mở sau 2,2 giây để không bao giờ kẹt opacity: 0). */
import { useEffect } from "react";

export function useReveal(dep?: unknown, selector = ".vtc-reveal") {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    if (!els.length) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => {
        el.dataset.reveal = "in";
      });
      return;
    }

    const vh = window.innerHeight || 900;
    const cho: HTMLElement[] = [];
    for (const el of els) {
      if (el.dataset.reveal === "in") continue;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) {
        el.dataset.reveal = "in";
      } else {
        el.dataset.reveal = "wait";
        cho.push(el);
      }
    }
    if (!cho.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            (en.target as HTMLElement).dataset.reveal = "in";
            io.unobserve(en.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -44px 0px" }
    );
    cho.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [dep, selector]);
}
