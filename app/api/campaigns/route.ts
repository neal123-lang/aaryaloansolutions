// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";

// const audienceToSegment: Record<string, string | null> = {
//   PERSONAL_LOAN_PROSPECTS: "PERSONAL_LOAN",
//   BUSINESS_LOAN_PROSPECTS: "BUSINESS_LOAN",
//   HOME_LOAN_PROSPECTS: "HOME_LOAN",
//   ALL_ELIGIBLE_CONTACTS: null,
// };

// export async function POST(request: Request) {
//   const { admin, response } = await requireAdmin([
//     "SUPER_ADMIN",
//     "ADMIN",
//   ]);

//   if (response) return response;

//   try {
//     const body = await request.json();

//     const {
//       campaignName,
//       objective,
//       audience,
//       templateId,
//       templateParams,
//     } = body;

//     if (
//       !campaignName?.trim() ||
//       !objective ||
//       !audience ||
//       !templateId
//     ) {
//       return NextResponse.json(
//         { error: "Campaign name, objective, audience, and template are required" },
//         { status: 400 }
//       );
//     }

//     if (!audienceToSegment.hasOwnProperty(audience)) {
//       return NextResponse.json(
//         { error: "Invalid audience" },
//         { status: 400 }
//       );
//     }

//     const template = await prisma.whatsAppTemplate.findUnique({
//       where: { id: templateId },
//     });

//     if (!template || template.status !== "APPROVED") {
//       return NextResponse.json(
//         { error: "Selected WhatsApp template is not approved" },
//         { status: 400 }
//       );
//     }

//     const loanSegment = audienceToSegment[audience];

//     const contacts = await prisma.contact.findMany({
//       where: {
//         status: "ACTIVE",
//         whatsappConsent: "OPTED_IN",
//         ...(loanSegment ? { loanSegment: loanSegment as any } : {}),
//       },
//       select: {
//         id: true,
//         name: true,
//         phone: true,
//       },
//     });

//     if (contacts.length === 0) {
//       return NextResponse.json(
//         { error: "No eligible opted-in contacts found for this audience" },
//         { status: 400 }
//       );
//     }

//     const campaign = await prisma.campaign.create({
//       data: {
//         campaignName: campaignName.trim(),
//         objective,
//         audience,
//         scheduleType: "IMMEDIATE",
//         status: "DRAFT",
//         templateId,
//         templateParams: templateParams ?? {},
//         createdById: admin.id,
//         totalRecipients: contacts.length,
//         recipients: {
//           create: contacts.map((contact) => ({
//             contactId: contact.id,
//             phoneSnapshot: contact.phone,
//             nameSnapshot: contact.name,
//             status: "PENDING",
//           })),
//         },
//       },
//       include: {
//         template: true,
//         _count: {
//           select: {
//             recipients: true,
//           },
//         },
//       },
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Campaign created successfully",
//         data: campaign,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Create campaign error:", error);

//     return NextResponse.json(
//       { error: "Failed to create campaign" },
//       { status: 500 }
//     );
//   }
// }

// export async function GET(request: Request) {
//   const { response } = await requireAdmin([
//     "SUPER_ADMIN",
//     "ADMIN",
//   ]);

//   if (response) return response;

//   const { searchParams } = new URL(request.url);

//   const page = Math.max(1, Number(searchParams.get("page") || 1));
//   const limit = Math.min(
//     100,
//     Math.max(1, Number(searchParams.get("limit") || 20))
//   );

//   const status = searchParams.get("status");
//   const search = searchParams.get("search");

//   const where: any = {};

//   if (status) where.status = status;

//   if (search) {
//     where.campaignName = {
//       contains: search,
//     };
//   }

//   const [campaigns, total] = await Promise.all([
//     prisma.campaign.findMany({
//       where,
//       include: {
//         template: {
//           select: {
//             id: true,
//             name: true,
//             language: true,
//             status: true,
//           },
//         },
//         createdBy: {
//           select: {
//             id: true,
//             name: true,
//             email: true,
//           },
//         },
//         _count: {
//           select: {
//             recipients: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//       skip: (page - 1) * limit,
//       take: limit,
//     }),
//     prisma.campaign.count({ where }),
//   ]);

//   return NextResponse.json({
//     success: true,
//     data: campaigns,
//     pagination: {
//       page,
//       limit,
//       total,
//       totalPages: Math.ceil(total / limit),
//     },
//   });
// }

import { NextRequest, NextResponse, after } from "next/server";
import { CampaignStatus, LoanSegment, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  assertTemplateSendable,
  CampaignError,
  campaignErrorResponse,
  processCampaign,
  startOrSchedule,
} from "@/lib/campaign-sender";

export const maxDuration = 300;

const OBJECTIVES = [
  "LEAD_GENERATION",
  "PRODUCT_AWARENESS",
  "FOLLOW_UP",
  "CUSTOMER_ENGAGEMENT",
];

// Older audience values from the first version of the form.
const LEGACY_AUDIENCE: Record<string, LoanSegment | null> = {
  PERSONAL_LOAN_PROSPECTS: "PERSONAL_LOAN",
  BUSINESS_LOAN_PROSPECTS: "BUSINESS_LOAN",
  HOME_LOAN_PROSPECTS: "HOME_LOAN",
  ALL_ELIGIBLE_CONTACTS: null,
};

// "lead-generation", "Lead generation" and "LEAD_GENERATION" are all accepted.
const normalizeEnum = (value: unknown) =>
  typeof value === "string"
    ? value
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, "_")
    : "";

function resolveSegment(body: any): LoanSegment | null {
  const raw = body.audienceSegment ?? body.audience;

  // Required on purpose: a missing field must never silently mean "everyone".
  if (raw === undefined || raw === null || raw === "") {
    throw new CampaignError(
      "audienceSegment is required (use ALL to target all eligible contacts).",
      400,
    );
  }

  const key = normalizeEnum(raw);

  if (key === "ALL") return null;
  if (key in LEGACY_AUDIENCE) return LEGACY_AUDIENCE[key];
  if (Object.values(LoanSegment).includes(key as LoanSegment))
    return key as LoanSegment;

  throw new CampaignError("Invalid audience segment.", 400);
}

export async function POST(request: NextRequest) {
  const { admin, response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  try {
    const body = await request.json().catch(() => null);
    if (!body) throw new CampaignError("Invalid request body.", 400);

    const campaignName =
      typeof body.campaignName === "string" ? body.campaignName.trim() : "";

    if (!campaignName || campaignName.length > 191) {
      throw new CampaignError(
        "Campaign name is required (max 191 characters).",
        400,
      );
    }

    const objective = normalizeEnum(body.objective);
    if (!OBJECTIVES.includes(objective)) {
      throw new CampaignError("Invalid campaign objective.", 400);
    }

    const audienceSegment = resolveSegment(body);

    const templateId = Number(body.templateId);
    if (!Number.isInteger(templateId) || templateId <= 0) {
      throw new CampaignError("A valid templateId is required.", 400);
    }

    const scheduleType = normalizeEnum(body.scheduleType || "IMMEDIATE");
    if (scheduleType !== "IMMEDIATE" && scheduleType !== "SCHEDULED") {
      throw new CampaignError(
        "scheduleType must be IMMEDIATE or SCHEDULED.",
        400,
      );
    }

    let scheduledAt: Date | null = null;
    if (scheduleType === "SCHEDULED") {
      scheduledAt = new Date(body.scheduledAt);
      if (
        Number.isNaN(scheduledAt.getTime()) ||
        scheduledAt.getTime() < Date.now() + 60_000
      ) {
        throw new CampaignError(
          "Scheduled time must be at least one minute in the future.",
          400,
        );
      }
    }

    const template = await prisma.whatsAppTemplate.findUnique({
      where: { id: templateId },
    });
    if (!template) throw new CampaignError("Template not found.", 404);

    const templateParams = assertTemplateSendable(
      template,
      body.templateParams,
    );

    const eligible = await prisma.contact.count({
      where: {
        status: "ACTIVE",
        whatsappConsent: "OPTED_IN",
        ...(audienceSegment ? { loanSegment: audienceSegment } : {}),
      },
    });

    if (eligible === 0) {
      throw new CampaignError(
        "No eligible opted-in contacts found for this audience.",
        400,
      );
    }

    // Recipients are created when the campaign is launched, not here.
    const created = await prisma.campaign.create({
      data: {
        campaignName,
        objective: objective as any,
        audienceSegment,
        scheduleType: scheduleType as any,
        scheduledAt,
        status: "DRAFT",
        templateId,
        templateParams,
        createdById: admin!.id,
      },
    });

    // Optional: create and launch/schedule in one request.
    let launchMode: "started" | "scheduled" | null = null;
    let launchError: string | null = null;

    if (body.launch === true) {
      try {
        const result = await startOrSchedule(created.id);
        launchMode = result.mode;
        if (result.mode === "started") {
          after(() => processCampaign(created.id));
        }
      } catch (error) {
        if (error instanceof CampaignError) launchError = error.message;
        else throw error;
      }
    }

    const campaign = await prisma.campaign.findUnique({
      where: { id: created.id },
      include: {
        template: {
          select: { id: true, name: true, language: true, status: true },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: launchError
          ? "Campaign saved as draft, but it could not be launched."
          : "Campaign created successfully.",
        data: campaign,
        eligibleContacts: eligible,
        launch: launchMode,
        launchError,
      },
      { status: 201 },
    );
  } catch (error) {
    return campaignErrorResponse(error);
  }
}

export async function GET(request: NextRequest) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  const sp = request.nextUrl.searchParams;

  const page = Math.max(1, Number(sp.get("page")) || 1);
  const limit = Math.min(100, Math.max(1, Number(sp.get("limit")) || 20));
  const status = sp.get("status")?.toUpperCase();
  const search = sp.get("search")?.trim();

  const where: Prisma.CampaignWhereInput = {};

  if (status) {
    if (!Object.values(CampaignStatus).includes(status as CampaignStatus)) {
      return NextResponse.json(
        { message: "Invalid status filter." },
        { status: 400 },
      );
    }
    where.status = status as CampaignStatus;
  }

  if (search) where.campaignName = { contains: search };

  // audienceSegment=ALL -> campaigns for all eligible contacts; or a loan segment.
  const segment = sp.get("audienceSegment")?.trim().toUpperCase();

  if (segment) {
    if (segment === "ALL") {
      where.audienceSegment = null;
    } else if (Object.values(LoanSegment).includes(segment as LoanSegment)) {
      where.audienceSegment = segment as LoanSegment;
    } else {
      return NextResponse.json(
        { message: "Invalid audience segment filter." },
        { status: 400 },
      );
    }
  }

  const [campaigns, total] = await Promise.all([
    prisma.campaign.findMany({
      where,
      include: {
        template: {
          select: { id: true, name: true, language: true, status: true },
        },
        createdBy: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.campaign.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: campaigns,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}
