"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { CheckCircle2 } from "lucide-react";

export default function Toast() {
  const { toast, showToast } = useStore();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => showToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast, showToast]);
  if (!toast) return null;
  return (
    <div role="status" aria-live="polite" className="fixed bottom-20 md:bottom-6 start-1/2 -translate-x-1/2 z-[60] bg-ink dark:bg-parchment dark:text-ink text-cream px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 text-sm font-bold">
      <CheckCircle2 size={16} className="text-forest" /> {toast}
    </div>
  );
}
