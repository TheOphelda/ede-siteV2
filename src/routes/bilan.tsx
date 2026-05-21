import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Footer } from "@/components/ede/Footer";
import { PageHero } from "@/components/ede/PageHero";
import { About } from "@/components/ede/About";

export const Route = createFileRoute("/bilan")({
  head: () => ({
    meta: [{ title: "Notre bilan — Cabinet EDE International" }],
  }),
  component: BilanPage,
});

function BilanPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        eyebrow="Bilan"
        title="Notre bilan"
        subtitle="Plus de 20 ans d'expertise : EDE en chiffres et en impact territorial."
      />
      <About />
      <Footer />
    </div>
  );
}
