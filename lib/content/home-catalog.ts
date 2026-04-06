/**
 * Catalogue marketing officiel (prix et niveaux — prompt maître UltraJobs).
 * Ne pas confondre avec des données de démonstration : ces valeurs sont la référence produit.
 */

export type BootcampProgram = {
  id: string;
  title: string;
  level: string;
  price: string;
  tags: string[];
  description: string;
  duration: string;
};

export type HubPlan = {
  name: string;
  monthly: string;
  yearly: string;
  popular?: boolean;
  benefits: string[];
  roles: string[];
};

export const BOOTCAMP_PROGRAMS: BootcampProgram[] = [
  {
    id: "ecosystem",
    title: "Ecosystem",
    level: "Foundation",
    price: "285 000 FCFA",
    tags: ["Digital", "IA", "Awareness"],
    description:
      "Comprendre l’environnement digital, les opportunités business et les fondamentaux stratégiques.",
    duration: "4 à 6 semaines",
  },
  {
    id: "applications",
    title: "Applications",
    level: "Software",
    price: "Sur devis",
    tags: ["Outils", "Automatisation", "Business"],
    description:
      "Maîtriser les logiciels essentiels du marché international pour gagner en productivité et en impact.",
    duration: "Selon programme",
  },
  {
    id: "specialist",
    title: "Specialist",
    level: "Professional",
    price: "385 000 FCFA",
    tags: ["Expertise", "Métier", "Certification"],
    description:
      "Développer une expertise métier monétisable à haute valeur ajoutée.",
    duration: "6 à 8 semaines",
  },
  {
    id: "manager",
    title: "Manager",
    level: "Advanced",
    price: "585 000 FCFA",
    tags: ["Pilotage", "Leadership", "Projets"],
    description:
      "Piloter des projets complexes, coordonner des équipes et structurer la croissance.",
    duration: "8 à 10 semaines",
  },
  {
    id: "visionpreneur",
    title: "Visionpreneur",
    level: "Executive",
    price: "850 000 FCFA",
    tags: ["Vision", "Stratégie", "Influence"],
    description:
      "Renforcer son leadership, sa capacité de direction et sa vision internationale.",
    duration: "Sur sélection",
  },
];

export const HUB_PLANS: HubPlan[] = [
  {
    name: "Hub Specialist",
    monthly: "38 250 FCFA / mois",
    yearly: "390 150 FCFA / an",
    benefits: [
      "Accès à 2 bootcamps",
      "Commission sur closing : 8 %",
      "Opportunités business",
    ],
    roles: ["Business Developer", "Trainer", "Consultant"],
  },
  {
    name: "Hub Manager",
    monthly: "63 250 FCFA / mois",
    yearly: "645 150 FCFA / an",
    popular: true,
    benefits: [
      "Accès à 2 bootcamps",
      "Commission sur closing : 10 %",
      "Missions à forte valeur",
    ],
    roles: ["Project Manager", "Coach", "Mentor"],
  },
  {
    name: "Hub Visionpreneur",
    monthly: "55 250 FCFA / mois",
    yearly: "563 550 FCFA / an",
    benefits: [
      "Accès à 2 bootcamps",
      "Commission sur closing : 15 %",
      "Rôles stratégiques internationaux",
    ],
    roles: ["Strategic Advisor", "Board Member", "Leader"],
  },
];
