"use client";
import { useState } from "react";
import { stores, config } from "@/lib/data";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function RendezVous() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", store: "agadir-founty", date: "", time: "10:00", interest: "Salons" });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
  }
  if (done) {
    const s = stores.find((x) => x.id === form.store);
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <CheckCircle2 size={56} className="mx-auto text-forest" />
        <h1 className="font-serif text-3xl font-bold mt-4">Rendez-vous confirmé !</h1>
        <p className="text-sm text-stone-500 dark:text-taupe mt-3">{form.name} — {s?.name} · {form.date} à {form.time} · {form.interest}</p>
        <p className="text-sm mt-2">Nous vous appellerons au {form.phone} pour confirmer. Café offert en magasin !</p>
        <a href={config.whatsapp} target="_blank" className="inline-block mt-6 bg-forest text-white font-bold px-6 py-3 rounded-full">Confirmer sur WhatsApp</a>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">Prendre rendez-vous</h1>
      <p className="text-sm text-stone-500 dark:text-taupe mt-1">Conseil personnalisé en magasin — café offert, essayage des salons et chambres.</p>
      <div className="grid lg:grid-cols-[1fr_420px] gap-6 mt-6">
        <form onSubmit={submit} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 space-y-3">
          <input required placeholder="Nom complet *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          <input required placeholder="Téléphone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          <select value={form.store} onChange={(e) => setForm({ ...form, store: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm">
            {stores.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.city}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
            <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm" />
          </div>
          <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full border border-stone-300 dark:border-stone-700 dark:bg-night rounded-xl px-4 py-3 text-sm">
            <option>Salons</option><option>Chambres à coucher</option><option>Tables & Chaises</option><option>Rangement</option><option>Matelas & Literie</option>
          </select>
          <button className="w-full bg-gold text-white font-bold py-3.5 rounded-full">Confirmer le rendez-vous</button>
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
