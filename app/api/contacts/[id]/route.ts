// import { NextRequest, NextResponse } from "next/server";
// import { LoanSegment } from "@prisma/client";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";
// import { normalizePhone } from "@/lib/phone";

// type RouteContext = {
//   params: Promise<{ id: string }>;
// };

// const validSegments = new Set<string>(Object.values(LoanSegment));
// const validStatuses = ["ACTIVE", "INACTIVE", "BLOCKED"];

// export async function PATCH(request: NextRequest, context: RouteContext) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const { id } = await context.params;
//     const contactId = Number(id);

//     if (!Number.isInteger(contactId) || contactId <= 0) {
//       return NextResponse.json(
//         { message: "Invalid contact ID." },
//         { status: 400 },
//       );
//     }

//     const body = await request.json();

//     const data: any = {};

//     if (body.name !== undefined) {
//       if (
//         typeof body.name !== "string" ||
//         !body.name.trim() ||
//         body.name.trim().length > 150
//       ) {
//         return NextResponse.json(
//           { message: "Invalid contact name." },
//           { status: 400 },
//         );
//       }

//       data.name = body.name.trim();
//     }

//     if (body.email !== undefined) {
//       data.email =
//         typeof body.email === "string" && body.email.trim()
//           ? body.email.trim().toLowerCase()
//           : null;
//     }

//     if (body.phone !== undefined) {
//       const phone = normalizePhone(body.phone);

//       if (!phone) {
//         return NextResponse.json(
//           { message: "Invalid phone number." },
//           { status: 400 },
//         );
//       }

//       data.phone = phone;
//     }

//     if (body.loanSegment !== undefined) {
//       const segment =
//         typeof body.loanSegment === "string"
//           ? body.loanSegment
//               .trim()
//               .toUpperCase()
//               .replace(/[\s-]+/g, "_")
//           : "";

//       if (!validSegments.has(segment)) {
//         return NextResponse.json(
//           { message: "Invalid loan segment." },
//           { status: 400 },
//         );
//       }

//       data.loanSegment = segment;
//     }

//     if (body.status !== undefined) {
//       if (!validStatuses.includes(body.status)) {
//         return NextResponse.json(
//           { message: "Invalid contact status." },
//           { status: 400 },
//         );
//       }

//       data.status = body.status;
//     }

//     if (Object.keys(data).length === 0) {
//       return NextResponse.json(
//         { message: "No valid fields provided." },
//         { status: 400 },
//       );
//     }

//     const contact = await prisma.contact.update({
//       where: { id: contactId },
//       data,
//     });

//     return NextResponse.json({
//       message: "Contact updated successfully.",
//       contact,
//     });
//   } catch (error: any) {
//     console.error("Update contact error:", error);

//     if (error?.code === "P2025") {
//       return NextResponse.json(
//         { message: "Contact not found." },
//         { status: 404 },
//       );
//     }

//     if (error?.code === "P2002") {
//       return NextResponse.json(
//         { message: "Phone number already exists." },
//         { status: 409 },
//       );
//     }

//     return NextResponse.json(
//       { message: "Failed to update contact." },
//       { status: 500 },
//     );
//   }
// }

// // DELETE means deactivate, not physically delete.
// export async function DELETE(_request: NextRequest, context: RouteContext) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const { id } = await context.params;
//     const contactId = Number(id);

//     if (!Number.isInteger(contactId) || contactId <= 0) {
//       return NextResponse.json(
//         { message: "Invalid contact ID." },
//         { status: 400 },
//       );
//     }

//     await prisma.contact.update({
//       where: { id: contactId },
//       data: { status: "INACTIVE" },
//     });

//     return NextResponse.json({ message: "Contact deactivated successfully." });
//   } catch (error: any) {
//     if (error?.code === "P2025") {
//       return NextResponse.json(
//         { message: "Contact not found." },
//         { status: 404 },
//       );
//     }

//     return NextResponse.json(
//       { message: "Failed to deactivate contact." },
//       { status: 500 },
//     );
//   }
// }
import { NextRequest, NextResponse } from "next/server";
import { LoanSegment } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { normalizePhone } from "@/lib/phone";
import {
  parseCibil,
  parseLoanAmount,
  parseSalary,
} from "@/lib/contact-financials";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const validSegments = new Set<string>(Object.values(LoanSegment));
const validStatuses = ["ACTIVE", "INACTIVE", "BLOCKED"];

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

    const data: any = {};

    if (body.name !== undefined) {
      if (
        typeof body.name !== "string" ||
        !body.name.trim() ||
        body.name.trim().length > 150
      ) {
        return NextResponse.json(
          { message: "Invalid contact name." },
          { status: 400 },
        );
      }

      data.name = body.name.trim();
    }

    if (body.email !== undefined) {
      data.email =
        typeof body.email === "string" && body.email.trim()
          ? body.email.trim().toLowerCase()
          : null;
    }

    if (body.phone !== undefined) {
      const phone = normalizePhone(body.phone);

      if (!phone) {
        return NextResponse.json(
          { message: "Invalid phone number." },
          { status: 400 },
        );
      }

      data.phone = phone;
    }

    if (body.loanSegment !== undefined) {
      const segment =
        typeof body.loanSegment === "string"
          ? body.loanSegment
              .trim()
              .toUpperCase()
              .replace(/[\s-]+/g, "_")
          : "";

      if (!validSegments.has(segment)) {
        return NextResponse.json(
          { message: "Invalid loan segment." },
          { status: 400 },
        );
      }

      data.loanSegment = segment;
    }

    if (body.status !== undefined) {
      if (!validStatuses.includes(body.status)) {
        return NextResponse.json(
          { message: "Invalid contact status." },
          { status: 400 },
        );
      }

      data.status = body.status;
    }

    const financialFields = [
      ["salary", parseSalary],
      ["loanAmount", parseLoanAmount],
      ["cibil", parseCibil],
    ] as const;

    for (const [field, parser] of financialFields) {
      if (body[field] === undefined) continue;

      const parsed = parser(body[field]);
      if (!parsed.ok) {
        return NextResponse.json({ message: parsed.message }, { status: 400 });
      }

      data[field] = parsed.value;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { message: "No valid fields provided." },
        { status: 400 },
      );
    }

    const contact = await prisma.contact.update({
      where: { id: contactId },
      data,
    });

    return NextResponse.json({
      message: "Contact updated successfully.",
      contact,
    });
  } catch (error: any) {
    console.error("Update contact error:", error);

    if (error?.code === "P2025") {
      return NextResponse.json(
        { message: "Contact not found." },
        { status: 404 },
      );
    }

    if (error?.code === "P2002") {
      return NextResponse.json(
        { message: "Phone number already exists." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "Failed to update contact." },
      { status: 500 },
    );
  }
}

// DELETE permanently removes the contact (and its campaign-recipient rows).
// To only stop messaging a contact, PATCH { status: "INACTIVE" } instead.
export async function DELETE(_request: NextRequest, context: RouteContext) {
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

    // Recipient rows reference the contact without cascade, so remove them first.
    // Both statements run in one transaction: if the contact doesn't exist, nothing changes.
    await prisma.$transaction([
      prisma.campaignRecipient.deleteMany({ where: { contactId } }),
      prisma.contact.delete({ where: { id: contactId } }),
    ]);

    return NextResponse.json({ message: "Contact deleted successfully." });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return NextResponse.json(
        { message: "Contact not found." },
        { status: 404 },
      );
    }

    console.error("Delete contact error:", error);

    return NextResponse.json(
      { message: "Failed to delete contact." },
      { status: 500 },
    );
  }
}
