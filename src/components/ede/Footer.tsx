import { Link } from "@tanstack/react-router";
import { Twitter, Facebook, Linkedin, Youtube, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { footerQuickLinks, socialLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />

      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="EDE" className="h-12 w-auto bg-white rounded-md p-1" />
              <div>
                <div className="font-bold text-lg">Cabinet EDE</div>
                <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">Environnement · Déchet · Eau</div>
              </div>
            </div>
            <p className="text-sm opacity-75 leading-relaxed mb-6">
              Cabinet panafricain d'ingénierie conseil en eau, assainissement, environnement et socio-économie. Au service du développement durable depuis 2001.
            </p>
            <div className="flex items-center gap-2">
              {[
                { Icon: Twitter, href: socialLinks.twitter },
                { Icon: Facebook, href: socialLinks.facebook },
                { Icon: Linkedin, href: socialLinks.linkedin },
                { Icon: Instagram, href: socialLinks.instagram },
                { Icon: Youtube, href: socialLinks.youtube },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/20 grid place-items-center hover:bg-white hover:text-navy transition">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] opacity-60 mb-5">Accès rapides</h4>
            <ul className="space-y-3 text-sm">
              {footerQuickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="opacity-75 hover:opacity-100 transition">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className="opacity-75 hover:opacity-100 transition">
                  Contactez-nous
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] opacity-60 mb-5">Nous contacter</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <span className="opacity-90 leading-relaxed">
                  NG 40 Ngor Plage
                  <br />
                  Route de l'embarcadère, en face l'hôtel la Madrague
                  <br />
                  BP 5941 Dakar-Fann · Sénégal
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <a href="tel:+221338208706" className="opacity-90 hover:opacity-100">
                  +221 33 820 87 06
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <a href="mailto:contact@cabinetede.com" className="opacity-90 hover:opacity-100">
                  contact@cabinetede.com
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <span className="opacity-90">Lundi – Vendredi · 8h00 – 17h30</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs opacity-70">
          <div>© {new Date().getFullYear()} Cabinet EDE International. Tous droits réservés.</div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded border border-white/20">ISO 9001:2015</span>
            <span className="px-2 py-1 rounded border border-white/20">ISO 14001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
