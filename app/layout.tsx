import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces";
import "./globals.css";
import config from "@/data/site-config.json";

export const metadata: Metadata = {
  title: "Istikbal Maroc — Meubles Turcs Premium | Agadir & Casablanca",
  description: config.description,
  robots: { index: false, follow: false },
  metadataBase: new URL("https://istikbal.co.ma"),
  alternates: {
    languages: {
      "fr-MA": "/fr", "ar-MA": "/ar", "en": "/en",
    },
  },
  openGraph: {
    title: "Istikbal Maroc — L'art de vivre turc",
    description: config.description,
    type: "website",
    locale: "fr_MA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=JSON.parse(localStorage.getItem('istikbal-store')||'{}');if(s.state&&s.state.dark){document.documentElement.classList.add('dark')}}catch(e){}})()` }} />
      </head>
      <body className="antialiased"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-cream text-ink p-3">Aller au contenu</a>{children}</body>
    </html>
  );
}
