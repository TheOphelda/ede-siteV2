import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { Droplets, Recycle, Leaf, Users, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/decouvrir")({
  head: () => ({
    meta: [
      { title: "Découvrir EDE — Nos métiers" },
      { name: "description", content: "Eau, assainissement, environnement, socio-économie : les quatre piliers du Cabinet EDE." },
      { property: "og:title", content: "Découvrir EDE — Nos métiers" },
      { property: "og:description", content: "Quatre domaines d'expertise au service du développement durable africain." },
    ],
  }),
  component: Decouvrir,
});

const domains = [
  { icon: Droplets, title: "Eau", gradient: "gradient-teal", lead: "Hydraulique urbaine et villageoise, ressources en eau, qualité.", services: ["Études hydrologiques et hydrogéologiques", "Conception de réseaux d'AEP", "Stations de traitement", "Audits et diagnostics", "Forages et stations de pompage"] },
  { icon: Recycle, title: "Assainissement", gradient: "gradient-navy", lead: "Eaux usées, eaux pluviales, assainissement autonome et collectif.", services: ["Schémas directeurs d'assainissement", "Stations de traitement des eaux usées", "Réseaux de collecte", "Gestion des boues de vidange", "Drainage urbain"] },
  { icon: Leaf, title: "Environnement", gradient: "gradient-forest", lead: "Évaluations, normes, gestion des déchets et changement climatique.", services: ["Études d'impact environnemental et social", "Audits environnementaux", "Plans de gestion environnementale", "Gestion des déchets solides", "Adaptation au changement climatique"] },
  { icon: Users, title: "Socio-Économie", gradient: "gradient-amber", lead: "Communautés, hygiène, gouvernance, renforcement de capacités.", services: ["Études socio-économiques", "Promotion de l'hygiène et IEC", "Renforcement de capacités", "Gestion communautaire", "Études tarifaires et commerciales"] },
];

function Decouvrir() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Découvrir EDE" title="Quatre métiers, une expertise intégrée." subtitle="De l'étude à la mise en service, nous couvrons l'ensemble de la chaîne de valeur de l'ingénierie." />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {domains.map((d, i) => {
            const I = d.icon;
            return (
              <motion.article
                key={d.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-[1fr_2fr] gap-0 rounded-2xl overflow-hidden border border-border"
              >
                <div className={`${d.gradient} text-white p-10 md:p-12 relative overflow-hidden flex flex-col justify-between`}>
                  <div className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-white/10" />
                  <div className="relative">
                    <div className="text-xs uppercase tracking-wider opacity-80 mb-2">0{i + 1} / 04</div>
                    <I className="w-12 h-12 mb-5" />
                    <h2 className="text-4xl font-black tracking-tighter">{d.title}</h2>
                    <p className="mt-3 text-sm opacity-85 leading-relaxed">{d.lead}</p>
                  </div>
                </div>
                <div className="p-10 md:p-12 bg-white">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-5">Nos prestations</div>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {d.services.map((s) => (
                      <li key={s} className="flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-forest mt-2 flex-shrink-0" />
                        <span className="text-foreground/80">{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/projets" className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-navy hover:text-forest transition">
                    Voir les projets {d.title.toLowerCase()} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
