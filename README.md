# Lumispira — le bien-être, passé au tamis

Média indépendant : santé naturelle, beauté, fait maison, développement personnel, bons plans.
Site statique Astro, déployé sur Vercel.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

## Où modifier quoi

| Je veux… | Fichier |
|---|---|
| Changer le nom, l'URL, l'e-mail, l'Instagram | `src/config/site.ts` |
| Modifier les textes d'une page catégorie | `src/data/categories.ts` |
| Ajouter un bon plan | `src/data/deals.ts` : marque, offre, pourquoi, lien, date de fin ; en option `discount` (badge), `code` (bouton copier), `featured` (à la une). Une offre expirée disparaît seule |
| Ajouter un article | un fichier `.md` dans `src/content/articles/` |
| Changer les couleurs ou la typo | `src/styles/global.css` (variables en haut) |

## Ajouter un article

Copie un article existant dans `src/content/articles/`. Le nom du fichier devient l'URL :
`mon-sujet.md` → `/<categorie>/mon-sujet/`.

Champs principaux du haut de fichier :

- `title`, `seoTitle` (≤ 60 caractères), `description` (≤ 160 caractères)
- `category` : `sante`, `peau-acne`, `beaute-naturelle`, `recettes-grand-mere`, `maison-naturelle`, `developpement-personnel`, `bons-plans`
- `topics` : les sujets de la rubrique traités (mêmes libellés que dans `src/data/categories.ts`) ; ils rendent le filtre cliquable
- `evidence` : l'affirmation testée et son indice de 1 (Non démontré) à 5 (Prouvé)
- `verdict` et `keyPoints` : le résumé affiché en haut
- `author` : `tiphaine`, `marie` ou `redaction` (signature collective, pour les guides et sélections). L'équipe se gère dans `src/config/site.ts` (AUTHORS)
- `reviewer` : la clé d'un relecteur santé déclaré dans `REVIEWERS` (`src/config/site.ts`), par exemple `dieteticienne`
- `sources`, `faq` (génère les données structurées FAQ)
- `affiliate: true` si l'article contient des liens affiliés (affiche l'encadré)
- `healthWarning: true` pour l'encadré santé
- `personalNote` : encadré « On a testé » (expérience vécue). Un texte, signé par l'auteur de l'article, ou `{ by: marie, text: "..." }` pour le signer par quelqu'un d'autre ; facultatif
- `recipe` (avec `kind: food` pour une recette de cuisine → données structurées Recipe)

Les liens affiliés dans les articles doivent porter `rel="sponsored nofollow"`.

## SEO technique inclus

Sitemap automatique, RSS, robots.txt, balises canonical et Open Graph, données structurées
(Organization, WebSite, Article / MedicalWebPage, BreadcrumbList, FAQPage, Recipe, ProfilePage),
redirections 301 des anciennes URL (`vercel.json`).

## À compléter avant la mise en ligne

- `src/pages/mentions-legales.astro` : éditeur, SIREN, directrice de publication
- `src/pages/confidentialite.astro` : à faire valider
- `src/components/Newsletter.astro` : brancher le formulaire Brevo
- Relecteur santé : ajouter `reviewer` aux articles santé
- **Lancement** : dans `src/config/site.ts`, mettre l'URL définitive et passer `indexable` à `true`

## Photos dans le texte d'un article

Chaque article contient au moins deux photos Unsplash (licence gratuite uniquement, jamais Unsplash+), en plus de la couverture.
On les écrit directement dans le Markdown :

```md
![Texte alternatif en français](https://images.unsplash.com/photo-ID "Nom du photographe|handle")
```

Un troisième champ facultatif ajoute une légende : `"Nom|handle|Ma légende"`.
Le site transforme automatiquement l'image en photo responsive avec le crédit (`src/lib/rehype-unsplash.mjs`).

## Ingrédients illustrés

Toute recette ou formule (`recipe:`) affiche en tête d'article un bandeau « Ce qu'il te faut » dessiné à la main.
Les ingrédients sont reconnus par mot-clé dans `src/components/Ingredients.astro` : pour un nouvel ingrédient, ajoute une ligne dans `ICONS` et son dessin SVG.

## Ton éditorial

- **Vouvoiement** partout (articles, rubriques, formulaires).
- Ton **bienveillant, grande sœur**, avec une **pointe d'humour** ; jamais moralisateur, jamais culpabilisant.
- Chaque article se termine par **« Le mot de Tiph »** : champ `tiphNote` dans le front-matter, 2 à 3 phrases dans la voix de Tiphaine (conseil, regard personnel, un peu d'humour). L'encadré « On a testé » (`personalNote`) reste réservé aux vrais tests.

## CMS Sanity

- Interface d'édition : https://lumispira.sanity.studio (projet `w2n6bpsf`, dataset `production`, organisation Lumigency, séparé de JAUGE).
- **Articles** : seuls les articles **publiés** dans Sanity arrivent sur le site. Au build, `scripts/sanity-pull.mjs` les récupère et les convertit en Markdown dans `src/content/articles/_sanity/` (dossier ignoré par Git). Un article publié dans Sanity remplace la version du dépôt qui a la même adresse.
- **Idées de sujets** : type « Idée de sujet » avec un statut (proposée, validée, rédigée, refusée). La tâche planifiée du lundi et du jeudi rédige un brouillon à partir de l'idée validée la plus prioritaire.
- Si Sanity est injoignable, le build continue avec les articles du dépôt.

### Relecture « anti-IA » (unslop)

Avant de publier un article, vérifier qu'il évite ces tics d'écriture :
- pas de section « Notre conclusion » qui redit le verdict : le verdict est déjà en haut ; finir sur un conseil concret, sous un intertitre précis (« Quand l'utiliser », « Si vous vous lancez »…) ;
- pas de « ce n'est pas X, c'est Y » ni de « ni X ni Y » décoratifs (un seul par article au maximum, s'il sert vraiment) ;
- pas de révélation après deux-points (« Le secret : … », « La règle tient en une phrase : … ») ni de phrase de chute en forme de maxime ;
- pas de superlatifs vides (« imbattable », « star », « super-pouvoirs », « miracle ») : dire ce que le produit fait, chiffres à l'appui ;
- varier la phrase qui annonce l'indice de preuve ;
- n'ajouter aucun fait, chiffre ou anecdote qui ne vienne pas d'une source ou de Tiph.

## Jour J : mise en ligne SEO

1. Domaine relié dans Vercel (projet lumispira), puis `SITE.url` mis à jour dans `src/config/site.ts` et redirection 301 de lumispira.vercel.app vers le domaine.
2. `indexable: true` dans `src/config/site.ts` : canonical, robots « index, follow, max-image-preview:large », robots.txt ouvert et plan du site déclaré.
3. Google Search Console : propriété de domaine (vérification DNS), envoi de `/sitemap-index.xml`, demande d'indexation de l'accueil et des 5 articles phares.
4. Test PageSpeed Insights et Rich Results Test sur l'accueil, une recette et un article, avec les vraies photos.
5. Bing Webmaster Tools (import depuis Search Console).

## Robots des IA (après lancement)

`SITE.ai` dans `src/config/site.ts` règle deux choses séparément, et ne s'applique que lorsque `indexable: true` :

- `search` : les moteurs de réponse qui citent et renvoient vers les articles (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…). À garder sur `true` pour apparaître dans ChatGPT Search, Perplexity ou Claude.
- `training` : la collecte pour entraîner des modèles (GPTBot, ClaudeBot, Google-Extended, CCBot…). Choix éditorial : `false` ne change rien au référencement Google ni aux AI Overviews, qui dépendent de Googlebot.

Pas de fichier llms.txt : Google ne s'en sert pas, et ce n'est pas une condition pour être cité.
