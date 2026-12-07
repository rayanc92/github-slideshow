import OrderSummary from "@/components/OrderSummary";
import Link from "next/link";
import { CheckCircle2, MessageCircle, CalendarCheck } from "lucide-react";
import { config } from "@/lib/data";

export default async function Confirmation({ params }: { params: Promise<{ locale: string; orderId: string }> }) {
  const { locale, orderId } = await params;
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <CheckCircle2 size={64} className="mx-auto text-forest" />
      <h1 className="font-serif text-4xl font-bold mt-4">Demande enregistrée</h1>
      <p className="mt-3 text-stone-600 dark:text-taupe">Numéro de commande : <span className="font-extrabold text-ink dark:text-parchment">{orderId}</span></p>
      <p className="text-sm text-stone-500 dark:text-taupe mt-2 leading-relaxed">
        Cette démonstration conserve votre demande uniquement sur cet appareil. Contactez le magasin pour validation.
        {config.deliveryNote}
      </p>
      <OrderSummary id={orderId} /><div className="flex flex-wrap justify-center gap-3 mt-8">
        <a href={config.whatsapp} target="_blank" className="bg-forest text-white font-bold px-6 py-3 rounded-full flex items-center gap-2"><MessageCircle size={16} /> Suivre sur WhatsApp</a>
        <Link href={`/${locale}/rendez-vous`} className="border border-stone-300 dark:border-stone-700 font-bold px-6 py-3 rounded-full flex items-center gap-2"><CalendarCheck size={16} /> Prendre rendez-vous</Link>
        <Link href={`/${locale}/shop`} className="bg-ink dark:bg-parchment dark:text-ink text-cream font-bold px-6 py-3 rounded-full">Continuer mes achats</Link>
      </div>
    </div>
  );
}
