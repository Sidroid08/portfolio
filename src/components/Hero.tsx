import { site } from "@/data/site";
import { LinkButton } from "./Button";
import { FadeIn } from "./FadeIn";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  LocationIcon,
} from "./icons";

/**
 * Hero — designed to be understood in ~5 seconds.
 * Name, role, a 2–3 line intro, location, and primary/secondary/external CTAs.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Subtle background depth — purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy-50 to-white" />
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent-100/40 blur-3xl" />
      </div>

      <div className="container-content py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-3 py-1 text-sm font-medium text-navy-600">
              <span
                className="h-2 w-2 rounded-full bg-accent-500"
                aria-hidden="true"
              />
              Software Engineer · AI + Backend
            </p>
          </FadeIn>

          <FadeIn delay={60}>
            <h1
              id="hero-heading"
              className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl lg:text-6xl"
            >
              {site.name}
            </h1>
          </FadeIn>

          <FadeIn delay={120}>
            <p className="mt-4 text-xl font-medium text-navy-700 sm:text-2xl">
              Software Engineer focused on AI-powered backend systems.
            </p>
          </FadeIn>

          <FadeIn delay={180}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg">
              {site.shortIntro}
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy-500">
              <LocationIcon width={18} height={18} className="text-accent-600" />
              {site.location}
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="/#projects" variant="primary">
                View Projects
                <ArrowRightIcon width={18} height={18} />
              </LinkButton>
              <LinkButton href={site.resumePath} variant="secondary" download>
                Download Resume
                <DownloadIcon width={18} height={18} />
              </LinkButton>
              {site.github ? (
                <LinkButton href={site.github} variant="ghost" external>
                  <GitHubIcon width={18} height={18} />
                  GitHub
                </LinkButton>
              ) : null}
              {site.linkedin ? (
                <LinkButton href={site.linkedin} variant="ghost" external>
                  <LinkedInIcon width={18} height={18} />
                  LinkedIn
                </LinkButton>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
