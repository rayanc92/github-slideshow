# Istikbal Maroc — Showcase Rebuild (V7)

Groupe MFIN · Master-franchise Istikbal Maroc (leader turc du meuble depuis 1957).
Next.js 15 App Router · TypeScript strict · Tailwind · Zustand · Zod · Framer Motion.

## Stack
- Next.js 15.1.6 App Router, React 19, TypeScript strict
- Tailwind CSS 3.4 (design warm architectural luxury)
- Zustand persisted (cart, wishlist, compare, dark mode — no white flash)
- Zod (checkout validation), Framer Motion, Lucide icons
- i18n : `/fr/` (défaut), `/ar/` (RTL), `/en/` + hreflang
- Paiement : COD + CMI 3D Secure **démo** + WhatsApp Checkout (aucune carte stockée)
- Chatbot : 100% déterministe (JSON state machine, zéro coût IA)

## Single Source of Truth
Toutes les données vivent dans `/data/` — les composants ne font que lire :
- `data/site-config.json` — marque, contacts, catégories, hero
- `data/products.json` — 28 produits vérifiés (prix TTC MAD, stocks, specs)
- `data/stores.json` — 15 magasins vérifiés (adresses, téléphones, horaires)
- `data/chatbot.json` — machine à états du chatbot
- `data/blog.json` — 6 articles

## Données vérifiées (istikbal.co.ma)
Prix, noms, adresses et téléphones extraits du site live via index de recherche
(le site live est protégé par Cloudflare — fetch direct bloqué, données via search index).
- National : +212 619 225 225 · service.client@istikbal.co.ma
- Agadir Founty : Marjane Founty, Av. Mohammed V · +212 528 280 573 · 09:30–21:00 7/7
- Agadir Tassila : Z.I Tassila LOT 37, Dcheira El Jihadia · +212 528 836 225
- Casablanca Ghandi : 227 Bd Ghandi 20380 · +212 522 986 992
- + 12 autres magasins (Rabat, Marrakech, Tanger, Fès, Mohammedia, El Jadida, Kénitra, Bouskoura, Dar Bouazza, Salé, Meknès, Casa Addorra)
- Produits : MARY Bleu 29.990 (était 38.990), BORNEO 32.900, BLOOM 19.990, SHINE 42.990, MITRA 20.990/26.990, BLANCA 24.493 (était 44.990), chambre BORNEO 10.990, armoires 8.043–17.560, etc.

## Lancer
```bash
npm install
cp .env.example .env.local
npm run dev   # http://localhost:3000 → redirige vers /fr
npm run build
```

## Pages
- `/fr` Accueil (hero, univers, best-sellers, promos, magasins, blog)
- `/fr/shop` Boutique (filtres catégorie/prix/recherche/tri, promos, favoris)
- `/fr/produit/[slug]` Fiche produit (galerie, specs, avis, JSON-LD, produits liés)
- `/fr/cart` Panier · `/fr/checkout` Commande (COD/CMI démo/WhatsApp) · `/fr/confirmation/[orderId]`
- `/fr/rendez-vous` Rendez-vous + 15 magasins
- `/fr/blog` + `/fr/blog/[slug]` (6 articles)
- Chatbot flottant, recherche, favoris, comparateur (max 3), dark mode persisté, toasts, skeletons
- SEO : metadata, hreflang, sitemap.xml, robots.txt, JSON-LD (FurnitureStore + Product)

## Variables d'environnement
Voir `.env.example` : `CMI_CLIENT_ID=DEMO`, `CMI_STORE_KEY=DEMO`, `NEXT_PUBLIC_GA_ID=`, `NEXT_PUBLIC_META_PIXEL_ID=`.

## Mise à jour inventaire
Modifiez uniquement `/data/products.json` (et `/data/stores.json` si besoin) — le site se met à jour automatiquement.
