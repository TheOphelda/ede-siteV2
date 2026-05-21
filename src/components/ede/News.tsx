import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { newsArticles } from "@/lib/news";

export function News() {
  const featured = newsArticles.slice(0, 3);

  return (
    <section id="news" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-forest font-semibold mb-4">
              <span className="w-8 h-px bg-forest" /> À la une
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-navy max-w-2xl leading-[1.05]">
              Actualités du Cabinet EDE
            </h2>
          </div>
          <Link to="/actualites" className="hidden md:inline-flex items-center gap-2 text-navy font-semibold hover:gap-3 transition-all">
            Toutes les actualités <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((a, i) => (
            <motion.article
              key={a.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl border border-border bg-white hover:shadow-elevated transition-all"
            >
              <Link to="/actualites/$slug" params={{ slug: a.slug }} className="block">
                <div className="relative h-52 overflow-hidden">
                  <img src={a.image} alt={a.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  {a.tag && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 rounded-full text-[10px] uppercase tracking-wider font-bold text-navy">
                      {a.tag}
                    </div>
                  )}
                  {a.date && (
                    <div className="absolute bottom-4 left-4 text-white/90 text-xs flex items-center gap-1.5 drop-shadow">
                      <Calendar className="w-3 h-3" /> {a.date}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy leading-snug mb-3 group-hover:text-forest transition">{a.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">{a.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-3 transition-all">
                    Lire la suite <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
