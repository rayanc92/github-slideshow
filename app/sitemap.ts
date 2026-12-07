import type { MetadataRoute } from "next";
import { products, blog } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://istikbal.co.ma";
  const locales = ["fr", "ar", "en"];
  const urls: MetadataRoute.Sitemap = [];
  for (const l of locales) {
    urls.push({ url: `${base}/${l}`, lastModified: new Date(), changeFrequency: "daily", priority: 1 });
    urls.push({ url: `${base}/${l}/shop`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 });
    urls.push({ url: `${base}/${l}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 });
    urls.push({ url: `${base}/${l}/rendez-vous`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 });
    urls.push({ url: `${base}/${l}/cart`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 });
    for (const p of products) urls.push({ url: `${base}/${l}/produit/${p.slug}`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 });
    for (const a of blog) urls.push({ url: `${base}/${l}/blog/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "monthly", priority: 0.6 });
  }
  return urls;
}
