import { NextRequest, NextResponse } from "next/server";
import { Prisma, RecipientStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { campaignErrorResponse, parseCampaignId } from "@/lib/campaign-sender";

const STATUSES: RecipientStatus[] = [
  "QUEUED",
  "PROCESSING",
  "SENT",
  "FAILED",
  "SKIPPED",
];

// GET /api/campaigns/:id/recipients?status=FAILED&search=98&page=1&pageSize=25
export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const { response } = await requireAdmin();
  if (response) return response;

  try {
    const id = parseCampaignId((await ctx.params).id);
    const sp = req.nextUrl.searchParams;

    const status = sp.get("status")?.toUpperCase();
    const search = sp.get("search")?.trim();
    const page = Math.max(1, Number(sp.get("page")) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(sp.get("pageSize")) || 25),
    );

    const campaign = await prisma.campaign.findUnique({
      where: { id },
      select: {
        id: true,
        campaignName: true,
        status: true,
        totalRecipients: true,
        queuedCount: true,
        sentCount: true,
        failedCount: true,
        skippedCount: true,
        startedAt: true,
        completedAt: true,
        template: {
          select: {
            name: true,
            language: true,
            headerText: true,
            bodyText: true,
            footerText: true,
          },
        },
      },
    });

    if (!campaign) {
      return NextResponse.json(
        { message: "Campaign not found." },
        { status: 404 },
      );
    }

    const where: Prisma.CampaignRecipientWhereInput = { campaignId: id };

    if (status) {
      if (!STATUSES.includes(status as RecipientStatus)) {
        return NextResponse.json(
          { message: "Invalid status filter." },
          { status: 400 },
        );
      }
      where.status = status as RecipientStatus;
    }

    if (search) {
      where.OR = [
        { phoneSnapshot: { contains: search } },
        { nameSnapshot: { contains: search } },
      ];
    }

    const [total, recipients] = await Promise.all([
      prisma.campaignRecipient.count({ where }),
      prisma.campaignRecipient.findMany({
        where,
        orderBy: { id: "asc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          nameSnapshot: true,
          phoneSnapshot: true,
          status: true,
          errorCode: true,
          errorMessage: true,
          whatsappMessageId: true,
          attempts: true,
          queuedAt: true,
          sentAt: true,
          failedAt: true,
        },
      }),
    ]);

    return NextResponse.json({
      campaign,
      recipients,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    return campaignErrorResponse(error);
  }
}
