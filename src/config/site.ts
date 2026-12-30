// ─────────────────────────────────────────────────────────────
// Tout le branding vit ici. Changer de nom = modifier ce fichier.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Lumispira',
  url: 'https://lumispira.vercel.app',
  // Refonte en cours : false = site caché de Google. Passer à true le jour du lancement.
  indexable: false,
  // Robots des IA, appliqué seulement quand indexable = true.
  // aiSearch : moteurs de réponse qui citent et renvoient vers le site (ChatGPT Search, Perplexity, Claude…).
  // aiTraining : collecte pour entraîner des modèles. Choix éditorial, sans effet sur Google Search.
  ai: { search: true, training: true },
  locale: 'fr_FR',
  lang: 'fr',
  tagline: 'Le bien-être, passé au tamis.',
  description:
    "Recettes de grand-mère, maison au naturel, beauté, développement personnel : ce que dit la science, ce que dit la tradition, et notre verdict.",
  // Laisser vide tant que le compte n'existe pas : le lien est alors masqué partout
  instagram: '',
  email: 'bonjour@lumispira.com',
  publisher: 'Lumispira',
};

// ─────────────────────────────────────────────────────────────
// LA RÉDACTION
// kind 'person' : une signature nominative, avec sa page /auteurs/<slug>/
// kind 'team'   : la signature collective « La rédaction » (guides, bons plans)
// ─────────────────────────────────────────────────────────────
type Author = { slug: string; name: string; role: string; bio: string; kind: 'person' | 'team'; initials: string; photo?: string; sameAs?: string[] };
// photo : chemin d'un portrait carré dans public/team/ (ex. '/team/tiphaine.jpg'), au moins 400 × 400 px.

export const AUTHORS = {
  tiphaine: {
    slug: 'tiphaine',
    name: 'Tiphaine',
    role: 'Fondatrice et rédactrice en chef',
    kind: 'person',
    initials: 'T',
    photo: '/team/tiphaine.jpg',
    bio: "Passionnée de bien-être, Tiphaine n'est ni médecin ni chimiste. Ce qu'elle aime, c'est lire les études, éplucher les étiquettes et rassembler ce que disent les sources sérieuses, pour vous éviter d'y passer vos soirées. Elle a créé Lumispira pour faire le tri entre ce qui marche et ce qui se vend bien. Elle définit la ligne éditoriale et veille au respect de la méthode.",
  },
  marie: {
    slug: 'marie-dedeban',
    name: 'Marie Dedeban',
    role: 'Journaliste',
    kind: 'person',
    initials: 'MD',
    photo: '/team/marie.jpg',
    bio: "Journaliste depuis huit ans, Marie Dedeban s'est spécialisée dans l'interview et le reportage de terrain, notamment pour La Dépêche et L'Indépendant. Chez Lumispira, elle apporte les réflexes du métier : vérifier, recouper les sources et donner la parole aux spécialistes.",
  },
  redaction: {
    slug: 'redaction',
    name: 'La rédaction',
    role: 'Lumispira',
    kind: 'team',
    initials: 'L',
    bio: "Les guides d'achat et les sélections de Lumispira sont préparés collectivement par la rédaction, selon notre méthode publique et nos règles d'indépendance.",
  },
} as const satisfies Record<string, Author>;

export type AuthorKey = keyof typeof AUTHORS;
export const PERSON_KEYS = (Object.keys(AUTHORS) as AuthorKey[]).filter((k) => AUTHORS[k].kind === 'person');
export const authorUrl = (k: AuthorKey) => (AUTHORS[k].kind === 'team' ? '/redaction/' : `/auteurs/${AUTHORS[k].slug}/`);

// ─────────────────────────────────────────────────────────────
// RELECTEURS SANTÉ — à compléter quand la relectrice a validé.
// Puis dans un article : reviewer: dieteticienne
// Exemple :
// dieteticienne: {
//   name: 'Prénom Nom',
//   title: 'Diététicienne-nutritionniste diplômée',
//   bio: 'Une phrase sur son parcours.',
//   url: 'https://www.linkedin.com/in/...', // facultatif
// },
// ─────────────────────────────────────────────────────────────
export type Reviewer = { name: string; title: string; bio?: string; url?: string };
export const REVIEWERS: Record<string, Reviewer> = {};


export const CATEGORIES = {
  'recettes-grand-mere': {
    slug: 'recettes-grand-mere',
    name: 'Recettes & remèdes de grand-mère',
    short: 'Grand-mère',
    color: 'var(--oat)',
    soft: 'var(--oat-soft)',
    title: 'Recettes simples et remèdes de grand-mère passés au tamis',
    description:
      "Recettes simples et d'antan, miel contre la toux, tisanes : les recettes et remèdes de grand-mère, ce qui marche, ce qui ne marche pas, et les précautions.",
  },
  'maison-naturelle': {
    slug: 'maison-naturelle',
    name: 'Maison naturelle',
    short: 'Maison',
    color: 'var(--eucalyptus)',
    soft: 'var(--eucalyptus-soft)',
    title: 'Maison naturelle : vinaigre blanc, bicarbonate, savon noir',
    description:
      "Vinaigre blanc, bicarbonate, savon noir, lessive maison : ce qui nettoie vraiment, les mélanges inutiles ou dangereux, et les bons dosages.",
  },
  'beaute-naturelle': {
    slug: 'beaute-naturelle',
    name: 'Beauté naturelle',
    short: 'Beauté',
    color: 'var(--clay)',
    soft: 'var(--apricot-soft)',
    title: 'Beauté naturelle : ingrédients et cosmétiques maison',
    description:
      "Huiles végétales, soins bio, cosmétiques maison : ce que les ingrédients naturels font vraiment pour la peau et les cheveux, et des recettes DIY sûres.",
  },
  cheveux: {
    slug: 'cheveux',
    name: 'Cheveux au naturel',
    short: 'Cheveux',
    color: 'var(--herb)',
    soft: 'var(--herb-soft)',
    title: 'Cheveux au naturel : huiles, shampoings et soins passés au tamis',
    description:
      "Bain d'huile, shampoing solide, rinçages, fréquence de lavage : ce que les soins naturels font vraiment pour vos cheveux et votre cuir chevelu.",
  },
  'developpement-personnel': {
    slug: 'developpement-personnel',
    name: 'Développement personnel',
    short: 'Dev perso',
    color: 'var(--lilac-deep)',
    soft: 'var(--lilac-soft)',
    title: 'Développement personnel : habitudes et méthodes prouvées',
    description:
      "Habitudes, motivation, stress, routines : le développement personnel sans gourou, avec ce que la psychologie a vraiment démontré.",
  },
  'peau-acne': {
    slug: 'peau-acne',
    name: 'Peau & acné',
    short: 'Peau & acné',
    color: 'var(--rose)',
    soft: 'var(--rose-soft)',
    title: 'Acné et problèmes de peau : ce qui marche vraiment',
    description:
      "Acné, boutons, rougeurs, eczéma : causes, idées reçues, routines et traitements, avec ce que disent les études et les dermatologues.",
  },
  sante: {
    slug: 'sante',
    name: 'Santé & corps',
    short: 'Santé',
    color: 'var(--herb)',
    soft: 'var(--herb-soft)',
    title: 'Santé naturelle : compléments et plantes passés au crible',
    description:
      "Magnésium, ashwagandha, sommeil, digestion : les compléments et remèdes naturels analysés avec les études, les agences sanitaires et un verdict honnête.",
  },
  'bons-plans': {
    slug: 'bons-plans',
    name: 'Bons plans & comparatifs',
    short: 'Bons plans',
    color: 'var(--plum)',
    soft: 'var(--pollen)',
    title: 'Bons plans bien-être et comparatifs indépendants',
    description:
      "Compléments, soins visage et corps, bien-être, livres : nos guides d’achat indépendants et les bons plans du moment, choisis avec une méthode publique.",
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
// Rubriques masquées au lancement (pages, menus et liens retirés). Les articles sont rangés dans archives/<rubrique>/.
// Pour en rouvrir une : la retirer de cette liste et remettre ses fichiers dans src/content/articles/.
export const HIDDEN_CATEGORIES: CategoryKey[] = ['sante'];
export const CATEGORY_KEYS = (Object.keys(CATEGORIES) as CategoryKey[]).filter((k) => !HIDDEN_CATEGORIES.includes(k));

// L'indice de preuve : la signature éditoriale du média.
export const EVIDENCE = {
  5: { label: 'Prouvé', text: 'Méta-analyses ou consensus des autorités de santé.' },
  4: { label: 'Solide', text: 'Plusieurs essais cliniques de bonne qualité, résultats concordants.' },
  3: { label: 'Prometteur', text: 'Quelques essais humains encourageants, mais petits ou peu nombreux.' },
  2: { label: 'Fragile', text: 'Études sur l’animal, in vitro, ou essais humains de faible qualité.' },
  1: { label: 'Non démontré', text: 'Aucune étude sérieuse, ou des études qui ne montrent rien.' },
} as const;

export type EvidenceLevel = keyof typeof EVIDENCE;
