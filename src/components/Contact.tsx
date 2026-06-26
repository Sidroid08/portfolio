import { availability, site } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import {
  GitHubIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
} from "./icons";

interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
}

/**
 * Contact — clear and direct. Email, LinkedIn, GitHub, location/availability.
 */
export function Contact() {
  const links: ContactLink[] = [
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      icon: <MailIcon />,
    },
    ...(site.linkedin
      ? [
          {
            label: "LinkedIn",
            value: "Connect on LinkedIn",
            href: site.linkedin,
            external: true,
            icon: <LinkedInIcon />,
          },
        ]
      : []),
    ...(site.github
      ? [
          {
            label: "GitHub",
            value: "View code on GitHub",
            href: site.github,
            external: true,
            icon: <GitHubIcon />,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-navy-100 bg-navy-50/50 py-20 sm:py-24"
    >
      <div className="container-content">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's talk"
          description={availability}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <FadeIn key={link.label}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-full items-center gap-4 rounded-xl border border-navy-100 bg-white p-5 transition-colors hover:border-accent-200 hover:bg-accent-50/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                  {link.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-navy-900">
                    {link.label}
                  </span>
                  <span className="block truncate text-sm text-navy-500">
                    {link.value}
                  </span>
                </span>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-6">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-navy-600">
            <LocationIcon width={18} height={18} className="text-accent-600" />
            {site.location}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
