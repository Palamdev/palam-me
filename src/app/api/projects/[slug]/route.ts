import { NextResponse } from "next/server";
import { getProjectBySlug, getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  const project = await getProjectBySlug(params.slug);
  const allProjects = await getProjects();

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const otherProjects = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return NextResponse.json({ project, otherProjects });
}
