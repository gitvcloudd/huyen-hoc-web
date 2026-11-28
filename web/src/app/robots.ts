/* robots.txt chặn mọi máy dò (YEU_CAU_HAU_TRUONG.md A3): trang cá nhân, có dữ liệu sinh của bạn bè. */
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
