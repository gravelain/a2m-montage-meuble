import Hero from "@/components/sections/hero";
import ServicesPreview from "@/components/sections/services-preview";
import CTA from "@/components/sections/cta";
import Avis from "@/components/sections/avis";
import Projects from "@/components/sections/projects";

export default function Home() {
  return (
    <main className="flex flex-col justify-start w-full bg-background text-foreground">
      {/* Hero Section */}
      <Hero />

      {/* Services Preview Section */}
      <ServicesPreview />

      {/* Services Preview Section */}
      <Projects />

      {/* Call to Action Section */}
      <CTA />

      {/* Mes avis */}
      <Avis />
    </main>
  );
}
