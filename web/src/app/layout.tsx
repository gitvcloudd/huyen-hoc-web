import type { Metadata, Viewport } from "next";
import "@/styles/fonts.css";
import "@/styles/ngu-hanh.css";
import "@/styles/alt-theme.css";
import "@/styles/alt-base.css";
import "@/styles/alt.css";
import "@/styles/alt-trang-chu.css";
import "@/styles/alt-tu-vi.css";
import "@/styles/bat-tu.css";
import "@/styles/alt-chieu-sau.css";
import "@/styles/in.css";
import KhaiMon from "@/components/khung/KhaiMon";
import HieuUngCuon from "@/components/khung/HieuUngCuon";
import { KHAI_MON_SCRIPT, THEME_SCRIPT } from "@/lib/theme";
import { MO_TA_TRANG, TEN_TRANG } from "@/chu/vi";

export const metadata: Metadata = {
  metadataBase: new URL("https://vanthiencac.vercel.app"),
  title: { default: TEN_TRANG, template: `%s · ${TEN_TRANG}` },
  description: MO_TA_TRANG,
  applicationName: TEN_TRANG,
  // Ô xem trước khi dán đường dẫn (B7): chỉ tên trang và một ảnh chung, không có dữ liệu người (thông tin sinh nằm ở phần #).
  openGraph: { type: "website", siteName: TEN_TRANG, title: TEN_TRANG, description: MO_TA_TRANG, locale: "vi_VN", images: [{ url: "/og.png", width: 1200, height: 630, alt: TEN_TRANG }] },
  twitter: { card: "summary_large_image", title: TEN_TRANG, description: MO_TA_TRANG, images: ["/og.png"] },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-theme="sang" suppressHydrationWarning>
      <head>
        {/* Đặt giao diện và màu thanh trình duyệt trước lần vẽ đầu. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + KHAI_MON_SCRIPT }} />
      </head>
      <body>
        <div id="vtc-world" aria-hidden="true">
          <div className="vtc-w-img" />
          <div className="vtc-w-veil" />
          <div className="vtc-w-glow" />
          <div className="vtc-w-stars" />
        </div>
        <KhaiMon />
        <HieuUngCuon />
        {children}
      </body>
    </html>
  );
}
