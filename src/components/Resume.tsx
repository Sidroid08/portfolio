import { site } from "@/data/site";
import { LinkButton } from "./Button";
import { FadeIn } from "./FadeIn";
import { DocIcon, DownloadIcon } from "./icons";

/**
 * Resume — recruiter-friendly CTA with an optional preview card.
 */
export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="scroll-mt-20 border-t border-navy-100 bg-white py-20 sm:py-24"
    >
      <div className="container-content">
        <FadeIn>
          <div className="grid items-center gap-8 rounded-2xl border border-navy-100 bg-navy-50/60 p-8 sm:p-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
                Resume
              </p>
              <h2
                id="resume-heading"
                className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl"
              >
                One page, the full picture
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-600">
                Download Siddhant&rsquo;s resume for a concise overview of his AI
                backend projects, technical skills, and engineering experience.
              </p>
              <div className="mt-6">
                <LinkButton
                  href={site.resumePath}
                  variant="primary"
                  download
                >
                  Download Resume
                  <DownloadIcon width={18} height={18} />
                </LinkButton>
              </div>
            </div>

            {/* Preview card — role focus + core stack */}
            <div className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                  <DocIcon />
                </span>
                <div>
                  <p className="font-semibold text-navy-900">
                    {site.name}
                  </p>
                  <p className="text-sm text-navy-500">
                    AI-powered backend systems
                  </p>
                </div>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Focus</dt>
                  <dd className="text-right font-medium text-navy-800">
                    Backend · AI / GenAI
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Core stack</dt>
                  <dd className="text-right font-medium text-navy-800">
                    Python · FastAPI · Docker
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Data &amp; cloud</dt>
                  <dd className="text-right font-medium text-navy-800">
                    PostgreSQL · Redis · AWS
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Location</dt>
                  <dd className="text-right font-medium text-navy-800">
                    Mumbai / Pune / Remote
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
