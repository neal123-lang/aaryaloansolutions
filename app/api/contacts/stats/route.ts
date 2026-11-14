import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

// GET /api/contacts/stats - totals for the summary cards
export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  const [total, active, optedIn, optedOut, unknown] = await Promise.all([
    prisma.contact.count(),
    prisma.contact.count({ where: { status: "ACTIVE" } }),
    prisma.contact.count({ where: { whatsappConsent: "OPTED_IN" } }),
    prisma.contact.count({ where: { whatsappConsent: "OPTED_OUT" } }),
    prisma.contact.count({ where: { whatsappConsent: "UNKNOWN" } }),
  ]);

  return NextResponse.json({ total, active, optedIn, optedOut, unknown });
}
