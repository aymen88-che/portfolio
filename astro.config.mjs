// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Replace with your final domain once deployed (used for canonical URLs and the sitemap).
const SITE = process.env.SITE_URL ?? 'https://aymen-cherif.vercel.app';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  markdown: { syntaxHighlight: false },
  // Cast: vitest installs a newer Vite than Astro, and their plugin types differ slightly.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
