import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  try {
    const { id } = await context.params;
    const contactId = Number(id);

    if (!Number.isInteger(contactId) || contactId <= 0) {
      return NextResponse.json(
        { message: "Invalid contact ID." },
        { status: 400 },
      );
    }

    const body = await request.json();

    const consent = body.whatsappConsent;
    const consentSource =
      typeof body.consentSource === "string" ? body.consentSource.trim() : "";

    if (!["OPTED_IN", "OPTED_OUT", "UNKNOWN"].includes(consent)) {
      return NextResponse.json(
        { message: "Invalid consent value." },
        { status: 400 },
      );
    }

    if (consent === "OPTED_IN" && !consentSource) {
      return NextResponse.json(
        {
          message:
            "Consent source is required when marking a contact as opted in.",
        },
        { status: 400 },
      );
    }

    const updateData: any = {
      whatsappConsent: consent,
    };

    if (consent === "OPTED_IN") {
      updateData.consentSource = consentSource;
      updateData.consentAt = new Date();
      updateData.optedOutAt = null;
    } else if (consent === "OPTED_OUT") {
      updateData.optedOutAt = new Date();
    } else {
      updateData.consentSource = null;
      updateData.consentAt = null;
    }

    const contact = await prisma.contact.update({
      where: { id: contactId },
      data: updateData,
      select: {
        id: true,
        name: true,
        phone: true,
        whatsappConsent: true,
        consentSource: true,
        consentAt: true,
        optedOutAt: true,
      },
    });

    return NextResponse.json({
      message: "WhatsApp consent updated.",
      contact,
    });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json(
        { message: "Contact not found." },
        { status: 404 },
      );
    }

    console.error("Consent update error:", error);

    return NextResponse.json(
      { message: "Failed to update consent." },
      { status: 500 },
    );
  }
}
