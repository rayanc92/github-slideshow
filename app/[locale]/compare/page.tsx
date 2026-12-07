"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { products, formatMAD, config } from "@/lib/data";
export default function ComparePage(){
 const {locale}=useParams();const selected=useStore(s=>s.compare);const toggle=useStore(s=>s.toggleCompare);const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 const list=products.filter(p=>selected.includes(p.slug));
 return <div className="editorial-section"><p className="eyebrow">VOTRE SÉLECTION</p><h1 className="font-serif text-4xl mt-4">Comparer les pièces</h1><p className="text-sm text-stone-500 mt-4">Jusqu’à trois références. Composition et dimensions à confirmer auprès d’un conseiller.</p>{ready&&list.length>0?<div className="grid md:grid-cols-3 gap-6 mt-10">{list.map(p=><article className="border border-stone-200 dark:border-stone-800 p-5" key={p.slug}><div className="relative aspect-[4/3]"><Image src={p.image} alt="Photographie d’ambiance" fill sizes="33vw" className="object-cover"/></div><p className="text-[10px] text-stone-500 mt-2">Visuel d’ambiance</p><h2 className="font-serif text-2xl mt-5">{p.name}</h2><p className="font-bold mt-4">{formatMAD(p.price)}</p><p className="text-xs mt-3">{config.categories.find(c=>c.id===p.category)?.label}</p><p className="text-sm text-stone-500 mt-4">Disponibilité et options : en magasin</p><Link href={`/${locale}/produit/${p.slug}`} className="block underline mt-5 text-sm">Voir la fiche</Link><button onClick={()=>toggle(p.slug)} className="text-xs text-brick mt-5">Retirer de la comparaison</button></article>)}</div>:<div className="py-20 text-center"><p>Aucune pièce sélectionnée.</p><Link href={`/${locale}/shop`} className="inline-block border-b mt-6">Explorer la boutique</Link></div>}</div>;
}
