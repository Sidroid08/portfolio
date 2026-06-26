import { Hero } from "@/components/Hero";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { EngineeringHighlights } from "@/components/EngineeringHighlights";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <EngineeringHighlights />
      <Experience />
      <Skills />
      <Resume />
      <Contact />
    </>
  );
}
