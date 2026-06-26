/**
 * Skills grouped into clean categories.
 * Rendered as grouped chips/compact cards — no skill bars.
 */

export interface SkillCategory {
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Backend",
    items: [
      "FastAPI",
      "REST APIs",
      "Node.js",
      "Express.js",
      "Authentication",
      "RBAC",
      "API Keys",
    ],
  },
  {
    title: "AI / GenAI",
    items: [
      "LLM APIs",
      "RAG",
      "LLM Agents",
      "Embeddings",
      "Prompt Engineering",
      "AI Workflow Design",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "Redis", "Prisma"],
  },
  {
    title: "DevOps / Cloud",
    items: ["Docker", "AWS", "Vercel", "GitHub Actions", "CI/CD basics"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
  },
];
