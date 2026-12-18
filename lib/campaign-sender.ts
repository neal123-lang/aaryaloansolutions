import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { sendTemplateMessage } from "@/lib/whatsapp";
import { logOutboundMessage, renderTemplateBody } from "@/lib/inbox";

const BATCH_SIZE = 20;
const SEND_DELAY_MS = 150; // ~6 messages/second, well under Meta's throughput limit

export class CampaignError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export function campaignErrorResponse(error: unknown) {
  if (error instanceof CampaignError) {
    return NextResponse.json(
      { message: error.message },
      { status: error.status },
    );
  }
  console.error("Campaign error:", error);
  return NextResponse.json(
    { message: "Internal server error" },
    { status: 500 },
  );
}

export function parseCampaignId(value: string) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new CampaignError("Invalid campaign id.", 400);
  }
  return id;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function skipReason(contact: {
  status: string;
  whatsappConsent: string;
}): string | null {
  if (contact.status !== "ACTIVE") return "Contact is not active";
  if (contact.whatsappConsent !== "OPTED_IN")
    return "Contact has not opted in to WhatsApp";
  return null;
}

// Meta rejects variable values with newlines, tabs, 4+ spaces in a row, or empty text.
function cleanParam(value: string) {
  return (
    value
      .replace(/[\r\n\t]+/g, " ")
      .replace(/ {4,}/g, "   ")
      .trim() || "-"
  );
}

function buildBodyParams(
  templateParams: Prisma.JsonValue | null,
  name: string,
) {
  if (!Array.isArray(templateParams)) return [];
  return templateParams.map((value) =>
    cleanParam(String(value).replaceAll("{{name}}", name)),
  );
}

type SendableTemplate = {
  status: string;
  category: string;
  headerType: string | null;
  headerText: string | null;
  bodyText: string;
  components: Prisma.JsonValue | null;
};

/** Variable placeholders used in the template body, e.g. ["1", "2"]. */
export function getBodyVariables(bodyText: string): string[] {
  const matches = bodyText.match(/\{\{\s*(\w+)\s*\}\}/g) ?? [];
  return [...new Set(matches.map((m) => m.replace(/[{}\s]/g, "")))];
}

function normalizeParams(raw: unknown): string[] {
  if (raw === undefined || raw === null) return [];
  if (Array.isArray(raw)) return raw.map((v) => String(v));
  if (typeof raw === "object" && Object.keys(raw as object).length === 0)
    return [];
  throw new CampaignError("templateParams must be an array of values.", 400);
}

/**
 * Checks that a template can really be sent by this system, and that the
 * campaign supplies the right number of variable values. Failing here gives the
 * admin one clear error instead of thousands of FAILED rows.
 * Returns the cleaned list of body variable values.
 */
export function assertTemplateSendable(
  template: SendableTemplate,
  rawParams: unknown,
): string[] {
  if (template.status !== "APPROVED") {
    throw new CampaignError(
      "The selected template is not approved by Meta.",
      400,
    );
  }

  if (template.category === "AUTHENTICATION") {
    throw new CampaignError(
      "Authentication templates cannot be used for campaigns.",
      400,
    );
  }

  if (template.headerType && template.headerType !== "TEXT") {
    throw new CampaignError(
      `Templates with a ${template.headerType.toLowerCase()} header are not supported yet. Choose a text-only template.`,
      400,
    );
  }

  if (template.headerText && /\{\{/.test(template.headerText)) {
    throw new CampaignError(
      "Templates with variables in the header are not supported yet.",
      400,
    );
  }

  const components = Array.isArray(template.components)
    ? (template.components as any[])
    : [];

  const unsupportedComponent = components.some(
    (c) =>
      c?.type === "CAROUSEL" ||
      c?.type === "LIMITED_TIME_OFFER" ||
      (c?.type === "BUTTONS" &&
        Array.isArray(c.buttons) &&
        c.buttons.some(
          (b: any) =>
            ["FLOW", "COPY_CODE", "CATALOG", "MPM", "OTP"].includes(b?.type) ||
            (b?.type === "URL" && /\{\{/.test(b?.url ?? "")),
        )),
  );

  if (unsupportedComponent) {
    throw new CampaignError(
      "This template uses buttons or components that need extra data (dynamic URL, flow, carousel...). Choose a simpler template.",
      400,
    );
  }

  const params = normalizeParams(rawParams);
  const variables = getBodyVariables(template.bodyText);

  if (variables.some((v) => !/^\d+$/.test(v))) {
    throw new CampaignError(
      "Templates with named variables are not supported yet.",
      400,
    );
  }

  if (params.length !== variables.length) {
    throw new CampaignError(
      `This template needs ${variables.length} variable value(s) but ${params.length} were provided.`,
      400,
    );
  }

  if (params.some((p) => !p.trim())) {
    throw new CampaignError("Template variable values cannot be empty.", 400);
  }

  return params;
}

/** Recomputes the campaign counters from the recipient rows. */
export async function refreshCounters(campaignId: number) {
  const grouped = await prisma.campaignRecipient.groupBy({
    by: ["status"],
    where: { campaignId },
    _count: { _all: true },
  });

  const count = (status: string) =>
    grouped.find((g) => g.status === status)?._count._all ?? 0;

  await prisma.campaign.update({
    where: { id: campaignId },
    data: {
      totalRecipients: grouped.reduce((sum, g) => sum + g._count._all, 0),
      queuedCount: count("QUEUED") + count("PROCESSING"),
      sentCount: count("SENT"),
      failedCount: count("FAILED"),
      skippedCount: count("SKIPPED"),
    },
  });
}

/**
 * Called when the admin clicks "send".
 * - Scheduled campaign with a future time -> marks it SCHEDULED (cron sends it later).
 * - Otherwise -> builds the recipient list and returns mode "started".
 */
export async function startOrSchedule(campaignId: number) {
  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    select: { status: true, scheduleType: true, scheduledAt: true },
  });

  if (!campaign) throw new CampaignError("Campaign not found.", 404);

  if (campaign.status !== "DRAFT" && campaign.status !== "SCHEDULED") {
    throw new CampaignError("This campaign has already been started.", 409);
  }

  if (campaign.scheduleType === "SCHEDULED" && campaign.status === "DRAFT") {
    if (!campaign.scheduledAt || campaign.scheduledAt <= new Date()) {
      throw new CampaignError("Scheduled time must be in the future.", 400);
    }
    await prisma.campaign.update({
      where: { id: campaignId },
      data: { status: "SCHEDULED" },
    });
    return { mode: "scheduled" as const };
  }

  const summary = await prepareCampaign(campaignId);
  return { mode: "started" as const, ...summary };
}

/**
 * Builds the recipient rows (QUEUED for eligible contacts, SKIPPED with a reason
 * for the rest) and moves the campaign to RUNNING. Safe against double clicks.
 */
export async function prepareCampaign(campaignId: number) {
  const current = await prisma.campaign.findUnique({
    where: { id: campaignId },
    select: { status: true },
  });

  if (
    !current ||
    (current.status !== "DRAFT" && current.status !== "SCHEDULED")
  ) {
    throw new CampaignError("Campaign not found or already started.", 409);
  }

  // Atomic claim: only one request can move the campaign out of its current status.
  const claimed = await prisma.campaign.updateMany({
    where: { id: campaignId, status: current.status },
    data: { status: "QUEUING" },
  });

  if (claimed.count === 0) {
    throw new CampaignError("Campaign is already being started.", 409);
  }

  try {
    const campaign = await prisma.campaign.findUniqueOrThrow({
      where: { id: campaignId },
      include: { template: true },
    });

    assertTemplateSendable(campaign.template, campaign.templateParams);

    const contacts = await prisma.contact.findMany({
      where: campaign.audienceSegment
        ? { loanSegment: campaign.audienceSegment }
        : {},
      select: {
        id: true,
        name: true,
        phone: true,
        status: true,
        whatsappConsent: true,
      },
    });

    if (contacts.length === 0) {
      throw new CampaignError(
        "No contacts found for the selected category.",
        400,
      );
    }

    const now = new Date();

    const rows = contacts.map((contact) => {
      const reason = skipReason(contact);
      return {
        campaignId,
        contactId: contact.id,
        phoneSnapshot: contact.phone,
        nameSnapshot: contact.name,
        status: reason ? ("SKIPPED" as const) : ("QUEUED" as const),
        errorMessage: reason,
        queuedAt: reason ? null : now,
      };
    });

    const queued = rows.filter((r) => r.status === "QUEUED").length;

    if (queued === 0) {
      throw new CampaignError(
        "No eligible contacts. Contacts must be active and opted in to WhatsApp.",
        400,
      );
    }

    for (let i = 0; i < rows.length; i += 1000) {
      await prisma.campaignRecipient.createMany({
        data: rows.slice(i, i + 1000),
        skipDuplicates: true,
      });
    }

    await prisma.campaign.update({
      where: { id: campaignId },
      data: { status: "RUNNING", startedAt: now },
    });

    await refreshCounters(campaignId);

    return {
      totalRecipients: rows.length,
      queued,
      skipped: rows.length - queued,
    };
  } catch (error) {
    // Undo, so the admin can fix the problem and click send again.
    await prisma.campaignRecipient.deleteMany({ where: { campaignId } });
    await prisma.campaign.updateMany({
      where: { id: campaignId, status: "QUEUING" },
      data: { status: current.status },
    });
    throw error;
  }
}

/**
 * Sends all QUEUED recipients of a RUNNING campaign, one by one.
 * Stops quietly if the campaign is paused or cancelled.
 */
export async function processCampaign(campaignId: number) {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      include: { template: true },
    });

    if (!campaign) return;

    while (true) {
      const batch = await prisma.campaignRecipient.findMany({
        where: { campaignId, status: "QUEUED" },
        orderBy: { id: "asc" },
        take: BATCH_SIZE,
      });

      if (batch.length === 0) break;

      for (const recipient of batch) {
        const live = await prisma.campaign.findUnique({
          where: { id: campaignId },
          select: { status: true },
        });

        if (live?.status !== "RUNNING") {
          await refreshCounters(campaignId);
          return; // paused or cancelled
        }

        // Claim this recipient so it can never be sent twice.
        const claimed = await prisma.campaignRecipient.updateMany({
          where: { id: recipient.id, status: "QUEUED" },
          data: { status: "PROCESSING", attempts: { increment: 1 } },
        });

        if (claimed.count === 0) continue;

        const result = await sendTemplateMessage({
          to: recipient.phoneSnapshot,
          templateName: campaign.template.name,
          language: campaign.template.language,
          bodyParams: buildBodyParams(
            campaign.templateParams,
            recipient.nameSnapshot,
          ),
        });

        if (result.ok) {
          await prisma.campaignRecipient.update({
            where: { id: recipient.id },
            data: {
              status: "SENT",
              whatsappMessageId: result.messageId,
              sentAt: new Date(),
              errorCode: null,
              errorMessage: null,
            },
          });
          try {
            await logOutboundMessage({
              phone: recipient.phoneSnapshot,
              body: renderTemplateBody(
                campaign.template.bodyText,
                buildBodyParams(
                  campaign.templateParams,
                  recipient.nameSnapshot,
                ),
              ),
              whatsappMessageId: result.messageId,
            });
          } catch (e) {
            console.error("Inbox log failed:", e);
          }
        } else {
          await prisma.campaignRecipient.update({
            where: { id: recipient.id },
            data: {
              status: "FAILED",
              errorCode: result.errorCode,
              errorMessage: result.errorMessage,
              failedAt: new Date(),
            },
          });
        }

        await sleep(SEND_DELAY_MS);
      }

      await refreshCounters(campaignId);
    }

    await refreshCounters(campaignId);

    await prisma.campaign.updateMany({
      where: { id: campaignId, status: "RUNNING" },
      data: { status: "COMPLETED", completedAt: new Date() },
    });
  } catch (error) {
    console.error(`Campaign ${campaignId} processing failed:`, error);
    await prisma.campaign.updateMany({
      where: { id: campaignId, status: "RUNNING" },
      data: { status: "FAILED" },
    });
  }
}
