/* Trang nhập mã vào trang (YEU_CAU_VIEC2B.md mục 3): dùng khung chung, chữ ở src/chu/vi.ts. */
import type { Metadata } from "next";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import NhapMa from "@/components/vao/NhapMa";
import { VAO } from "@/chu/vi";

export const metadata: Metadata = { title: VAO.tieuDe };

export default function Page() {
  return (
    <>
      <ThanhDau />
      <main className="loi-trang vao" id="noi-dung">
        <h1>{VAO.tieuDe}</h1>
        <p>{VAO.moTa}</p>
        <NhapMa />
      </main>
      <ChanTrang />
    </>
  );
}
