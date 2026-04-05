import { prisma } from "./prisma";
import { projects as hardcodedProjects } from "./projects";
import type { Project } from "./projects";

export async function getProjects(): Promise<Project[]> {
  try {
    const dbProjects = await prisma.project.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (dbProjects.length === 0) return hardcodedProjects;
    return dbProjects.map((p) => ({
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      description: p.description,
      longDescription: p.longDescription,
      tags: JSON.parse(p.tags) as string[],
      year: p.year,
      status: p.status,
      type: p.type,
      link: p.link || undefined,
      gradient: p.gradient,
      video: p.video || undefined,
      features: JSON.parse(p.features) as string[],
      visibility: p.visibility,
    }));
  } catch {
    return hardcodedProjects;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  try {
    const p = await prisma.project.findUnique({ where: { slug } });
    if (!p) return hardcodedProjects.find((hp) => hp.slug === slug);
    return {
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      description: p.description,
      longDescription: p.longDescription,
      tags: JSON.parse(p.tags) as string[],
      year: p.year,
      status: p.status,
      type: p.type,
      link: p.link || undefined,
      gradient: p.gradient,
      video: p.video || undefined,
      features: JSON.parse(p.features) as string[],
      visibility: p.visibility,
    };
  } catch {
    return hardcodedProjects.find((hp) => hp.slug === slug);
  }
}
