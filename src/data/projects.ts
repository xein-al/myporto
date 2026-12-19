import raw from './projects.json';

export interface Project {
  name: string;
  description: string;
  url: string;
  homepage: string;
  isPrivate: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  stargazerCount: number;
  forkCount: number;
  watcherCount: number;
  license?: string;
  primaryLanguage?: string;
  primaryLanguageHex?: string;
  topics: string[];
}

// Duplikat nama repo (fork + original) digabung: ambil yang paling baru di-update.
const byName = new Map<string, Project>();
for (const project of raw as Project[]) {
  const existing = byName.get(project.name);
  if (!existing || project.updatedAt > existing.updatedAt) byName.set(project.name, project);
}
export const projects = [...byName.values()];

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const languages = [...new Set(projects.map(p => p.primaryLanguage).filter(Boolean))] as string[];

export const totalStars = projects.reduce((sum, p) => sum + p.stargazerCount, 0);