import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export async function GET(request: Request) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);

  if (response) return response;

  const { searchParams } = new URL(request.url);

  const status = searchParams.get("status");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit") || 20)),
  );

  const where: any = {};

  if (status) where.status = status;
  if (category) where.category = category;

  if (search) {
    where.OR = [
      { name: { contains: search } },
      { bodyText: { contains: search } },
    ];
  }

  const [templates, total] = await Promise.all([
    prisma.whatsAppTemplate.findMany({
      where,
      orderBy: { name: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.whatsAppTemplate.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: templates,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}
