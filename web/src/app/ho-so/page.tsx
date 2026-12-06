import type { Metadata } from "next";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import TrangHoSo from "@/components/khung/TrangHoSo";
import { HO_SO_UI } from "@/chu/vi";

export const metadata: Metadata = { title: HO_SO_UI.tieuDe };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <TrangHoSo />
      <ChanTrang />
    </div>
  );
}
