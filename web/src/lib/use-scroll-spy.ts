"use client";
import { useEffect } from "react";
export function useScrollSpy(enabled: boolean, selector: string, onActive: (key: string) => void, dep: unknown) {
 useEffect(() => {
  if (!enabled) return;
  const sections = [...document.querySelectorAll<HTMLElement>(selector)];
  let khoaDen = 0, nguoiDocCuon = false;
  const chon = (e: Event) => { if ((e.target as Element).closest("button,a")) { nguoiDocCuon = false; khoaDen = performance.now() + 1200; } };
  const tuCuon = () => { khoaDen = 0; nguoiDocCuon = true; };
  const phim = (e: KeyboardEvent) => { if (["PageDown","PageUp","Home","End","ArrowDown","ArrowUp"," "].includes(e.key) && !(e.target as Element).closest("input,select,textarea")) tuCuon(); };
  const update = () => { if (!nguoiDocCuon || performance.now() < khoaDen) return; const current = sections.filter(s=>s.getBoundingClientRect().top <= 180).at(-1) || sections[0]; if(current?.dataset.sec) onActive(current.dataset.sec); };
  const io = new IntersectionObserver(update,{rootMargin:"-100px 0px -65% 0px",threshold:0});
  sections.forEach(s=>io.observe(s));
  window.addEventListener("scroll",update,{passive:true});
  document.addEventListener("click",chon,true);
  window.addEventListener("wheel",tuCuon,{passive:true});
  window.addEventListener("touchmove",tuCuon,{passive:true});
  window.addEventListener("keydown",phim);
  return () => { io.disconnect(); window.removeEventListener("scroll",update); document.removeEventListener("click",chon,true);window.removeEventListener("wheel",tuCuon);window.removeEventListener("touchmove",tuCuon);window.removeEventListener("keydown",phim); };
 }, [enabled,selector,onActive,dep]);
}
