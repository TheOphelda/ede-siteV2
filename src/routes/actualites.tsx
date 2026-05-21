import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { ShareButtons } from "@/components/ede/ShareButtons";
import { newsArticles } from "@/lib/news";
import { Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités — Cabinet EDE International" },
      { name: "description", content: "Toutes les actualités du Cabinet EDE : événements, projets, certifications." },
    ],
  }),
  component: Actualites,
});

function Actualites() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero eyebrow="Actualités" title="L'actualité du Cabinet EDE." subtitle="Événements, projets, certifications et publications." />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {newsArticles.map((a, i) => {
            const path = `/actualites/${a.slug}`;
            return (
              <motion.article
                key={a.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`overflow-hidden rounded-2xl border border-border bg-white shadow-sm md:flex ${i === 0 ? "" : ""}`}
              >
                <Link to="/actualites/$slug" params={{ slug: a.slug }} className="relative block min-h-[200px] shrink-0 md:w-2/5">
                  <img src={a.image} alt={a.title} className="h-full w-full object-cover min-h-[200px]" />
                </Link>
                <div className="flex flex-1 flex-col justify-center p-8">
                  {a.tag && (
                    <span className="text-[10px] uppercase tracking-wider font-bold text-forest">{a.tag}</span>
                  )}
                  {a.date && (
                    <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" /> {a.date}
                    </span>
                  )}
                  <Link to="/actualites/$slug" params={{ slug: a.slug }}>
                    <h2 className="mt-2 text-2xl font-bold text-navy hover:text-forest transition">{a.title}</h2>
                  </Link>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{a.excerpt}</p>
                  <Link
                    to="/actualites/$slug"
                    params={{ slug: a.slug }}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest"
                  >
                    Lire la suite <ArrowRight className="w-4 h-4" />
                  </Link>
                  <div className="mt-6">
                    <ShareButtons path={path} title={a.title} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
}
