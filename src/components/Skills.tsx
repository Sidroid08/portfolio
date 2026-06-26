import { skillCategories } from "@/data/skills";
import { Chip } from "./Chip";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

/**
 * Skills — grouped chips by category. No skill bars.
 */
export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-navy-100 bg-navy-50/50 py-20 sm:py-24"
    >
      <div className="container-content">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Tools and technologies"
          description="The stack used across backend services, AI workflows, and deployment."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <FadeIn
              key={category.title}
              delay={i * 60}
              className="rounded-2xl border border-navy-100 bg-white p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-500">
                {category.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
