import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

export async function GET() {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const result = await prisma.conversation.aggregate({
    where: { lastInboundAt: { not: null } },
    _sum: { unreadCount: true },
  });

  return NextResponse.json({ count: result._sum.unreadCount ?? 0 });
}
