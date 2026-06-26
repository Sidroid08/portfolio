import { engineeringHighlights } from "@/data/experience";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { CheckIcon } from "./icons";

/**
 * Engineering Highlights — sharp, scannable proof points.
 */
export function EngineeringHighlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="scroll-mt-20 bg-navy-900 py-20 text-white sm:py-24"
    >
      <div className="container-content">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-300">
            Engineering Highlights
          </p>
          <h2
            id="highlights-heading"
            className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
          >
            How the work is built
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-200 sm:text-lg">
            Proof-based highlights across backend architecture, AI workflows, and
            production-style engineering practices.
          </p>
        </FadeIn>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {engineeringHighlights.map((highlight, i) => (
            <FadeIn
              as="li"
              key={highlight}
              delay={i * 60}
              className="flex gap-3 rounded-xl border border-navy-700 bg-navy-800/60 p-5"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500/20">
                <CheckIcon width={16} height={16} className="text-accent-300" />
              </span>
              <span className="text-sm leading-relaxed text-navy-100">
                {highlight}
              </span>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
