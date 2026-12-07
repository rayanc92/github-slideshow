"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { config, formatMAD } from "@/lib/data";
export default function OrderSummary({ id }: { id: string }) {
  const orders = useStore(s => s.orders);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return <p role="status">Chargement de vos commandes…</p>;
  const order = orders.find(o => o.id === id);
  if (!order) return <p>Commande introuvable sur cet appareil. Aucune commande n’a été transmise au magasin.</p>;
  return <section className="text-start mt-6 space-y-4">
    <h2 className="font-serif text-2xl">Mes commandes — démonstration locale</h2>
    <p>{new Date(order.date).toLocaleString("fr-MA")} · {order.city} · {order.address}</p>
    <table className="w-full text-sm"><caption className="sr-only">Articles commandés</caption><thead><tr><th className="text-start">Article</th><th>Quantité</th><th>Total TTC</th></tr></thead><tbody>{order.items.map((i,n) => <tr key={n} className="border-b"><td className="py-3">{i.name} {i.size}</td><td className="text-center">{i.qty}</td><td>{formatMAD(i.price*i.qty)}</td></tr>)}</tbody></table>
    {!!order.discount && <p className="text-sm">Remise ISTIKBAL10 (démo) : −{formatMAD(order.discount)}</p>}<p className="font-bold">Total produits : {formatMAD(order.total)} — livraison à confirmer en magasin</p>
    <p>Paiement : {order.payment === 'cmi' ? 'CMI démo — aucun débit' : order.payment === 'cod' ? 'À la livraison' : 'WhatsApp'}</p>
    <ol className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">{['Enregistrée localement','Confirmation magasin requise','Livraison à planifier','Réception'].map((s,n) => <li key={s} className={`border rounded-xl p-3 ${n===0?'border-gold':'opacity-60'}`}>{n+1}. {s}</li>)}</ol>
    <p className="text-xs">Consentement : {order.consent?.timestamp} · version {order.consent?.version}</p>
    <p className="text-sm">{config.deliveryNote}</p>
    <button onClick={() => window.print()} className="border rounded-full px-5 py-3 print:hidden">Imprimer / Enregistrer en PDF</button>
  </section>;
}
