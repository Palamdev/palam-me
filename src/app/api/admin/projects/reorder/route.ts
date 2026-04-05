import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkAuth } from "@/lib/auth";

export async function PUT(request: Request) {
  if (!checkAuth()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { items } = await request.json();

  for (const item of items as { id: number; sortOrder: number }[]) {
    await prisma.project.update({
      where: { id: item.id },
      data: { sortOrder: item.sortOrder },
    });
  }

  return NextResponse.json({ success: true });
}
