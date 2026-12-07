"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";
import type { Locale } from "@/lib/i18n";
export default function RecentlyViewed({locale}:{locale:Locale}) {
  const recent=useStore(s=>s.recentlyViewed);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  if(!ready||!recent.length)return null;
  return <section className="mt-14"><h2 className="font-serif text-3xl">Récemment consultés</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6">{recent.slice(0,4).map(slug=>{const p=products.find(p=>p.slug===slug);return p?<ProductCard key={slug} p={p} locale={locale}/>:null})}</div></section>;
}
