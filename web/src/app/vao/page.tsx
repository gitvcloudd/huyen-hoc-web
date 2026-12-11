/* Trang nhập mã vào trang (YEU_CAU_VIEC2B.md mục 3): dùng khung chung, chữ ở src/chu/vi.ts. */
import type { Metadata } from "next";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import AnTrien from "@/components/khung/AnTrien";
import NhapMa from "@/components/vao/NhapMa";
import { VAO } from "@/chu/vi";

export const metadata: Metadata = { title: VAO.tieuDe };

export default function Page() {
  return (
    <div className="alt-page">
      <ThanhDau toiGian />
      <main className="alt-main vao" id="noi-dung">
        <div className="khung-kep vao-the">
          <AnTrien size={62} />
          <h1>{VAO.tieuDe}</h1>
          <p>{VAO.moTa}</p>
          <NhapMa />
        </div>
      </main>
      <ChanTrang />
    </div>
  );
}
