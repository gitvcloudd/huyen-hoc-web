import { Suspense } from "react";
import { IBM_Plex_Mono } from "next/font/google";
import DesignE2 from "./DesignE2";

// Chữ đơn cách cho can chi và số liệu (có dấu tiếng Việt).
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"] });

export default function Page() {
  return (
    <div className={`${plexMono.variable} flex flex-1 flex-col`}>
      <Suspense>
        <DesignE2 />
      </Suspense>
    </div>
  );
}
