import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, ShieldCheck, Banknote, MessageCircle, MapPin, Star } from "lucide-react";
import { products, stores, blog, config, formatMAD } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import type { Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return {
    title: "Istikbal Maroc — Meubles Turcs Premium | Agadir & Casablanca",
    description: config.description,
    alternates: { canonical: `/${locale}`, languages: { "fr-MA": "/fr", "ar-MA": "/ar", en: "/en" } },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = (locale as Locale) || "fr";
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const promos = products.filter((p) => p.oldPrice).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: "Istikbal Maroc",
    url: "https://istikbal.co.ma",
    telephone: config.phone,
    email: config.email,
    address: { "@type": "PostalAddress", addressLocality: "Agadir", addressCountry: "MA" },
    openingHours: "Mo-Su 09:30-21:00",
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 pt-6 md:pt-10">
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-ink dark:bg-night2 text-cream rounded-[2rem] p-8 md:p-12 flex flex-col justify-center">
            <p className="text-goldlight text-xs font-extrabold tracking-[0.2em] uppercase">Leader turc depuis 1957 · 15 magasins</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mt-4">
              {config.hero.title} <span className="text-goldlight italic">{config.hero.titleAccent}</span>
            </h1>
            <p className="text-taupe mt-4 text-base md:text-lg leading-relaxed">{config.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href={`/${loc}/shop`} className="bg-gold text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 hover:bg-goldlight transition">
                {config.hero.ctaPrimary} <ArrowRight size={16} />
              </Link>
              <Link href={`/${loc}/rendez-vous`} className="border border-stone-600 font-bold px-6 py-3.5 rounded-full hover:border-goldlight transition">
                {config.hero.ctaSecondary}
              </Link>
            </div>
            <div className="flex items-center gap-2 mt-8 text-sm text-taupe">
              <span className="flex text-goldlight">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
              4,8/5 · +2 400 avis clients vérifiés au Maroc
            </div>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden min-h-[320px] md:min-h-[480px]">
            <Image src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80" alt="Salon Istikbal Maroc" fill className="object-cover" priority />
            <div className="absolute bottom-4 start-4 end-4 bg-white/95 dark:bg-night2/95 backdrop-blur rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="font-serif font-bold">MARY Bleu — Best-seller</p>
                <p className="text-sm"><span className="font-extrabold">{formatMAD(29990)}</span> <span className="line-through text-stone-400">{formatMAD(38990)}</span> <span className="text-brick font-bold">-23%</span></p>
              </div>
              <Link href={`/${loc}/produit/mary-salon-bleu`} className="bg-ink dark:bg-parchment dark:text-ink text-cream text-sm font-bold px-4 py-2.5 rounded-full">Voir</Link>
            </div>
          </div>
        </div>
        {/* TRUST BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {[
            { icon: Truck, title: "Livraison & Montage", sub: "Partout au Maroc" },
            { icon: ShieldCheck, title: "Garantie 5–10 ans", sub: "Structure & matelas" },
            { icon: Banknote, title: "Paiement COD", sub: "À la livraison" },
            { icon: MessageCircle, title: "WhatsApp 7j/7", sub: config.phone },
          ].map((b) => (
            <div key={b.title} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 flex items-center gap-3">
              <b.icon className="text-gold shrink-0" size={22} />
              <div><p className="font-bold text-sm">{b.title}</p><p className="text-xs text-stone-500 dark:text-taupe">{b.sub}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold">Nos univers</h2>
          <Link href={`/${loc}/shop`} className="text-sm font-bold text-gold flex items-center gap-1">Tout voir <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-5">
          {config.categories.map((c) => (
            <Link key={c.id} href={`/${loc}/shop?cat=${c.id}`} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 text-center hover:border-gold transition">
              <p className="font-serif font-bold">{c.label}</p>
              <p className="text-xs text-stone-500 dark:text-taupe mt-1">{products.filter((p) => p.category === c.id).length} produits</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <h2 className="font-serif text-3xl font-bold">Sélection du moment</h2>
        <p className="text-sm text-stone-500 dark:text-taupe mt-1">Nos best-sellers vérifiés sur istikbal.co.ma — prix TTC, stocks en direct.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {featured.map((p) => <ProductCard key={p.slug} p={p} locale={loc} />)}
        </div>
      </section>

      {/* PROMOS */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="bg-gradient-to-r from-[#2E2A26] to-[#1A1A1A] dark:from-night2 dark:to-night text-cream rounded-[2rem] p-6 md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-goldlight text-xs font-extrabold tracking-widest uppercase">Jusqu'à -46%</p>
              <h2 className="font-serif text-3xl font-bold mt-1">Promotions du moment</h2>
            </div>
            <Link href={`/${loc}/shop?promo=1`} className="bg-gold text-white font-bold px-5 py-2.5 rounded-full text-sm">Toutes les promos</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {promos.map((p) => <ProductCard key={p.slug} p={p} locale={loc} />)}
          </div>
        </div>
      </section>

      {/* STORES */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold">Nos magasins</h2>
          <Link href={`/${loc}/rendez-vous`} className="text-sm font-bold text-gold">Prendre rendez-vous</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-5">
          {stores.filter((s) => s.flagship).map((s) => (
            <div key={s.id} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-5">
              <p className="font-serif font-bold text-lg flex items-center gap-2"><MapPin size={16} className="text-gold" /> {s.name}</p>
              <p className="text-sm text-stone-500 dark:text-taupe mt-2">{s.address}</p>
              <p className="text-sm font-bold mt-2">{s.phone}</p>
              <p className="text-xs text-stone-500 dark:text-taupe">{s.hours}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-stone-500 dark:text-taupe mt-4">+ 12 magasins : Casablanca Addorra, Rabat, Marrakech, Tanger, Fès, Mohammedia, El Jadida, Kénitra, Bouskoura, Dar Bouazza, Salé, Meknès</p>
      </section>

      {/* BLOG */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold">Le journal Istikbal</h2>
          <Link href={`/${loc}/blog`} className="text-sm font-bold text-gold">Tous les articles</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-5">
          {blog.slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/${loc}/blog/${a.slug}`} className="group bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
              <div className="relative aspect-[16/9]"><Image src={a.image} alt={a.title} fill className="object-cover group-hover:scale-105 transition" /></div>
              <div className="p-5">
                <p className="text-xs text-stone-500 dark:text-taupe">{a.date} · {a.readTime}</p>
                <p className="font-serif font-bold mt-1 leading-snug">{a.title}</p>
                <p className="text-sm text-stone-500 dark:text-taupe mt-1 line-clamp-2">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
