# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static, deployable portfolio for Aymen Cherif per the approved design.

**Architecture:** Astro static site. Content lives in `src/data/profile.ts` (typed) and `src/content/projects/*.md` (content collection with zod schema). Components render content; no component contains personal copy.

**Tech Stack:** Astro 5, TypeScript (strict), Tailwind CSS 4 (Vite plugin), @astrojs/sitemap, Fontsource (Newsreader, IBM Plex Sans, IBM Plex Mono), Vitest, Playwright (e2e smoke + axe).

**Spec:** `docs/superpowers/specs/2026-12-19-portfolio-design.md`

## Global Constraints
- Site language English; `<html lang="en">`.
- Colors: paper `#F5F2EA`, ink `#16161A`, accent `#1F3FBF`; dark mode via `prefers-color-scheme` + toggle persisted in `localStorage("theme")`.
- No skill levels/percentages anywhere. No SDL feature claim for CY-Connect.
- CV button rendered only when `profile.cv` is a non-empty string.
- All motion wrapped in `@media (prefers-reduced-motion: no-preference)`.
- `npm run build` must succeed with zero errors; `astro check` zero errors.

## Review Focus
1. Project with no `demo`/`contribution` → page renders without empty headings (test in Task 2).
2. Phone width 375px → no horizontal scroll (e2e Task 4).
3. Keyboard-only user → skip link, visible focus, toggle reachable (e2e Task 4).
4. JS disabled → all content visible (reveal animation must not hide content without JS) (Task 3: `.reveal` hidden only under `html.js`).
5. Unknown URL → 404 page with link home (e2e Task 4).

---

### Task 1: Scaffold + content model
**Files:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `src/data/profile.ts`, `src/content/projects/crash-tech.md`, `src/content/projects/cy-connect.md`, `src/lib/skills.ts`, `tests/skills.test.ts`
**Interfaces — Produces:**
- `profile: Profile` with `{ name, title, tagline, bio: string[], location, school: {name, program, years}, languages: {name, level}[], email, links: {github, linkedin}, cv?: string, skills: {group: string, items: string[]}[], education: {school, program, years, detail}[] }`
- Collection `projects` schema: `{ title, summary, order:number, tech:string[], repo:url, team:string, role?:string, contribution?:string, status:string, visual:"tree"|"grid" }` + Markdown body.
- `projectsUsing(skill: string, projects: {data:{title,tech}}[]): string[]` in `src/lib/skills.ts` (case-insensitive match on `tech`).
- [ ] Test `projectsUsing("c", …)` returns `["Crash Tech","CY-Connect"]`; `projectsUsing("PHP", …)` returns `[]`.
- [ ] Implement, run `npx vitest run` → PASS, `npx astro check` → 0 errors. Commit.

### Task 2: Layout, project pages, SEO
**Files:** `src/layouts/Base.astro`, `src/components/Seo.astro`, `src/pages/projects/[slug].astro`, `src/pages/404.astro`, `src/styles/global.css`, `public/favicon.svg`, `public/robots.txt`
- Base: skip link, header nav, theme toggle (inline script sets `html.js` and theme before paint), footer.
- Seo: title, description, canonical, OG, JSON-LD `Person` on home.
- Project page: header, tech tags, repo link, body, "My role" section only if `role`/`contribution`, prev/next.
- [ ] Build; assert `dist/projects/cy-connect/index.html` contains no `My role` heading and `dist/projects/crash-tech/index.html` does. Commit.

### Task 3: Home sections
**Files:** `src/pages/index.astro`, `src/components/{Hero,About,ProjectCard,Projects,Skills,Education,Contact,Avatar,AvlTree,BoardGlyph}.astro`
- Sections numbered §1–§5; reveal-on-scroll via IntersectionObserver adding `.in`.
- [ ] Build; grep `dist/index.html` for each section id (`about`,`projects`,`skills`,`education`,`contact`). Commit.

### Task 4: Verification
**Files:** `tests/e2e/smoke.spec.ts`, `playwright.config.ts`
- [ ] Against `astro preview`: home 200, 404 page, no horizontal scroll at 375px, tab reaches skip link first, axe no serious/critical violations on home and a project page, screenshots desktop+mobile reviewed.
- [ ] README with run / add-project / deploy instructions. Commit.
