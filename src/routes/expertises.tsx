import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { Pillars } from "@/components/ede/Pillars";

export const Route = createFileRoute("/expertises")({
  head: () => ({
    meta: [{ title: "Notre expertise — Cabinet EDE International" }],
  }),
  component: ExpertisesPage,
});

function ExpertisesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        eyebrow="Expertises"
        title="Notre expertise"
        subtitle="Quatre domaines complémentaires pour répondre aux enjeux WASH et environnementaux en Afrique."
      />
      <Pillars />
      <Footer />
    </div>
  );
}
