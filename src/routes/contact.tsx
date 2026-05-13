import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cabinet EDE International" },
      { name: "description", content: "Contactez le Cabinet EDE International à Dakar, Sénégal. +221 33 820 87 06." },
      { property: "og:title", content: "Contact — Cabinet EDE" },
      { property: "og:description", content: "Nous écrire, nous appeler, nous rendre visite à Dakar." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Contact" title="Parlons de votre projet." subtitle="Notre équipe vous répond sous 48 heures ouvrées." gradient="gradient-navy" />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12">
          <motion.form
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="bg-surface rounded-2xl p-8 md:p-10 border border-border"
          >
            <h2 className="text-2xl font-black tracking-tight text-navy mb-6">Envoyez-nous un message</h2>
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-forest mx-auto mb-4" />
                <h3 className="text-xl font-bold text-navy">Message bien reçu</h3>
                <p className="text-sm text-muted-foreground mt-2">Notre équipe vous répondra dans les plus brefs délais.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Nom complet" name="name" />
                  <Field label="Organisation" name="org" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" name="email" type="email" />
                  <Field label="Téléphone" name="phone" />
                </div>
                <Field label="Sujet" name="subject" />
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Message</label>
                  <textarea required rows={5} className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-navy text-white font-semibold hover:bg-navy-light transition shadow-soft">
                  Envoyer le message <Send className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.form>

          <div className="space-y-4">
            <InfoBlock icon={MapPin} title="Adresse" lines={["NG 40 Ngor Plage", "Route de l'embarcadère, en face l'hôtel la Madrague", "BP 5941 Dakar-Fann · Sénégal"]} />
            <InfoBlock icon={Phone} title="Téléphone" lines={["+221 33 820 87 06"]} />
            <InfoBlock icon={Mail} title="Email" lines={["contact@cabinetede.com"]} />
            <InfoBlock icon={Clock} title="Horaires" lines={["Lundi – Vendredi", "8h00 – 17h30"]} />
            <div className="rounded-2xl overflow-hidden h-64 gradient-navy relative">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
              <div className="absolute inset-0 grid place-items-center text-white">
                <div className="text-center">
                  <MapPin className="w-10 h-10 mx-auto mb-3" />
                  <div className="font-bold text-lg">Dakar, Sénégal</div>
                  <div className="text-xs opacity-70 mt-1">14.7167° N, 17.4677° W</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</label>
      <input required type={type} name={name} className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition" />
    </div>
  );
}

function InfoBlock({ icon: Icon, title, lines }: { icon: any; title: string; lines: string[] }) {
  return (
    <div className="p-5 rounded-xl border border-border bg-white flex gap-4">
      <div className="w-10 h-10 rounded-lg gradient-navy text-white grid place-items-center flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="text-sm text-foreground/85 mt-1 leading-relaxed">
          {lines.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  );
}
