"use client";
import Link from "next/link";
import { Home, LayoutGrid, CalendarCheck, ShoppingBag, MessageCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Locale } from "@/lib/i18n";

export default function BottomNav({ locale }: { locale: Locale }) {
  const { cart } = useStore();
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const items = [
    { href: `/${locale}`, icon: Home, label: "Accueil" },
    { href: `/${locale}/shop`, icon: LayoutGrid, label: "Boutique" },
    { href: `/${locale}/rendez-vous`, icon: CalendarCheck, label: "RDV" },
    { href: `/${locale}/cart`, icon: ShoppingBag, label: "Panier", badge: count },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-night2 border-t border-stone-200 dark:border-stone-800 grid grid-cols-4 pb-[env(safe-area-inset-bottom)]">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="flex flex-col items-center py-2.5 text-[11px] font-bold relative">
          <it.icon size={20} />
          {it.label}
          {it.badge ? <span className="absolute top-1 end-[22%] bg-gold text-white text-[10px] w-4 h-4 rounded-full grid place-items-center">{it.badge}</span> : null}
        </Link>
      ))}
    </nav>
  );
}
