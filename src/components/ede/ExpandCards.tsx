import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { discoverCards } from "@/lib/content";

export function ExpandCards() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
            <span className="w-8 h-px bg-forest" /> À propos d'EDE <span className="w-8 h-px bg-forest" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy leading-[1.05]">
            Métier, partenaires, clients
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {discoverCards.map((c, i) => (
            <motion.button
              key={c.title}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setOpen(i)}
              className="group relative text-left rounded-xl overflow-hidden h-80 shadow-soft hover:shadow-elevated transition-shadow"
            >
              <img src={c.image} alt={c.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className={`absolute inset-0 ${c.gradient} opacity-75 mix-blend-multiply`} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
                <div className="text-xs uppercase tracking-wider opacity-80">{c.subtitle}</div>
                <h3 className="text-2xl font-black tracking-tight mt-2 leading-tight">{c.title}</h3>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  <span className="w-9 h-9 rounded-full bg-white/15 grid place-items-center group-hover:bg-white group-hover:text-navy transition">
                    <Plus className="w-4 h-4" />
                  </span>
                  En savoir plus
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
              className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              className="fixed inset-x-4 md:inset-x-12 top-12 bottom-12 md:top-20 md:bottom-20 max-w-5xl mx-auto bg-white rounded-2xl z-50 overflow-hidden grid md:grid-cols-2 shadow-elevated"
            >
              <div className="relative min-h-[200px] md:min-h-full">
                <img src={discoverCards[open].image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className={`absolute inset-0 ${discoverCards[open].gradient} opacity-60`} />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <div className="text-xs uppercase tracking-wider opacity-80">{discoverCards[open].subtitle}</div>
                  <h3 className="text-3xl font-black tracking-tighter mt-2">{discoverCards[open].title}</h3>
                </div>
              </div>
              <div className="p-10 md:p-14 overflow-y-auto relative">
                <button type="button" onClick={() => setOpen(null)} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-border grid place-items-center">
                  <X className="w-4 h-4" />
                </button>
                <p className="text-foreground/80 leading-relaxed mb-6">{discoverCards[open].body}</p>
                <ul className="space-y-3">
                  {discoverCards[open].bullets.map((b) => (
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
