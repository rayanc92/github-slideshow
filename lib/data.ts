import products from "@/data/products.json";
import stores from "@/data/stores.json";
import config from "@/data/site-config.json";
import chatbot from "@/data/chatbot.json";
import blog from "@/data/blog.json";

export type Product = (typeof products)[number];
export type Store = (typeof stores)[number];
export { products, stores, config, chatbot, blog };

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function formatMAD(n: number) {
  return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(n);
}
