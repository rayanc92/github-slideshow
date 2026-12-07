"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMAD } from "@/lib/data";

export default function CartDrawer({ locale }: { locale: string }) {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart } = useStore();
  const drawerRef = useRef<HTMLElement>(null);
  useEffect(() => { if(!cartOpen)return; const previous=document.activeElement as HTMLElement; const overflow=document.body.style.overflow;document.body.style.overflow="hidden";drawerRef.current?.querySelector<HTMLButtonElement>("button")?.focus(); const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setCartOpen(false);if(e.key==="Tab"){const nodes=drawerRef.current?.querySelectorAll<HTMLElement>("button, a[href], input");if(!nodes?.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};document.addEventListener("keydown",onKey);return()=>{document.body.style.overflow=overflow;document.removeEventListener("keydown",onKey);previous?.focus()};},[cartOpen,setCartOpen]);
  const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  if (!cartOpen) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)} />
      <aside ref={drawerRef} role="dialog" aria-modal="true" aria-label="Votre panier" className="absolute end-0 top-0 h-full w-[92vw] max-w-md bg-cream dark:bg-night shadow-2xl flex flex-col animate-[slideIn_.25s_ease]">
        <div className="p-5 flex items-center justify-between border-b border-stone-200 dark:border-stone-800">
          <p className="font-serif font-bold text-xl">Panier ({cart.length})</p>
          <button onClick={() => setCartOpen(false)} aria-label="Fermer"><X size={22} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16"><p className="font-serif font-bold text-xl">Panier vide</p><p className="text-sm text-stone-500 dark:text-taupe mt-1">Ajoutez vos meubles préférés.</p></div>
          ) : cart.map((c) => (
            <div key={c.slug + (c.size || "")} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-3 flex gap-3">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0"><Image src={c.image} alt={c.name} fill className="object-cover" /></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{c.name}</p>
                {c.size && <p className="text-xs text-stone-500 dark:text-taupe">{c.size}</p>}
                <p className="font-extrabold text-sm mt-0.5">{formatMAD(c.price)}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded-full">
                    <button onClick={() => updateQty(c.slug, Math.max(1, c.qty - 1), c.size)} className="px-2.5 py-1"><Minus size={13} /></button>
                    <span className="w-6 text-center text-xs font-bold">{c.qty}</span>
                    <button onClick={() => updateQty(c.slug, c.qty + 1, c.size)} className="px-2.5 py-1"><Plus size={13} /></button>
                  </div>
                  <button onClick={() => removeFromCart(c.slug, c.size)} className="text-brick p-1.5" aria-label="Retirer"><Trash2 size={15} /></button>
                  <span className="ms-auto font-bold text-sm">{formatMAD(c.price * c.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="p-5 border-t border-stone-200 dark:border-stone-800 space-y-2">
            <div className="flex justify-between font-extrabold"><span>Sous-total</span><span>{formatMAD(subtotal)}</span></div>
            <p className="text-xs text-stone-500 dark:text-taupe">Livraison : barème à confirmer en magasin</p>
            <Link href={`/${locale}/checkout`} onClick={() => setCartOpen(false)} className="flex items-center justify-center gap-2 w-full bg-gold text-white font-bold py-3.5 rounded-full">Commander <ArrowRight size={15} /></Link>
            <Link href={`/${locale}/cart`} onClick={() => setCartOpen(false)} className="block text-center font-bold text-sm py-1">Voir le panier complet</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
