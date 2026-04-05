import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkAuth } from "@/lib/auth";

export async function GET() {
  if (!checkAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const projects = await prisma.project.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  if (!checkAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();

  const maxOrder = await prisma.project.aggregate({ _max: { sortOrder: true } });
  const nextOrder = (maxOrder._max.sortOrder ?? -1) + 1;

  const project = await prisma.project.create({
    data: {
      slug: data.slug,
      title: data.title,
      subtitle: data.subtitle,
      description: data.description,
      longDescription: data.longDescription,
      tags: JSON.stringify(data.tags || []),
      year: data.year,
      status: data.status,
      type: data.type,
      link: data.link || null,
      gradient: data.gradient,
      video: data.video || null,
      features: JSON.stringify(data.features || []),
      visibility: data.visibility || "public",
      sortOrder: nextOrder,
    },
  });

  return NextResponse.json(project);
}
