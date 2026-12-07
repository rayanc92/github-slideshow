import Link from "next/link";
import { config, stores } from "@/lib/data";
import type { Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-ink text-cream dark:bg-night2 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <p className="font-serif text-2xl font-bold">Istikbal <span className="text-goldlight">Maroc</span></p>
          <p className="text-sm text-taupe mt-3 leading-relaxed">{config.description}</p>
          <p className="text-sm mt-4">Leader turc du meuble depuis 1957 — 50+ ans d'expertise.</p>
        </div>
        <div>
          <p className="font-bold text-sm tracking-widest uppercase mb-3">Boutique</p>
          <ul className="space-y-2 text-sm text-taupe">
            <li><Link href={`/${locale}/shop?cat=salons-deluxe`} className="hover:text-goldlight">Salons</Link></li>
            <li><Link href={`/${locale}/shop?cat=chambres`} className="hover:text-goldlight">Chambres</Link></li>
            <li><Link href={`/${locale}/shop?cat=tables`} className="hover:text-goldlight">Tables & Chaises</Link></li>
            <li><Link href={`/${locale}/shop?cat=rangement`} className="hover:text-goldlight">Rangement</Link></li>
            <li><Link href={`/${locale}/compare`} className="hover:text-goldlight">Comparer mes pièces</Link></li><li><Link href={`/${locale}/mes-demandes`} className="hover:text-goldlight">Mes demandes</Link></li><li><Link href={`/${locale}/shop?promo=1`} className="hover:text-goldlight">Promotions</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-sm tracking-widest uppercase mb-3">Contact</p>
          <ul className="space-y-2 text-sm text-taupe">
            <li><a href={config.whatsapp} className="hover:text-goldlight">{config.phone} (WhatsApp)</a></li>
            <li><a href={`mailto:${config.email}`} className="hover:text-goldlight">{config.email}</a></li>
            <li>{config.hours}</li>
            <li><Link href={`/${locale}/rendez-vous`} className="hover:text-goldlight">Prendre rendez-vous</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-sm tracking-widest uppercase mb-3">Magasins phares</p>
          <ul className="space-y-2 text-sm text-taupe">
            {stores.filter((s) => s.flagship).map((s) => (
              <li key={s.id}>{s.name} — {s.phone}</li>
            ))}
            <li><Link href={`/${locale}/rendez-vous`} className="text-goldlight underline">Voir les 15 magasins →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-800 py-4 text-center text-xs text-taupe px-4">
        © 2026 Istikbal Maroc — Groupe MFIN · Paiement COD / CMI 3D Secure (démo) / WhatsApp · Aucune carte stockée · {config.deliveryNote}
      </div>
    <div className="max-w-7xl mx-auto px-4 py-4 flex gap-5 text-xs"><Link href={`/${locale}/conditions-generales-de-vente`}>CGV</Link><Link href={`/${locale}/politique-de-confidentialite`}>Confidentialité</Link></div></footer>
  );
}
