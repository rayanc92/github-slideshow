"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { ShoppingBag, Heart, GitCompareArrows, MessageCircle } from "lucide-react";
import { config, type Product } from "@/lib/data";

export default function AddToCart({ p, locale }: { p: Product; locale: string }) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare, showToast } = useStore();
  const [qty, setQty] = useState(1);
  const wished = wishlist.includes(p.slug);
  const compared = compare.includes(p.slug);
  return (
    <div className="mt-6 space-y-3"><p className="text-xs text-stone-500">Sélection de présentation · tarifs et options à valider en magasin.</p>
      <div className="flex items-center gap-3">
        <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded-full">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 font-bold">−</button>
          <span className="w-8 text-center font-bold">{qty}</span>
          <button onClick={() => setQty(Math.min(20,qty + 1))} className="px-4 py-3 font-bold">+</button>
        </div>
        <button
          onClick={() => { addToCart({ slug: p.slug, name: p.name, price: p.price, image: p.image, qty }); showToast("Ajouté au panier"); }}
          className="flex-1 bg-ink dark:bg-parchment dark:text-ink text-cream font-bold py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-gold hover:text-white transition"
        >
          <ShoppingBag size={17} /> Ajouter au panier
        </button>
      </div>
      <div className="flex gap-2">
        <a href={`/${locale}/checkout`} onClick={() => addToCart({ slug: p.slug, name: p.name, price: p.price, image: p.image, qty })} className="flex-1 bg-gold text-white font-bold py-3.5 rounded-full text-center">Commander maintenant</a>
        <a href={`${config.whatsapp}?text=${encodeURIComponent(`Bonjour Istikbal, je veux commander : ${p.name} (${p.price} MAD)`)}`} target="_blank" className="flex-1 bg-forest text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2">
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
      <Link href={`/${locale}/rendez-vous?product=${p.slug}`} className="block text-center border border-stone-300 dark:border-stone-700 py-3 text-sm font-bold">Voir en magasin · Prendre rendez-vous</Link>
      <div className="flex gap-2">
        <button onClick={() => toggleWishlist(p.slug)} className={`flex-1 border font-bold py-2.5 rounded-full text-sm flex items-center justify-center gap-2 ${wished ? "border-brick text-brick" : "border-stone-300 dark:border-stone-700"}`}>
          <Heart size={15} fill={wished ? "currentColor" : "none"} /> {wished ? "Favori" : "Favori"}
        </button>
        <button onClick={() => toggleCompare(p.slug)} className={`flex-1 border font-bold py-2.5 rounded-full text-sm flex items-center justify-center gap-2 ${compared ? "border-gold text-gold" : "border-stone-300 dark:border-stone-700"}`}>
          <GitCompareArrows size={15} /> Comparer
        </button>
      </div><Link className="block text-center text-xs underline py-2" href={`/${locale}/compare`}>Ouvrir le comparateur ({compare.length}/3)</Link>
    </div>
  );
}
