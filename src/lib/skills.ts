export interface ProjectLike {
  data: { title: string; tech: string[] };
}

/** Titles of the projects whose `tech` list contains `skill` (case-insensitive). */
export function projectsUsing(skill: string, projects: ProjectLike[]): string[] {
  const s = skill.trim().toLowerCase();
  return projects.filter((p) => p.data.tech.some((t) => t.trim().toLowerCase() === s)).map((p) => p.data.title);
}
