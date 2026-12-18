import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

// GET /api/inbox/conversations?search=&unread=1
export async function GET(request: NextRequest) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const sp = request.nextUrl.searchParams;
  const search = sp.get("search")?.trim();
  const unreadOnly = sp.get("unread") === "1";

  // Only people who have actually replied.
  const where: Prisma.ConversationWhereInput = { lastInboundAt: { not: null } };
  if (unreadOnly) where.unreadCount = { gt: 0 };

  if (search) {
    const matchedContacts = await prisma.contact.findMany({
      where: { name: { contains: search } },
      select: { phone: true },
      take: 200,
    });
    where.OR = [
      { phone: { contains: search.replace(/\D/g, "") || search } },
      { profileName: { contains: search } },
      { phone: { in: matchedContacts.map((c) => c.phone) } },
    ];
  }

  const [conversations, unread] = await Promise.all([
    prisma.conversation.findMany({
      where,
      orderBy: { lastMessageAt: "desc" },
      take: 100,
    }),
    prisma.conversation.aggregate({
      where: { lastInboundAt: { not: null } },
      _sum: { unreadCount: true },
    }),
  ]);

  const contacts = await prisma.contact.findMany({
    where: { phone: { in: conversations.map((c) => c.phone) } },
    select: { phone: true, name: true, loanSegment: true },
  });
  const byPhone = new Map(contacts.map((c) => [c.phone, c]));

  return NextResponse.json({
    totalUnread: unread._sum.unreadCount ?? 0,
    conversations: conversations.map((c) => ({
      id: c.id,
      phone: c.phone,
      name: byPhone.get(c.phone)?.name ?? c.profileName ?? null,
      loanSegment: byPhone.get(c.phone)?.loanSegment ?? null,
      lastMessageAt: c.lastMessageAt,
      lastMessagePreview: c.lastMessagePreview,
      unreadCount: c.unreadCount,
    })),
  });
}
