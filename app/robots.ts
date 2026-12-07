import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/fr/checkout", "/fr/confirmation"] }],
    sitemap: "https://istikbal.co.ma/sitemap.xml",
  };
}
