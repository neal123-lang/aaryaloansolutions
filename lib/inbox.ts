import { prisma } from "@/lib/prisma";

function extractContent(m: any): {
  body: string | null;
  mediaId: string | null;
  mimeType: string | null;
} {
  switch (m.type) {
    case "text":
      return { body: m.text?.body ?? "", mediaId: null, mimeType: null };
    case "button": // tap on a template quick-reply button
      return {
        body: m.button?.text ?? m.button?.payload ?? "",
        mediaId: null,
        mimeType: null,
      };
    case "interactive":
      return {
        body:
          m.interactive?.button_reply?.title ??
          m.interactive?.list_reply?.title ??
          "",
        mediaId: null,
        mimeType: null,
      };
    case "image":
      return {
        body: m.image?.caption || "📷 Photo",
        mediaId: m.image?.id ?? null,
        mimeType: m.image?.mime_type ?? null,
      };
    case "video":
      return {
        body: m.video?.caption || "🎥 Video",
        mediaId: m.video?.id ?? null,
        mimeType: m.video?.mime_type ?? null,
      };
    case "audio":
      return {
        body: "🎵 Voice message",
        mediaId: m.audio?.id ?? null,
        mimeType: m.audio?.mime_type ?? null,
      };
    case "document":
      return {
        body: m.document?.caption || m.document?.filename || "📄 Document",
        mediaId: m.document?.id ?? null,
        mimeType: m.document?.mime_type ?? null,
      };
    case "sticker":
      return {
        body: "Sticker",
        mediaId: m.sticker?.id ?? null,
        mimeType: m.sticker?.mime_type ?? null,
      };
    case "location":
      return {
        body: `📍 ${m.location?.name || m.location?.address || `${m.location?.latitude}, ${m.location?.longitude}`}`,
        mediaId: null,
        mimeType: null,
      };
    case "reaction":
      return {
        body: `Reacted ${m.reaction?.emoji ?? ""}`.trim(),
        mediaId: null,
        mimeType: null,
      };
    default:
      return {
        body: `Unsupported message (${m.type})`,
        mediaId: null,
        mimeType: null,
      };
  }
}

/** Saves one message received from a customer (called by the webhook). */
export async function saveInboundMessage(m: any, profileName?: string | null) {
  if (!m?.id || !m?.from) return;

  // Meta retries webhooks, so never save the same message twice.
  const exists = await prisma.chatMessage.findUnique({
    where: { whatsappMessageId: m.id },
    select: { id: true },
  });
  if (exists) return;

  const phone = String(m.from);
  const sentAt = m.timestamp
    ? new Date(Number(m.timestamp) * 1000)
    : new Date();
  const { body, mediaId, mimeType } = extractContent(m);
  const preview = (body || `[${m.type}]`).slice(0, 255);

  const conversation = await prisma.conversation.upsert({
    where: { phone },
    create: {
      phone,
      profileName: profileName ?? null,
      lastMessageAt: sentAt,
      lastMessagePreview: preview,
      lastInboundAt: sentAt,
      unreadCount: 1,
    },
    update: {
      ...(profileName ? { profileName } : {}),
      lastMessageAt: sentAt,
      lastMessagePreview: preview,
      lastInboundAt: sentAt,
      unreadCount: { increment: 1 },
    },
  });

  await prisma.chatMessage.create({
    data: {
      conversationId: conversation.id,
      direction: "INBOUND",
      type: String(m.type).slice(0, 30),
      body,
      mediaId,
      mimeType,
      whatsappMessageId: m.id,
      status: "RECEIVED",
      sentAt,
    },
  });
}

/** Saves a message WE sent (campaign template) so it shows in the chat history. */
export async function logOutboundMessage(args: {
  phone: string;
  body: string;
  whatsappMessageId: string;
}) {
  const now = new Date();
  const preview = args.body.slice(0, 255);

  const conversation = await prisma.conversation.upsert({
    where: { phone: args.phone },
    create: {
      phone: args.phone,
      lastMessageAt: now,
      lastMessagePreview: preview,
    },
    update: { lastMessageAt: now, lastMessagePreview: preview },
  });

  await prisma.chatMessage.create({
    data: {
      conversationId: conversation.id,
      direction: "OUTBOUND",
      type: "template",
      body: args.body,
      whatsappMessageId: args.whatsappMessageId,
      status: "SENT",
      sentAt: now,
    },
  });
}

/** Fills {{1}}, {{name}} ... in the template body with the values that were sent. */
export function renderTemplateBody(bodyText: string, params: string[]) {
  const values = new Map<string, string>();
  return bodyText.replace(/\{\{\s*(\w+)\s*\}\}/g, (_match, key: string) => {
    if (!values.has(key)) values.set(key, params[values.size] ?? `{{${key}}}`);
    return values.get(key)!;
  });
}

const RANK: Record<string, number> = {
  QUEUED: 0,
  SENT: 1,
  DELIVERED: 2,
  READ: 3,
  FAILED: 4,
};

/** Updates the tick on a message we sent (sent / delivered / read / failed). */
export async function updateOutboundStatus(
  whatsappMessageId: string,
  metaStatus: string,
) {
  const next = (
    {
      sent: "SENT",
      delivered: "DELIVERED",
      read: "READ",
      failed: "FAILED",
    } as Record<string, string>
  )[metaStatus];
  if (!next) return;

  const message = await prisma.chatMessage.findUnique({
    where: { whatsappMessageId },
    select: { id: true, status: true },
  });
  if (!message) return;

  // Meta can deliver statuses out of order; never go backwards.
  if (next !== "FAILED" && RANK[next] <= RANK[message.status]) return;

  await prisma.chatMessage.update({
    where: { id: message.id },
    data: { status: next as any },
  });
}
