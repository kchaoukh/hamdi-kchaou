# TechNews — Projet Next.js 16

## Installation (chez toi, avec accès internet)

```bash
cd news
npm install
npm run dev
```

Puis ouvre http://localhost:3000

## Build & déploiement (Question 6)

```bash
npm run build
```

Pour déployer sur Vercel :
1. Pousse le projet sur un dépôt GitHub.
2. Va sur https://vercel.com, connecte ton compte GitHub.
3. Importe le dépôt "news".
4. Vercel détecte automatiquement Next.js — clique sur "Deploy".
5. Récupère le lien public fourni par Vercel et complète-le sur ta copie d'examen.

## Points d'attention / hypothèses faites

- L'énoncé (2.1) mentionne "le nom du site Tunis 24" alors que les instructions
  générales du sujet nomment le site "TechNews". J'ai utilisé **TechNews**
  partout, car c'est le nom du projet demandé dans les instructions générales.
  Vérifie ce point avec ton formateur — si l'énoncé de ton examen réel dit
  autre chose, remplace simplement "TechNews" par le nom exact dans NavBar.js
  et Footer.js.
- Les images utilisées dans `data/news.js` viennent d'Unsplash (URLs
  distantes) — le domaine est déclaré dans `next.config.mjs` sous
  `images.remotePatterns`. Tu peux les remplacer par tes propres images
  locales dans `/public` si tu préfères (adapte alors `src="/mon-image.jpg"`).
- Le formulaire de contact utilise aussi React Hook Form + Yup pour rester
  cohérent, même si l'énoncé ne le précise pas explicitement pour cette page.

## Structure du projet

```
news/
├── app/
│   ├── layout.js          (layout global : polices, métadonnées, NavBar/Footer)
│   ├── page.js             (accueil : Hero)
│   ├── globals.css
│   ├── news/
│   │   ├── page.js         (liste des actualités)
│   │   └── [id]/page.js    (détails d'une actualité)
│   ├── abonnement/page.js  (formulaire d'abonnement)
│   ├── contact/page.js     (formulaire de contact)
│   └── catalogue/page.js
├── components/
│   ├── NavBar.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── NewsCard.js
│   ├── NewsList.js
│   └── NewsDetailsCard.js
├── data/
│   └── news.js
├── tailwind.config.js
└── package.json
```
