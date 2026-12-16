// import { NextRequest, NextResponse } from "next/server";
// import { parse } from "csv-parse/sync";
// import { LoanSegment } from "@prisma/client";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";
// import { normalizePhone } from "@/lib/phone";

// export const runtime = "nodejs";
// export const maxDuration = 120;

// const validSegments = new Set<string>(Object.values(LoanSegment));
// const MAX_ROWS = 10000;

// // "Home Loan", "home-loan" and "HOME_LOAN" are all accepted.
// const toSegment = (raw?: string) =>
//   raw ? raw.trim().toUpperCase().replace(/[\s-]+/g, "_") : "";

// // Accepted CSV column names (headers are lower-cased and stripped of symbols first).
// const ALIASES = {
//   name: ["name", "fullname", "contactname"],
//   phone: ["phone", "mobile", "mobilenumber", "phonenumber", "whatsapp", "whatsappnumber"],
//   email: ["email", "emailaddress"],
//   segment: ["loansegment", "segment", "loantype"],
// };

// function pick(row: Record<string, string>, keys: string[]) {
//   for (const key of keys) {
//     if (row[key] !== undefined && row[key] !== "") return row[key];
//   }
//   return "";
// }

// type ValidRow = {
//   rowNumber: number;
//   name: string;
//   phone: string;
//   email: string | null;
//   loanSegment: LoanSegment;
// };

// /**
//  * CSV columns (case-insensitive): name, phone, email (optional), loanSegment (optional)
//  * Form fields: file (required)
//  *              defaultSegment = "HOME_LOAN" (used when a row has no loanSegment)
//  *              markOptedIn = "true" + consentSource = "..." (optional; only if you really hold consent)
//  */
// export async function POST(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
//   if (auth.response) return auth.response;

//   try {
//     const formData = await request.formData();
//     const file = formData.get("file");

//     if (!(file instanceof File)) {
//       return NextResponse.json(
//         { message: "CSV file is required using field name 'file'." },
//         { status: 400 },
//       );
//     }

//     if (!file.name.toLowerCase().endsWith(".csv")) {
//       return NextResponse.json({ message: "Please upload a CSV file." }, { status: 400 });
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       return NextResponse.json(
//         { message: "CSV file must be smaller than 5 MB." },
//         { status: 400 },
//       );
//     }

//     const markOptedIn = formData.get("markOptedIn") === "true";
//     const consentSource = String(formData.get("consentSource") ?? "").trim();

//     // Used for rows that have no loanSegment column/value.
//     const defaultSegment = toSegment(String(formData.get("defaultSegment") ?? ""));

//     if (defaultSegment && !validSegments.has(defaultSegment)) {
//       return NextResponse.json({ message: "Invalid defaultSegment." }, { status: 400 });
//     }

//     if (markOptedIn && (!consentSource || consentSource.length > 255)) {
//       return NextResponse.json(
//         { message: "A consent source (max 255 characters) is required to mark imported contacts as opted in." },
//         { status: 400 },
//       );
//     }

//     const rows = parse(await file.text(), {
//       columns: (header: string[]) =>
//         header.map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]/g, "")),
//       skip_empty_lines: true,
//       trim: true,
//       bom: true,
//       relax_column_count: true,
//     }) as Record<string, string>[];

//     if (rows.length > MAX_ROWS) {
//       return NextResponse.json(
//         { message: `Maximum ${MAX_ROWS.toLocaleString()} contacts per CSV upload.` },
//         { status: 400 },
//       );
//     }

//     const errors: { row: number; message: string }[] = [];
//     const valid: ValidRow[] = [];
//     const seenInFile = new Set<string>();

//     rows.forEach((row, index) => {
//       const rowNumber = index + 2; // +1 for header, +1 for 1-based

//       const name = pick(row, ALIASES.name).trim();
//       const rawPhone = pick(row, ALIASES.phone).trim();
//       const phone = normalizePhone(rawPhone);
//       const email = pick(row, ALIASES.email).trim().toLowerCase() || null;
//       const loanSegment = toSegment(pick(row, ALIASES.segment)) || defaultSegment;

//       if (!name || !rawPhone || !loanSegment) {
//         errors.push({
//           row: rowNumber,
//           message: "Name, phone and loan segment are required (add a loanSegment column or choose a default segment).",
//         });
//         return;
//       }

//       if (name.length > 150) {
//         errors.push({ row: rowNumber, message: "Name is too long (max 150 characters)." });
//         return;
//       }

//       if (!phone) {
//         errors.push({ row: rowNumber, message: "Invalid phone number." });
//         return;
//       }

//       if (email && email.length > 191) {
//         errors.push({ row: rowNumber, message: "Email is too long." });
//         return;
//       }

//       if (!validSegments.has(loanSegment)) {
//         errors.push({ row: rowNumber, message: "Invalid loanSegment." });
//         return;
//       }

//       if (seenInFile.has(phone)) {
//         errors.push({ row: rowNumber, message: "Duplicate phone number in this file." });
//         return;
//       }

//       seenInFile.add(phone);
//       valid.push({ rowNumber, name, phone, email, loanSegment: loanSegment as LoanSegment });
//     });

//     const now = new Date();
//     let created = 0;

//     for (let i = 0; i < valid.length; i += 500) {
//       const chunk = valid.slice(i, i + 500);

//       const existing = await prisma.contact.findMany({
//         where: { phone: { in: chunk.map((r) => r.phone) } },
//         select: { phone: true },
//       });
//       const existingPhones = new Set(existing.map((c) => c.phone));

//       const toCreate = chunk.filter((r) => {
//         if (existingPhones.has(r.phone)) {
//           errors.push({ row: r.rowNumber, message: "Phone number already exists." });
//           return false;
//         }
//         return true;
//       });

//       if (toCreate.length === 0) continue;

//       const result = await prisma.contact.createMany({
//         data: toCreate.map((r) => ({
//           name: r.name,
//           phone: r.phone,
//           email: r.email,
//           loanSegment: r.loanSegment,
//           status: "ACTIVE" as const,
//           // Never opted in automatically; only if the admin states consent with a source.
//           whatsappConsent: markOptedIn ? ("OPTED_IN" as const) : ("UNKNOWN" as const),
//           consentSource: markOptedIn ? consentSource : null,
//           consentAt: markOptedIn ? now : null,
//         })),
//         skipDuplicates: true,
//       });

//       created += result.count;
//     }

//     errors.sort((a, b) => a.row - b.row);

//     return NextResponse.json({
//       message: "CSV import completed.",
//       summary: {
//         totalRows: rows.length,
//         created,
//         skipped: rows.length - created,
//         errors: errors.slice(0, 100),
//         errorsTruncated: errors.length > 100,
//       },
//     });
//   } catch (error) {
//     console.error("CSV import error:", error);

//     return NextResponse.json({ message: "Unable to process CSV file." }, { status: 400 });
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import { parse } from "csv-parse/sync";
import { LoanSegment, Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { normalizePhone } from "@/lib/phone";
import {
  parseCibil,
  parseLoanAmount,
  parseSalary,
} from "@/lib/contact-financials";

export const runtime = "nodejs";
export const maxDuration = 120;

const validSegments = new Set<string>(Object.values(LoanSegment));
const MAX_ROWS = 10000;

// "Home Loan", "home-loan" and "HOME_LOAN" are all accepted.
const toSegment = (raw?: string) =>
  raw
    ? raw
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, "_")
    : "";

// Accepted CSV column names (headers are lower-cased and stripped of symbols first).
const ALIASES = {
  name: ["name", "fullname", "contactname"],
  phone: [
    "phone",
    "mobile",
    "mobilenumber",
    "phonenumber",
    "whatsapp",
    "whatsappnumber",
  ],
  email: ["email", "emailaddress"],
  segment: ["loansegment", "segment", "loantype"],
  salary: ["salary", "monthlysalary", "income", "monthlyincome"],
  loanAmount: ["loanamount", "requestedloanamount", "amountrequired"],
  cibil: ["cibil", "cibilscore", "creditscore"],
};

function pick(row: Record<string, string>, keys: string[]) {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== "") return row[key];
  }
  return "";
}

type ValidRow = {
  rowNumber: number;
  name: string;
  phone: string;
  email: string | null;
  loanSegment: LoanSegment;
  segmentInSheet: boolean;
  salary: number | null;
  loanAmount: number | null;
  cibil: number | null;
};

/**
 * CSV columns (case-insensitive): name, phone, email (optional), loanSegment (optional)
 * Form fields: file (required)
 *              defaultSegment = "HOME_LOAN" (used when a row has no loanSegment)
 *              markOptedIn = "true" + consentSource = "..." (optional; only if you really hold consent)
 */
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (auth.response) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "CSV file is required using field name 'file'." },
        { status: 400 },
      );
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      return NextResponse.json(
        { message: "Please upload a CSV file." },
        { status: 400 },
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "CSV file must be smaller than 5 MB." },
        { status: 400 },
      );
    }

    const markOptedIn = formData.get("markOptedIn") === "true";
    const consentSource = String(formData.get("consentSource") ?? "").trim();

    // Used for rows that have no loanSegment column/value.
    const defaultSegment = toSegment(
      String(formData.get("defaultSegment") ?? ""),
    );

    if (defaultSegment && !validSegments.has(defaultSegment)) {
      return NextResponse.json(
        { message: "Invalid defaultSegment." },
        { status: 400 },
      );
    }

    if (markOptedIn && (!consentSource || consentSource.length > 255)) {
      return NextResponse.json(
        {
          message:
            "A consent source (max 255 characters) is required to mark imported contacts as opted in.",
        },
        { status: 400 },
      );
    }

    const rows = parse(await file.text(), {
      columns: (header: string[]) =>
        header.map((h) =>
          h
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]/g, ""),
        ),
      skip_empty_lines: true,
      trim: true,
      bom: true,
      relax_column_count: true,
    }) as Record<string, string>[];

    if (rows.length > MAX_ROWS) {
      return NextResponse.json(
        {
          message: `Maximum ${MAX_ROWS.toLocaleString()} contacts per CSV upload.`,
        },
        { status: 400 },
      );
    }

    const errors: { row: number; message: string }[] = [];
    const valid: ValidRow[] = [];
    const seenInFile = new Set<string>();

    rows.forEach((row, index) => {
      const rowNumber = index + 2; // +1 for header, +1 for 1-based

      const name = pick(row, ALIASES.name).trim();
      const rawPhone = pick(row, ALIASES.phone).trim();
      const phone = normalizePhone(rawPhone);
      const email = pick(row, ALIASES.email).trim().toLowerCase() || null;
      const sheetSegment = toSegment(pick(row, ALIASES.segment));
      const loanSegment = sheetSegment || defaultSegment;

      if (!name || !rawPhone || !loanSegment) {
        errors.push({
          row: rowNumber,
          message:
            "Name, phone and loan segment are required (add a loanSegment column or choose a default segment).",
        });
        return;
      }

      if (name.length > 150) {
        errors.push({
          row: rowNumber,
          message: "Name is too long (max 150 characters).",
        });
        return;
      }

      if (!phone) {
        errors.push({ row: rowNumber, message: "Invalid phone number." });
        return;
      }

      if (email && email.length > 191) {
        errors.push({ row: rowNumber, message: "Email is too long." });
        return;
      }

      if (!validSegments.has(loanSegment)) {
        errors.push({ row: rowNumber, message: "Invalid loanSegment." });
        return;
      }

      const salary = parseSalary(pick(row, ALIASES.salary));
      const loanAmount = parseLoanAmount(pick(row, ALIASES.loanAmount));
      const cibil = parseCibil(pick(row, ALIASES.cibil));

      for (const parsed of [salary, loanAmount, cibil]) {
        if (!parsed.ok) {
          errors.push({ row: rowNumber, message: parsed.message });
          return;
        }
      }

      if (seenInFile.has(phone)) {
        errors.push({
          row: rowNumber,
          message: "Duplicate phone number in this file.",
        });
        return;
      }

      seenInFile.add(phone);
      valid.push({
        rowNumber,
        name,
        phone,
        email,
        segmentInSheet: !!sheetSegment,
        loanSegment: loanSegment as LoanSegment,
        salary: salary.ok ? salary.value : null,
        loanAmount: loanAmount.ok ? loanAmount.value : null,
        cibil: cibil.ok ? cibil.value : null,
      });
    });

    const now = new Date();
    let created = 0;
    let updated = 0;
    let unchanged = 0;

    for (let i = 0; i < valid.length; i += 500) {
      const chunk = valid.slice(i, i + 500);

      const existing = await prisma.contact.findMany({
        where: { phone: { in: chunk.map((r) => r.phone) } },
      });
      const existingByPhone = new Map(existing.map((c) => [c.phone, c]));

      const toCreate: ValidRow[] = [];
      const updates: ReturnType<typeof prisma.contact.update>[] = [];

      for (const r of chunk) {
        const current = existingByPhone.get(r.phone);

        if (!current) {
          toCreate.push(r);
          continue;
        }

        // Existing contact: the sheet wins, but blank cells never erase saved data.
        const data: Prisma.ContactUpdateInput = {};

        if (r.name !== current.name) data.name = r.name;
        if (r.email && r.email !== current.email) data.email = r.email;
        if (r.segmentInSheet && r.loanSegment !== current.loanSegment) {
          data.loanSegment = r.loanSegment;
        }
        if (r.salary !== null && r.salary !== current.salary)
          data.salary = r.salary;
        if (r.loanAmount !== null && r.loanAmount !== current.loanAmount) {
          data.loanAmount = r.loanAmount;
        }
        if (r.cibil !== null && r.cibil !== current.cibil) data.cibil = r.cibil;

        // Consent is only ever added for contacts with no consent recorded.
        if (markOptedIn && current.whatsappConsent === "UNKNOWN") {
          data.whatsappConsent = "OPTED_IN";
          data.consentSource = consentSource;
          data.consentAt = now;
        }

        if (Object.keys(data).length === 0) {
          unchanged += 1;
          continue;
        }

        updates.push(
          prisma.contact.update({ where: { id: current.id }, data }),
        );
      }

      if (updates.length > 0) {
        await prisma.$transaction(updates);
        updated += updates.length;
      }

      if (toCreate.length > 0) {
        const result = await prisma.contact.createMany({
          data: toCreate.map((r) => ({
            name: r.name,
            phone: r.phone,
            email: r.email,
            salary: r.salary,
            loanAmount: r.loanAmount,
            cibil: r.cibil,
            loanSegment: r.loanSegment,
            status: "ACTIVE" as const,
            whatsappConsent: markOptedIn
              ? ("OPTED_IN" as const)
              : ("UNKNOWN" as const),
            consentSource: markOptedIn ? consentSource : null,
            consentAt: markOptedIn ? now : null,
          })),
          skipDuplicates: true,
        });

        created += result.count;
      }
    }

    errors.sort((a, b) => a.row - b.row);

    return NextResponse.json({
      message: "CSV import completed.",
      summary: {
        totalRows: rows.length,
        created,
        updated,
        unchanged,
        skipped: rows.length - created - updated - unchanged,
        errors: errors.slice(0, 100),
        errorsTruncated: errors.length > 100,
      },
    });
  } catch (error) {
    console.error("CSV import error:", error);

    return NextResponse.json(
      { message: "Unable to process CSV file." },
      { status: 400 },
    );
  }
}
