// import { NextRequest, NextResponse } from "next/server";
// import {
//   ContactStatus,
//   LoanSegment,
//   Prisma,
//   WhatsAppConsentStatus,
// } from "@prisma/client";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";
// import { normalizePhone } from "@/lib/phone";

// export const runtime = "nodejs";

// const normalizeEnum = (value: unknown) =>
//   typeof value === "string"
//     ? value
//         .trim()
//         .toUpperCase()
//         .replace(/[\s-]+/g, "_")
//     : "";

// // GET /api/contacts?page=1&limit=20&search=&loanSegment=HOME_LOAN&status=ACTIVE&whatsappConsent=OPTED_IN
// export async function GET(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   const sp = request.nextUrl.searchParams;

//   const page = Math.max(1, Number(sp.get("page")) || 1);
//   const limit = Math.min(100, Math.max(1, Number(sp.get("limit")) || 20));
//   const search = sp.get("search")?.trim();

//   const loanSegment = normalizeEnum(sp.get("loanSegment"));
//   const status = normalizeEnum(sp.get("status"));
//   const consent = normalizeEnum(sp.get("whatsappConsent"));

//   const where: Prisma.ContactWhereInput = {};

//   if (loanSegment) {
//     if (!Object.values(LoanSegment).includes(loanSegment as LoanSegment)) {
//       return NextResponse.json(
//         { message: "Invalid loanSegment filter." },
//         { status: 400 },
//       );
//     }
//     where.loanSegment = loanSegment as LoanSegment;
//   }

//   if (status) {
//     if (!Object.values(ContactStatus).includes(status as ContactStatus)) {
//       return NextResponse.json(
//         { message: "Invalid status filter." },
//         { status: 400 },
//       );
//     }
//     where.status = status as ContactStatus;
//   }

//   if (consent) {
//     if (
//       !Object.values(WhatsAppConsentStatus).includes(
//         consent as WhatsAppConsentStatus,
//       )
//     ) {
//       return NextResponse.json(
//         { message: "Invalid consent filter." },
//         { status: 400 },
//       );
//     }
//     where.whatsappConsent = consent as WhatsAppConsentStatus;
//   }

//   if (search) {
//     where.OR = [
//       { name: { contains: search } },
//       { phone: { contains: search.replace(/\D/g, "") || search } },
//       { email: { contains: search } },
//     ];
//   }

//   const [contacts, total] = await Promise.all([
//     prisma.contact.findMany({
//       where,
//       orderBy: { createdAt: "desc" },
//       skip: (page - 1) * limit,
//       take: limit,
//     }),
//     prisma.contact.count({ where }),
//   ]);

//   return NextResponse.json({
//     success: true,
//     data: contacts,
//     pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
//   });
// }

// // POST: add one contact (JSON body)
// export async function POST(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const body = await request.json().catch(() => null);

//     if (!body) {
//       return NextResponse.json(
//         { message: "Invalid request body." },
//         { status: 400 },
//       );
//     }

//     const name = typeof body.name === "string" ? body.name.trim() : "";
//     const phone = normalizePhone(body.phone);
//     const email =
//       typeof body.email === "string" && body.email.trim()
//         ? body.email.trim().toLowerCase()
//         : null;
//     const loanSegment = normalizeEnum(body.loanSegment);

//     if (!name || name.length > 150) {
//       return NextResponse.json(
//         { message: "Name is required (max 150 characters)." },
//         { status: 400 },
//       );
//     }

//     if (!phone) {
//       return NextResponse.json(
//         { message: "Invalid phone number." },
//         { status: 400 },
//       );
//     }

//     if (email && email.length > 191) {
//       return NextResponse.json(
//         { message: "Email is too long." },
//         { status: 400 },
//       );
//     }

//     if (!Object.values(LoanSegment).includes(loanSegment as LoanSegment)) {
//       return NextResponse.json(
//         { message: "Invalid loan segment." },
//         { status: 400 },
//       );
//     }

//     // Consent is never assumed. It is only recorded if the admin states it with a source.
//     const optedIn = normalizeEnum(body.whatsappConsent) === "OPTED_IN";
//     const consentSource =
//       typeof body.consentSource === "string" ? body.consentSource.trim() : "";

//     if (optedIn && (!consentSource || consentSource.length > 255)) {
//       return NextResponse.json(
//         {
//           message:
//             "Consent source (max 255 characters) is required when marking a contact as opted in.",
//         },
//         { status: 400 },
//       );
//     }

//     const contact = await prisma.contact.create({
//       data: {
//         name,
//         phone,
//         email,
//         loanSegment: loanSegment as LoanSegment,
//         status: "ACTIVE",
//         whatsappConsent: optedIn ? "OPTED_IN" : "UNKNOWN",
//         consentSource: optedIn ? consentSource : null,
//         consentAt: optedIn ? new Date() : null,
//       },
//     });

//     return NextResponse.json(
//       { message: "Contact added successfully.", contact },
//       { status: 201 },
//     );
//   } catch (error: any) {
//     if (error?.code === "P2002") {
//       return NextResponse.json(
//         { message: "Phone number already exists." },
//         { status: 409 },
//       );
//     }

//     console.error("Create contact error:", error);

//     return NextResponse.json(
//       { message: "Failed to add contact." },
//       { status: 500 },
//     );
//   }
// }

// import { NextRequest, NextResponse } from "next/server";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";

// export const runtime = "nodejs";

// // GET /api/contacts?page=1&limit=20&search=John&loanSegment=PERSONAL_LOAN&status=ACTIVE
// export async function GET(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const { searchParams } = new URL(request.url);

//     const page = Math.max(1, Number(searchParams.get("page") || 1));
//     const limit = Math.min(
//       100,
//       Math.max(1, Number(searchParams.get("limit") || 20)),
//     );

//     const search = searchParams.get("search")?.trim() || "";
//     const loanSegment = searchParams.get("loanSegment");
//     const status = searchParams.get("status");
//     const consent = searchParams.get("consent");

//     const where: any = {};

//     if (search) {
//       where.OR = [
//         { name: { contains: search } },
//         { phone: { contains: search } },
//         { email: { contains: search } },
//       ];
//     }

//     if (
//       loanSegment &&
//       ["PERSONAL_LOAN", "BUSINESS_LOAN", "HOME_LOAN", "OTHER"].includes(
//         loanSegment,
//       )
//     ) {
//       where.loanSegment = loanSegment;
//     }

//     if (status && ["ACTIVE", "INACTIVE", "BLOCKED"].includes(status)) {
//       where.status = status;
//     }

//     if (consent && ["OPTED_IN", "OPTED_OUT", "UNKNOWN"].includes(consent)) {
//       where.whatsappConsent = consent;
//     }

//     const [contacts, total] = await Promise.all([
//       prisma.contact.findMany({
//         where,
//         skip: (page - 1) * limit,
//         take: limit,
//         orderBy: { createdAt: "desc" },
//       }),
//       prisma.contact.count({ where }),
//     ]);

//     return NextResponse.json({
//       contacts,
//       pagination: {
//         page,
//         limit,
//         total,
//         totalPages: Math.ceil(total / limit),
//       },
//     });
//   } catch (error) {
//     console.error("List contacts error:", error);

//     return NextResponse.json(
//       { message: "Failed to fetch contacts." },
//       { status: 500 },
//     );
//   }
// }

// // POST /api/contacts
// export async function POST(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const body = await request.json();

//     const name = typeof body.name === "string" ? body.name.trim() : "";
//     const phone = typeof body.phone === "string" ? body.phone.trim() : "";
//     const email =
//       typeof body.email === "string" ? body.email.trim().toLowerCase() : null;

//     const validSegments = [
//       "PERSONAL_LOAN",
//       "BUSINESS_LOAN",
//       "HOME_LOAN",
//       "OTHER",
//     ];

//     if (!name || !phone || !validSegments.includes(body.loanSegment)) {
//       return NextResponse.json(
//         { message: "Name, phone and valid loan segment are required." },
//         { status: 400 },
//       );
//     }

//     // Do not silently opt contacts into WhatsApp.
//     const consent = body.whatsappConsent || "UNKNOWN";

//     if (!["OPTED_IN", "OPTED_OUT", "UNKNOWN"].includes(consent)) {
//       return NextResponse.json(
//         { message: "Invalid WhatsApp consent status." },
//         { status: 400 },
//       );
//     }

//     if (consent === "OPTED_IN" && !body.consentSource) {
//       return NextResponse.json(
//         { message: "Consent source is required for opted-in contacts." },
//         { status: 400 },
//       );
//     }

//     const existing = await prisma.contact.findUnique({
//       where: { phone },
//     });

//     if (existing) {
//       return NextResponse.json(
//         { message: "A contact with this phone number already exists." },
//         { status: 409 },
//       );
//     }

//     const contact = await prisma.contact.create({
//       data: {
//         name,
//         phone,
//         email: email || null,
//         loanSegment: body.loanSegment,
//         status: "ACTIVE",
//         whatsappConsent: consent,
//         consentSource: consent === "OPTED_IN" ? body.consentSource : null,
//         consentAt: consent === "OPTED_IN" ? new Date() : null,
//       },
//     });

//     return NextResponse.json(
//       { message: "Contact created successfully.", contact },
//       { status: 201 },
//     );
//   } catch (error) {
//     console.error("Create contact error:", error);

//     return NextResponse.json(
//       { message: "Failed to create contact." },
//       { status: 500 },
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import {
  ContactStatus,
  LoanSegment,
  Prisma,
  WhatsAppConsentStatus,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { normalizePhone } from "@/lib/phone";
import {
  parseCibil,
  parseLoanAmount,
  parseSalary,
} from "@/lib/contact-financials";

export const runtime = "nodejs";

const normalizeEnum = (value: unknown) =>
  typeof value === "string"
    ? value
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, "_")
    : "";

// GET /api/contacts?page=1&limit=20&search=&loanSegment=HOME_LOAN&status=ACTIVE&whatsappConsent=OPTED_IN
export async function GET(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  const sp = request.nextUrl.searchParams;

  const page = Math.max(1, Number(sp.get("page")) || 1);
  const limit = Math.min(100, Math.max(1, Number(sp.get("limit")) || 20));
  const search = sp.get("search")?.trim();

  const loanSegment = normalizeEnum(sp.get("loanSegment"));
  const status = normalizeEnum(sp.get("status"));
  const consent = normalizeEnum(sp.get("whatsappConsent"));

  const where: Prisma.ContactWhereInput = {};

  if (loanSegment) {
    if (!Object.values(LoanSegment).includes(loanSegment as LoanSegment)) {
      return NextResponse.json(
        { message: "Invalid loanSegment filter." },
        { status: 400 },
      );
    }
    where.loanSegment = loanSegment as LoanSegment;
  }

  if (status) {
    if (!Object.values(ContactStatus).includes(status as ContactStatus)) {
      return NextResponse.json(
        { message: "Invalid status filter." },
        { status: 400 },
      );
    }
    where.status = status as ContactStatus;
  }

  if (consent) {
    if (
      !Object.values(WhatsAppConsentStatus).includes(
        consent as WhatsAppConsentStatus,
      )
    ) {
      return NextResponse.json(
        { message: "Invalid consent filter." },
        { status: 400 },
      );
    }
    where.whatsappConsent = consent as WhatsAppConsentStatus;
  }

  if (search) {
    where.OR = [
      { name: { contains: search } },
      { phone: { contains: search.replace(/\D/g, "") || search } },
      { email: { contains: search } },
    ];
  }

  const [contacts, total] = await Promise.all([
    prisma.contact.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.contact.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: contacts,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

// POST: add one contact (JSON body)
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  try {
    const body = await request.json().catch(() => null);

    if (!body) {
      return NextResponse.json(
        { message: "Invalid request body." },
        { status: 400 },
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = normalizePhone(body.phone);
    const email =
      typeof body.email === "string" && body.email.trim()
        ? body.email.trim().toLowerCase()
        : null;
    const loanSegment = normalizeEnum(body.loanSegment);

    if (!name || name.length > 150) {
      return NextResponse.json(
        { message: "Name is required (max 150 characters)." },
        { status: 400 },
      );
    }

    if (!phone) {
      return NextResponse.json(
        { message: "Invalid phone number." },
        { status: 400 },
      );
    }

    if (email && email.length > 191) {
      return NextResponse.json(
        { message: "Email is too long." },
        { status: 400 },
      );
    }

    if (!Object.values(LoanSegment).includes(loanSegment as LoanSegment)) {
      return NextResponse.json(
        { message: "Invalid loan segment." },
        { status: 400 },
      );
    }

    const salary = parseSalary(body.salary);
    const loanAmount = parseLoanAmount(body.loanAmount);
    const cibil = parseCibil(body.cibil);

    for (const parsed of [salary, loanAmount, cibil]) {
      if (!parsed.ok) {
        return NextResponse.json({ message: parsed.message }, { status: 400 });
      }
    }

    // Consent is never assumed. It is only recorded if the admin states it with a source.
    const optedIn = normalizeEnum(body.whatsappConsent) === "OPTED_IN";
    const consentSource =
      typeof body.consentSource === "string" ? body.consentSource.trim() : "";

    if (optedIn && (!consentSource || consentSource.length > 255)) {
      return NextResponse.json(
        {
          message:
            "Consent source (max 255 characters) is required when marking a contact as opted in.",
        },
        { status: 400 },
      );
    }

    const contact = await prisma.contact.create({
      data: {
        name,
        phone,
        email,
        salary: salary.ok ? salary.value : null,
        loanAmount: loanAmount.ok ? loanAmount.value : null,
        cibil: cibil.ok ? cibil.value : null,
        loanSegment: loanSegment as LoanSegment,
        status: "ACTIVE",
        whatsappConsent: optedIn ? "OPTED_IN" : "UNKNOWN",
        consentSource: optedIn ? consentSource : null,
        consentAt: optedIn ? new Date() : null,
      },
    });

    return NextResponse.json(
      { message: "Contact added successfully.", contact },
      { status: 201 },
    );
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json(
        { message: "Phone number already exists." },
        { status: 409 },
      );
    }

    console.error("Create contact error:", error);

    return NextResponse.json(
      { message: "Failed to add contact." },
      { status: 500 },
    );
  }
}
