import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Briefcase, Handshake, Users } from "lucide-react";

const cards = [
  {
    icon: Briefcase,
    title: "Notre cœur de métier",
    subtitle: "Une chaîne de valeur structurée",
    gradient: "gradient-navy",
    body: "Nous couvrons l'intégralité du cycle projet : diagnostic et études de faisabilité, conception technique et APD, passation des marchés, contrôle et supervision des travaux, accompagnement institutionnel et renforcement de capacités. Cette approche intégrée garantit la cohérence et la qualité des livrables à chaque étape.",
    bullets: ["Études techniques et faisabilité", "Maîtrise d'œuvre et contrôle travaux", "Assistance à maîtrise d'ouvrage", "Évaluation environnementale et sociale", "Renforcement de capacités"],
  },
  {
    icon: Handshake,
    title: "Nos partenaires",
    subtitle: "Ces institutions nous font confiance",
    gradient: "gradient-forest",
    body: "Nous travaillons aux côtés des grandes institutions de financement du développement, des agences de coopération bilatérale et des organisations multilatérales pour transformer leurs ambitions en projets opérationnels.",
    bullets: ["Banque Mondiale", "Banque Africaine de Développement", "Union Européenne", "AFD – Agence Française de Développement", "BID, BOAD, KfW, JICA, USAID"],
  },
  {
    icon: Users,
    title: "Nos clients",
    subtitle: "Ces organisations ont choisi EDE",
    gradient: "gradient-teal",
    body: "Ministères, sociétés nationales d'eau et d'assainissement, collectivités locales, ONG et opérateurs privés : nos clients partagent l'exigence d'une expertise rigoureuse et d'un engagement de long terme.",
    bullets: ["Ministères en charge de l'Eau et de l'Assainissement", "Sociétés nationales (SONES, ONAS, SDE...)", "Agences municipales et collectivités", "ONG internationales et locales", "Opérateurs privés du secteur"],
  },
];

export function ExpandCards() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
            <span className="w-8 h-px bg-forest" /> Découvrir EDE <span className="w-8 h-px bg-forest" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy leading-[1.05]">
            Métier, partenaires, clients.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.button
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setOpen(i)}
                className={`group relative text-left p-8 rounded-xl ${c.gradient} text-white overflow-hidden h-72 flex flex-col justify-between hover:shadow-elevated transition-shadow`}
              >
                <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-500" />
                <div>
                  <Icon className="w-9 h-9 mb-4 opacity-90" />
                  <div className="text-xs uppercase tracking-wider opacity-80">{c.subtitle}</div>
                  <h3 className="text-2xl font-black tracking-tight mt-2 leading-tight">{c.title}</h3>
                </div>
                <div className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold">
                  <span className="w-9 h-9 rounded-full bg-white/15 grid place-items-center group-hover:bg-white group-hover:text-navy transition">
                    <Plus className="w-4 h-4" />
                  </span>
                  En savoir plus
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
              className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-x-4 md:inset-x-12 top-12 bottom-12 md:top-20 md:bottom-20 max-w-5xl mx-auto bg-white rounded-2xl z-50 overflow-hidden grid md:grid-cols-2 shadow-elevated"
            >
              <div className={`${cards[open].gradient} text-white p-10 md:p-14 flex flex-col justify-between relative overflow-hidden`}>
                <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10" />
                <div className="relative">
                  {(() => { const I = cards[open].icon; return <I className="w-12 h-12 mb-6" />; })()}
                  <div className="text-xs uppercase tracking-wider opacity-80">{cards[open].subtitle}</div>
                  <h3 className="text-4xl font-black tracking-tighter mt-2 leading-tight">{cards[open].title}</h3>
                </div>
                <div className="relative text-sm opacity-80 mt-8">Cabinet EDE International · Dakar</div>
              </div>
              <div className="p-10 md:p-14 overflow-y-auto relative">
                <button onClick={() => setOpen(null)} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-border grid place-items-center transition">
                  <X className="w-4 h-4" />
                </button>
                <p className="text-foreground/80 leading-relaxed mb-6">{cards[open].body}</p>
                <ul className="space-y-3">
                  {cards[open].bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
