import type { Metadata, Viewport } from "next";
import "@/styles/fonts.css";
import "@/styles/pa4/base.css";
import "@/styles/pa4/theme.css";
import "@/styles/pa4/o.css";
import "@/styles/pa4/trang.css";
import "@/styles/ngu-hanh.css";
import "@/styles/site.css";
import "@/styles/bat-tu.css";
import { THEME_SCRIPT } from "@/lib/theme";
import { TEN_TRANG } from "@/chu/vi";

export const metadata: Metadata = {
  title: { default: TEN_TRANG, template: `%s · ${TEN_TRANG}` },
  description: "Lập lá số Tử Vi, Bát tự và đọc luận giải theo sách. Trang cá nhân, dùng cho bạn bè.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-theme="sang" suppressHydrationWarning>
      <head>
        {/* đặt theme trước lần vẽ đầu (không nháy màu) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
