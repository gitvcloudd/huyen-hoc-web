import type { Metadata, Viewport } from "next";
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
import { THEME_SCRIPT } from "@/lib/theme";
import { MO_TA_TRANG, TEN_TRANG } from "@/chu/vi";

export const metadata: Metadata = {
  title: { default: TEN_TRANG, template: `%s · ${TEN_TRANG}` },
  description: MO_TA_TRANG,
  applicationName: TEN_TRANG,
  // Ô xem trước khi dán đường dẫn (B7): chỉ tên trang và một ảnh chung, không có dữ liệu người (thông tin sinh nằm ở phần #).
  openGraph: { type: "website", siteName: TEN_TRANG, title: TEN_TRANG, description: MO_TA_TRANG, locale: "vi_VN", images: [{ url: "/og.png", width: 1200, height: 630, alt: TEN_TRANG }] },
  twitter: { card: "summary_large_image", title: TEN_TRANG, description: MO_TA_TRANG, images: ["/og.png"] },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-theme="sang" suppressHydrationWarning>
      <head>
        {/* đặt theme trước lần vẽ đầu (không nháy màu) */}
        {/* màu thanh trình duyệt trên điện thoại theo theme (B7); THEME_SCRIPT và datTheme sửa giá trị */}
        <meta name="theme-color" content="#F3EDE2" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
