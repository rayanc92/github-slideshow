import ProductGallery from "@/components/ProductGallery";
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
    offers: { "@type": "Offer", priceCurrency: "MAD", price: p.price, url: `${config.siteUrl}/${locale}/produit/${p.slug}` },
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-stone-500 dark:text-taupe flex gap-1.5 flex-wrap">
        <Link href={`/${locale}`} className="hover:text-gold">Accueil</Link> / <Link href={`/${locale}/shop`} className="hover:text-gold">Boutique</Link> / <span className="text-ink dark:text-parchment font-bold">{p.name}</span>
      </nav>
      <div className="grid lg:grid-cols-2 gap-8 mt-6">
        <ProductGallery images={p.gallery} slug={p.slug} />
        <div>
          <p className="eyebrow">Collection Istikbal · disponibilité à confirmer</p>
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
              { icon: ShieldCheck, t: "Garantie", s: "Conditions en magasin" },
              { icon: Banknote, t: "COD / CMI démo", s: "WhatsApp OK" },
            ].map((b) => (
              <div key={b.t} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-3 text-center">
                <b.icon className="mx-auto text-gold" size={20} /><p className="font-bold text-xs mt-1.5">{b.t}</p><p className="text-[11px] text-stone-500 dark:text-taupe">{b.s}</p>
              </div>
            ))}
          </div>
          <div className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 mt-4">
            <p className="font-bold">Votre projet, sur mesure</p><p className="text-sm text-stone-500 mt-3">Dimensions, composition, finitions et variantes : nos conseillers vous accompagnent dans le choix du modèle adapté à votre pièce.</p>
            <dl className="grid grid-cols-2 gap-3 mt-3 text-sm">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k}><dt className="text-stone-500 dark:text-taupe text-xs">{k}</dt><dd className="font-semibold">{String(v)}</dd></div>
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
