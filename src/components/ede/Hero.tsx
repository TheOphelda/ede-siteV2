import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  { eyebrow: "EDE c'est", title: "L'Assainissement", subtitle: "Pour des solutions d'assainissement durable au service des populations", gradient: "gradient-navy", tag: "01 / Assainissement" },
  { eyebrow: "EDE c'est aussi", title: "L'Environnement", subtitle: "Pour l'application des normes environnementales et la préservation des écosystèmes", gradient: "gradient-forest", tag: "02 / Environnement" },
  { eyebrow: "EDE c'est aussi", title: "L'Eau", subtitle: "Pour des services d'eau potable accessibles à toutes et à tous", gradient: "gradient-teal", tag: "03 / Eau" },
  { eyebrow: "EDE c'est aussi", title: "La Socio-Économie", subtitle: "Pour la promotion de l'hygiène et l'inclusion des communautés", gradient: "gradient-amber", tag: "04 / Socio-Économie" },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const s = slides[i];
  const next = () => setI((p) => (p + 1) % slides.length);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 ${s.gradient}`}
        >
          {/* decorative pattern */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="absolute -right-32 -bottom-32 w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -left-20 top-1/3 w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-3xl text-white"
          >
            <div className="text-xs tracking-[0.3em] uppercase opacity-70 mb-4">{s.tag}</div>
            <div className="text-lg font-light opacity-80 mb-3">{s.eyebrow}</div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] mb-6">
              {s.title}
            </h1>
            <p className="text-lg md:text-xl font-light opacity-90 max-w-2xl leading-relaxed">{s.subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-10">
              <a href="#about" className="inline-flex items-center gap-2 bg-white text-navy px-6 py-3.5 rounded-md font-semibold hover:bg-white/90 transition shadow-elevated">
                Découvrir EDE <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 rounded-md font-semibold hover:bg-white/10 transition">
                Nos projets
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
        <button onClick={prev} className="w-11 h-11 rounded-full border border-white/30 grid place-items-center text-white hover:bg-white/10 transition">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-white" : "w-5 bg-white/40"}`} />
          ))}
        </div>
        <button onClick={next} className="w-11 h-11 rounded-full border border-white/30 grid place-items-center text-white hover:bg-white/10 transition">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Side indicator */}
      <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
        {slides.map((_, idx) => (
          <div key={idx} className={`w-px transition-all ${idx === i ? "h-12 bg-white" : "h-6 bg-white/30"}`} />
        ))}
      </div>
    </section>
  );
}
