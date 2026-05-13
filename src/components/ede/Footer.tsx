import { Twitter, Facebook, Linkedin, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />

      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-md bg-white grid place-items-center text-navy font-black text-xl">EDE</div>
              <div>
                <div className="font-bold text-lg">Cabinet EDE</div>
                <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">Environnement · Déchet · Eau</div>
              </div>
            </div>
            <p className="text-sm opacity-75 leading-relaxed mb-6">
              Cabinet d'ingénierie panafricain spécialisé dans l'eau, l'assainissement, l'environnement et la socio-économie. Au service du développement durable depuis 2001.
            </p>
            <div className="flex items-center gap-2">
              {[Twitter, Facebook, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/20 grid place-items-center hover:bg-white hover:text-navy transition">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] opacity-60 mb-5">Accès rapides</h4>
            <ul className="space-y-3 text-sm">
              {["Qui sommes-nous", "Découvrir EDE", "Nos projets phares", "Actualités", "Carrières", "Mentions légales", "Politique de confidentialité"].map((l) => (
                <li key={l}><a href="#" className="opacity-75 hover:opacity-100 hover:text-white transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] opacity-60 mb-5">Nous contacter</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <span className="opacity-90 leading-relaxed">
                  NG 40 Ngor Plage<br />
                  Route de l'embarcadère, en face l'hôtel la Madrague<br />
                  BP 5941 Dakar-Fann · Sénégal
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <a href="tel:+221338208706" className="opacity-90 hover:opacity-100">+221 33 820 87 06</a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <a href="mailto:contact@cabinetede.com" className="opacity-90 hover:opacity-100">contact@cabinetede.com</a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-70" />
                <span className="opacity-90">Lun – Ven · 8h00 – 17h30</span>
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
