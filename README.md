# Istikbal Maroc — Showcase V7

Version de présentation Next.js 15 / React 19, destinée à valider l’expérience avant réception de l’export WooCommerce du client. **Ce dépôt n’est pas encore une boutique de production ni un catalogue exhaustif certifié.**

## Démarrer

```sh
npm ci
npm run dev
```

Le serveur écoute sur `0.0.0.0:3000`. Pour la version optimisée :

```sh
npm run build
npm start
```

## Fonctionnalités disponibles

- Accueil éditorial responsive, photos et polices locales (Fraunces / Manrope), thème clair/sombre persistant.
- 49 références dans la sélection locale, catégories, recherche instantanée, filtre de prix et tri.
- Favoris persistants, comparateur de trois références, historique des produits consultés.
- Photographie agrandissable, ajout au panier, panier latéral accessible au clavier et panier complet.
- Quantités bornées à 1–20 ; code `ISTIKBAL10` à −10 %, explicitement **démo**.
- Checkout validé avec Zod, villes, livraison ou retrait Founty/Tassila, consentement obligatoire versionné et horodaté.
- COD simulé, simulation CMI sans champs bancaires, demande WhatsApp préremplie (aucun message envoyé automatiquement).
- Demandes locales avec identifiant IST-année-identifiant, historique, récapitulatif imprimable et étapes de suivi **non connectées à une logistique réelle**.
- Rendez-vous locaux, produit et magasin préremplis, lien WhatsApp de confirmation.
- Six articles français, Markdown rendu en HTML, sommaires et FAQ Schema.
- Routes FR/AR/EN, accueil traduit et conteneur RTL arabe. **Le reste des traductions est encore partiel.**
- Assistant déterministe en JSON, sans appel à une API d’IA.

## Données et vérification

Sources centrales : `data/site-config.json`, `data/products.json`, `data/stores.json`, `data/chatbot.json`. Articles dans `data/blog.json`, synthèses légales dans `data/legal.json`. Preuves partielles supplémentaires dans `data/catalogue-research.json`.

Le site source `https://istikbal.co.ma/` renvoie une protection de vérification au fetch direct. Les recherches indexées ont permis de retrouver des noms et des tarifs, mais ne certifient pas l’inventaire actuel. Les fourchettes ne permettent pas de déduire les tarifs de chaque taille.

### Choix explicites pour cette présentation

- Les images locales sont des **photos d’ambiance, pas les photos des produits**. Cette distinction apparaît dans l’interface. Sources dans `public/images/credits.json`. Elles seront remplacées par les médias officiels de l’export client.
- Notes, avis clients synthétiques, quantités de stock et caractéristiques produit non certifiées ont été retirés de l’affichage. Le champ technique `stock: 0` n’est pas une assertion de rupture et n’est pas publié comme disponibilité.
- Les anciennes données de panier sont réinitialisées lors de la migration du store vers la version 2 ; les nouveaux paniers persistent normalement.
- Aucun tarif/délai de livraison n’est inventé. Le total présenté exclut ces frais, à confirmer en magasin. Aucun service distant d’estimation n’est connecté.
- Les numéros historiques Marrakech/Meknès contenant `000 000` ont été remplacés par le numéro national. Ce sont des contacts d’orientation, pas des numéros directs certifiés.
- Les textes légaux sont des **synthèses**, explicitement signalées avec lien vers l’original. Ils nécessitent une validation client avant publication commerciale, notamment les mentions Loi 09-08/CNDP.
- Les articles sont éditoriaux ; les références et conseils techniques historiques nécessitent une revue client avant mise en production.
- Les commandes, noms, adresses et rendez-vous sont conservés **uniquement dans le localStorage de l’appareil** ; aucun e-mail, confirmation magasin, paiement ou réservation serveur n’est effectué.
- Aucun avis fictif ni formulaire de newsletter sans service réel n’est affiché.

### Contacts retenus

National / WhatsApp : `+212 619 225 225`, `https://wa.me/212619225225` ; service client : `service.client@istikbal.co.ma`. Agadir Founty : `+212 528 280 573` ; Agadir Tassila : `+212 528 836 225`. Les autres coordonnées restent à revalider dans l’export client.

## Sécurité et publication

- Aucun Stripe, aucun numéro de carte collecté, aucune API d’IA payante.
- Polices et photographies locales ; liens WhatsApp ouverts seulement sur action utilisateur.
- En-têtes de sécurité de présentation dans `vercel.json`.
- Présentation volontairement **noindex / nofollow** (métadonnées, robots.txt, en-tête Vercel). Lever ces protections seulement après validation du catalogue, des textes et du domaine de production.
- `.env.example` contient les valeurs CMI DEMO, pas de secret réel. Aucun backend CMI n’est branché.
- Ne pas utiliser de données personnelles réelles pour les essais. Effacer les données du site dans le navigateur pour supprimer les demandes locales.

## Vérifications

```sh
npm run typecheck
npm test
npm run build
```

Tests navigateur Chromium dans un environnement Linux : démarrer la version de production sur le port 3001, puis :

```sh
npx next start --hostname 0.0.0.0 --port 3001
# Dans un autre terminal :
npm run test:browser
```

`TEST_BASE_URL` permet de changer l’URL testée. Le navigateur et ses bibliothèques sont fournis par les dépendances npm de développement ; pas de téléchargement depuis le CDN Playwright nécessaire dans le sandbox. Les captures de contrôle restent dans `.arena/screenshots/` (ignoré par Git).

Parcours contrôlés : chargement photo locale, thème persistant, recherche, zoom, favoris, comparaison, panier après rechargement, remise démo, consentement, CMI simulé, récapitulatif, rendez-vous prérempli et WhatsApp, Markdown/FAQ, routes mobiles et RTL. Un build réussi ne constitue pas une mesure Lighthouse. Aucun score de performance ou SEO n’est revendiqué sans audit.

## Hébergement Vercel

`vercel.json` est prêt pour un projet Next.js à la racine. La tentative de lister les projets et équipes via le connecteur Arena a retourné **Access denied** le 7 décembre 2026. Aucun déploiement Vercel n’a donc été créé ou revendiqué. Il faut reconnecter Vercel avec les permissions sur le bon compte / équipe pour publier depuis la branche de travail.

## Remplacement par le catalogue client

Fournir le CSV WooCommerce complet (simples + variables + variations, catégories, tarifs, stocks, dimensions, attributs, URL images et métadonnées utiles). L’import devra vérifier les relations parent/variante et produire un rapport des champs manquants avant de remplacer `data/products.json`. Ne pas attribuer un prix minimum à toutes les variantes.

L’outil navigateur facultatif est documenté dans `EXTRACTION-CATALOGUE.md`. Il ne contourne pas les protections du site et n’est pas nécessaire si le client fournit son export.

## Limites restantes avant production

Import et audit exhaustifs des données, photos officielles, traduction intégrale, validation juridique, stockage et notifications serveur, intégration CMI réelle hors de cette démo, audit accessibilité / Lighthouse et validation finale du client. `next-intl` et shadcn/ui ne sont pas intégrés ; les routes et composants utilisent les outils décrits ci-dessus.
