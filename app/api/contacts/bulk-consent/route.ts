import { NextRequest, NextResponse } from "next/server";
import { LoanSegment, Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

/**
 * Marks many existing contacts as opted in, in one request.
 * Body: { consentSource: "Website lead form, Nov 2026",
 *         ids?: number[]            // specific contacts, OR
 *         segment?: "HOME_LOAN" | ... | "ALL" }
 *
 * Only touches ACTIVE contacts whose consent is still UNKNOWN.
 * Contacts who OPTED_OUT are never re-opted-in by this route.
 * Use only when you genuinely hold their consent.
 */
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  try {
    const body = await request.json().catch(() => null);

    const consentSource =
      typeof body?.consentSource === "string" ? body.consentSource.trim() : "";

    if (!consentSource || consentSource.length > 255) {
      return NextResponse.json(
        { message: "Consent source (max 255 characters) is required." },
        { status: 400 },
      );
    }

    const where: Prisma.ContactWhereInput = {
      status: "ACTIVE",
      whatsappConsent: "UNKNOWN",
    };

    if (Array.isArray(body.ids)) {
      const ids = body.ids.map(Number);

      if (
        ids.length === 0 ||
        ids.length > 10000 ||
        ids.some((n: number) => !Number.isInteger(n) || n <= 0)
      ) {
        return NextResponse.json(
          { message: "ids must be 1 to 10,000 valid contact IDs." },
          { status: 400 },
        );
      }

      where.id = { in: ids };
    } else if (typeof body.segment === "string") {
      const segment = body.segment
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, "_");

      if (segment !== "ALL") {
        if (!Object.values(LoanSegment).includes(segment as LoanSegment)) {
          return NextResponse.json(
            { message: "Invalid segment." },
            { status: 400 },
          );
        }
        where.loanSegment = segment as LoanSegment;
      }
    } else {
      return NextResponse.json(
        {
          message: "Provide either ids or segment (use ALL for every contact).",
        },
        { status: 400 },
      );
    }

    const result = await prisma.contact.updateMany({
      where,
      data: {
        whatsappConsent: "OPTED_IN",
        consentSource,
        consentAt: new Date(),
        optedOutAt: null,
      },
    });

    return NextResponse.json({
      message: `${result.count} contacts marked as opted in.`,
      updated: result.count,
    });
  } catch (error) {
    console.error("Bulk consent error:", error);

    return NextResponse.json(
      { message: "Failed to update consent." },
      { status: 500 },
    );
  }
}
