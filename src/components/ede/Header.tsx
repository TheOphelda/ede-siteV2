import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Twitter, Facebook, Linkedin, Youtube } from "lucide-react";

const navItems: Array<{ label: string; to: "/qui-sommes-nous" | "/decouvrir" | "/projets" | "/actualites" | "/contact" }> = [
  { label: "Qui sommes-nous", to: "/qui-sommes-nous" },
  { label: "Découvrir EDE", to: "/decouvrir" },
  { label: "Nos projets phares", to: "/projets" },
  { label: "Actualités", to: "/actualites" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"FR" | "EN">("FR");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-soft" : "bg-white"}`}>
      {/* Top bar */}
      <div className="bg-navy text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-3">
            {[Twitter, Facebook, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="opacity-80 hover:opacity-100 transition">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <div className="hidden sm:block opacity-80">+221 33 820 87 06 · contact@cabinetede.com</div>
          <div className="flex items-center gap-1 ml-auto sm:ml-0">
            {(["FR", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-0.5 text-xs font-medium rounded transition ${lang === l ? "bg-white text-navy" : "opacity-70 hover:opacity-100"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-md gradient-navy grid place-items-center text-white font-black text-xl tracking-tight shadow-soft">
            EDE
          </div>
          <div className="leading-tight">
            <div className="font-bold text-navy text-lg tracking-tight">Cabinet EDE</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Environnement · Déchet · Eau</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "text-navy" }}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-navy transition flex items-center gap-1 relative group"
            >
              {item.label}
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-forest scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
          <Link to="/contact" className="ml-3 px-5 py-2.5 rounded-md bg-forest text-white text-sm font-semibold hover:bg-forest-light transition shadow-soft">
            Devis
          </Link>
        </nav>

        <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-navy">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 lg:hidden p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-navy">Menu</span>
                <button onClick={() => setMobileOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link key={item.label} to={item.to} onClick={() => setMobileOpen(false)}
                    className="py-3 px-2 border-b border-border text-sm font-medium hover:text-forest transition">
                    {item.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
