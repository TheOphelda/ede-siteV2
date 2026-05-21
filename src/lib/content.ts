/** Contenu aligné sur https://www.cabinetede.com */

export const images = {
  hero: "/images/stock/hero.jpg",
  sanitation: "/images/stock/sanitation.jpg",
  waterCommunity: "/images/stock/water-community.jpg",
  environment: "/images/stock/environment.jpg",
  engineering: "/images/stock/engineering.jpg",
  partners: "/images/stock/partners.jpg",
  clients: "/images/stock/clients.jpg",
  conference: "/images/stock/conference.jpg",
  certification: "/images/stock/certification.jpg",
  teamAfrica: "/images/stock/team-africa.jpg",
  treatmentPlant: "/images/stock/treatment-plant.jpg",
  africaLandscape: "/images/stock/africa-landscape.jpg",
  logo: "/logo.png",
};

export type HeroSlide = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  gradient: string;
  tag: string;
};

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "EDE c'est",
    title: "L'Assainissement",
    subtitle: "Pour des solutions d'assainissement durable",
    image: images.sanitation,
    gradient: "gradient-navy",
    tag: "01 / Assainissement",
  },
  {
    eyebrow: "EDE c'est aussi",
    title: "L'Environnement",
    subtitle: "Pour l'application des normes",
    image: images.environment,
    gradient: "gradient-forest",
    tag: "02 / Environnement",
  },
  {
    eyebrow: "EDE c'est aussi",
    title: "L'eau",
    subtitle: "Pour des services accessibles à tous",
    image: images.hero,
    gradient: "gradient-teal",
    tag: "03 / Eau",
  },
  {
    eyebrow: "EDE c'est aussi",
    title: "La Socio-Économie",
    subtitle: "Pour la promotion de l'hygiène",
    image: images.waterCommunity,
    gradient: "gradient-amber",
    tag: "04 / Socio-économie",
  },
];

export const aboutBody = [
  "En Afrique subsaharienne, la majeure partie des populations urbaines et rurales gèrent elles-mêmes l'hygiène de leur milieu.",
  "C'est dans ce contexte que le cabinet EDE, société panafricaine d'ingénierie conseils installée à Dakar, au Sénégal depuis 2001, a pour objectifs de concevoir, exécuter et mettre en place des stratégies, politiques et solutions techniques répondant aux exigences des Objectifs de Développement Durable.",
  "Les projets confiés à EDE sont généralement exécutés par une équipe pluridisciplinaire pour répondre à la fois aux besoins de développement des infrastructures d'eau et d'assainissement et des services en adéquation avec les engagements internationaux.",
];

export const stats = [
  { label: "Année de création", value: 2001 },
  { label: "Projets réalisés", value: 300, prefix: "+" },
  { label: "Collaborateurs", value: 50 },
  { label: "Pays", value: 25 },
  { label: "Prestataires", value: 80, prefix: "+" },
  { label: "Partenaires", value: 150, prefix: "+" },
  { label: "Clients", value: 130 },
  { label: "Certifications ISO 9001 & 14001", value: 2 },
];

export const discoverCards = [
  {
    title: "Notre cœur de métier",
    subtitle: "Une chaîne de valeur structurée",
    image: images.engineering,
    gradient: "gradient-navy",
    body: "Nous couvrons l'intégralité du cycle projet : diagnostic et études de faisabilité, conception technique et APD, passation des marchés, contrôle et supervision des travaux, accompagnement institutionnel et renforcement de capacités.",
    bullets: [
      "Études techniques et faisabilité",
      "Maîtrise d'œuvre et contrôle travaux",
      "Assistance à maîtrise d'ouvrage",
      "Évaluation environnementale et sociale",
      "Renforcement de capacités",
    ],
  },
  {
    title: "Nos partenaires",
    subtitle: "Ces institutions nous font confiance",
    image: images.partners,
    gradient: "gradient-forest",
    body: "Nous travaillons aux côtés des grandes institutions de financement du développement, des agences de coopération bilatérale et des organisations multilatérales.",
    bullets: [
      "Banque Mondiale",
      "Banque Africaine de Développement",
      "Union Européenne",
      "AFD – Agence Française de Développement",
      "BID, BOAD, KfW, JICA, USAID",
    ],
  },
  {
    title: "Nos clients",
    subtitle: "Ces organisations ont choisi EDE",
    image: images.clients,
    gradient: "gradient-teal",
    body: "Ministères, sociétés nationales d'eau et d'assainissement, collectivités locales, ONG et opérateurs privés partagent l'exigence d'une expertise rigoureuse.",
    bullets: [
      "Ministères de l'Eau et de l'Assainissement",
      "Sociétés nationales (SONES, ONAS, SDE…)",
      "Collectivités et agences municipales",
      "ONG internationales et locales",
      "Opérateurs privés du secteur",
    ],
  },
];

export const pillars = [
  {
    title: "Eau",
    desc: "Pour des services accessibles à tous — infrastructures et gouvernance locale.",
    image: images.hero,
    gradient: "gradient-teal",
  },
  {
    title: "Assainissement",
    desc: "Pour des solutions durables — assainissement inclusif et gestion des boues.",
    image: images.sanitation,
    gradient: "gradient-navy",
  },
  {
    title: "Environnement",
    desc: "Pour l'application des normes — études d'impact et suivi écologique.",
    image: images.environment,
    gradient: "gradient-forest",
  },
  {
    title: "Socio-économie",
    desc: "Pour la promotion de l'hygiène — IEC et viabilité des services.",
    image: images.waterCommunity,
    gradient: "gradient-amber",
  },
];

export const socialLinks = {
  twitter: "https://twitter.com/CabinetEDE",
  facebook: "https://www.facebook.com/cabinetedeinternationalsa/",
  instagram: "https://www.instagram.com/cabinetedeinternational/",
  linkedin: "https://www.linkedin.com/company/cabinet-ede-international",
  youtube: "https://www.youtube.com/channel/UCBMHvOkBapYZykctNrnsmHA",
};

export const footerQuickLinks = [
  { label: "Qui sommes-nous", to: "/qui-sommes-nous" as const },
  { label: "Notre expertise", to: "/expertises" as const },
  { label: "Nos projets phares", to: "/projets" as const },
  { label: "Nos programmes", to: "/programmes" as const },
  { label: "Actualités", to: "/actualites" as const },
];
