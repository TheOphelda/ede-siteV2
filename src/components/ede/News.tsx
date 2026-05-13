import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const articles = [
  {
    tag: "Événement",
    date: "Mars 2025",
    title: "Forum & Congrès AFWASA – Yaoundé",
    excerpt: "Le Cabinet EDE était présent au congrès annuel de l'African Water and Sanitation Association à Yaoundé, où nos experts ont animé plusieurs panels sur l'assainissement urbain.",
    gradient: "gradient-navy",
  },
  {
    tag: "Anniversaire",
    date: "Février 2025",
    title: "Célébration des 25 ans du Cabinet EDE International",
    excerpt: "Vingt-cinq années au service du développement panafricain. Retour en images sur la soirée qui a réuni partenaires, clients et collaborateurs à Dakar.",
    gradient: "gradient-forest",
  },
  {
    tag: "Certification",
    date: "Janvier 2025",
    title: "Renouvellement des certifications ISO 9001:2015 et ISO 14001:2015",
    excerpt: "Au terme d'un audit de surveillance approfondi, EDE confirme son engagement qualité et environnemental pour un nouveau cycle de certification.",
    gradient: "gradient-teal",
  },
];

export function News() {
  return (
    <section id="news" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> À la une
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy max-w-2xl leading-[1.05]">
              Actualités, projets et temps forts.
            </h2>
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-2 text-navy font-semibold hover:gap-3 transition-all">
            Toutes les actualités <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer rounded-xl overflow-hidden border border-border bg-white hover:shadow-elevated transition-all"
            >
              <div className={`relative h-52 ${a.gradient} overflow-hidden`}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 rounded-full text-[10px] uppercase tracking-wider font-bold text-navy">
                  {a.tag}
                </div>
                <div className="absolute bottom-4 left-4 text-white/90 text-xs flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> {a.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy leading-snug mb-3 group-hover:text-forest transition">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                  {a.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-3 transition-all">
                  Lire la suite <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
