# Portfolio — Aymen Cherif — Design

Approved by Aymen on 2026-12-19 (proposal in conversation, validated as-is).

## Intent
A deployable personal portfolio for Aymen Cherif, 2nd-year integrated prep (math–CS, physics option) at CY Tech, Paris (2025–2027). Show rigor and real code to recruiters and schools. Site language: English. Aymen must be able to edit content and add projects without touching components.

## Goals
- Hero, About, Projects (interactive cards), project detail pages, Skills, Education, Contact.
- Direct GitHub links per project; LinkedIn, GitHub, email.
- Responsive, fast, accessible (WCAG AA), SEO (meta, OG, sitemap, JSON-LD Person).
- Content separated from code: `src/data/profile.ts` + one Markdown file per project.

## Non-goals
- No CMS, no backend, no contact form (mailto link).
- No fake skill percentages, no invented achievements.

## Anti-goals
- Generic AI look (purple gradients, glows, emoji labels).
- Presenting unverified features as working (e.g. CY-Connect SDL build: absent from repo).

## Facts (verified 2026-12-19)
- Crash Tech (github.com/ryderofblock/Projet-Crash-Tech--MI-2-K): C99, ~1,300 lines, ONISR road-accident CSV 2005–2024, modes YEAR_DATA (static array), AGE_DATA (linked list, age pyramid, filters), CRASH_DATA (AVL tree → vehicles → victims), bonus PLACE_DU_MORT. Builds clean; tested on sample data. Authors Aymen Cherif & Yasser Torkani; Aymen 50/74 commits.
- CY-Connect (github.com/Mustapha-Matrab/Projet-Info-MI-5-B): C11 terminal Connect-5 with gravity, board rotations, win detection, save/load, player names. All commits by Mustapha Matrab; Aymen's contribution unknown → shown as "Team project", contribution left pending. Does not build on Linux (usleep, -Werror); SDL framework missing from repo.
- Skills named by Aymen: Python, SQL, PHP, JavaScript (DOM, AJAX), CSS. C evidenced by projects. No levels given → no levels shown; each skill lists the projects that use it.
- Languages: Arabic (native), French B2, English B2. Email aymche88@gmail.com, LinkedIn linkedin.com/in/aymen-cherif-400746235, GitHub github.com/aymen88-che.

## Approaches
1. **Astro + TypeScript + Tailwind (chosen)** — static HTML, minimal JS, content collections, free deploy on Vercel/Cloudflare Pages.
2. Next.js + React + Framer Motion — popular, heavier than needed.
Chosen by Claude (Aymen handed over technical choices); Aymen validated.

## Visual direction — "math notebook"
- Paper `#F5F2EA`, ink `#16161A`, single accent ink-blue `#1F3FBF`; auto dark mode via `prefers-color-scheme` + manual toggle.
- Type: Newsreader (display), IBM Plex Sans (body), IBM Plex Mono (labels/code). Self-hosted via Fontsource.
- Numbered sections (§1…), faint dot grid in hero, small AVL tree SVG on Crash Tech card, geometric "AC" monogram avatar (replaceable).
- Motion: section fade-in on scroll, card lift on hover; disabled under `prefers-reduced-motion`.

## Left to the builder
- Exact copy wording beyond the approved title/bio; spacing scale; component split.
- CV button renders only when `profile.cv` is set.
