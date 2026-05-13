import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

// Simplified African country pins (lat/lng → svg coords approx)
const countries = [
  { code: "SN", name: "Sénégal", projects: 84, x: 95, y: 215, hq: true },
  { code: "ML", name: "Mali", projects: 32, x: 145, y: 230 },
  { code: "GN", name: "Guinée", projects: 18, x: 115, y: 250 },
  { code: "CI", name: "Côte d'Ivoire", projects: 24, x: 165, y: 275 },
  { code: "BF", name: "Burkina Faso", projects: 21, x: 185, y: 240 },
  { code: "NE", name: "Niger", projects: 14, x: 230, y: 230 },
  { code: "TD", name: "Tchad", projects: 12, x: 285, y: 245 },
  { code: "CM", name: "Cameroun", projects: 19, x: 270, y: 290 },
  { code: "CF", name: "RCA", projects: 7, x: 305, y: 290 },
  { code: "CG", name: "Congo", projects: 9, x: 295, y: 335 },
  { code: "CD", name: "RD Congo", projects: 16, x: 330, y: 350 },
  { code: "GA", name: "Gabon", projects: 8, x: 270, y: 325 },
  { code: "BJ", name: "Bénin", projects: 11, x: 215, y: 270 },
  { code: "TG", name: "Togo", projects: 6, x: 200, y: 275 },
  { code: "GH", name: "Ghana", projects: 13, x: 185, y: 280 },
  { code: "GW", name: "Guinée-Bissau", projects: 5, x: 90, y: 240 },
  { code: "GM", name: "Gambie", projects: 4, x: 85, y: 225 },
  { code: "MR", name: "Mauritanie", projects: 10, x: 105, y: 195 },
  { code: "MG", name: "Madagascar", projects: 9, x: 425, y: 405 },
  { code: "DJ", name: "Djibouti", projects: 3, x: 395, y: 245 },
  { code: "RW", name: "Rwanda", projects: 7, x: 365, y: 350 },
  { code: "BI", name: "Burundi", projects: 5, x: 365, y: 360 },
  { code: "KM", name: "Comores", projects: 2, x: 410, y: 385 },
  { code: "MZ", name: "Mozambique", projects: 6, x: 380, y: 410 },
  { code: "AO", name: "Angola", projects: 8, x: 305, y: 395 },
];

export function AfricaMap() {
  const [hover, setHover] = useState<typeof countries[0] | null>(null);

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

            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-navy text-white font-semibold hover:bg-navy-light transition">
              Tous les projets <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="relative">
            <svg viewBox="0 0 500 500" className="w-full h-auto">
              {/* Africa silhouette - simplified path */}
              <path
                d="M 175 130 L 230 125 L 280 135 L 330 150 L 360 170 L 380 200 L 400 230 L 410 270 L 405 310 L 395 350 L 380 390 L 360 420 L 335 445 L 310 455 L 285 460 L 260 455 L 235 445 L 210 425 L 190 400 L 175 375 L 165 345 L 155 315 L 150 285 L 145 250 L 135 220 L 120 195 L 105 175 L 95 155 L 95 140 L 110 130 L 135 125 L 160 125 Z"
                fill="oklch(0.96 0.01 250)"
                stroke="oklch(0.85 0.02 250)"
                strokeWidth="1.5"
              />
              {/* Madagascar */}
              <path d="M 420 385 L 435 395 L 440 420 L 430 440 L 420 425 L 415 405 Z" fill="oklch(0.96 0.01 250)" stroke="oklch(0.85 0.02 250)" strokeWidth="1.5" />

              {countries.map((c, i) => (
                <motion.g
                  key={c.code}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.025, type: "spring", stiffness: 200 }}
                  onMouseEnter={() => setHover(c)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-pointer"
                >
                  <circle cx={c.x} cy={c.y} r={c.hq ? 9 : 6} fill="var(--navy)" opacity="0.2" className="animate-pulse" />
                  <circle cx={c.x} cy={c.y} r={c.hq ? 5 : 3.5} fill={c.hq ? "var(--forest)" : "var(--navy)"} stroke="white" strokeWidth="1.5" />
                </motion.g>
              ))}

              {hover && (
                <g>
                  <rect x={hover.x + 10} y={hover.y - 30} width="110" height="36" rx="4" fill="var(--navy)" />
                  <text x={hover.x + 18} y={hover.y - 14} fill="white" fontSize="10" fontWeight="700">{hover.name}</text>
                  <text x={hover.x + 18} y={hover.y - 2} fill="white" fontSize="9" opacity="0.8">{hover.projects} projets</text>
                </g>
              )}
            </svg>

            <div className="absolute bottom-0 left-0 flex items-center gap-4 text-xs text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-forest" /> Siège</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-navy" /> Pays d'intervention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
