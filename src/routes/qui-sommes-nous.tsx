import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { Award, Target, Heart, Globe } from "lucide-react";

export const Route = createFileRoute("/qui-sommes-nous")({
  head: () => ({
    meta: [
      { title: "Qui sommes-nous — Cabinet EDE International" },
      { name: "description", content: "Cabinet EDE International : 25 ans d'expertise panafricaine en eau, assainissement et environnement." },
      { property: "og:title", content: "Qui sommes-nous — Cabinet EDE" },
      { property: "og:description", content: "Histoire, valeurs et équipe du Cabinet EDE International." },
    ],
  }),
  component: QuiSommesNous,
});

const values = [
  { icon: Target, title: "Excellence", text: "Une exigence de qualité à chaque étape, certifiée ISO 9001 et 14001." },
  { icon: Heart, title: "Engagement", text: "Un engagement profond pour les populations et les territoires que nous servons." },
  { icon: Globe, title: "Ancrage local", text: "Une connaissance fine des réalités africaines, par des équipes africaines." },
  { icon: Award, title: "Innovation", text: "Des solutions techniques adaptées, durables et économiquement soutenables." },
];

const timeline = [
  { year: "2001", title: "Création à Dakar", text: "Naissance du Cabinet EDE autour d'une vocation : conjuguer ingénierie et développement." },
  { year: "2008", title: "Expansion régionale", text: "Premières missions hors du Sénégal : Mali, Guinée, Mauritanie." },
  { year: "2012", title: "Certification ISO 9001", text: "Reconnaissance internationale du système de management qualité." },
  { year: "2018", title: "Certification ISO 14001", text: "Engagement environnemental certifié, 50+ collaborateurs." },
  { year: "2025", title: "25 ans d'engagement", text: "Plus de 300 projets livrés dans 25 pays, 9,8 M$ de chiffre d'affaires." },
];

function QuiSommesNous() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Qui sommes-nous" title="Une vision panafricaine de l'ingénierie." subtitle="Depuis 2001, le Cabinet EDE International accompagne les transformations durables du continent africain." />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
                <span className="w-8 h-px bg-forest" /> Notre mission
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-navy leading-tight">
                Construire les infrastructures essentielles d'une Afrique durable.
              </h2>
            </div>
            <div className="space-y-4 text-foreground/75 leading-relaxed">
              <p>Le Cabinet EDE est un bureau d'études d'ingénierie spécialisé dans l'eau, l'assainissement, l'environnement et la socio-économie. Nous intervenons sur l'ensemble du cycle projet : études, conception, supervision et accompagnement institutionnel.</p>
              <p>Notre vocation est d'apporter des réponses techniques rigoureuses aux défis du développement panafricain, en mobilisant une expertise locale de haut niveau au service des États, bailleurs et opérateurs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> Nos valeurs <span className="w-8 h-px bg-forest" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy">Ce qui nous anime.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const I = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="p-7 rounded-xl bg-white border border-border hover:shadow-soft transition group"
                >
                  <div className="w-12 h-12 rounded-lg gradient-navy text-white grid place-items-center mb-4 group-hover:scale-110 transition">
                    <I className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-navy mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> Notre histoire
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy">25 ans, jalon par jalon.</h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-border md:-translate-x-px" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative grid md:grid-cols-2 gap-6 mb-10 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="text-3xl font-black text-forest">{t.year}</div>
                  <h3 className="text-xl font-bold text-navy mt-1">{t.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{t.text}</p>
                </div>
                <div className="hidden md:block" />
                <div className="absolute left-4 md:left-1/2 top-2 w-3 h-3 rounded-full bg-forest border-4 border-white md:-translate-x-1/2 shadow-soft" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
