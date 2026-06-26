# Siddhant Jadhav — Portfolio

Personal portfolio for **Siddhant Jadhav**, a Software Engineer focused on
AI-powered backend systems. Built with **Next.js (App Router)**, **TypeScript**,
and **Tailwind CSS**, and deployable on **Vercel**.

## Stack

- Next.js 14 (App Router, React Server Components)
- TypeScript (strict)
- Tailwind CSS
- No animation library — subtle motion via a small `FadeIn` component
  (IntersectionObserver + CSS), fully `prefers-reduced-motion` aware

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx              # Root layout, SEO metadata, JSON-LD, Nav + Footer
    page.tsx               # Single-page homepage (all sections)
    globals.css            # Design tokens, focus states, reduced-motion rules
    opengraph-image.tsx    # Build-time social preview image (1200x630)
    icon.svg               # Favicon (SJ monogram)
    sitemap.ts / robots.ts # SEO
    not-found.tsx          # 404
    projects/[slug]/page.tsx  # Reusable case-study template
  components/              # Reusable, presentational components
  data/
    site.ts                # Name, contact links, resume path, site URL  <-- edit me
    projects.ts            # All project + case-study content            <-- edit me
    skills.ts              # Skill groups
    experience.ts          # Experience + engineering highlights
public/
  resume.pdf               # Placeholder resume                          <-- replace me
```

## Editing content

All content lives in `src/data/` — no component edits needed for routine updates.

### Links & contact (`src/data/site.ts`)
- `github`, `linkedin` — set to verified profile URLs (or `null` to hide).
- `email`, `location` — contact details.
- `resumePath` — defaults to `/resume.pdf`.
- `url` — your deployed origin (used for canonical URLs, sitemap, OG tags).

### Projects (`src/data/projects.ts`)
Each project drives **both** its featured card and its `/projects/[slug]`
case study. Link fields default to `null`:

- A `null` `github` / `liveDemo` link is **hidden** in the UI, or shown as
  neutral copy ("Demo being prepared"). Set a real URL to reveal the control.
- `// TODO:` comments mark values to fill in. Nothing fake is rendered publicly.
- `architecture` is a structured tier/node model rendered as a clean SVG by
  `ArchitectureDiagram` — edit the data, not the SVG.

### Resume
Replace `public/resume.pdf` with the real file (keep the same filename, or
update `resumePath` in `site.ts`).

## Engineering notes

- **Accessibility:** semantic landmarks, skip link, visible focus states,
  keyboard-navigable nav/menu, labelled sections, alt/aria on diagrams,
  no hover-only content.
- **Performance:** static generation, no heavy client JS, system fonts,
  inline SVG icons (no icon library).
- **Motion:** soft fade-ins and smooth scroll only; everything reduces or
  disables under `prefers-reduced-motion`.
- **SEO:** per-route metadata, Open Graph + Twitter, sitemap, robots, and
  Person JSON-LD.

## Deploy (Vercel)

1. Push to a Git repo.
2. Import into Vercel — framework preset **Next.js** is auto-detected.
3. Set the production domain, then update `url` in `src/data/site.ts`.
