"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ZoomIn, X } from "lucide-react";
import { useStore } from "@/lib/store";
export default function ProductGallery({ images, slug }: { images: string[]; slug: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const pushViewed = useStore(s=>s.pushViewed);
  useEffect(()=>pushViewed(slug),[slug,pushViewed]);
  useEffect(()=>{ if(!zoom)return; const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setZoom(false)};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close);},[zoom]);
  return <div><button onClick={()=>setZoom(true)} className="relative block w-full aspect-[4/5] bg-stone-100 overflow-hidden" aria-label="Agrandir la photographie d’ambiance"><Image src={images[active]} alt="Photographie d’ambiance, non contractuelle" fill priority sizes="(max-width:1024px) 100vw,50vw" className="object-cover"/><span className="absolute bottom-4 end-4 bg-cream text-ink rounded-full p-3"><ZoomIn size={19}/></span></button><p className="text-[10px] text-stone-500 mt-3">Photographie d’ambiance — ne représente pas nécessairement cette référence.</p>{images.length>1&&<div className="flex gap-3 mt-4">{images.map((src,i)=><button key={i} onClick={()=>setActive(i)} aria-label={`Vue ${i+1}`} className={`relative w-20 h-20 border ${active===i?'border-gold':'border-transparent'}`}><Image src={src} alt="Ambiance" fill sizes="80px" className="object-cover"/></button>)}</div>}{zoom&&<div role="dialog" aria-modal="true" aria-label="Photographie agrandie" className="fixed inset-0 z-[70] bg-black/95 grid place-items-center p-8" onClick={()=>setZoom(false)}><button autoFocus className="absolute top-5 end-5 text-white p-3" onClick={()=>setZoom(false)} aria-label="Fermer la photographie"><X/></button><div className="relative w-full h-[80vh]"><Image src={images[active]} alt="Photographie d’ambiance agrandie" fill sizes="100vw" className="object-contain"/></div></div>}</div>;
}
