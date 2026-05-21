import { images } from "./content";

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  date?: string;
  tag?: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "forum-congres-afwasa-yaounde",
    title: "Forum & Congrès AFWASA — Yaoundé",
    tag: "Événement",
    date: "2026",
    excerpt:
      "Grâce aux données de plus de 250 projets en Afrique, EDE engage une action pour améliorer les politiques publiques d'assainissement.",
    body: [
      "Grâce à l'exploitation des données de plus de 250 projets réalisés en Afrique ces 25 dernières années, le Cabinet EDE s'engage dans une action forte dans l'objectif de contribuer à l'amélioration des politiques publiques d'assainissement.",
      "Vous êtes invité à participer au lancement de cette initiative afin de définir ensemble ses principales étapes.",
    ],
    image: images.conference,
  },
  {
    slug: "celebration-des-25-ans-du-cabinet-ede",
    title: "Célébration des 25 ans du Cabinet EDE International",
    tag: "Anniversaire",
    date: "2026",
    excerpt:
      "Au Congrès AfWASA 2026, EDE célèbre 25 ans d'engagement pour l'assainissement durable en Afrique.",
    body: [
      "À l'occasion du Congrès International AfWASA 2026, EDE International célèbre ses 25 ans d'engagement au service de l'assainissement durable en Afrique.",
      "Cette célébration sera marquée par un cocktail autour du thème : « Exploiter les données africaines pour accélérer l'accès aux services d'assainissement ».",
    ],
    image: images.teamAfrica,
  },
  {
    slug: "renouvellement-des-certifications-iso-9001-2015-et-iso-14001-2015",
    title: "Renouvellement des certifications ISO 9001 :2015 et ISO 14001 :2015",
    tag: "Certification",
    date: "2025",
    excerpt:
      "Réaffirmation de l'engagement qualité, environnement et amélioration continue.",
    body: [
      "Le Cabinet EDE International renouvelle ses certifications ISO 9001 :2015 et ISO 14001 :2015, réaffirmant son engagement en faveur de la qualité, de l'environnement et de l'amélioration continue.",
    ],
    image: images.certification,
  },
  {
    slug: "journee-mondiale-des-toilettes-2023",
    title: "Journée mondiale des toilettes 2023",
    tag: "Sensibilisation",
    date: "2023",
    excerpt: "EDE rappelle l'importance de l'accès à l'assainissement pour tous en Afrique.",
    body: [
      "À l'occasion de la Journée mondiale des toilettes, le Cabinet EDE souligne le rôle central de l'assainissement inclusif dans la réalisation des ODD.",
    ],
    image: images.sanitation,
  },
  {
    slug: "participation-au-forum-mondial-de-leau-le-24-mai-2024",
    title: "Participation au Forum mondial de l'eau — 24 mai 2024",
    tag: "Forum",
    date: "2024",
    excerpt: "EDE présente son expertise en gouvernance et financement des services WASH.",
    body: [
      "Le Cabinet EDE International participe au Forum mondial de l'eau pour partager les enseignements de ses projets en Afrique subsaharienne.",
    ],
    image: images.hero,
  },
];

export function getNewsArticle(slug: string) {
  return newsArticles.find((a) => a.slug === slug);
}
