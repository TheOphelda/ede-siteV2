import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { heroSlides } from "@/lib/content";

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const s = heroSlides[i];
  const next = () => setI((p) => (p + 1) % heroSlides.length);
  const prev = () => setI((p) => (p - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
          <div className={`absolute inset-0 ${s.gradient} opacity-75 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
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
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-6">{s.title}</h1>
            <p className="text-lg md:text-xl font-light opacity-90 max-w-2xl leading-relaxed">{s.subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-10">
              <Link
                to="/decouvrir"
                className="inline-flex items-center gap-2 bg-white text-navy px-6 py-3.5 rounded-md font-semibold hover:bg-white/90 transition shadow-elevated"
              >
                Découvrir EDE <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 rounded-md font-semibold hover:bg-white/10 transition"
              >
                Carte des projets
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
        <button type="button" onClick={prev} className="w-11 h-11 rounded-full border border-white/30 grid place-items-center text-white hover:bg-white/10 transition">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-white" : "w-5 bg-white/40"}`}
            />
          ))}
        </div>
        <button type="button" onClick={next} className="w-11 h-11 rounded-full border border-white/30 grid place-items-center text-white hover:bg-white/10 transition">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
