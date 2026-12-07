import ReactMarkdown from "react-markdown";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blog } from "@/lib/data";

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of ["fr", "ar", "en"]) for (const a of blog) out.push({ locale, slug: a.slug });
  return out;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const a = blog.find((x) => x.slug === slug);
  return { title: a ? `${a.title} | Istikbal Maroc` : "Article — Istikbal Maroc", description: a?.excerpt };
}

export default async function Article({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const a = blog.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = blog.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <Link href={`/${locale}/blog`} className="text-sm font-bold text-gold">← Tous les articles</Link>
      <p className="text-xs text-stone-500 dark:text-taupe mt-4">{a.date} · {a.readTime}</p>
      <h1 className="font-serif text-4xl font-bold mt-2 leading-tight">{a.title}</h1>
      <p className="text-lg text-stone-600 dark:text-taupe mt-3">{a.excerpt}</p>
      <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden mt-6"><Image src={a.image} alt={a.title} fill className="object-cover" priority /></div>
      <nav aria-label="Sommaire" className="my-8 border rounded-2xl p-5"><h2 className="font-serif text-xl mb-3">Sommaire</h2>{a.toc.map((title, n) => <a className="block underline py-1 text-sm" key={title} href={`#section-${n}`}>{title}</a>)}</nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:a.faq.map(f => ({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}).replace(/</g,"\\u003c")}} />
      <div className="mt-8 leading-relaxed space-y-4"><ReactMarkdown components={{h2: ({children}) => <h2 id={`section-${a.toc.findIndex(t => t === String(children))}`} className="font-serif text-2xl pt-6 scroll-mt-32">{children}</h2>, a: ({href,children}) => <Link className="text-gold underline" href={href?.replace('/fr/', `/${locale}/`) || `/${locale}/shop`}>{children}</Link>}}>{a.body}</ReactMarkdown></div>
      <div className="bg-cream dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 mt-10 text-center">
        <p className="font-serif font-bold text-xl">Envie de voir ça en vrai ?</p>
        <p className="text-sm text-stone-500 dark:text-taupe mt-1">Nos conseillers vous accueillent à Agadir Founty, Agadir Tassila et Casablanca Ghandi.</p>
        <Link href={`/${locale}/rendez-vous`} className="inline-block mt-4 bg-gold text-white font-bold px-6 py-3 rounded-full">Prendre rendez-vous</Link>
      </div>
      <h2 className="font-serif text-2xl font-bold mt-12">À lire aussi</h2>
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {others.map((o) => (
          <Link key={o.slug} href={`/${locale}/blog/${o.slug}`} className="bg-white dark:bg-night2 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
            <div className="relative aspect-[16/9]"><Image src={o.image} alt={o.title} fill className="object-cover" /></div>
            <p className="p-4 font-bold text-sm leading-snug">{o.title}</p>
          </Link>
        ))}
      </div>
    </article>
  );
}
