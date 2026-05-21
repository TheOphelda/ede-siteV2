import { motion } from "framer-motion";
import { StatCard } from "./Counter";
import { aboutBody, stats } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> EDE en bref
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy mb-6 leading-[1.05]">EDE en bref</h2>
            <div className="space-y-4 text-foreground/75 leading-relaxed">
              {aboutBody.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Filiales · Burkina Faso · Niger · Côte d'Ivoire</p>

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
