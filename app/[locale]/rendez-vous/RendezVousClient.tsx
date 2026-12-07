"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { z } from "zod";
import { stores, config } from "@/lib/data";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function RendezVous({ initialProduct, initialStore }: { initialProduct: string; initialStore: string }) {
  const {locale}=useParams();
  const addBooking = useStore(s => s.addBooking);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", store: initialStore, date: "", time: "10:00", interest: initialProduct });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = z.object({name:z.string().min(2),phone:z.string().regex(/^(\+212|0)[5-7][0-9]{8}$/),date:z.string().refine(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>=new Date().toISOString().slice(0,10)),time:z.string().refine(t=>t>="09:30"&&t<="21:00")}).safeParse({...form,phone:form.phone.replace(/\s/g,"")});
    if (!result.success) { setError("Vérifiez le nom, la date et le téléphone marocain."); return; }
    addBooking(form);
    setDone(true);
  }
  if (done) {
    const s = stores.find((x) => x.id === form.store);
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <CheckCircle2 size={56} className="mx-auto text-forest" />
        <h1 className="font-serif text-3xl font-bold mt-4">Demande enregistrée sur cet appareil</h1>
        <p className="text-sm text-stone-500 dark:text-taupe mt-3">{form.name} — {s?.name} · {form.date} à {form.time} · {form.interest}</p>
        <p className="text-sm mt-2">Envoyez votre demande au magasin sur WhatsApp pour obtenir sa confirmation.</p>
        <Link href={`/${locale}/mes-demandes`} className="block underline mt-5 text-sm">Mes rendez-vous enregistrés</Link>
        <a href={`${config.whatsapp}?text=${encodeURIComponent(`Rendez-vous : ${form.name}, ${form.phone}, ${s?.name}, ${form.date} à ${form.time}, ${form.interest}`)}`} target="_blank" className="inline-block mt-6 bg-forest text-white font-bold px-6 py-3 rounded-full">Confirmer sur WhatsApp</a>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">Prendre rendez-vous</h1>
      <p className="text-sm text-stone-500 dark:text-taupe mt-1">Conseil personnalisé en magasin.</p>
      <div className="grid lg:grid-cols-[1fr_420px] gap-6 mt-6">
        <form onSubmit={submit} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 space-y-3">
          {error && <p role="alert">{error}</p>}<input required placeholder="Nom complet *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          <input required placeholder="Téléphone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          <select value={form.store} onChange={(e) => setForm({ ...form, store: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm">
            {stores.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.city}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input min={new Date().toISOString().slice(0,10)} required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
            <input min="09:30" max="21:00" required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          </div>
          <label className="block text-sm">Produit ou projet d’intérêt<input value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})} className="w-full border dark:border-stone-700 bg-transparent p-3 mt-2" /></label>
          <button className="w-full bg-gold text-white font-bold py-3.5 rounded-full">Enregistrer ma demande</button>
        </form>
        <div className="space-y-3">
          {stores.map((s) => (
            <div key={s.id} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-4">
              <p className="font-bold flex items-center gap-2"><MapPin size={15} className="text-gold" /> {s.name}</p>
              <p className="text-xs text-stone-500 dark:text-taupe mt-1">{s.address}</p>
              <p className="text-xs mt-1.5 flex items-center gap-2"><Phone size={12} /> {s.phone} · <Clock size={12} /> {s.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
