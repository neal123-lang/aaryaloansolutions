// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";

// export async function GET(
//   request: Request,
//   { params }: { params: Promise<{ id: string }> },
// ) {
//   const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);

//   if (response) return response;

//   const { id } = await params;
//   const campaignId = Number(id);

//   // Validate numeric ID
//   if (!Number.isInteger(campaignId) || campaignId <= 0) {
//     return NextResponse.json({ error: "Invalid campaign ID" }, { status: 400 });
//   }

//   const campaign = await prisma.campaign.findUnique({
//     where: { id: campaignId },
//     include: {
//       template: true,
//       createdBy: {
//         select: {
//           id: true,
//           name: true,
//           email: true,
//         },
//       },
//       recipients: {
//         select: {
//           id: true,
//           nameSnapshot: true,
//           phoneSnapshot: true,
//           status: true,
//           errorMessage: true,
//           createdAt: true,
//         },
//         orderBy: {
//           createdAt: "desc",
//         },
//       },
//     },
//   });

//   if (!campaign) {
//     return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
//   }

//   return NextResponse.json({
//     success: true,
//     data: campaign,
//   });
// }
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

type RouteContext = { params: Promise<{ id: string }> };

// Campaign details + counters. The per-recipient list is NOT included here
// (it can be thousands of rows) - use GET /api/campaigns/:id/recipients instead.
export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const { id } = await params;
  const campaignId = Number(id);

  if (!Number.isInteger(campaignId) || campaignId <= 0) {
    return NextResponse.json(
      { message: "Invalid campaign ID." },
      { status: 400 },
    );
  }

  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    include: {
      template: true,
      createdBy: { select: { id: true, name: true, email: true } },
    },
  });

  if (!campaign) {
    return NextResponse.json(
      { message: "Campaign not found." },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: campaign });
}

// DELETE: only campaigns that never sent anything (draft or cancelled).
export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const { id } = await params;
  const campaignId = Number(id);

  if (!Number.isInteger(campaignId) || campaignId <= 0) {
    return NextResponse.json(
      { message: "Invalid campaign ID." },
      { status: 400 },
    );
  }

  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    select: { status: true },
  });

  if (!campaign) {
    return NextResponse.json(
      { message: "Campaign not found." },
      { status: 404 },
    );
  }

  if (campaign.status !== "DRAFT" && campaign.status !== "CANCELLED") {
    return NextResponse.json(
      { message: "Only draft or cancelled campaigns can be deleted." },
      { status: 409 },
    );
  }

  await prisma.campaign.deleteMany({
    where: { id: campaignId, status: { in: ["DRAFT", "CANCELLED"] } },
  });

  return NextResponse.json({ message: "Campaign deleted." });
}
