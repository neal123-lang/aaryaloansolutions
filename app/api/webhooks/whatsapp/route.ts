import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { refreshCounters } from "@/lib/campaign-sender";
import { saveInboundMessage, updateOutboundStatus } from "@/lib/inbox";

export const runtime = "nodejs";

// Meta calls this once when you save the webhook URL in the dashboard.
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  if (
    p.get("hub.mode") === "subscribe" &&
    p.get("hub.verify_token") === process.env.WHATSAPP_VERIFY_TOKEN
  ) {
    return new NextResponse(p.get("hub.challenge") ?? "", { status: 200 });
  }
  return new NextResponse("Forbidden", { status: 403 });
}

function validSignature(raw: string, header: string | null) {
  const secret = process.env.META_APP_SECRET;
  if (!secret) return false;
  if (!header) return false;
  const expected =
    "sha256=" + crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(header);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Meta sends message status updates here (sent / delivered / read / failed).
export async function POST(req: NextRequest) {
  const raw = await req.text();

  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) {
    return new NextResponse("Invalid signature", { status: 401 });
  }

  try {
    const body = JSON.parse(raw);
    if (process.env.WHATSAPP_DEBUG === "true") {
      console.log("[WA WEBHOOK]", JSON.stringify(body));
    }
    const touched = new Set<number>();

    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        for (const s of change.value?.statuses ?? []) {
          // NEW: keep the chat ticks in sync (sent / delivered / read / failed)
          if (s.id) {
            try {
              await updateOutboundStatus(s.id, s.status);
            } catch (e) {
              console.error("Inbox status update failed:", e);
            }
          }
          if (s.status !== "failed" || !s.id) continue;

          const err = s.errors?.[0];
          const recipient = await prisma.campaignRecipient.findUnique({
            where: { whatsappMessageId: s.id },
            select: { id: true, campaignId: true },
          });
          if (!recipient) continue;

          await prisma.campaignRecipient.update({
            where: { id: recipient.id },
            data: {
              status: "FAILED",
              errorCode: String(err?.code ?? "UNKNOWN"),
              errorMessage: String(
                err?.error_data?.details ||
                  err?.message ||
                  err?.title ||
                  "Delivery failed",
              ).slice(0, 1000),
              failedAt: new Date(),
            },
          });
          touched.add(recipient.campaignId);
        }
        // NEW: messages that customers send to your number
        const profileNames = new Map<string, string>();
        for (const c of change.value?.contacts ?? []) {
          if (c.wa_id && c.profile?.name)
            profileNames.set(c.wa_id, c.profile.name);
        }

        for (const m of change.value?.messages ?? []) {
          try {
            await saveInboundMessage(m, profileNames.get(m.from));
          } catch (e) {
            console.error("Inbox save failed:", e);
          }
        }
      }
    }

    for (const id of touched) await refreshCounters(id);
  } catch (e) {
    console.error("WhatsApp webhook error:", e);
  }

  // Always 200, otherwise Meta keeps retrying.
  return NextResponse.json({ ok: true });
}
