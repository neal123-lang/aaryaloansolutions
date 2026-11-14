import { NextRequest, NextResponse } from "next/server";
import { LoanSegment } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

// GET /api/campaigns/audience-preview?segment=HOME_LOAN   (omit segment = all contacts)
export async function GET(req: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const segment = req.nextUrl.searchParams.get("segment");

  if (segment && !Object.values(LoanSegment).includes(segment as LoanSegment)) {
    return NextResponse.json({ message: "Invalid segment." }, { status: 400 });
  }

  const where = segment ? { loanSegment: segment as LoanSegment } : {};

  const [total, eligible] = await Promise.all([
    prisma.contact.count({ where }),
    prisma.contact.count({
      where: { ...where, status: "ACTIVE", whatsappConsent: "OPTED_IN" },
    }),
  ]);

  return NextResponse.json({
    segment: segment ?? "ALL",
    total,
    eligible,
    skipped: total - eligible,
  });
}
