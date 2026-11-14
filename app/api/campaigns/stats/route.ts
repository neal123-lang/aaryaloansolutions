import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

// GET /api/campaigns/stats - totals for the campaign list summary cards
export async function GET() {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const [grouped, sums] = await Promise.all([
    prisma.campaign.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.campaign.aggregate({
      _sum: {
        totalRecipients: true,
        queuedCount: true,
        sentCount: true,
        failedCount: true,
        skippedCount: true,
      },
    }),
  ]);

  const byStatus: Record<string, number> = {};
  let totalCampaigns = 0;

  for (const row of grouped) {
    byStatus[row.status] = row._count._all;
    totalCampaigns += row._count._all;
  }

  return NextResponse.json({
    totalCampaigns,
    byStatus,
    totalRecipients: sums._sum.totalRecipients ?? 0,
    queued: sums._sum.queuedCount ?? 0,
    sent: sums._sum.sentCount ?? 0,
    failed: sums._sum.failedCount ?? 0,
    skipped: sums._sum.skippedCount ?? 0,
  });
}
