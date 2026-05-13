import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({ eyebrow, title, subtitle, gradient = "gradient-navy" }: { eyebrow: string; title: string; subtitle?: string; gradient?: string }) {
  return (
    <section className={`relative pt-40 pb-24 ${gradient} text-white overflow-hidden`}>
      <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
      <div className="absolute -right-32 -bottom-40 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <nav className="flex items-center gap-2 text-xs opacity-70 mb-6">
            <Link to="/" className="hover:opacity-100">Accueil</Link>
            <ChevronRight className="w-3 h-3" />
            <span>{eyebrow}</span>
          </nav>
          <div className="text-xs uppercase tracking-[0.3em] opacity-80 mb-3">{eyebrow}</div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] max-w-4xl">{title}</h1>
          {subtitle && <p className="mt-6 text-lg md:text-xl font-light opacity-85 max-w-2xl">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
