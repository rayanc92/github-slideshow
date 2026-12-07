export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const dict: Record<Locale, Record<string, string>> = {
  fr: {
    shop: "Boutique", home: "Accueil", blog: "Blog", rdv: "Rendez-vous", cart: "Panier",
    search: "Rechercher un meuble…", addCart: "Ajouter au panier", buyNow: "Commander",
    featured: "Sélection du moment", promo: "Promotions", stores: "Nos magasins",
    delivery: "Livraison & Montage partout au Maroc", guarantee: "Garantie jusqu'à 10 ans",
    cod: "Paiement à la livraison", whatsapp: "WhatsApp Checkout",
  },
  ar: {
    shop: "المتجر", home: "الرئيسية", blog: "المدونة", rdv: "موعد", cart: "السلة",
    search: "ابحث عن أثاث…", addCart: "أضف إلى السلة", buyNow: "اطلب الآن",
    featured: "مختاراتنا", promo: "العروض", stores: "متاجرنا",
    delivery: "التوصيل والتركيب في كل المغرب", guarantee: "ضمان حتى 10 سنوات",
    cod: "الدفع عند الاستلام", whatsapp: "الطلب عبر واتساب",
  },
  en: {
    shop: "Shop", home: "Home", blog: "Blog", rdv: "Appointment", cart: "Cart",
    search: "Search furniture…", addCart: "Add to cart", buyNow: "Order now",
    featured: "Featured selection", promo: "Promotions", stores: "Our stores",
    delivery: "Delivery & Assembly across Morocco", guarantee: "Warranty up to 10 years",
    cod: "Cash on Delivery", whatsapp: "WhatsApp Checkout",
  },
};
export function t(locale: Locale, key: string) {
  return dict[locale]?.[key] ?? dict.fr[key] ?? key;
}
