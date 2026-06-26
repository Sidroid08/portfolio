import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { Chip } from "./Chip";
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from "./icons";

interface ProjectCardProps {
  project: Project;
  /** Position used for ordered numbering. */
  index: number;
}

/**
 * Featured project card: title, summary, tech chips, proof bullets,
 * a small architecture preview, and honest links.
 *
 * Link honesty: any link that is `null` in the data is hidden. The Live Demo
 * shows neutral "Demo being prepared" text instead of a broken control.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const caseStudyHref = `/projects/${project.slug}`;
  const { github, liveDemo } = project.links;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Architecture preview */}
      <div className="border-b border-navy-100 bg-navy-50/60 p-4">
        <ArchitectureDiagram
          diagram={project.architecture}
          title={project.title}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-sm font-medium text-accent-600"
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-semibold text-navy-900">
            <Link
              href={caseStudyHref}
              className="after:absolute after:inset-0 after:content-[''] hover:text-accent-700"
            >
              {project.title}
            </Link>
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-navy-600">
          {project.summary}
        </p>

        {/* Tech chips */}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.techStack.slice(0, 6).map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>

        {/* Proof bullets */}
        <ul className="mt-5 space-y-2">
          {project.proofBullets.slice(0, 4).map((bullet) => (
            <li key={bullet} className="flex gap-2 text-sm text-navy-700">
              <CheckIcon
                width={16}
                height={16}
                className="mt-0.5 shrink-0 text-accent-600"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Links — relative z to sit above the card-wide overlay link */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-navy-100 pt-4 text-sm font-medium">
          <Link
            href={caseStudyHref}
            className="inline-flex items-center gap-1.5 text-accent-700 hover:text-accent-800"
          >
            Read case study
            <ArrowRightIcon width={16} height={16} />
          </Link>

          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-navy-600 hover:text-navy-900"
            >
              <GitHubIcon width={16} height={16} />
              GitHub
            </a>
          ) : null}

          {liveDemo ? (
            <a
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-navy-600 hover:text-navy-900"
            >
              <ExternalLinkIcon width={16} height={16} />
              Live demo
            </a>
          ) : (
            <span className="text-navy-400">Demo being prepared</span>
          )}
        </div>
      </div>
    </article>
  );
}
