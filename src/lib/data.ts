import { prisma } from "./prisma";
import { projects as hardcodedProjects } from "./projects";
import type { Project } from "./projects";

export async function getProjects(): Promise<Project[]> {
  // Always use hardcoded projects as source of truth for order and content
  // DB projects only used for admin-edited fields
  try {
    const dbProjects = await prisma.project.findMany();
    const dbMap = new Map(dbProjects.map((p) => [p.slug, p]));

    return hardcodedProjects.map((hp) => {
      const db = dbMap.get(hp.slug);
      if (!db) return hp;
      return {
        ...hp,
        // Override with DB values if admin edited them
        description: db.description || hp.description,
        longDescription: db.longDescription || hp.longDescription,
        video: db.video || hp.video,
        visibility: db.visibility || hp.visibility,
      };
    });
  } catch {
    return hardcodedProjects;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}
