import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { ShareButtons } from "@/components/ede/ShareButtons";
import { getNewsArticle } from "@/lib/news";

export const Route = createFileRoute("/actualites/$slug")({
  head: ({ params }) => {
    const article = getNewsArticle(params.slug);
    return {
      meta: [{ title: article ? `${article.title} — Cabinet EDE` : "Actualité — Cabinet EDE" }],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = getNewsArticle(slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-3xl mx-auto px-6 py-32 text-center">
          <h1 className="text-2xl font-bold text-navy">Article introuvable</h1>
          <Link to="/actualites" className="mt-6 inline-block text-forest font-semibold">
            ← Retour aux actualités
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const path = `/actualites/${slug}`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <article className="max-w-4xl mx-auto px-6 pb-24 pt-32">
        <Link to="/actualites" className="text-sm font-semibold text-forest hover:text-navy">
          ← Toutes les actualités
        </Link>
        <div className="mt-8">
          <ShareButtons path={path} title={article.title} />
        </div>
        <header className="mt-8">
          {article.date && <p className="text-xs uppercase tracking-widest text-forest font-semibold">{article.date}</p>}
          <h1 className="mt-2 text-3xl md:text-4xl font-black text-navy tracking-tight">{article.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>
        </header>
        <div className="mt-10 overflow-hidden rounded-2xl">
          <img src={article.image} alt={article.title} className="w-full aspect-[16/10] object-cover" />
        </div>
        <div className="mt-10 space-y-4 text-lg leading-relaxed text-foreground/80">
          {article.body.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
        <div className="mt-10">
          <ShareButtons path={path} title={article.title} />
        </div>
      </article>
      <Footer />
    </div>
  );
}