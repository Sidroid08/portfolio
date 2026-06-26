import { projects } from "@/data/projects";
import { FadeIn } from "./FadeIn";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

/**
 * Featured Projects — the center of the portfolio.
 * Renders the three featured projects in their defined order.
 */
export function FeaturedProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-navy-100 bg-white py-20 sm:py-24"
    >
      <div className="container-content">
        <SectionHeading
          id="projects-heading"
          eyebrow="Featured Projects"
          title="Backend and AI systems, built to ship"
          description="Each project is presented as a full case study with architecture, API design, and data models — organized the way a working engineer documents their systems."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 80} className="h-full">
              <ProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
