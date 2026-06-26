import { FadeIn } from "./FadeIn";

interface SectionHeadingProps {
  /** Small eyebrow label above the title. */
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

/**
 * Consistent section header: eyebrow + title + optional description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <FadeIn className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </FadeIn>
  );
}
