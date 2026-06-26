import { FadeIn } from "./FadeIn";

interface CaseStudySectionProps {
  title: string;
  children: React.ReactNode;
}

/**
 * Consistent wrapper for a single case-study section.
 * Provides the heading, spacing, and readable prose defaults.
 */
export function CaseStudySection({ title, children }: CaseStudySectionProps) {
  return (
    <FadeIn
      as="section"
      className="border-b border-navy-100 py-10 last:border-b-0"
    >
      <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-600">
        {title}
      </h2>
      <div className="mt-4 max-w-3xl text-base leading-relaxed text-navy-700 [&_p]:mb-4 [&_p:last-child]:mb-0">
        {children}
      </div>
    </FadeIn>
  );
}
