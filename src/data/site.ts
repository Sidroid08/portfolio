/**
 * Central site configuration.
 *
 * Edit these values to update contact links, location, and the resume file.
 * Links default to `null` where a verified URL is not yet available — the UI
 * gracefully hides any control whose link is `null`.
 */

export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: "Siddhant Jadhav",
  role: "Software Engineer focused on AI-powered backend systems",
  shortIntro:
    "I build backend systems, APIs, AI workflows, and production-style platforms using Python, FastAPI, GenAI, RAG, Docker, AWS, and modern database-backed architectures.",
  location: "Mumbai / Navi Mumbai / Pune / Remote",
  email: "siddhant823jadhav@gmail.com",

  // External profiles.
  github: "https://github.com/Sidroid08",
  linkedin: "https://www.linkedin.com/in/siddhant-jadhav-0016a1258/",

  // Resume file lives in /public. Replace /resume.pdf with the real file.
  resumePath: "/resume.pdf",

  // Used for absolute URLs in metadata / Open Graph. Update on deploy.
  // The social preview image is generated at build time by
  // src/app/opengraph-image.tsx — no static file to manage.
  url: "https://siddhant-jadhav.vercel.app",
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

/**
 * Availability statement used in the Contact section.
 * Intentionally framed around roles and work — never career stage.
 */
export const availability =
  "Open to AI Backend, Python Backend, GenAI Engineering, Backend Developer, Full-Stack Developer, and Software Engineer roles across Mumbai, Navi Mumbai, Pune, Remote, and Hybrid opportunities.";
