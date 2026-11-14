import { NextRequest, NextResponse, after } from "next/server";
import { prisma } from "@/lib/prisma";
import { prepareCampaign, processCampaign } from "@/lib/campaign-sender";

export const maxDuration = 300;

// Call every minute:  curl -H "Authorization: Bearer $CRON_SECRET" https://your-site/api/cron/run-scheduled
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;

  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const due = await prisma.campaign.findMany({
    where: { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
    select: { id: true },
    orderBy: { scheduledAt: "asc" },
    take: 10,
  });

  const started: number[] = [];

  for (const { id } of due) {
    try {
      await prepareCampaign(id);
      started.push(id);
    } catch (error) {
      console.error(`Scheduled campaign ${id} could not start:`, error);
    }
  }

  if (started.length > 0) {
    // Run them one after another to stay within Meta's rate limits.
    after(async () => {
      for (const id of started) await processCampaign(id);
    });
  }

  return NextResponse.json({ started });
}
