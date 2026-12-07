"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Moon, Sun, Menu, X, Phone } from "lucide-react";
import { useStore } from "@/lib/store";
import { config } from "@/lib/data";
import { t, type Locale } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const { cart, wishlist, dark, setDark } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const count = cart.reduce((a, c) => a + c.qty, 0);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 dark:border-stone-800 bg-cream/90 dark:bg-night/90 backdrop-blur">
      <div className="bg-ink text-cream dark:bg-night2 text-[11px] md:text-xs py-1.5 px-4 flex justify-center gap-4 md:gap-8">
        <span>{t(locale, "delivery")}</span>
        <span className="hidden md:inline">·</span>
        <span className="hidden md:inline">{t(locale, "guarantee")}</span>
        <span className="hidden md:inline">·</span>
        <a href={config.whatsapp} className="hidden md:inline underline">{config.phone}</a>
      </div>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-3">
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link href={`/${locale}`} className="font-serif text-2xl font-bold tracking-tight">
          Istikbal <span className="text-gold">Maroc</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 ms-6 text-sm font-semibold">
          <Link href={`/${locale}`} className="hover:text-gold">{t(locale, "home")}</Link>
          <Link href={`/${locale}/shop`} className="hover:text-gold">{t(locale, "shop")}</Link>
          <Link href={`/${locale}/blog`} className="hover:text-gold">{t(locale, "blog")}</Link>
          <Link href={`/${locale}/rendez-vous`} className="hover:text-gold">{t(locale, "rdv")}</Link>
        </nav>
        <form
          className="flex-1 max-w-md mx-auto hidden sm:flex items-center gap-2 bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-full px-3 py-2"
          onSubmit={(e) => { e.preventDefault(); window.location.href = `/${locale}/shop?q=${encodeURIComponent(q)}`; }}
        >
          <Search size={16} className="text-stone-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(locale, "search")} className="bg-transparent outline-none text-sm w-full" />
        </form>
        <div className="flex items-center gap-1 ms-auto">
          <div className="hidden md:flex items-center gap-1 text-xs font-bold me-2">
            {(["fr", "ar", "en"] as Locale[]).map((l) => (
              <Link key={l} href={`/${l}`} className={`px-2 py-1 rounded-full ${l === locale ? "bg-ink text-cream dark:bg-parchment dark:text-ink" : "hover:bg-stone-100 dark:hover:bg-stone-800"}`}>{l.toUpperCase()}</Link>
            ))}
          </div>
          <button onClick={() => setDark(!dark)} className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800" aria-label="Theme">
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link href={`/${locale}/shop?wishlist=1`} className="p-2 relative" aria-label="Favoris">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="absolute -top-0.5 -end-0.5 bg-brick text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{wishlist.length}</span>}
          </Link>
          <Link href={`/${locale}/cart`} className="p-2 relative" aria-label="Panier">
            <ShoppingBag size={20} />
            {count > 0 && <span className="absolute -top-0.5 -end-0.5 bg-gold text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{count}</span>}
          </Link>
          <a href={config.whatsapp} className="hidden lg:flex items-center gap-2 ms-2 bg-forest text-white text-sm font-bold px-4 py-2 rounded-full">
            <Phone size={15} /> WhatsApp
          </a>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-stone-200 dark:border-stone-800 px-4 py-3 flex flex-col gap-2 text-sm font-semibold bg-cream dark:bg-night">
          <Link href={`/${locale}`} onClick={() => setOpen(false)}>{t(locale, "home")}</Link>
          <Link href={`/${locale}/shop`} onClick={() => setOpen(false)}>{t(locale, "shop")}</Link>
          <Link href={`/${locale}/blog`} onClick={() => setOpen(false)}>{t(locale, "blog")}</Link>
          <Link href={`/${locale}/rendez-vous`} onClick={() => setOpen(false)}>{t(locale, "rdv")}</Link>
          <div className="flex gap-2 pt-2">
            {(["fr", "ar", "en"] as Locale[]).map((l) => (
              <Link key={l} href={`/${l}`} className="px-3 py-1.5 rounded-full border text-xs font-bold">{l.toUpperCase()}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
