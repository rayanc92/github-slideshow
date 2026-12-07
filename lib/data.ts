import products from "@/data/products.json";
import stores from "@/data/stores.json";
import config from "@/data/site-config.json";
import chatbot from "@/data/chatbot.json";
import blog from "@/data/blog.json";
import legal from "@/data/legal.json";

export type Product = (typeof products)[number] & { color?: string; dimensions?: string };
export type Store = (typeof stores)[number];
export { products, stores, config, chatbot, blog, legal };

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug) as Product | undefined;
}
export function formatMAD(n: number) {
  return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
}
// Delivery fees are unknown until confirmed by the store. Never substitute a fabricated fee.
export function deliveryFee(_city: string, _subtotal: number): null { return null; }
