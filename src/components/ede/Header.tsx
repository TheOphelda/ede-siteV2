import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Twitter, Facebook, Linkedin, Youtube, Instagram } from "lucide-react";
import { images, socialLinks } from "@/lib/content";

const discoverLinks = [
  { label: "Notre expertise", to: "/expertises" as const },
  { label: "Nos programmes", to: "/programmes" as const },
  { label: "Notre bilan", to: "/bilan" as const },
];

const contactLinks = [
  { label: "Contactez-nous", to: "/contact" as const },
  { label: "Postulez chez nous", to: "/contact" as const },
];

const mainLinks = [
  { label: "Qui sommes-nous", to: "/qui-sommes-nous" as const },
  { label: "Nos projets phares", to: "/projets" as const },
  { label: "Actualités", to: "/actualites" as const },
];

function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; to: "/expertises" | "/programmes" | "/bilan" | "/contact" }[];
}) {
  return (
    <div className="relative group">
      <button
        type="button"
        className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-navy transition flex items-center gap-1"
      >
        {label}
        <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform" />
      </button>
      <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        <div className="min-w-[220px] rounded-lg border border-border bg-white py-2 shadow-elevated">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-surface hover:text-navy transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-soft" : "bg-white"}`}
    >
      <div className="bg-navy text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-3">
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="X" className="opacity-80 hover:opacity-100">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="opacity-80 hover:opacity-100">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="opacity-80 hover:opacity-100">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="opacity-80 hover:opacity-100">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="opacity-80 hover:opacity-100">
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="hidden sm:block opacity-80">+221 33 820 87 06 · contact@cabinetede.com</div>
          <div className="flex items-center gap-1 ml-auto">
            <span className="px-2 py-0.5 text-xs font-medium rounded bg-white text-navy">FR</span>
            <span className="px-2 py-0.5 text-xs opacity-60">EN</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={images.logo} alt="Cabinet EDE" className="h-12 w-auto object-contain" />
          <div className="leading-tight hidden sm:block">
            <div className="font-bold text-navy text-lg tracking-tight">Cabinet EDE</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="text-forest">Environnement</span> · <span className="text-destructive">Déchet</span> ·{" "}
              <span className="text-teal">Eau</span>
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link to="/qui-sommes-nous" className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-navy transition">
            Qui sommes-nous
          </Link>
          <NavDropdown label="Découvrir EDE" items={discoverLinks} />
          {mainLinks.slice(1).map((item) => (
            <Link key={item.to} to={item.to} className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-navy transition">
              {item.label}
            </Link>
          ))}
          <NavDropdown label="Contact" items={contactLinks} />
          <Link
            to="/contact"
            className="ml-3 px-5 py-2.5 rounded-md bg-forest text-white text-sm font-semibold hover:bg-forest-light transition shadow-soft"
          >
            Nous contacter
          </Link>
        </nav>

        <button type="button" onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-navy" aria-label="Menu">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 lg:hidden p-6 flex flex-col overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-navy">Menu</span>
                <button type="button" onClick={() => setMobileOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-1 text-sm font-medium">
                <Link to="/qui-sommes-nous" onClick={() => setMobileOpen(false)} className="py-3 border-b border-border">
                  Qui sommes-nous
                </Link>
                <p className="pt-4 pb-1 text-xs uppercase tracking-widest text-muted-foreground">Découvrir EDE</p>
                {discoverLinks.map((l) => (
                  <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 pl-3 text-foreground/80">
                    {l.label}
                  </Link>
                ))}
                <Link to="/projets" onClick={() => setMobileOpen(false)} className="py-3 border-b border-border mt-2">
                  Nos projets phares
                </Link>
                <Link to="/actualites" onClick={() => setMobileOpen(false)} className="py-3 border-b border-border">
                  Actualités
                </Link>
                <p className="pt-4 pb-1 text-xs uppercase tracking-widest text-muted-foreground">Contact</p>
                {contactLinks.map((l) => (
                  <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 pl-3 text-foreground/80">
                    {l.label}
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
