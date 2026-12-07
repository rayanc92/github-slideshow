import Link from "next/link";
import Image from "next/image";
import { blog } from "@/lib/data";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">Le journal Istikbal</h1>
      <p className="text-sm text-stone-500 dark:text-taupe mt-1">Conseils meuble, guides d'achat et nouveautés — par nos experts Agadir & Casablanca.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {blog.map((a) => (
          <Link key={a.slug} href={`/${locale}/blog/${a.slug}`} className="group bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden hover:shadow-xl transition">
            <div className="relative aspect-[16/9]"><Image src={a.image} alt={a.title} fill className="object-cover group-hover:scale-105 transition" /></div>
            <div className="p-5">
              <p className="text-xs text-stone-500 dark:text-taupe">{a.date} · {a.readTime} de lecture</p>
              <p className="font-serif font-bold text-lg mt-1 leading-snug">{a.title}</p>
              <p className="text-sm text-stone-500 dark:text-taupe mt-1.5">{a.excerpt}</p>
              <p className="text-sm font-bold text-gold mt-3">Lire l'article →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
