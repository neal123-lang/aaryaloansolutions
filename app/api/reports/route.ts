import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

/**
 * GET /api/reports?period=7d|30d|90d|12m
 * GET /api/reports?from=2026-10-01&to=2026-10-31   (custom range, max 366 days)
 *
 * All dates are calendar days in India time (IST, UTC+05:30).
 * Numbers come from your own database (the results of the WhatsApp API calls).
 */

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 86_400_000;
const PERIOD_DAYS: Record<string, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
  "12m": 365,
};
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const todayIst = () =>
  new Date(Date.now() + IST_OFFSET_MS).toISOString().slice(0, 10);

function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function dayCount(from: string, to: string) {
  return (
    Math.round(
      (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
        DAY_MS,
    ) + 1
  );
}

// Start of an IST calendar day, as a UTC instant.
const istStart = (date: string) => new Date(`${date}T00:00:00+05:30`);

function weekStart(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const offset = (d.getUTCDay() + 6) % 7; // Monday = 0
  d.setUTCDate(d.getUTCDate() - offset);
  return d.toISOString().slice(0, 10);
}

function labelFor(key: string, granularity: "day" | "week" | "month") {
  if (granularity === "month") {
    return new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  return new Date(`${key}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  });
}

async function totalsFor(from: string, to: string) {
  const gte = istStart(from);
  const lt = istStart(addDays(to, 1));

  const [sent, failed, skipped, campaigns, contactsAdded] = await Promise.all([
    prisma.campaignRecipient.count({ where: { sentAt: { gte, lt } } }),
    prisma.campaignRecipient.count({
      where: { status: "FAILED", failedAt: { gte, lt } },
    }),
    prisma.campaignRecipient.count({
      where: { status: "SKIPPED", createdAt: { gte, lt } },
    }),
    prisma.campaign.count({ where: { createdAt: { gte, lt } } }),
    prisma.contact.count({ where: { createdAt: { gte, lt } } }),
  ]);

  const attempted = sent + failed;

  return {
    sent,
    failed,
    skipped,
    attempted,
    successRate:
      attempted > 0 ? Math.round((sent / attempted) * 1000) / 10 : null,
    campaigns,
    contactsAdded,
  };
}

export async function GET(request: NextRequest) {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  try {
    const sp = request.nextUrl.searchParams;

    let from: string;
    let to: string;

    const fromParam = sp.get("from");
    const toParam = sp.get("to");

    if (fromParam || toParam) {
      if (
        !fromParam ||
        !toParam ||
        !DATE_RE.test(fromParam) ||
        !DATE_RE.test(toParam) ||
        Number.isNaN(Date.parse(`${fromParam}T00:00:00Z`)) ||
        Number.isNaN(Date.parse(`${toParam}T00:00:00Z`))
      ) {
        return NextResponse.json(
          { message: "from and to must be valid dates in YYYY-MM-DD format." },
          { status: 400 },
        );
      }

      if (fromParam > toParam) {
        return NextResponse.json(
          { message: "The start date must be before the end date." },
          { status: 400 },
        );
      }

      if (dayCount(fromParam, toParam) > 366) {
        return NextResponse.json(
          { message: "The date range can be at most 366 days." },
          { status: 400 },
        );
      }

      from = fromParam;
      to = toParam;
    } else {
      const period = sp.get("period") ?? "30d";
      const days = PERIOD_DAYS[period];

      if (!days) {
        return NextResponse.json(
          { message: "Invalid period." },
          { status: 400 },
        );
      }

      to = todayIst();
      from = addDays(to, -(days - 1));
    }

    const days = dayCount(from, to);
    const granularity: "day" | "week" | "month" =
      days <= 31 ? "day" : days <= 120 ? "week" : "month";

    const previousTo = addDays(from, -1);
    const previousFrom = addDays(previousTo, -(days - 1));

    const gte = istStart(from);
    const lt = istStart(addDays(to, 1));

    const [
      totals,
      previous,
      sentRows,
      failedRows,
      campaignRows,
      templateGroups,
      failureGroups,
      totalContacts,
      consentGroups,
      segmentGroups,
    ] = await Promise.all([
      totalsFor(from, to),
      totalsFor(previousFrom, previousTo),

      prisma.$queryRaw<{ day: string; count: bigint }[]>`
        SELECT DATE_FORMAT(CONVERT_TZ(sentAt, '+00:00', '+05:30'), '%Y-%m-%d') AS day,
               COUNT(*) AS count
        FROM campaign_recipients
        WHERE sentAt >= ${gte} AND sentAt < ${lt}
        GROUP BY day`,

      prisma.$queryRaw<{ day: string; count: bigint }[]>`
        SELECT DATE_FORMAT(CONVERT_TZ(failedAt, '+00:00', '+05:30'), '%Y-%m-%d') AS day,
               COUNT(*) AS count
        FROM campaign_recipients
        WHERE status = 'FAILED' AND failedAt >= ${gte} AND failedAt < ${lt}
        GROUP BY day`,

      prisma.campaign.findMany({
        where: { startedAt: { gte, lt } },
        orderBy: { startedAt: "desc" },
        take: 50,
        select: {
          id: true,
          campaignName: true,
          objective: true,
          audienceSegment: true,
          status: true,
          totalRecipients: true,
          sentCount: true,
          failedCount: true,
          skippedCount: true,
          startedAt: true,
          template: { select: { name: true } },
        },
      }),

      prisma.campaign.groupBy({
        by: ["templateId"],
        where: { startedAt: { gte, lt } },
        _sum: { sentCount: true, failedCount: true, totalRecipients: true },
        _count: { id: true },
      }),

      prisma.campaignRecipient.groupBy({
        by: ["errorCode"],
        where: { status: "FAILED", failedAt: { gte, lt } },
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 5,
      }),

      prisma.contact.count(),
      prisma.contact.groupBy({ by: ["whatsappConsent"], _count: { id: true } }),
      prisma.contact.groupBy({ by: ["loanSegment"], _count: { id: true } }),
    ]);

    /* ---------------------------- chart buckets --------------------------- */

    const sentByDay = new Map(sentRows.map((r) => [r.day, Number(r.count)]));
    const failedByDay = new Map(
      failedRows.map((r) => [r.day, Number(r.count)]),
    );

    const buckets = new Map<
      string,
      { label: string; sent: number; failed: number }
    >();

    for (let i = 0; i < days; i++) {
      const day = addDays(from, i);
      const key =
        granularity === "day"
          ? day
          : granularity === "week"
            ? weekStart(day)
            : day.slice(0, 7);

      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = { label: labelFor(key, granularity), sent: 0, failed: 0 };
        buckets.set(key, bucket);
      }

      bucket.sent += sentByDay.get(day) ?? 0;
      bucket.failed += failedByDay.get(day) ?? 0;
    }

    /* ------------------------------ templates ----------------------------- */

    const templateIds = templateGroups.map((g) => g.templateId);
    const templateRecords = templateIds.length
      ? await prisma.whatsAppTemplate.findMany({
          where: { id: { in: templateIds } },
          select: { id: true, name: true, language: true },
        })
      : [];

    const templates = templateGroups
      .map((group) => {
        const record = templateRecords.find((t) => t.id === group.templateId);

        return {
          id: group.templateId,
          name: record?.name ?? `Template #${group.templateId}`,
          language: record?.language ?? "",
          campaigns: group._count.id,
          sent: group._sum.sentCount ?? 0,
          failed: group._sum.failedCount ?? 0,
          recipients: group._sum.totalRecipients ?? 0,
        };
      })
      .sort((a, b) => b.sent - a.sent)
      .slice(0, 8);

    /* --------------------------- failure reasons -------------------------- */

    const failureReasons = await Promise.all(
      failureGroups.map(async (group) => {
        const sample = await prisma.campaignRecipient.findFirst({
          where: {
            status: "FAILED",
            errorCode: group.errorCode,
            failedAt: { gte, lt },
          },
          select: { errorMessage: true },
        });

        return {
          code: group.errorCode ?? "UNKNOWN",
          count: group._count.id,
          message: sample?.errorMessage ?? null,
        };
      }),
    );

    /* ------------------------------- contacts ----------------------------- */

    const consentCount = (value: string) =>
      consentGroups.find((g) => g.whatsappConsent === value)?._count.id ?? 0;

    return NextResponse.json({
      range: { from, to, days, granularity, previousFrom, previousTo },
      totals,
      previous,
      chart: Array.from(buckets.values()),
      campaigns: campaignRows.map((c) => ({
        id: c.id,
        campaignName: c.campaignName,
        objective: c.objective,
        audienceSegment: c.audienceSegment,
        status: c.status,
        totalRecipients: c.totalRecipients,
        sentCount: c.sentCount,
        failedCount: c.failedCount,
        skippedCount: c.skippedCount,
        startedAt: c.startedAt,
        templateName: c.template.name,
      })),
      templates,
      failureReasons,
      contacts: {
        total: totalContacts,
        optedIn: consentCount("OPTED_IN"),
        optedOut: consentCount("OPTED_OUT"),
        unknown: consentCount("UNKNOWN"),
        bySegment: segmentGroups
          .map((g) => ({ segment: g.loanSegment, count: g._count.id }))
          .sort((a, b) => b.count - a.count),
      },
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Reports error:", error);

    return NextResponse.json(
      { message: "Unable to build the report." },
      { status: 500 },
    );
  }
}
