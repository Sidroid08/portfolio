/**
 * Professional experience.
 * No metrics are invented — only add numbers that have been verified.
 */

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Python Developer",
    company: "VPN Digital Services Pvt. Ltd.",
    period: "Aug 2025 – Feb 2026",
    bullets: [
      "Built Python-based backend workflows for multimedia forensic analysis across video, image, and audio files.",
      "Worked on structured backend logic for case-based file processing and metadata extraction.",
      "Supported large-file processing workflows and automated report-related tasks.",
      "Used modular code organization, typed schemas, testing practices, Docker, and CI-oriented development.",
      "Improved manual analysis workflows through backend automation and structured processing.",
    ],
  },
];

/**
 * Sharp, scannable proof points shown in the Engineering Highlights section.
 */
export const engineeringHighlights: string[] = [
  "Built multi-tenant backend systems with authentication, RBAC, API keys, and organization-level access control.",
  "Developed AI/RAG workflows using Python, FastAPI, LLM APIs, and structured backend services.",
  "Designed REST APIs, database schemas, background workers, and deployment-ready Docker setups.",
  "Created project documentation with architecture diagrams, setup guides, API references, and recruiter-facing case studies.",
  "Focused on backend reliability, clean code organization, validation, testing, and production-style development practices.",
];
