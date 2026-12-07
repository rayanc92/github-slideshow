"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, config, formatMAD } from "@/lib/data";
import { useStore } from "@/lib/store";
import RecentlyViewed from "@/components/RecentlyViewed";
import ProductCard from "@/components/ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";
import { Suspense } from "react";

export default function ShopInner({ locale }: { locale: string }) {
  const sp = useSearchParams();
  const wishlist = useStore(s => s.wishlist);
  const [q, setQ] = useState(sp.get("q") || "");
  const [cat, setCat] = useState(sp.get("cat") || "all");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(60000);
  useEffect(()=>{setQ(sp.get("q")||"");setCat(sp.get("cat")||"all")},[sp]);
  const promoOnly = sp.get("promo") === "1";
  const wishlistOnly = sp.get("wishlist") === "1";

  const filtered = useMemo(() => {
    let list = [...products];
    if (wishlistOnly) list = list.filter(p => wishlist.includes(p.slug));
    if (promoOnly) list = list.filter((p) => p.oldPrice);
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (q) list = list.filter((p) => (p.name + p.short + p.desc).toLowerCase().includes(q.toLowerCase()));
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [q, cat, sort, maxPrice, promoOnly, wishlistOnly, wishlist]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">{wishlistOnly ? "Mes favoris" : promoOnly ? "Promotions" : "Boutique"}</h1>
      <p className="text-sm text-stone-500 dark:text-taupe mt-1">{filtered.length} produits · Prix TTC · Livraison partout au Maroc</p>
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        <aside className="lg:w-64 shrink-0 space-y-5">
          <div className="flex items-center gap-2 bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-full px-4 py-2.5">
            <Search size={16} className="text-stone-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher dans la boutique" autoFocus={sp.get("search")==="1"} placeholder="Rechercher…" className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div>
            <p className="font-bold text-sm flex items-center gap-2"><SlidersHorizontal size={14} /> Catégories</p>
            <div className="flex flex-wrap lg:flex-col gap-2 mt-2">
              <button onClick={() => setCat("all")} className={`text-start text-sm px-3 py-2 rounded-full border ${cat === "all" ? "bg-ink text-cream dark:bg-parchment dark:text-ink" : "border-stone-200 dark:border-stone-700"}`}>Tout</button>
              {config.categories.map((c) => (
                <button key={c.id} onClick={() => setCat(c.id)} className={`text-start text-sm px-3 py-2 rounded-full border ${cat === c.id ? "bg-ink text-cream dark:bg-parchment dark:text-ink" : "border-stone-200 dark:border-stone-700"}`}>{c.label}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold text-sm">Prix max : {formatMAD(maxPrice)}</p>
            <input aria-label="Prix maximum" type="range" min={0} max={60000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#C08A3E] mt-2" />
          </div>
          <div>
            <p className="font-bold text-sm">Trier</p>
            <select aria-label="Trier les produits" value={sort} onChange={(e) => setSort(e.target.value)} className="mt-2 w-full bg-white dark:bg-night2 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm">
              <option value="featured">Nos favoris</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="name">Nom A–Z</option>
            </select>
          </div>
        </aside>
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-2xl font-bold">Aucun produit trouvé</p>
              <p className="text-sm text-stone-500 dark:text-taupe mt-2">Essayez un autre mot-clé ou élargissez le budget.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((p) => <ProductCard key={p.slug} p={p} locale={locale as any} />)}
            </div>
          )}
        </div>
      </div>
      <RecentlyViewed locale={locale as "fr" | "ar" | "en"} />
    </div>
  );
}
