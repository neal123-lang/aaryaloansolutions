import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

const MAX_IDS = 1000;

// POST { ids: number[] } - permanently deletes the contacts and their campaign-recipient rows.
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  try {
    const body = await request.json().catch(() => null);

    const ids: number[] = Array.isArray(body?.ids)
      ? Array.from(
          new Set<number>(
            body.ids
              .map(Number)
              .filter((id: number) => Number.isInteger(id) && id > 0),
          ),
        )
      : [];

    if (ids.length === 0) {
      return NextResponse.json(
        { message: "Select at least one contact to delete." },
        { status: 400 },
      );
    }

    if (ids.length > MAX_IDS) {
      return NextResponse.json(
        { message: `You can delete at most ${MAX_IDS} contacts at once.` },
        { status: 400 },
      );
    }

    const [, result] = await prisma.$transaction([
      prisma.campaignRecipient.deleteMany({
        where: { contactId: { in: ids } },
      }),
      prisma.contact.deleteMany({ where: { id: { in: ids } } }),
    ]);

    return NextResponse.json({
      message: `${result.count} contact(s) deleted.`,
      deleted: result.count,
    });
  } catch (error) {
    console.error("Bulk delete contacts error:", error);

    return NextResponse.json(
      { message: "Failed to delete contacts." },
      { status: 500 },
    );
  }
}
