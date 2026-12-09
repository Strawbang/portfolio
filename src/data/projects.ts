// Data for the /projects (and /fr/projets) page.
// These are personal builds, kept distinct from client `work`. Everything
// links OUT (product site, GitHub repos), so no detail pages are needed.

export type ProjectLang = 'en' | 'fr';

type Localized = Record<ProjectLang, string>;

export interface FeaturedProject {
  name: string;
  tagline: Localized;
  description: Localized;
  role: Localized;
  highlights: Localized[];
  status: Localized;
  stack: string[];
  href: string;          // dofollow: the marketing site (backlink target)
  cta: Localized;
}

export interface OssTool {
  name: string;
  href: string;          // GitHub repo
  desc: Localized;
  tags: string[];
  crate: string;         // main crate on crates.io
  facts: Localized;      // short, verifiable facts shown on the card
}

/** Featured product: the end-to-end, multi-surface build. */
export const featured: FeaturedProject = {
  name: 'Go Togother',
  tagline: {
    en: 'Intercity carpooling for Thailand, built end to end.',
    fr: 'Covoiturage interurbain pour la Thaïlande, construit de bout en bout.',
  },
  description: {
    en: 'Intercity carpooling built as a real product, not a demo: riders and drivers share long-distance trips between Thai cities. One TypeScript codebase powers four distinct surfaces, from the backend to a marketing site engineered for search.',
    fr: "Du covoiturage interurbain pensé comme un vrai produit, pas une démo : passagers et conducteurs partagent des trajets longue distance entre villes thaïlandaises. Une seule base TypeScript alimente quatre surfaces distinctes, du backend jusqu'à un site vitrine pensé pour le référencement.",
  },
  role: {
    en: 'Solo build: product, design, engineering and go-to-market.',
    fr: 'Réalisé en solo : produit, design, développement et go-to-market.',
  },
  highlights: [
    {
      en: 'NestJS API: authentication, ride matching and bookings.',
      fr: 'API NestJS : authentification, mise en relation et réservations.',
    },
    {
      en: 'Cross-platform React Native app for riders and drivers.',
      fr: 'App React Native cross-platform pour passagers et conducteurs.',
    },
    {
      en: 'Next.js web app for search and booking on the web.',
      fr: 'Web app Next.js pour la recherche et la réservation sur le web.',
    },
    {
      en: 'Astro marketing site, bilingual EN/Thai with programmatic SEO.',
      fr: 'Site vitrine Astro, bilingue EN/thaï avec SEO programmatique.',
    },
  ],
  status: {
    en: 'Pre-launch · waitlist open',
    fr: "Pré-lancement · liste d'attente ouverte",
  },
  stack: ['NestJS', 'React Native', 'Next.js', 'Astro', 'TypeScript', 'PostgreSQL', 'SEO'],
  href: 'https://gotogother.com',
  cta: { en: 'Visit the site', fr: 'Voir le site' },
};

/** Open source: semtree, my main project. */
export const ossOrg = {
  name: 'semtree',
  href: 'https://github.com/Strawbang/semtree',
  site: 'https://crates.io/crates/semtree',
  intro: {
    en: 'semtree is my open-source project: semantic code search for large codebases, built in Rust and running locally by default.',
    fr: "semtree est mon projet open source : une recherche sémantique de code pour les grandes bases de code, écrite en Rust et locale par défaut.",
  } as Localized,
  install: 'cargo install semtree-cli',
};

export const ossTools: OssTool[] = [
  {
    name: 'semtree',
    href: 'https://github.com/Strawbang/semtree',
    desc: {
      en: 'Semantic code search, local by default: tree-sitter parsing, on-device embeddings, hybrid vector and BM25 ranking, MCP server.',
      fr: 'Recherche sémantique de code, locale par défaut : parsing tree-sitter, embeddings sur la machine, classement hybride vecteurs et BM25, serveur MCP.',
    },
    tags: ['Rust', 'tree-sitter', 'RAG', 'MCP'],
    crate: 'semtree',
    facts: { en: 'v0.5 · 9 crates · 83 tests', fr: 'v0.5 · 9 crates · 83 tests' },
  },
];

/** Page chrome copy. */
export const projectsLabels: Record<ProjectLang, {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroTagline: string;
  productsHeading: string;
  ossHeading: string;
  ossOrgCta: string;
  siteCta: string;
  installHint: string;
  statusLabel: string;
}> = {
  en: {
    metaTitle: 'Projects | Djamel Bougouffa',
    metaDescription: 'Products and open-source tools built by Djamel Bougouffa: a full-stack carpooling marketplace and semtree, local-first semantic code search in Rust.',
    heroTitle: 'Projects',
    heroTagline: 'What I build on my own: products taken end to end, and open-source tools I ship and maintain.',
    productsHeading: 'Products',
    ossHeading: 'Open source',
    ossOrgCta: 'View semtree on GitHub',
    siteCta: 'semtree on crates.io',
    installHint: 'Install the CLI:',
    statusLabel: 'Status',
  },
  fr: {
    metaTitle: 'Projets | Djamel Bougouffa',
    metaDescription: "Produits et outils open source construits par Djamel Bougouffa : une marketplace de covoiturage full-stack et semtree, une recherche sémantique de code locale, en Rust.",
    heroTitle: 'Projets',
    heroTagline: "Ce que je construis en propre : des produits menés de bout en bout, et des outils open source que je publie et maintiens.",
    productsHeading: 'Produits',
    ossHeading: 'Open source',
    ossOrgCta: 'Voir semtree sur GitHub',
    siteCta: 'semtree sur crates.io',
    installHint: 'Installer la CLI :',
    statusLabel: 'Statut',
  },
};
