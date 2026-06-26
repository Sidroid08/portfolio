import Link from "next/link";
import { navLinks, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="container-content flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-base font-semibold text-navy-900">{site.name}</p>
          <p className="mt-1 text-sm text-navy-500">
            Software Engineer · AI-powered backend systems
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  className="text-navy-600 hover:text-navy-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md p-2 text-navy-600 hover:bg-navy-50 hover:text-navy-900"
            aria-label="Email Siddhant"
          >
            <MailIcon width={18} height={18} />
          </a>
          {site.github ? (
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-navy-600 hover:bg-navy-50 hover:text-navy-900"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon width={18} height={18} />
            </a>
          ) : null}
          {site.linkedin ? (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-navy-600 hover:bg-navy-50 hover:text-navy-900"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon width={18} height={18} />
            </a>
          ) : null}
        </div>
      </div>

      <div className="border-t border-navy-100">
        <div className="container-content py-4">
          <p className="text-xs text-navy-400">
            © {year} {site.name}. Built with Next.js, Tailwind CSS, and deployed
            on Vercel.
          </p>
        </div>
      </div>
    </footer>
  );
}
