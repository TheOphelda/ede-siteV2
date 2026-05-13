import { motion } from "framer-motion";
import { StatCard } from "./Counter";

const stats = [
  { label: "Année de création", value: 2001 },
  { label: "Projets réalisés", value: 300, prefix: "+" },
  { label: "Collaborateurs", value: 50 },
  { label: "Pays d'intervention", value: 25 },
  { label: "Prestataires", value: 80, prefix: "+" },
  { label: "Partenaires", value: 150, prefix: "+" },
  { label: "Clients", value: 130 },
  { label: "Certifications ISO", value: 2 },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> EDE en bref
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy mb-6 leading-[1.05]">
              Un cabinet d'ingénierie panafricain au service du développement durable.
            </h2>
            <div className="space-y-4 text-foreground/75 leading-relaxed">
              <p>
                Fondé en 2001 à Dakar, le Cabinet EDE International accompagne depuis plus de deux décennies les États, bailleurs de fonds et opérateurs privés dans la conception et la mise en œuvre de projets structurants en Afrique subsaharienne.
              </p>
              <p>
                Spécialisés dans l'eau, l'assainissement, l'environnement et la socio-économie, nos équipes pluridisciplinaires interviennent sur l'ensemble de la chaîne de valeur — des études de faisabilité au contrôle de travaux, en passant par l'accompagnement institutionnel.
              </p>
              <p>
                Doublement certifiés ISO 9001 et ISO 14001, nous mobilisons une expertise reconnue dans plus de 25 pays, avec une exigence constante : livrer des solutions durables, mesurables et profondément ancrées dans les réalités locales.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="px-6 py-3 rounded-md bg-navy text-white font-semibold hover:bg-navy-light transition">Nos projets phares</a>
              <a href="#contact" className="px-6 py-3 rounded-md border border-navy/20 text-navy font-semibold hover:bg-navy/5 transition">Nous contacter</a>
            </div>
          </motion.div>

          <div>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <StatCard key={s.label} {...s} idx={i} />
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
                className="col-span-2 p-6 rounded-lg gradient-forest text-white relative overflow-hidden"
              >
                <div className="text-xs uppercase tracking-wider opacity-80">Chiffre d'affaires 2024</div>
                <div className="text-4xl md:text-5xl font-black tracking-tighter mt-1">
                  9 821 667 <span className="opacity-70">$</span>
                </div>
                <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/10" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
