import { NextRequest, NextResponse, after } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import {
  campaignErrorResponse,
  parseCampaignId,
  processCampaign,
  startOrSchedule,
} from "@/lib/campaign-sender";

export const maxDuration = 300;

export async function POST(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const { response } = await requireAdmin();
  if (response) return response;

  try {
    const id = parseCampaignId((await ctx.params).id);
    const result = await startOrSchedule(id);

    if (result.mode === "started") {
      // Respond immediately, keep sending in the background.
      after(() => processCampaign(id));
    }

    return NextResponse.json({
      message:
        result.mode === "scheduled"
          ? "Campaign scheduled."
          : "Campaign started. Messages are being sent.",
      ...result,
    });
  } catch (error) {
    return campaignErrorResponse(error);
  }
}
