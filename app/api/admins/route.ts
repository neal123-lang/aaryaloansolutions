// import { NextRequest, NextResponse } from "next/server";
// import bcrypt from "bcryptjs";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";

// export const runtime = "nodejs";

// // GET: List admins
// export async function GET() {
//   const auth = await requireAdmin(["SUPER_ADMIN"]);

//   if (auth.response) return auth.response;

//   const admins = await prisma.admin.findMany({
//     select: {
//       id: true,
//       name: true,
//       email: true,
//       role: true,
//       status: true,
//       createdAt: true,
//       updatedAt: true,
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//   });

//   return NextResponse.json({ admins });
// }

// // POST: Create admin
// export async function POST(request: NextRequest) {
//   const auth = await requireAdmin(["SUPER_ADMIN"]);

//   if (auth.response) return auth.response;

//   try {
//     const body = await request.json();

//     const name = typeof body.name === "string" ? body.name.trim() : "";

//     const email =
//       typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

//     const password = typeof body.password === "string" ? body.password : "";

//     if (!name || !email || !password) {
//       return NextResponse.json(
//         { message: "Name, email and password are required." },
//         { status: 400 },
//       );
//     }

//     if (password.length < 12) {
//       return NextResponse.json(
//         { message: "Password must be at least 12 characters." },
//         { status: 400 },
//       );
//     }

//     const existingAdmin = await prisma.admin.findUnique({
//       where: { email },
//     });

//     if (existingAdmin) {
//       return NextResponse.json(
//         { message: "An admin with this email already exists." },
//         { status: 409 },
//       );
//     }

//     const passwordHash = await bcrypt.hash(password, 12);

//     const admin = await prisma.admin.create({
//       data: {
//         name,
//         email,
//         passwordHash,
//         role: "ADMIN",
//         status: "ACTIVE",
//       },
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         role: true,
//         status: true,
//         createdAt: true,
//       },
//     });

//     return NextResponse.json(
//       {
//         message: "Admin created successfully.",
//         admin,
//       },
//       { status: 201 },
//     );
//   } catch (error) {
//     console.error("Create admin error:", error);

//     return NextResponse.json(
//       { message: "Failed to create admin." },
//       { status: 500 },
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET: list team members with how much each one has used campaigns
export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN"]);

  if (auth.response) return auth.response;

  const [admins, usage] = await Promise.all([
    prisma.admin.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    }),
    prisma.campaign.groupBy({
      by: ["createdById"],
      _count: { id: true },
      _sum: { sentCount: true, failedCount: true },
    }),
  ]);

  const usageByAdmin = new Map(usage.map((row) => [row.createdById, row]));

  return NextResponse.json({
    admins: admins.map((admin) => {
      const row = usageByAdmin.get(admin.id);

      return {
        ...admin,
        campaignsCreated: row?._count.id ?? 0,
        messagesSent: row?._sum.sentCount ?? 0,
        messagesFailed: row?._sum.failedCount ?? 0,
      };
    }),
  });
}

// POST: create an Admin (there is only ever one Super Admin, created by the seed)
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);

  if (auth.response) return auth.response;

  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    const password = typeof body.password === "string" ? body.password : "";

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email and password are required." },
        { status: 400 },
      );
    }

    if (name.length > 150) {
      return NextResponse.json(
        { message: "Name must be 150 characters or fewer." },
        { status: 400 },
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 191) {
      return NextResponse.json(
        { message: "Enter a valid email address." },
        { status: 400 },
      );
    }

    if (password.length < 12 || password.length > 128) {
      return NextResponse.json(
        { message: "Password must be between 12 and 128 characters." },
        { status: 400 },
      );
    }

    const existingAdmin = await prisma.admin.findUnique({
      where: { email },
    });

    if (existingAdmin) {
      return NextResponse.json(
        { message: "An admin with this email already exists." },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await prisma.admin.create({
      data: {
        name,
        email,
        passwordHash,
        role: "ADMIN",
        status: "ACTIVE",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "Admin created successfully.",
        admin,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create admin error:", error);

    return NextResponse.json(
      { message: "Failed to create admin." },
      { status: 500 },
    );
  }
}
