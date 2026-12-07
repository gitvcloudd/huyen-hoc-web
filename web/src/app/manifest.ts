/* manifest.webmanifest (YEU_CAU_HAU_TRUONG.md B7): tên trang, màu nền, biểu tượng. */
import type { MetadataRoute } from "next";
import { MO_TA_TRANG, TEN_TRANG } from "@/chu/vi";
import { MAU_THANH } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: TEN_TRANG, short_name: TEN_TRANG, description: MO_TA_TRANG, lang: "vi", start_url: "/", display: "browser",
    background_color: MAU_THANH.sang, theme_color: "#0F3145",
    icons: [{ src: "/bieu-tuong/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/bieu-tuong/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
