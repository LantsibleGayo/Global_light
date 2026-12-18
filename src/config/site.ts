export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  href?: string;
};

export type Value = {
  title: string;
  description: string;
};

export type Cta = {
  label: string;
  href: string;
  external?: boolean;
};

export type FormationIcon = "calendar" | "helmet" | "people" | "certificate";

export type FormationHighlight = {
  icon: FormationIcon;
  label: string;
  lead?: string;
};

export type Formation = {
  title: string;
  highlights: FormationHighlight[];
  programme: string[];
  cta: string;
  href: string;
};

const PHONE_PRIMARY = "+22873205201";
const PHONE_SECONDARY = "+22873205200";
const WHATSAPP_NUMBER = PHONE_PRIMARY;
const WHATSAPP_MESSAGE =
  "Bonjour, je souhaite un devis pour mon projet.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const FORMATION_WHATSAPP_MESSAGE =
  "Bonjour, je souhaite des informations sur la formation en génie civil.";
const FORMATION_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(FORMATION_WHATSAPP_MESSAGE)}`;

export const site = {
  name: "Bright Global Structure Engineering SARL",
  shortName: "BG Structure Engineering",
  initials: "BG",
  tagline: "Construire aujourd'hui, bâtir demain.",
  sectionKickers: {
    services: "Planche 01 · Services",
    realisations: "Planche 02 · Réalisations",
    formation: "Planche 03 · Formation",
    contact: "Planche 04 · Contact",
  },
  description:
    "BG Structure Engineering, bureau d'études en structures et génie civil à Lomé : conception, suivi de chantier, contrôle et formation. Fiabilité et durabilité.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "fr_TG",
  phones: [PHONE_PRIMARY, PHONE_SECONDARY],
  whatsapp: WHATSAPP_NUMBER,
  whatsappUrl: WHATSAPP_URL,
  email: "bgstructureengineering@gmail.com",
  address: {
    city: "Lomé",
    country: "Togo",
    display: "Lomé, Djagblé",
  },
  location: {
    label: "Lomé, Djagblé",
    lat: 6.255223,
    lng: 1.290138,
    confirmed: true,
  },
  // À CONFIRMER : horaires d'ouverture (ex. "Mo-Fr 08:00-17:00").
  openingHours: "",
  // À CONFIRMER : renseigner l'URL de la page Facebook pour le sameAs JSON-LD.
  social: {
    facebook: "",
  },
  whatsappMessage: WHATSAPP_MESSAGE,
  hero: {
    title: "Un bâtiment solide commence par une bonne étude.",
    titleHighlight: "bonne étude",
    primaryCta: {
      label: "Parler à un ingénieur",
      href: "/contact#devis",
    } satisfies Cta,
    secondaryCta: {
      label: "Écrire sur WhatsApp",
      href: WHATSAPP_URL,
      external: true,
    } satisfies Cta,
    // À CONFIRMER : libellés provisoires de la bande de réassurance.
    proofs: [
      "Études & plans",
      "Suivi de chantier",
      "Lomé, Djagblé",
    ],
  },
  services: [
    {
      slug: "construction-renovation",
      title: "Construction & Rénovation",
      summary: "Gros œuvre, génie civil et sous-traitance BTP",
    },
    {
      slug: "etudes-plans",
      title: "Études & Plans",
      summary: "Études techniques, métrés, plans architecturaux et structurels",
    },
    {
      slug: "suivi-controle",
      title: "Suivi & Contrôle",
      summary: "Suivi et contrôle des travaux",
    },
    {
      slug: "diagnostic-pathologies",
      title: "Diagnostic & Pathologies",
      summary: "Diagnostic des bâtiments et de leurs désordres",
    },
    {
      slug: "revetements-sols",
      title: "Revêtements de sols",
      summary: "Résine époxy, sols autonivelants, industriels, protection et finition",
    },
    {
      slug: "etancheite",
      title: "Étanchéité",
      summary: "Toitures, terrasses, dalles, réservoirs et infiltrations d'eau",
    },
  ] satisfies Service[],
  formation: {
    title: "Formation en génie civil",
    highlights: [
      { icon: "calendar", lead: "2 ans", label: "de formation" },
      { icon: "helmet", label: "Formateurs du BTP" },
      { icon: "people", label: "Petits groupes" },
      { icon: "certificate", label: "Attestation de fin de cycle" },
    ],
    programme: [
      "Métiers du BTP et lecture d'un projet",
      "Plans, matériaux et fondations",
      "Structure : poteaux, poutres, dalles",
      "Métré et estimation des coûts",
      "Organisation, sécurité et qualité du chantier",
      "Suivi des délais et du budget",
      "Visite de chantier et exercices pratiques",
      "Apprentissage des outils et logiciels du métier",
    ],
    cta: "S'inscrire à la formation",
    href: FORMATION_WHATSAPP_URL,
  } satisfies Formation,
  values: [
    {
      title: "Rigueur technique",
      description:
        "Chaque étude est vérifiée, justifiée et conforme aux normes applicables.",
    },
    {
      title: "Sécurité",
      description:
        "La stabilité et la durabilité des ouvrages guident toutes nos décisions.",
    },
    {
      title: "Transparence",
      description:
        "Des livrables clairs, un budget maîtrisé et une communication continue.",
    },
    {
      title: "Proximité",
      description:
        "Un accompagnement de terrain, au plus près des réalités locales du Togo.",
    },
  ] satisfies Value[],
  navigation: [
    { label: "Accueil",      href: "#accueil" },
    { label: "Services",     href: "#services" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Formation",    href: "#formation" },
    { label: "Contact",      href: "#contact" },
  ] satisfies NavItem[],
} as const;

export type Site = typeof site;

