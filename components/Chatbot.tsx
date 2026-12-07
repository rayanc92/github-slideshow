"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { chatbot, config } from "@/lib/data";

type Msg = { from: "bot" | "user"; text: string };

export default function Chatbot() {
  const { locale } = useParams();
  const [open, setOpen] = useState(false);
  const [node, setNode] = useState("welcome");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: chatbot.welcome.text }]);

  function go(next: string, label: string) {
    const n = (chatbot as any)[next];
    if (!n) return;
    setNode(next);
    setMsgs((m) => [...m, { from: "user", text: label }, { from: "bot", text: n.text }]);
  }
  function handle(opt: any) {
    if (opt.next) go(opt.next,opt.label);
    else if (opt.action?.startsWith("goto:")) {
      setMsgs((m) => [...m, { from: "user", text: opt.label }, { from: "bot", text: "Je vous y emmène…" }]);
      setTimeout(() => (window.location.href = `/${locale}${opt.action.slice(5)}`), 600);
    } else if (opt.action === "whatsapp") {
      window.open(config.whatsapp, "_blank");
    }
  }
  const current = (chatbot as any)[node] ?? chatbot.welcome;
  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Chat" className="fixed bottom-20 md:bottom-6 end-4 z-50 bg-gold text-white p-4 rounded-full shadow-2xl hover:scale-105 transition">
          <MessageCircle size={24} />
        </button>
      )}
      {open && (
        <div className="fixed bottom-20 md:bottom-6 end-4 z-50 w-[92vw] max-w-sm bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col" style={{ height: "min(520px, calc(100dvh - 120px))" }}>
          <div className="bg-ink dark:bg-night text-cream p-4 flex items-center justify-between">
            <div>
              <p className="font-serif font-bold">Conseiller Istikbal</p>
              <p className="text-xs text-taupe">Réponse instantanée · sans IA payante</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X size={20} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream dark:bg-night">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${m.from === "bot" ? "bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700" : "bg-gold text-white ms-auto"}`}>
                {m.text}
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {current.options.map((o: any, i: number) => (
                <button key={i} onClick={() => handle(o)} className="text-xs font-bold border border-gold text-gold px-3 py-2 rounded-full hover:bg-gold hover:text-white transition">
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="p-3 border-t border-stone-200 dark:border-stone-700 flex gap-2">
            <a href={config.whatsapp} target="_blank" className="flex-1 bg-forest text-white text-sm font-bold py-2.5 rounded-full flex items-center justify-center gap-2">
              <Send size={14} /> WhatsApp direct
            </a>
          </div>
        </div>
      )}
    </>
  );
}
