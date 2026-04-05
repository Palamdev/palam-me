import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkAuth } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!checkAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();
  const id = parseInt(params.id);

  const project = await prisma.project.update({
    where: { id },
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
    },
  });

  return NextResponse.json(project);
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  if (!checkAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id);
  await prisma.project.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
