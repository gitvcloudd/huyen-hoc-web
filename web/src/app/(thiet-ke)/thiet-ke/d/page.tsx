import { Suspense } from "react";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import DesignD from "./DesignD";

// Phông của astro-lens: IBM Plex Sans và Plex Mono, có bộ dấu tiếng Việt. Noto Serif đã nạp ở /thiet-ke.
const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"] });

export default function Page() {
  return (
    <div className={`${plexSans.variable} ${plexMono.variable} flex flex-1 flex-col`}>
      <Suspense>
        <DesignD />
      </Suspense>
    </div>
  );
}
