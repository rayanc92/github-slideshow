import type { Metadata } from "next";
import "./globals.css";
import config from "@/data/site-config.json";

export const metadata: Metadata = {
  title: "Istikbal Maroc — Meubles Turcs Premium | Agadir & Casablanca",
  description: config.description,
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=JSON.parse(localStorage.getItem('istikbal-store')||'{}');if(s.state&&s.state.dark){document.documentElement.classList.add('dark')}}catch(e){}})()` }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
