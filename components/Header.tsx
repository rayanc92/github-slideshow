"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Search, Heart, ShoppingBag, Moon, Sun, Menu, X, Phone } from "lucide-react";
import { useStore } from "@/lib/store";
import { config, products, formatMAD } from "@/lib/data";
import { t, type Locale } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const { cart, wishlist, dark, setDark, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [showSug, setShowSug] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!useStore.persist.hasHydrated()) return; document.documentElement.classList.toggle("dark", dark); }, [dark]);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setShowSug(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const sug = q.trim().length > 1 ? products.filter((p) => (p.name + p.short).toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 dark:border-stone-800 bg-cream/95 dark:bg-night/95 backdrop-blur">
      <div className="bg-ink text-cream dark:bg-night2 text-[11px] md:text-xs py-1.5 px-4 text-center font-semibold">
        {config.announcement}
      </div>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-3">
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
        <Link href={`/${locale}`} className="font-serif text-xl lg:text-2xl font-bold tracking-tight shrink-0">Istikbal <span className="text-gold">Maroc</span></Link>
        <nav className="hidden md:flex items-center gap-3 ms-1 text-sm font-semibold shrink-0">
          <Link href={`/${locale}`} className="hover:text-gold">{t(locale, "home")}</Link>
          <Link href={`/${locale}/shop`} className="hover:text-gold">{t(locale, "shop")}</Link>
          <Link href={`/${locale}/rendez-vous`} className="hover:text-gold">Magasins</Link>
          <Link href={`/${locale}/blog`} className="hover:text-gold">{t(locale, "blog")}</Link>
          <Link href={`/${locale}/rendez-vous`} className="hover:text-gold">{t(locale, "rdv")}</Link>
        </nav>
        <div ref={ref} className="relative flex-1 max-w-md mx-auto hidden sm:block">
          <form className="flex items-center gap-2 bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-full px-3 py-2" onSubmit={(e) => { e.preventDefault(); setShowSug(false); window.location.href = `/${locale}/shop?q=${encodeURIComponent(q)}`; }}>
            <Search size={16} className="text-stone-400 shrink-0" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setShowSug(true); }} onFocus={() => setShowSug(true)} placeholder={t(locale, "search")} className="bg-transparent outline-none text-sm w-full" />
          </form>
          {showSug && sug.length > 0 && (
            <div className="absolute top-full mt-2 inset-x-0 bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-2xl shadow-2xl overflow-hidden z-50">
              {sug.map((p) => (
                <Link key={p.slug} href={`/${locale}/produit/${p.slug}`} onClick={() => setShowSug(false)} className="flex items-center justify-between px-4 py-2.5 hover:bg-cream dark:hover:bg-stone-800 text-sm">
                  <span className="font-semibold">{p.name}</span><span className="font-bold text-gold">{formatMAD(p.price)}</span>
                </Link>
              ))}
              <Link href={`/${locale}/shop?q=${encodeURIComponent(q)}`} onClick={() => setShowSug(false)} className="block text-center text-xs font-bold py-2.5 bg-cream dark:bg-night text-gold">Voir tous les résultats →</Link>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 ms-auto shrink-0">
          <div className="hidden md:flex items-center gap-1 text-xs font-bold me-1">
            {(["fr", "ar", "en"] as Locale[]).map((l) => (
              <Link key={l} href={`/${l}`} className={`px-2 py-1 rounded-full ${l === locale ? "bg-ink text-cream dark:bg-parchment dark:text-ink" : "hover:bg-stone-100 dark:hover:bg-stone-800"}`}>{l.toUpperCase()}</Link>
            ))}
          </div>
          <button onClick={() => setDark(!dark)} className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800" aria-label="Theme">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
          <Link href={`/${locale}/shop?wishlist=1`} className="p-2 relative" aria-label="Favoris"><Heart size={20} />{wishlist.length > 0 && <span className="absolute -top-0.5 -end-0.5 bg-brick text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{wishlist.length}</span>}</Link>
          <button onClick={() => setCartOpen(true)} className="p-2 relative" aria-label="Panier"><ShoppingBag size={20} />{count > 0 && <span className="absolute -top-0.5 -end-0.5 bg-gold text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{count}</span>}</button>
          <a href={config.whatsapp} className="hidden xl:flex items-center gap-2 ms-1 bg-forest text-white text-sm font-bold px-4 py-2 rounded-full"><Phone size={15} /> WhatsApp</a>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-stone-200 dark:border-stone-800 px-4 py-3 flex flex-col gap-2 text-sm font-semibold bg-cream dark:bg-night">
          <Link href={`/${locale}`} onClick={() => setOpen(false)}>{t(locale, "home")}</Link>
          <Link href={`/${locale}/shop`} onClick={() => setOpen(false)}>{t(locale, "shop")}</Link>
          <Link href={`/${locale}/blog`} onClick={() => setOpen(false)}>{t(locale, "blog")}</Link>
          <Link href={`/${locale}/rendez-vous`} onClick={() => setOpen(false)}>{t(locale, "rdv")}</Link>
          <form className="flex items-center gap-2 bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-full px-3 py-2 mt-1" onSubmit={(e) => { e.preventDefault(); window.location.href = `/${locale}/shop?q=${encodeURIComponent(q)}`; }}>
            <Search size={16} className="text-stone-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(locale, "search")} className="bg-transparent outline-none text-sm w-full" />
          </form>
          <div className="flex gap-2 pt-2">{(["fr", "ar", "en"] as Locale[]).map((l) => <Link key={l} href={`/${l}`} className="px-3 py-1.5 rounded-full border text-xs font-bold">{l.toUpperCase()}</Link>)}</div>
        </nav>
      )}
    </header>
  );
}
