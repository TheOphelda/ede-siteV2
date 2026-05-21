import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";

const programmes = [
  {
    title: "Assistance technique ONAS",
    desc: "Appui à la Société nationale d'assainissement du Sénégal dans la modernisation des services et la planification stratégique.",
  },
  {
    title: "CWIS — Assainissement inclusif",
    desc: "Assistance technique pour l'assainissement inclusif à l'échelle de la ville, en partenariat avec les bailleurs internationaux.",
  },
  {
    title: "Partenariat BMGF-AFD",
    desc: "Mission d'assistance technique dans le cadre du partenariat pour l'amélioration des services d'assainissement.",
  },
  {
    title: "Diffusion des résultats FSM Dakar",
    desc: "Appui technique pour partager et diffuser les résultats des projets de gestion des boues de vidange à Dakar.",
  },
];

export const Route = createFileRoute("/programmes")({
  head: () => ({
    meta: [{ title: "Nos programmes — Cabinet EDE International" }],
  }),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        eyebrow="Programmes"
        title="Nos programmes"
        subtitle="Des dispositifs d'assistance technique et de coopération au service des politiques publiques WASH."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.title} className="rounded-xl border border-border p-8 hover:shadow-soft transition">
              <h2 className="text-xl font-bold text-navy">{p.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
