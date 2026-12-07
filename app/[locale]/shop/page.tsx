import { Suspense } from "react";
import ShopClient from "./ShopClient";
export default async function ShopPage({ params }: { params: Promise<{ locale: string }> }) { const {locale}=await params;return <Suspense fallback={<p className="p-12" role="status">Chargement de la boutique…</p>}><ShopClient locale={locale}/></Suspense>; }
