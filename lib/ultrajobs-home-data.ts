/**
 * Agenda annuel + catalogue formations par onglet (prix & volumes horaires).
 */

import { getIncubationAdmissionLabels } from "./incubation-data";

export type AnnualAgendaMonth = {
  id: string;
  month: string;
  periodLabel: string;
  lineA: string;
  lineB: string;
  frequency: string;
  timeLabel: string;
};

export const ANNUAL_AGENDA: AnnualAgendaMonth[] = [
  {
    id: "jan",
    month: "Janvier",
    periodLabel: "10 au 20",
    lineA: "Journée portes ouvertes — activités UltraJobs & partenaires",
    lineB: "Apéro Sip & Meet — transformation digitale & stratégie IA",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "feb",
    month: "Février",
    periodLabel: "10 au 20",
    lineA: "Rencontres d’échange — business digital & IA",
    lineB: "Networking — entrepreneuriat",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "mar",
    month: "Mars",
    periodLabel: "10 au 20",
    lineA: "Masterclass — innovations digitales & IA",
    lineB: "Apéro Sip & Meet — droit numérique",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "apr",
    month: "Avril",
    periodLabel: "10 au 20",
    lineA: "Hackathon — projets d’innovation",
    lineB: "Rencontres d’échange — nouvelles technologies",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "may",
    month: "Mai",
    periodLabel: "10 au 20",
    lineA: "Masterclass — stratégie, IA & vente",
    lineB: "Afterwork — dîner d’affaires",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "jun",
    month: "Juin",
    periodLabel: "10 au 20",
    lineA: "Networking — entrepreneuriat",
    lineB: "Rencontres d’échange — business digital",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "jul",
    month: "Juillet",
    periodLabel: "10 au 20",
    lineA: "Hackathon — innovation & projets tech",
    lineB: "Apéro Sip & Meet — IA & transformation digitale",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "aug",
    month: "Août",
    periodLabel: "10 au 20",
    lineA: "Masterclass — digital & IA",
    lineB: "Afterwork — dîner d’affaires",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "sep",
    month: "Septembre",
    periodLabel: "10 au 20",
    lineA: "Rencontres d’échange — nouvelles technologies",
    lineB: "Networking — entrepreneurs & startups",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "oct",
    month: "Octobre",
    periodLabel: "10 au 20",
    lineA: "Hackathon — innovation",
    lineB: "Masterclass — stratégie & IA",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
  {
    id: "nov",
    month: "Novembre",
    periodLabel: "10 au 20",
    lineA: "Rencontre recherche — journée d’innovation",
    lineB: "Rencontre de fin d’année",
    frequency: "Tous les mercredis du mois (entre le 10 et le 20)",
    timeLabel: "18h à 20h",
  },
];

export type BootcampTabKey =
  | "ecosystem"
  | "applications"
  | "langues"
  | "specialist"
  | "manager"
  | "visionpreneur";

export type BootcampFormation = {
  id: string;
  name: string;
  priceLabel: string;
  hoursLabel: string;
  objectifGeneral?: string;
  objectifsSpecifiques?: string[];
  prerequis?: string[];
};

export type ApplicationFormationGroup = {
  title: string;
  emoji?: string;
  formations: BootcampFormation[];
};

function gfs(
  prefix: string,
  rows: readonly (readonly [string, string, string])[],
): BootcampFormation[] {
  return rows.map(([name, price, hours], i) => ({
    id: `${prefix}-${i}`,
    name,
    priceLabel: price === "Sur devis" ? "Sur devis" : `${price} FCFA`,
    hoursLabel: hours,
  }));
}

const ECOSYSTEM_SPEC: { name: string; price: string; hours: string }[] = [
  { name: "Écosystème E-Commerce & Vente en Ligne", price: "345 000", hours: "30h" },
  { name: "Écosystème Vente WhatsApp et Photo", price: "345 000", hours: "30h" },
  { name: "Écosystème Digital & IA", price: "345 000", hours: "30h" },
  { name: "Écosystème Marketing Digital", price: "345 000", hours: "30h" },
  { name: "Écosystème E-Commerce", price: "345 000", hours: "30h" },
  { name: "Écosystème Communication Digitale", price: "345 000", hours: "30h" },
  { name: "Écosystème E-Business", price: "345 000", hours: "30h" },
  { name: "Écosystème Cybersécurité", price: "345 000", hours: "30h" },
  { name: "Écosystème Développement d’Applications", price: "345 000", hours: "36h" },
  {
    name: "Écosystème Management de Projets Digitaux & IA",
    price: "345 000",
    hours: "30h",
  },
  { name: "Écosystème Graphisme & Design Digital", price: "345 000", hours: "30h" },
  { name: "Écosystème Droit Numérique & Éthique", price: "345 000", hours: "30h" },
  { name: "Écosystème FinTech", price: "345 000", hours: "30h" },
  { name: "Écosystème InsurTech", price: "345 000", hours: "30h" },
  { name: "Écosystème AgriTech", price: "345 000", hours: "30h" },
  { name: "Écosystème EdTech", price: "345 000", hours: "30h" },
  { name: "Écosystème HealthTech", price: "345 000", hours: "30h" },
  { name: "Écosystème PropTech", price: "345 000", hours: "30h" },
  { name: "Écosystème GreenTech", price: "345 000", hours: "30h" },
  { name: "Écosystème LogTech", price: "345 000", hours: "30h" },
  { name: "Dactylographie", price: "Sur devis", hours: "10h" },
];

export const ECOSYSTEM_FORMATIONS: BootcampFormation[] = ECOSYSTEM_SPEC.map(
  (row, i) => ({
    id: `eco-${i}`,
    name: row.name,
    priceLabel:
      row.price === "Sur devis" ? "Sur devis" : `${row.price} FCFA`,
    hoursLabel: row.hours,
  }),
);

export const APPLICATIONS_INTRO =
  "Maîtrisez les logiciels les plus demandés à l’international : automatisation, business et monétisation. Dompter l’outil, c’est conquérir le marché en ligne.";

export const BOOTCAMPS_LANGUES_INTRO =
  "Mêmes programmes et mêmes montants pour l’Anglais, l’Espagnol, le Mandarin et le Français.";

function langBusinessGroup(
  emoji: string,
  groupTitle: string,
  idPrefix: string,
  base: string,
  businessName: string,
): ApplicationFormationGroup {
  const formations: BootcampFormation[] = [
    {
      id: `${idPrefix}-0`,
      name: `${base} — Général`,
      priceLabel: "255 000 FCFA",
      hoursLabel: "48 h",
    },
    {
      id: `${idPrefix}-1`,
      name: `${base} — Général Avancé`,
      priceLabel: "255 000 FCFA",
      hoursLabel: "42 h",
    },
    {
      id: `${idPrefix}-2`,
      name: businessName,
      priceLabel: "385 000 FCFA",
      hoursLabel: "42 h",
    },
    {
      id: `${idPrefix}-3`,
      name: `${base} — Spécialité`,
      priceLabel: "390 000 FCFA",
      hoursLabel: "36 h",
    },
  ];
  return { title: groupTitle, emoji, formations };
}

/** Bootcamps Langues Business — affichés après le catalogue Ecosystem. */
export const BOOTCAMPS_LANGUES_GROUPS: ApplicationFormationGroup[] = [
  langBusinessGroup("🇬🇧", "Anglais", "lang-en", "Anglais", "Business Anglais"),
  langBusinessGroup(
    "🇪🇸",
    "Espagnol",
    "lang-es",
    "Espagnol",
    "Business Espagnol",
  ),
  langBusinessGroup(
    "🇨🇳",
    "Mandarin",
    "lang-zh",
    "Mandarin",
    "Business Mandarin",
  ),
  langBusinessGroup(
    "🇫🇷",
    "Français",
    "lang-fr",
    "Français",
    "Business Français",
  ),
];

export const APPLICATIONS_GROUPS: ApplicationFormationGroup[] = [
  {
    title: "Formulaires & enquête",
    formations: gfs("form", [
      ["Zoho Forms", "85 000", "6h"],
      ["Typeform", "85 000", "6h"],
      ["Tally", "55 000", "4h"],
      ["Jotform", "45 000", "4h"],
      ["Fillout", "45 000", "4h"],
      ["Microsoft Forms", "45 000", "4h"],
      ["Google Forms", "45 000", "4h"],
    ]),
  },
  {
    title: "Business & CRM",
    emoji: "💼",
    formations: gfs("crm", [
      ["HubSpot", "245 000", "14h"],
      ["Zoho CRM", "245 000", "14h"],
      ["Salesforce", "245 000", "14h"],
      ["Pipedrive", "245 000", "14h"],
      ["Bitrix24", "245 000", "14h"],
    ]),
  },
  {
    title: "Communication & vente",
    emoji: "💬",
    formations: gfs("com", [
      ["WhatsApp Business API", "45 000", "6h"],
      ["Slack", "45 000", "6h"],
      ["Zoom", "45 000", "6h"],
      ["Microsoft Teams", "45 000", "6h"],
      ["Google Meet", "45 000", "6h"],
    ]),
  },
  {
    title: "Paiement & finance",
    emoji: "💳",
    formations: gfs("pay", [
      ["Stripe", "245 000", "14h"],
      ["Paystack", "245 000", "12h"],
      ["Flutterwave", "245 000", "9h"],
      ["PayPal", "245 000", "9h"],
      ["Wise", "245 000", "9h"],
      ["Zoho Books", "345 000", "14h"],
    ]),
  },
  {
    title: "Création web & SaaS",
    emoji: "🌐",
    formations: gfs("web", [
      ["Webflow", "385 000", "14h"],
      ["Bubble", "485 000", "14h"],
      ["WordPress", "345 000", "14h"],
      ["Shopify", "385 000", "14h"],
      ["Wix", "345 000", "14h"],
    ]),
  },
  {
    title: "Marketing & automatisation",
    emoji: "📈",
    formations: gfs("mkt", [
      ["Mailchimp", "45 000", "12h"],
      ["Suite marketing & automation Zoho", "385 000", "16h"],
      ["ActiveCampaign", "45 000", "14h"],
      ["HubSpot Marketing", "45 000", "12h"],
      ["Brevo (Sendinblue)", "45 000", "10h"],
      ["Waalaxy", "45 000", "14h"],
      ["Autres outils majeurs du marché", "Sur devis", "—"],
    ]),
  },
  {
    title: "IA & automatisation",
    emoji: "🤖",
    formations: gfs("ia", [
      ["IA générative (ChatGPT, Claude, etc.)", "345 000", "44h"],
      ["Zapier", "145 000", "12h"],
      ["Make (Integromat)", "145 000", "12h"],
      ["n8n", "345 000", "16h"],
      ["Notion AI", "45 000", "14h"],
      ["Cursor", "245 000", "14h"],
      ["Autres solutions d’orchestration & IA", "Sur devis", "—"],
    ]),
  },
  {
    title: "Gestion & productivité",
    emoji: "🧠",
    formations: gfs("gest", [
      ["Notion", "345 000", "18h"],
      ["ClickUp", "345 000", "12h"],
      ["Monday.com", "345 000", "16h"],
      ["Asana", "345 000", "12h"],
      ["Trello", "345 000", "18h"],
      ["Autres outils de gestion de projet", "Sur devis", "—"],
    ]),
  },
  {
    title: "Bureautique (très important)",
    emoji: "🖥️",
    formations: gfs("bur", [
      ["Microsoft Excel & intégration IA", "20 000", "16h"],
      ["Microsoft Word & intégration IA", "20 000", "12h"],
      ["Microsoft PowerPoint & intégration IA", "15 000", "14h"],
      ["Google Docs", "25 000", "12h"],
      ["Google Sheets", "25 000", "12h"],
      ["Autres environnements bureautiques", "Sur devis", "—"],
    ]),
  },
];

const SPECIALIST_NAMES = [
  "Marketing digital & stratégie IA",
  "Marketing des IA",
  "E-commerce & stratégie IA",
  "Communication digitale & stratégie IA",
  "Design & graphisme",
  "UX / UI & produit numérique",
  "Développement de site web",
  "Développement d’applications mobiles",
  "Cloud & DevOps",
  "Data & analyse",
  "FinTech",
  "Cybersécurité",
  "Intelligence artificielle",
] as const;

export const SPECIALIST_FORMATIONS: BootcampFormation[] = SPECIALIST_NAMES.map(
  (name, i) => ({
    id: `sp-${i}`,
    name,
    priceLabel: "345 000 FCFA",
    hoursLabel: "44h",
  }),
);

SPECIALIST_FORMATIONS.push({
  id: `sp-${SPECIALIST_NAMES.length}`,
  name: "Droit du numérique & IA",
  priceLabel: "345 000 FCFA",
  hoursLabel: "30h",
});

const MANAGER_SPEC: { name: string }[] = [
  { name: "Management du marketing digital & des IA" },
  { name: "Management de la communication digitale & stratégie IA" },
  { name: "Management du développement technologique & innovation" },
  { name: "Management du graphisme & design" },
  { name: "Management du droit numérique & conformité" },
  { name: "Management du développement d’applications" },
  { name: "Management des technologies sectorielles" },
  { name: "Management FinTech" },
  { name: "Management InsurTech" },
  { name: "Management AgriTech" },
  { name: "Management EdTech" },
  { name: "Management HealthTech" },
  { name: "Management PropTech" },
  { name: "Management GreenTech" },
  { name: "Management LogTech" },
  { name: "Management Hydrolite" },
];

const MANAGER_HOURS = [
  "42h",
  "38h",
  "52h",
  "44h",
  "36h",
  "52h",
  "50h",
  "45h",
  "44h",
  "44h",
  "50h",
  "44h",
  "44h",
  "44h",
  "44h",
  "44h",
];

export const MANAGER_FORMATIONS: BootcampFormation[] = MANAGER_SPEC.map(
  (row, i) => ({
    id: `mg-${i}`,
    name: row.name,
    priceLabel: "545 000 FCFA",
    hoursLabel: MANAGER_HOURS[i] ?? "44h",
  }),
);

const VISION_SPEC: { name: string; price: string; hours: string }[] = [
  {
    name: "Management & pilotage de la transformation digitale & stratégie IA",
    price: "845 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage du digital, e-business & stratégie IA",
    price: "845 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage cybersécurité & conformité",
    price: "850 000",
    hours: "50h",
  },
  {
    name: "Management & pilotage data & intelligence artificielle",
    price: "845 000",
    hours: "40h",
  },
  {
    name: "Management & pilotage FinTech & InsurTech",
    price: "1 245 000",
    hours: "60h",
  },
  {
    name: "Management & pilotage AgriTech",
    price: "850 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage EdTech",
    price: "850 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage HealthTech",
    price: "850 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage PropTech",
    price: "850 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage GreenTech",
    price: "850 000",
    hours: "44h",
  },
  {
    name: "Management & pilotage des disruptions sectorielles",
    price: "850 000",
    hours: "44h",
  },
];

export const VISIONPRENEUR_FORMATIONS: BootcampFormation[] = VISION_SPEC.map(
  (row, i) => ({
    id: `vp-${i}`,
    name: row.name,
    priceLabel: `${row.price} FCFA`,
    hoursLabel: row.hours,
  }),
);

export const BOOTCAMP_LEVEL_HEADERS: Record<
  BootcampTabKey,
  { title: string; rangeLabel: string }
> = {
  ecosystem: {
    title: "Ecosystem — vision & environnement digital",
    rangeLabel: "Modules à partir de 345 000 FCFA (30 h / 36 h selon filière)",
  },
  applications: {
    title: "Applications & logiciels",
    rangeLabel: "Tarification au module — voir chaque formation",
  },
  langues: {
    title: "Bootcamps Langues Business",
    rangeLabel:
      "Anglais, espagnol, mandarin, français — mêmes parcours et tarifs par langue",
  },
  specialist: {
    title: "Specialist — expertise métier",
    rangeLabel: "345 000 FCFA — 44 h par filière",
  },
  manager: {
    title: "Manager — pilotage, business & recherche",
    rangeLabel: "Référence palier 585 000 FCFA — modules à 545 000 FCFA",
  },
  visionpreneur: {
    title: "Visionpreneur — management, pilotage & administration",
    rangeLabel: "De 845 000 à 1 245 000 FCFA selon filière",
  },
};

export const STANDARD_FORMAT_OPTIONS = [
  "En ligne (live)",
  "Présentiel premium",
  "Hybride",
  "VIP",
  "Équipe / cohorte dédiée",
] as const;

export const STANDARD_HORAIRE_OPTIONS = [
  "Matin : 09h – 12h",
  "Après-midi : 13h – 15h",
  "Journée complète : 09h – 15h",
  "Soir : 18h – 21h",
] as const;

export type ProgrammeModalDetails = {
  objectifGeneral: string;
  objectifsSpecifiques: string[];
  prerequis: string[];
  formats: readonly string[];
  horaires: readonly string[];
};

export function getProgrammeDetails(
  level: BootcampTabKey,
  formation: BootcampFormation,
): ProgrammeModalDetails {
  const levelTitle = BOOTCAMP_LEVEL_HEADERS[level].title;
  const objectifGeneral =
    formation.objectifGeneral ??
    `Ce programme « ${formation.name} » s’inscrit dans le parcours ${levelTitle}. L’objectif est de vous rendre autonome sur les usages professionnels critiques du domaine, avec des livrables actionnables et une montée en compétence mesurable.`;

  const objectifsSpecifiques =
    formation.objectifsSpecifiques ?? [
      "Maîtriser les concepts fondamentaux, le vocabulaire métier et les cas d’usage à forte valeur.",
      "Mettre en œuvre des exercices pratiques et des mises en situation alignées sur les attentes des entreprises.",
      "Construire un plan d’actions personnalisé pour déployer les acquis dans votre contexte professionnel.",
    ];

  const prerequis =
    formation.prerequis ?? [
      "Bonnes bases numériques (bureautique, messagerie, visioconférence).",
      "Disponibilité pour les travaux guidés entre les sessions.",
      "Motivation pour progresser sur un rythme exigeant type bootcamp.",
    ];

  return {
    objectifGeneral,
    objectifsSpecifiques,
    prerequis,
    formats: STANDARD_FORMAT_OPTIONS,
    horaires: STANDARD_HORAIRE_OPTIONS,
  };
}

/** Libellés du select « Bootcamp » pour les demandes liées aux Langues Business uniquement. */
export function getAdmissionLanguesBootcampLabels(): string[] {
  const out: string[] = [];
  BOOTCAMPS_LANGUES_GROUPS.forEach((g) => {
    g.formations.forEach((f) => {
      out.push(`Langues — ${g.title} — ${f.name}`);
    });
  });
  return out;
}

export function getAdmissionBootcampLabels(): string[] {
  const out: string[] = [];
  const push = (level: string, f: BootcampFormation): void => {
    out.push(`${level} — ${f.name}`);
  };
  ECOSYSTEM_FORMATIONS.forEach((f) => push("Ecosystem", f));
  APPLICATIONS_GROUPS.forEach((g) => {
    g.formations.forEach((f) => push(`Applications — ${g.title}`, f));
  });
  BOOTCAMPS_LANGUES_GROUPS.forEach((g) => {
    g.formations.forEach((f) => push(`Langues — ${g.title}`, f));
  });
  SPECIALIST_FORMATIONS.forEach((f) => push("Specialist", f));
  MANAGER_FORMATIONS.forEach((f) => push("Manager", f));
  VISIONPRENEUR_FORMATIONS.forEach((f) => push("Visionpreneur", f));
  getIncubationAdmissionLabels().forEach((label) => out.push(label));
  return out;
}
