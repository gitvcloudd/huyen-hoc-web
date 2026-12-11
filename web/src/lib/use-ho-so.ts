"use client";
import { useEffect, useState } from "react";
import { DS, type HoSo } from "./ho-so";
export function useDanhSach() {
  const [ds, setDs] = useState<HoSo[]>([]);
  const [luuDuoc, setLuuDuoc] = useState(true);
  useEffect(() => {
    const doc = () => { setDs(DS.lay()); setLuuDuoc(DS.luuDuoc()); };
    doc();
    window.addEventListener("hh-ho-so", doc);
    window.addEventListener("storage", doc);
    return () => { window.removeEventListener("hh-ho-so", doc); window.removeEventListener("storage", doc); };
  }, []);
  return { ds, luuDuoc };
}

