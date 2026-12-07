"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatMAD, config } from "@/lib/data";
import { Banknote, CreditCard, MessageCircle, ShieldCheck } from "lucide-react";
import { z } from "zod";

const Schema = z.object({
  name: z.string().min(2, "Nom requis"),
  phone: z.string().min(9, "Téléphone invalide"),
  city: z.string().min(2, "Ville requise"),
  address: z.string().min(5, "Adresse requise"),
  notes: z.string().optional(),
});

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const router = useRouter();
  const [pay, setPay] = useState<"cod" | "cmi" | "whatsapp">("cod");
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "" });
  const [error, setError] = useState("");
  const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const delivery = subtotal > 15000 ? 0 : 350;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = Schema.safeParse(form);
    if (!r.success) { setError(r.error.issues[0].message); return; }
    if (pay === "whatsapp") {
      const text = encodeURIComponent(`Commande Istikbal — ${form.name} (${form.phone}) — ${form.city} — Total ${formatMAD(subtotal + delivery)} — Articles: ${cart.map((c) => `${c.name} x${c.qty}`).join(", ")}`);
      window.open(`${config.whatsapp}?text=${text}`, "_blank");
      return;
    }
    const orderId = "IST-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    clearCart();
    router.push(`/fr/confirmation/${orderId}`);
  }

  if (cart.length === 0) return <div className="max-w-xl mx-auto px-4 py-20 text-center"><p className="font-serif text-2xl font-bold">Panier vide</p><p className="text-sm text-stone-500 mt-2">Ajoutez des produits avant de commander.</p></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">Commande</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-[1fr_360px] gap-6 mt-6">
        <div className="space-y-5">
          <div className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6">
            <p className="font-serif font-bold text-lg">Coordonnées & livraison</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              <input required placeholder="Nom complet *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm w-full" />
              <input required placeholder="Téléphone (WhatsApp) *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm w-full" />
              <input required placeholder="Ville *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm w-full" />
              <input required placeholder="Adresse complète *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm w-full" />
              <textarea placeholder="Notes (optionnel)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="md:col-span-2 border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm w-full" rows={2} />
            </div>
            {error && <p className="text-brick text-sm font-bold mt-3">{error}</p>}
          </div>
          <div className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6">
            <p className="font-serif font-bold text-lg">Paiement</p>
            <div className="grid md:grid-cols-3 gap-3 mt-4">
              {[
                { id: "cod" as const, icon: Banknote, t: "COD", s: "À la livraison" },
                { id: "cmi" as const, icon: CreditCard, t: "CMI 3D Secure", s: "Démo — aucune carte stockée" },
                { id: "whatsapp" as const, icon: MessageCircle, t: "WhatsApp", s: "Commande via WhatsApp" },
              ].map((o) => (
                <button type="button" key={o.id} onClick={() => setPay(o.id)} className={`border rounded-2xl p-4 text-start ${pay === o.id ? "border-gold bg-gold/5" : "border-stone-300 dark:border-stone-700"}`}>
                  <o.icon className="text-gold" size={22} /><p className="font-bold text-sm mt-2">{o.t}</p><p className="text-xs text-stone-500 dark:text-taupe">{o.s}</p>
                </button>
              ))}
            </div>
            {pay === "cmi" && (
              <div className="mt-4 bg-cream dark:bg-night rounded-xl p-4 text-sm flex gap-2">
                <ShieldCheck className="text-forest shrink-0" size={18} />
                <p>Mode démo CMI 3D Secure — aucune donnée bancaire réelle n'est collectée ni stockée. En production, branchez votre clé CMI via <code className="bg-stone-200 dark:bg-stone-700 px-1 rounded">CMI_CLIENT_ID</code>.</p>
              </div>
            )}
          </div>
        </div>
        <aside className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 h-fit">
          <p className="font-serif font-bold text-lg">Votre commande</p>
          <ul className="space-y-2 mt-4 text-sm">
            {cart.map((c) => <li key={c.slug} className="flex justify-between gap-2"><span>{c.name} ×{c.qty}</span><span className="font-bold">{formatMAD(c.price * c.qty)}</span></li>)}
          </ul>
          <div className="border-t border-stone-200 dark:border-stone-700 mt-4 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><span>Sous-total</span><span>{formatMAD(subtotal)}</span></div>
            <div className="flex justify-between"><span>Livraison</span><span>{delivery === 0 ? "Offerte" : formatMAD(delivery)}</span></div>
            <div className="flex justify-between font-extrabold text-base"><span>Total TTC</span><span>{formatMAD(subtotal + delivery)}</span></div>
          </div>
          <button type="submit" className="w-full mt-5 bg-gold text-white font-bold py-3.5 rounded-full">
            {pay === "whatsapp" ? "Envoyer via WhatsApp" : "Confirmer la commande"}
          </button>
          <p className="text-[11px] text-stone-500 dark:text-taupe text-center mt-3">Aucune carte bancaire stockée · Annulation gratuite sous 24h</p>
        </aside>
      </form>
    </div>
  );
}
