import { siC, siCss, siGit, siGnu, siJavascript, siPhp, siPython, siGithub, siGnubash } from 'simple-icons';

export interface Icon { path: string; hex: string }

// Brand icons (Simple Icons, CC0). Skills without a brand get a lettered badge instead.
const map: Record<string, Icon> = {
  c: siC,
  python: siPython,
  php: siPhp,
  javascript: siJavascript,
  css: siCss,
  'git & github': siGit,
  git: siGit,
  github: siGithub,
  gcc: siGnu,
  make: siGnubash,
};

/** Icon for a skill name, or null when there is no brand icon for it. */
export function iconFor(name: string): Icon | null {
  return map[name.trim().toLowerCase()] ?? null;
}
