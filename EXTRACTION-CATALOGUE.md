# Récupérer le catalogue Istikbal depuis ton navigateur

Cet outil lit les données publiques sur **istikbal.co.ma**, puis télécharge un fichier JSON sur ton ordinateur. Il ne modifie ni le site, ni ton panier, ni ton compte, et n’envoie rien à Arena automatiquement.

## 1. Ouvrir le site

Sur un **ordinateur**, ouvre Chrome, Edge ou Firefox, puis va sur :

**https://istikbal.co.ma/**

Attends que la page s’affiche normalement. Tu n’as pas besoin de te connecter à un compte client ou administrateur.

## 2. Ouvrir l’extracteur

Le fichier à utiliser est **`scripts/extract-istikbal.browser.js`**, fourni avec ce guide dans la conversation Arena.

Ouvre-le comme texte et copie son contenu entier. Tu peux lire le code avant de l’exécuter : aucune clé, aucun mot de passe et aucune destination externe ne sont nécessaires.

## 3. Lancer dans la console du site

Dans l’onglet **istikbal.co.ma** :

- Windows / Linux : **Ctrl + Maj + J** dans Chrome ou Edge ; **Ctrl + Maj + K** dans Firefox.
- Mac : **⌘ + Option + J** dans Chrome ; **⌘ + Option + K** dans Firefox.

Sélectionne l’onglet **Console**, colle le code de l’extracteur, puis appuie sur **Entrée**. Une boîte de confirmation explique ce qui sera lu : accepte pour démarrer.

Si le navigateur affiche un avertissement de sécurité concernant le collage, vérifie le code avant de suivre ses instructions. Ne colle jamais d’autre code reçu d’une source inconnue.

## 4. Attendre le téléchargement

Garde l’onglet ouvert. La console affiche la progression.

- L’outil tente d’abord l’API publique WooCommerce, par lots de 100 produits.
- Si cette API est absente, il cherche les liens publics de catégories, de pagination et de fiches produits depuis l’accueil.
- Les requêtes sont séquentielles et espacées de 1,5 seconde. Le parcours HTML peut prendre plusieurs dizaines de minutes.
- En cas de vérification anti-bot, d’erreur réseau ou de limitation d’accès, il **s’arrête**, sans contournement ni nouvelle tentative automatique.

Un fichier **`istikbal-catalogue-….json`** est téléchargé automatiquement à la fin, y compris si le résultat est partiel.

### Commandes facultatives

Consulter l’avancement :

```js
istikbalExtractor.status()
```

Demander l’arrêt et récupérer le résultat partiel :

```js
istikbalExtractor.stop()
```

Télécharger à nouveau les données déjà récupérées :

```js
istikbalExtractor.download()
```

Ne ferme pas et ne recharge pas l’onglet avant d’avoir récupéré le fichier. Aucun stockage persistant n’est utilisé par cet extracteur.

## 5. Me renvoyer le fichier ici

Dépose le **JSON téléchargé dans cette conversation Arena**. Je pourrai alors vérifier les références, prix, catégories, liens de photos officielles et variantes avant de remplacer les données actuelles du site.

**Aucun mot de passe, cookie de session ou accès administrateur à transmettre.**

## Ce que le fichier contient — et ses limites

- URL source et date d’extraction pour chaque produit.
- Réponse publique brute si l’API est disponible : prix avec unité monétaire d’origine, images, attributs et variantes exposées.
- Sinon : textes de prix affichés, description, photos de galerie, caractéristiques, variantes exposées dans le HTML et données structurées.
- Rapport d’erreurs, état de fin de parcours et liste des pages restantes pour le parcours HTML.
- Aucun prix ou champ manquant n’est deviné. Les valeurs absentes restent vides ou `null`.

**Important :** `complete: true` signifie que le parcours disponible s’est terminé, pas que l’inventaire interne est certifié exhaustif. Les variantes chargées uniquement après une interaction, les pages non liées depuis le site et les données non publiques peuvent manquer. Les photos sont exportées sous forme d’URL, pas téléchargées comme fichiers images.

L’extracteur a été testé avec des réponses simulées (API, protection anti-bot, limitation HTTP et mauvais domaine). Son fonctionnement sur ton navigateur et le site réel reste à vérifier avec le premier export.
