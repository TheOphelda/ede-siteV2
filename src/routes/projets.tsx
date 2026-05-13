import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { MapPin, Calendar } from "lucide-react";

export const Route = createFileRoute("/projets")({
  head: () => ({
    meta: [
      { title: "Nos projets phares — Cabinet EDE" },
      { name: "description", content: "Plus de 300 projets livrés dans 25 pays africains. Découvrez notre portefeuille de référence." },
      { property: "og:title", content: "Projets phares — Cabinet EDE" },
      { property: "og:description", content: "Sélection de projets en eau, assainissement, environnement et socio-économie." },
    ],
  }),
  component: Projets,
});

const projects = [
  { title: "Programme d'AEP rurale - Régions Sud", country: "Sénégal", year: "2023-2024", domain: "Eau", client: "OFOR / Banque Mondiale", gradient: "gradient-teal", text: "Conception et supervision de 120 systèmes d'alimentation en eau potable bénéficiant à plus de 400 000 habitants." },
  { title: "Schéma directeur d'assainissement", country: "Côte d'Ivoire", year: "2022-2023", domain: "Assainissement", client: "Ministère de l'Hydraulique", gradient: "gradient-navy", text: "Élaboration du schéma directeur d'assainissement de la zone du Grand Abidjan à l'horizon 2040." },
  { title: "Étude d'impact environnemental — Barrage", country: "Mali", year: "2023", domain: "Environnement", client: "BAD", gradient: "gradient-forest", text: "EIES complète d'un barrage hydroélectrique structurant pour la sous-région." },
  { title: "Promotion de l'hygiène en milieu scolaire", country: "Burkina Faso", year: "2022-2024", domain: "Socio-Économie", client: "UNICEF", gradient: "gradient-amber", text: "Programme WASH dans 850 écoles primaires couvrant 6 régions." },
  { title: "Modernisation du réseau d'AEP urbain", country: "Cameroun", year: "2024", domain: "Eau", client: "CAMWATER / AFD", gradient: "gradient-teal", text: "Réhabilitation et extension du réseau d'eau potable de plusieurs villes secondaires." },
  { title: "Gestion intégrée des boues de vidange", country: "Madagascar", year: "2022-2023", domain: "Assainissement", client: "BID", gradient: "gradient-navy", text: "Diagnostic, conception et appui à la mise en place d'une filière de traitement des boues." },
  { title: "Audit environnemental — site minier", country: "Guinée", year: "2024", domain: "Environnement", client: "Opérateur privé", gradient: "gradient-forest", text: "Audit de conformité environnementale et plan d'action correctif d'un site d'exploitation aurifère." },
  { title: "Étude tarifaire eau et assainissement", country: "Tchad", year: "2023", domain: "Socio-Économie", client: "STE / Union Européenne", gradient: "gradient-amber", text: "Analyse de la structure tarifaire et proposition d'une grille soutenable et équitable." },
  { title: "Plan directeur eaux pluviales", country: "Niger", year: "2023-2024", domain: "Assainissement", client: "Mairie de Niamey", gradient: "gradient-navy", text: "Modélisation hydraulique et schéma de drainage urbain pour la capitale." },
];

const filters = ["Tous", "Eau", "Assainissement", "Environnement", "Socio-Économie"];

function Projets() {
  const [filter, setFilter] = useState("Tous");
  const list = filter === "Tous" ? projects : projects.filter((p) => p.domain === filter);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Nos projets phares" title="300+ projets dans 25 pays." subtitle="Une sélection représentative de nos réalisations à travers le continent." gradient="gradient-forest" />

      <section className="py-12 bg-white border-b border-border sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === f ? "bg-navy text-white" : "border border-border hover:border-navy/40"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                className="rounded-xl overflow-hidden bg-white border border-border hover:shadow-elevated transition-all group"
              >
                <div className={`relative h-44 ${p.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 rounded text-[10px] uppercase tracking-wider font-bold text-navy">
                    {p.domain}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-2">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {p.country}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {p.year}</span>
                  </div>
                  <h3 className="font-bold text-navy leading-snug group-hover:text-forest transition">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-2">{p.text}</p>
                  <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                    Client · <span className="text-foreground/80 font-medium">{p.client}</span>
                  </div>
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
