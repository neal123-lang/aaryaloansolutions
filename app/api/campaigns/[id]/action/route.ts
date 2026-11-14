import { NextRequest, NextResponse, after } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  CampaignError,
  campaignErrorResponse,
  parseCampaignId,
  processCampaign,
  refreshCounters,
} from "@/lib/campaign-sender";

export const maxDuration = 300;

const ACTIONS = ["pause", "resume", "cancel", "retry"] as const;
type Action = (typeof ACTIONS)[number];

// POST /api/campaigns/:id/action   body: { "action": "pause" | "resume" | "cancel" | "retry" }
export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const { response } = await requireAdmin();
  if (response) return response;

  try {
    const id = parseCampaignId((await ctx.params).id);
    const body = await req.json().catch(() => ({}));
    const action = body?.action as Action;

    if (!ACTIONS.includes(action)) {
      throw new CampaignError(
        "action must be pause, resume, cancel or retry.",
        400,
      );
    }

    if (action === "pause") {
      const r = await prisma.campaign.updateMany({
        where: { id, status: "RUNNING" },
        data: { status: "PAUSED" },
      });
      if (r.count === 0)
        throw new CampaignError("Only a running campaign can be paused.", 409);
      return NextResponse.json({ message: "Campaign paused." });
    }

    if (action === "resume") {
      const r = await prisma.campaign.updateMany({
        where: { id, status: "PAUSED" },
        data: { status: "RUNNING" },
      });
      if (r.count === 0)
        throw new CampaignError("Only a paused campaign can be resumed.", 409);

      // Recover recipients stuck in PROCESSING (e.g. server restarted mid-send).
      await prisma.campaignRecipient.updateMany({
        where: {
          campaignId: id,
          status: "PROCESSING",
          updatedAt: { lt: new Date(Date.now() - 2 * 60 * 1000) },
        },
        data: { status: "QUEUED" },
      });

      after(() => processCampaign(id));
      return NextResponse.json({ message: "Campaign resumed." });
    }

    if (action === "cancel") {
      const r = await prisma.campaign.updateMany({
        where: {
          id,
          status: { in: ["DRAFT", "SCHEDULED", "RUNNING", "PAUSED"] },
        },
        data: { status: "CANCELLED", completedAt: new Date() },
      });
      if (r.count === 0)
        throw new CampaignError("This campaign cannot be cancelled.", 409);

      await prisma.campaignRecipient.updateMany({
        where: { campaignId: id, status: "QUEUED" },
        data: { status: "SKIPPED", errorMessage: "Campaign cancelled" },
      });
      await refreshCounters(id);
      return NextResponse.json({ message: "Campaign cancelled." });
    }

    // retry: re-send only the FAILED recipients
    const failed = await prisma.campaignRecipient.count({
      where: { campaignId: id, status: "FAILED" },
    });
    if (failed === 0)
      throw new CampaignError("There are no failed messages to retry.", 400);

    const r = await prisma.campaign.updateMany({
      where: { id, status: { in: ["COMPLETED", "FAILED"] } },
      data: { status: "RUNNING", completedAt: null },
    });
    if (r.count === 0) {
      throw new CampaignError(
        "Retry is only possible after the campaign has finished.",
        409,
      );
    }

    await prisma.campaignRecipient.updateMany({
      where: { campaignId: id, status: "FAILED" },
      data: {
        status: "QUEUED",
        errorCode: null,
        errorMessage: null,
        failedAt: null,
        queuedAt: new Date(),
      },
    });
    await refreshCounters(id);

    after(() => processCampaign(id));
    return NextResponse.json({
      message: `Retrying ${failed} failed messages.`,
    });
  } catch (error) {
    return campaignErrorResponse(error);
  }
}
