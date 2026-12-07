import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, ShieldCheck, Banknote, Star, Heart, GitCompareArrows } from "lucide-react";
import { getProduct, products, formatMAD, config } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import AddToCart from "./AddToCart";

export async function generateStaticParams() {
  const locales = ["fr", "ar", "en"];
  const out: { locale: string; slug: string }[] = [];
  for (const locale of locales) for (const p of products) out.push({ locale, slug: p.slug });
  return out;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Produit introuvable — Istikbal Maroc" };
  return {
    title: `${p.name} — ${formatMAD(p.price)} | Istikbal Maroc`,
    description: p.short,
    openGraph: { images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.desc,
    image: p.image,
    offers: { "@type": "Offer", priceCurrency: "MAD", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-stone-500 dark:text-taupe flex gap-1.5 flex-wrap">
        <Link href={`/${locale}`} className="hover:text-gold">Accueil</Link> / <Link href={`/${locale}/shop`} className="hover:text-gold">Boutique</Link> / <span className="text-ink dark:text-parchment font-bold">{p.name}</span>
      </nav>
      <div className="grid lg:grid-cols-2 gap-8 mt-6">
        <div>
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-stone-100 dark:bg-stone-800">
            <Image src={p.image} alt={p.name} fill className="object-cover" priority />
            {p.badge && <span className="absolute top-4 start-4 bg-brick text-white text-sm font-bold px-3 py-1.5 rounded-full">{p.badge}</span>}
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {p.gallery.map((g, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden"><Image src={g} alt={`${p.name} vue ${i + 1}`} fill className="object-cover" /></div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-sm">
            <span className="flex text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill={i < Math.round(p.rating) ? "currentColor" : "none"} />)}</span>
            <span className="font-bold">{p.rating}</span><span className="text-stone-500 dark:text-taupe">({p.reviews} avis)</span>
            <span className={`ms-auto text-xs font-bold px-2.5 py-1 rounded-full ${p.stock > 0 ? "bg-forest/10 text-forest" : "bg-brick/10 text-brick"}`}>{p.stock > 0 ? `${p.stock} en stock` : "Rupture"}</span>
          </div>
          <h1 className="font-serif text-4xl font-bold mt-3">{p.name}</h1>
          <p className="text-stone-600 dark:text-taupe mt-2 leading-relaxed">{p.desc}</p>
          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-extrabold">{formatMAD(p.price)}</span>
            {p.oldPrice && <span className="text-lg text-stone-400 line-through">{formatMAD(p.oldPrice)}</span>}
            <span className="text-sm text-stone-400">TTC · Paiement COD disponible</span>
          </div>
          <AddToCart p={p} locale={locale} />
          <div className="grid grid-cols-3 gap-3 mt-6">
            {[
              { icon: Truck, t: "Livraison & Montage", s: "Partout au Maroc" },
              { icon: ShieldCheck, t: "Garantie", s: "Jusqu'à 10 ans" },
              { icon: Banknote, t: "COD / CMI démo", s: "WhatsApp OK" },
            ].map((b) => (
              <div key={b.t} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-3 text-center">
                <b.icon className="mx-auto text-gold" size={20} /><p className="font-bold text-xs mt-1.5">{b.t}</p><p className="text-[11px] text-stone-500 dark:text-taupe">{b.s}</p>
              </div>
            ))}
          </div>
          <div className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 mt-4">
            <p className="font-bold">Caractéristiques</p>
            <dl className="grid grid-cols-2 gap-3 mt-3 text-sm">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k}><dt className="text-stone-500 dark:text-taupe text-xs">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <p className="text-xs text-stone-500 dark:text-taupe mt-4 leading-relaxed">{config.deliveryNote}</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-3xl font-bold">Vous aimerez aussi</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
            {related.map((r) => <ProductCard key={r.slug} p={r} locale={locale as any} />)}
          </div>
        </section>
      )}
    </div>
  );
}
