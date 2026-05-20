import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { ContactBanner } from "@/components/sections/ContactBanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verdara — Landscape & Garden Studio" },
      {
        name: "description",
        content:
          "Verdara is an editorial landscape & garden studio designing thoughtful outdoor spaces — sustainable planting, lighting, and full garden builds.",
      },
      { property: "og:title", content: "Verdara — Landscape & Garden Studio" },
      {
        property: "og:description",
        content: "Editorial landscape & garden design rooted in sustainability and craft.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-cream text-ink">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <ProjectPreview />
      <BeforeAfter />
      <Testimonials />
      <MarqueeStrip />
      <Blog />
      <ContactBanner />
      <Footer />
    </main>
  );
}
