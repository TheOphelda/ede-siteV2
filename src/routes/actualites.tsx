import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités — Cabinet EDE International" },
      { name: "description", content: "Toutes les actualités du Cabinet EDE : événements, projets, certifications." },
      { property: "og:title", content: "Actualités — Cabinet EDE" },
      { property: "og:description", content: "Suivez l'actualité du Cabinet EDE International." },
    ],
  }),
  component: Actualites,
});

const items = [
  { tag: "Événement", date: "12 mars 2025", title: "Forum & Congrès AFWASA – Yaoundé", excerpt: "Le Cabinet EDE était présent au congrès annuel de l'African Water and Sanitation Association à Yaoundé.", gradient: "gradient-navy" },
  { tag: "Anniversaire", date: "8 février 2025", title: "Célébration des 25 ans du Cabinet EDE International", excerpt: "Vingt-cinq années au service du développement panafricain. Retour sur la soirée à Dakar.", gradient: "gradient-forest" },
  { tag: "Certification", date: "15 janvier 2025", title: "Renouvellement ISO 9001:2015 et ISO 14001:2015", excerpt: "EDE confirme son engagement qualité et environnemental pour un nouveau cycle.", gradient: "gradient-teal" },
  { tag: "Recrutement", date: "22 décembre 2024", title: "EDE recrute : 12 postes ouverts en 2025", excerpt: "Ingénieurs hydrauliciens, environnementalistes, socio-économistes : rejoignez notre équipe.", gradient: "gradient-amber" },
  { tag: "Projet", date: "5 décembre 2024", title: "Lancement du programme AEP régions Sud", excerpt: "Démarrage officiel du programme d'alimentation en eau potable dans le sud du Sénégal.", gradient: "gradient-teal" },
  { tag: "Publication", date: "18 novembre 2024", title: "Note de cadrage : assainissement urbain en Afrique", excerpt: "Notre nouvelle note technique sur les défis de l'assainissement dans les villes africaines.", gradient: "gradient-navy" },
];

function Actualites() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Actualités" title="L'actualité du Cabinet EDE." subtitle="Événements, projets, certifications et publications." />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((a, i) => (
              <motion.article
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="group cursor-pointer rounded-xl overflow-hidden border border-border bg-white hover:shadow-elevated transition-all"
              >
                <div className={`relative h-52 ${a.gradient}`}>
                  <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 rounded-full text-[10px] uppercase tracking-wider font-bold text-navy">{a.tag}</div>
                  <div className="absolute bottom-4 left-4 text-white/90 text-xs flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {a.date}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy leading-snug mb-3 group-hover:text-forest transition">{a.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">{a.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-3 transition-all">Lire la suite <ArrowRight className="w-4 h-4" /></span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
