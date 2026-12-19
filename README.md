# Portfolio — Aymen Cherif

Site statique construit avec **Astro 5**, **TypeScript** et **Tailwind CSS 4**. Mode sombre par défaut, mode clair disponible. Toutes les animations se coupent si le visiteur a demandé moins d'animations dans les réglages de son appareil.

## Lancer le projet en local

Prérequis : [Node.js](https://nodejs.org) 20 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

Ouvre ensuite http://localhost:4321. La page se recharge à chaque modification.

| Commande | Effet |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | vérifie les types puis génère le site dans `dist/` |
| `npm run preview` | sert le site généré, comme en production |
| `npm test` | lance les tests unitaires |

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Mon texte, mes liens, mes langues, mes compétences, ma formation | `src/data/profile.ts` |
| Un projet | `src/content/projects/<nom>.md` |
| Les couleurs | `src/styles/global.css` (variables `--c1`, `--c2`, `--c3` pour le dégradé, `--bg` pour le fond) |
| La photo | remplace `public/avatar.jpg` (carré, 640 × 640 conseillé) ; ou mets une autre image dans `public/` et renseigne `avatar: '/mon-image.jpg'` dans `profile.ts` |
| Le CV | mets le PDF dans `public/` et renseigne `cv: '/cv-aymen-cherif.pdf'` dans `profile.ts` ; le bouton apparaît tout seul |
| L'image d'aperçu des liens (LinkedIn, Discord…) | `public/og.png` (1200 × 630) |

## Ajouter un projet

1. Crée `src/content/projects/mon-projet.md` (le nom du fichier devient l'adresse : `/projects/mon-projet/`).
2. Copie cet en-tête et remplis-le :

```markdown
---
title: Mon projet
summary: Une phrase qui dit ce que fait le projet.
order: 3                      # position dans la liste (1 = en premier)
tech: [Python, SQL]           # alimente aussi la section Skills
repo: https://github.com/aymen88-che/mon-projet
demo: https://mon-projet.vercel.app   # facultatif
team: Solo project            # ou "Team of 3 — with …"
role: Built the backend       # facultatif, une ligne
contribution:                 # facultatif : ce que TU as fait
  - Designed the database schema
  - Wrote the REST API
period: Jan 2027
visual: none                  # terminal, board ou none
image: /projects/mon-projet.jpg  # facultatif : photo de couverture, à déposer dans public/projects/
imageAlt: Description courte de la photo
---

## The problem

Texte libre en Markdown : titres, listes, tableaux, blocs de code…
```

3. `npm run dev` pour vérifier. Si un champ est mal rempli, Astro affiche une erreur qui dit lequel.

Pour **CY-Connect**, il suffit d'ajouter `role:` et `contribution:` dans `src/content/projects/cy-connect.md` : une section « My role » apparaîtra sur sa page.

Dans la section Skills, une compétence affiche les projets qui l'utilisent quand son nom est écrit pareil dans `tech:` (majuscules ignorées).

## Déployer

Le site est 100 % statique : `npm run build` produit le dossier `dist/`.

### Vercel (recommandé)

1. Pousse ce dossier sur un dépôt GitHub.
2. Sur https://vercel.com → *Add New… → Project* → importe le dépôt. Vercel détecte Astro tout seul (commande `npm run build`, dossier `dist`).
3. Dans *Settings → Environment Variables*, ajoute `SITE_URL` = l'adresse finale (ex. `https://aymencherif.vercel.app`), puis redéploie. Elle sert aux URL canoniques, au sitemap et à l'image d'aperçu.

Chaque `git push` sur `main` redéploie le site automatiquement.

### Cloudflare Pages

*Workers & Pages → Create → Pages → Connect to Git*, puis : framework **Astro**, build command `npm run build`, output directory `dist`, variable `SITE_URL` comme ci-dessus.

## Structure

```text
src/
├── data/profile.ts          # tout ton contenu personnel
├── content/projects/*.md    # un fichier par projet
├── content.config.ts        # format attendu d'un projet
├── components/              # sections de la page d'accueil
├── layouts/Base.astro       # en-tête, pied de page, thème clair/sombre
├── scripts/fx.ts            # animations (apparitions, compteurs, réseau du hero)
├── pages/                   # index, pages projet, 404
├── lib/skills.ts            # lien compétences ↔ projets
└── styles/global.css        # couleurs, typographie
public/                      # favicon, image d'aperçu, CV, avatar
```
