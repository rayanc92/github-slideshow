"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart, GitCompareArrows, ShoppingBag, Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMAD, type Product } from "@/lib/data";
import type { Locale } from "@/lib/i18n";

export default function ProductCard({ p, locale }: { p: Product; locale: Locale }) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare, showToast } = useStore();
  const wished = wishlist.includes(p.slug);
  const compared = compare.includes(p.slug);
  return (
    <article className="group bg-white dark:bg-night2 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 hover:shadow-xl transition">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Link href={`/${locale}/produit/${p.slug}`}>
          <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition duration-500" sizes="(max-width:768px) 50vw, 25vw" />
        </Link>
        {p.badge && <span className="absolute top-3 start-3 bg-brick text-white text-xs font-bold px-2.5 py-1 rounded-full">{p.badge}</span>}
        {p.stock <= 5 && <span className="absolute bottom-3 start-3 bg-ink/80 text-cream text-[11px] px-2 py-1 rounded-full">Plus que {p.stock} en stock</span>}
        <div className="absolute top-3 end-3 flex flex-col gap-1.5">
          <button onClick={() => toggleWishlist(p.slug)} aria-label="Favori" className={`p-2 rounded-full shadow ${wished ? "bg-brick text-white" : "bg-white text-ink"}`}>
            <Heart size={16} fill={wished ? "currentColor" : "none"} />
          </button>
          <button onClick={() => toggleCompare(p.slug)} aria-label="Comparer" className={`p-2 rounded-full shadow ${compared ? "bg-gold text-white" : "bg-white text-ink"}`}>
            <GitCompareArrows size={16} />
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 text-xs text-gold font-bold">
          <Star size={13} fill="currentColor" /> {p.rating} <span className="text-stone-400 font-normal">({p.reviews})</span>
        </div>
        <Link href={`/${locale}/produit/${p.slug}`} className="font-serif font-bold text-lg leading-tight mt-1 block hover:text-gold">{p.name}</Link>
        <p className="text-xs text-stone-500 dark:text-taupe mt-1 line-clamp-2">{p.short}</p>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="font-extrabold text-lg">{formatMAD(p.price)}</span>
          {p.oldPrice && <span className="text-sm text-stone-400 line-through">{formatMAD(p.oldPrice)}</span>}
          <span className="text-[11px] text-stone-400">TTC</span>
        </div>
        <button
          onClick={() => { addToCart({ slug: p.slug, name: p.name, price: p.price, image: p.image, qty: 1 }); showToast("Ajouté au panier"); }}
          className="mt-3 w-full bg-ink dark:bg-parchment dark:text-ink text-cream font-bold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 hover:bg-gold hover:text-white transition"
        >
          <ShoppingBag size={15} /> Ajouter
        </button>
      </div>
    </article>
  );
}
