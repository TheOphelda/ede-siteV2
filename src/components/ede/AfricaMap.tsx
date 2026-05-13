import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import paths from "@/data/africa-paths.json";

type Country = { id: string; name: string; d: string; ede: number; centroid: [number, number] };
const countries = paths as Country[];

export function AfricaMap() {
  const [hover, setHover] = useState<Country | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, var(--navy) 1px, transparent 0)", backgroundSize: "24px 24px" }} />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> Notre empreinte
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy leading-[1.05] mb-6">
              Présents dans <span className="text-forest">25 pays</span> d'Afrique subsaharienne.
            </h2>
            <p className="text-foreground/75 leading-relaxed mb-8">
              Depuis notre siège de Dakar, nos équipes interviennent sur tout le continent. Survolez la carte pour découvrir nos projets pays par pays.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="border-l-2 border-forest pl-3">
                <div className="text-2xl font-black text-navy">25</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Pays</div>
              </div>
              <div className="border-l-2 border-forest pl-3">
                <div className="text-2xl font-black text-navy">+300</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Projets</div>
              </div>
              <div className="border-l-2 border-forest pl-3">
                <div className="text-2xl font-black text-navy">25 ans</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">D'expertise</div>
              </div>
            </div>

            <a href="/projets" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-navy text-white font-semibold hover:bg-navy-light transition">
              Tous les projets <ArrowRight className="w-4 h-4" />
            </a>

            {hover && (
              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 rounded-lg border border-border bg-surface"
              >
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Pays survolé</div>
                <div className="text-xl font-bold text-navy">{hover.name}</div>
                {hover.ede > 0 ? (
                  <div className="text-sm text-forest mt-1">{hover.ede} projets réalisés</div>
                ) : (
                  <div className="text-sm text-muted-foreground mt-1">Hors zone d'intervention</div>
                )}
              </motion.div>
            )}
          </div>

          <div className="relative">
            <svg viewBox="0 0 600 600" className="w-full h-auto">
              <defs>
                <filter id="glow"><feGaussianBlur stdDeviation="2" /></filter>
              </defs>
              {countries.map((c, i) => {
                const isEde = c.ede > 0;
                const isSenegal = c.id === "686";
                return (
                  <motion.path
                    key={c.id}
                    d={c.d}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.015 }}
                    fill={isSenegal ? "var(--forest)" : isEde ? "var(--navy)" : "oklch(0.94 0.01 250)"}
                    stroke="white"
                    strokeWidth="0.6"
                    className="cursor-pointer transition-all hover:brightness-110"
                    style={{ filter: hover?.id === c.id ? "brightness(1.2)" : undefined }}
                    onMouseEnter={() => setHover(c)}
                    onMouseLeave={() => setHover(null)}
                  />
                );
              })}
              {/* HQ marker */}
              {(() => {
                const sn = countries.find(c => c.id === "686");
                if (!sn) return null;
                const [cx, cy] = sn.centroid;
                return (
                  <g>
                    <circle cx={cx} cy={cy} r="10" fill="var(--forest)" opacity="0.25" className="animate-pulse" />
                    <circle cx={cx} cy={cy} r="4" fill="white" stroke="var(--forest)" strokeWidth="2" />
                  </g>
                );
              })()}
            </svg>

            <div className="absolute bottom-2 left-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-forest" /> Siège (Dakar)</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-navy" /> Pays d'intervention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
