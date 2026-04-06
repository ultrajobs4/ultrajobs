const STANDARD_FORMAT_OPTIONS = [
  "En ligne (live)",
  "Présentiel premium",
  "Hybride",
  "VIP",
  "Équipe / cohorte dédiée",
] as const;

const STANDARD_HORAIRE_OPTIONS = [
  "Matin : 09h – 12h",
  "Après-midi : 13h – 15h",
  "Journée complète : 09h – 15h",
  "Soir : 18h – 21h",
] as const;

export type IncubationProgrammeDetails = {
  objectifGeneral: string;
  objectifsSpecifiques: string[];
  prerequis: string[];
  formats: readonly string[];
  horaires: readonly string[];
};

export type IncubationFormation = {
  id: string;
  name: string;
  priceLabel: string;
  hoursLabel: string;
};

export type IncubationOffer = {
  id: string;
  formation: IncubationFormation;
  levelLabel: string;
  durationLabel: string;
  tags: string[];
  short: string;
  detail: string;
  programmeDetails: IncubationProgrammeDetails;
};

function details(
  objectifGeneral: string,
  objectifsSpecifiques: string[],
  prerequis: string[],
): IncubationProgrammeDetails {
  return {
    objectifGeneral,
    objectifsSpecifiques,
    prerequis,
    formats: STANDARD_FORMAT_OPTIONS,
    horaires: STANDARD_HORAIRE_OPTIONS,
  };
}

export const INCUBATION_OFFERS: IncubationOffer[] = [
  {
    id: "entrepreneurs",
    formation: {
      id: "inc-entrepreneurs",
      name: "Espace Incubation — Entrepreneurs",
      priceLabel: "545 000 FCFA",
      hoursLabel: "60 h",
    },
    levelLabel: "Incubation",
    durationLabel: "Parcours pratique",
    tags: ["Pratique 80 %", "Levée de fonds", "Startup"],
    short:
      "Devenez entrepreneur aguerri en pratiquant à 80 %. Maîtrisez les leviers de l’entrepreneuriat.",
    detail:
      "Apprenez à lever des fonds, à obtenir un financement pour votre projet, à créer votre startup et à impacter. Investissez dans votre pays et à l’international pour conquérir le marché.",
    programmeDetails: details(
      "Transformer une idée en projet viable : méthodes, financement, exécution et impact mesurable sur le marché.",
      [
        "Structurer et valider un modèle économique avec des livrables concrets.",
        "Préparer des dossiers de levée de fonds, prêts et partenariats stratégiques.",
        "Déployer une startup avec une feuille de route opérationnelle et des indicateurs.",
        "Identifier des opportunités d’investissement local et international.",
      ],
      [
        "Motivation forte pour l’action et la pratique intensive.",
        "Projet ou idée en cours de structuration (tout stade accepté).",
        "Disponibilité pour ateliers, mentorat et travaux entre sessions.",
      ],
    ),
  },
  {
    id: "chercheurs",
    formation: {
      id: "inc-chercheurs",
      name: "Espace Incubation — Chercheurs",
      priceLabel: "445 000 FCFA",
      hoursLabel: "120 h",
    },
    levelLabel: "Recherche",
    durationLabel: "Parcours approfondi",
    tags: ["Publication", "Monétisation", "Réseau"],
    short:
      "Passez de la recherche à l’impact : visibilité nationale et internationale, monétisation du savoir-faire.",
    detail:
      "Rencontrez des élites de la recherche, apprenez à structurer vos travaux, à les valoriser et à en tirer des revenus durables.",
    programmeDetails: details(
      "Donner aux chercheurs les outils pour diffuser, protéger et monétiser la recherche tout en élargissant leur réseau académique et professionnel.",
      [
        "Cartographier les canaux de publication et de visibilité nationaux et internationaux.",
        "Mettre en place une stratégie de valorisation (brevets, partenariats, consulting).",
        "Préparer des dossiers de financement recherche et collaborations.",
        "Pitch et communication pour non-spécialistes et décideurs.",
      ],
      [
        "Expérience en recherche ou R&D (doctorant, enseignant-chercheur, ingénieur R&D).",
        "Thématique de recherche identifiable (même en amont de publication).",
        "Anglais professionnel recommandé pour l’international.",
      ],
    ),
  },
  {
    id: "concours",
    formation: {
      id: "inc-concours",
      name: "Espace Incubation — Concours",
      priceLabel: "Sur devis",
      hoursLabel: "Variable",
    },
    levelLabel: "Concours",
    durationLabel: "Accompagnement",
    tags: ["Prix", "Visibilité", "Financement"],
    short:
      "Participez aux concours nationaux et internationaux pour gagner en crédibilité et financer votre projet.",
    detail:
      "Méthodologie de candidature, préparation des dossiers, pitch et stratégie pour décrocher prix et dotations.",
    programmeDetails: details(
      "Maximiser vos chances dans les compétitions entrepreneuriales et d’innovation grâce à une préparation ciblée.",
      [
        "Sélectionner les concours alignés avec votre projet et votre stade.",
        "Construire un dossier percutant (problème, solution, traction, impact).",
        "Entraînement au pitch et simulations avec retours d’experts.",
        "Stratégie post-prix : visibilité, réseau et réinvestissement des gains.",
      ],
      [
        "Projet ou équipe en phase de structuration ou de croissance.",
        "Disponibilité pour sessions collectives et révisions de dossiers.",
        "Capacité à présenter oralement en français (anglais un plus).",
      ],
    ),
  },
  {
    id: "hackathon",
    formation: {
      id: "inc-hackathon",
      name: "Hackathons & soft skills",
      priceLabel: "50 000 FCFA",
      hoursLabel: "120 h",
    },
    levelLabel: "Hackathon",
    durationLabel: "Immersion",
    tags: ["Soft skills", "Experts", "Peer learning"],
    short:
      "Participez à nos hackathons pour gagner en expérience, recevoir des conseils d’experts et progresser avec vos pairs.",
    detail:
      "Travaillez sur des cas réels, bénéficiez d’accompagnement et d’orientations personnalisées pour monter en compétences rapidement.",
    programmeDetails: details(
      "Combiner pratique intensive, mentoring et collaboration pour accélérer vos compétences techniques et comportementales.",
      [
        "Expérimenter des formats courts type hackathon avec livrables concrets.",
        "Recevoir des retours structurés d’experts métier et produit.",
        "Développer communication, travail en équipe et gestion du temps sous pression.",
        "Construire un portfolio de mini-projets présentables à des employeurs ou investisseurs.",
      ],
      [
        "Aucun prérequis technique strict — curiosité et autonomie de base.",
        "Matériel informatique fonctionnel et connexion stable pour les sessions en ligne.",
        "Esprit d’équipe et respect des règles de collaboration.",
      ],
    ),
  },
];

export const ULTRA_LABS_OFFER: IncubationOffer = {
  id: "ultra-labs",
  formation: {
    id: "ultra-labs",
    name: "UltraLabs",
    priceLabel: "Sur devis",
    hoursLabel: "2 à 5 jours",
  },
  levelLabel: "Immersion",
  durationLabel: "2 à 5 jours",
  tags: ["Sprint", "Cas réels", "Peer learning"],
  short:
    "Sprints thématiques : innovation, growth, négociation et leadership avancé.",
  detail: "Format sprint — places limitées, cohortes denses.",
  programmeDetails: details(
    "Approfondir un thème critique en quelques jours avec une pédagogie intensive, des cas réels et des échanges entre pairs expérimentés.",
    [
      "Résoudre des cas concrets sous contrainte de temps avec mentorat.",
      "Consolider leadership, négociation ou growth selon l’édition du sprint.",
      "Sortir avec un plan d’actions immédiatement applicable.",
    ],
    [
      "Expérience professionnelle significative dans le domaine visé.",
      "Disponibilité complète sur la période du sprint.",
      "Anglais ou français selon l’édition — précisé à l’inscription.",
    ],
  ),
};

/** Libellés pour le select « Bootcamp » du formulaire d’admission */
export function getIncubationAdmissionLabels(): string[] {
  return [
    ...INCUBATION_OFFERS.map((o) => `Incubation — ${o.formation.name}`),
    `Incubation — ${ULTRA_LABS_OFFER.formation.name}`,
  ];
}
