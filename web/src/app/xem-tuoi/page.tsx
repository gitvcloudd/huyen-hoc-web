import type { Metadata } from "next";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import TrangXemTuoi from "@/components/lich/TrangXemTuoi";
import { XEM_TUOI_UI } from "@/chu/vi";

export const metadata: Metadata = { title: XEM_TUOI_UI.tieuDe };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <TrangXemTuoi />
      <ChanTrang />
    </div>
  );
}
