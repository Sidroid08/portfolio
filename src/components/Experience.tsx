import { experience } from "@/data/experience";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

/**
 * Experience — clean timeline/card layout. No invented metrics.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-t border-navy-100 bg-white py-20 sm:py-24"
    >
      <div className="container-content">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Where the work happened"
          description="Backend engineering work on real systems and processing workflows."
        />

        <ol className="mt-12 space-y-8">
          {experience.map((item, i) => (
            <FadeIn as="li" key={`${item.company}-${i}`} delay={i * 80}>
              <div className="relative rounded-2xl border border-navy-100 bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-navy-900">
                    {item.role}
                    <span className="font-normal text-navy-500">
                      {" · "}
                      {item.company}
                    </span>
                  </h3>
                  <p className="font-mono text-sm text-navy-500">
                    {item.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-navy-700"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
