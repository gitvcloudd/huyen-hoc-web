"use client";
/* Lỗi ở layout gốc (YEU_CAU_HAU_TRUONG.md A4). Trang này thay cả layout nên tự nạp kiểu và đặt theme.
   Nạp đúng các tệp kiểu và đúng thứ tự như layout.tsx để WebKit/Chrome giữ nguyên ưu tiên xếp tầng CSS. */
import "@/styles/fonts.css";
import "@/styles/ngu-hanh.css";
import "@/styles/alt-theme.css";
import "@/styles/alt-base.css";
import "@/styles/alt.css";
import "@/styles/alt-trang-chu.css";
import "@/styles/alt-tu-vi.css";
import "@/styles/bat-tu.css";
import "@/styles/in.css";
import { LOI_TRANG, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import { THEME_SCRIPT } from "@/lib/theme";
import { ChanTrang } from "@/components/khung/ThanhDau";

export default function LoiChung({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="vi" data-theme="sang" suppressHydrationWarning>
      <head>
        <title>{`${LOI_TRANG.loi.tieuDe} · ${TEN_TRANG}`}</title>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="alt-page alt-page-he-thong">
          <main className="alt-main alt-main-he-thong" id="noi-dung">
            <div className="loi-trang khung-kep">
              <p className="n-eb">{TEN_TRANG}</p>
              <h1>{LOI_TRANG.loi.tieuDe}</h1>
              <p>{LOI_TRANG.loi.cau}</p>
              <p className="loi-lo"><button type="button" className="go" onClick={() => retry()}>{LOI_TRANG.thuLai}</button><Link href="/">{LOI_TRANG.trangChu}</Link></p>
            </div>
          </main>
          <ChanTrang />
        </div>
      </body>
    </html>
  );
}
