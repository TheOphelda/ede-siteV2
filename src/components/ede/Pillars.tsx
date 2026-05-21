import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { pillars } from "@/lib/content";

export function Pillars() {
  return (
    <section className="py-24 md:py-32 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">Expertises</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy leading-[1.05]">
            Eau · Assainissement · Environnement · Socio-économie
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative min-h-[240px] overflow-hidden rounded-xl"
            >
              <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className={`absolute inset-0 ${p.gradient} opacity-80`} />
              <div className="relative p-8 text-white">
                <h3 className="text-2xl font-black">{p.title}</h3>
                <p className="mt-2 text-sm text-white/90 max-w-sm">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/expertises" className="inline-flex rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-light transition">
            Voir toute notre expertise
          </Link>
        </div>
      </div>
    </section>
  );
}
