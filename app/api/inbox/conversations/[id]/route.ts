import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

// GET /api/inbox/conversations/:id  -> full chat; also marks it as read
export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const { id } = await params;
  const conversationId = Number(id);
  if (!Number.isInteger(conversationId) || conversationId <= 0) {
    return NextResponse.json(
      { message: "Invalid conversation ID." },
      { status: 400 },
    );
  }

  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });
  if (!conversation) {
    return NextResponse.json(
      { message: "Conversation not found." },
      { status: 404 },
    );
  }

  const [latest, contact] = await Promise.all([
    prisma.chatMessage.findMany({
      where: { conversationId },
      orderBy: { sentAt: "desc" },
      take: 500,
      select: {
        id: true,
        direction: true,
        type: true,
        body: true,
        status: true,
        sentAt: true,
      },
    }),
    prisma.contact.findUnique({
      where: { phone: conversation.phone },
      select: { name: true, loanSegment: true },
    }),
  ]);

  if (conversation.unreadCount > 0) {
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { unreadCount: 0 },
    });
  }

  return NextResponse.json({
    conversation: {
      id: conversation.id,
      phone: conversation.phone,
      name: contact?.name ?? conversation.profileName ?? null,
      loanSegment: contact?.loanSegment ?? null,
      lastMessageAt: conversation.lastMessageAt,
      lastMessagePreview: conversation.lastMessagePreview,
      unreadCount: 0,
    },
    messages: latest.reverse(),
  });
}
