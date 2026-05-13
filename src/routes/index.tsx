import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/ede/Header";
import { Hero } from "@/components/ede/Hero";
import { About } from "@/components/ede/About";
import { News } from "@/components/ede/News";
import { ExpandCards } from "@/components/ede/ExpandCards";
import { AfricaMap } from "@/components/ede/AfricaMap";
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
        <News />
        <ExpandCards />
        <AfricaMap />
      </main>
      <Footer />
    </div>
  );
}
