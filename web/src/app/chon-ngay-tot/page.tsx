import type { Metadata } from "next";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import TrangChonNgayTot from "@/components/lich/TrangChonNgayTot";
import { CHON_NGAY_UI } from "@/chu/vi";

export const metadata: Metadata = { title: CHON_NGAY_UI.tieuDe };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau />
      <TrangChonNgayTot />
      <ChanTrang />
    </div>
  );
}
