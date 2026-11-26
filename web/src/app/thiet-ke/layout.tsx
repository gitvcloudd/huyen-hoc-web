import type { Metadata } from "next";
import { Noto_Serif } from "next/font/google";
import "@/components/tuvi/tuvi-base.css";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ba bản thiết kế lá số Tử Vi",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${notoSerif.variable} flex flex-1 flex-col`}>{children}</div>;
}
