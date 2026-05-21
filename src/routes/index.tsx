import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Hero } from "@/components/ede/Hero";
import { About } from "@/components/ede/About";
import { News } from "@/components/ede/News";
import { ExpandCards } from "@/components/ede/ExpandCards";
import { Pillars } from "@/components/ede/Pillars";
import { AfricaMap } from "@/components/ede/AfricaMap";
import { CtaBand } from "@/components/ede/CtaBand";
import { Footer } from "@/components/ede/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Pillars />
        <News />
        <ExpandCards />
        <AfricaMap />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
