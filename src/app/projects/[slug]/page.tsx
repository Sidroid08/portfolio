import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Chip } from "@/components/Chip";
import { FadeIn } from "@/components/FadeIn";
import { LinkButton } from "@/components/Button";
import {
  ArrowLeftIcon,
  CheckIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from "@/components/icons";
import { CaseStudySection } from "@/components/CaseStudySection";
import { ApiTable } from "@/components/ApiTable";
import { DataModels } from "@/components/DataModels";

interface Params {
  params: { slug: string };
}

/** Pre-render every case study at build time (static, fast). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      url: `${site.url}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default function CaseStudyPage({ params }: Params) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const { github, liveDemo, readme, apiDocs } = project.links;
  const hasAnyExternal = github || liveDemo || readme || apiDocs;

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="border-b border-navy-100 bg-navy-50/60">
        <div className="container-content py-12 sm:py-16">
          <FadeIn>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 hover:text-navy-900"
            >
              <ArrowLeftIcon width={16} height={16} />
              Back to projects
            </Link>
          </FadeIn>

          <FadeIn delay={60}>
            <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
          </FadeIn>

          <FadeIn delay={120}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg">
              {project.tagline}
            </p>
          </FadeIn>

          <FadeIn delay={180}>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
          </FadeIn>

          {hasAnyExternal ? (
            <FadeIn delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                {github ? (
                  <LinkButton href={github} variant="secondary" external>
                    <GitHubIcon width={18} height={18} />
                    GitHub
                  </LinkButton>
                ) : null}
                {liveDemo ? (
                  <LinkButton href={liveDemo} variant="primary" external>
                    <ExternalLinkIcon width={18} height={18} />
                    Live demo
                  </LinkButton>
                ) : null}
                {apiDocs ? (
                  <LinkButton href={apiDocs} variant="ghost" external>
                    API docs
                  </LinkButton>
                ) : null}
                {readme ? (
                  <LinkButton href={readme} variant="ghost" external>
                    README
                  </LinkButton>
                ) : null}
              </div>
            </FadeIn>
          ) : (
            <FadeIn delay={240}>
              <p className="mt-8 text-sm text-navy-500">
                Repository and live demo being prepared.
              </p>
            </FadeIn>
          )}
        </div>
      </header>

      <div className="container-content">
        {/* Overview */}
        <CaseStudySection title="Overview">
          <p>{project.overview}</p>
        </CaseStudySection>

        {/* Problem */}
        <CaseStudySection title="Problem">
          <p>{project.problem}</p>
        </CaseStudySection>

        {/* What I Built */}
        <CaseStudySection title="What I Built">
          <ul className="space-y-2.5">
            {project.whatIBuilt.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon
                  width={18}
                  height={18}
                  className="mt-0.5 shrink-0 text-accent-600"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* Architecture */}
        <CaseStudySection title="Architecture">
          <div className="not-prose mt-2">
            <ArchitectureDiagram
              diagram={project.architecture}
              title={project.title}
            />
          </div>
        </CaseStudySection>

        {/* Key Features */}
        <CaseStudySection title="Key Features">
          <div className="not-prose grid gap-4 sm:grid-cols-2">
            {project.keyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-navy-100 bg-white p-5"
              >
                <h3 className="text-base font-semibold text-navy-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </CaseStudySection>

        {/* Tech Stack */}
        <CaseStudySection title="Tech Stack">
          <ul className="not-prose flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* Backend / API Design */}
        <CaseStudySection title="Backend / API Design">
          <ul className="space-y-2.5">
            {project.backendDesign.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="not-prose mt-6">
            <ApiTable endpoints={project.apiEndpoints} />
          </div>
        </CaseStudySection>

        {/* Database / Data Model */}
        <CaseStudySection title="Database / Data Model">
          <div className="not-prose">
            <DataModels models={project.dataModels} />
          </div>
        </CaseStudySection>

        {/* AI Workflow (conditional) */}
        {project.aiWorkflow ? (
          <CaseStudySection title="AI Workflow">
            <ol className="space-y-3">
              {project.aiWorkflow.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 font-mono text-xs font-semibold text-accent-700"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CaseStudySection>
        ) : null}

        {/* Screenshots / Demo */}
        <CaseStudySection title="Screenshots / Demo">
          <div className="not-prose rounded-xl border border-dashed border-navy-200 bg-navy-50/60 p-8 text-center">
            <p className="text-sm font-medium text-navy-600">
              {project.demoNote}
            </p>
          </div>
        </CaseStudySection>

        {/* What Siddhant personally built */}
        <CaseStudySection title="What I Personally Built">
          <ul className="space-y-2.5">
            {project.personalWork.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon
                  width={18}
                  height={18}
                  className="mt-0.5 shrink-0 text-accent-600"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* What I Would Improve Next */}
        <CaseStudySection title="What I Would Improve Next">
          <ul className="space-y-2.5">
            {project.improveNext.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* Links footer */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-navy-100 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 hover:text-navy-900"
          >
            <ArrowLeftIcon width={16} height={16} />
            Back to all projects
          </Link>
          <div className="flex flex-wrap gap-3">
            {github ? (
              <LinkButton href={github} variant="secondary" external>
                <GitHubIcon width={18} height={18} />
                GitHub
              </LinkButton>
            ) : null}
            {liveDemo ? (
              <LinkButton href={liveDemo} variant="primary" external>
                <ExternalLinkIcon width={18} height={18} />
                Live demo
              </LinkButton>
            ) : (
              <span className="self-center text-sm text-navy-400">
                Demo being prepared
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
