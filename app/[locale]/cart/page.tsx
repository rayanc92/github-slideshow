"use client";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { formatMAD } from "@/lib/data";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useStore();
  const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const delivery = subtotal > 15000 ? 0 : 350;
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={48} className="mx-auto text-stone-300" />
        <h1 className="font-serif text-3xl font-bold mt-4">Votre panier est vide</h1>
        <p className="text-sm text-stone-500 dark:text-taupe mt-2">Découvrez nos salons, chambres et tables premium.</p>
        <Link href="/fr/shop" className="inline-flex items-center gap-2 mt-6 bg-ink dark:bg-parchment dark:text-ink text-cream font-bold px-6 py-3 rounded-full">Voir la boutique <ArrowRight size={15} /></Link>
      </div>
    );
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">Panier ({cart.length})</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-6 mt-6">
        <div className="space-y-3">
          {cart.map((c) => (
            <div key={c.slug} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 flex gap-4">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0"><Image src={c.image} alt={c.name} fill className="object-cover" /></div>
              <div className="flex-1">
                <Link href={`/fr/produit/${c.slug}`} className="font-serif font-bold hover:text-gold">{c.name}</Link>
                <p className="font-extrabold mt-1">{formatMAD(c.price)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded-full">
                    <button onClick={() => updateQty(c.slug, Math.max(1, c.qty - 1))} className="px-3 py-1.5"><Minus size={14} /></button>
                    <span className="w-7 text-center text-sm font-bold">{c.qty}</span>
                    <button onClick={() => updateQty(c.slug, c.qty + 1)} className="px-3 py-1.5"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeFromCart(c.slug)} className="text-brick p-2" aria-label="Retirer"><Trash2 size={16} /></button>
                  <span className="ms-auto font-bold">{formatMAD(c.price * c.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 h-fit">
          <p className="font-serif font-bold text-xl">Récapitulatif</p>
          <div className="space-y-2 text-sm mt-4">
            <div className="flex justify-between"><span>Sous-total</span><span className="font-bold">{formatMAD(subtotal)}</span></div>
            <div className="flex justify-between"><span>Livraison</span><span className="font-bold">{delivery === 0 ? "Offerte" : formatMAD(delivery)}</span></div>
            <div className="flex justify-between border-t border-stone-200 dark:border-stone-700 pt-3 text-base"><span className="font-bold">Total TTC</span><span className="font-extrabold">{formatMAD(subtotal + delivery)}</span></div>
          </div>
          <p className="text-xs text-stone-500 dark:text-taupe mt-3">Livraison offerte dès 15.000 MAD. Paiement COD, CMI 3D Secure (démo) ou WhatsApp.</p>
          <Link href="/fr/checkout" className="block text-center mt-5 bg-gold text-white font-bold py-3.5 rounded-full">Passer commande</Link>
          <Link href="/fr/shop" className="block text-center mt-2 font-bold py-2.5 text-sm">Continuer mes achats</Link>
        </aside>
      </div>
    </div>
  );
}
