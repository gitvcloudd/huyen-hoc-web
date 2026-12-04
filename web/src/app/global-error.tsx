"use client";
/* Lỗi ở layout gốc (YEU_CAU_HAU_TRUONG.md A4). Trang này thay cả layout nên tự nạp kiểu và đặt theme. */
// Nạp đúng các tệp kiểu và đúng thứ tự như layout.tsx: thiếu hoặc đảo một tệp thì Next xếp lại thứ tự CSS chung,
// làm luật điện thoại trong trang.css bị luật gốc trong o.css đè (đã gặp ở WebKit).
import "@/styles/fonts.css";
import "@/styles/pa4/base.css";
import "@/styles/pa4/theme.css";
import "@/styles/pa4/o.css";
import "@/styles/pa4/trang.css";
import "@/styles/ngu-hanh.css";
import "@/styles/alt-theme.css";
import "@/styles/site.css";
import "@/styles/bat-tu.css";
import "@/styles/alt.css";
import "@/styles/in.css";
import { LOI_TRANG, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import { THEME_SCRIPT } from "@/lib/theme";

export default function LoiChung({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="vi" data-theme="sang" suppressHydrationWarning>
      <head>
        <title>{`${LOI_TRANG.loi.tieuDe} · ${TEN_TRANG}`}</title>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <main className="loi-trang">
          <p className="n-eb">{TEN_TRANG}</p>
          <h1>{LOI_TRANG.loi.tieuDe}</h1>
          <p>{LOI_TRANG.loi.cau}</p>
          <p className="loi-lo"><button type="button" className="go" onClick={() => retry()}>{LOI_TRANG.thuLai}</button><Link href="/">{LOI_TRANG.trangChu}</Link></p>
        </main>
      </body>
    </html>
  );
}
